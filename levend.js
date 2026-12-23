// ===== LEVENDE DIEREN =====
// De dieren zijn foto's. Dit bestand legt elke foto op een fijn net en buigt dat net: ademen, met de kop draaien,
// knipperen, de keel laten trillen, met de staart zwaaien, stappen en kronkelen.
// Kan een toestel geen WebGL2 (of staat ?stil in het adres), dan blijft gewoon de foto staan.

// Punten per foto, als deel van de breedte en de hoogte van de foto.
// k = kop [x, y, straal x, straal y], n = nek (draaipunt), o = ogen [x, y, straal], q = keel, b = buik [x, y, rx, ry],
// v = voeten [x, y, breedte], s = staart [begin x, y, punt x, y], t = tongpunt [x, y, kant], dicht = ogen al dicht op de foto
const RIG = {
  g_loop:{k:[.11,.25,.13,.30], n:[.25,.36], o:[[.134,.21,.026]], q:[.20,.42], b:[.45,.44,.24,.30], v:[[.35,.80,.05],[.53,.82,.06],[.17,.68,.05],[.70,.64,.04]], s:[.73,.42,.98,.92]},
  g_rust:{k:[.13,.56,.13,.32], n:[.28,.46], o:[[.145,.50,.027]], q:[.21,.70], b:[.46,.42,.24,.40], v:[[.29,.88,.05],[.62,.73,.06]], s:[.72,.36,.97,.92]},
  g_lik:{k:[.13,.24,.14,.30], n:[.27,.36], o:[[.160,.21,.026]], q:[.22,.42], b:[.46,.46,.24,.30], v:[[.33,.80,.05],[.59,.80,.06],[.19,.66,.05]], s:[.74,.48,.98,.95]},
  g_voor:{k:[.23,.19,.15,.24], n:[.28,.36], o:[[.147,.15,.021],[.306,.165,.021]], q:[.22,.42], b:[.47,.45,.22,.26], v:[[.33,.82,.06],[.65,.74,.07],[.09,.70,.06]], s:[.78,.45,.97,.85]},
  b:{k:[.13,.27,.14,.30], n:[.28,.36], o:[[.165,.27,.032]], q:[.24,.44], b:[.47,.45,.2,.30], v:[[.33,.86,.05],[.61,.82,.06],[.2,.72,.05]], s:[.72,.52,.99,.36]},
  z_droog:{k:[.11,.27,.13,.30], n:[.25,.38], o:[[.13,.24,.026]], q:[.2,.45], b:[.45,.45,.24,.30], v:[[.3,.88,.06],[.62,.85,.06],[.18,.62,.04]], s:[.76,.45,.97,.94]},
  z_vervel:{k:[.11,.27,.13,.30], n:[.25,.38], o:[[.13,.25,.024]], q:[.2,.45], b:[.45,.45,.24,.30], v:[[.26,.86,.06],[.57,.84,.06],[.17,.60,.04]], s:[.72,.46,.97,.94]},
  lp_g_loop:{k:[.10,.24,.13,.26], n:[.26,.32], o:[[.11,.165,.030]], q:[.17,.36], b:[.45,.36,.22,.28], v:[[.37,.90,.05],[.61,.86,.06],[.17,.80,.05],[.69,.68,.04]], s:[.72,.40,.99,.96], lid:1},
  lp_g_normaal_loop:{k:[.13,.24,.14,.26], n:[.26,.30], o:[[.143,.215,.032]], q:[.2,.44], b:[.42,.30,.2,.3], v:[[.32,.88,.06],[.645,.6,.05],[.09,.70,.05]], s:[.64,.16,.99,.42], lid:1},
  lp_g_rust:{k:[.13,.68,.14,.30], n:[.29,.50], o:[], q:[.2,.86], b:[.5,.42,.23,.36], v:[[.36,.90,.06],[.73,.76,.06]], s:[.78,.30,.97,.80], lid:1, dicht:1},
  lp_g_lik:{k:[.13,.20,.14,.26], n:[.27,.34], o:[[.138,.145,.030]], q:[.2,.38], b:[.47,.42,.22,.28], v:[[.36,.93,.05],[.68,.85,.06],[.18,.82,.05]], s:[.74,.42,.99,.94], lid:1},
  lp_g_voor:{k:[.24,.20,.16,.27], n:[.27,.44], o:[[.16,.14,.024],[.318,.14,.024]], q:[.24,.42], b:[.47,.48,.2,.24], v:[[.40,.93,.07],[.70,.76,.06],[.08,.88,.07]], s:[.70,.42,.98,.80], lid:1},
  lp_b:{k:[.13,.20,.15,.28], n:[.28,.30], o:[[.122,.185,.030]], q:[.2,.38], b:[.47,.36,.2,.28], v:[[.32,.82,.06],[.70,.77,.06],[.2,.58,.05]], s:[.77,.36,.98,.86], lid:1},
  lp_z:{k:[.10,.20,.13,.28], n:[.25,.34], o:[[.09,.15,.026]], q:[.16,.38], b:[.42,.42,.22,.28], v:[[.27,.93,.05],[.60,.90,.06],[.2,.76,.05]], s:[.68,.46,.98,.95], lid:1},
  xb_loop:{k:[.90,.20,.13,.27], n:[.77,.40], o:[[.905,.095,.020]], q:[.83,.40], b:[.60,.56,.18,.24], v:[[.79,.92,.07],[.43,.85,.06],[.92,.80,.06]], s:[.42,.58,.0,.50], lid:1},
  xb_jong:{k:[.91,.18,.12,.26], n:[.79,.40], o:[[.90,.11,.022]], q:[.84,.40], b:[.62,.56,.17,.24], v:[[.84,.93,.06],[.50,.92,.06],[.92,.77,.06]], s:[.45,.62,.0,.46], lid:1},
  xb_baby:{k:[.89,.22,.13,.30], n:[.76,.42], o:[[.89,.165,.026]], q:[.81,.44], b:[.60,.56,.17,.24], v:[[.82,.93,.07],[.46,.92,.06],[.90,.74,.06]], s:[.42,.58,.0,.50], lid:1},
  xb_mager:{k:[.90,.20,.12,.26], n:[.78,.40], o:[[.895,.125,.022]], q:[.83,.40], b:[.60,.55,.18,.24], v:[[.76,.92,.07],[.36,.86,.06],[.90,.74,.06]], s:[.36,.58,.0,.45], lid:1},
  xb_vervel:{k:[.86,.22,.14,.26], n:[.72,.40], o:[[.853,.125,.026]], q:[.78,.42], b:[.52,.56,.20,.24], v:[[.74,.91,.07],[.21,.82,.06],[.92,.74,.06]], s:[.24,.52,.03,.14], lid:1},
  xb_voor:{k:[.47,.24,.24,.28], n:[.47,.48], o:[[.355,.09,.018],[.573,.09,.018]], q:[.47,.44], b:[.48,.60,.2,.2], v:[[.19,.94,.09],[.74,.94,.09]], s:[.72,.46,1,.34], lid:1},
  xb_eet:{k:[.80,.20,.19,.27], n:[.62,.36], o:[[.777,.11,.030]], q:[.70,.36], b:[.46,.5,.2,.2], v:[[.53,.93,.08],[.13,.72,.08],[.90,.81,.08]], s:[.20,.42,.0,.05], lid:1},
  xb_zwart:{k:[.75,.22,.20,.28], n:[.60,.36], o:[[.707,.085,.028]], q:[.72,.46], b:[.46,.5,.2,.2], v:[[.53,.95,.08],[.14,.76,.08],[.92,.84,.08]], s:[.20,.44,.0,.10], lid:1},
  xb_rust:{k:[.84,.45,.14,.42], n:[.70,.52], o:[], q:[.80,.68], b:[.50,.48,.2,.34], v:[[.75,.88,.07],[.21,.52,.06]], s:[.36,.22,.0,.05], lid:1, dicht:1},
  xs_rol:{k:[.84,.55,.12,.14], n:[.66,.43], o:[], b:[.40,.5,.36,.36], t:[.905,.625,1], slang:1},
  xs_bult:{k:[.18,.84,.12,.14], n:[.40,.72], o:[], b:[.5,.42,.36,.3], t:[.11,.895,-1], slang:1},
  xs_jong:{k:[.91,.50,.12,.14], n:[.72,.56], o:[], b:[.4,.5,.4,.36], t:[.99,.525,1], slang:1, golf:1},
  xs_kruip:{k:[.93,.90,.1,.1], n:[.78,.78], o:[], b:[.4,.5,.4,.36], t:[.985,.955,1], slang:1, golf:1},
  xs_kop:{k:[.19,.14,.16,.20], n:[.42,.52], o:[], b:[.5,.74,.4,.22], t:[.10,.105,-1], slang:1, tongfoto:1},
  xs_blauw:{k:[.83,.74,.12,.14], n:[.66,.55], o:[], b:[.4,.5,.36,.36], t:[.905,.78,1], slang:1},
  xs_baby:{k:[.88,.42,.14,.15], n:[.68,.30], o:[], b:[.4,.6,.36,.3], t:[.985,.455,1], slang:1},
  xs_eet:{k:[.5,.44,.16,.14], n:[.66,.42], o:[], b:[.6,.3,.34,.24], slang:1},
  xt:{k:[.30,.24,.07,.14], n:[.36,.26], o:[], b:[.6,.3,.3,.1], v:[[.06,.90,.08],[.46,.94,.05],[.95,.86,.08],[.03,.38,.05]], insect:1},
  xt_stok:{k:[.33,.30,.06,.12], n:[.40,.30], o:[], b:[.6,.3,.3,.1], insect:1},
  xt_bruin:{k:[.76,.2,.07,.14], n:[.68,.24], o:[], b:[.4,.3,.3,.1], v:[[.08,.90,.07],[.60,.94,.05],[.97,.84,.07]], insect:1},
  xt_baby:{k:[.80,.2,.08,.14], n:[.70,.26], o:[], b:[.4,.4,.3,.1], v:[[.09,.96,.07],[.60,.96,.05],[.97,.64,.07]], insect:1}
};
RIG.lp_g_tangerine_voor = {...RIG.lp_g_voor, o:[[.156,.13,.024],[.298,.13,.024]], k:[.23,.18,.15,.26]};
RIG.lp_g_macksnow_voor = {...RIG.lp_g_voor, o:[[.176,.11,.024],[.334,.11,.024]], k:[.25,.17,.15,.26]};
RIG.lp_g_macksnow_loop = {...RIG.lp_g_loop, o:[[.11,.145,.030]]};
RIG.xt_vervel = {...RIG.xt_baby, v:null};
// Welke punten horen bij deze foto? Eerst de eigen naam, dan de naam zonder kleur.
function rigVan(naam){
  const n = naam.replace(/_[02]$/, ''), l = [n, n.replace(/^(lp_g|g)_[a-z]+_/, '$1_'), n.replace(/^(lp_b|b|lp_z)_.*/, '$1'), n.replace(/^xt_.*/, 'xt')];
  return RIG[l.find(x => RIG[x])] || null;
}

