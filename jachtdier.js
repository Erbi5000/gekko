// ===== HET 3D-DIER VOOR "OP JACHT" =====
// Geen los 3D-bestand: het dier wordt hier zelf gebouwd. Een buis van ringen langs een ruggengraat die echt achter de kop aan loopt,
// poten die om en om een stap zetten, en een huid die per soort en kleur wordt geschilderd.
// Maten: 1 = van neus tot achterpoten. Vooruit = +x van het dier, rechts = +z.

// prof: [afstand vanaf de neus, halve breedte, hoogte boven, hoogte onder]
const JDIER = {
  wimper:{ L:1.78, nek:.30, y:.100, kop:.045, prof:[[0,.012,.012,.012],[.012,.038,.026,.022],[.05,.066,.044,.034],[.11,.094,.068,.046],[.18,.118,.082,.054],[.235,.122,.080,.056],[.30,.086,.072,.058],[.36,.082,.076,.066],[.45,.104,.088,.080],[.65,.126,.094,.096],[.82,.108,.088,.082],[.95,.082,.074,.060],[1.04,.052,.056,.042],[1.2,.045,.047,.036],[1.45,.034,.034,.028],[1.68,.022,.020,.018],[1.78,.005,.005,.005]],
    poot:[[.43,.24,.10,1],[.90,.27,-.04,-1]], pl:.30, pr:[.040,.026], voet:'kleef', stap:.17, oog:{s:.112,y:.040,x:.080,r:.041,ring:'#8a6f56',iris:'#a8917c',pup:'spleet'}, bocht:.16, staart:.34, golf:[.030,.085], snel:2.5 },
  luipaard:{ L:1.66, nek:.29, y:.122, kop:.055, prof:[[0,.012,.012,.012],[.012,.036,.028,.022],[.05,.062,.050,.034],[.11,.088,.078,.044],[.18,.104,.086,.052],[.24,.096,.078,.054],[.30,.074,.068,.056],[.38,.082,.078,.068],[.50,.108,.094,.088],[.68,.122,.098,.098],[.84,.100,.088,.080],[.95,.072,.070,.054],[1.02,.050,.052,.040],[1.12,.072,.066,.050],[1.25,.080,.070,.052],[1.40,.060,.054,.042],[1.55,.030,.028,.024],[1.66,.005,.005,.005]],
    poot:[[.41,.24,.10,1],[.90,.26,-.04,-1]], pl:.30, pr:[.040,.024], voet:'klauw', stap:.16, oog:{s:.108,y:.052,x:.071,r:.036,ring:'#f6efdc',iris:'#b9a27e',pup:'spleet',lid:1}, bocht:.15, staart:.24, golf:[.030,.055], snel:2.4 },
  baard:{ L:2.02, nek:.32, y:.098, kop:.085, prof:[[0,.014,.012,.012],[.014,.040,.032,.022],[.06,.068,.056,.036],[.13,.106,.078,.048],[.20,.146,.088,.058],[.26,.152,.078,.066],[.33,.104,.066,.062],[.42,.130,.070,.068],[.58,.186,.080,.080],[.74,.180,.080,.078],[.88,.120,.070,.062],[.98,.078,.060,.046],[1.12,.056,.050,.036],[1.45,.036,.034,.026],[1.80,.018,.018,.014],[2.02,.004,.004,.004]],
    poot:[[.42,.29,.09,1],[.90,.31,-.05,-1]], pl:.35, pr:[.050,.030], voet:'klauw', stap:.18, oog:{s:.115,y:.046,x:.080,r:.029,ring:'#c59a5a',iris:'#c9812c',pup:'rond',lid:1}, bocht:.13, staart:.20, golf:[.026,.075], snel:2.7 },
  slang:{ L:4.3, nek:.22, y:.052, kop:.02, prof:[[0,.010,.010,.010],[.010,.030,.022,.018],[.04,.046,.034,.024],[.10,.058,.042,.028],[.16,.054,.040,.030],[.22,.040,.036,.032],[.40,.046,.042,.040],[1.0,.060,.055,.050],[2.0,.068,.062,.052],[3.0,.060,.055,.050],[3.7,.040,.038,.036],[4.1,.022,.021,.020],[4.3,.004,.004,.004]],
    poot:[], oog:{s:.075,y:.022,x:.047,r:.0155,ring:'#5a2a16',iris:'#b5551e',pup:'rond'}, bocht:.2, staart:.2, golf:[0,0], snel:2.1 },
  tak:{ L:1.32, nek:.10, y:.20, kop:.02, prof:[[0,.006,.006,.006],[.012,.020,.018,.016],[.05,.025,.021,.018],[.085,.019,.017,.015],[.11,.022,.020,.018],[.30,.020,.019,.018],[.44,.027,.024,.022],[.62,.026,.024,.022],[.90,.024,.022,.020],[1.15,.020,.018,.016],[1.27,.017,.014,.012],[1.32,.003,.003,.003]],
    poot:[[.10,.20,.44,1],[.40,.42,.10,1],[.56,.42,-.32,-1]], pl:.62, pr:[.013,.008], voet:'haak', stap:.24, oog:{s:.045,y:.012,x:.021,r:.0075,ring:'#6e7a3a',iris:'#3a3218',pup:'vol'}, bocht:.05, staart:.05, golf:[.004,.004], snel:1.5 }
};
const JKLEUR = {
  wimper:{ flame:{b:'#9a5c2c',l:'#b97c42',r:'#efd9a4',v:'#e9c98c',buik:'#d9b27c',vlek:.35}, harlekijn:{b:'#8a2e14',l:'#b04a22',r:'#f0dcae',v:'#f0d9a8',buik:'#d99a6a',vlek:1}, dalmatier:{b:'#8c8a50',l:'#a9a56a',r:'#cfc794',v:'#c9c290',buik:'#cdc79a',stip:1,vlek:.1} },
  luipaard:{ normaal:{b:'#d3a24a',l:'#e9c983',z:'#241710',buik:'#f6ead6',st:'#cbb3bd',n:1}, tangerine:{b:'#dd8a2e',l:'#eeab5a',z:'#4a2410',buik:'#fbe6cc',st:'#f2783a',n:.12}, macksnow:{b:'#d6d2dc',l:'#ece9f0',z:'#1d181c',buik:'#f8f5f6',st:'#d8cfe0',n:1} },
  baard:{ normaal:{b:'#b88a4e',l:'#e2c48c',z:'#7a5228',buik:'#ead9b4'}, rood:{b:'#b94f22',l:'#eb9a5c',z:'#7a2a10',buik:'#efc79a'}, hypo:{b:'#dcbd86',l:'#f6e6c2',z:'#bd945a',buik:'#f8efd8'} },
  slang:{ normaal:{b:'#c1733c',l:'#d49a62',z:'#8c2616',rand:'#26100a',buik:'#ecd9b8'}, amel:{b:'#f0a674',l:'#fbd2ae',z:'#d23a20',rand:'#fff0de',buik:'#fdeede',oog:'#c4372a'}, anery:{b:'#96908b',l:'#b8b1aa',z:'#443c39',rand:'#141010',buik:'#dcd6cc',oog:'#77706a'} },
  tak:{ groen:{b:'#86964c',l:'#aeb878',z:'#5c7428',buik:'#9fb36a'}, bruin:{b:'#7c5a36',l:'#a3805a',z:'#4e351c',buik:'#96744c'} }
};
const jRuis = z => () => { z = (z*16807) % 2147483647; return z/2147483647; };
const jDoek = (b, h) => { const c = document.createElement('canvas'); c.width = b; c.height = h; return c; };

