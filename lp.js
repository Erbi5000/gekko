// Luipaardgekko: tekenen, verzorgen en de nacht. Plus dingen voor beide soorten:
// jagen, kijkopdrachten en wennen aan je hand.

const LP_ASP = {loop:.355, voor:.52, lik:.37, rust:.27};
const ACTS_LP = [
  ['mos','Mos nat','art/lp_i_vochtig.webp'], ['insect','Insecten','art/lp_s_krekels.webp'], ['water','Water','art/lp_i_water.webp'],
  ['schoon','Schoon- maken','🧽'], ['weeg','Wegen','art/s_weegschaal.webp'], ['kijk','Bekijken','🔍'],
  ['hand','Op je hand','✋'], ['inricht','Inrichten','art/lp_i_grot.webp'], ['vet','Dieren- arts','🩺']
];

function gekkoSpriteLP(pose){
  const m = S.morph;
  if(isBaby()) return `art/lp_b_${m}.webp`;
  if(m==='normaal'){
    if(S.ziek.vervel || S.vervelBezig) return 'art/lp_z_vervel.webp';
    if(S.staart==='nieuw') return 'art/lp_z_staart.webp';
    if(S.ziek.droog || S.ziek.mager) return 'art/lp_z_mager.webp';
  }
  return `art/lp_g_${m}_${pose}.webp`;
}
function gekkoFilterLP(){
  const f = [];
  if(S.morph!=='normaal' || isBaby()){
    if(S.ziek.vervel || S.vervelBezig) f.push('grayscale(.55) brightness(1.12)');
    if(S.ziek.droog || S.ziek.mager) f.push('saturate(.6) brightness(.92)');
  }
  return f.join(' ');
}
function gekkoBreedteLP(){ return Math.max(95, 175*Math.cbrt(S.gewicht/60) * (isBaby()?1.1:1)); }
function voerDagLP(){
  const sinds = S.dag - (S.laatsteVoer||0);
  return isBaby() || S.gewicht < 20 || (S.gewicht < D.volw ? sinds >= 2 : sinds >= 3);
}
const lampAan = () => heeft('spot') && !S.lampKapot;
// Ligt de warme schuilplaats of de steen echt onder de lamp?
function warmePlek(){
  const m = id => { const p = pos(id); return p.x + p.w/2; }, lamp = m('spot');
  return ['grot','lei'].some(id => heeft(id) && Math.abs(m(id)-lamp) <= 130);
}

// Waar zitten de insecten?
function prooiPlek(){
  const ins = S.t.insect; if(!ins) return null;
  if((ins.soort==='meelwormen' || ins.soort==='wasmot') && heeft(isLP()?'voerbak':'voerrichel')){ const o = off(isLP()?'voerbak':'voerrichel'); return isLP() ? {x:499+o.dx, y:874+o.dy, w:30} : {x:543+o.dx, y:212+o.dy, w:26}; }
  return isLP() ? {x:330, y:893, w:36} : {x:640, y:630, w:40};
}
const jaagt = () => !!(S.t.insect && S.fase==='avond' && S.t.insect.tijd && Date.now() - S.t.insect.tijd < 3500);
const insectImg = soort => isLP() ? `art/lp_s_${soort}.webp` : `art/s_${soort==='krekels'?'krekels':'meelwormen'}.webp`;
function insectHtml(donker){
  let h = '';
  if(jaagt()){
    const p = prooiPlek();
    h += `<img class="prooi" src="${insectImg(S.t.insect.soort)}" style="left:${pctX(p.x)};top:${pctY(p.y)};width:${pctW(p.w)};transform:translate(-50%,-50%);${donker}" alt="">`;
  } else if(S.t.insect && S.t.insect.over && S.fase==='avond'){
    const x = isLP() ? 700 : 820, y = isLP() ? 896 : 632;
    h += `<img class="prooi" src="${insectImg('krekels')}" style="left:${pctX(x)};top:${pctY(y)};width:${pctW(isLP()?22:26)};transform:translate(-50%,-50%);${donker}" alt="">`;
  }
  return h;
}
// Na het geven: eerst sluipen, dan happen.
function jaagStart(){
  render();
  setTimeout(() => { if(!S) return; render(); if(S.t.insect && S.fase==='avond') toast(`Hap! ${S.naam} heeft ${S.t.insect.soort==='krekels'?'een krekel':'een insect'} gevangen.`); }, 3600);
}

function plekLP(){
  const w = gekkoBreedte();
  const vloer = (x, yb, pose, flip=false) => ({pose, x, y: yb - w*(isBaby()?.40:LP_ASP[pose])/2 + 3, flip, rot:0});
  if(S.fase==='dag'){
    const hol = (id, x, y) => ({verstopt:true, hol:id, x:x+off(id).dx, y:y+off(id).dy});
    if(heeft('grot')) return hol('grot', 647, 850);
    if(heeft('kurk')) return hol('kurk', 210, 850);
    if(heeft('lego')) return hol('lego', 642, 855);
    if(heeft('kokos')) return hol('kokos', 205, 860);
    if(heeft('vochtig')) return hol('vochtig', 352, 845);
    return vloer(420, 900, 'rust');
  }
  if(S.t.insect){
    const p = prooiPlek();
    if(jaagt()) return vloer(p.x + w*.75, 900, 'loop');
    if(S.t.eetMoment && S.t.insect.tijd && Date.now() - S.t.insect.tijd < 40000) return vloer(p.x + w*.42, 900, 'lik');
  }
  const slot = (S.dag*3 + Math.floor(Date.now()/30000)) % 5;
  if(slot===0) return heeft('lei') ? {pose:'rust', x:512+off('lei').dx, y:802+off('lei').dy - w*LP_ASP.rust/2, flip:false, rot:0} : vloer(560, 895, 'rust');
  if(slot===1) return vloer(330, 898, 'loop');
  if(slot===2) return vloer(430, 903, 'voor');
  if(slot===3) return vloer(600, 898, 'loop', true);
  return vloer(390, 901, 'lik');
}

function gekkoHtml(p, nacht){
  if(p.verstopt) return zzzHtml(p);
  const w = gekkoBreedte();
  const tr = `translate(-50%,-50%) ${p.flip?'scaleX(-1)':''} rotate(${p.flip?-p.rot:p.rot}deg)`;
  const geenStaart = isLP() ? S.staart===false : (!S.staart && !(S.morph==='flame' && !isBaby()));
  const clip = geenStaart ? `clip-path:inset(0 ${p.flip?'0 0 46%':'46% 0 0'});` : '';
  const tril = S.ziek.rachitis ? ' trilt' : '';
  const licht = nacht && !zoomAan ? ' brightness(.78) saturate(.85)' : '';
  return `<img class="gek${tril}" src="${gekkoSprite(p.pose)}" style="left:${pctX(p.x)};top:${pctY(p.y)};width:${pctW(w)};transform:${tr};filter:${gekkoFilter()}${licht} drop-shadow(0 3px 3px rgba(0,0,0,.35));${clip}" alt="">`;
}