const LEEF = (() => {
  const RUIM = {x0:-.22, x1:1.22, y0:-.22, y1:.16};   // speling om de foto heen, in breedtes van het dier (y1 komt boven op de hoogte)
  const NX = 56, NY = 34;
  const VS = `#version 300 es
  precision highp float; in vec2 uv; out vec2 vT;
  uniform vec4 uDoek, uKop, uBuik, uStaart; uniform vec2 uNek, uKijk, uKeel, uTil; uniform vec3 uV[4]; uniform vec2 uVd[4];
  uniform float uH, uAdem, uKeelD, uKopH, uRek, uZak, uRomp, uWieg, uZwaai, uZwaaiF, uGolf, uGolfF;
  vec2 dr(vec2 p, vec2 c, float a){ p -= c; float s = sin(a), k = cos(a); return c + vec2(p.x*k - p.y*s, p.x*s + p.y*k); }
  void main(){
    vT = uv; vec2 r = vec2(uv.x, uv.y*uH), p = r;
    vec2 b = (r - uBuik.xy)/uBuik.zw; p += (r - uBuik.xy)*uAdem*exp(-dot(b, b))*vec2(.45, 1.);
    vec2 q = (r - uKeel)/vec2(.055, .045); p.y += uKeelD*exp(-dot(q, q));
    for(int i=0;i<4;i++) if(uV[i].z > 0.){ float dx = (r.x - uV[i].x)/uV[i].z, w = exp(-dx*dx)*smoothstep(uV[i].y - .15, uV[i].y - .02, r.y); p += uVd[i]*w; }
    if(uZwaai != 0. || uGolf == 0.){ vec2 d = uStaart.zw - uStaart.xy; float L = max(length(d), .001); if(L > .01){ vec2 u = d/L; float t = clamp(dot(r - uStaart.xy, u)/L, 0., 1.15), ver = abs(dot(r - uStaart.xy, vec2(-u.y, u.x)));
      p += vec2(-u.y, u.x)*sin(uZwaaiF - t*2.6)*uZwaai*t*t*(1. - smoothstep(.16, .3, ver)); } }
    if(uGolf > 0.) p += vec2(cos(r.y*17. - uGolfF*.8)*.5, sin(r.x*13. - uGolfF))*uGolf;
    vec2 e = (r - uKop.xy)/uKop.zw; float w = 1. - smoothstep(.7, 1.6, length(e)); float bol = exp(-dot(e, e)*1.4);
    p += uKijk*uKop.z*(bol*.20 + w*.06); p = dr(p, uNek, uKopH*w);
    vec2 mid = vec2(.5, uH*.6); p = dr(p, mid, uRomp); p.x = mid.x + (p.x - mid.x)*(1. + uRek); p.y = uH - (uH - p.y)*(1. - uZak - uRek*.4); p.x += (uH - p.y)*uWieg;
    p += vec2(uTil.x, -uTil.y);
    gl_Position = vec4(((p.x - uDoek.x)/(uDoek.z - uDoek.x))*2. - 1., 1. - ((p.y - uDoek.y)/(uDoek.w - uDoek.y))*2., 0., 1.); }`;
  const FS = `#version 300 es
  precision highp float; in vec2 vT; out vec4 uit; uniform sampler2D uT; uniform float uH, uDicht, uPup; uniform vec3 uOog[2];
  void main(){
    vec2 v = vT, p = vec2(vT.x, vT.y*uH);
    for(int i=0;i<2;i++) if(uOog[i].z > 0. && uPup > .01){ vec2 q = (p - uOog[i].xy)/uOog[i].z; float f = 1. - smoothstep(.15, .92, length(q)); v.x -= q.x*uOog[i].z*uPup*f; }   // pupil wijder in het donker
    vec4 c = texture(uT, v);
    for(int i=0;i<2;i++) if(uOog[i].z > 0. && uDicht > .01){ vec2 q = (p - uOog[i].xy)/(uOog[i].z*vec2(1.3, 1.15)); float rand = 1. - smoothstep(.62, 1.03, length(q)), lijn = mix(-1.15, .34, uDicht) + .26*(1. - q.x*q.x)*uDicht;
      if(rand > 0.){ vec2 l = vec2(p.x + uOog[i].z*.1*q.x, uOog[i].y - uOog[i].z*(1.5 + .3*(q.y + 1.))); vec4 lid = texture(uT, vec2(l.x, l.y/uH), 1.); float rim = 1. - smoothstep(.0, .2, abs(q.y - lijn)); lid.rgb *= .93 - .5*rim; c = mix(c, lid, rand*(1. - smoothstep(lijn - .06, lijn + .06, q.y))*lid.a); } }
    uit = c; }`;
  let cv, gl, pr, U = {}, mis = false, kwijt = 0, kx2 = null; const tex = new Map(), stuk = new Set();
  function kan(){
    if(mis || /[?&]stil\b/.test(location.search)) return false; if(gl) return !gl.isContextLost();
    try{
      cv = document.createElement('canvas'); cv.width = cv.height = 16; gl = cv.getContext('webgl2', {alpha:true, premultipliedAlpha:true, antialias:false, powerPreference:'low-power'}); if(!gl) throw new Error('geen webgl2');
      cv.addEventListener('webglcontextlost', () => { gl = null; tex.clear(); if(++kwijt > 6) mis = true; });   // gebeurt als de app op de achtergrond stond: de volgende keer opnieuw beginnen
      const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if(!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
      pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); if(!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr)); gl.useProgram(pr);
      for(let i=0, n=gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS); i<n; i++){ const q = gl.getActiveUniform(pr, i).name; U[q.replace('[0]','')] = gl.getUniformLocation(pr, q); }
      const P = [], I = []; for(let j=0;j<=NY;j++) for(let i=0;i<=NX;i++) P.push(i/NX, j/NY); for(let j=0;j<NY;j++) for(let i=0;i<NX;i++){ const a = j*(NX+1) + i, b = a + NX + 1; I.push(a, b, a+1, a+1, b, b+1); }
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(P), gl.STATIC_DRAW); const l = gl.getAttribLocation(pr, 'uv'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(I), gl.STATIC_DRAW);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0); return true;
    }catch(e){ console.warn('levende dieren uit:', e && e.message); mis = true; return false; }
  }
  // Laad een foto op de videokaart. o.klaar is waar zodra hij getekend kan worden.
  function laad(src){
    if(!kan() || stuk.has(src)) return null; if(tex.has(src)) return tex.get(src);
    const naam = src.replace(/^.*\/|\.webp.*$/g, ''), f = rigVan(naam); if(!f){ stuk.add(src); return null; }
    if(tex.size > 14){ const oud = tex.keys().next().value, o = tex.get(oud); if(o.t) gl.deleteTexture(o.t); tex.delete(oud); }
    const o = {src, naam, f, klaar:false}; tex.set(src, o);
    const im = new Image(); im.onload = () => {
      if(!kan() || tex.get(src) !== o) return;
      o.t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, o.t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const h = o.h = im.naturalHeight/im.naturalWidth, p = q => q ? [q[0], q[1]*h] : [-9,-9];
      o.kop = [f.k[0], f.k[1]*h, f.k[2], Math.max(f.k[3]*h, .03)]; o.nek = p(f.n); o.keel = f.insect || f.slang ? [-9,-9] : p(f.q); o.buik = [f.b[0], f.b[1]*h, f.b[2], f.b[3]*h];
      o.oog = [0,1].flatMap(i => f.o[i] ? [f.o[i][0], f.o[i][1]*h, f.o[i][2]] : [0,0,0]); o.v = [0,1,2,3].flatMap(i => f.v && f.v[i] ? [f.v[i][0], f.v[i][1]*h, Math.max(.06, f.v[i][2])] : [0,0,0]);
      const staart = f.s && !/_0$/.test(naam); o.staart = staart ? [f.s[0], f.s[1]*h, f.s[2], f.s[3]*h] : [0,0,0,0]; o.links = f.k[0] < f.n[0]; o.klaar = true;
    }; im.onerror = () => { tex.delete(src); stuk.add(src); }; im.src = src;
    return o;
  }
  // Staat er echt een dier op het tekenvel? Sommige videokaarten geven een leeg beeld zonder foutmelding.
  function zichtbaar(sy, vw, vh){
    if(!kx2){ const c = document.createElement('canvas'); c.width = c.height = 16; kx2 = c.getContext('2d', {willReadFrequently:true}); }
    kx2.clearRect(0, 0, 16, 16); kx2.drawImage(cv, 0, sy, vw, vh, 0, 0, 16, 16); const d = kx2.getImageData(0, 0, 16, 16).data; let n = 0; for(let i=3; i<d.length; i+=4) if(d[i] > 40) n++; return n > 3;
  }
  // Teken een dier met houding st, bre = breedte van het dier in beeldpunten. Geeft het stuk van het tekenvel terug om te kopiëren.
  function schilder(o, st, bre){
    if(!o || !o.klaar || stuk.has(o.src) || !kan()) return null;
    const vw = Math.max(8, Math.min(1500, Math.round(bre*(RUIM.x1 - RUIM.x0)))), k = vw/(RUIM.x1 - RUIM.x0), vh = Math.round(k*(o.h + RUIM.y1 - RUIM.y0));
    if(cv.width < vw || cv.height < vh){ cv.width = Math.max(cv.width, vw); cv.height = Math.max(cv.height, vh); }
    gl.viewport(0, 0, vw, vh); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, vw, vh); gl.clear(gl.COLOR_BUFFER_BIT); gl.useProgram(pr); gl.bindTexture(gl.TEXTURE_2D, o.t);
    const f = (n, x) => gl.uniform1f(U[n], x), kant = o.links ? 1 : -1, v = o.f.v ? 1 : 0;
    gl.uniform4f(U.uDoek, RUIM.x0, RUIM.y0, RUIM.x1, o.h + RUIM.y1); f('uH', o.h); gl.uniform4fv(U.uKop, o.kop); gl.uniform4fv(U.uBuik, o.buik); gl.uniform4fv(U.uStaart, o.staart); gl.uniform2fv(U.uNek, o.nek); gl.uniform2fv(U.uKeel, o.keel);
    gl.uniform2f(U.uKijk, -kant*st.kx, st.ky); gl.uniform2f(U.uTil, -kant*st.tx, st.til); gl.uniform3fv(U.uV, o.v); gl.uniform2fv(U.uVd, st.v.map((x, i) => i%2 ? x*v : -kant*x*v));
    f('uAdem', st.adem); f('uKeelD', st.keel); f('uKopH', kant*st.kop); f('uRek', st.rek); f('uZak', st.zak); f('uRomp', kant*st.romp); f('uWieg', st.wieg); f('uZwaai', st.zwaai); f('uZwaaiF', st.zwaaiF); f('uGolf', o.f.golf ? st.golf : 0); f('uGolfF', st.golfF*(o.links ? 1 : -1));
    gl.uniform3fv(U.uOog, o.oog); f('uDicht', o.f.lid ? st.dicht : 0); f('uPup', o.f.lid && !/^lp_/.test(o.naam) ? 0 : st.pup);
    gl.drawElements(gl.TRIANGLES, NX*NY*6, gl.UNSIGNED_SHORT, 0); gl.disable(gl.SCISSOR_TEST);
    // eerst bij elke foto controleren, daarna af en toe: is het beeld leeg, dan voortaan de gewone foto
    if(!(o.beurt = ((o.beurt || 0) + 1) % 90) || !o.goed){ if(gl.isContextLost()) return null; o.goed = zichtbaar(cv.height - vh, vw, vh); if(!o.goed){ stuk.add(o.src); console.warn('leeg beeld, gewone foto:', o.src); return null; } }
    return {cv, sx:0, sy:cv.height - vh, w:vw, h:vh, k};
  }
  return {kan, laad, schilder, RUIM, stuk:src => stuk.has(src), verlies:() => gl.getExtension('WEBGL_lose_context').loseContext()};
})();