// ---------- de huid ----------
// Liggend vel: x = van neus naar staart, y = rondom (midden = rug, boven en onder = buik).
function jHuid(soort, kleur){
  const J = JDIER[soort], K = JKLEUR[soort][kleur] || Object.values(JKLEUR[soort])[0], W = soort === 'slang' ? 2048 : 1024, H = 512, c = jDoek(W, H), x = c.getContext('2d'), r = jRuis(91), X = s => s/J.L*W, Y = v => H/2 + v*H/2;   // v: 0 = rug, 1 = buik
  const g = x.createLinearGradient(0, 0, 0, H); [[0,K.buik],[.13,K.buik],[.24,K.l],[.36,K.b],[.5,K.b],[.64,K.b],[.76,K.l],[.87,K.buik],[1,K.buik]].forEach(q => g.addColorStop(...q)); x.fillStyle = g; x.fillRect(0, 0, W, H);
  const vlek = (s, v, a, b, kl, o=1, hoek=0) => { x.globalAlpha = o; x.fillStyle = kl; x.beginPath(); const n = 18, f = r()*9; for(let i=0;i<n;i++){ const h = i/n*6.283, kl_ = Math.min(1, Math.max(a, b)/26), k = 1 - .18*kl_ + (.05 + .13*kl_)*Math.sin(h*2 + f) + .13*kl_*Math.sin(h*5 + f*2), px = Math.cos(h + hoek)*a*k, py = Math.sin(h + hoek)*b*k; i ? x.lineTo(X(s) + px, Y(v) + py) : x.moveTo(X(s) + px, Y(v) + py); } x.closePath(); x.fill(); x.globalAlpha = 1; };
  const kr = v => Math.abs(v) < .58, tussen = (a, b) => a + r()*(b - a);
  for(let i=0;i<900;i++) vlek(r()*J.L, tussen(-.75, .75), tussen(2, 9), tussen(2, 7), r() < .5 ? K.l : K.z || K.b, .10);
  if(soort === 'wimper'){
    // lichte rugband met een golvende rand, en een lichte kop
    const band = (s0, s1, f, o) => { x.fillStyle = K.r; x.globalAlpha = o; x.beginPath(); const n = 160; for(let k=0;k<2;k++) for(let i=0;i<=n;i++){ const t = k ? 1 - i/n : i/n, s = s0 + (s1 - s0)*t, w = f(s)*(1 + .16*Math.sin(s*41 + k*2) + .10*Math.sin(s*93 + k)); x.lineTo(X(s), Y(k ? w : -w)); } x.fill(); x.globalAlpha = 1; };
    band(.0, .31, s => s < .1 ? .30 : .30 + (s - .1)*.9, .82); band(.30, 1.0, s => .20 + .07*Math.sin(s*19), .92); band(1.0, 1.78, s => .34 + .16*Math.sin(s*11), .85);
    for(let i=0;i<70;i++) vlek(tussen(.05, .3), tussen(-.3, .3), tussen(4, 13), tussen(4, 12), K.b, .30);
    for(let i=0;i<26;i++) vlek(tussen(.33, 1), tussen(-.10, .10), tussen(6, 14), tussen(4, 10), K.l, .45);
    for(let i=0;i<240*K.vlek;i++){ const k = r() < .5 ? 1 : -1; vlek(tussen(.36, 1), k*tussen(.33, .66), tussen(4, 17), tussen(6, 20), K.v, tussen(.55, .95)); }
    for(let i=0;i<40;i++) vlek(tussen(1.02, 1.75), tussen(-.6, .6), tussen(4, 12), tussen(6, 18), K.b, .5);
    if(K.stip) for(let i=0;i<150;i++) vlek(tussen(.12, 1.7), tussen(-.62, .62), tussen(2.5, 7), tussen(3, 9), '#15130d', .92);
  }
  if(soort === 'luipaard'){
    x.fillStyle = K.n > .5 ? '#f3ead8' : K.l; x.globalAlpha = .55; x.fillRect(0, H*.14, X(.27), H*.72); x.globalAlpha = 1;
    // staart met banden
    for(let i=0;i<7;i++){ const s = 1.04 + i*.088, licht = i % 2 === 0; x.globalAlpha = .9; x.fillStyle = licht ? (K.n > .5 ? '#f1e6ea' : '#ffd9b0') : K.st; x.beginPath(); for(let q=0;q<=20;q++) x.lineTo(X(s + .012*Math.sin(q*1.1)), H*q/20); for(let q=20;q>=0;q--) x.lineTo(X(s + .095 + .012*Math.sin(q*1.3)), H*q/20); x.fill(); x.globalAlpha = 1; }
    const P = []; let po = 0; while(P.length < 250*K.n + 12 && po++ < 9000){ const s = tussen(.02, 1.62), v = tussen(-.66, .66), kop = s < .27, d = kop ? 13 : 21; if(P.every(q => Math.hypot(X(s) - q[0], (Y(v) - q[1])*.8) > d)){ P.push([X(s), Y(v)]); vlek(s, v, kop ? tussen(3.5, 8) : tussen(5, 10.5), kop ? tussen(5, 12) : tussen(7, 15), K.z, .93); } }
    for(let i=0;i<500;i++) vlek(tussen(.3, 1), tussen(-.75, .75), 2.2, 3, '#fff3d0', .28);
  }
  if(soort === 'baard'){
    for(let i=0;i<7;i++){ const s = .40 + i*.085; vlek(s, 0, 40, 92, K.z, .42); for(const k of [-1, 1]) vlek(s + .02, k*.17, 15, 21, K.l, .95, k*.4); }
    x.globalAlpha = .55; x.fillStyle = K.l; for(const k of [-1, 1]){ x.beginPath(); for(let i=0;i<=40;i++){ const s = .3 + i/40*.66; x.lineTo(X(s), Y(k*(.33 + .02*Math.sin(s*40)))); } for(let i=40;i>=0;i--){ const s = .3 + i/40*.66; x.lineTo(X(s), Y(k*(.39 + .02*Math.sin(s*33)))); } x.fill(); } x.globalAlpha = 1;
    for(let i=0;i<13;i++) vlek(1.02 + i*.078, 0, 13, 210, i % 2 ? K.z : K.l, .55);
    for(let i=0;i<700;i++) vlek(tussen(0, 1.0), tussen(-.6, .6), tussen(2, 4), tussen(3, 5), r() < .6 ? K.l : K.z, .5);
    for(const k of [-1, 1]) vlek(.2, k*.36, 26, 20, K.z, .35);
  }
  if(soort === 'slang'){
    x.fillStyle = K.rand; for(let s=.4;s<J.L;s+=.05) for(const k of [-1, 1]) if(r() < .6){ x.globalAlpha = .7; x.fillRect(X(s), Y(k*.93) - 14, X(.034), 28); } x.globalAlpha = 1;
    const zadel = (s, a, b) => { vlek(s, 0, a + 6, b + 7, K.rand, .95); x.save(); vlek(s, 0, a, b, K.z, 1); x.restore(); vlek(s, 0, a*.55, b*.5, K.b, .16); };
    for(let s=.30;s<4.2;s+=.142) zadel(s, 25, s > 3.6 ? 84 : 104); for(let s=.37;s<4.1;s+=.142) for(const k of [-1, 1]){ vlek(s, k*.60, 12, 20, K.rand, .8); vlek(s, k*.60, 8, 15, K.z, .95); }
    // speerpunt op de kop en een streep door het oog
    x.strokeStyle = K.rand; x.lineWidth = 5; x.fillStyle = K.z; for(const k of [-1, 1]){ x.beginPath(); x.moveTo(X(.30), Y(k*.24)); x.quadraticCurveTo(X(.16), Y(k*.34), X(.085), Y(0)); x.lineTo(X(.13), Y(0)); x.quadraticCurveTo(X(.19), Y(k*.12), X(.30), Y(k*.08)); x.closePath(); x.fill(); x.stroke(); x.beginPath(); x.lineWidth = 9; x.moveTo(X(.055), Y(k*.30)); x.lineTo(X(.18), Y(k*.62)); x.stroke(); x.lineWidth = 5; }
  }
  if(soort === 'tak'){ for(let s=.11;s<1.3;s+=.095){ x.globalAlpha = .6; x.fillStyle = K.z; x.fillRect(X(s), 0, 5, H); x.fillStyle = K.l; x.fillRect(X(s) + 5, 0, 7, H); } x.globalAlpha = .4; x.fillStyle = K.l; x.fillRect(0, H/2 - 6, W, 12); x.globalAlpha = 1; for(let i=0;i<120;i++) vlek(r()*1.3, tussen(-.7, .7), 3, 5, K.z, .5); }
  // bek en neusgaten
  if(soort !== 'tak'){ x.strokeStyle = 'rgba(40,18,10,.75)'; x.lineWidth = 3; const e = soort === 'slang' ? .15 : .19; for(const k of [-1, 1]){ x.beginPath(); x.moveTo(X(.012), Y(k*.54)); x.quadraticCurveTo(X(e*.5), Y(k*.60), X(e), Y(k*.55)); x.stroke(); x.fillStyle = 'rgba(30,12,8,.8)'; x.beginPath(); x.ellipse(X(.020), Y(k*.26), 2.2, 7, 0, 0, 7); x.fill(); if(soort !== 'slang'){ x.beginPath(); x.ellipse(X(.235), Y(k*.50), 4, 9, 0, 0, 7); x.fill(); } } }
  return {c, K};
}
// schubben: een hoogtekaart wordt een normaalkaart
function jSchub(maat, ruit){
  const N = 256, h = new Float32Array(N*N), n = maat, r = jRuis(17), P = []; for(let j=0;j<n;j++) for(let i=0;i<n;i++) P.push([(i + (j % 2)*.5 + (r() - .5)*(ruit ? 0 : .35))*N/n, (j + .5 + (r() - .5)*(ruit ? 0 : .35))*N/n]);
  const R = N/n*.62; for(const [px, py] of P) for(let y=Math.floor(py - R);y<=py + R;y++) for(let x=Math.floor(px - R);x<=px + R;x++){ const d = ruit ? (Math.abs(x - px) + Math.abs(y - py))/R*.78 : Math.hypot(x - px, y - py)/R; if(d < 1){ const i = ((y + N) % N)*N + (x + N) % N; h[i] = Math.max(h[i], Math.sqrt(1 - d*d)); } }
  const c = jDoek(N, N), x = c.getContext('2d'), im = x.createImageData(N, N), k = ruit ? 1.6 : 2.4; for(let j=0;j<N;j++) for(let i=0;i<N;i++){ const a = (h[j*N + (i + 1) % N] - h[j*N + (i + N - 1) % N])*k, b = (h[((j + 1) % N)*N + i] - h[((j + N - 1) % N)*N + i])*k, l = Math.hypot(a, b, 1), q = (j*N + i)*4; im.data[q] = (-a/l*.5 + .5)*255; im.data[q+1] = (b/l*.5 + .5)*255; im.data[q+2] = (1/l*.5 + .5)*255; im.data[q+3] = 255; } x.putImageData(im, 0, 0); return c;
}
function jOog(o, K){
  const c = jDoek(256, 128), x = c.getContext('2d'), iris = K.oog || o.iris; x.fillStyle = o.pup === 'vol' ? iris : o.ring; x.fillRect(0, 0, 256, 128); if(o.pup === 'vol') return c;
  const g = x.createRadialGradient(128, 64, 4, 128, 64, 44); g.addColorStop(0, iris); g.addColorStop(.7, iris); g.addColorStop(1, '#2a1a10'); x.fillStyle = g; x.beginPath(); x.ellipse(128, 64, 46, 44, 0, 0, 7); x.fill(); const r = jRuis(5); x.lineWidth = 1; for(let i=0;i<150;i++){ const a = r()*6.283, l = 14 + r()*26; x.strokeStyle = r() < .5 ? 'rgba(255,240,210,.28)' : 'rgba(40,20,10,.28)'; x.beginPath(); x.moveTo(128 + Math.cos(a)*10, 64 + Math.sin(a)*10); x.lineTo(128 + Math.cos(a)*l, 64 + Math.sin(a)*l); x.stroke(); }
  x.fillStyle = '#080504'; x.beginPath(); o.pup === 'spleet' ? x.ellipse(128, 64, 11, 37, 0, 0, 7) : x.arc(128, 64, 20, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.95)'; x.beginPath(); x.arc(114, 46, 7, 0, 7); x.fill(); return c;
}

