// Binnenkant van de bak: van dichtbij, voor alle dieren in dezelfde maten.
// Eén veld van 936 x 830. De bodem loopt van VLOER_A (achter) tot VLOER_V (voor).

const VELD = {W:936, H:830}, VLOER_A = 525, VLOER_V = 818, VOOR = 900;

// Plek van elk ding: m = midden, b = onderkant, w = breedte. Hangende dingen krijgen y = bovenkant.
// n = foto uit dezelfde bak (heeft al het goede licht).
const BAK = {
  luipaard:{ lamp:430, spul:{
    spot:{hang:1, img:'n_lamp', a:.909, m:430, y:0, w:214}, uvb:{hang:1, img:'f_uvbv', a:.125, m:706, y:98, w:270, rot:-6.4},
    meter:{wand:1, img:'n_meter', a:.683, m:584, y:212, w:112}, lamp:{m:812, b:548, w:62},
    lei:{img:'n_lei', a:.357, m:376, b:822, w:560, plat:1}, kurk:{img:'n_kurk', a:.527, m:262, b:566, w:300}, grot:{m:528, b:606, w:226},
    kokos:{img:'n_kokos', a:.931, m:746, b:672, w:246}, vochtig:{m:676, b:578, w:176}, lego:{m:330, b:604, w:170},
    water:{img:'n_water', a:.464, m:206, b:642, w:176}, waterdiep:{m:204, b:648, w:150}, voerbak:{m:676, b:752, w:112}, kalkbak:{img:'n_kalk', a:.475, m:418, b:622, w:112},
    vetplant:{img:'n_vet', a:.733, m:784, b:812, w:176}, cactus:{m:836, b:600, w:84}, warmtesteen:{m:560, b:690, w:170}, grind:{m:330, b:650, w:190}, dennenschors:{m:640, b:660, w:180}
  }},
  wimper:{ lamp:null, spul:{
    uvb:{hang:1, img:'f_uvbv', a:.125, m:600, y:110, w:330, rot:-6.4}, meter:{wand:1, img:'n_meter', a:.683, m:392, y:214, w:104}, lamp:{wand:1, m:352, y:330, w:62},
    voerrichel:{wand:1, m:704, y:236, w:196}, liaan:{wand:1, m:806, y:104, w:196}, bamboe:{wand:1, m:668, y:300, w:390}, kurktak:{m:470, b:612, w:440},
    pothos:{m:226, b:626, w:236}, nepplant:{m:800, b:616, w:226}, cactus:{m:850, b:640, w:92}, legbak:{m:330, b:690, w:188}, kokos:{img:'n_kokos', a:.931, m:250, b:772, w:226},
    kurkbuis:{m:628, b:716, w:290}, lego:{m:560, b:650, w:178}, dennenschors:{m:420, b:730, w:176}, warmtesteen:{m:460, b:760, w:190}, grind:{m:560, b:790, w:190},
    waterbak:{m:758, b:800, w:186}, waterdiep:{m:770, b:800, w:156}, bladeren:{m:410, b:720, w:226}
  }},
  baard:{ lamp:560, spiegel:1, spul:{
    spot:{hang:1, img:'n_lamp', a:.909, m:560, y:0, w:206}, uvb:{hang:1, img:'f_uvbv', a:.125, m:290, y:90, w:320, rot:6.4}, meter:{wand:1, img:'n_meter', a:.683, m:398, y:214, w:108},
    steen:{img:'n_lei', a:.357, m:556, b:772, w:430, plat:1}, grot:{m:238, b:620, w:268}, tak:{m:452, b:590, w:330}, water:{m:760, b:640, w:166}, voerbak:{m:256, b:776, w:150},
    nepplant:{m:800, b:566, w:150}, lego:{m:700, b:592, w:160}, warmtesteen:{m:420, b:690, w:180}, cactus:{m:838, b:716, w:92}
  }},
  slang:{ lamp:612, spul:{
    mat:{onder:1, m:690, b:640, w:330}, thermo:{wand:1, img:'f_thermo', a:2.6, m:842, y:250, w:46}, meter:{wand:1, img:'n_meter', a:.683, m:402, y:206, w:108}, uvb:{hang:1, img:'f_uvbv', a:.125, m:706, y:98, w:270, rot:-6.4},
    lamp:{hang:1, img:'f_peer', a:1.48, m:612, y:104, w:76}, warmhol:{m:700, b:640, w:232}, kurk:{m:248, b:604, w:262}, vochtig:{m:478, b:580, w:176}, water:{m:238, b:770, w:220},
    tak:{m:520, b:566, w:430}, nepplant:{wand:1, m:818, y:210, w:130}, slot:{vast:1, m:302, y:236, w:46}, lego:{m:590, b:600, w:160}, warmtesteen:{m:470, b:700, w:180}
  }},
  tak:{ lamp:600, spul:{
    braam:{m:262, b:716, w:196}, eik:{wand:1, m:690, y:250, w:330}, klimop:{wand:1, m:250, y:210, w:320}, droogtak:{m:480, b:596, w:490}, meter:{wand:1, img:'n_meter', a:.683, m:392, y:186, w:100},
    potopen:{m:640, b:730, w:226}, sla:{m:420, b:800, w:186}, lamp:{hang:1, img:'n_lamp', a:.909, m:600, y:0, w:190}, lego:{m:770, b:690, w:160}
  }}
};
// Nieuwe maten in de lijsten zetten. De oude breedte is nodig om verplaatste spullen mee te nemen.
const OUDE_MAAT = {}, OUD_VLAK = {wimper:[420,920], luipaard:[112,752], baard:[205,730], slang:[185,684], tak:[250,625]};
for(const s of ALLE){ OUDE_MAAT[s] = {};
  for(const id in SOORTEN[s].ITEMS){ const it = SOORTEN[s].ITEMS[id], q = BAK[s].spul[id]; OUDE_MAAT[s][id] = it.w; if(!q) continue;
    const a = q.a || it.a, y = q.y ?? q.b - q.w*a;
    Object.assign(it, {w:q.w, a, x:q.m-q.w/2, y, foto:q.img ? `art/${q.img}.webp` : it.img, eigen:!!(q.img && q.img[0]==='n'), hang:q.hang, wand:q.wand, vast:q.vast, onder:q.onder, plat:q.plat, rot:q.rot||0}); } }

