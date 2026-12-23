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
  // Tijdens het voeren met de pincet blijft het dier op zijn plek.
  const voert = () => !!document.querySelector('#doe .voert');
  function vertrek(nw){ const weg = hoofd.zie !== undefined && hoofd.zie < .1 && !hoofd.spoor; hoofd.reis = maakReis(hoofd.soort, {...hoofd.nu}, nw); hoofd.reis.naar = nw; hoofd.lijf.doet = null; if(weg){ const i = hoofd.reis.delen.findIndex(q => q.w==='pauze'); if(i > 0) hoofd.reis.delen.splice(0, i); } }
  function thuis(){ if(!hoofd || !hoofd.reis) return; const l = hoofd.lijf; hoofd.reis = hoofd.spoor = null; hoofd.nu = {...hoofd.doel}; hoofd.db = l.gaat = l.hurk = hoofd.op = 0; l.doet = null; }
  const verderWeg = h => Math.hypot(h.doel.x - h.nu.x, h.doel.b - h.nu.b) > 12 ? vertrek(h.doel) : (h.nu = {...h.doel});
  function zet(el, p, src, soort){
    if(!el){ if(hoofd) hoofd.el = null; if(!p) hoofd = null; return; }
    let nw = {...p, src};
    if(!hoofd || hoofd.soort !== soort || !hoofd.nu) hoofd = {soort, lijf:new Lijf(soort), cv:doek(), nu:nw, doel:nw, reis:null, oudSrc:null, mix:1};
    else if(Math.hypot(nw.x-hoofd.nu.x, nw.b-hoofd.nu.b) > 12 && !(hoofd.reis && Math.hypot(nw.x-hoofd.doel.x, nw.b-hoofd.doel.b) < 12)){
      // nog onderweg: eerst rustig de reis afmaken, daarna pas naar de volgende plek (behalve als er een prooi is)
      if(voert()) nw = {...hoofd.doel}; else if(!hoofd.reis || nw.haast) vertrek(nw);
    }
    hoofd.doel = nw; hoofd.el = el; hoofd.lijf.slaapt = !!p.slaapt; hoofd.lijf.donker = !!p.donker; el.append(hoofd.cv); LEEF.laad(src); LEEF.laad(p.loopSrc);
    if(!hoofd.reis){ hoofd.nu = {...nw}; } else { const r = hoofd.reis, w = r.delen[r.nr], dicht = Math.hypot(nw.x-r.naar.x, nw.b-r.naar.b) < 12; if(dicht) r.naar = nw; if(dicht && !r.slang && w && w.b && w.rem) Object.assign(w.b, schuin(nw) ? {} : {x:nw.x}); stijl(hoofd, 0); }
    teken(hoofd, 0); start();
  }
  // ---------- op weg van de ene plek naar de andere ----------
  // Een foto van opzij kan niet omdraaien of door de lucht klimmen. Daarom loopt een dier altijd vooruit, op zijn eigen grondlijn:
  // ligt de nieuwe plek recht voor hem, dan loopt hij erheen; anders loopt hij uit beeld en komt hij even later terug van de kant waarvan hij komt aanlopen.
  // De wimpergekko springt van en naar een tak, de wandelende tak verdwijnt langzaam tussen de bladeren, de slang volgt zijn eigen kop.
  const TEMPO = {wimper:135, luipaard:115, baard:140, slang:205, tak:30};
  const kantVan = p => (p.kopLinks !== !!p.flip) ? -1 : 1, schuin = p => Math.abs(p.rot||0) > 5, rand = (k, w) => k > 0 ? CX0 + CW + w*.62 : CX0 - w*.62;
  function maakReis(soort, van, nw){
    if(soort==='slang') return maakKronkel(van, nw);
    const lw = p => nw.loopW*(p.s||1), lh = p => lw(p)*nw.loopAsp, k0 = (nw.kopLinks !== !!van.flip) ? -1 : 1, k1 = kantVan(nw), dx = nw.x - van.x, haast = !!nw.haast, v = haast ? 520 : TEMPO[soort]*(.9 + Math.random()*.2);
    const A = {x:van.x, y:schuin(van) ? van.y : van.b - lh(van)/2, s:van.s||1, rot:van.rot||0, k:k0}, B = {x:nw.x, y:schuin(nw) ? nw.y : nw.b - lh(nw)/2, s:nw.s||1, rot:nw.rot||0, k:k1}, D_ = [];
    const vlak = !schuin(van) && !schuin(nw), ver = Math.abs(dx);
    if(!haast) D_.push({w:'kijk', d:.3 + Math.random()*.35});
    if(vlak && k0 === k1 && dx*k0 > 0 && Math.abs(nw.b - van.b) < 34) D_.push({w:'loop', a:A, b:B, rem:1, stop:!haast && ver > 260 ? ver*(.35 + Math.random()*.3) : 0});
    else if(vlak && k0 === k1 && ver < 60 && Math.abs(nw.b - van.b) < 34) D_.push({w:'vaag', d:.22, a:A, naar:0}, {w:'vaag', d:.3, a:B, naar:1});
    else {
      if(soort==='tak') D_.push({w:'vaag', d:1.5, a:A, naar:0, v}); else if(schuin(van)) D_.push(soort==='wimper' ? {w:'hurk', d:.4, a:A} : {w:'vaag', d:.9, a:A, naar:0, v:40}, ...(soort==='wimper' ? [{w:'weg', d:.75, a:A}] : [])); else if(haast) D_.push({w:'vaag', d:.16, a:A, naar:0});
      else D_.push({w:'loop', a:A, b:{...A, x:rand(k0, lw(A))}});
      D_.push({w:'pauze', d:haast ? .05 : soort==='tak' ? .4 : .7 + Math.random()*1.1});
      if(soort==='tak') D_.push({w:'vaag', d:1.5, a:B, naar:1, v}); else if(schuin(nw)) D_.push(...(soort==='wimper' ? [{w:'komt', d:.55, a:B}, {w:'land', d:.4, a:B}] : [{w:'vaag', d:.9, a:B, naar:1, v:40}]));
      else { const L = Math.abs(nw.x - rand(-k1, lw(B))); D_.push({w:'loop', a:{...B, x:rand(-k1, lw(B))}, b:B, rem:1, stop:!haast && L > 300 ? L*(.5 + Math.random()*.2) : 0}); }
    }
    return {van, delen:D_, nr:0, t:0, u:0, sn:0, v, rust:0, tijd:0};
  }
  function reisStap(h, r, dt){
    const l = h.lijf, d = r.naar, q = r.delen[r.nr], a = q.a || {}, f = q.d ? clamp((r.t + dt)/q.d, 0, 1) : 0, g = f*f*(3-2*f); r.t += dt; r.tijd += dt; let p = {x:a.x, y:a.y, s:a.s, rot:a.rot, k:a.k}, zie = 1, klaar = !!q.d && f >= 1, ga = 0; const u0 = r.u; l.hurk = 0;
    const vast = q.w==='kijk'; if(vast){ if(r.t === dt) l.kijkNaar(1, -.2, q.d + .3); }
    else if(q.w==='loop'){
      const dx = q.b.x - a.x, L = Math.hypot(dx, q.b.y - a.y) || 1, eind = q.stop || L, rest = eind - r.u, rem = q.rem || q.stop;
      if(r.rust > 0){ r.rust -= dt; if(r.rust <= 0) q.stop = 0; }
      else { r.sn = Math.min(r.v, r.sn + (q.rem && r.u < 1 && r.nr > 1 ? 9999 : 260)*dt, rem ? Math.sqrt(2*150*Math.max(0, rest)) + 7 : 9999); r.u = Math.min(eind, r.u + r.sn*dt); if(rest < 1){ r.sn = 0; if(q.stop){ r.rust = .6 + Math.random()*1.1; l.kijkNaar(Math.random() < .5 ? 1 : -.5, Math.random() - .7, r.rust); } else klaar = true; } }
      const e = r.u/L; p = {x:a.x + dx*e, y:a.y + (q.b.y - a.y)*e, s:a.s + (q.b.s - a.s)*e, rot:0, k:a.k}; ga = r.sn > 8 ? 1 : 0;
    }
    else if(q.w==='vaag'){ zie = q.naar ? g : 1 - g; const w = (q.v || 0)*(q.naar ? -(q.d - Math.min(q.d, r.t)) : r.t), c = a.rot*Math.PI/180; p.x += a.k*Math.cos(c)*w; p.y += a.k*Math.sin(c)*w; r.u = Math.abs(w); ga = q.v ? 1 : 0; }
    else if(q.w==='hurk') l.hurk = g;
    else if(q.w==='weg'){ const c = a.rot*Math.PI/180, t = r.t, vx = Math.cos(c)*1350, vy = a.k*Math.sin(c)*900 - 260 + 1500*t; p.x += a.k*vx*t; p.y += (a.k*Math.sin(c)*900 - 260)*t + 750*t*t; p.rot = a.rot + (a.k*Math.atan2(vy, vx)*180/Math.PI - a.rot)*Math.min(1, t*6); if(l.doet !== 'spring') l.doe('spring', q.d); if(Math.abs(p.x - a.x) > CW) klaar = true; }
    else if(q.w==='komt'){ const van = rand(-a.k, d.loopW*a.s), e = f, bx = a.x - van; p.x = van + bx*e; const hoog = Math.abs(bx)*.22; p.y = a.y + (1-e)*70 - Math.sin(Math.PI*e)*hoog; const helling = Math.atan2(-70 - Math.PI*Math.cos(Math.PI*e)*hoog, Math.abs(bx))*a.k*180/Math.PI, m = clamp((e - .65)/.35, 0, 1); p.rot = helling*(1-m) + a.rot*m; if(l.doet !== 'spring') l.doe('spring', q.d); }
    else if(q.w==='land'){ if(r.t === dt) l.vzak += 2.1; }
    else if(q.w==='pauze') zie = 0;
    const s = p.s || d.s || 1, w = vast ? r.van.w : d.loopW*s, asp = d.loopAsp;
    if(vast) h.nu = {...d, ...r.van, s:r.van.s||1}; else if(zie > 0 && Number.isFinite(p.x)) h.nu = {...d, x:p.x, y:p.y, b:p.y + w*asp/2, w, s, rot:p.rot, flip:d.kopLinks ? p.k > 0 : p.k < 0, src:d.loopSrc};
    h.zie = zie; h.db = Math.min(.05, Math.abs(r.u - u0)/Math.max(20, d.loopW*s)); l.gaat = ga;
    if(klaar || r.tijd > 26){ r.nr++; r.t = 0; r.u = 0; if(r.tijd > 26 || r.nr >= r.delen.length){ h.reis = null; h.zie = 1; h.nu = {...d}; h.db = 0; l.gaat = 0; l.hurk = 0; verderWeg(h); } }
  }

  // ---------- de slang ----------
  // De slang is uitgerold tot een lange strook (art/xs_strook.webp). Die strook volgt een kronkelend spoor: waar de kop gaat, gaat het hele lijf, net als in het echt.
  const DIK = [.0011,.0223,.0232,.019,.0187,.0211,.0234,.0221,.023,.0238,.0252,.0255,.0253,.0229,.0247,.024,.0229,.0224,.0198,.02,.0182,.0159,.0136,.0113,.0088,.006,.0043,.0004], strook = new Image(); let strookT = null;
  function maakKronkel(van, nw){
    if(!strook.src) strook.src = 'art/xs_strook.webp';
    const L = nw.loopW*2.1, lg = p => (p.b || p.y) - nw.loopW*(p.s||1)*.17, dir = Math.sign(nw.x - van.x) || 1, vlak = !schuin(van) && !schuin(nw), v = TEMPO.slang*(.9 + Math.random()*.2), D_ = [{w:'kijk', d:.4}];
    // een spoor: kronkels langs een grondlijn, van x0 naar x1; u0 = waar de kop begint, u1 = waar hij stopt
    const spoor = (x0, y0, x1, y1) => { const k = Math.sign(x1 - x0) || 1, P = [], n = Math.ceil(Math.abs(x1 - x0)/3), f0 = Math.random()*6; let u = 0; for(let i=0;i<=n;i++){ const e = i/n, g = e*e*(3-2*e), x = x0 + (x1 - x0)*e, y = y0 + (y1 - y0)*g + Math.sin(f0 + i*3/L*13.2)*L*.050 + Math.sin(f0*2 + i*3/L*5.1)*L*.014; if(i) u += Math.hypot(x - P[i-1][0], y - P[i-1][1]); P.push([x, y, u]); } return {P, k, L, lang:u}; };
    const uitX = k => k > 0 ? CX0 + CW : CX0, half = L*.40;   // zo breed ligt hij ongeveer
    if(vlak && Math.abs(nw.x - van.x) > 240){ const p = spoor(van.x - dir*half, lg(van), nw.x + dir*half, lg(nw)); D_.push({w:'kronkel', p, u0:Math.min(L, p.lang*.98), u1:p.lang, in:.7, uit:.8}); }
    else {
      const k = van.x > CX0 + CW/2 ? 1 : -1, k1 = nw.x > CX0 + CW/2 ? -1 : 1;
      if(schuin(van)) D_.push({w:'vaag', d:1.1, naar:0}); else { const p = spoor(van.x - k*half, lg(van), uitX(k) + k*L*1.0, lg(van)); D_.push({w:'kronkel', p, u0:Math.min(L, p.lang*.9), u1:p.lang, in:.7}); }
      D_.push({w:'pauze', d:.8 + Math.random()});
      if(schuin(nw)) D_.push({w:'vaag', d:1.1, naar:1, nieuw:1}); else { const p = spoor(uitX(-k1) - k1*L*1.0, lg(nw), nw.x + k1*half, lg(nw)); D_.push({w:'kronkel', p, u0:L*.95, u1:p.lang, uit:.8}); }
    }
    return {slang:1, van, delen:D_, nr:0, t:0, u:0, sn:0, v, tijd:0};
  }
  function kronkelStap(h, r, dt){
    const l = h.lijf, d = r.naar, q = r.delen[r.nr], f = q.d ? clamp((r.t + dt)/q.d, 0, 1) : 0, g = f*f*(3-2*f); r.t += dt; r.tijd += dt; let klaar = !!q.d && f >= 1, foto = 1; h.nu = {...d, ...r.van, s:r.van.s||1}; h.db = 0; l.gaat = 0; h.spoor = null;
    if(q.w==='vaag'){ foto = q.naar ? g : 1 - g; if(q.nieuw) h.nu = {...d}; }
    else if(q.w==='pauze') foto = 0;
    else if(q.w==='kronkel'){
      if(!strook.complete || !strook.naturalWidth){ if(r.t > 3) klaar = true; }
      else { if(q.u === undefined) q.u = q.u0; const wacht = q.in && r.t < q.in*.7; r.sn = wacht ? 0 : Math.min(r.v, r.sn + 90*dt, q.uit ? Math.sqrt(2*70*Math.max(0, q.u1 - q.u)) + 5 : 9999); q.u = Math.min(q.u1, q.u + r.sn*dt); if(q.u >= q.u1 - 1) q.na = (q.na || 0) + dt;
        const a = q.in ? clamp(r.t/q.in, 0, 1) : 1, b = q.na && q.uit ? clamp(q.na/q.uit, 0, 1) : 0; if(q.na && (!q.uit || b >= 1)) klaar = true;
        h.spoor = {...q.p, u:q.u, zicht:Math.min(1, a*1.8)*Math.min(1, (1-b)*1.8), t:r.tijd}; foto = b ? Math.min(1, b*1.8) : q.in ? Math.min(1, (1-a)*1.8) : 0; if(b) h.nu = {...d}; }
    }
    h.zie = foto; if(klaar || r.tijd > 34){ r.nr++; r.t = 0; r.sn = 0; if(r.tijd > 34 || r.nr >= r.delen.length){ h.reis = null; h.zie = 1; h.spoor = null; h.nu = {...d}; verderWeg(h); } }
  }
  function tekenKronkel(h){
    let cv = h.pad; if(!h.spoor){ if(cv) cv.remove(); return; } if(!cv){ cv = h.pad = document.createElement('canvas'); cv.className = 'slangpad'; } const sc = document.querySelector('#scene'); if(cv.nextSibling !== h.el || cv.parentNode !== h.el.parentNode) h.el.before(cv);
    const dpr = Math.min(devicePixelRatio||1, 2), W = Math.round(sc.offsetWidth*dpr), H = Math.round(sc.offsetHeight*dpr); if(cv.width !== W || cv.height !== H){ cv.width = W; cv.height = H; } cv.style.filter = h.el.style.filter; cv.style.opacity = h.spoor.zicht;
    const c = cv.getContext('2d'), K = W/CW, {P, L, u, k, t} = h.spoor, N = 170; c.setTransform(1,0,0,1,0,0); c.clearRect(0, 0, W, H); c.setTransform(K, 0, 0, K, -CX0*K, -CY0*K); c.imageSmoothingQuality = 'high';
    let i = P.length - 1; const punt = w => { while(i > 0 && P[i-1][2] > w) i--; const a = P[Math.max(0, i-1)], b = P[i], e = b[2] > a[2] ? clamp((w - a[2])/(b[2] - a[2]), -4, 1) : 0; return [a[0] + (b[0]-a[0])*e, a[1] + (b[1]-a[1])*e]; };
    const Q = []; for(let n=0;n<=N;n++) Q.push(punt(u - L*n/N)); const dik = n => { const z = n/N*(DIK.length-1), a = Math.floor(z); return (DIK[a] + ((DIK[a+1] ?? DIK[a]) - DIK[a])*(z - a))*L; };
    // schaduw op de bodem
    c.lineCap = c.lineJoin = 'round'; for(const [b, al, dy] of [[3.0, .10, .9], [2.5, .14, .75], [2.1, .20, .6]]){ c.strokeStyle = `rgba(14,6,0,${al})`; c.beginPath(); Q.forEach((p, n) => { if(n < N*.93) c[n ? 'lineTo' : 'moveTo'](p[0] + 3, p[1] + L*.0245*dy); }); c.lineWidth = L*.0232*b; c.stroke(); }
    // het lijf in plakjes, van staart naar kop
    const pl = strook.naturalWidth/N, sh = strook.naturalHeight; for(let n=N-1;n>=0;n--){ const a = Q[Math.max(0, n-1)], b = Q[Math.min(N, n+2)], p = Q[n], q = Q[n+1], hk = Math.atan2(a[1]-b[1], a[0]-b[0]) + Math.PI, len = Math.hypot(p[0]-q[0], p[1]-q[1]), w = Math.max(dik(n + .5), L*.003)*1.12; c.save(); c.translate((p[0]+q[0])/2, (p[1]+q[1])/2); c.rotate(hk); if(k > 0) c.scale(1, 1); else c.scale(1, -1); c.drawImage(strook, n*pl, 0, Math.min(pl*1.5, strook.naturalWidth - n*pl), sh, -len/2 - .4, -w, len*1.5 + .8, w*2); c.restore(); }
    // tong
    const z = (t % 1.7)/.45; if(z < 1){ const a = Q[0], b = Q[4], hk = Math.atan2(a[1]-b[1], a[0]-b[0]), l = L*.035*Math.sin(Math.PI*z); c.save(); c.translate(a[0], a[1]); c.rotate(hk + Math.sin(z*22)*.25); c.strokeStyle = '#3a1218'; c.lineWidth = L*.0026; c.beginPath(); c.moveTo(-2, 0); c.lineTo(l*.6, 0); c.lineTo(l, -l*.16); c.moveTo(l*.6, 0); c.lineTo(l, l*.16); c.stroke(); c.restore(); }
  }
  function stijl(h, dt){
    if(h.reis) (h.reis.slang ? kronkelStap : reisStap)(h, h.reis, dt); else { h.nu = {...h.doel}; h.op = Math.min(1, (h.op ?? 1) + dt/.5); h.zie = h.op; h.spoor = null; }
    const n = h.nu, el = h.el; el.style.left = pctX(n.x); el.style.top = pctY(n.y); el.style.width = pctW(n.w); el.style.transform = `translate(-50%,-50%) rotate(${n.rot||0}deg) ${n.flip ? 'scaleX(-1)' : ''}`; el.style.opacity = h.zie === undefined ? '' : h.zie; if(h.soort==='slang') tekenKronkel(h);
    const mee = !!h.reis; if(h.mee !== mee || h.meeEl !== el){ h.mee = mee; h.meeEl = el; document.querySelectorAll('#scene .mee').forEach(x => { x.style.transition = mee ? 'none' : 'opacity .5s'; x.style.opacity = mee ? 0 : (x.dataset.o || ''); }); }
  }
  function teken(h, dt){
    const n = h.nu; if(!h.el || !n) return; let o = LEEF.laad(n.src);
    if(h.src !== n.src){ if(o && o.klaar || !o){ h.oudSrc = h.src; h.oudW = h.vorigW; h.src = n.src; h.mix = h.oudSrc ? 0 : 1; } else if(h.src) o = LEEF.laad(h.src); }
    const breed = h.el.offsetWidth*(typeof zoomAan!=='undefined' && zoomAan ? 2.2 : 1)*Math.min(devicePixelRatio||1, 2); h.mix = Math.min(1, h.mix + dt*(h.reis ? 13 : 7));
    let ok = false; h.el.style.height = o && o.klaar ? h.el.offsetWidth*o.h + 'px' : '';   // de hoogte hoort bij de foto die nu getekend wordt, niet bij de foto eronder
    if(o && o.klaar && breed > 4){ zetMaat(h.cv, o, breed); const c = h.cv.getContext('2d');
      if(h.reis && !h.reis.slang && Math.abs(n.rot||0) < 5 && !/kijk|weg|komt/.test((h.reis.delen[h.reis.nr]||{}).w)){ const R = LEEF.RUIM, k = h.cv.width/(R.x1-R.x0), x = (.45-R.x0)*k, y = (o.h*.93-R.y0)*k; c.save(); c.translate(x, y); c.scale(1, .13); const g = c.createRadialGradient(0,0,0,0,0,k*.42); g.addColorStop(0,'rgba(12,6,1,.6)'); g.addColorStop(1,'rgba(12,6,1,0)'); c.fillStyle = g; c.fillRect(-k,-k,2*k,2*k); c.restore(); }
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
    const h = hoofd, rustig = !los.length && h && !h.reis && !(h.op < 1) && !h.lijf.doet && h.lijf.volg <= 0; if(rustig && ++beurt % 2) return; vorig = nu;
    const d = rustig ? Math.min(.05, dt) : dt;
    if(zicht && !venster){ if(h.reis || h.op < 1) stijl(h, d); h.lijf.stap(d, h.reis ? h.db || 0 : 0); teken(h, d); if(typeof gedragStap==='function') gedragStap(d, h); }
    los.forEach(x => tekenLos(x, d));
  }
  function start(){ if(bezig || !LEEF.kan()) return; bezig = true; vorig = performance.now(); requestAnimationFrame(lus); }
  document.addEventListener('visibilitychange', () => { vorig = performance.now(); if(!document.hidden) start(); });
  // tik = een vaste tijdstap, alleen voor de tests
  return {zet, thuis, hecht, start, tik(dt){ const h = hoofd; if(h.reis || h.op < 1) stijl(h, dt); h.lijf.stap(dt, h.reis ? h.db || 0 : 0); teken(h, dt); }, hoofd:() => hoofd, lijf:() => hoofd && hoofd.lijf};
})();