function sceneLP(nacht, donker){
  let h = '';
  const b = D.BODEMS[S.bodem] || D.BODEMS.lei;
  // bodem: vloer van het terrarium (bovenvlak in perspectief)
  h += `<div class="soil" style="left:${pctX(112)};top:${pctY(780)};width:${pctW(640)};height:${pctH(138)};border-radius:0;${donker}
    clip-path:polygon(13.75% 0,85.9% 0,100% 30%,100% 100%,0 100%,0 30%);
    background:linear-gradient(to bottom,rgba(0,0,0,.22),rgba(0,0,0,0) 35%,rgba(0,0,0,0) 80%,rgba(0,0,0,.28)),url(${b.tex}) 0 0/50% auto repeat"></div>`;
  if(!nacht && lampAan()) h += `<div style="position:absolute;left:${pctX(470)};top:${pctY(700)};width:${pctW(220)};height:${pctH(220)};background:radial-gradient(circle,rgba(255,190,90,.30),transparent 65%);pointer-events:none"></div>`;
    // muur en lampen apart; spullen op de bodem op volgorde van voor naar achter
  const boven = ['spot','uvb'], muur = ['meter','lamp'];
  for(const id of muur) if(heeft(id)) h += itemHtml(id, donker);
  const lijst = [];
  for(const id of D.ITEM_VOLGORDE) if(heeft(id) && !boven.includes(id) && !muur.includes(id)){ const i = pos(id); lijst.push([i.y + i.w*i.a, itemHtml(id, donker)]); }
  if(S.naam){ const p = plek(); lijst.push([p.verstopt ? 9999 : p.y + gekkoBreedte()*.18, gekkoHtml(p, nacht)]); }
  lijst.sort((a,b)=>a[0]-b[0]).forEach(x => h += x[1]);
  for(const id of boven) if(heeft(id)) h += itemHtml(id, donker);
  h += insectHtml(donker);
  S.poep.forEach(pp => h += `<div class="poep" style="left:${pctX(pp[0])};top:${pctY(pp[1])};width:${pctW(16)};height:${pctH(9)};${donker}"></div>`);
  const oe = off('vochtig');
  for(let i=0;i<S.eitjes;i++) h += `<div class="ei" style="left:${pctX(318+oe.dx+i*14)};top:${pctY(868+oe.dy)};width:${pctW(13)};height:${pctH(16)};${donker}"></div>`;
  if(nacht && heeft('lamp')) h += `<div style="position:absolute;left:${pctX(60)};top:${pctY(580)};width:${pctW(190)};height:${pctH(190)};background:radial-gradient(circle,rgba(190,170,255,.45),transparent 65%);pointer-events:none"></div>`;
  return h;
}

function renderMetersLP(){
  let h = '';
  if(heeft('meter')){
    if(S.fase==='dag'){
      const warm = lampAan() ? Math.min(S.tempDag+10, 40) : S.tempDag, koel = S.tempDag + (lampAan()?2:0);
      const wc = (warm<28||warm>36)?'bad':(warm<30)?'warn':'';
      h += `<div class="meter ${wc}">🌡️ warm ${warm}° · koel ${koel}°</div>`;
    } else {
      const t = S.tempNacht; h += `<div class="meter ${t<18||t>27?'bad':t<20?'warn':''}">🌡️ ${t} °C</div>`;
    }
    const v = Math.round(S.luchtvocht);
    h += `<div class="meter ${v>60?'bad':v>50?'warn':''}">💧 ${v}%</div>`;
  } else h += `<div class="meter warn">🌡️ ?? <small>geen meter</small></div>`;
  const water = S.waterDag===S.dag;
  h += `<div class="meter ${water?'':'warn'}">🥣 water ${water?'vers':'oud'}</div>`;
  if(heeft('vochtig')) h += `<div class="meter ${S.mos>=30?'':'warn'}">🌿 mos ${S.mos>=30?'nat':'droog'}</div>`;
  const laatste = S.log[S.log.length-1];
  h += `<div class="meter">⚖️ ${laatste.g.toFixed(1)} g <small>dag ${laatste.dag}</small></div>`;
  $('#meters').innerHTML = h;
}

function hintLP(){
  const n = esc(S.naam||'je gekko');
  if(!S.naam) return 'Richt eerst het terrarium in.';
  const z = Object.keys(S.ziek);
  if(z.length && !Object.values(S.ziek).every(x=>x.beh)) return `${n} ziet er niet goed uit. ${D.ZIEKTES[z[0]].teken}`;
  if(S.lampKapot) return 'De warmtelamp is kapot! Haal de oude eruit en zet een nieuwe erin bij Inrichten.';
  if(S.vervelBezig) return `${n} gaat vervellen. Is het mos in de vochtige schuilplaats nat?`;
  if(S.fase==='dag'){
    if(S.poep.length) return 'Er ligt poep in de poephoek. Even opruimen?';
    if(S.waterDag!==S.dag && heeftWater()) return 'Het water is van gisteren. Ververs het even.';
    if(heeft('vochtig') && S.mos<30) return 'Het mos in de vochtige schuilplaats is droog.';
    if(S.bakVies && heeft('voerbak')) return 'De voerbak is vies. Even afwassen bij Schoonmaken?';
    const sh = schoonHint(); if(sh) return sh;
    if(S.dag - (S.log[S.log.length-1].dag) >= 7) return `Al een week niet gewogen. Hoe zwaar is ${n} nu?`;
    const waar = heeft('grot') ? ' in de warme grot' : heeft('kurk') ? ' in de kurk' : heeft('lego') ? ' in het Lego-huisje' : heeft('kokos') ? ' in het kokoshuisje' : heeft('vochtig') ? ' in de vochtige schuilplaats' : '';
    return `${n} slaapt${waar}. Niks te doen? Tik op ❓ en test wat je weet!`;
  }
  if(jaagt()) return `${n} ziet de insecten bewegen en sluipt erheen…`;
  if(S.t.insect && S.t.insect.over) return 'Er loopt nog een krekel rond. Haal hem weg bij Schoonmaken!';
  if(!S.t.insect && voerDag()) return `${n} is wakker en heeft honger. Geef insecten!`;
  if(heeft('vochtig') && S.mos<30) return 'Het mos in de vochtige schuilplaats is droog. Maak het nat.';
  return kijkHint() || `${n} loopt rond en verkent het terrarium. Tik op ❓ voor een uitdaging!`;
}

