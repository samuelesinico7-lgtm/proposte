// Il tavolo in tre dimensioni: si costruisce dalle misure, cambia gambe e finitura, si allunga. Misure in metri.
import * as T from 'three';
export type Gamba = 'sciabola' | 'spillo' | 'tornita' | 'curva';
export interface Stato { l: number; p: number; g: Gamba; piano: string; base: string; ap: number; ant: number; cass: number; piatti: boolean }
type RGB = [number, number, number];
// Scale di colore: dall'ombra della vena alla luce. Le laccature coprono quasi tutta la venatura.
export const FINITURE: Record<string, { n: string; c: RGB[]; lacca?: boolean }> = {
  scuro: { n: 'Noce scuro', c: [[21, 10, 5], [56, 29, 15], [92, 52, 28], [128, 78, 46]] }, medio: { n: 'Noce medio', c: [[38, 19, 9], [90, 50, 24], [140, 84, 43], [182, 122, 72]] }, chiaro: { n: 'Noce chiaro', c: [[66, 37, 17], [132, 84, 44], [176, 122, 72], [211, 163, 108]] },
  naturale: { n: 'Noce naturale', c: [[84, 57, 37], [146, 108, 75], [182, 145, 107], [211, 180, 143]] }, ciliegio: { n: 'Tinta ciliegio', c: [[62, 18, 8], [132, 50, 22], [176, 80, 38], [206, 114, 62]] },
  bianco: { n: 'Bianco anticato', c: [[196, 188, 172], [226, 220, 207], [234, 229, 218], [240, 236, 226]], lacca: true }, tortora: { n: 'Tortora', c: [[122, 112, 101], [151, 141, 129], [159, 149, 137], [168, 158, 146]], lacca: true }, nero: { n: 'Nero', c: [[14, 13, 13], [27, 26, 25], [33, 31, 30], [42, 40, 38]], lacca: true },
};
const B = import.meta.env.BASE_URL.replace(/\/$/, ''), H = .8, SP = .032, SPO = .06;
const carica = (n: string) => new Promise<HTMLImageElement>((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = `${B}/img/${n}.webp`; });
const liscio = (t: number) => t * t * (3 - 2 * t), tra = (a: number, b: number, t: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));