// ---------- het dier zelf ----------
class JachtDier {
  constructor(soort, kleur, {anis=4}={}){
    const T = THREE, J = this.J = JDIER[soort]; this.soort = soort; this.weg_ = []; const bij = x => { this.weg_.push(x); return x; }; this.groep = new T.Group();
    const {c, K} = jHuid(soort, kleur), tex = (cv, kl=true) => { const t = bij(new T.CanvasTexture(cv)); if(kl) t.colorSpace = T.SRGBColorSpace; t.anisotropy = anis; t.wrapS = t.wrapT = T.RepeatWrapping; return t; };
    const nt = tex(jSchub(soort === 'slang' ? 16 : 18, soort === 'slang'), false); nt.repeat.set(soort === 'slang' ? 15 : J.L*3, 2);
    this.mat = bij(new T.MeshStandardMaterial({map:tex(c), normalMap:nt, roughness:soort === 'slang' ? .36 : .62})); this.mat.normalScale.set(.55, .55);
    // lijf
    this.NR = soort === 'slang' ? 150 : 76; this.NS = 18; const s = this.s = []; for(let i=0;i<this.NR;i++){ const t = i/(this.NR - 1); s.push(J.L*(soort === 'slang' ? t : t < .3 ? t*.62 : .186 + (t - .3)*1.163)); } s[this.NR - 1] = J.L;
    this.pr = s.map(q => this.profiel(q)); this.lijf = this.buis(this.NR, this.NS, (i, j) => [s[i]/J.L, j/this.NS], this.mat);
    // de ruggengraat: punten die achter elkaar aan lopen
    this.dl = J.L/48; this.NP = 49; this.pt = []; this.x = 0; this.z = 0; this.h = 0; this.v = 0; this.af = 0; this.kijk = 0; this.kijkW = 0; this.t = Math.random()*9; this.hoog = 0; this.tong = 0; this.sluip = 0; this.kwis = 0; this.buk = 0; this.kauw = 0; this.schud = 0;
    // kop: ogen, wimpers, stekels
    const kop = this.kopG = new T.Group(), o = J.oog, og = bij(new T.SphereGeometry(o.r, 20, 14)), om = bij(new T.MeshStandardMaterial({map:tex(jOog(o, K)), roughness:.12})), kp = this.profiel(o.s), sm = this.stekelM = bij(new T.MeshStandardMaterial({color:soort === 'wimper' ? K.r : K.l || K.b, roughness:.7}));
    for(const k of [-1, 1]){ const q = new T.Mesh(og, om); q.position.set(-o.s, o.y, k*o.x); q.rotation.set(k*-.20, k*-1.02, 0, 'YXZ'); q.castShadow = true; kop.add(q); if(o.lid){ const l = new T.Mesh(bij(new T.SphereGeometry(o.r*1.10, 18, 8, 0, 6.283, 0, 1.02)), bij(new T.MeshStandardMaterial({color:soort === 'luipaard' ? K.l : K.b, roughness:.7}))); l.position.copy(q.position); l.rotation.x = k*-.92; kop.add(l); } }
    const kegels = []; const kegel = (x, y, z, l, d, nx, ny, nz) => { const g = new T.ConeGeometry(d, l, 5); g.translate(0, l/2, 0); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(nx, ny, nz).normalize())); g.translate(x, y, z); kegels.push(g); };
    if(soort === 'wimper') for(const k of [-1, 1]) for(let i=0;i<15;i++){ const q = .085 + i*.0155, p = this.profiel(q), w = i < 5 ? .5 : 0; kegel(-q, p[2]*(.80 - i*.006) + (i < 5 ? .014 : 0), k*p[1]*(.60 + i*.006 + (w ? .12 : 0)), i < 5 ? .026 : .019, .0052, -.15, 1, k*(w ? .9 : .7)); }
    if(soort === 'baard') for(const k of [-1, 1]){ for(let i=0;i<11;i++){ const q = .165 + i*.013, p = this.profiel(q); kegel(-q, -p[3]*.12 - (i % 2)*.014, k*p[1]*.96, .034 + (i % 3)*.006, .0075, -.7, -.12, k); } for(let i=0;i<7;i++) kegel(-.262 - (i % 2)*.012, .062 - i*.008, k*(.02 + i*.017), .026, .007, -1, .6, k*.35*i/6); }
    if(kegels.length){ const g = bij(T.mergeGeometries(kegels)); kegels.forEach(q => q.dispose()); const q = new T.Mesh(g, sm); q.castShadow = true; kop.add(q); }
    if(soort === 'tak'){ const vm = bij(new T.MeshStandardMaterial({color:K.l, roughness:.8})); this.voel = [-1, 1].map(k => { const g = bij(new T.CylinderGeometry(.0022, .0045, .46, 5, 1)); g.translate(0, .23, 0); g.rotateZ(-Math.PI/2); const q = new T.Mesh(g, vm); q.position.set(-.01, .01, k*.012); q.castShadow = true; kop.add(q); return q; }); }
    const tg = bij(new T.CylinderGeometry(soort === 'slang' ? .003 : .012, soort === 'slang' ? .005 : .014, 1, 6)); tg.translate(0, .5, 0); tg.rotateZ(-Math.PI/2); this.tongM = new T.Mesh(tg, bij(new T.MeshStandardMaterial({color:soort === 'slang' ? 0x3a1210 : 0xe07f86, roughness:.35}))); this.tongM.position.set(-.012, -.004, 0); this.tongM.visible = false; kop.add(this.tongM);
    if(soort === 'slang') for(const k of [-1, 1]){ const g = bij(new T.CylinderGeometry(.0014, .003, .3, 5)); g.translate(0, .15, 0); g.rotateZ(-Math.PI/2); g.rotateY(k*.42); g.translate(1, 0, 0); this.tongM.add(new T.Mesh(g, this.tongM.material)); }
    this.groep.add(kop);
    // stekels langs de flank van de baardagaam (lopen mee met de rug)
    if(soort === 'baard'){ this.flank = []; const g = bij(new T.ConeGeometry(.010, .046, 5)); g.translate(0, .023, 0); g.rotateX(Math.PI/2); for(const k of [-1, 1]) for(let q=.38;q<.96;q+=.026) this.flank.push([q, k, .8 + (q*97 % 1)*.5]); this.flankM = bij(new T.InstancedMesh(g, sm, this.flank.length)); this.flankM.castShadow = true; this.flankM.frustumCulled = false; this.groep.add(this.flankM); }
    // poten
    this.poten = []; if(J.poot.length){
      const pc = jDoek(256, 128), px = pc.getContext('2d'), r = jRuis(33); px.fillStyle = soort === 'luipaard' ? K.l : K.b; px.fillRect(0, 0, 256, 128); if(soort === 'luipaard'){ const g = px.createLinearGradient(0, 0, 256, 0); g.addColorStop(0, K.b); g.addColorStop(1, K.buik); px.fillStyle = g; px.fillRect(0, 0, 256, 128); }
      for(let i=0;i<260;i++){ px.globalAlpha = .28; px.fillStyle = r() < .55 ? K.l : K.z || K.r || K.b; px.beginPath(); px.arc(r()*256, r()*128, 1 + r()*5, 0, 7); px.fill(); } px.globalAlpha = .9; if(K.stip || soort === 'luipaard') for(let i=0;i<26*(K.n ?? 1);i++){ px.fillStyle = K.z || '#15130d'; px.beginPath(); px.ellipse(r()*220, r()*128, 3 + r()*3, 4 + r()*4, 0, 0, 7); px.fill(); } if(soort === 'baard' || soort === 'tak') for(let i=0;i<5;i++){ px.globalAlpha = .3; px.fillStyle = K.z; px.fillRect(30 + i*46, 0, 13, 128); } px.globalAlpha = 1;
      const pm = bij(new T.MeshStandardMaterial({map:tex(pc), roughness:.7, normalMap:nt})); pm.normalScale.set(.4, .4); this.PR = 11; this.PS = 8;
      const vg = bij(this.voet(J)), vm = bij(new T.MeshStandardMaterial({color:soort === 'luipaard' ? K.buik : soort === 'tak' ? K.z : K.l, roughness:.75}));
      J.poot.forEach(([q, uit, voor, kant], i) => { for(const k of [-1, 1]){ const b = this.buis(this.PR, this.PS, (a, j) => [a/(this.PR - 1), j/this.PS], pm), f = new T.Mesh(vg, vm); f.castShadow = f.receiveShadow = true; if(k < 0) f.scale.z = -1; this.groep.add(f); this.poten.push({q, uit, voor, kant, k, b, f, i, ploeg:(i + (k > 0 ? 1 : 0)) % 2, x:0, z:0, y:0, h:0, stapT:1, af:0}); } });
    }
    this.plaats(0, 0, 0);
  }
  profiel(s){ const P = this.J.prof; let i = 0; while(i < P.length - 2 && P[i+1][0] < s) i++; const a = P[Math.max(0, i-1)], b = P[i], c = P[i+1], d = P[Math.min(P.length-1, i+2)], t = clamp((s - b[0])/(c[0] - b[0]), 0, 1); return [s, 1, 2, 3].map((_, k) => k ? (() => { const L = c[0] - b[0], m0 = (c[k] - a[k])/Math.max(.001, c[0] - a[0])*L, m1 = (d[k] - b[k])/Math.max(.001, d[0] - b[0])*L, t2 = t*t, t3 = t2*t; return Math.max(.002, (2*t3 - 3*t2 + 1)*b[k] + (t3 - 2*t2 + t)*m0 + (3*t2 - 2*t3)*c[k] + (t3 - t2)*m1); })() : s); }
  buis(nr, ns, uv, mat){
    const T = THREE, g = new T.BufferGeometry(), n = nr*(ns + 1), p = new Float32Array(n*3), u = new Float32Array(n*2), ix = []; for(let i=0;i<nr;i++) for(let j=0;j<=ns;j++) u.set(uv(i, j), (i*(ns + 1) + j)*2);
    for(let i=0;i<nr-1;i++) for(let j=0;j<ns;j++){ const a = i*(ns + 1) + j, b = a + 1, c = a + ns + 1, d = c + 1; ix.push(a, b, c, b, d, c); }
    g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('uv', new T.BufferAttribute(u, 2)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(n*3), 3)); g.setIndex(ix); this.weg_.push(g); const m = new T.Mesh(g, mat); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; this.groep.add(m); return m;
  }
  voet(J){
    const T = THREE, D = [], v = J.voet, bol = (x, y, z, a, b, c) => { const g = new T.SphereGeometry(1, 9, 7); g.scale(a, b, c); g.translate(x, y, z); D.push(g); };
    if(v === 'haak'){ bol(.02, .008, 0, .026, .007, .007); return T.mergeGeometries(D); }
    bol(.006, .017, 0, .030, .016, .027); const M = v === 'kleef' ? [[-1.25,.052],[-.62,.072],[0,.080],[.58,.074],[1.2,.055]] : [[-1.0,.050],[-.48,.076],[0,.090],[.42,.086],[1.05,.058]];
    for(const [h, l] of M){ const g = new T.CylinderGeometry(v === 'kleef' ? .0075 : .0052, .0105, l, 6); g.translate(0, l/2, 0); g.rotateZ(-Math.PI/2); g.translate(.010, .012, 0); g.rotateY(-h); D.push(g); const e = l + .010; if(v === 'kleef') bol(Math.cos(h)*e, .008, Math.sin(h)*e, .0165, .007, .0165); else { const k = new T.ConeGeometry(.0052, .024, 5); k.translate(0, .012, 0); k.rotateZ(-Math.PI/2 - .35); k.translate(e, .012, 0); k.rotateY(-h); D.push(k); } }
    const g = T.mergeGeometries(D); D.forEach(q => q.dispose()); return g;
  }
  // neerzetten met het lijf recht (slang: in een bocht) achter zich
  plaats(x, z, h){
    this.x = x; this.z = z; this.h = h; this.pt = []; const fx = Math.cos(h), fz = Math.sin(h);
    if(this.soort === 'slang'){ this.spoor = []; let px = x, pz = z; for(let i=0;i<160;i++){ this.spoor.push([px, pz]); const a = h + Math.sin(-i*.03*6.283/1.25)*.85; px -= Math.cos(a)*.03; pz -= Math.sin(a)*.03; } }
    for(let i=0;i<this.NP;i++) this.pt.push([x - fx*i*this.dl, z - fz*i*this.dl]); this.bouw(); for(const p of this.poten){ const t = this.thuis(p, 0); p.x = p.x0 = t[0]; p.z = p.z0 = t[1]; p.h = p.h0 = t[2]; p.stapT = 1; } this.bouw();
  }
  // punt op de rug (s vanaf de neus): plek, richting
  rug(s){
    const J = this.J, kh = this.kh; if(s <= J.nek){ const d = J.nek - s; return [this.x + Math.cos(kh)*d, this.z + Math.sin(kh)*d, kh]; }
    if(this.soort === 'slang'){ const w = (s - J.nek)/.03, S = this.spoor, i = Math.min(S.length - 2, Math.floor(w)), t = Math.min(1, w - i), a = S[i], b = S[i+1], c = S[Math.min(S.length - 1, i + 3)], e = S[Math.max(0, i - 2)]; return [a[0] + (b[0] - a[0])*t, a[1] + (b[1] - a[1])*t, Math.atan2(e[1] - c[1], e[0] - c[0])]; }
    const w = (s - J.nek)/this.dl, i = Math.min(this.NP - 2, Math.floor(w)), t = w - i, a = this.pt[i], b = this.pt[i+1], b2 = this.pt[Math.min(this.NP - 1, i + 2)], h0 = Math.atan2(a[1] - b[1], a[0] - b[0]), h1 = i + 2 < this.NP ? Math.atan2(b[1] - b2[1], b[0] - b2[0]) : h0, dh = Math.atan2(Math.sin(h1 - h0), Math.cos(h1 - h0)), h = h0 + dh*t;
    // golven van het lijf bij het lopen, en een staart die nooit helemaal stil is
    const [g0, g1] = J.golf, st = clamp((s - .95)/.5, 0, 1), loop = clamp(this.v/1.2, 0, 1), f = this.af*6.283/(J.stap*4.2 || 1), am = (g0*(1 - st) + g1*st)*loop*clamp((s - J.nek)/.25, 0, 1), rust = st*st*.05*Math.sin(this.t*.9 - s*2.2)*(1 - loop) + this.kwis*st*st*.085*Math.sin(this.t*15 - s*7), o = am*Math.sin(f - s*3.7) + rust;
    return [a[0] + (b[0] - a[0])*t - Math.sin(h)*o, a[1] + (b[1] - a[1])*t + Math.cos(h)*o, h - am*3.7*Math.cos(f - s*3.7)*.8];
  }
  // hoogte van het midden van het lijf
  hoogte(s){
    const J = this.J, p = this.profiel(s), grond = p[3] + .004; if(this.soort === 'slang'){ const k = clamp((.55 - s)/.55, 0, 1); return this.hoog + grond + k*k*(.03 + this.buk*.22); }
    if(this.soort === 'tak') return this.hoog + J.y + Math.sin(this.t*3.1)*.006 - s*.03 + (this.v < .05 ? Math.sin(this.t*2.2)*.004 : 0);
    const br = 1 + Math.sin(this.t*2.1)*.03*(1 - clamp(this.v, 0, 1)), y = J.y*(1 - this.sluip*.34)*br, st = clamp((s - .93)/.42, 0, 1), k = clamp((J.nek + .1 - s)/(J.nek + .1), 0, 1), stap = Math.abs(Math.sin(this.af*3.14/(J.stap*2.1)))*.012*clamp(this.v, 0, 1);
    return this.hoog + (y + stap)*(1 - st) + grond*st + this.kwis*st*(1 - clamp((s - 1.3)/.4, 0, 1))*.03 + J.kop*Math.sin(k*1.57)*(1 - this.sluip*.55 - this.buk*1.5) - this.kauw*k*k*.014*(1 + Math.sin(this.t*17));
  }
  thuis(p, vooruit){ const [x, z, h] = this.rug(p.q), fx = Math.cos(h), fz = Math.sin(h), a = p.voor + vooruit, b = p.k*p.uit*(1 + this.sluip*.12); return [x + fx*a - fz*b, z + fz*a + fx*b, h + p.k*(this.soort === 'tak' ? [.5, 1.35, 2.3][p.i] : p.i ? .95 : .55)]; }
  // een tijdstap: wil = snelheid, hoek = richting waar hij heen wil
  stap(dt, wil, hoek){
    const J = this.J; this.t += dt; this.v += (wil - this.v)*(1 - Math.exp(-dt*(wil > this.v ? 7 : 11))); if(this.v < .01) this.v = 0;
    let d = 0; if(hoek !== null && hoek !== undefined){ d = Math.atan2(Math.sin(hoek - this.h), Math.cos(hoek - this.h)); const m = (2.1 + this.v*2.3)*dt*(this.v > .02 ? 1 : 0); this.h += clamp(d, -m, m); }
    const kw = this.v > .05 ? clamp(d*.55, -.5, .5) : this.kijkW; this.kijk += (kw - this.kijk)*(1 - Math.exp(-dt*6)); const s = this.v*dt; this.af += s;
    const slang = this.soort === 'slang', hv = slang ? this.h + Math.sin(this.af*6.283/1.25)*.85*clamp(this.v*2, 0, 1) : this.h; this.kh = hv + this.kijk*(slang ? .5 : 1) + this.schud*Math.sin(this.t*30)*.18; this.x += Math.cos(hv)*s; this.z += Math.sin(hv)*s; this.volg();
    // poten: twee ploegen zetten om en om een stap
    const bezig = [0, 1].map(k => this.poten.some(p => p.ploeg === k && p.stapT < 1)), duur = clamp(J.stap*1.05/Math.max(this.v, .28), .085, .30);
    for(const p of this.poten){
      if(p.stapT < 1){ p.stapT = Math.min(1, p.stapT + dt/duur); const t = this.thuis(p, this.v*duur*.95), e = p.stapT*p.stapT*(3 - 2*p.stapT); p.x = p.x0 + (t[0] - p.x0)*e; p.z = p.z0 + (t[1] - p.z0)*e; const dh = Math.atan2(Math.sin(t[2] - p.h0), Math.cos(t[2] - p.h0)); p.h = p.h0 + dh*e; p.y = Math.sin(p.stapT*3.14)*(this.soort === 'tak' ? .07 : .045); }
      else { const t = this.thuis(p, 0), w = Math.hypot(t[0] - p.x, t[1] - p.z); p.y = 0; if((w > J.stap*(.25 + .75*clamp(this.v, 0, 1)) && !bezig[1 - p.ploeg]) || w > J.stap*2.3){ bezig[p.ploeg] = true; p.stapT = 0; p.x0 = p.x; p.z0 = p.z; p.h0 = p.h; if(this.opStap) this.opStap(p.x, p.z); } }
    }
    this.bouw();
  }
  volg(){
    if(this.soort === 'slang'){ const S = this.spoor; for(;;){ const [a, b] = S[1] ? S[1] : S[0], d = Math.hypot(this.x - a, this.z - b); if(d >= .06){ const e = S[1], k = .03/d; S.splice(1, 0, [e[0] + (this.x - e[0])*k, e[1] + (this.z - e[1])*k]); } else break; } S[0] = [this.x, this.z]; S.length = Math.min(S.length, 160); return; }
    const J = this.J, P = this.pt; P[0][0] = this.x; P[0][1] = this.z; let vh = this.h; for(let i=1;i<this.NP;i++){ const a = P[i-1], b = P[i]; let h = Math.atan2(a[1] - b[1], a[0] - b[0]); const s = J.nek + i*this.dl, m = s > .98 ? J.staart : J.bocht, d = Math.atan2(Math.sin(h - vh), Math.cos(h - vh)); h = vh + clamp(d, -m, m); b[0] = a[0] - Math.cos(h)*this.dl; b[1] = a[1] - Math.sin(h)*this.dl; vh = h; }
  }
  ring(p, o, x, y, z, rx, rz, w, b, d, ns, ux=0, uy=1, uz=0){ for(let j=0;j<=ns;j++){ const a = j/ns*6.283185, s = Math.sin(a)*w, c = -Math.cos(a), q = c > 0 ? c*b : c*d; p[o++] = x + rx*s + ux*q; p[o++] = y + uy*q; p[o++] = z + rz*s + uz*q; } }
  bouw(){
    if(this.kh === undefined) this.kh = this.h; const J = this.J, g = this.lijf.geometry, p = g.attributes.position.array, ns = this.NS, adem = 1 + Math.sin(this.t*2.1)*.018;
    for(let i=0;i<this.NR;i++){ const s = this.s[i], [x, z, h] = this.rug(s), P = this.pr[i], y = this.hoogte(s), k = s > .4 && s < .9 && this.soort !== 'slang' ? adem : 1; let w = P[1]*k; if(this.slik !== undefined){ const q = (s - this.slik)/.13; w *= 1 + .55*Math.exp(-q*q); } this.ring(p, i*(ns + 1)*3, x, y, z, -Math.sin(h), Math.cos(h), w, P[2], P[3], ns); }
    g.attributes.position.needsUpdate = true; g.computeVertexNormals();
    // kop
    const [nx, nz] = this.rug(0), o = J.oog, y0 = this.hoogte(0), y1 = this.hoogte(Math.min(J.nek, .24)); this.kopG.position.set(nx, y0, nz); this.kopG.rotation.set(0, -this.kh, Math.atan2(y0 - y1, Math.min(J.nek, .24)), 'YXZ'); this.neus = [nx, y0, nz];
    this.tongM.visible = this.tong > .02; if(this.tongM.visible) this.tongM.scale.set(this.tong, 1, 1); if(this.voel) this.voel.forEach((q, i) => { const k = i ? 1 : -1; q.rotation.set(0, -k*(.30 + .10*Math.sin(this.t*2.3 + i*2)), .28 + .13*Math.sin(this.t*1.7 + i*1.4), 'YXZ'); });
    if(this.flank){ const T = THREE, M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), P = new T.Vector3(), G = new T.Vector3(); this.flank.forEach(([s, k, l], i) => { const [x, z, h] = this.rug(s), w = this.profiel(s)[1]*.97; P.set(x - Math.sin(h)*w*k, this.hoogte(s) - .008, z + Math.cos(h)*w*k); E.set(0, -h + (k > 0 ? -.5 : Math.PI + .5), 0); Q.setFromEuler(E); G.setScalar(l); M.compose(P, Q, G); this.flankM.setMatrixAt(i, M); }); this.flankM.instanceMatrix.needsUpdate = true; }
    // poten: heup, knie en voet in een vloeiende boog
    for(const q of this.poten){
      const [x, z, h] = this.rug(q.q), P = this.profiel(q.q), fx = Math.cos(h), fz = Math.sin(h), hx = x - fz*q.k*P[1]*.62, hz = z + fx*q.k*P[1]*.62, hy = this.hoogte(q.q) - P[3]*.12, ex = q.x - Math.cos(q.h)*.012, ez = q.z - Math.sin(q.h)*.012, ey = q.y + this.hoog*.8 + .020, D = Math.hypot(ex - hx, ey - hy, ez - hz), buig = Math.sqrt(Math.max(.0016, J.pl*J.pl - D*D))*.5;
      let a = q.kant*-.55, ux = fx*a - fz*q.k*.35, uy = .9, uz = fz*a + fx*q.k*.35; if(this.soort === 'tak'){ ux = -fz*q.k*.1; uz = fx*q.k*.1; uy = 1; } const l = Math.hypot(ux, uy, uz), f = this.soort === 'tak' ? 2.1 : 1.75, cx = (hx + ex)/2 + ux/l*buig*f, cy = Math.max(.03, (hy + ey)/2 + uy/l*buig*f), cz = (hz + ez)/2 + uz/l*buig*f, pg = q.b.geometry, pp = pg.attributes.position.array;
      for(let i=0;i<this.PR;i++){ const t = i/(this.PR - 1), m = 1 - t, X = m*m*hx + 2*m*t*cx + t*t*ex, Y = m*m*hy + 2*m*t*cy + t*t*ey, Z = m*m*hz + 2*m*t*cz + t*t*ez; let tx = 2*m*(cx - hx) + 2*t*(ex - cx), ty = 2*m*(cy - hy) + 2*t*(ey - cy), tz = 2*m*(cz - hz) + 2*t*(ez - cz); const n = Math.hypot(tx, ty, tz) || 1; tx /= n; ty /= n; tz /= n; let rx = -tz, rz = tx, rl = Math.hypot(rx, rz); if(rl < .05){ rx = -fz*q.k; rz = fx*q.k; rl = 1; } rx /= rl; rz /= rl; const vx = -ty*rz*-1, r = (J.pr[0]*(1 - t) + J.pr[1]*t)*(1 + .22*Math.sin(t*3.14*1.0)*(this.soort === 'tak' ? 0 : 1) + (t > .92 ? -.1 : 0));
        // op = r x t (staat haaks op poot en zijkant)
        const ox = -(ty*rz), oy = tx*rz - tz*rx, oz = ty*rx; this.ring(pp, i*(this.PS + 1)*3, X, Y, Z, -rx, -rz, r, r, r, this.PS, ox, Math.abs(oy) < .01 ? .01 : oy, oz); }
      pg.attributes.position.needsUpdate = true; pg.computeVertexNormals(); q.f.position.set(q.x, q.y + this.hoog*.8, q.z); q.f.rotation.y = -q.h; q.f.rotation.z = q.y ? -q.y*5 : 0;
    }
  }
  weg(){ this.weg_.forEach(q => q.dispose && q.dispose()); }
}