// ---------- spullen verplaatsen (beide soorten) ----------
function pos(id){ const i = D.ITEMS[id], p = S.pos && S.pos[id]; return p ? {...i, x:p.x, y:p.y} : i; }
function off(id){ const i = D.ITEMS[id], p = S.pos && S.pos[id]; return p && i ? {dx:p.x-i.x, dy:p.y-i.y} : {dx:0, dy:0}; }
let verplaats = false;
function itemHtml(id, donker){
  const i = pos(id);
  return `<img ${verplaats?`class="sleep" data-id="${id}"`:''} src="${i.img}" style="left:${pctX(i.x)};top:${pctY(i.y)};width:${pctW(i.w)};${donker}" alt="">`;
}
// Waar mag iets staan? [xmin, xmax, ymin, ymax] voor de linkerbovenhoek, in pixels van de kamerfoto.
function grenzen(id, x){
  if(D.gen) return grenzenX(id, x);
  const i = D.ITEMS[id], h = i.w*i.a;
  if(isLP()){
    if(id==='spot' || id==='uvb') return [112, 752-i.w, i.y, i.y];
    if(id==='meter' || id==='lamp') return [112, 752-i.w, 620, 780-h];
    return [112, 752-i.w, 805-h, 915-h];
  }
  if(id==='uvb') return [420, 920-i.w, i.y, i.y];
  if(i.y + h > 560) return [420, 920-i.w, i.y, i.y];       // op de bodem: alleen opzij
  return [420, 920-i.w, 60, 560-h];                         // aan de wand of in de lucht
}
function verplaatsStop(){
  verplaats = false; const bar = $('#verplBar'); if(bar) bar.remove();
  const sc = $('#scene'); sc.onpointerdown = sc.onpointermove = sc.onpointerup = sc.onpointercancel = null;
  if(S) save(); render();
}
function verplaatsStart(eerste){
  zoomAan = false;
  verplaats = true; S.pos = S.pos || {};
  $('#dlg').hidden = true; render();
  const sc = $('#scene');
  const bar = document.createElement('div'); bar.className = 'verplbar'; bar.id = 'verplBar';
  bar.innerHTML = `<span>✋ Sleep de spullen naar een andere plek.</span><button class="btn" id="bVerplKlaar">Klaar</button>`;
  document.querySelector('.scenebox').appendChild(bar);
  $('#bVerplKlaar').onclick = () => {
    verplaatsStop();
    stapInrichten(eerste);
    const w = verplaatsCheck(); if(w) $('#uitleg').innerHTML = w;
  };
  let sleep = null;
  sc.onpointerdown = e => {
    const el = e.target.closest('.sleep'); if(!el || !verplaats) return;
    e.preventDefault(); el.setPointerCapture(e.pointerId);
    const id = el.dataset.id, p = pos(id);
    sleep = {el, id, sx:e.clientX, sy:e.clientY, x0:p.x, y0:p.y, f: CW / sc.getBoundingClientRect().width};
    el.classList.add('pak');
  };
  sc.onpointermove = e => {
    if(!sleep) return;
    const [xa,xb] = grenzen(sleep.id);
    const x = clamp(sleep.x0 + (e.clientX-sleep.sx)*sleep.f, xa, xb);
    const [,,ya,yb] = grenzen(sleep.id, x);
    const y = clamp(sleep.y0 + (e.clientY-sleep.sy)*sleep.f, ya, yb);
    S.pos[sleep.id] = {x:Math.round(x), y:Math.round(y)};
    sleep.el.style.left = pctX(x); sleep.el.style.top = pctY(y);
  };
  sc.onpointerup = sc.onpointercancel = () => { if(!sleep) return; sleep.el.classList.remove('pak'); sleep = null; save(); render(); };
}
// Na het verplaatsen: klopt het nog voor de gekko?
function verplaatsCheck(){
  if(D.gen) return checkX();
  const midden = id => { const p = pos(id); return p.x + p.w/2; };
  if(isLP() && heeft('spot')){
    const lamp = midden('spot'), t = [];
    if(heeft('grot') && Math.abs(midden('grot')-lamp) > 130) t.push('De warme grot staat niet meer onder de warmtelamp. Dan is hij niet warm.');
    if(heeft('lei') && Math.abs(midden('lei')-lamp) > 130) t.push('De leisteen ligt niet onder de lamp. Dan wordt hij niet warm.');
    if(heeft('kurk') && Math.abs(midden('kurk')-lamp) < 130) t.push('De koele schuilplaats staat nu onder de lamp. Dan is hij niet koel meer.');
    if(heeftWater() && Math.abs(midden(heeft('water')?'water':'waterdiep')-lamp) < 90) t.push('De waterbak staat onder de lamp. Dan wordt het water warm en verdampt het snel.');
    if(t.length) return expert(t.join(' ') + ' De warmte moet aan één kant zijn, en de andere kant koel.','bad') + leer('warmtelamp');
    return expert('Mooi ingericht! De warme kant is onder de lamp, de koele kant aan de andere kant.','good');
  }
  if(!isLP()){
    const t = [];
    if(heeft('voerrichel') && pos('voerrichel').y > 330) t.push('De voerrichel hangt laag. Een wimpergekko eet liever hoog in het terrarium.');
    if(heeft('meter') && pos('meter').y > 420) t.push('De meter hangt laag. Hang hem in het midden of hoog, daar zit de gekko meestal.');
    if(t.length) return expert(t.join(' '),'bad');
  }
  return expert('Mooi ingericht! Zo ziet het terrarium eruit zoals jij het wilt.','good');
}

// ---------- schoonmaken van spullen (beide soorten) ----------
// Dagen sinds iets schoon is gemaakt. Een grote schoonmaak telt ook.
function sinds(k){ return S.dag - Math.max(S[k]||1, S.grootSchoon||1); }
const mosItem = () => isLP() || D.gen ? 'vochtig' : 'legbak';
function schoonHint(){
  if(heeftWater() && sinds('waterSchoon')>=7) return 'Er zit een glibberig laagje in de waterbak. Even afwassen?';
  if(heeft('lego') && sinds('legoSchoon')>=7) return 'Er zit vuil in de randjes van het Lego-huisje. Even afwassen?';
  if(heeft(mosItem()) && sinds('mosSchoon')>30) return 'Het mos ruikt muf. Tijd voor vers mos!';
  return '';
}

