// Eigen gedrag: elk dier doet af en toe iets dat bij zijn soort hoort. Zie je het, tik dan: het komt in het gedragsboek.
// Ook hier: het dier kijkt naar je vinger, en het licht, stof en de druppels in de bak.
// doe = beweging in levend.js, foto = houding die er even bij hoort, duur in seconden.
const GEDRAG = {
  wimper:[
    {id:'lik', titel:'Snuit en ogen poetsen', doe:'hoog', foto:'lik', duur:2.2, zie:'Hij steekt zijn tong uit', uit:'Een wimpergekko kan niet knipperen. Zijn ogen maakt hij schoon met zijn tong. Zo likt hij ook druppels op.'},
    {id:'kwispel', titel:'Kronkelstaart', doe:'kwispel', duur:2.6, zie:'Zijn staart kronkelt', uit:'Ziet hij iets spannends, dan kronkelt zijn staart. Met die staart houdt hij zich ook vast aan takken.'},
    {id:'hoog', titel:'Lucht proeven', doe:'hoog', duur:3, zie:'Hij steekt zijn kop omhoog en zijn keel trilt', uit:'Zijn keel gaat snel op en neer. Zo pompt hij lucht langs zijn neus en ruikt hij wat er in de buurt is.'},
    {id:'rek', titel:'Uitrekken', doe:'rek', duur:2.4, zie:'Hij maakt zich lang', uit:'Na het slapen rekt hij zich uit, net als jij. Dan gaat hij pas op pad.'}
  ],
  luipaard:[
    {id:'kwispel', titel:'Staart kwispelen', doe:'kwispel', duur:2.6, zie:'Zijn staart trilt en zwaait', uit:'Vlak voor hij toeslaat, beweegt een luipaardgekko zijn staart heen en weer. Pas op, insect!'},
    {id:'lik', titel:'Proeven met de tong', doe:'hoog', foto:'lik', duur:2.2, zie:'Hij likt met zijn tong', uit:'Hij likt aan dingen om te proeven wat het is. Zo leert hij ook jouw hand kennen.'},
    {id:'knip', titel:'Knipoogje', doe:'knip', duur:2, zie:'Hij doet zijn ogen dicht', uit:'Een luipaardgekko heeft oogleden en kan knipperen. Dat kunnen de meeste andere gekko’s niet!'},
    {id:'rek', titel:'Uitrekken', doe:'rek', duur:2.4, zie:'Hij maakt zich lang', uit:'Na een dag slapen in zijn holletje rekt hij eerst zijn pootjes en zijn rug.'}
  ],
  baard:[
    {id:'zwaai', titel:'Armpje zwaaien', doe:'zwaai', duur:3, zie:'Hij zwaait met een voorpoot', uit:'Zwaaien betekent: ik zie jou, en ik wil geen ruzie. Vooral jonge baardagamen en vrouwtjes doen het.'},
    {id:'knik', titel:'Knikken', doe:'knik', duur:2.6, zie:'Hij knikt met zijn kop', uit:'Snel knikken betekent: dit is mijn plek! Vooral mannetjes doen dat.'},
    {id:'plat', titel:'Zonnebaden', doe:'rek', duur:3, zie:'Hij maakt zich plat en breed', uit:'Plat en breed vangt hij meer warmte van de lamp. Hij heeft die warmte nodig om zijn eten te verteren.'},
    {id:'hoog', titel:'Op de uitkijk', doe:'hoog', duur:3, zie:'Hij steekt zijn kop hoog op', uit:'In Australië zit hij graag op een paal of een steen. Zo ziet hij roofvogels op tijd aankomen.'}
  ],
  slang:[
    {id:'tong', titel:'Ruiken met de tong', doe:'tong', duur:3, zie:'Zijn tong flitst in en uit', uit:'Met zijn gevorkte tong vangt hij geurtjes. In zijn gehemelte zit een speciaal orgaan dat ze herkent.'},
    {id:'hoog', titel:'Periscoop', doe:'hoog', duur:3, zie:'Hij tilt zijn kop op', uit:'Hij tilt zijn kop op om rond te kijken en te ruiken. Een korenslang is een goede klimmer.'},
    {id:'kronkel', titel:'Schuiven', doe:'kronkel', duur:3.4, zie:'Zijn hele lijf schuift', uit:'Een slang duwt zich met zijn hele lijf af tegen takjes en steentjes. Op glad glas komt hij bijna niet vooruit.'}
  ],
  tak:[
    {id:'wieg', titel:'Meewiegen met de wind', doe:'wieg', duur:4, zie:'Ze wiegt heen en weer', uit:'Ze wiegt als een takje in de wind. Een vogel ziet dan niet dat ze een dier is.'},
    {id:'stijf', titel:'Doen alsof', doe:'stijf', foto:'stok', duur:3.6, zie:'Ze strekt haar voorpoten en houdt zich stijf', uit:'Voorpoten recht naar voren en niet bewegen: nu lijkt ze precies op een takje. Dat heet camouflage.'},
    {id:'voel', titel:'Voelen met de sprieten', doe:'hoog', duur:3, zie:'Haar sprieten bewegen', uit:'Met haar sprieten voelt en ruikt ze waar het lekkerste blad zit.'}
  ]
};
let gedragNu = null, gedragT = 7, gedragNa = 0;
const gedragGezien = () => { S.gedrag = S.gedrag || {}; return S.gedrag; };
function gedragStap(dt, h){
  sfeerStap(dt);
  if(!S || !S.naam || S.soort !== h.soort || verplaats || doeNu || filmNu) return;
  if(gedragNu){ gedragNu.t += dt; if(gedragNu.t > gedragNu.g.duur){ if(gedragNu.g.foto && h.doel) { h.nu = {...h.doel}; } gedragLaatst = gedragNu.g; gedragNu = null; gedragNa = 2.2; } else if(gedragNu.g.doe==='knip') h.lijf.knip = Math.max(h.lijf.knip, .5); else if(gedragNu.g.doe==='tong' && h.lijf.tong <= 0) h.lijf.tong = 1; else if(gedragNu.g.doe==='kronkel') h.lijf.gaat = 1; return; }
  if(gedragNa > 0) { gedragNa -= dt; if(h.lijf.gaat && !h.reis) h.lijf.gaat = 0; }
  if(h.lijf.slaapt || h.reis || Object.values(S.ziek).some(z => !z.beh) || jaagt()) return;
  gedragT -= dt; if(gedragT > 0) return; gedragT = rnd(9, 20);
  const kan = GEDRAG[D.id].filter(g => (!g.foto || !h.nu.rot || D.id==='tak') && h.nu.pose !== 'voor' && !(g.foto && h.nu.pose===g.foto)), nieuw = kan.filter(g => !gedragGezien()[g.id]), l = nieuw.length && kans(.7) ? nieuw : kan;
  if(l.length) gedragSpeel(l[Math.floor(Math.random()*l.length)], h);
}
function gedragSpeel(g, h=LEVEND.hoofd()){
  if(!h || !h.nu) return; gedragNu = {g, t:0}; h.lijf.doe(g.doe, g.duur); if(g.id==='tong') h.lijf.tong = 1;
  if(g.foto){ const naam = beeldNaam(g.foto), o = `art/${naam}.webp`; if(D.id!=='tak' || h.nu.pose!=='stok') h.nu = {...h.nu, src:o}; }
}
// Tik op het dier: heeft het net iets bijzonders gedaan, dan is dat een ontdekking.
let gedragLaatst = null;
function gedragTik(){
  const g = gedragNu ? gedragNu.g : gedragNa > 0 ? gedragLaatst : null; if(!g) return false;
  const G = gedragGezien(), eerst = !G[g.id]; G[g.id] = G[g.id] || S.dag; gedragNa = 0;
  if(!eerst){ toast(`${g.titel}! Goed gezien.`); return true; }
  S.sterren = (S.sterren||0)+1; klank('ster'); const L = GEDRAG[D.id], n = L.filter(x => G[x.id]).length, alles = n===L.length; if(alles) S.sterren += 3; save();
  dlg(`<h2>Ontdekt: ${g.titel}</h2><div class="gedragkijk"><img id="gKijk" src="art/${beeldNaam(g.foto||LOOPPOSE[D.id])}.webp" style="filter:${gekkoFilter()}" alt=""></div><p>${vrouw(g.uit)}</p>
    <p class="small">${alles ? `Je kent nu al het gedrag van een ${D.naam}. Je krijgt 4 ⭐` : `Je krijgt een ⭐ Er ${L.length-n===1?'is':'zijn'} nog ${L.length-n} ${L.length-n===1?'ding':'dingen'} te ontdekken bij ${esc(S.naam)}.`}</p>
    <div class="row"><button class="btn ghost" onclick="boek('gedrag')">Gedragsboek</button><button class="btn" onclick="sluit()">Leuk!</button></div>`);
  gedragToon($('#gKijk'), g); return true;
}
function gedragToon(img, g){ const l = LEVEND.hecht(img, D.id); if(!l) return; const s = () => { if(!img.isConnected) return; if(g.doe==='kronkel') l.gaat = 1; else if(g.doe==='knip') l.knip = 1; else if(g.doe==='tong') l.tong = 1; else l.doe(g.doe, g.duur); setTimeout(s, (g.doe==='tong' ? 1.1 : g.duur + 1)*1000); }; s(); }
function gedragBoek(){
  const G = gedragGezien(), L = GEDRAG[D.id];
  return `<p class="small">Kijk rustig naar ${esc(S.naam)}. Zie je iets bijzonders? Tik dan op ${hem()}. Je hebt ${L.filter(g => G[g.id]).length} van de ${L.length} ontdekt.</p><div class="cards gedragen">${L.map(g => G[g.id]
    ? `<div class="card"><div class="gedragkijk"><img data-gedrag="${g.id}" src="art/${beeldNaam(g.foto||LOOPPOSE[D.id])}.webp" style="filter:${gekkoFilter()}" alt=""></div><b>${g.titel}</b>${vrouw(g.uit)}</div>`
    : `<div class="card nog"><b>Nog niet gezien</b>Tip: ${vrouw(g.zie).replace(/^./, c => c.toLowerCase())}.</div>`).join('')}</div>`;
}
const gedragBoekLeeft = () => document.querySelectorAll('[data-gedrag]').forEach(i => gedragToon(i, GEDRAG[D.id].find(g => g.id===i.dataset.gedrag)));

