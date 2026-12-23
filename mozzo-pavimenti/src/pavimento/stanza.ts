// Posa il pavimento nella stanza: prospettiva, luce e riflessi vengono dalla resa 3D, il colore dal motore.
import geo from '../data/stanze.json';
import { stanze } from './pavimento';
import { u } from '../lib';
type G = { pos: number[]; dx: number[]; su: number[]; av: number[]; tan: number; esp: number; asp: number };
const V = `#version 300 es
in vec2 p; out vec2 n; uniform vec2 taglio; void main(){ n = p * taglio; gl_Position = vec4(p, 0., 1.); }`;
const F = `#version 300 es
precision highp float; precision highp sampler2D; in vec2 n; out vec4 o;
uniform sampler2D L, R, M, A, B; uniform vec3 pos, dx, su, av; uniform vec4 est; uniform vec2 foc, centro; uniform float esp, onda, luc, lucB, grezzo;
vec3 lin(vec3 c){ return pow(c, vec3(2.2)); } vec3 dec(vec3 c){ return c * c * 3.; }
vec3 tm(vec3 x){ return pow(clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0., 1.), vec3(1./2.2)); }
void main(){
  vec2 t = vec2(n.x*.5+.5, .5-n.y*.5); vec3 luce = dec(texture(L, t).rgb); float m = texture(M, t).r; vec3 col = luce;
  vec3 d = normalize(av + dx * n.x * foc.x + su * n.y * foc.y); float k = -pos.z / min(d.z, -.0001); vec2 q = pos.xy + d.xy * k; vec2 c = (vec2(q.x, -q.y) - est.xy) / (est.zw - est.xy);
  vec3 a = lin(texture(A, c).rgb), b = lin(texture(B, c).rgb); float r = distance(q, centro), w = onda;
  float f = smoothstep(w + .02, w - .02, r), cresta = exp(-pow((r - w) * 5., 2.)) * step(.001, w) * step(w, 8.9);
  float polv = smoothstep(w - 1.5, w - .1, r) * f; // appena posato è opaco, poi si lucida
  vec3 alb = mix(a, mix(b, vec3(.5,.47,.43), polv * .55), f); float lu = mix(luc, lucB * (1. - polv), f);
  float g = dot(alb, vec3(.33)); vec3 rif = dec(textureLod(R, t, mix(5.2, 0., smoothstep(0., .85, lu))).rgb) * mix(.25, 1.15, lu) * (.86 + g * .35);
  vec3 pav = alb * mix(.9, 1.02, lu) * luce * 2. + rif + cresta * vec3(1., .82, .55) * .35;
  vec3 x = tm(mix(col, pav, m) * esp * .75); o = vec4(mix(vec3(dot(x, vec3(.3,.59,.11))), x, .88), 1.); }`;
export interface Stanza { mostra(t: HTMLCanvasElement, lucido: number, subito?: boolean): void; stanza(id: string): Promise<void>; misura(): void; istantanea(w: number, h: number): string; lucida(v: number): void; via(): void }
export function apriStanza(cv: HTMLCanvasElement, opz: { fuoco?: [number, number] } = {}): Stanza | null {
  const gl = cv.getContext('webgl2', { antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: 'low-power' }); if (!gl) return null;
  const sh = (t: number, s: string) => { const x = gl.createShader(t)!; gl.shaderSource(x, s); gl.compileShader(x); return x; }, pr = gl.createProgram()!; gl.attachShader(pr, sh(gl.VERTEX_SHADER, V)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, F)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(pr)); return null; } gl.useProgram(pr);
  const bf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.bindAttribLocation(pr, 0, 'p'); const lp = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
  const U = (n: string) => gl.getUniformLocation(pr, n), an = gl.getExtension('EXT_texture_filter_anisotropic'), tex: Record<string, WebGLTexture> = {}; ['L', 'R', 'M', 'A', 'B'].forEach((n, i) => { tex[n] = gl.createTexture()!; gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex[n]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([150, 140, 130, 255])); gl.uniform1i(U(n), i); });
  const carica = (n: string, i: number, s: TexImageSource, mip = true) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex[n]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, s); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (mip) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); if (an && i > 2) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(12, gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT))); } else gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); };
  let g: G | null = null, qui = '', fr = 0, primo = true, onda = 0, luc = .9, lucB = .9, vivo = true, attesa: [HTMLCanvasElement, number] | null = null; const cache = new Map<string, Promise<ImageBitmap[]>>();
  const dis = () => { if (!g || !vivo) return; gl.viewport(0, 0, cv.width, cv.height); const a = cv.width / cv.height, tx = a > g.asp ? 1 : a / g.asp, ty = a > g.asp ? g.asp / a : 1; gl.uniform2f(U('taglio'), tx, ty); gl.uniform1f(U('onda'), onda); gl.uniform1f(U('luc'), luc); gl.uniform1f(U('lucB'), lucB); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const img = (id: string) => { let p = cache.get(id); if (!p) { p = Promise.all(['L', 'R', 'M'].map(async (k) => createImageBitmap(await (await fetch(u(`/stanze/${id}-${k}.webp`))).blob()))); cache.set(id, p); } return p; };
  const ferma = () => { cancelAnimationFrame(fr); if (attesa) { carica('A', 3, attesa[0]); luc = attesa[1]; attesa = null; } onda = 0; };
  const s: Stanza = {
    async stanza(id) { const im = await img(id); if (!vivo) return; qui = id; ferma(); g = (geo as Record<string, G>)[id]; im.forEach((b, i) => carica('LRM'[i], i, b)); const v = stanze[id].vis, c = stanze[id].centro; gl.uniform3fv(U('pos'), g.pos); gl.uniform3fv(U('dx'), g.dx); gl.uniform3fv(U('su'), g.su); gl.uniform3fv(U('av'), g.av); gl.uniform2f(U('foc'), g.tan, g.tan / g.asp); gl.uniform4f(U('est'), v[0] / 1e3, v[1] / 1e3, v[2] / 1e3, v[3] / 1e3); gl.uniform2f(U('centro'), c[0] / 1e3, -c[1] / 1e3); gl.uniform1f(U('esp'), g.esp); primo = true; },
    mostra(t, l, subito) {
      ferma(); if (primo || subito || matchMedia('(prefers-reduced-motion: reduce)').matches) { carica('A', 3, t); luc = l; primo = false; dis(); return; }
      carica('B', 4, t); lucB = l; attesa = [t, l]; const t0 = performance.now(), D = 1500, passo = (now: number) => { const x = Math.min(1, (now - t0) / D); onda = .02 + 9 * x * x * (1.6 - .6 * x); dis(); if (x < 1) fr = requestAnimationFrame(passo); else { ferma(); dis(); } }; fr = requestAnimationFrame(passo);
    },
    lucida(v) { if (attesa) ferma(); luc = v; dis(); },
    misura() { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, innerWidth < 900 ? 2 : 1.75); const w = Math.round(r.width * d), h = Math.round(r.height * d); if (w && h && (cv.width !== w || cv.height !== h)) { cv.width = w; cv.height = h; } dis(); },
    istantanea(w, h) { const [a, b] = [cv.width, cv.height]; ferma(); cv.width = w; cv.height = h; dis(); const d = cv.toDataURL('image/jpeg', .92); cv.width = a; cv.height = b; dis(); return d; },
    via() { vivo = false; cancelAnimationFrame(fr); gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
  return s;
}