// ---------- verzorgen ----------
function mosNat(){
  dlg(`<h2>Nat maken 💦</h2><p>Een luipaardgekko woont in een droog terrarium. Wat maak je nat?</p><div class="choices">
    <button class="choice" data-k="mos"><img src="art/lp_i_vochtig.webp" alt=""><div><b>Het mos in de vochtige schuilplaats</b><span>Met de plantenspuit.</span></div></button>
    <button class="choice" data-k="alles"><div class="em">🌧️</div><div><b>Het hele terrarium sproeien</b></div></button>
    </div><div id="mUit"></div><div class="row"><button class="btn" onclick="sluit()">Klaar</button></div>`,
    {onclick: e => {
      const c = e.target.closest('.choice'); if(!c) return;
      let t = '';
      if(c.dataset.k==='mos'){
        if(!heeft('vochtig')) t = expert('Je hebt nog geen vochtige schuilplaats. Zet er een in via Inrichten.','bad') + leer('mos');
        else if(S.mos>=70) t = expert('Het mos is nog nat genoeg. Om de paar dagen is genoeg.');
        else { S.mos = 100; S.t.mos = true; S.stats.sproei++; t = expert('Het mos is weer nat. Hier kan '+esc(S.naam)+' makkelijk vervellen.','good') + leer('mos'); }
      } else {
        S.luchtvocht = 75; S.t.nat = true; S.stress = clamp(S.stress+5,0,100); S.stats.sproei++;
        t = expert('Nu is alles nat. Een luipaardgekko komt uit een droog gebied. In een nat terrarium kan hij longontsteking krijgen.','bad') + leer('vocht');
      }
      $('#mUit').innerHTML = t; save(); render();
    }});
}
function insectenLP(){
  let soort = null, kalk = false;
  const teken = () => {
    document.querySelectorAll('.choice[data-s]').forEach(c=>c.classList.toggle('sel', c.dataset.s===soort));
    $('#kalkB').classList.toggle('sel', kalk);
    $('#bGeef').disabled = !soort;
  };
  if(S.t.insect) return dlg(`<h2>Insecten</h2>${expert(esc(S.naam)+' heeft vandaag al insecten gehad.')}<div class="row"><button class="btn" onclick="sluit()">Oké</button></div>`);
  const vd = voerDag();
  dlg(`<h2>Insecten geven</h2><p class="small">${isBaby()||S.gewicht<20?'Een jonge gekko eet elke dag.':S.gewicht<D.volw?'Een grotere gekko eet om de dag.':'Een volwassen gekko eet 2 tot 3 keer per week.'} ${vd?'Vandaag is een voerdag.':'<b>Vandaag hoeft het niet:</b> '+hij()+' heeft pas gegeten.'}</p>
    <div class="choices">
      <button class="choice" data-s="krekels"><img src="art/lp_s_krekels.webp" alt=""><div><b>Krekels</b><span>Springen rond, de gekko moet jagen.</span></div></button>
      <button class="choice" data-s="dubia"><img src="art/lp_s_dubia.webp" alt=""><div><b>Kakkerlakken</b><span>Voedzaam, en ze springen niet weg.</span></div></button>
      <button class="choice" data-s="meelwormen"><img src="art/lp_s_meelwormen.webp" alt=""><div><b>Meelwormen</b><span>Makkelijk, in een gladde bak.</span></div></button>
      <button class="choice" data-s="wasmot"><img src="art/lp_s_wasmot.webp" alt=""><div><b>Wasmotlarven</b><span>Heel vet. Een snoepje.</span></div></button>
      <button class="choice" id="kalkB"><img src="art/s_kalk.webp" alt=""><div><b>Bestuiven met kalk</b><span>Tik om aan of uit te zetten.</span></div></button>
    </div><div id="insUit"></div>
    <div class="row"><button class="btn ghost" onclick="sluit()">Toch niet</button><button class="btn" id="bGeef">Geven</button></div>`,
    {onclick: e => {
      const c = e.target.closest('.choice');
      if(c && c.dataset.s){ soort = c.dataset.s; teken(); return; }
      if(c && c.id==='kalkB'){ kalk = !kalk; teken(); return; }
      if(e.target.id==='bGeef'){
        const avond = S.fase==='avond';
        const inBak = (soort==='meelwormen' || soort==='wasmot') && heeft('voerbak');
        if(inBak && S.bakVies) S.t.viesGevoerd = true;
        S.t.insect = {soort, kalk, extra:!vd, tijd: avond ? Date.now() : 0, over: soort==='krekels' && kans(.4)};
        S.t.gevoerd = true; S.w.insecten++; S.stats.insect++;
        if(soort==='wasmot') S.w.wasmot = (S.w.wasmot||0)+1;
        let txt = '';
        if(!avond){ S.stress = clamp(S.stress+8,0,100); txt += `<p>${esc(S.naam)} slaapt. ${soort==='krekels'||soort==='dubia'?'De insecten kruipen door het terrarium en houden '+hem()+' wakker.':'De insecten liggen klaar voor vanavond.'}</p>`; }
        else { S.t.eetMoment = true; txt += `<p>Kijk! ${esc(S.naam)} ziet de insecten bewegen…</p>`; }
        if(!kalk && !heeft('kalkbak')) txt += expert('Zonder kalk worden de botten zacht. Bestuif de insecten met kalk, of zet een kalkschaaltje neer.','bad');
        else if(!kalk) txt += expert('Niet bestoven, maar er staat wel een kalkschaaltje. Bestuiven is nog beter.');
        if(!vd) txt += expert(esc(S.naam)+' heeft pas gegeten. Te vaak voeren maakt '+(hij()==='zij'?'haar':'hem')+' te dik.','bad') + leer('voeren');
        if(soort==='wasmot') txt += (S.w.wasmot>1 ? expert('Al '+S.w.wasmot+' keer wasmotlarven deze week. Dat is te vet!','bad') : '') + leer('wasmot');
        if(soort==='meelwormen' && !heeft('voerbak')) txt += expert('Zonder gladde voerbak kruipen de meelwormen de bodem in. '+esc(S.naam)+' vindt er maar een paar.','bad') + leer('meelworm');
        if(soort==='krekels') txt += leer('krekels');
        if(S.t.viesGevoerd) txt += expert('Let op: de voerbak was nog vies van de vorige keer. Was hem eerst af, anders groeien er bacteriën.','bad');
        txt += leer('insecten') || leer('jagen') || leer('kalk');
        save(); render();
        dlg(`<h2>Insecten</h2>${txt}<div class="row"><button class="btn" id="bKijk">${avond?'Kijken!':'Oké'}</button></div>`,
          {onclick: e2 => { if(e2.target.id==='bKijk'){ sluit(); if(avond) jaagStart(); } }});
      }
    }});
  teken();
}