// ---------- het dier merkt je vinger ----------
let vingerX = null;
$('#scenebox').addEventListener('pointermove', e => {
  const h = LEVEND.hoofd(); if(!h || !h.el || !h.el.isConnected || h.lijf.slaapt || h.reis || verplaats) return;
  const r = h.el.getBoundingClientRect(), n = h.nu, links = n.kopLinks !== !!n.flip, kx = r.left + r.width*(links ? .15 : .85), ky = r.top + r.height*.3, dx = (e.clientX-kx)/r.width, dy = (e.clientY-ky)/r.width;
  h.lijf.kijkNaar((links ? -dx : dx)*1.6, dy*1.8, 1.6);
  // een wild dier schrikt van een snelle vinger vlakbij
  const v = vingerX ? Math.hypot(e.clientX-vingerX[0], e.clientY-vingerX[1])/Math.max(1, e.timeStamp-vingerX[2]) : 0; vingerX = [e.clientX, e.clientY, e.timeStamp];
  if(v > 2.4 && Math.hypot(dx, dy) < .8 && (S.tam||0) < 45 && !doeNu && !(h.schrikT > Date.now())){ h.schrikT = Date.now() + 2500; h.lijf.schrik(); h.lijf.kijkNaar(-1, 0, 1); }
});
// Gewoon even aantikken: hoe tammer, hoe leuker de reactie.
function tikReactie(){
  const h = LEVEND.hoofd(); if(!h || h.lijf.slaapt) return; const t = S.tam||0;
  if(t < 20){ h.lijf.schrik(); toast(`${S.naam} schrikt een beetje. Kijken mag, tikken op het glas liever niet.`); }
  else if(t < 45){ h.lijf.kijkNaar(1, 0, 2); toast(`${S.naam} kijkt even naar je.`); }
  else { if(D.id==='wimper' || D.id==='luipaard') gedragSpeel(GEDRAG[D.id].find(g => g.id==='lik')); else h.lijf.doe('hoog', 2); toast(`${S.naam} kent jou al goed!`); }
}