// ---------- één levend lijf ----------
const veer = (x, vx, doel, k, d, dt) => { vx += ((doel - x)*k - vx*d)*dt; return [x + vx*dt, vx]; };
class Lijf {
  constructor(soort){
    this.soort = soort; this.t = Math.random()*9; this.st = {adem:0, keel:0, kop:0, kx:0, ky:0, rek:0, zak:0, romp:0, wieg:0, zwaai:0, zwaaiF:0, golf:0, golfF:0, til:0, tx:0, dicht:0, pup:0, v:[0,0,0,0,0,0,0,0]};
    this.kijk = [0,0]; this.vk = [0,0]; this.vkop = 0; this.volg = 0; this.ideeT = 1; this.knipT = 2; this.knip = 0; this.slaapt = false; this.donker = false; this.gaat = 0; this.loopt = 0; this.fase = 0; this.vzak = 0;
    this.doet = null; this.doetT = 0; this.tongT = 1.5; this.tong = 0; this.zwD = .012; this.kauw = 0; this.hurk = 0;
  }
  kijkNaar(x, y, duur=2){ this.kijk = [clamp(x,-1,1), clamp(y,-1,1)]; this.volg = duur; }
  doe(wat, duur){ this.doet = wat; this.doetT = 0; this.doetD = duur; }
  schrik(){ this.vzak -= 1.1; this.knip = 1; }
  stap(dt, db=0){
    const s = this.st, sl = this.slaapt, w = this.soort; this.t += dt; const t = this.t, V = [0,0,0,0,0,0,0,0]; let kop = 0, til = 0, romp = 0, rek = 0, tx = 0, zakD = sl ? .02 : 0, zwD = sl ? .003 : w==='luipaard' ? .012 : .016, wieg = 0, dicht = 0;
    // reptielen ademen rustig, met een kleine pauze
    const a = (t*(sl ? .22 : .42)) % 1; s.adem = (a < .4 ? Math.sin(a/.4*Math.PI) : 0)*(sl ? .075 : .055)*(w==='slang' ? .6 : w==='tak' ? 0 : 1);
    s.keel = sl || w==='slang' || w==='tak' ? 0 : Math.max(0, Math.sin(t*(w==='baard' ? 7 : 15)))*.0055*(.35 + .65*Math.max(0, Math.sin(t*.55)));   // keeltrillen: zo ruiken en ademen ze
    if(this.kauw > 0){ this.kauw -= dt; s.keel += Math.max(0, Math.sin(t*13))*.012; kop += Math.sin(t*13)*.035; }
    this.knipT -= dt; if(this.knipT < 0){ this.knip = 1; this.knipT = 3 + Math.random()*7; } this.knip = Math.max(0, this.knip - dt*4.2); dicht = sl ? 1 : Math.sin(Math.min(1, this.knip)*Math.PI);
    s.pup += ((this.donker ? -.0 : 0) - s.pup)*Math.min(1, dt*2); s.pup = this.donker && !sl ? s.pup + (.52 - s.pup)*Math.min(1, dt*1.5) : s.pup*(1 - Math.min(1, dt*2));
    // rondkijken: lang stil, dan ineens een kleine snelle draai
    this.volg -= dt; if(this.volg <= 0){ this.ideeT -= dt; if(this.ideeT < 0){ this.ideeT = 1.4 + Math.random()*4.5; this.kijk = Math.random() < .4 ? [0,0] : [Math.random()*1.5 - .8, Math.random()*1.2 - .7]; } }
    const k = sl ? [0,0] : this.kijk; [s.kx, this.vk[0]] = veer(s.kx, this.vk[0], k[0], 60, 14, dt); [s.ky, this.vk[1]] = veer(s.ky, this.vk[1], k[1], 60, 14, dt); kop += s.ky*-.09;
    // lopen: schuin tegenover elkaar, zoals een hagedis
    this.loopt += ((this.gaat ? 1 : 0) - this.loopt)*Math.min(1, dt*9); const L = this.loopt; const A = .05; this.fase += db/(4*A);   // een voet op de grond schuift precies even hard naar achteren als het lijf naar voren gaat, dan glijdt hij niet
    if(L > .01){ const f = this.fase*Math.PI*2; [0, .5, .5, 0].forEach((q, i) => { const p = (this.fase + q) % 1, z = (p - .5)*2; if(p < .5) V[i*2] += A*(1 - 4*p)*L; else { V[i*2] += A*(2*z*z*(3 - 2*z) - 1)*L; V[i*2+1] -= Math.sin(Math.PI*z)*.036*L; } });
      til += Math.abs(Math.sin(f))*.005*L; romp += Math.sin(f)*.010*L; zwD += .03*L; kop += Math.sin(f + .6)*.014*L; s.zwaaiF += dt*5*L; }
    zakD += .15*this.hurk;
    s.golf = w==='slang' ? (sl ? 0 : .0035 + .026*L) : 0; s.golfF += dt*(1.1 + (this.gaat && !db ? 7 : 0)) + db*13;
    if(w==='tak'){ wieg += Math.sin(t*1.5)*.010 + Math.sin(t*.63)*.008; if(L > .05) wieg += Math.sin(t*6)*.03*L; }
    // bijzonder gedrag
    if(this.doet){ this.doetT += dt; const f = this.doetT/this.doetD, in_ = Math.min(1, f*6, (1-f)*6); if(f >= 1) this.doet = null; else switch(this.doet){
      case 'kwispel': zwD += .10*in_; s.zwaaiF += dt*17; zakD += .05*in_; kop -= .05*in_; break;            // staart kwispelt vlak voor de sprong
      case 'zwaai': V[0] += .02*in_; V[1] -= (.085 + Math.sin(this.doetT*5)*.055)*in_; break;               // armpje zwaaien
      case 'knik': kop += (Math.max(0, Math.sin(this.doetT*9))*.20 - .04)*-in_; break;                       // met de kop knikken
      case 'gaap': kop += .13*in_; zakD -= .02*in_; break;
      case 'rek': rek += .05*in_; zakD += .03*in_; break;
      case 'wieg': wieg += Math.sin(this.doetT*4.6)*.13*in_; break;
      case 'stijf': break;
      case 'hoog': kop += .12*in_; til += .012*in_; break;
      case 'spring': { const g = Math.sin(Math.PI*f); til += g*.05; rek += g*.07; V[1] -= g*.03; V[3] += g*.03; break; }
      case 'hap': tx += Math.sin(Math.PI*f)*.10; kop += Math.sin(Math.PI*f*2)*.08; break;
    } }
    s.zwaai += (zwD - s.zwaai)*Math.min(1, dt*6); s.zwaaiF += dt*(sl ? .3 : .9);
    [s.kop, this.vkop] = veer(s.kop, this.vkop, kop, 130, 19, dt); [s.zak, this.vzak] = veer(s.zak, this.vzak, zakD, 220, 17, dt);
    s.til = til; s.romp = romp; s.rek = rek; s.tx = tx; s.wieg = wieg; s.dicht = dicht; s.v = V;
    // slangentong
    if(w==='slang'){ this.tongT -= dt; if(this.tongT < 0){ this.tongT = sl ? 99 : 2 + Math.random()*4; this.tong = 1; } this.tong = Math.max(0, this.tong - dt/.9); }
    if(Object.values(s).flat().some(x => !Number.isFinite(x))) Object.assign(this, new Lijf(w));   // nooit een onzichtbaar dier door een kapot getal
  }
}
// Tekent het lijf op een gewoon tekenvel (2D). alfa voor het overvloeien van de ene houding in de andere.
function tekenLijf(c, cv, o, lijf, bre, alfa=1){
  const r = LEEF.schilder(o, lijf.st, bre); if(!r) return false;
  c.globalAlpha = alfa; c.drawImage(r.cv, r.sx, r.sy, r.w, r.h, 0, 0, r.w, r.h);
  if(lijf.tong > 0 && o.f.t && !o.f.tongfoto && lijf.soort==='slang'){   // gevorkte tong, tikt op en neer
    const u = lijf.tong, uit = Math.min(1, u*5, (1-u)*5), [tx, ty, kant] = o.f.t, L = .075*uit*r.k, h = Math.sin(u*26)*.45 + .25, X = (tx - LEEF.RUIM.x0 + lijf.st.kx*-.004)*r.k, Y = (ty*o.h - LEEF.RUIM.y0 + lijf.st.ky*.02)*r.k;
    c.save(); c.translate(X, Y); c.rotate(kant*h); c.scale(kant, 1); c.strokeStyle = '#3a1218'; c.lineCap = 'round'; c.lineWidth = r.k*.006; c.beginPath(); c.moveTo(0, 0); c.lineTo(L*.62, 0); c.moveTo(L*.6, 0); c.quadraticCurveTo(L*.8, -L*.02, L, -L*.16); c.moveTo(L*.6, 0); c.quadraticCurveTo(L*.8, L*.02, L, L*.16); c.stroke(); c.restore();
  }
  c.globalAlpha = 1; return true;
}