// ---------- nacht ----------
function nachtLP(){
  const verslag = [];
  const n = esc(S.naam);
  const ins = S.t.insect;
  let gegeten = false;
  if(ins){
    if(S.ziek.mondrot && !S.ziek.mondrot.beh) verslag.push(`${n} heeft niet gegeten. ${hij()==='zij'?'Haar':'Zijn'} bek doet pijn.`);
    else if(!lampAan() && kans(.5)) verslag.push(`${n} heeft de insecten laten liggen. Zonder warmte heeft ${hij()} geen trek.`);
    else {
      gegeten = true; S.laatsteVoer = S.dag;
      if(ins.soort==='meelwormen' && !heeft('voerbak')) S.verzadigd = clamp(S.verzadigd+40,0,100);
      else { S.verzadigd = 100; }
      S.honger = 0;
      if(ins.extra) S.vet += 2;
      if(ins.soort==='wasmot') S.vet += 1.5;
      S.kalk = clamp(S.kalk + (ins.kalk?7:-5), 0, 100);
    }
  }
  if(!gegeten){ S.verzadigd = clamp(S.verzadigd - (isBaby()?30:S.gewicht<20?24:S.gewicht<D.volw?16:11), 0, 100); if(S.verzadigd<25) S.honger++; }
  S.vet = Math.max(0, S.vet - .4);
  if(heeft('kalkbak')) S.kalk = clamp(S.kalk+2,0,100);
  if(heeft('uvb')) S.kalk = clamp(S.kalk+1,0,100);
  if(!gegeten) S.kalk = clamp(S.kalk-2,0,100);
  // water en vocht
  S.dorst = S.waterDag===S.dag ? 0 : S.dorst+1;
  S.mos = Math.max(0, S.mos - 30);
  S.natN = S.t.nat ? S.natN+1 : Math.max(0, S.natN-1);
  // warmte
  S.kou = lampAan() || heeft('warmtesteen') ? Math.max(0, S.kou-1) : S.kou+1;
  // stress
  let st = -12;
  if(!schuil()) st += 9;
  if(heeft('lamp')) st += 6;
  if(heeft('cactus') && kans(.12)){ st += 15; verslag.push(`Au! ${n} heeft zich geprikt aan de cactus.`); }
  if(S.terrarium==='staand') st += 6;
  if(S.terrarium==='klein' && S.gewicht>=D.kleinMax) st += 5;
  if(S.t.nat) st += 4;
  if(lampAan() && !warmePlek()) st += 3;
  S.stress = clamp(S.stress + st, 0, 100);
  if(ins && (ins.soort==='meelwormen' || ins.soort==='wasmot') && heeft('voerbak')) S.bakVies = true;
  S.viesN = (S.t.viesGevoerd || (heeftWater() && sinds('waterSchoon')>=10)) ? (S.viesN||0)+1 : Math.max(0,(S.viesN||0)-1);
  // krekels die over zijn
  if(ins && ins.over){
    if(kans(.35)) S._krekelBeet = true;
    verslag.push('Er liep vannacht nog een krekel rond in het terrarium.');
  }
  // poep: altijd in dezelfde hoek
  if(gegeten && !S.ziek.verstopt && kans(.7) && S.poep.length<6) S.poep.push([rnd(704,738), rnd(893,904)]);
  S.schoon = clamp(100 - S.poep.length*12 - Math.max(0,S.dag-S.grootSchoon-30)*2 - (heeft('lego') ? Math.max(0,sinds('legoSchoon')-7)*3 : 0) - (heeft(mosItem()) && sinds('mosSchoon')>30 ? 15 : 0), 0, 100);
  S.vies = (S.schoon<40) ? S.vies+1 : 0;
  // vervellen
  if(S.vervelBezig){
    S.vervelBezig = false;
    if(heeft('vochtig') && S.mos>=30){ verslag.push(`${n} heeft verveld in de vochtige schuilplaats, en het oude vel opgegeten. Knap gedaan.`); S._vervelWeetje = true; }
    else { S.ziek.vervel = S.ziek.vervel || {dagen:3}; verslag.push(`Oei, er blijven stukjes vel aan ${zijn()} tenen zitten. Het was te droog.`); }
  } else if(--S.vervelOver <= 0){
    S.vervelBezig = true; S.vervelOver = isBaby()?8:S.gewicht<30?14:24;
  }
  // groei: verteren lukt alleen met warmte
  const ziekErnst = Object.keys(S.ziek).reduce((a,k)=>a+D.ZIEKTES[k].ernst*(S.ziek[k].beh?.4:1),0);
  if(S.verzadigd >= 45 && ziekErnst < 40){
    const warm = lampAan() ? (warmePlek() ? 1 : .8) : heeft('warmtesteen') ? .7 : .3;
    S.gewicht += (.075*S.gewicht*(1-S.gewicht/62) + .03) * warm * (S.stress>60?.6:1) * (S.vet>3?1.1:1);
  } else if(S.verzadigd < 30) S.gewicht = Math.max(2.5, S.gewicht*0.985);
  // staart groeit terug
  if(S.staart===false && S.dag - (S.staartDag||S.dag) >= 25){ S.staart = 'nieuw'; verslag.push(`Kijk! ${n} heeft een nieuwe staart. Hij is korter en dikker, zonder het oude patroon.`); }
  // ziektes
  const nieuw = k => { if(!S.ziek[k]){ S.ziek[k] = {dagen: 4}; verslag.push(`${n} ziet er niet goed uit: ${D.ZIEKTES[k].teken.toLowerCase()}`); } };
  if(S.dorst>=3) nieuw('droog');
  if(S.honger>=3) nieuw('mager');
  if(S.kalk < 25) nieuw('rachitis');
  if(S.vies>=3 && S.stress>45) nieuw('mondrot');
  if(S.kou>=5 || S.natN>=3 || S.koud>=2) nieuw('long');
  if((S.bodem==='kalkzand' || heeft('grind')) && S.dag>4 && kans(.12)) nieuw('verstopt');
  else if(S.bodem==='zand' && S.dag>4 && ins && !(heeft('voerbak') && ins.soort!=='krekels' && ins.soort!=='dubia') && kans(isBaby()?.03:.01)) nieuw('verstopt');
  if(heeft('warmtesteen') && kans(.15)) nieuw('brand');
  S.dennen = heeft('dennenschors') ? (S.dennen||0)+1 : 0;
  if(S.dennen >= 4) nieuw('geur');
  if(S._krekelBeet){ S._krekelBeet = false; nieuw('krekel'); }
  if(S.vet >= 7) nieuw('dik');
  if((S.viesN||0)>=3) nieuw('darm');
  if(heeft('waterdiep') && isBaby() && kans(.15)){ S.stress = clamp(S.stress+20,0,100); verslag.push(`Oei! ${n} viel in de diepe waterbak en kon er bijna niet uit. Voor een baby is een ondiepe bak beter.`); }
  // eitjes
  if(S.sex==='vrouw' && isVolw()){
    if(++S.eiTimer >= 24){ S.eiTimer = 0;
      if(heeft('vochtig') && S.kalk>=45){ S.eitjes = 2; S._eitjes = true; verslag.push(`Kijk! Er liggen 2 eitjes in de vochtige schuilplaats. ${n} is dus een vrouwtje.`); S.sexBekend = true; }
      else { nieuw('legnood'); S.sexBekend = true; }
    }
  }
  // genezen
  const fixes = {
    droog: () => S.dorst===0, mager: () => S.verzadigd>=80, vervel: () => heeft('vochtig') && S.mos>=30,
    rachitis: () => S.kalk>=50, mondrot: () => S.schoon>=70, long: () => S.kou===0 && S.natN===0 && S.koud===0,
    legnood: () => heeft('vochtig') && S.kalk>=45, verstopt: () => S.bodem!=='kalkzand' && !heeft('grind'),
    brand: () => !heeft('warmtesteen'), geur: () => !heeft('dennenschors'), krekel: () => true, dik: () => S.vet < 2, darm: () => !S.viesN
  };
  const zelf = ['droog','mager','vervel','krekel','dik','darm'];
  for(const k of Object.keys(S.ziek)){
    const z = S.ziek[k];
    if(!fixes[k]){ delete S.ziek[k]; continue; }
    if(fixes[k]()){ if(z.beh || zelf.includes(k)){ z.dagen--; if(z.dagen<=0){ delete S.ziek[k]; verslag.push(`Goed nieuws: ${n} is beter! (${D.ZIEKTES[k].naam})`); if(!S.stats.ziektes.includes(D.ZIEKTES[k].naam)) S.stats.ziektes.push(D.ZIEKTES[k].naam); } } }
    else if(z.beh && kans(.25)) verslag.push(`${D.ZIEKTES[k].naam} gaat nog niet over. De oorzaak is nog niet opgelost.`);
  }
  wennenNacht();
  // nieuwe dag
  S.dag++; S.fase = 'dag'; S.t = {};
  if(S.dag - S.w.start >= 7){ S.w = {insecten:0, wasmot:0, start:S.dag}; }
  S.luchtvocht = clamp((S.natN ? 55 : 33) + rnd(-3,3), 20, 90);
  S.tempDag = Math.round(rnd(21.5,25)); S.tempNacht = S.tempDag - Math.round(rnd(1,3));
  S.koud = Math.max(0, S.koud-1);
  S.event = null;
  if(S.dag>3 && kans(.16)) S.event = ['hitte','koud', heeft('spot')&&!S.lampKapot ? 'lampkapot' : 'koud'][Math.floor(Math.random()*3)];
  if(S.event==='hitte'){ S.tempDag = 29; S.tempNacht = 25; }
  if(S.event==='koud'){ S.tempDag = 19; S.tempNacht = 15; }
  if(S.event==='lampkapot'){ S.lampKapot = true; }
  return verslag;
}