// ---------- sfeer: stof in het lamplicht, druppels na het sproeien ----------
const SFEER = {cv:null, stof:[], dr:[], t:0};
function sfeerStap(dt){
  const box = $('#scene'); if(!box) return; let cv = SFEER.cv;
  if(!cv){ cv = SFEER.cv = document.createElement('canvas'); cv.className = 'sfeer'; }
  if(cv.parentNode !== box) box.append(cv);
  const r = Math.min(devicePixelRatio||1, 1.5), W = Math.round(box.offsetWidth*r), H = Math.round(box.offsetHeight*r); if(!W) return; if(cv.width!==W || cv.height!==H){ cv.width = W; cv.height = H; }
  const c = cv.getContext('2d'); c.clearRect(0, 0, W, H); SFEER.t += dt; const nacht = S.fase==='avond', lx = (lampX()-CX0)/CW, u = W/500;
  while(SFEER.stof.length < 34) SFEER.stof.push({x:Math.random(), y:Math.random(), z:.4+Math.random(), f:Math.random()*9});
  c.globalCompositeOperation = 'lighter';
  for(const s of SFEER.stof){ s.y -= dt*.012*s.z; s.x += Math.sin(SFEER.t*.4 + s.f)*dt*.012; if(s.y < -.02){ s.y = 1; s.x = Math.random(); }
    const inLicht = nacht ? .16 : Math.max(.06, 1 - Math.abs(s.x-lx)*2.6)*Math.min(1, .35+s.y), a = inLicht*(.35 + .35*Math.sin(SFEER.t*1.1 + s.f)); if(a <= .02) continue; const R = s.z*2.1*u, X = s.x*W, Y = s.y*H, g = c.createRadialGradient(X, Y, 0, X, Y, R);
    g.addColorStop(0, nacht ? `rgba(170,195,255,${a})` : `rgba(255,226,170,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(X-R, Y-R, R*2, R*2); }
  c.globalCompositeOperation = 'source-over';
  // druppels op het glas: ze blijven hangen en glijden soms naar beneden
  const nat = (S.t.sproei||0) + (S.t.sproeiDag||0); if(!nat) SFEER.dr = []; else while(SFEER.dr.length < Math.min(46, 20 + nat*12)){ const rand = Math.random(); SFEER.dr.push({x:rand < .7 ? (Math.random() < .5 ? Math.random()*.24 : 1 - Math.random()*.24) : Math.random(), y:Math.random()*.94, r:1.2 + Math.random()**2*4.6, v:0, w:4 + Math.random()*50}); }
  for(const d of SFEER.dr){ d.w -= dt; if(d.w < 0 && d.r > 2.6) d.v = .05 + d.r*.02; if(d.v){ d.y += d.v*dt; d.x += Math.sin(d.y*60)*.0006; if(Math.random() < dt*1.6) { d.v = 0; d.w = 5 + Math.random()*30; } } if(d.y > 1){ d.y = Math.random()*.4; d.v = 0; d.w = 20 + Math.random()*30; }
    const X = d.x*W, Y = d.y*H, q = d.r*u, l = d.v ? 1.5 : 1.12; c.fillStyle = nacht ? 'rgba(20,30,46,.28)' : 'rgba(50,38,18,.22)'; c.beginPath(); c.ellipse(X, Y+q*.22, q, q*l, 0, 0, 6.3); c.fill();
    const g = c.createRadialGradient(X-q*.3, Y-q*.45, q*.05, X, Y, q*l); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.25, 'rgba(235,245,255,.30)'); g.addColorStop(.75, 'rgba(180,210,225,.10)'); g.addColorStop(1, 'rgba(255,255,255,.42)'); c.fillStyle = g; c.beginPath(); c.ellipse(X, Y, q, q*l, 0, 0, 6.3); c.fill(); }
}