// ---------- in beeld ----------
// Er is één hoofddier (in de bak) en soms een tweede beeld in een venster (de hand, gluren, wegen).
const LEVEND = (() => {
  let hoofd = null, los = [], vorig = 0, bezig = false, beurt = 0;
  const doek = () => { const c = document.createElement('canvas'); c.className = 'leef'; return c; };
  const zetMaat = (cv, o, bre) => { const R = LEEF.RUIM, w = Math.max(8, Math.min(1500, Math.round(bre*(R.x1-R.x0)))), k = w/(R.x1-R.x0), h = Math.round(k*(o.h+R.y1-R.y0)); if(cv.width !== w || cv.height !== h){ cv.width = w; cv.height = h; } else cv.getContext('2d').clearRect(0, 0, w, h);
    cv.style.left = R.x0*100+'%'; cv.style.width = (R.x1-R.x0)*100+'%'; cv.style.top = (R.y0/o.h*100)+'%'; cv.style.height = ((o.h+R.y1-R.y0)/o.h*100)+'%'; };
  // Na elke render(): el is de nieuwe .gek, p de plek (veldmaten), src de foto.
  function zet(el, p, src, soort){
    if(!el){ if(hoofd) hoofd.el = null; if(!p) hoofd = null; return; }
    const nw = {...p, src};
    if(!hoofd || hoofd.soort !== soort || !hoofd.nu) hoofd = {soort, lijf:new Lijf(soort), cv:doek(), nu:nw, doel:nw, reis:null, oudSrc:null, mix:1};
    else if(Math.hypot(nw.x-hoofd.nu.x, nw.b-hoofd.nu.b) > 12 && !(hoofd.reis && Math.hypot(nw.x-hoofd.doel.x, nw.b-hoofd.doel.b) < 12)){
      hoofd.reis = maakReis(soort, {...hoofd.nu}, nw);
      hoofd.lijf.doet = null;
    }
    hoofd.doel = nw; hoofd.el = el; hoofd.lijf.slaapt = !!p.slaapt; hoofd.lijf.donker = !!p.donker; el.append(hoofd.cv); LEEF.laad(src); LEEF.laad(p.loopSrc); if(p.voorSrc) LEEF.laad(p.voorSrc);
    if(!hoofd.reis) hoofd.nu = {...nw}; else stijl(hoofd, 0);
    teken(hoofd, 0); start();
  }
  // ---------- op weg van de ene plek naar de andere ----------
  // Eerst kijken, dan zo nodig omdraaien, in stukjes lopen met een korte stop ertussen, en op het laatst goed gaan zitten.
  const TEMPO = {wimper:[185, 2], luipaard:[165, 2], baard:[205, 2], slang:[105, 0], tak:[62, 0]};   // snelheid, hoe vaak hij even stopt
  function maakReis(soort, van, nw){
    const kant = p => (nw.kopLinks !== !!p.flip) ? -1 : 1, dx = nw.x - van.x, k0 = kant(van), k1 = kant(nw), dir = Math.abs(dx) < 14 ? k1 : Math.sign(dx), klim = Math.abs(van.rot||0) > 5 || Math.abs(nw.rot||0) > 5;
    const sprong = soort==='wimper' && klim && !(van.rot && nw.rot), lh = s => nw.loopW*s*nw.loopAsp, yv = p => p.rot ? p.y : p.b - lh(p.s)/2, A = [van.x, yv(van)], B = [nw.x, yv(nw)], af = Math.hypot(B[0]-A[0], B[1]-A[1]);
    const raak = p => { const a = (p.rot||0)*Math.PI/180; return [dir*Math.cos(a)*af*.36, dir*Math.sin(a)*af*.36]; }, t0 = raak(van), t1 = raak(nw), C = [A[0]+t0[0], A[1]+t0[1]], E = [B[0]-t1[0], B[1]-t1[1]];
    const pad = [[A[0], A[1], 0, 0]]; for(let i=1;i<=48;i++){ const t = i/48, q = 1-t, p = [0,1].map(j => q*q*q*A[j] + 3*q*q*t*C[j] + 3*q*t*t*E[j] + t*t*t*B[j]), v = pad[i-1]; pad.push([p[0], p[1], 0, v[3] + Math.hypot(p[0]-v[0], p[1]-v[1])]); }
    pad.forEach((p, i) => { const a = pad[Math.max(0, i-1)], b = pad[Math.min(48, i+1)]; p[2] = clamp(dir*Math.atan2(b[1]-a[1], Math.max(2, dir*(b[0]-a[0])))*180/Math.PI*(klim ? 1 : .22), klim ? -80 : -8, klim ? 80 : 8); });
    const lang = pad[48][3], [v, stops] = TEMPO[soort], n = nw.haast ? 0 : Math.min(stops, Math.floor(lang/190)), stop = Array.from({length:n}, (_, i) => lang*((i+1)/(n+1) + (Math.random()-.5)*.14));
    const delen = [], haast = nw.haast; if(!haast) delen.push(['kijk', .35 + Math.random()*.3]); if(k0 !== dir) delen.push(['draai', haast ? .3 : nw.voorSrc ? .72 : .46, dir]); if(sprong) delen.push(['hurk', .38], ['spring', .52], ['land', .34]); else delen.push(['loop', 0]); if(k1 !== dir) delen.push(['draai', haast ? .3 : nw.voorSrc ? .72 : .46, k1]);
    return {van, pad, lang, stop, v:haast ? 420 : v*(.9 + Math.random()*.2), delen, nr:0, t:0, u:0, sn:0, rust:0, kant:k0, dir, sprong, klim, soort, tijd:0};
  }
  // plek, helling en grootte op afstand u langs het pad
  function opPad(r, u){ const i = clamp(r.pad.findIndex(p => p[3] >= u), 1, 48), a = r.pad[u >= r.lang ? 47 : i-1], b = r.pad[u >= r.lang ? 48 : i], t = clamp((u - a[3])/Math.max(.001, b[3]-a[3]), 0, 1); return [0,1,2].map(j => a[j] + (b[j]-a[j])*t); }
  function reisStap(h, r, dt){
    const l = h.lijf, d = h.doel, m = (a, b, t) => a + (b-a)*t; r.tijd += dt; r.t += dt; let [wat, duur, arg] = r.delen[r.nr] || ['klaar', 0], smal = 1, src = d.loopSrc, breed = d.loopW, asp = d.loopAsp, f = duur ? clamp(r.t/duur, 0, 1) : 0, hoog = 0, extra = 0; const u0 = r.u; let klaar = duur && f >= 1;
    l.hurk = 0;
    if(wat==='kijk'){ src = r.van.src; if(r.t === dt) l.kijkNaar(1, -.2, duur + .3); }
    else if(wat==='draai'){ const g = Math.sin(Math.PI*f); if(d.voorSrc && duur > .5){ if(f > .27 && f < .73){ src = d.voorSrc; breed = d.voorW; asp = d.voorAsp; smal = 1 - .22*g; } else smal = 1 - .42*Math.min(1, g*1.25); } else smal = Math.max(.14, 1 - .9*g); if(f >= .5) r.kant = arg; }
    else if(wat==='hurk') l.hurk = Math.sin(Math.PI*.5*f);
    else if(wat==='spring'){ if(l.doet !== 'spring') l.doe('spring', duur); r.u = r.lang*f; hoog = Math.sin(Math.PI*f)*(60 + r.lang*.16); extra = -r.dir*24*Math.sin(2*Math.PI*f); }
    else if(wat==='land'){ if(r.t === dt){ l.vzak += 2.1; r.u = r.lang; } }
    else if(wat==='loop'){
      const eind = r.stop.length ? r.stop[0] : r.lang, rest = eind - r.u; let wil = r.v; if(r.soort==='tak') wil *= .55 + .75*Math.max(0, Math.sin(r.tijd*5.2)); if(r.soort==='slang') wil *= .9 + .15*Math.sin(r.tijd*2.1);
      if(r.rust > 0){ r.rust -= dt; r.sn = 0; if(r.rust <= 0) r.stop.shift(); }
      else { r.sn = Math.min(wil, r.sn + 620*dt, Math.sqrt(2*430*Math.max(0, rest)) + 9); r.u = Math.min(eind, r.u + r.sn*dt); if(rest < 1.5){ if(r.stop.length){ r.rust = .35 + Math.random()*.6; l.kijkNaar(Math.random() < .5 ? 1 : -.4, Math.random()*1.2 - .8, r.rust + .2); } else klaar = true; } }
    }
    if(klaar || r.tijd > 22){ r.nr++; r.t = 0; if(r.nr >= r.delen.length || r.tijd > 22){ h.reis = null; h.nu = {...d}; h.db = 0; l.gaat = 0; l.hurk = 0; l.vzak += .35; return 1; } }
    let [x, y, rot] = opPad(r, r.u); const e = r.lang ? r.u/r.lang : 1, s = m(r.van.s, d.s, e), blijft = wat==='kijk', eerst = blijft ? r.van : null, w = eerst ? r.van.w : breed*s;
    if(wat==='spring') rot = m(r.van.rot||0, d.rot||0, e) + extra;
    if(eerst){ y = r.van.y; rot = r.van.rot||0; } else if(!(Math.abs(rot) > 12)) y += (d.loopW*d.loopAsp*s - w*asp)/2;   // voeten op dezelfde hoogte houden
    h.nu = {...d, x, y:y - hoog, b:y - hoog + w*asp/2, w, s, rot, flip:d.kopLinks ? r.kant > 0 : r.kant < 0, src}; h.db = (r.u - u0)/Math.max(20, d.loopW*s); l.gaat = wat==='loop' && r.sn > 12 ? 1 : 0; return smal;
  }
  function stijl(h, dt){
    let smal = 1; if(h.reis) smal = reisStap(h, h.reis, dt); else h.nu = {...h.doel};
    const n = h.nu, el = h.el; el.style.left = pctX(n.x); el.style.top = pctY(n.y); el.style.width = pctW(n.w); el.style.transform = `translate(-50%,-50%) rotate(${n.rot||0}deg) scaleX(${n.flip ? -smal : smal})`;
    const mee = !!h.reis; if(h.mee !== mee || h.meeEl !== el){ h.mee = mee; h.meeEl = el; document.querySelectorAll('#scene .mee').forEach(x => { x.style.transition = mee ? 'none' : 'opacity .5s'; x.style.opacity = mee ? 0 : (x.dataset.o || ''); }); }
  }
  function teken(h, dt){
    const n = h.nu; if(!h.el || !n) return; let o = LEEF.laad(n.src);
    if(h.src !== n.src){ if(o && o.klaar || !o){ h.oudSrc = h.src; h.oudW = h.vorigW; h.src = n.src; h.mix = h.oudSrc ? 0 : 1; } else if(h.src) o = LEEF.laad(h.src); }
    const breed = h.el.offsetWidth*(typeof zoomAan!=='undefined' && zoomAan ? 2.2 : 1)*Math.min(devicePixelRatio||1, 2); h.mix = Math.min(1, h.mix + dt*(h.reis ? 13 : 7));
    let ok = false; h.el.style.height = o && o.klaar ? h.el.offsetWidth*o.h + 'px' : '';   // de hoogte hoort bij de foto die nu getekend wordt, niet bij de foto eronder
    if(o && o.klaar && breed > 4){ zetMaat(h.cv, o, breed); const c = h.cv.getContext('2d');
      if(Math.abs(n.rot||0) < 12 && h.reis && !h.reis.sprong && !h.reis.klim){ const R = LEEF.RUIM, k = h.cv.width/(R.x1-R.x0), x = (.45-R.x0)*k, y = (o.h*.93-R.y0)*k; c.save(); c.translate(x, y); c.scale(1, .13); const g = c.createRadialGradient(0,0,0,0,0,k*.42); g.addColorStop(0,'rgba(12,6,1,.6)'); g.addColorStop(1,'rgba(12,6,1,0)'); c.fillStyle = g; c.fillRect(-k,-k,2*k,2*k); c.restore(); }
      const oud = h.mix < 1 && h.oudSrc && LEEF.laad(h.oudSrc); if(oud && oud.klaar && Math.abs(oud.h - o.h) < .5){ const R = LEEF.RUIM, k = h.cv.width/(R.x1-R.x0), q = clamp((h.oudW || n.w)/n.w, .4, 2); c.save(); c.translate((.5-R.x0)*k*(1-q), (o.h-R.y0 - (oud.h-R.y0)*q)*k); tekenLijf(c, h.cv, oud, h.lijf, breed*q, 1 - h.mix*h.mix); c.restore(); }
      ok = tekenLijf(c, h.cv, o, h.lijf, breed, oud && oud.klaar ? Math.min(1, h.mix*1.6) : 1); }
    if(h.src === n.src) h.vorigW = n.w; h.el.classList.toggle('leeft', ok); if(!ok) h.el.style.height = '';
  }
  // Een plaatje in een venster laten leven. Volgt de foto (src), de klassen en het filter van het plaatje.
  function hecht(img, soort, o={}){
    if(!img || !LEEF.kan()) return null; los = los.filter(x => x.img.isConnected && x.img !== img);
    const cv = doek(); cv.classList.add('los'); img.after(cv); const x = {img, cv, lijf:new Lijf(soort), ...o}; x.lijf.slaapt = !!o.slaapt; x.lijf.donker = !!o.donker; los.push(x); start(); return x.lijf;
  }
  function tekenLos(x, dt){
    x.lijf.stap(dt, x.loop ? dt*.5 : 0); const src = x.img.getAttribute('src'), o = LEEF.laad(src); if(!o || !o.klaar || !x.img.offsetWidth){ x.img.style.opacity = ''; x.cv.style.display = 'none'; return; }
    const w = x.img.offsetWidth, h = x.img.offsetHeight, R = LEEF.RUIM, b = Math.min(w, h/o.h);   // object-fit: contain
    const l = x.img.offsetLeft + (w-b)/2, t = x.img.offsetTop + (h-b*o.h)/2; zetMaat(x.cv, o, b*Math.min(devicePixelRatio||1, 2)); Object.assign(x.cv.style, {display:'', left:l+R.x0*b+'px', top:t+R.y0*b+'px', width:(R.x1-R.x0)*b+'px', height:(o.h+R.y1-R.y0)*b+'px', filter:x.img.style.filter});
    x.cv.style.transform = x.img.classList.contains('om') ? 'scaleX(-1)' : ''; const m = (.5-R.x0)/(R.x1-R.x0)*100; x.cv.style.transformOrigin = m+'% 50%';
    const ok = tekenLijf(x.cv.getContext('2d'), x.cv, o, x.lijf, b*Math.min(devicePixelRatio||1, 2)); x.img.style.opacity = ok ? 0 : ''; if(!ok) x.cv.style.display = 'none';
  }
  function lus(nu){
    if(!bezig) return; const dt = Math.min(.05, (nu - vorig)/1000 || .016); requestAnimationFrame(lus);
    const venster = !$('#dlg').hidden, zicht = hoofd && hoofd.el && hoofd.el.isConnected && $('#sSpel').classList.contains('on') && !window.jachtNu && !window.zoekNu;
    los = los.filter(x => x.img.isConnected); if(!zicht && !los.length){ bezig = false; return; }
    // rustig zitten kan met de helft van de beelden: dat spaart de batterij
    const h = hoofd, rustig = !los.length && h && !h.reis && !h.lijf.doet && h.lijf.volg <= 0; if(rustig && ++beurt % 2) return; vorig = nu;
    const d = rustig ? Math.min(.05, dt) : dt;
    if(zicht && !venster){ if(h.reis) stijl(h, d); h.lijf.stap(d, h.reis ? h.db || 0 : 0); teken(h, d); if(typeof gedragStap==='function') gedragStap(d, h); }
    los.forEach(x => tekenLos(x, d));
  }
  function start(){ if(bezig || !LEEF.kan()) return; bezig = true; vorig = performance.now(); requestAnimationFrame(lus); }
  document.addEventListener('visibilitychange', () => { vorig = performance.now(); if(!document.hidden) start(); });
  // tik = een vaste tijdstap, alleen voor de tests
  return {zet, hecht, start, tik(dt){ const h = hoofd; if(h.reis) stijl(h, dt); h.lijf.stap(dt, h.reis ? h.db || 0 : 0); teken(h, dt); }, hoofd:() => hoofd, lijf:() => hoofd && hoofd.lijf};
})();