function eventLP(h){
  const e = S.event;
  const titel = e==='hitte' ? 'Hittegolf!' : e==='koud' ? 'Koude nacht op komst!' : 'De warmtelamp is kapot!';
  const zin = e==='hitte' ? 'Het is 29 °C in de kamer. Onder de lamp wordt het wel 40 °C.' : e==='koud' ? 'Vannacht wordt het maar 15 °C in de kamer.' : 'Het lampje is doorgebrand. Het terrarium wordt niet meer warm.';
  const opties = e==='hitte'
    ? [['goed','Gordijnen dicht, en de warmtelamp een paar uur uit'],['lamp','Een extra lamp erbij, voor het licht'],['niks','Niks doen']]
    : e==='koud' ? [['goed','De verwarming in de kamer iets hoger zetten'],['bad',esc(S.naam)+' in een warm badje doen'],['niks','Niks doen']]
    : [['goed','Meteen een nieuwe warmtelamp kopen'],['steen','Een warmtesteen in het terrarium leggen'],['niks','Niks doen, het is toch maar een lampje']];
  h += `<div class="expert bad"><div class="av">${e==='hitte'?'🔥':e==='koud'?'🥶':'💡'}</div><div><b>${titel}</b> ${zin} Wat doe je?</div></div>
    <div class="choices" id="evt">${opties.map(([k,t])=>`<button class="choice" data-e="${k}"><div><b>${t}</b></div></button>`).join('')}</div><div id="evUit"></div>`;
  dlg(h + `<div class="row"><button class="btn" id="bOk" disabled>Oké</button></div>`, {onclick: ev => {
    if(ev.target.id==='bOk') return sluit();
    const c = ev.target.closest('[data-e]'); if(!c) return;
    const k = c.dataset.e; let t;
    if(e==='hitte'){
      if(k==='goed'){ S.tempDag = 26; S.t.hitteOk = true; t = expert('Slim! Nu is het onder de lamp niet meer veel te heet, en de koele kant blijft koel.','good'); }
      else if(k==='lamp'){ S.tempDag = 31; S.stress = clamp(S.stress+25,0,100); t = expert('Oei, nog warmer! Een gekko kan niet zweten. Als het overal te heet is, kan hij nergens afkoelen.','bad'); }
      else { S.stress = clamp(S.stress+12,0,100); t = expert(esc(S.naam)+' kruipt weg in de koelste hoek. Het is echt te warm.','bad'); }
      t += leer('warmtelamp');
    } else if(e==='koud'){
      if(k==='goed'){ S.tempNacht = 20; t = expert('Goed zo! \'s Nachts mag het 20 tot 25 °C zijn.','good'); }
      else if(k==='bad'){ S.stress = clamp(S.stress+15,0,100); S.koud++; t = expert('Een badje maakt hem nat, en daarna nog kouder. Geen goed idee.','bad'); }
      else { S.koud += 2; t = expert('Het wordt 15 °C vannacht. Te koud. Pas op voor longontsteking!','bad'); }
      t += leer('temp');
    } else {
      if(k==='goed'){ S.lampKapot = false; t = expert('Goed zo! Met een nieuwe lamp is het weer warm. Slim om altijd een reservelampje in huis te hebben.','good'); }
      else if(k==='steen'){ S.lampKapot = false; delete S.items.spot; S.items.warmtesteen = true; t = expert('Hmm. Een warmtesteen wordt ongelijk heet. '+esc(S.naam)+' kan zijn buik branden. Zet liever een nieuwe lamp bij Inrichten.','bad') + leer('warmte'); }
      else { S.lampKapot = false; delete S.items.spot; t = expert('Zonder lamp is het te koud. Dan kan '+esc(S.naam)+' zijn eten niet verteren. Zet een nieuwe warmtelamp bij Inrichten.','bad'); }
    }
    document.querySelectorAll('[data-e]').forEach(b=>b.disabled=true);
    $('#evUit').innerHTML = t; $('#bOk').disabled = false; save(); render();
  }});
}

