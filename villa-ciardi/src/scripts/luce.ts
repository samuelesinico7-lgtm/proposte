// La fotografia della villa sotto la luce di ogni ora: alba, giorno, tramonto, notte con le finestre accese.
const V = `#version 300 es
in vec2 p; out vec2 v; void main(){ v=p*.5+.5; gl_Position=vec4(p,0.,1.); }`;
const F = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D A,B,C; uniform vec4 taglio; uniform float ora,tempo,asp;
float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float s(float a,float b,float x){ return smoothstep(a,b,x); }
void main(){
  vec2 t=taglio.xy+vec2(v.x,1.-v.y)*taglio.zw; vec3 a=pow(texture(A,t).rgb,vec3(2.2)); vec3 m=texture(B,t).rgb, d=texture(C,t).rgb; float g=dot(a,vec3(.3,.59,.11));
  float notte=max(1.-s(5.2,7.,ora), s(18.9,21.2,ora)), alba=s(5.,6.6,ora)*(1.-s(7.,9.4,ora)), sera=s(15.8,18.6,ora)*(1.-s(19.3,20.9,ora));
  vec3 giorno=a*1.04; vec3 cA=mix(a,vec3(g),.28)*vec3(1.02,.74,.72)*.86, cS=pow(a,vec3(1.08))*vec3(1.34,.84,.46)*(.72+.5*g), cN=mix(a,vec3(g),.72)*vec3(.050,.066,.135)*(1.+.5*d.g);
  vec3 c=giorno; c=mix(c,cA,alba); c=mix(c,cS,sera*.92); c=mix(c,cN,notte);
  // cielo
  float y=clamp(t.y/.07,0.,1.), nu=n(vec2(t.x*7.-tempo*.012,t.y*42.))*.6+n(vec2(t.x*19.-tempo*.02,t.y*90.))*.4; vec3 cieA=mix(vec3(.42,.40,.62),vec3(1.,.55,.42),y)+nu*.12, cieS=mix(vec3(.36,.22,.34),vec3(1.25,.46,.12),y)+nu*vec3(.3,.1,.05), cieN=mix(vec3(.006,.008,.03),vec3(.022,.022,.066),y);
  vec2 q=vec2(t.x*1.487,t.y)*210.; vec2 ce=floor(q); float st=step(.90,h(ce))*smoothstep(.34,.0,length(fract(q)-.5-.25*(vec2(h(ce+3.),h(ce+7.))-.5)))*(.5+.5*sin(tempo*1.6+h(ce+1.)*40.)); cieN+=st*vec3(.9,.9,1.);
  vec3 cie=a*1.1; cie=mix(cie,cieA,alba); cie=mix(cie,cieS,sera); cie=mix(cie,cieN,notte); c=mix(c,cie,m.r*max(max(alba,sera),notte));
  // sole basso oltre le montagne
  vec2 so=vec2(mix(.10,.92,s(5.,19.,ora)),.05); float ds=length((t-so)*vec2(1.487,1.)); c+=(alba*vec3(.9,.42,.26)*exp(-ds*5.)*.55+sera*vec3(1.2,.46,.10)*exp(-ds*4.2)*.75)*(1.-.75*d.g);
  // foschia nella valle
  float ne=n(vec2(t.x*5.-tempo*.03,t.y*16.))*.6+n(vec2(t.x*13.+tempo*.02,t.y*34.))*.4, fo=d.r*(alba*(.35+.75*s(.32,.72,ne))+notte*.16+sera*.22)*(1.-m.r); c=mix(c,alba*vec3(.86,.58,.54)+notte*vec3(.030,.034,.08)+sera*vec3(.95,.42,.16),clamp(fo,0.,.9));
  // finestre: si accendono e si spengono una alla volta
  float r=d.b, acc=max(s(18.7+r*1.5,19.+r*1.5,ora),1.-s(5.+r*1.3,5.3+r*1.3,ora)); float acd=max(s(18.9,20.6,ora),1.-s(5.2,6.6,ora));
  c+=m.g*acc*vec3(1.75,.86,.26)*(.75+.5*g); c+=m.b*acd*vec3(.34,.155,.045)*(.35+1.6*g);
  c=c*(1.-.22*dot(v-.5,v-.5)*2.); c=c/(1.+max(c-.8,0.)*.6); o=vec4(pow(clamp(c,0.,1.),vec3(1./2.2))+(h(v*913.+fract(tempo))-.5)*.012,1.); }`;
export async function apriLuce(cv: HTMLCanvasElement, url: { foto: string; m: string; d: string }, fuoco: (asp: number) => [number, number, number]) {
  const gl = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power' }); if (!gl) return null; const im = await Promise.all([url.foto, url.m, url.d].map(async (s) => { const i = new Image(); i.src = s; await i.decode(); return i; }));
  const sh = (t: number, s: string) => { const x = gl.createShader(t)!; gl.shaderSource(x, s); gl.compileShader(x); return x; }, pr = gl.createProgram()!; gl.attachShader(pr, sh(gl.VERTEX_SHADER, V)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, F)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(pr)); return null; } gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const l = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0); const U = (n: string) => gl.getUniformLocation(pr, n);
  im.forEach((i, k) => { gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i); for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.uniform1i(U(['A', 'B', 'C'][k]), k); });
  let W = 0, H = 0; const u = { t: U('taglio'), o: U('ora'), s: U('tempo') };
  const misura = () => { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2, 2400 / Math.max(r.width, 1)); if (!r.width) return; W = cv.width = Math.round(r.width * d); H = cv.height = Math.round(r.height * d); gl.viewport(0, 0, W, H); };
  return { misura, disegna(ora: number, tempo: number, zoom = 1, giu = 0) { const A = 2725 / 1832, a = W / H, [fx, fy, z] = fuoco(a); let w = a > A ? 1 : a / A, h = a > A ? A / a : 1; w /= z * zoom; h /= z * zoom; gl.uniform4f(u.t, Math.max(0, Math.min(1 - w, fx - w / 2)), Math.max(0, Math.min(1 - h, fy - h / 2 + giu)), w, h); gl.uniform1f(u.o, ora); gl.uniform1f(u.s, tempo); gl.drawArrays(gl.TRIANGLES, 0, 3); } };
}
