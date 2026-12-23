// Apertura: il pavimento appena gettato è grigio e opaco; la mola passa e scopre il marmo. Il titolo è intarsiato.
import { campo, mosaico, tela } from '../../pavimento/motore';
import { forme } from '../../pavimento/disegni';
import { intarsi } from '../../pavimento/pavimento';
import { colore, miscele } from '../../pavimento/materiali';
const V = `#version 300 es
in vec2 p; out vec2 v; void main(){ v = p*.5+.5; gl_Position = vec4(p,0.,1.); }`;
const F = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D A, K; uniform vec2 res, disco, luce; uniform float raggio, giro, tempo;
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
float q(vec2 p, vec2 c, vec2 s, float b){ vec2 d=smoothstep(s+b,s-b,abs(p-c)); return d.x*d.y; }
float finestra(vec2 p){ p.x += p.y*.42; float f=0.; for(int i=0;i<3;i++) for(int j=0;j<2;j++) f += q(p, vec2(float(i)*.27, float(j)*.34), vec2(.118,.152), .035); return f; }
void main(){
  vec2 t=vec2(v.x,1.-v.y), P=vec2(v.x*res.x/res.y, v.y); vec3 a=pow(texture(A,t).rgb, vec3(2.2)); vec4 k=texture(K,t); float lev=k.r, luc=k.g;
  float g=dot(a,vec3(.3,.59,.11)), ru=n(P*420.)*.5+n(P*90.)*.3+n(P*14.)*.2;
  vec3 malta=vec3(.40,.375,.345)*(.72+.5*ru); malta=mix(malta, malta*.5+a*.42, .30+.25*n(P*60.));
  vec3 lv=mix(a,vec3(g),.34)*.80+.045; // levigato, ancora velato
  vec2 e=P-luce; e+=(vec2(n(P*9.),n(P*9.+7.))-.5)*.012; float w=finestra(e)*.42; float vel=.10+.12*smoothstep(1.4,0.,length(P-luce-vec2(.1,.1)));
  vec3 lu=a*(.92+.16*smoothstep(1.5,.1,length(P-luce)))+w*vec3(.34,.33,.31)*(.75+.5*g)+vel*vec3(.10,.10,.095);
  vec3 c=mix(malta,lv,lev); c=mix(c,lu,luc);
  float bagn=smoothstep(.5,.1,abs(lev-.5))*step(.02,lev)*step(lev,.98); c*=1.-.28*bagn;
  vec2 d=P-disco; float r=length(d)/raggio; // la mola vista dall'alto
  c*=1.-.5*smoothstep(1.22,.96,r)*step(1.,r);
  if(r<1.){ float an=atan(d.y,d.x)+giro, seg=smoothstep(.40,.44,abs(fract(an/6.2832*9.)-.5)); vec3 m=vec3(.055,.085,.07)*(1.+.7*cos(an*2.-giro*2.+.8)); m=mix(m, vec3(.50,.31,.07)*(.8+.5*cos(an*3.)), smoothstep(.70,.73,r)*(1.-seg)*.95); m=mix(m, vec3(.012), smoothstep(.985,1.,r)); float f=smoothstep(.31,.29,r); m=mix(m, vec3(.30,.31,.30)*(.7+.5*cos((an-giro)*2.-.6)), f); m=mix(m, vec3(.05), smoothstep(.12,.10,r)); for(int i=0;i<4;i++){ vec2 b=vec2(cos(float(i)*1.5708-giro),sin(float(i)*1.5708-giro))*.50*raggio; m=mix(m, vec3(.015), smoothstep(.062,.05,length(d-b)/raggio)); } c=mix(c,m,smoothstep(1.,.985,r)); }
  o=vec4(pow(c, vec3(1./2.2)),1.); }`;
export default async function (el: HTMLElement) {
  const cv = el.querySelector('canvas')!, gl = cv.getContext('webgl2', { antialias: false, alpha: false }); await Promise.all([document.fonts.load('80px Dela'), document.fonts.load('80px Yesteryear')]).catch(() => {});
  if (!gl) { el.classList.add('fermo'); return; }
  const sh = (t: number, s: string) => { const x = gl.createShader(t)!; gl.shaderSource(x, s); gl.compileShader(x); return x; }, pr = gl.createProgram()!; gl.attachShader(pr, sh(gl.VERTEX_SHADER, V)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, F)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(pr)); el.classList.add('fermo'); return; } gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const lp = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
  const U = (n: string) => gl.getUniformLocation(pr, n); [0, 1].forEach((i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b); }); gl.uniform1i(U('A'), 0); gl.uniform1i(U('K'), 1);
  const carica = (i: number, s: HTMLCanvasElement) => { gl.activeTexture(gl.TEXTURE0 + i); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, s); };
  const ridotto = matchMedia('(prefers-reduced-motion: reduce)').matches, giri = [['corallo', 'nero', 'bianco', 'rosa'], ['avorio', 'verde', 'oro', 'fiore'], ['bruno', 'nero', 'bianco', 'stella'], ['bianco', 'rosso', 'oro', 'stella'], ['grigio', 'nero', 'bianco', 'rosa'], ['pesca', 'rosso', 'bianco', 'fiore']];
  let quale = 0, W = 0, H = 0, D = 1, mask = tela(4), mc = mask.getContext('2d')!, tempi = 0, prima = 0, attivo = true, fine = false, altezza = 0; const lx = { x: .6, y: .5, tx: .6, ty: .5 };
  const testo = () => (W / H > 1.05 ? ['Pavimenti', 'alla veneziana'] : ['Pavimenti', 'alla', 'veneziana']);
  function getta() { // disegna il pavimento finito, con titolo, bordo e decoro
    const [mi, ca, cb, de] = giri[quale % giri.length], m = miscele.find((x) => x.id === mi)!, t = tela(W, H), c = t.getContext('2d', { alpha: false })!, stretto = W / H < 1.05, u = D * (stretto ? .95 : Math.max(1, Math.min(1.5, innerWidth / 1300))) * .92, p = c.createPattern(campo(m, 'grossa', u, 1 + quale), 'repeat')!; p.setTransform(new DOMMatrix().scale(1)); c.fillStyle = p; c.fillRect(0, 0, W, H);
    const pad = parseFloat(getComputedStyle(el.querySelector('.wrap')!).paddingLeft) * D, righe = testo(), max = W - pad * 2; c.font = '100px Dela'; const lw = Math.max(...righe.map((r) => c.measureText(r).width)); let f = Math.min((max / lw) * 100, (H * (stretto ? .5 : .56)) / righe.length / .98); const passo = f * .98, y0 = (stretto ? Math.max(altezza * D + f * .95, H * .2) : altezza * D + f * .92);
    // il decoro occupa lo spazio libero sotto il titolo, senza toccare la soletta del testo
    const sol = el.querySelector('.soletta')!.getBoundingClientRect(), cr = cv.getBoundingClientRect(), basso = stretto ? (sol.top - cr.top) * D : H - (document.body.classList.contains('anteprima') ? 28 * D : 0), alto = y0 + passo * (righe.length - 1) + f * .2, vano = basso - alto, r = Math.min((vano * .46) / 1.14, stretto ? W * .3 : W * .15), k = u;
    if (vano > 170 * D * .8) { c.save(); c.translate(stretto ? W * .5 : W - pad - r * 1.15, alto + vano * .5); c.scale(k, k); forme[de](c, r / k, intarsi(c, k), { a: colore(ca), b: colore(cb), c: colore(ca === 'rosso' ? 'oro' : 'rosso') }); c.restore(); }
    c.font = `${f}px Dela`; c.textBaseline = 'alphabetic'; try { (c as any).letterSpacing = `${-f * .015}px`; } catch {}
    const chiaro = !['avorio', 'bianco', 'pesca', 'grigio'].includes(mi), tt = mosaico(chiaro ? '#f2efe6' : colore(ca === 'verde' ? 'verde' : 'nero'), Math.max(.5, f / 330) , 9, 12, chiaro ? '#b9b3a5' : '#d8d2c4'), pt = c.createPattern(tt, 'repeat')!; c.lineJoin = 'round';
    righe.forEach((s, i) => { const y = y0 + i * passo; c.lineWidth = f * .085; c.strokeStyle = chiaro ? '#231d1b' : '#f2efe6'; c.strokeText(s, pad, y); c.fillStyle = pt; c.fillText(s, pad, y); });
    carica(0, t);
  }
  const pulisci = (tutto = false) => { mc.fillStyle = tutto ? '#ff0' : '#000'; mc.fillRect(0, 0, mask.width, mask.height); };
  function misura() { const r = cv.getBoundingClientRect(), nd = Math.min(devicePixelRatio || 1, 2, 2200 / Math.max(r.width, 1)), w = Math.round(r.width * nd), h = Math.round(r.height * nd); if (!w || (w === W && Math.abs(h - H) < 130 * nd && D === nd)) return false; D = nd; W = cv.width = w; H = cv.height = h; altezza = (document.querySelector('[data-barra]')?.clientHeight ?? 68) + 14; mask = tela(W / H > 1 ? 480 : 480 * W / H, W / H > 1 ? 480 * H / W : 480); mc = mask.getContext('2d')!; pulisci(fine || ridotto); getta(); return true; }
  const passata = (x: number, y: number, r: number) => { const s = mask.width / W, X = x * s, Y = y * s, R = r * s; mc.globalCompositeOperation = 'lighten'; let g = mc.createRadialGradient(X, Y, 0, X, Y, R * 1.04); g.addColorStop(0, '#f00'); g.addColorStop(.86, '#f00'); g.addColorStop(1, '#000'); mc.fillStyle = g; mc.fillRect(X - R * 1.1, Y - R * 1.1, R * 2.2, R * 2.2); };
  const lucida = () => { mc.globalCompositeOperation = 'lighter'; const s = mc; s.globalAlpha = 1; s.fillStyle = 'rgb(0 5 0)'; s.fillRect(0, 0, mask.width, mask.height); s.globalCompositeOperation = 'source-over'; };
  // percorso a serpentina: tre passate su computer, cinque su telefono
  const dove = (k: number): [number, number] => { const n = W / H > 1.05 ? 3 : 5, R = raggio(), q = Math.min(.9999, k) * n, i = Math.floor(q), f = q - i, e = f * f * (3 - 2 * f), x = i % 2 ? 1 - e : e; return [-R * 1.5 + x * (W + R * 3), (H * (i + .5 + Math.sin(f * 3.14) * .06)) / n]; }; const raggio = () => (W / H > 1.05 ? H * .2 : H * .125);
  let disco: [number, number] = [-9e3, -9e3], mano = 0, spinta = 0, quadro = 0;
  function passo(now: number) {
    quadro = 0; const dt = Math.min(50, now - (prima || now)); prima = now; tempi += dt; const R = raggio(), DUR = W / H > 1.05 ? 5200 : 5600;
    if (!fine) { mano += dt / DUR; const n = 5; const da = disco; const a = dove(Math.max(0, mano)); for (let i = 1; i <= n; i++) passata(da[0] < -8e3 ? a[0] : da[0] + ((a[0] - da[0]) * i) / n, da[0] < -8e3 ? a[1] : da[1] + ((a[1] - da[1]) * i) / n, R); disco = a; if (mano > .28) lucida(); if (mano >= 1) { fine = true; el.classList.add('finito'); disco = [-9e3, -9e3]; } }
    else if (spinta < 60) { spinta++; lucida(); }
    if (!fine || spinta <= 60) carica(1, mask);
    lx.x += (lx.tx - lx.x) * .05; lx.y += (lx.ty - lx.y) * .05; disegna(); if (attivo && (!fine || spinta < 60 || Math.abs(lx.tx - lx.x) + Math.abs(lx.ty - lx.y) > .002)) chiedi();
  }
  const chiedi = () => { quadro ||= requestAnimationFrame(passo); };
  function disegna() { gl!.viewport(0, 0, W, H); gl!.uniform2f(U('res'), W, H); gl!.uniform2f(U('disco'), disco[0] / H, 1 - disco[1] / H); gl!.uniform1f(U('raggio'), raggio() / H); gl!.uniform1f(U('giro'), tempi * .011); gl!.uniform1f(U('tempo'), tempi / 1000); gl!.uniform2f(U('luce'), lx.x * W / H - .25, lx.y - .1); gl!.drawArrays(gl!.TRIANGLES, 0, 3); }
  const ricomincia = () => { quale++; mano = 0; spinta = 0; fine = false; disco = [-9e3, -9e3]; el.classList.remove('finito'); getta(); pulisci(ridotto); if (ridotto) fine = true; carica(1, mask); prima = 0; chiedi(); };
  misura(); if (ridotto) { fine = true; spinta = 60; el.classList.add('finito'); } carica(1, mask); disegna(); el.classList.add('pronto'); if (!ridotto) setTimeout(chiedi, 350);
  new ResizeObserver(() => { if (misura()) { carica(1, mask); disegna(); chiedi(); } }).observe(cv);
  new IntersectionObserver(([e]) => { attivo = e.isIntersecting; if (attivo) { prima = 0; chiedi(); } }).observe(el);
  el.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const r = cv.getBoundingClientRect(); lx.tx = (e.clientX - r.left) / r.width; lx.ty = 1 - (e.clientY - r.top) / r.height; chiedi(); });
  addEventListener('scroll', () => { if (!attivo) return; lx.ty = .5 + (scrollY / innerHeight) * .9; chiedi(); }, { passive: true });
  el.querySelector('[data-altra]')?.addEventListener('click', ricomincia);
  if (location.hash === '#ripresa') (window as any).__scena = { passo };
}