// Un solido ottenuto facendo salire una sezione lungo la gamba: quadra, tonda o a metà strada.
function gamba(tipo: Gamba, h: number, sx: number, sz: number) {
  const giri = 28, piani = 96, pos: number[] = [], uv: number[] = [], idx: number[] = [];
  const sez = (t: number): [number, number, number] => { // t: 0 in alto, 1 a terra -> semilato, esponente (2 tondo, 9 quadro), scostamento in diagonale
    const blocco = .135 / h; if (t < blocco) return [.041, 11, 0]; const k = (t - blocco) / (1 - blocco);
    if (tipo === 'spillo') { const s = tra(0, .035, k); return [k < .035 ? .041 - .013 * Math.sin(s * Math.PI) : .040 - .021 * k + (k > .93 ? .004 : 0), 11, 0]; }
    if (tipo === 'sciabola') return [.041 - .018 * liscio(k), 11, .062 * k * k - .012 * Math.sin(k * Math.PI)];
    if (tipo === 'curva') return [.043 + .010 * Math.sin(tra(0, .3, k) * Math.PI) - .025 * liscio(tra(.12, .82, k)) + .012 * tra(.86, .97, k) - .004 * tra(.97, 1, k), 11 - 7.5 * tra(0, .2, k), .040 * Math.sin(tra(0, .42, k) * Math.PI) * (1 - k) - .026 * Math.sin(tra(.38, .9, k) * Math.PI) + .034 * liscio(tra(.76, 1, k))];
    const p: [number, number][] = [[0, .041], [.012, .030], [.03, .044], [.05, .045], [.065, .030], [.085, .028], [.12, .036], [.2, .046], [.27, .044], [.32, .031], [.335, .040], [.352, .040], [.37, .029], [.42, .035], [.8, .026], [.84, .022], [.855, .031], [.875, .032], [.89, .023], [.94, .031], [.97, .029], [1, .020]];
    let i = 0; while (i < p.length - 2 && p[i + 1][0] < k) i++; return [p[i][1] + (p[i + 1][1] - p[i][1]) * liscio(tra(p[i][0], p[i + 1][0], k)), 2, 0];
  };
  for (let j = 0; j <= piani; j++) { const t = j / piani, [r, e, o] = sez(t), y = h * (1 - t); for (let i = 0; i <= giri; i++) { const a = (i / giri) * Math.PI * 2 + Math.PI / 4, c = Math.cos(a), s = Math.sin(a), q = r / (Math.abs(c) ** e + Math.abs(s) ** e) ** (1 / e); pos.push(c * q + o * sx, y, s * q + o * sz); uv.push(y / 1.1, (i / giri) * .42 + .1 * sx + .2 * sz); } }
  for (let j = 0; j < piani; j++) for (let i = 0; i < giri; i++) { const a = j * (giri + 1) + i, b = a + giri + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
// Lastra con il bordo a becco di civetta. I lati `vivi` (sinistra, destra) restano dritti, per gli allunghi che si accostano.
const BECCO: [number, number][] = [[.012, 0], [.003, .003], [0, .009], [0, .013], [.006, .017], [.013, .022], [.017, .028], [.019, .032]];
function lastra(l: number, p: number, du: number, vivi: [boolean, boolean] = [false, false], r = .012) {
  const pos: number[] = [], uv: number[] = [], idx: number[] = []; const S = 8, giro: [number, number, number, number][] = [];
  for (let q = 0; q < 4; q++) for (let k = 0; k <= S; k++) { const a = (q + k / S) * Math.PI / 2, x = q === 0 || q === 3 ? 1 : -1, z = q < 2 ? 1 : -1; giro.push([x, z, Math.cos(a), Math.sin(a)]); }
  const n = giro.length, punto = (i: number, d: number): [number, number] => { const [x, z, c, s] = giro[i % n], v = vivi[x < 0 ? 0 : 1], rr = v ? .0015 : r, dx = v ? 0 : d; return [x * (l / 2 - rr - dx) + c * rr, z * (p / 2 - rr - d) + s * rr]; };
  BECCO.forEach(([d, y]) => { for (let i = 0; i <= n; i++) { const [x, z] = punto(i, d); pos.push(x, -y, z); uv.push((x + du) / 2.56, (z - y) / 1.28); } });
  for (let j = 0; j < BECCO.length - 1; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + n + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  for (const su of [true, false]) { const c = pos.length / 3, y = su ? 0 : -SP, d = su ? BECCO[0][0] : BECCO.at(-1)![0]; pos.push(0, y, 0); uv.push(du / 2.56, 0); for (let i = 0; i <= n; i++) { const [x, z] = punto(i, d); pos.push(x, y, z); uv.push((x + du) / 2.56, z / 1.28); } for (let i = 0; i < n; i++) su ? idx.push(c, c + i + 2, c + i + 1) : idx.push(c, c + i + 1, c + i + 2); }
  let g: T.BufferGeometry = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g = g.toNonIndexed(); g.computeVertexNormals();
  return g;
}
function asse(w: number, h: number, d: number, seme = 0) { const g = new T.BoxGeometry(w, h, d), u = g.attributes.uv as T.BufferAttribute, p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < u.count; i++) { const lung = w >= d ? p.getX(i) : p.getZ(i), alt = Math.abs(n.getY(i)) > .5 ? (w >= d ? p.getZ(i) : p.getX(i)) : p.getY(i); u.setXY(i, lung / 2.56 + seme, alt / 1.28 + seme * 1.7); } return g; }

export class Tavolo {
  r: T.WebGLRenderer; s = new T.Scene(); cam = new T.PerspectiveCamera(26, 1, .1, 40); gruppo = new T.Group(); st: Stato; giro = -.62; alto = .40; monta = 1; vicino = 1; quotaCb?: (p: Record<string, [number, number]>) => void;
  private legno!: { piano: HTMLImageElement; gamba: HTMLImageElement }; private mat: Record<string, T.MeshPhysicalMaterial> = {}; private tex = new Map<string, T.Texture>(); private pz: Record<string, T.Object3D> = {}; private sporco = true; private vivo = true; private ombra!: T.Mesh; private porc: T.Material; private piattoG: T.BufferGeometry; private raf = 0; private vista = true; private larg = 0; private alt = 0; private sole: T.DirectionalLight;
  constructor(public cv: HTMLCanvasElement, st: Stato) {
    this.st = { ...st }; const r = (this.r = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, powerPreference: 'high-performance' })); r.outputColorSpace = T.SRGBColorSpace; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.02; r.shadowMap.enabled = true; r.shadowMap.type = T.VSMShadowMap;
    // Un interno chiaro con due finestre: basta a dare i riflessi alla vernice.
    const e = new T.Scene(), stanza = new T.Mesh(new T.BoxGeometry(10, 6, 10), new T.MeshBasicMaterial({ color: 0x8f8b86, side: T.BackSide })); e.add(stanza); const luce = (x: number, y: number, z: number, w: number, h: number, c: number, k: number) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); };
    luce(-4.6, 1.6, -2.4, 2.2, 3.4, 0xe9f2ff, 9); luce(-4.6, 1.6, 1.4, 2.2, 3.4, 0xe9f2ff, 7); luce(1, 2.9, 0, 5, 5, 0xffffff, 1.5); luce(4.8, .6, 1, 3, 3, 0xffd9b0, 1.6); const pm = new T.PMREMGenerator(r); this.s.environment = pm.fromScene(e, .035).texture; this.s.environmentIntensity = .62; pm.dispose();
    const d = (this.sole = new T.DirectionalLight(0xfff0dc, 2.5)); d.position.set(-1.7, 4.6, -1.0); d.castShadow = true; d.shadow.mapSize.set(512, 512); Object.assign(d.shadow.camera, { left: -2.9, right: 2.9, top: 2.4, bottom: -2.4, near: 1, far: 9 }); d.shadow.radius = 11; d.shadow.blurSamples = 18; d.shadow.bias = -.0004; d.shadow.normalBias = .02; this.s.add(d);
    const t = new T.Mesh(new T.PlaneGeometry(9, 9), new T.ShadowMaterial({ opacity: .15 })); t.rotation.x = -Math.PI / 2; t.receiveShadow = true; this.s.add(t);
    const o = document.createElement('canvas'); o.width = o.height = 128; const x = o.getContext('2d')!, g = x.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, 'rgba(18,10,6,.50)'); g.addColorStop(.55, 'rgba(18,10,6,.24)'); g.addColorStop(1, 'rgba(18,10,6,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); this.ombra = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: new T.CanvasTexture(o), transparent: true, depthWrite: false })); this.ombra.rotation.x = -Math.PI / 2; this.ombra.position.y = .002; this.s.add(this.ombra);
    this.porc = new T.MeshPhysicalMaterial({ color: 0xf4f2ec, roughness: .16, clearcoat: .6 }); this.piattoG = new T.LatheGeometry([[0, .004], [.075, .004], [.085, .007], [.13, .019], [.133, .022], [.128, .0225], [.086, .011], [.074, .008], [0, .008]].map(([a, b]) => new T.Vector2(a, b)), 56); this.s.add(this.gruppo);
  }
  async pronto() { const [piano, gamba] = await Promise.all([carica('legno-piano'), carica('legno-gamba')]); this.legno = { piano, gamba }; for (const k of ['piano', 'base', 'gambe']) this.mat[k] = new T.MeshPhysicalMaterial({ roughness: .42, clearcoat: .28, clearcoatRoughness: .34 }); this.mat.interno = new T.MeshPhysicalMaterial({ color: 0xb98e5f, roughness: .8 }); this.mat.ottone = new T.MeshPhysicalMaterial({ color: 0x8a6a34, metalness: 1, roughness: .34 }); this.tinta(); this.ricostruisci(); new ResizeObserver(() => this.misura()).observe(this.cv); new IntersectionObserver((e) => { this.vista = e[0].isIntersecting; if (this.vista) this.ciclo(); }).observe(this.cv); this.misura(); this.ciclo(); }
  // Dà il colore alla venatura; "ant" (anticatura) scurisce i pori e consuma il lucido.
  private colora(quale: 'piano' | 'gamba', fin: string) {
    const ch = `${quale}|${fin}|${this.st.ant}`, gia = this.tex.get(ch); if (gia) return gia; const im = this.legno[quale], c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d', { willReadFrequently: true })!; x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, c.width, c.height), a = d.data, f = FINITURE[fin], L = new Uint8Array(768), ant = this.st.ant;
    for (let v = 0; v < 256; v++) { let z = Math.min(1, Math.max(0, (v / 255 - .15) / .65)); z = f.lacca ? .35 + z * .65 : z; if (ant) z = z < .5 ? .5 - .5 * Math.pow((.5 - z) * 2, 1 - ant * .22) : z; z *= 3; const i = Math.min(2, z | 0), q = z - i; for (let k = 0; k < 3; k++) L[v * 3 + k] = f.c[i][k] * (1 - q) + f.c[i + 1][k] * q; }
    let s = 7; for (let i = 0; i < a.length; i += 4) { const v = a[i] * 3; a[i] = L[v]; a[i + 1] = L[v + 1]; a[i + 2] = L[v + 2]; }
    x.putImageData(d, 0, 0); if (ant) { const caso = () => (s = (s * 16807) % 2147483647) / 2147483647; x.globalCompositeOperation = 'multiply'; for (let i = 0; i < 160 * ant; i++) { x.fillStyle = `rgba(${f.lacca ? '120,96,70' : '40,20,10'},${.25 + caso() * .4})`; x.beginPath(); x.ellipse(caso() * c.width, caso() * c.height, .8 + caso() * 2.4 * ant, .7 + caso() * 1.2, caso() * 3, 0, 7); x.fill(); } }
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.MirroredRepeatWrapping; t.anisotropy = 8; this.tex.set(ch, t); if (this.tex.size > 10) { const [k0, t0] = this.tex.entries().next().value!; if (!Object.values(this.mat).some((m) => m.map === t0)) { t0.dispose(); this.tex.delete(k0); } } return t;
  }
  tinta() { const { piano, base, ant } = this.st; this.mat.piano.map = this.colora('piano', piano); this.mat.base.map = this.colora('piano', base); this.mat.gambe.map = this.colora('gamba', base); for (const [k, f] of [['piano', piano], ['base', base], ['gambe', base]]) { this.mat[k].roughness = (FINITURE[f].lacca ? .5 : .4) + ant * .12; this.mat[k].clearcoat = .32 - ant * .11; this.mat[k].needsUpdate = true; } this.sporco = true; }
  private pezzo(n: string, g: T.BufferGeometry, m: T.Material, x: number, y: number, z: number, padre: T.Object3D = this.gruppo) { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; o.userData.casa = o.position.clone(); padre.add(o); if (n) this.pz[n] = o; return o; }
  ricostruisci() {
    this.gruppo.traverse((o) => { if ((o as T.Mesh).geometry && (o as T.Mesh).geometry !== this.piattoG) (o as T.Mesh).geometry.dispose(); }); this.gruppo.clear(); this.pz = {}; const { l, p, g, cass } = this.st, y = H - SP, ax = l / 2 - SPO - .041, az = p / 2 - SPO - .041, fh = .10, my = y - fh / 2;
    this.pezzo('piano', lastra(l, p, 0), this.mat.piano, 0, H, 0);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const o = this.pezzo(`g${sx}${sz}`, gamba(g, y, sx, sz), this.mat.gambe, sx * ax, 0, sz * az); o.userData.da = [sx * .55, 0, sz * .55]; }
    for (const sz of [-1, 1]) this.pezzo(`l${sz}`, asse(2 * ax - .07, fh, .022, .3 + sz * .2), this.mat.base, 0, my, sz * (az + .012)); for (const sx of [-1, 1]) this.pezzo(`t${sx}`, asse(.022, fh, 2 * az - .07, .6 + sx * .1), this.mat.base, sx * (ax + .012), my, 0);
    for (let i = 0; i < cass; i++) { const w = Math.min(.46, (l - .4) / (cass + .6)), cx = (i - (cass - 1) / 2) * (w + .14), c = new T.Group(); c.position.set(cx, my, az + .029); c.userData.casa = c.position.clone(); this.gruppo.add(c); this.pz['c' + i] = c; this.pezzo('', asse(w, fh - .03, .010, .15 + i * .3), this.mat.base, 0, 0, 0, c); this.pezzo('', new T.SphereGeometry(.011, 24, 16), this.mat.ottone, 0, 0, .018, c); this.pezzo('', new T.CylinderGeometry(.013, .015, .004, 24).rotateX(Math.PI / 2), this.mat.ottone, 0, 0, .007, c); }
    for (const sx of [-1, 1]) { const w = this.allungo(); this.pezzo(`a${sx}`, lastra(w, p, sx * 1.4, sx < 0 ? [false, true] : [true, false]), this.mat.piano, 0, H, 0); }
    this.apparecchia(); this.disponi();
  }
  allungo() { return Math.min(.5, this.st.l / 2 - .06); }
  totale() { return this.st.l + 2 * this.allungo() * this.st.ap; }
  posti(l = this.totale()) { const lato = Math.max(1, Math.floor((l - .12) / .6)), testa = this.st.p >= .8 ? 1 : 0; return 2 * lato + 2 * testa; }
  private np = -1;
  private apparecchia() { const g = (this.pz.piatti = new T.Group()); this.gruppo.add(g); this.np = -1; }
  // Mette ogni pezzo al suo posto secondo l'apertura (ap) e il montaggio (monta 0..1).
  disponi() {
    const { l, p, ap, piatti } = this.st, w = this.allungo(), m = this.monta; if (!this.pz.piano) return;
    for (const sx of [-1, 1]) { const o = this.pz[`a${sx}`], esce = liscio(tra(0, .82, ap)), sale = liscio(tra(.80, 1, ap)); o.visible = ap > .002; o.position.set(sx * (l / 2 - w / 2 - .02 + (w + .02) * esce), H - (SP + .003) * (1 - sale), 0); }
    const e = (a: number, b: number) => 1 - (1 - tra(a, b, m)) ** 3; for (const [k, o] of Object.entries(this.pz)) { const c = o.userData.casa as T.Vector3 | undefined; if (!c || k[0] === 'a') continue; o.position.copy(c); if (m >= 1) { o.rotation.set(0, 0, 0); o.visible = true; continue; }
      if (k[0] === 'g') { const i = (k.includes('g-1') ? 0 : 1) * .05 + (k.endsWith('-1') ? 0 : .025), q = e(i, .42 + i); o.position.x += o.userData.da[0] * (1 - q) * 1.6; o.position.z += o.userData.da[2] * (1 - q) * 1.6; o.position.y += (1 - q) * .5; o.rotation.set((1 - q) * -o.userData.da[2] * 1.6, 0, (1 - q) * o.userData.da[0] * 1.6); o.visible = m > i; } else if (k[0] === 'l' || k[0] === 't') { const i = k[0] === 'l' ? .30 : .38, q = e(i, i + .32), s = k.includes('-') ? -1 : 1; o.position[k[0] === 'l' ? 'z' : 'x'] += s * (1 - q) * 1.1; o.visible = m > i; } else if (k === 'piano') { const q = e(.56, .88); o.position.y += (1 - q) * 1.15; o.rotation.set((1 - q) * .22, 0, (1 - q) * .1); o.visible = m > .56; } else if (k[0] === 'c') { const q = e(.78, 1); o.position.z += (1 - q) * .55; o.visible = m > .78; } }
    const L = this.totale(), n = piatti && m >= 1 ? this.posti(ap > .97 ? L : ap < .03 ? l : L) : 0, g = this.pz.piatti as T.Group; if (n !== this.np) { const prima = g.children.length; for (let i = prima; i < n; i++) { const q = new T.Mesh(this.piattoG, this.porc); q.castShadow = q.receiveShadow = true; q.userData.t = 0; g.add(q); } this.np = n; }
    const lati = Math.max(0, (this.posti(L) - (p >= .8 ? 2 : 0)) / 2); g.children.forEach((q, i) => { q.userData.via = i >= n; const testa = p >= .8; let x = 0, z = 0; if (testa && i < 2) { x = (i ? 1 : -1) * (L / 2 - .19); z = 0; } else { const j = i - (testa ? 2 : 0), sp = Math.min(.62, (L - (testa ? .78 : .2)) / Math.max(1, lati - 1)), c = Math.floor(j / 2) - (lati - 1) / 2; x = (Number.isFinite(sp) ? sp : 0) * c; z = (j % 2 ? 1 : -1) * (p / 2 - .19); } q.userData.a = [x, z]; if (!q.userData.t) q.position.set(x, H, z); });
    this.ombra.scale.set((L + .55) * .98, p + .55, 1); (this.ombra.material as T.MeshBasicMaterial).opacity = tra(.35, 1, m); this.sporco = true;
  }
  set(n: Partial<Stato>) { const v = this.st; const a = { ...v, ...n }; this.st = a; if (!this.pz.piano) return; if (a.l !== v.l || a.p !== v.p || a.g !== v.g || a.cass !== v.cass) this.ricostruisci(); if (a.piano !== v.piano || a.base !== v.base || a.ant !== v.ant) this.tinta(); this.disponi(); }
  gira(da: number, su = 0) { this.giro += da; this.alto = Math.min(1.25, Math.max(.12, this.alto + su)); this.sporco = true; }
  misura() { const w = this.cv.clientWidth, h = this.cv.clientHeight; if (!w || !h) return; this.larg = w; this.alt = h; this.r.setPixelRatio(Math.min(devicePixelRatio, w < 700 ? 2 : 1.75)); this.r.setSize(w, h, false); this.sporco = true; this.ciclo(); }
  centro = [0, 0]; margine = 1.1;
  private inquadra() {
    const L = this.totale() + .1, P = this.st.p, c = this.cam, a = this.larg / this.alt; c.aspect = a; const d = new T.Vector3(Math.sin(this.giro) * Math.cos(this.alto), Math.sin(this.alto), Math.cos(this.giro) * Math.cos(this.alto)), m = new T.Vector3(0, .44, 0), des = new T.Vector3().crossVectors(new T.Vector3(0, 1, 0), d).normalize(), su = new T.Vector3().crossVectors(d, des), tv = Math.tan((c.fov * Math.PI) / 360), th = tv * a; let D = 0;
    for (const x of [-L / 2, L / 2]) for (const y of [0, .84]) for (const z of [-P / 2, P / 2]) { const v = new T.Vector3(x, y, z).sub(m), q = v.dot(d); D = Math.max(D, q + (Math.abs(v.dot(des)) * this.margine) / th, q + (Math.abs(v.dot(su)) * this.margine) / tv); } D *= this.vicino; this.distanza = this.distanza ? this.distanza + (D - this.distanza) * .12 : D; if (Math.abs(D - this.distanza) > .002) this.sporco = true; else this.distanza = D;
    c.position.copy(m).addScaledVector(d, this.distanza); c.lookAt(m); c.setViewOffset(this.larg, this.alt, -this.centro[0] * this.larg, -this.centro[1] * this.alt, this.larg, this.alt); c.updateMatrixWorld();
  }
  distanza = 0;
  private disegna() {
    this.sporco = false; this.inquadra(); const g = this.pz.piatti as T.Group | undefined; g && [...g.children].forEach((q) => { const u = q.userData; u.t += ((u.via ? 0 : 1) - u.t) * .16; if (u.via && u.t < .02) { g.remove(q); this.sporco = true; return; } if (!u.via && u.t > .995) u.t = 1; else this.sporco = true; const e = u.t, s = e < 1 ? 1 + Math.sin(e * Math.PI) * .06 : 1; q.scale.setScalar(Math.max(.001, Math.min(1, e * 1.3) * s)); q.position.x += (u.a[0] - q.position.x) * .3; q.position.z += (u.a[1] - q.position.z) * .3; q.position.y = H + (1 - e) * .28; if (Math.abs(u.a[0] - q.position.x) + Math.abs(u.a[1] - q.position.z) > .0008) this.sporco = true; });
    this.r.render(this.s, this.cam); if (this.quotaCb) { const L = this.totale() / 2, P = this.st.p / 2, f = Math.cos(this.giro) >= 0 ? 1 : -1, k = Math.sin(this.giro) >= 0 ? 1 : -1, q = (x: number, y: number, z: number): [number, number] => { const v = new T.Vector3(x, y, z).project(this.cam); return [(v.x + 1) / 2 * this.larg, (1 - v.y) / 2 * this.alt]; }; this.quotaCb({ a: q(-L, 0, f * (P + .16)), b: q(L, 0, f * (P + .16)), c: q(k * (L + .16), 0, -P), d: q(k * (L + .16), 0, P) }); }
  }
  chiedi() { this.sporco = true; this.ciclo(); }
  ciclo = () => { if (this.raf) return; const f = () => { this.raf = 0; if (!this.vista || !this.vivo || document.hidden) return; if (this.sporco) this.disegna(); this.raf = requestAnimationFrame(f); }; this.raf = requestAnimationFrame(f); };
}
export const MISURE = { l: [.9, 2.5], p: [.8, 1.5] };
