// Oro satinato che si muove come seta, disegnato dalla scheda grafica. k: 0 = drappo a tutto schermo, 1 = anello.
const F = `precision highp float;
uniform vec2 dim; uniform float t, k, seme, piega; uniform vec2 centro; uniform float raggio; uniform vec3 oro, ombra; uniform float brill, buio;
float ha(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float no(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.); return mix(mix(ha(i), ha(i+vec2(1,0)), f.x), mix(ha(i+vec2(0,1)), ha(i+vec2(1,1)), f.x), f.y); }
float seta(vec2 p){ p += seme * 7.3; float a = .62 + .12*sin(seme*3.); p = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
  vec2 q = p + vec2(.62*(no(p*vec2(.55,.7) + t*.05) - .5) * 2.4, .35*(no(p*.6 + 9. - t*.04) - .5));
  float g = no(vec2(q.x*2.1, q.y*.32 + t*.045)) * 1.05; g += .5 * no(vec2(q.x*4.3 + 3. + .8*sin(q.y*.9), q.y*.5 - t*.05)); g += .16 * no(vec2(q.x*9.5 + 1.4*sin(q.y*1.3 + 2.), q.y*.9 + t*.06));
  return g; }
vec3 luce(vec3 r){ // studio: un grande telo chiaro in alto a sinistra, una lama a destra, buio sotto
  float a = smoothstep(-.25, .95, dot(r, normalize(vec3(-.55, .62, .55)))); float b = smoothstep(.72, .98, dot(r, normalize(vec3(.8, .1, .6)))); float c = smoothstep(.2, 1., dot(r, normalize(vec3(.1, -.75, .5))));
  vec3 x = mix(ombra, oro, a); x = mix(x, oro*1.12 + vec3(.16,.14,.1), smoothstep(.55, 1., a)); x += oro * b * .34; x = mix(x, oro*.62, c*.45); return x; }
void main(){ vec2 p = (gl_FragCoord.xy - .5*dim) / min(dim.x, dim.y) * 2.; vec2 pc = p - centro * dim / min(dim.x, dim.y); float e = 2. / min(dim.x, dim.y);
  float s = .004; vec2 z = p * mix(.78, 1.15, k); float h = seta(z); vec2 g = vec2(seta(z + vec2(s,0)) - h, seta(z + vec2(0,s)) - h) / s;
  float ki = smoothstep(0., .62, k), ko = pow(smoothstep(.12, 1., k), .4), Ri = raggio*.84*ki - .02*(1. - ki), Ro = mix(4.8, raggio*1.1, ko), R = .5*(Ri + Ro), w = .5*(Ro - Ri), l = length(pc), d = abs(l - R) - w; vec2 v = pc / max(l, .001); float u = clamp((l - R) / w, -1., 1.);
  float giro = atan(pc.y, pc.x), gr = no(vec2(giro*26., l*620.)) - .5, gd = no(vec2(dot(z, vec2(.58,.81))*14., dot(z, vec2(.81,-.58))*420.)) - .5;
  float f = smoothstep(.5, 1., k), bi = ki * exp(-max(l - Ri, 0.) * 9. / raggio) * (1. - f); vec2 n2 = -g * piega * (1. - .93*f) ; n2 += v * u * (.5 + 1.1*pow(abs(u), 4.)) * 1.25 * f; n2 += mix(vec2(.81,-.58)*gd*.045, v*gr*.16*(1. - smoothstep(.8, .86, abs(u))), f);
  n2 -= v * bi * 1.5; vec3 n = normalize(vec3(n2, 1.)), r = reflect(vec3(0,0,-1), n); vec3 c = luce(r); float bordo = smoothstep(.8, .83, abs(u)) * f; c = mix(c, c*1.1 + .05, bordo); c *= mix(1., .8 + .34*smoothstep(.2, 1.25, h), 1. - f);
  c *= 1. - .35 * f * smoothstep(.78, .82, abs(u)) * (1. - smoothstep(.82, .86, abs(u)));
  if (brill > 0.) { vec2 q = z*9.; vec2 i = floor(q); vec2 o = vec2(ha(i), ha(i+7.)) * .6 + .2; float dd = length(fract(q) - o); float si = step(.72, ha(i+3.)); float b = .5 + .5*sin(ha(i+5.)*40. + t*1.6); c += brill * si * (smoothstep(.10, .0, dd)*1.3 + smoothstep(.34, .0, dd)*.22) * b; }
  float y = dot(c, vec3(.3,.55,.15)); c = mix(c, vec3(1.,.945,.85) * min(y*1.12, 1.03), smoothstep(.58, 1.02, y)*.8); vec2 q = gl_FragCoord.xy / dim; vec3 om = dim.x > dim.y ? mix(vec3(.35,.2,.125), vec3(1.), smoothstep(.1, .8, q.x)) * mix(vec3(.61,.42,.27), vec3(1.), smoothstep(0., .5, q.y)) : mix(vec3(.3,.17,.1), vec3(1.), smoothstep(.24, .54, q.y)) * mix(vec3(1.), vec3(.42,.26,.16), smoothstep(.48, .8, q.y)); c *= mix(vec3(1.), om, buio); float a = 1. - smoothstep(-e, e, d); float so = f * .42 * (1. - smoothstep(-.02, .34*raggio, abs(length(pc - vec2(.04,-.07)*raggio*1.6) - R) - w*.75)); 
  gl_FragColor = vec4(pow(c, vec3(.96)) * a, a) + vec4(vec3(.13,.07,.04) * so * (1. - a), so * (1. - a)); }`;