// ---------- kijkopdrachten (beide soorten) ----------
const KIJK = [
  {id:'lik',  t:'Likt hij aan zijn oog of zijn bek? Tik op hem als je het ziet!', ok:p=>p.pose==='lik'},
  {id:'voor', t:'Kijkt hij jou recht aan? Tik op hem als je het ziet!', ok:p=>p.pose==='voor'},
  {id:'rust', t:'Ligt hij stil uit te rusten? Tik op hem als je het ziet!', ok:p=>p.pose==='rust', lp:true},
  {id:'klim', t:'Klimt hij schuin omhoog over een tak? Tik op hem als je het ziet!', ok:p=>p.rot!==0, wimper:true},
  {id:'loop', t:'Loopt hij naar rechts? Tik op hem als je het ziet!', ok:p=>p.pose==='loop' && p.flip && !p.rot, lp:true}
];
function kijkHint(){
  if(D.gen) return kijkHintX();
  if(S.fase!=='avond' || !S.naam || S.t.kijkKlaar || jaagt()) return '';
  if(!S.t.kijkId){
    const pot = KIJK.filter(k => isLP() ? !k.wimper : !k.lp);
    S.t.kijkId = pot[Math.floor(Math.random()*pot.length)].id;
  }
  const k = KIJK.find(x=>x.id===S.t.kijkId);
  return k ? '🔍 Kijkopdracht: '+k.t : '';
}
function tikGekko(){
  if(!S || !S.naam) return;
  if(D.gen) return tikX();
  const k = KIJK.find(x=>x.id===S.t.kijkId);
  if(!k || S.t.kijkKlaar || S.fase!=='avond'){ toast(S.fase==='dag' ? `Ssst, ${S.naam} slaapt.` : `${S.naam} kijkt even naar je.`); return; }
  if(k.ok(plek())){
    S.t.kijkKlaar = true; S.sterren = (S.sterren||0)+1; S.kijk = S.kijk||{}; S.kijk[k.id] = (S.kijk[k.id]||0)+1; save(); render();
    toast('Goed gezien! Je krijgt een ⭐');
  } else toast('Nog niet. Blijf kijken, hij beweegt zo weer!');
}
document.getElementById('scene').addEventListener('click', e => { if(e.target.classList && e.target.classList.contains('gek')) tikGekko(); });

// ---------- wennen aan je hand (beide soorten) ----------
function tamTekst(){
  const t = S.tam||0;
  return t<20 ? 'nog helemaal niet gewend aan je hand' : t<50 ? 'begint aan je hand te wennen' : t<80 ? 'al aardig gewend aan je hand' : 'helemaal gewend aan je hand';
}
function wennenNacht(){
  S.zonderHand = S.t.hand ? 0 : (S.zonderHand||0)+1;
  if(S.zonderHand > 7) S.tam = Math.max(0, (S.tam||0)-1);
}
const bijt = reden => `<div class="expert bad"><div class="av">🫢</div><div><b>Hap! ${esc(S.naam)} bijt in je vinger.</b> ${reden} Het doet bijna geen pijn, maar je schrikt er wel van.</div></div>` + leer('bijten');
function opHand(){
  const n = esc(S.naam);
  dlg(`<h2>Op je hand</h2><p>${n} is ${tamTekst()}. Wat doe je?</p><div class="choices">
    <button class="choice" data-k="wennen"><div class="em">🖐️</div><div><b>Hand stil in het terrarium leggen</b><span>${hij()==='zij'?'Ze':'Hij'} mag zelf komen ruiken.</span></div></button>
    <button class="choice" data-k="rustig"><div class="em">🤲</div><div><b>Hand ervoor houden</b><span>Laat ${hem()} zelf op je hand lopen.</span></div></button>
    <button class="choice" data-k="boven"><div class="em">🫳</div><div><b>Snel van boven pakken</b></div></button>
    <button class="choice" data-k="staart"><div class="em">🫴</div><div><b>Bij de staart pakken</b></div></button>
    </div><div id="hUit"></div><div class="row"><button class="btn ghost" onclick="sluit()">Klaar</button></div>`,
    {onclick: e => {
      const c = e.target.closest('.choice'); if(!c) return;
      const k = c.dataset.k; let t = '';
      S.t.hand = (S.t.hand||0)+1; S.tam = S.tam||0;
      const voerGeur = S.t.insect && S.fase==='avond' && kans(.35);
      if(S.fase==='dag'){
        S.stress = clamp(S.stress+12,0,100);
        t += expert(n+' lag te slapen en schrikt wakker. Overdag kun je '+(hij()==='zij'?'haar':'hem')+' beter met rust laten.','bad');
        if(k!=='staart' && S.tam<50 && kans(.3)){ t += bijt(''+Hij()+' was nog half in slaap en schrok.'); document.querySelectorAll('.choice').forEach(x=>x.disabled=true); $('#hUit').innerHTML = t; save(); render(); return; }
      }
      if(k==='wennen'){
        if(S.t.hand>1){ S.stress = clamp(S.stress+3,0,100); t += expert('Eén keer per avond is genoeg. Anders wordt het te druk voor '+(hij()==='zij'?'haar':'hem')+'.'); }
        else if(voerGeur){ S.stress = clamp(S.stress+3,0,100); t += bijt('Je hand ruikt nog naar insecten, dus '+hij()+' dacht dat je vinger eten was! Was na het voeren eerst je handen.'); }
        else {
          S.tam = clamp(S.tam + (S.fase==='avond' ? (isBaby()?6:9) : 2), 0, 100);
          t += expert(isLP() ? n+' komt voorzichtig kijken en likt even aan je vinger. Zo ruikt '+hij()+' wie je bent.' : n+' kijkt naar je hand en stapt er even op. '+(hij()==='zij'?'Ze':'Hij')+' went aan je geur.','good');
        }
        t += leer('wennen');
      }
      if(k==='rustig'){
        if(S.tam < 30){
          S.stress = clamp(S.stress+6,0,100);
          t += expert(n+' rent weg en verstopt zich. '+(hij()==='zij'?'Ze':'Hij')+' is nog niet aan je gewend. Leg eerst een paar avonden je hand stil in het terrarium.'+(isBaby()?' Baby\'s zijn extra schrikkerig.':''),'bad') + leer('wennen');
        } else if(voerGeur){
          t += bijt('Je hand ruikt nog naar insecten. Was na het voeren eerst je handen.');
        } else {
          S.tam = clamp(S.tam+4,0,100);
          S.stress = clamp(S.stress + (S.t.hand>1?10:2),0,100);
          t += expert(S.t.hand>1 ? 'Alweer? Te vaak oppakken geeft stress. Kijken is ook leuk!' : n+' loopt rustig over je hand. '+(isBaby()?'Wat is '+hij()+' klein!':isLP()?'Voel je de zachte teentjes met nageltjes?':'Voel je de plakkerige teentjes?'), S.t.hand>1?'bad':'good') + leer('hand');
        }
      }
      if(k==='boven'){
        S.stress = clamp(S.stress+20,0,100); S.tam = Math.max(0, S.tam-10);
        if(kans(S.tam<50?.6:.3)) t += bijt('Van boven pakken voelt voor een klein dier als een roofvogel. '+Hij()+' was bang.');
        else t += expert(n+' schrikt enorm en springt weg! Van boven pakken voelt voor een klein dier als gevaar.','bad');
        t += leer('hand');
      }
      if(k==='staart'){
        S.tam = Math.max(0, S.tam-15);
        if(S.staart===true){
          S.staart = false; S.staartDag = S.dag; S.stress = clamp(S.stress+30,0,100);
          if(isLP()){ S.verzadigd = clamp(S.verzadigd-20,0,100);
            t += expert('Oh nee! De staart laat los en kronkelt nog even. Er groeit een nieuwe staart, maar die is korter en zonder patroon. En '+zijn()+' voorraad vet is weg.','bad'); }
          else t += expert('Oh nee! De staart laat los. '+n+' blijft gezond, maar de staart groeit nooit meer terug.','bad');
          t += leer('staart');
        } else t += expert(S.staart==='nieuw' ? 'Nee! Ook een nieuwe staart kan weer loslaten. Pak een gekko nooit bij de staart.' : n+' heeft geen staart om vast te pakken…','bad');
      }
      t += leer('handen');
      $('#hUit').innerHTML = t; document.querySelectorAll('.choice').forEach(x=>x.disabled=true); save(); render();
    }});
}