// Verder weg = kleiner.
const diepte = b => .66 + .34*(clamp(b, VLOER_A, VLOER_V)-VLOER_A)/(VLOER_V-VLOER_A);
const opVloer = i => !(i.hang || i.wand || i.vast || i.onder);
// Verplaatste spullen staan in S.plek als midden en onderkant (of bovenkant bij hangende dingen).
function oudePlekken(){
  if(!S.pos || S.plek) return;
  S.plek = {}; const [a,b] = OUD_VLAK[D.id];
  for(const id in S.pos){ const i = D.ITEMS[id]; if(!i || i.vast || i.onder) continue;
    const f = clamp((S.pos[id].x + (OUDE_MAAT[D.id][id]||60)/2 - a)/(b-a), 0, 1), m = Math.round(150 + f*650), [xa,xb] = grenzen(id);
    S.plek[id] = opVloer(i) ? {m:clamp(m, xa, xb), b:Math.round(i.y+i.w*i.a)} : {m:clamp(m, xa, xb), y:i.y}; }
}
function pos(id){
  const i = D.ITEMS[id], p = S.plek && S.plek[id]; if(!p) return i;
  if(!opVloer(i)) return {...i, x:p.m-i.w/2, y: i.hang ? i.y : p.y};
  const w = i.w*diepte(p.b)/diepte(i.y+i.w*i.a); return {...i, w, x:p.m-w/2, y:p.b-w*i.a};
}
const ip = id => { const p = pos(id); return {x:p.x, y:p.y, w:p.w, h:p.w*p.a, mx:p.x+p.w/2, my:p.y+p.w*p.a/2, b:p.y+p.w*p.a}; };
// Waar mag iets staan? [mmin, mmax, ymin, ymax] voor midden en onderkant (of bovenkant).
function grenzen(id){
  const i = D.ITEMS[id], r = i.w*.42;
  if(i.vast || i.onder) return [i.x+i.w/2, i.x+i.w/2, i.y, i.y];
  if(i.hang) return [Math.max(150, 90+r), Math.min(790, 846-r), i.y, i.y];
  if(i.wand){ const L = BAK[D.id].spiegel ? [110+r, 620-r*.6] : D.id==='tak' ? [120+r, 830-r] : [310+r*.7, 836-r]; return [Math.min(...L), Math.max(...L), 112, Math.max(140, 520-i.w*i.a)]; }
  return [110+r*.6, 826-r*.6, VLOER_A+12, VLOER_V];
}

