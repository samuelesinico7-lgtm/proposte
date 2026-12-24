// Uno pneumatico visto di fronte, disegnato dalla scheda grafica. giro: quanta strada ha fatto. piano = 1: solo l'impronta, stesa.
const F = `precision highp float;
uniform vec2 dim; uniform float giro, piano; const float R = 1.32, P = .46;
float s(float a, float b, float x){ return smoothstep(a, b, x); }
float taglio(float d, float w){ return s(w*.72, w*1.18, abs(d)); }
float fascia(float x, float p){ return mod(x + p*.5, p) - p*.5; }
float batt(vec2 p){ // 1 = gomma, 0 = scanalatura
  float u = p.x, a = abs(u), v = p.y, g = sign(u); float h = 1.;
  h = min(h, taglio(a - .235, .052)); h = min(h, taglio(a - .60, .060));
  float i = s(.27,.30,a) * (1. - s(.54,.565,a)); float d = fascia(v + a*.55*1. + g*.06, P*.5); h = min(h, mix(1., taglio(d, .020 + .012*(a-.28)), i));
  float d2 = fascia(v + a*.55 + g*.06 + P*.25, P*.5); h = min(h, mix(1., mix(.45, 1., taglio(d2, .0075)), i*(1.-s(.45,.47,a))));
  float c = 1. - s(.17,.195,a); float z = fascia(v + .05*sin(u*14.), P*.25); h = min(h, mix(1., mix(.4, 1., taglio(z, .0075)), c*(1.-s(.12,.135,a))));
  float o = s(.655,.675,a); float e = fascia(v - .10 - (a-.65)*(a-.65)*.9, P*.5); h = min(h, mix(1., taglio(e, .034), o)); float e2 = fascia(v - .10 - (a-.65)*(a-.65)*.9 + P*.25, P*.5); h = min(h, mix(1., mix(.45,1.,taglio(e2,.0075)), o*(1.-s(.86,.88,a))));
  return h; }
float ha(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
void main(){ vec2 q = (gl_FragCoord.xy / dim * 2. - 1.); float px = 2. / dim.x, as = dim.y / dim.x;
  if (piano > .5) { vec2 p = vec2(q.x, q.y * as + giro); float h = batt(p) * (1. - s(.93, .97, abs(q.x))); float gr = ha(floor(gl_FragCoord.xy/2.)); float a = s(.45,.75,h) * (.90 + .10*step(.12, gr)); gl_FragColor = vec4(vec3(.085,.086,.09)*a, a); return; }
  float y = q.y, th = asin(clamp(y, -.9999, .9999)); vec2 p = vec2(q.x, th*R*as/1.32*1.0 - giro);
  float sp = s(.80, 1., abs(q.x)); float e = .0022; float h = batt(p); vec2 g = vec2(batt(p+vec2(e,0.)) - h, batt(p+vec2(0.,e)) - h) / e;
  float cy = cos(th); vec3 n = normalize(vec3(sign(q.x)*sp*1.25, y, cy + .02)); n = normalize(n - vec3(g.x, g.y*cy, 0.) * .030);
  vec3 V = vec3(0,0,1), L1 = normalize(vec3(-.55,.75,.6)), L2 = normalize(vec3(.9,-.1,.35)); float d1 = max(dot(n,L1),0.), d2 = max(dot(n,L2),0.);
  float s1 = pow(max(dot(n, normalize(L1+V)),0.), 22.), s2 = pow(max(dot(n, normalize(L2+V)),0.), 16.), fr = pow(1. - max(n.z,0.), 3.);
  float gr = ha(floor(p*vec2(420.,420.))); vec3 c = vec3(.052,.054,.058)*(.35 + 1.5*d1) + vec3(.62,.66,.70)*s1*.42 + vec3(.55,.60,.68)*s2*.22 + vec3(.40,.44,.5)*fr*.18; c *= .93 + .1*gr;
  float so = min(batt(p + vec2(-.02, .03)), 1.); c *= mix(.16, 1., h) * mix(.62, 1., so); c *= .45 + .55*s(0., .5, cy);
  vec2 b = abs(vec2(q.x, y*as)) - vec2(1., as) + .20; float d = length(max(b,0.)) + min(max(b.x,b.y),0.) - .20; float a = 1. - s(-px*1.5, 0., d);
  float lato = s(.955, .985, abs(q.x)); c = mix(c, vec3(.03)+vec3(.2)*s1, lato*.5); gl_FragColor = vec4(pow(c * 1.55, vec3(.82)) * a, a); }`;
export type Gomma = { giro: number; misura: () => void; disegna: () => void };
export function gomma(c: HTMLCanvasElement, piano = false, max = 1400): Gomma | null {
  const g = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true }); if (!g) return null;
  const sh = (t: number, s: string) => { const x = g.createShader(t)!; g.shaderSource(x, s); g.compileShader(x); return x; }, P = g.createProgram()!; g.attachShader(P, sh(g.VERTEX_SHADER, 'attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }')); g.attachShader(P, sh(g.FRAGMENT_SHADER, F)); g.linkProgram(P); if (!g.getProgramParameter(P, g.LINK_STATUS)) return null; g.useProgram(P);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, 'a'), 2, g.FLOAT, false, 0, 0); const u = (n: string) => g.getUniformLocation(P, n), d = u('dim'), r = u('giro'); g.uniform1f(u('piano'), piano ? 1 : 0);
  const S: Gomma = { giro: 0, misura: () => { const q = Math.min(devicePixelRatio, 2, max / Math.max(c.clientWidth, c.clientHeight, 1)); c.width = Math.round(c.clientWidth * q); c.height = Math.round(c.clientHeight * q); g.viewport(0, 0, c.width, c.height); }, disegna: () => { g.uniform2f(d, c.width, c.height); g.uniform1f(r, S.giro); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.drawArrays(g.TRIANGLES, 0, 3); } }; S.misura(); return S;
}