// ---- Kijken: gluren in de schuilplek, inzoomen en rode zaklamp ----
let zoomAan = false;
function zzzHtml(p){
  const kan = p.hol && S.naam && !verplaats;
  return `<div class="zzz${kan?' gluur':''}" style="left:${pctX(p.x)};top:${pctY(p.y-40)}">${kan?'<span class="oog">👀</span>':''}z z z</div>`;
}
function zoomLaag(h, nacht){
  const btn = S.naam && !verplaats ? `<button class="zoomknop" id="bZoom" title="${zoomAan?'Uitzoomen':nacht?'Zaklamp met rood licht':'Inzoomen'}">${zoomAan?'✕':nacht?'🔦':'🔍'}</button>` : '';
  if(!zoomAan || !S.naam) return `<div class="zl">${h}</div>${btn}`;
  const p = plek(), s = 2.2;
  const px = (p.x - CX0)/CW*100, py = (p.y - CY0)/CH*100;
  const tx = clamp(50 - s*px, 100 - s*100, 0), ty = clamp(50 - s*py, 100 - s*100, 0);
  const rood = nacht ? `<div class="roodlicht" style="background:radial-gradient(circle at ${tx + s*px}% ${ty + s*py}%,rgba(255,60,40,.20) 0,rgba(255,40,30,.12) 22%,rgba(20,0,0,.62) 48%)"></div>` : '';
  return `<div class="zl" style="transform-origin:0 0;transform:translate(${tx}%,${ty}%) scale(${s})">${h}</div>${rood}${btn}`;
}
function zoomWissel(){
  if(!S || !S.naam) return;
  if(!zoomAan && plek().verstopt){ toast(`${S.naam} slaapt in de schuilplek. Tik op 👀 om voorzichtig te gluren.`); return; }
  zoomAan = !zoomAan;
  if(zoomAan && S.fase==='avond' && !S.zaklampUitleg){ S.zaklampUitleg = true; save(); toast('Rood licht stoort veel minder dan een gewone lamp. Echte houders kijken zo ’s avonds.'); }
  render();
}
const SLAAP = {
  wimper: () => 'Wimpergekko’s slapen overdag. Pas als het donker wordt, gaan ze op pad. Til de schuilplek niet op: dan schrikt hij wakker.',
  luipaard: () => 'Luipaardgekko’s slapen overdag in een holletje en komen ’s avonds tevoorschijn.' + (plek().hol==='vochtig' ? ' In de vochtige schuilplek ligt hij graag als hij bijna gaat vervellen.' : ''),
  baard: () => S.winter ? 'Hij houdt winterrust. Dan slaapt een baardagaam weken lang heel veel en eet hij bijna niets. Dat is normaal.' : 'Een baardagaam slaapt ’s nachts, net als jij. Soms slapen ze in een gekke houding, zelfs rechtop tegen een steen.',
  slang: () => 'Korenslangen slapen overdag opgerold in een holletje. Een slang heeft geen oogleden: ook als hij slaapt, zijn zijn ogen open!'
};
function gluren(){
  const p = plek(); if(!p.verstopt || !p.hol) return;
  S.t.gluur = (S.t.gluur||0) + 1;
  const hem = hij()==='zij' ? 'haar' : 'hem';
  const img = D.gen ? `art/${spriteNaam(D.id==='slang' ? 'rol' : 'rust')}.webp` : gekkoSprite('rust');
  const filt = (D.gen ? filterX() : gekkoFilter()) + ' brightness(.82)';
  let t;
  if(S.t.gluur > 3){ S.stress = clamp(S.stress+6, 0, 100); t = expert(`Nu is het genoeg. ${esc(S.naam)} wordt onrustig als je steeds komt kijken. Laat ${hem} lekker slapen.`, 'bad'); }
  else t = expert((SLAAP[D.id]||(()=>''))());
  dlg(`<h2>Even gluren 👀</h2><div class="gluurkijk"><img src="${img}" style="filter:${filt}" alt=""></div>
    <p>Je kijkt heel voorzichtig in de schuilplek. Daar ligt ${esc(S.naam)}${D.id==='slang'?', opgerold':''}. Sssst…</p>${t}
    <div class="row"><button class="btn" onclick="sluit()">Laat ${hem} slapen</button></div>`);
  save();
}
document.getElementById('scene').addEventListener('click', e => {
  if(e.target.closest && e.target.closest('#bZoom')) return zoomWissel();
  if(e.target.closest && e.target.closest('.gluur')) return gluren();
});