// ---------- waar is het dier ----------
const GROOTTE = {
  wimper:() => Math.max(196, 392*Math.cbrt(S.gewicht/45)*(isBaby()?1.05:1)),
  luipaard:n => Math.max(206, 408*Math.cbrt(S.gewicht/60)*(isBaby()?1.1:1))*(/_voor/.test(n)?.86:1),   // van voren staat de kop dichterbij: iets kleiner, dan blijft hij even groot
  baard:n => Math.max(n==='xb_voor'?130:206, (n==='xb_voor' ? 236 : 420)*Math.cbrt(S.gewicht/400)),
  slang:n => Math.max(n==='xs_kop'?170:210, (n==='xs_jong' ? 430 : n==='xs_kop' ? 300 : 280)*Math.cbrt(S.gewicht/350)),
  tak:() => Math.max(96, S.gewicht*29)
};
const beeldNaam = pose => D.gen ? spriteNaam(pose) : gekkoSprite(pose).slice(4,-5);
const dierBreedte = pose => GROOTTE[D.id](beeldNaam(pose));
const dierAsp = pose => D.gen ? aspX(pose) : (SPRITE_ASP[beeldNaam(pose)] || .4);
const gekkoBreedte = () => dierBreedte('loop');

function plek(){
  // rechts = kijkt naar rechts. De gekko-foto's kijken naar links, de andere naar rechts.
  const op = (pose, x, b, rechts=true, na) => { const s = diepte(b)/diepte(740), w = dierBreedte(pose)*s; return {pose, x, y:b - w*dierAsp(pose)/2, s, flip:D.gen ? !rechts : rechts, rot:0, na}; };
  const aan = (id, fx, fy, pose, rechts, rot) => { const i = ip(id); return {pose, x:i.x+i.w*fx, y:i.y+i.h*fy, s:.9, flip:D.gen ? !rechts : rechts, rot, na:opVloer(D.ITEMS[id]) ? i.b+1 : VLOER_A}; };
  const hol = id => { const i = ip(id); return {verstopt:true, hol:id, x:i.mx, y:i.my}; };
  const steen = id => { const i = ip(id); return {x:i.mx, b:i.y + i.h*.62, na:i.b+1}; };   // boven op een platte steen
  const slot = n => (S.dag*3 + Math.floor(Date.now()/30000)) % n;
  const wak = wakker(), eetKort = t => t && Date.now()-t < 40000;
  if(D.id==='luipaard'){
    if(!wak){ const id = ['grot','kurk','lego','kokos','vochtig'].find(heeft); return id ? hol(id) : op('rust', 470, 730); }
    const v = heeft('lei') ? steen('lei') : {x:430, b:745};
    if(S.t.insect){ const p = prooiPlek(), w = dierBreedte('lik');
      if(jaagt()) return op('loop', p.x + w*.72, Math.max(p.y+16, 745), false, VOOR);
      if(S.t.eetMoment && eetKort(S.t.insect.tijd)) return op('lik', p.x + w*.5, Math.max(p.y+16, 745), false, VOOR); }
    const sl = slot(5);
    if(sl===0) return op('rust', v.x+20, v.b, true, v.na);
    if(sl===1) return op('loop', v.x+24, v.b+8, true, v.na);
    if(sl===2) return op('voor', 520, 812, true, VOOR);
    if(sl===3) return op('loop', 560, 800, false, VOOR);
    return op('lik', v.x+40, v.b+4, false, v.na);
  }
  if(D.id==='wimper'){
    if(!wak){ const id = ['kurkbuis','kokos','lego'].find(heeft); if(id) return hol(id);
      return op('rust', heeft('pothos') ? ip('pothos').mx+60 : heeft('bladeren') ? ip('bladeren').mx : 480, 760); }
    const tak = pose => aan('kurktak', .53, .30, pose, true, -36), w = dierBreedte('lik'), vr = heeft('voerrichel') && ip('voerrichel');
    if(jaagt()){ const p = prooiPlek(); return p.y < 480 && heeft('kurktak') ? tak('loop') : op('loop', Math.min(p.x + w*.7, 640), 790, false, VOOR); }
    const eten = ((S.bakje && !S.bakje.schimmel) || S.t.insect) && S.t.eetMoment && (!S.t.eetTijd || eetKort(S.t.eetTijd));
    if(eten) return vr ? {pose:'lik', x:vr.x + vr.w*.30 - w*.40, y:vr.y - w*.02, s:.9, flip:true, rot:0, na:VLOER_A} : op('lik', 560, 780, true);
    const sl = slot(4);
    if(sl===2) return op('voor', 480, 806, true, VOOR);
    if(sl===3) return heeft('kurktak') ? tak('lik') : op('lik', 520, 780, true);
    if(heeft('kurktak') && (sl===0 || !heeft('bamboe'))) return tak('loop');
    if(heeft('bamboe')) return aan('bamboe', .5, .40, 'loop', true, -39);
    if(heeft('liaan')) return aan('liaan', .35, .6, 'loop', true, -70);
    return op('loop', 480, 780, true);
  }
  if(D.id==='baard'){
    if(!wak || S.winter){ const id = ['grot','lego'].find(heeft); return id ? hol(id) : op('rust', 470, 740); }
    if(jaagtX()){ const p = prooiPlek(); return op('eet', p.x + dierBreedte('eet')*.6, 800, false, VOOR); }
    if(eetKort(S.t.eetTijd) && S.t.groente && heeft('voerbak')){ const v = ip('voerbak'); return op('eet', v.mx + v.w*.35 + dierBreedte('eet')*.45, 800, false, VOOR); }
    if(S.stress > 60) return op('zwart', 480, 790, false, VOOR);
    const sl = slot(5);
    if(sl<=1 && heeft('spot') && heeft('steen')){ const v = steen('steen'); return op('rust', v.x, v.b, true, v.na); }
    if(sl===2 && heeft('tak')) return aan('tak', .5, .30, 'loop', true, -20);
    if(sl===3) return op('voor', 420, 806, true, VOOR);
    return op('loop', 480, 812, false, VOOR);
  }
  if(D.id==='slang'){
    if(S.weg) return {verstopt:true, x:-500, y:-500};
    if(!wak){ if(S.vervelBezig && heeft('vochtig')) return hol('vochtig'); const id = ['warmhol','kurk','lego'].find(heeft); return id ? hol(id) : op('rol', 470, 760); }
    if(S.t.muis && eetKort(S.t.eetTijd)) return op('eet', 470, 790, true, VOOR);
    if(S.blauw && heeft('water')){ const wb = ip('water'); return {pose:'rol', x:wb.mx, y:wb.y+wb.h*.1, s:.62, flip:false, rot:0, na:wb.b+1}; }
    const sl = slot(4);
    if(sl===0 && heeft('tak')) return aan('tak', .5, .32, 'kruip', true, -16);
    if(sl===1) return op('kop', 440, 806, true, VOOR);
    if(sl===2) return op('kruip', 500, 808, false, VOOR);
    return op('rol', 530, 790, true, VOOR);
  }
  // wandelende tak: altijd op een takje
  const planten = ['droogtak','braam','eik','klimop'].filter(heeft), rust = {s:1, na:9999};
  if(!planten.length) return {pose:'stok', x:304, y:360, flip:false, rot:-86, ...rust};
  const id = planten[wak ? slot(planten.length) : 0], pl = ip(id);
  if(!wak) return {pose:'stok', x:pl.mx-20, y:pl.y+pl.h*.42, flip:false, rot:-40, ...rust};
  const sl = slot(3);
  return sl===0 ? {pose:'loop', x:pl.mx-16, y:pl.y+pl.h*.34, flip:true, rot:-30, ...rust}
       : sl===1 ? {pose:'loop', x:pl.mx+20, y:pl.y+pl.h*.36, flip:false, rot:-24, ...rust}
       : {pose:'stok', x:pl.mx, y:pl.y+pl.h*.40, flip:false, rot:-52, ...rust};
}
const plekX = plek;