export type Seta = { k: number; buio: number; pari: (o: { centro?: [number, number]; raggio?: number }) => void; tempo: number; disegna: () => void; misura: () => void };
export const METALLI: Record<string, [number[], number[]]> = { giallo: [[.86, .655, .41], [.25, .135, .065]], rosa: [[.87, .61, .51], [.29, .12, .085]], bronzo: [[.66, .43, .28], [.15, .075, .04]], bianco: [[.86, .84, .79], [.22, .2, .19]] };
export function seta(c: HTMLCanvasElement, o: { metallo?: string; seme?: number; piega?: number; brill?: number; max?: number } = {}): Seta | null {
  const g = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true, powerPreference: 'low-power' }); if (!g) return null;
  const sh = (t: number, s: string) => { const x = g.createShader(t)!; g.shaderSource(x, s); g.compileShader(x); return x; }, P = g.createProgram()!; g.attachShader(P, sh(g.VERTEX_SHADER, 'attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }')); g.attachShader(P, sh(g.FRAGMENT_SHADER, F)); g.linkProgram(P); if (!g.getProgramParameter(P, g.LINK_STATUS)) { console.warn(g.getProgramInfoLog(P)); return null; } g.useProgram(P);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(P, 0, 'a'); g.vertexAttribPointer(g.getAttribLocation(P, 'a'), 2, g.FLOAT, false, 0, 0);
  const u = (n: string) => g.getUniformLocation(P, n), U = Object.fromEntries(['dim', 't', 'k', 'centro', 'raggio', 'buio'].map((n) => [n, u(n)])), [a, b] = METALLI[o.metallo || 'giallo']; g.uniform3fv(u('oro'), a); g.uniform3fv(u('ombra'), b); g.uniform1f(u('seme'), o.seme ?? 0); g.uniform1f(u('piega'), o.piega ?? .62); g.uniform1f(u('brill'), o.brill ?? 0);
  let ce: [number, number] = [0, 0], ra = .62;
  const S: Seta = { k: 0, buio: 0, tempo: 0, pari: (x) => { ce = x.centro ?? ce; ra = x.raggio ?? ra; }, misura: () => { const q = Math.min(devicePixelRatio, 2, (o.max ?? 1500) / Math.max(c.clientWidth, c.clientHeight, 1)); c.width = Math.round(c.clientWidth * q); c.height = Math.round(c.clientHeight * q); g.viewport(0, 0, c.width, c.height); }, disegna: () => { g.uniform2f(U.dim, c.width, c.height); g.uniform1f(U.t, S.tempo); g.uniform1f(U.k, S.k); g.uniform1f(U.buio, S.buio); g.uniform2f(U.centro, ce[0], ce[1]); g.uniform1f(U.raggio, ra); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.drawArrays(g.TRIANGLES, 0, 3); } };
  S.misura(); return S;
}