// ---------- prooi en restjes ----------
const jaagt = () => !!(S.t.insect && S.fase==='avond' && S.t.insect.tijd && Date.now() - S.t.insect.tijd < 3500);
const insectImg = soort => D.gen ? `art/xi_${soort==='dubia'?'dubia':'krekels'}.webp` : isLP() ? `art/lp_s_${soort}.webp` : `art/s_${soort==='krekels'?'krekels':'meelwormen'}.webp`;
function prooiPlek(){
  const ins = S.t.insect; if(!ins) return null;
  if(D.gen) return {x:280, y:792, w:74};
  const bak = isLP() ? 'voerbak' : 'voerrichel';
  if((ins.soort==='meelwormen' || ins.soort==='wasmot') && heeft(bak)){ const i = ip(bak); return isLP() ? {x:i.mx, y:i.y+i.h*.42, w:62} : {x:i.x+i.w*.62, y:i.y+i.h*.24, w:52}; }
  return {x:240, y:786, w:78};
}
const los = (src, x, y, w, extra='', stijl='') => `<img class="prooi" src="${src}" style="left:${pctX(x)};top:${pctY(y)};width:${pctW(w)};transform:translate(-50%,-50%) ${extra};${stijl}" alt="">`;
function restjes(nacht){
  const l = [], f = `filter:${lichtOp(700, nacht)};`;
  const jacht = D.gen ? (D.id==='baard' && jaagtX()) : jaagt();
  if(jacht){ const p = prooiPlek(); l.push([VOOR+1, los(insectImg(S.t.insect.soort), p.x, p.y, p.w, '', f)]); }
  else if(!D.gen && S.t.insect && S.t.insect.over && S.fase==='avond') l.push([700, los(insectImg('krekels'), 800, 716, 46, '', f)]);
  if(D.id==='wimper' && S.bakje){ const i = heeft('voerrichel') ? ip('voerrichel') : null, x = i ? i.x+i.w*.62 : 560, y = i ? i.y+i.h*.24 : 790, w = i ? i.w*.34 : 62;
    l.push([i ? VLOER_A-1 : 790, `<div class="papje" style="left:${pctX(x)};top:${pctY(y)};width:${pctW(w)};height:${pctH(w*.36)};--k:${S.bakje.schimmel?'#8a9a6a':S.bakje.soort==='insect'?'#b88a4a':'#e59a3a'};${nacht?'filter:brightness(.6)':''}"></div>`]); }
  if(D.id==='slang' && (S.muisOver || (S.t.muis && S.fase==='avond' && !(S.t.eetTijd && Date.now()-S.t.eetTijd > 4000)))) l.push([VOOR+1, los('art/xi_muis.webp', 700, 780, clamp((S.muisOver||S.t.muis).g*3.6, 60, 140), '', f)]);
  if(D.id==='slang' && S.huid) l.push([700, los('art/xs_huid.webp', 330, 700, 190, '', f+'opacity:.92;')]);
  // poep: de opgeslagen plek geeft een vaste, willekeurige plek op de bodem
  S.poep.forEach((p, n) => { const r = Math.abs(Math.sin(p[0]*12.9 + p[1]*7.3)), q = Math.abs(Math.sin(p[0]*3.1 + n)), tak = D.id==='tak', x = clamp(isLP() ? 800+q*30 : 150+r*640, CX0+30, CX0+CW-36-n%3*9),  // altijd in beeld, ook op een smalle telefoon
      y = isLP() ? 690+r*40 : 640+q*160, s = diepte(y);
    l.push([y, `<div class="poep${tak?' keutel':''}" style="left:${pctX(x)};top:${pctY(y)};width:${pctW((tak?8:32)*s)};height:${pctH((tak?6:15)*s)};${nacht?'filter:brightness(.55)':''}"></div>`]); });
  const n = Math.min(S.eitjes||0, 40), leg = !D.gen && heeft(isLP()?'vochtig':'legbak') ? ip(isLP()?'vochtig':'legbak') : null;
  for(let i=0;i<n;i++) if(D.id==='tak') l.push([VLOER_A+1, `<div class="takei" style="left:${pctX(170+((i*137)%600))};top:${pctY(600+((i*83)%200))};width:${pctW(9)};height:${pctH(11)}"></div>`]);
    else l.push([9998, `<div class="ei" style="left:${pctX((leg?leg.mx-20:560)+i*30)};top:${pctY((leg?leg.b-34:770))};width:${pctW(30)};height:${pctH(34)};${nacht?'filter:brightness(.6)':''}"></div>`]);
  if(D.id==='tak') for(let i=0;i<Math.min(S.babys||0,12);i++) l.push([9999, los('art/xt_baby.webp', 180+((i*173)%600), 230+((i*131)%440), 78, `rotate(${(i*47)%360}deg)`, f)]);
  return l;
}

// ---------- tekenen ----------
const wakkerLicht = () => S.fase==='dag';
const lampId = () => ['spot','lamp'].find(k => heeft(k) && D.ITEMS[k] && D.ITEMS[k].hang);
const lampX = () => { const id = lampId(); return id ? ip(id).mx : 470; };
const TOON = {wimper:'saturate(.94) sepia(.12)', luipaard:'saturate(.96) sepia(.14)', baard:'saturate(.94) sepia(.16)', slang:'saturate(.94) sepia(.16)', tak:'saturate(.92) sepia(.05)'};
// Licht op iets dat op hoogte b staat: achterin donkerder, 's avonds blauw en donker.
function lichtOp(b, nacht, eigen, dier){
  const d = clamp((b-VLOER_A)/220, 0, 1), h = eigen ? .92+.08*d : .74+.20*d;
  return nacht ? `brightness(${(h*(zoomAan ? .98 : dier ? 1.06 : .84)).toFixed(2)}) saturate(.62) hue-rotate(-6deg)` : `brightness(${h.toFixed(2)}) ${eigen?'':TOON[D.id]}`;
}
// Schaduw met de vorm van het ding zelf: van de lamp af, plat op de bodem.
function slagschaduw(src, x, b, w, h, nacht, extra=''){
  const kant = clamp((x - lampX())/420, -1, 1);
  return `<div class="contact" style="left:${pctX(x)};top:${pctY(b - w*.02)};width:${pctW(w*1.02)};height:${pctH(w*.15)};opacity:${nacht?.6:.8}"></div>`
    + `<img class="slag" src="${src}" style="left:${pctX(x-w/2)};top:${pctY(b-h)};width:${pctW(w)};opacity:${nacht?.22:.42};transform:skewX(${(-kant*48).toFixed(0)}deg) scaleY(.36) ${extra}" alt="">`;
}
function itemHtml(id, nacht){
  const i = pos(id), h = i.w*i.a, b = i.y+h, k = verplaats && !i.vast ? ' sleep' : '', data = `data-id="${id}"`;
  const src = lampAanUit(id, i, nacht), stand = `left:${pctX(i.x)};top:${pctY(i.y)};width:${pctW(i.w)};`;
  if(i.hang) return `<img class="ding hang${k}" ${data} src="${src}" style="${stand}transform:rotate(${i.rot}deg);filter:${nacht?'brightness(.42)':'none'} drop-shadow(0 5px 6px rgba(0,0,0,.45))" alt="">`;
  if(i.wand || i.vast){
    const d = id==='meter' && i.eigen ? lcdHtml() : '';
    return `<div class="muur${k}" ${data} style="${stand}filter:${nacht?'brightness(.74) saturate(.7)':'brightness(.9)'} drop-shadow(-5px 9px 6px rgba(0,0,0,.5))"><img src="${src}" alt="">${d}</div>`;
  }
  return slagschaduw(src, i.x+i.w/2, b, i.w, h, nacht) + `<img class="ding${k}" ${data} src="${src}" style="${stand}filter:${lichtOp(b, nacht, i.eigen)}" alt="">`;
}
function lampAanUit(id, i, nacht){
  if(id==='voerbak' && D.id==='baard' && S.t.groente) return 'art/xi_groente.webp';
  const aan = i.hang && !nacht && !(id==='spot' && S.lampKapot);
  return aan && !i.foto.includes('peer') ? i.foto.replace('.webp','_aan.webp') : i.foto;
}
// Cijfers op het schermpje, met zeven streepjes per cijfer.
const SEG = ['abcdef','bc','abged','abgcd','fgbc','afgcd','afgedc','abc','abcdefg','abcdfg'];
function cijfers(n, x, y, s){
  const L = {a:[1,0,7,0], b:[8,1,8,6], c:[8,8,8,13], d:[1,14,7,14], e:[0,8,0,13], f:[0,1,0,6], g:[1,7,7,7]};
  return String(n).split('').map((c,k) => [...(SEG[c]||'g')].map(q => { const l = L[q], o = x+k*12*s; return `<line x1="${o+l[0]*s}" y1="${y+l[1]*s}" x2="${o+l[2]*s}" y2="${y+l[3]*s}"/>`; }).join('')).join('');
}
function lcdHtml(){
  const t = Math.round(warmNu().t), v = Math.round(S.luchtvocht);
  return `<svg class="lcd" viewBox="0 0 227 155"><g transform="skewY(-3)" stroke="#23261c" stroke-width="4" stroke-linecap="round">${cijfers(t, 34, 56, 2.5)}${cijfers(v, 128, 56, 2.5)}</g><g transform="skewY(-3)" fill="#23261c" font-family="Nunito,sans-serif" font-weight="900" font-size="19"><text x="92" y="70">°</text><text x="184" y="92">%</text></g></svg>`;
}
// dierNu = hoe en waar het dier nu staat, voor levend.js
let dierNu = null;
const LOOPPOSE = {wimper:'loop', luipaard:'loop', baard:'loop', slang:'kruip', tak:'loop'};
// foto van voren, voor het omdraaien; een baby of een ziek dier heeft die niet
function voorBeeld(){ if(D.id==='slang' || D.id==='tak') return {}; const v = beeldNaam('voor'); return v === beeldNaam(LOOPPOSE[D.id]) || !/_voor/.test(v) ? {} : {voorSrc:`art/${v}.webp`, voorW:dierBreedte('voor'), voorAsp:dierAsp('voor')}; }
function dierBeeld(p, nacht){
  dierNu = null; if(p.verstopt) return zzzHtml(p);
  const w = dierBreedte(p.pose)*(p.s||1), h = w*dierAsp(p.pose), src = `art/${beeldNaam(p.pose)}.webp`, b = p.y+h/2;
  const draai = `${p.flip?'scaleX(-1) ':''}rotate(${p.flip?-p.rot:p.rot}deg)`;
  const vrij = p.rot || D.id==='tak';
  const zelf = src==='art/lp_g_normaal_loop.webp';   // foto uit dezelfde bak
  const sch = vrij ? '' : `<div class="gekschaduw" style="left:${pctX(p.x)};top:${pctY(p.y)};width:0;height:0"></div>` + slagschaduw(src, p.x, b, w, h, nacht, p.flip?'scaleX(-1)':'').replaceAll('class="', 'class="mee ').replace(/opacity:\.8(?=")/, 'opacity:.6');
  dierNu = {...p, w, y:p.y, b, src, kopLinks:!D.gen || src.includes('xt_loop') || src.includes('xt_stok'), loopSrc:`art/${beeldNaam(LOOPPOSE[D.id])}.webp`, loopW:dierBreedte(LOOPPOSE[D.id]), loopAsp:dierAsp(LOOPPOSE[D.id]), ...voorBeeld(), donker:nacht, slaapt:!wakker(), haast:jaagt() || (D.gen && jaagtX())};
  return sch.replace(/class="mee ([^"]*)" style="([^"]*?)opacity:([\d.]+)/g, 'data-o="$3" class="mee $1" style="$2opacity:$3') + `<div class="gek${S.ziek.rachitis?' trilt':''}" style="left:${pctX(p.x)};top:${pctY(p.y)};width:${pctW(w)};transform:translate(-50%,-50%) ${draai};filter:${gekkoFilter()} ${lichtOp(vrij?680:760, nacht, zelf, true)}${vrij?' drop-shadow(-4px 8px 5px rgba(0,0,0,.45))':''}"><img src="${src}" alt=""></div>`;
}
function sceneHtml(nacht){
  oudePlekken();
  if(!D.BODEMS[S.bodem]) S.bodem = Object.keys(D.BODEMS)[0];
  const vol = (src, x, y, w, stijl='') => `<img src="${src}" style="left:${pctX(x)};top:${pctY(y)};width:${pctW(w)};${stijl}" alt="">`;
  let h = vol(`art/p_${D.id}${nacht?'_n':''}.webp`, 0, 0, VELD.W, nacht?'filter:brightness(1.4)':'');
  h += vol(`art/w_${S.bodem}.webp`, 0, 478, VELD.W, nacht?'filter:brightness(.56) saturate(.55) hue-rotate(-8deg)':'');
  if(D.id==='slang' && heeft('mat')){ const m = ip('mat'); h += `<div class="gloed" style="left:${pctX(m.x)};top:${pctY(560)};width:${pctW(m.w)};height:${pctH(130)}"></div>`; }
  const l = [], boven = [];
  if(D.id==='luipaard') l.push([552, vol('art/d_luipaard.webp', 280, 420, 420, nacht?'filter:brightness(.6) saturate(.55) hue-rotate(-8deg)':'')]);
  for(const id of D.ITEM_VOLGORDE){ if(!heeft(id)) continue; const i = pos(id); if(i.onder) continue;
    if(i.hang) boven.push(itemHtml(id, nacht)); else l.push([opVloer(i) ? i.y+i.w*i.a : VLOER_A-10, itemHtml(id, nacht)]); }
  if(S.naam && !(D.id==='slang' && S.weg)){ const p = plek(); l.push([p.verstopt ? 9999 : p.na || p.y + dierBreedte(p.pose)*(p.s||1)*dierAsp(p.pose)/2, dierBeeld(p, nacht)]); }
  l.push(...restjes(nacht));
  l.map((x,n)=>[x[0],n,x[1]]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).forEach(x => h += x[2]);
  h += boven.join('') + `<div class="mist" id="mist"></div>`;
  // licht van de lamp, stof in de lucht en de avond
  const lid = lampId();
  if(!nacht && lid && !(lid==='spot' && S.lampKapot)){ const i = ip(lid), y = i.y+i.h*.86;
    h += `<div class="straal" style="left:${pctX(i.mx-330)};top:${pctY(y)};width:${pctW(660)};height:${pctH(VELD.H-y)}"></div><div class="lampgloed" style="left:${pctX(i.mx-i.w)};top:${pctY(y-i.w*.75)};width:${pctW(i.w*2)};height:${pctH(i.w*1.5)}"></div>`; }
  if(nacht) h += `<div class="maan"></div>`;
  if(nacht && heeft('lamp') && D.ITEMS.lamp && !D.ITEMS.lamp.hang){ const i = ip('lamp'); h += `<div class="nachtlampje" style="left:${pctX(i.mx-190)};top:${pctY(i.my-170)};width:${pctW(380)};height:${pctH(340)}"></div>`; }
  return h + '<div class="rand"></div>';
}
function bepaalUitsnede(){
  const box = document.querySelector('.scenebox'); if(!box) return;
  const r = box.getBoundingClientRect(); if(!r.height || !r.width) return;
  const v = r.width/r.height;
  CH = VELD.H; CW = Math.round(clamp(CH*v, 600, VELD.W));
  if(CH*v > VELD.W) CH = Math.round(clamp(VELD.W/v, 540, VELD.H));
  CX0 = Math.round((VELD.W-CW)/2); CY0 = VELD.H - CH - Math.round((VELD.H-CH)*.12);
}
