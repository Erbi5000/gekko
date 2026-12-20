'use strict';
// ---------- hulpjes ----------
const $ = s => document.querySelector(s);
const KEY = 'wimpergekko.v1';
const rnd = (a,b) => a + Math.random()*(b-a);
const kans = p => Math.random() < p;
const clamp = (v,a,b) => Math.max(a, Math.min(b, v));
let CX0 = 300, CW = 744, CY0 = 0, CH = 756;
const pctX = x => ((x-CX0)/CW*100)+'%';
const pctY = y => ((y-CY0)/CH*100)+'%';
const pctH = h => (h/CH*100)+'%';
const pctW = w => (w/CW*100)+'%';
let S = null;
let D = SOORTEN.wimper;
const isLP = () => D.id==='luipaard';
function zetSoort(){ D = SOORTEN[(S && S.soort) || 'wimper'] || SOORTEN.wimper; }
// Plaatjes van de kamer per soort. lp: staand beeld, uitsnede in de hoogte.
const SCENE = {
  wimper:  {bg:'art/bg_kamer.webp', W:1344, H:756},
  luipaard:{bg:'art/bg_lp_kamer.webp', W:864, H:1152}
};

function nieuweStaat(){
  return {
    v:1, soort:'wimper', dag:1, fase:'dag', naam:'', morph:'flame', sex: kans(.5)?'man':'vrouw', sexBekend:false,
    gewicht:2.0, log:[{dag:1,g:2.0}],
    terrarium:'groot', bodem:'kokos', items:{},
    verzadigd:80, vocht:100, kalk:80, stress:10, schoon:100,
    luchtvocht:55, tempDag:23, tempNacht:20,
    bakje:null, waterDag:0, poep:[], eitjes:0, eiTimer:0,
    vervelOver:6, vervelBezig:false, staart:true,
    ziek:{}, droogNachten:0, honger:0, floppy:0, vies:0, koud:0,
    t:{}, w:{insecten:0, start:1}, grootSchoon:1,
    weetjes:{}, stats:{sproei:0, voer:0, insect:0, weeg:0, schoon:0, vet:0, ziektes:[]},
    prijzen:{}, event:null, tam:0, mos:0, dorst:0, kou:0, natN:0, vet:0, kijk:{}
  };
}
// Elke soort heeft een eigen terrarium en een eigen opslag. De wimpergekko houdt de oude sleutel.
const KEY_LP = 'luipaardgekko.v1';
const keyVan = soort => soort==='luipaard' ? KEY_LP : (!soort || soort==='wimper') ? KEY : soort+'.v1';
function save(){ try{ localStorage.setItem(keyVan(S.soort), JSON.stringify(S)); localStorage.setItem('gekko.actief', S.soort||'wimper'); }catch(e){} }
function load(soort='wimper'){ try{ const s = JSON.parse(localStorage.getItem(keyVan(soort))); if(s && s.v===1){ s.soort = s.soort || 'wimper'; return s; } }catch(e){} return null; }
function migreer(){ try{ const s = JSON.parse(localStorage.getItem(KEY)); if(s && s.soort==='luipaard'){ if(!localStorage.getItem(KEY_LP)) localStorage.setItem(KEY_LP, JSON.stringify(s)); localStorage.removeItem(KEY); } }catch(e){} }
const andereSoort = () => isLP() ? 'wimper' : 'luipaard';
const eigenDieren = () => ALLE.map(k => load(k)).filter(g => g && g.naam);
function andereGekko(){ const o = load(andereSoort()); return o && o.naam ? o : null; }

function dlg(html, opts={}){
  const box = $('#dlgbox'); box.innerHTML = html; $('#dlg').hidden = false; box.scrollTop = 0;
  if(opts.onclick) box.onclick = opts.onclick; else box.onclick = null;
}
function sluit(){ $('#dlg').hidden = true; $('#dlgbox').onclick = null; render(); }
let toastT;
function toast(t){ const el=$('#toast'); el.textContent=t; el.hidden=false; clearTimeout(toastT); toastT=setTimeout(()=>el.hidden=true, 2600); }
function expert(t, soort=''){ return `<div class="expert ${soort}"><div class="av">🦎</div><div>${t}</div></div>`; }
function leer(id){
  if(isLP() && !id.startsWith('lp_')) id = 'lp_'+id;
  const W = D.WEETJES[id];
  if(!W) return '';
  if(!S.weetjes[id]){ S.weetjes[id]=S.dag; save(); return `<div class="expert good"><div class="av">📖</div><div><b>Nieuw weetje: ${W[0]}</b><br>${W[1]}</div></div>`; }
  return '';
}
function show(id){ document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on', s.id===id)); }
const hij = () => S.sexBekend ? (S.sex==='man'?'hij':'zij') : 'hij';
const hem = () => S.sexBekend && S.sex==='vrouw' ? 'haar' : 'hem';
const Hij = () => hij()==='zij' ? 'Ze' : 'Hij';
const zijn = () => S.sexBekend ? (S.sex==='man'?'zijn':'haar') : 'zijn';
const isBaby = () => S.gewicht < D.baby;
const isVolw = () => S.gewicht >= D.volw;
const heeft = id => !!S.items[id];
const schuil = () => D.gen ? true : (isLP() ? ['grot','kurk','kokos','lego','vochtig'] : ['kurkbuis','kokos','lego','pothos','nepplant','bladeren']).some(heeft);
const heeftWater = () => heeft(isLP()||D.gen?'water':'waterbak') || heeft('waterdiep');

// ---------- start ----------
function initStart(){
  migreer();
  const lijst = eigenDieren();
  $('#gLijst').innerHTML = lijst.map(g => `<button class="btn big" data-ga="${g.soort}">${SOORTEN[g.soort].em} Verder met ${esc(g.naam)}<br><small>${SOORTEN[g.soort].naam}</small></button>`).join('');
  $('#gLijst').onclick = e => { const b = e.target.closest('[data-ga]'); if(b) openGekko(b.dataset.ga); };
  $('#bNieuw').hidden = lijst.length > 0;
  $('#bNieuw').onclick = () => { S = nieuweStaat(); zetSoort(); stapSoort(); };
  $('#bTweede').hidden = !lijst.length || lijst.length >= ALLE.length;
  $('#bTweede').textContent = 'Nog een dier erbij?'; $('#bTweede').onclick = () => tweedeGekko();
  $('#bOuders').hidden = !lijst.length;
  $('#bOuders').onclick = () => {
    if(lijst.length===1) return ouderslot(lijst[0]);
    dlg(`<h2>Welk dier?</h2><div class="choices">${lijst.map(g=>`<button class="choice" data-k="${g.soort}"><div class="em">${SOORTEN[g.soort].em}</div><div><b>${esc(g.naam)}</b><span>${SOORTEN[g.soort].naam}</span></div></button>`).join('')}</div><div class="row"><button class="btn ghost" onclick="$('#dlg').hidden=true">Terug</button></div>`,
      {onclick: e => { const c = e.target.closest('.choice'); if(c) ouderslot(lijst.find(g=>g.soort===c.dataset.k)); }});
  };
}
function openGekko(soort, wissel){
  S = load(soort); zetSoort(); try{ localStorage.setItem('gekko.actief', soort); }catch(_){}
  show('sSpel'); $('#dlg').hidden = true;
  const d = S.dagIdx; tick(); render();
  if(d === S.dagIdx){ if(wissel) (D.gen ? verschilTipX() : verschilTip()); else ochtendMelding(true); }
}
// Nog een terrarium, met een andere soort.
function tweedeGekko(soort){
  const eigen = eigenDieren(), aantal = eigen.length + 1;
  if(!soort){
    const vrij = ALLE.filter(k => !eigen.some(e => e.soort===k));
    return dlg(`<h2>Welk dier komt erbij?</h2><div class="choices">${vrij.map(k=>`<button class="choice" data-k="${k}"><img src="${KEUZE[k].img}" alt=""><div><b>${SOORTEN[k].Naam}</b><span>${KEUZE[k].tekst}</span></div></button>`).join('')}</div>
      <div class="row"><button class="btn ghost" id="tgTerug">Terug</button></div>`,
      {onclick: e => { if(e.target.id==='tgTerug'){ $('#dlg').hidden = true; if(S && S.naam) render(); return; } const c = e.target.closest('.choice'); if(c) tweedeGekko(c.dataset.k); }});
  }
  const nm = SOORTEN[soort].naam;
  dlg(`<h2>Ook een ${nm}? ${SOORTEN[soort].em}</h2>
    ${expert(`<b>Elk dier krijgt een eigen terrarium.</b> Ze mogen nooit samen in één bak. Ze hebben heel andere warmte, vocht en voer nodig.`)}
    ${expert(`Je zorgt dan elke dag voor <b>${aantal} dieren</b>. Allemaal op tijd eten, water en schoonmaken, ook als je even geen zin hebt. Een ${nm} kan ${SOORTEN[soort].jaren} oud worden.`)}
    ${expert(`${KEUZE[soort].let}`)}
    ${expert(`Het leuke: zo zie je goed hoe anders ze zijn. Met de knop 🔁 ga je van het ene terrarium naar het andere. In je expertboek staan de verschillen.`,'good')}
    <div class="row"><button class="btn ghost" id="tgNee">Nee, toch niet</button><button class="btn" id="tgJa">Ja, ik zorg voor ze allemaal</button></div>`,
    {onclick: e => {
      if(e.target.id==='tgNee'){ $('#dlg').hidden = true; if(S && S.naam) render(); return; }
      if(e.target.id==='tgJa'){ if(S && S.naam) save(); S = nieuweStaat(); startSoort(soort); show('sSpel'); stapTerrarium(); }
    }});
}
function wissel(){
  if(!S || !S.naam) return;
  const andere = eigenDieren().filter(x => x.soort !== S.soort);
  if(!andere.length) return tweedeGekko();
  dlg(`<h2>Naar welk terrarium? 🔁</h2><div class="choices">${andere.map(x=>`<button class="choice" data-k="${x.soort}"><img src="${KEUZE[x.soort].img}" alt=""><div><b>${esc(x.naam)}</b><span>${SOORTEN[x.soort].Naam}</span></div></button>`).join('')}</div>
    <div class="row">${andere.length+1 < ALLE.length ? '<button class="btn ghost" id="wsNieuw">Nog een dier erbij</button>' : ''}<button class="btn ghost" id="wsTerug">Blijf bij ${esc(S.naam)}</button></div>`,
    {onclick: e => {
      if(e.target.id==='wsTerug') return sluit();
      if(e.target.id==='wsNieuw') return tweedeGekko();
      const c = e.target.closest('.choice'); if(c){ save(); openGekko(c.dataset.k, true); }
    }});
}
$('#bWissel').onclick = wissel;
function verschilTip(){
  const o = andereGekko(); if(!o) return sluit();
  S.vIdx = ((S.vIdx||0) + 1) % VERSCHILLEN.length; save();
  const v = VERSCHILLEN[S.vIdx];
  dlg(`<h2>Hallo ${esc(S.naam)}! 🔁</h2><p>Je bent nu bij je ${D.naam}. Let op, die is anders dan ${esc(o.naam)}!</p>
    <div class="card"><b>${v[0]}</b><span>🦎 <span style="font-weight:800">Wimpergekko:</span> ${v[1]}</span><br><span>🐆 <span style="font-weight:800">Luipaardgekko:</span> ${v[2]}</span></div>
    <div class="row"><button class="btn ghost" onclick="boek('verschil')">Alle verschillen</button><button class="btn" onclick="sluit()">Oké</button></div>`);
}
// Een gekko geef je niet zomaar weg: eerst een verhaaltje, dan een oké van papa of mama.
function checkVerhaal(t){
  const woorden = (t.toLowerCase().match(/[a-zà-ÿ']+/g) || []);
  const echt = woorden.filter(w => /[aeiouyàáäëéèïíóöüú]/.test(w) && !/(.)\1\1/.test(w) && w.length <= 20);
  const uniek = new Set(echt).size;
  const zinnen = t.split(/[.!?]+/).filter(z => z.trim().split(/\s+/).length >= 3).length;
  if(woorden.length < 20) return `Je hebt ${woorden.length} woorden. Schrijf er minstens 20.`;
  if(echt.length < woorden.length*0.8) return 'Hmm, er staan woorden in die geen echte woorden lijken. Schrijf echte zinnen.';
  if(uniek < 12) return 'Je gebruikt steeds dezelfde woorden. Vertel het wat uitgebreider.';
  if(zinnen < 2) return 'Schrijf minstens 2 zinnen. Zet een punt aan het eind van een zin.';
  return '';
}
function ouderslot(oud){
  dlg(`<h2>Een nieuw dier? ✍️</h2>
    ${expert(`<b>Een ${SOORTEN[oud.soort||'wimper'].naam} is een levend dier.</b> Hij kan ${SOORTEN[oud.soort||'wimper'].jaren} oud worden. Een levend dier kun je niet zomaar wegdoen en inruilen voor een ander exemplaar, zoals speelgoed. Het went aan jou en aan zijn terrarium. Als je echt niet meer voor hem kunt zorgen, moet je een goed nieuw thuis of een opvang zoeken. Dat doe je altijd samen met papa of mama.`)}
    <p>${esc(oud.naam)} zou dan naar een opvang gaan.</p>
    <p><b>Schrijf een verhaaltje voor papa of mama:</b> waarom vind jij dat je opnieuw mag beginnen? Wat heb je geleerd van ${esc(oud.naam)}, en wat ga je nu anders doen?</p>
    <p class="small">Typen of inspreken mag allebei. Spelfouten maken niet uit.</p>
    <textarea id="vh" rows="6" style="width:100%;font:inherit;font-size:18px;padding:10px;border-radius:12px;border:3px solid var(--edge);resize:vertical" placeholder="Ik vind dat ik een nieuwe gekko mag, omdat..."></textarea>
    <div id="vhUit"></div>
    <div class="row"><button class="btn ghost" id="vhTerug">Terug naar ${esc(oud.naam)}</button><button class="btn" id="vhKlaar">Klaar, laat zien aan papa of mama</button></div>`,
    {onclick: e => {
      if(e.target.id==='vhTerug'){ $('#dlg').hidden = true; return; }
      if(e.target.id==='vhKlaar'){
        const t = $('#vh').value.trim(), fout = checkVerhaal(t);
        if(fout){ $('#vhUit').innerHTML = expert(fout,'bad'); return; }
        ouderCode(oud, t);
      }
    }});
}
function ouderCode(oud, verhaal){
  dlg(`<h2>Voor papa of mama 👀</h2>
    <p>Lees samen wat er geschreven is:</p>
    <div class="card" style="white-space:pre-wrap;font-size:18px;max-height:36vh;overflow:auto">${esc(verhaal)}</div>
    <p>Mag ${esc(oud.naam)} naar de opvang en komt er een nieuwe ${SOORTEN[oud.soort||'wimper'].naam}?</p>
    <div class="row"><button class="btn ghost" id="ocNee">Nee, ${esc(oud.naam)} blijft</button><button class="btn alt" id="ocJa">Papa of mama: oké</button></div>`,
    {onclick: e => {
      if(e.target.id==='ocNee'){ $('#dlg').hidden = true; return; }
      if(e.target.id==='ocJa'){
        const vorige = {naam:oud.naam, soort:oud.soort||'wimper', dagen:oud.dag, gewicht:oud.gewicht, verhaal, datum:new Date().toLocaleDateString('nl-NL')};
        try{ localStorage.removeItem(keyVan(oud.soort)); }catch(_){}
        S = nieuweStaat(); S.vorige = [...(oud.vorige||[]), vorige]; S.sterren = oud.sterren||0; S.weetjes = oud.weetjes||{}; startSoort(oud.soort||'wimper'); stapTerrarium();
      }
    }});
}
document.querySelectorAll('[data-fs]').forEach(b => b.onclick = fullscreen);
function fullscreen(){
  const d = document, el = d.documentElement;
  if(d.fullscreenElement || d.webkitFullscreenElement){ (d.exitFullscreen||d.webkitExitFullscreen).call(d); return; }
  const f = el.requestFullscreen || el.webkitRequestFullscreen;
  if(f) f.call(el).catch(()=>{}); else toast('Op de iPhone: deel-knop → "Zet op beginscherm" voor volledig scherm.');
}

// ---------- opzetten ----------
function startSoort(k){
  S.soort = k; zetSoort();
  S.gewicht = D.start; S.log = [{dag:1, g:D.start}]; S.morph = D.morph; S.bodem = D.bodem;
  if(isLP()) S.luchtvocht = 35;
  if(D.gen){ S.luchtvocht = {baard:32, slang:50, tak:60}[k]; S.blad = 0; S.mos = 100; S.uvbDag = 1; S.poten = 6;
    if(k==='tak'){ S.sex = 'vrouw'; S.sexBekend = true; } }
}
function stapSoort(){
  let h = `<h2>Welk dier wil je?</h2><p>Ze hebben allemaal heel andere verzorging nodig. Lees goed!</p><div class="choices">`;
  for(const k of ALLE) h += `<button class="choice" data-k="${k}"><img src="${KEUZE[k].img}" alt=""><div><b>${SOORTEN[k].Naam}</b><span>${KEUZE[k].tekst}</span></div></button>`;
  h += `</div><div id="uitleg"></div>`;
  dlg(h, {onclick: e => {
    const b = e.target.closest('.choice'); if(!b) return;
    const k = b.dataset.k;
    document.querySelectorAll('.choice').forEach(c=>c.classList.toggle('sel', c===b));
    $('#uitleg').innerHTML = expert(KEUZE[k].let) + `<div class="row"><button class="btn" id="bDoor">Ik kies de ${SOORTEN[k].naam}</button></div>`;
    $('#uitleg').scrollIntoView({behavior:'smooth', block:'center'});
    $('#bDoor').onclick = () => { startSoort(k); stapTerrarium(); };
  }});
}
function stapTerrarium(){
  let h = `<h2>Stap 1: Welk terrarium?</h2><p>Je ${D.naam} woont hier misschien wel ${D.jaren}. Kies goed!</p><div class="choices">`;
  for(const [k,t] of Object.entries(D.TERRARIA)) h += `<button class="choice" data-k="${k}"><div class="em">${t.em}</div><div><b>${t.naam}</b></div></button>`;
  h += `</div><div id="uitleg"></div><div class="row"><button class="btn ghost" id="bStop">Stoppen</button>${eigenDieren().length ? '' : '<button class="btn ghost" id="bSoort">Terug: ander dier</button>'}</div>`;
  dlg(h, {onclick: e => {
    if(e.target.id==='bSoort') return stapSoort();
    if(e.target.id==='bStop'){ if(!S.naam) try{ localStorage.removeItem(keyVan(S.soort)); }catch(_){} $('#dlg').hidden = true; show('sStart'); initStart(); return; }
    const b = e.target.closest('.choice'); if(!b) return;
    const k = b.dataset.k, t = D.TERRARIA[k]; S.terrarium = k;
    document.querySelectorAll('.choice').forEach(c=>c.classList.toggle('sel', c===b));
    $('#uitleg').innerHTML = expert(t.uitleg, t.goed?'good':'bad') + (k==='groot'?leer('terrarium'):'') +
      `<div class="row">${t.goed?'':'<button class="btn ghost" id="bAnders">Toch iets anders kiezen</button>'}<button class="btn" id="bDoor">${t.goed?'Verder':'Ik kies deze toch'}</button></div>`;
    $('#bDoor').onclick = () => stapKamer(stapBodem); if($('#bAnders')) $('#bAnders').onclick = stapTerrarium;
  }});
}
function stapBodem(){
  let h = `<h2>Stap 3: Wat leg je op de bodem?</h2><div class="choices">`;
  for(const [k,b] of Object.entries(D.BODEMS)) h += `<button class="choice" data-k="${k}"><div class="em" style="font-size:30px">${b.em || (k==='kokos'?'🟫':k==='zand'?'🟨':'⬜')}</div><div><b>${b.naam}</b></div></button>`;
  h += `</div><div id="uitleg"></div>`;
  dlg(h, {onclick: e => {
    const b = e.target.closest('.choice'); if(!b) return;
    const k = b.dataset.k, t = D.BODEMS[k]; S.bodem = k;
    document.querySelectorAll('.choice').forEach(c=>c.classList.toggle('sel', c===b));
    $('#uitleg').innerHTML = expert(t.uitleg, t.oordeel==='kan'?'':t.goed?'good':'bad') + (k==='zand'||k==='kalkzand'?leer('bodem'):'') +
      `<div class="row">${t.goed?'':'<button class="btn ghost" id="bAnders">Toch iets anders kiezen</button>'}<button class="btn" id="bDoor">${t.goed?'Verder':'Ik kies dit toch'}</button></div>`;
    $('#bDoor').onclick = () => { show('sSpel'); render(); stapInrichten(true); };
    if($('#bAnders')) $('#bAnders').onclick = stapBodem;
  }});
}
function stapInrichten(eerste){
  eerste = eerste || !S.naam;   // nog geen gekko: na Klaar volgt altijd het kiezen
  if(verplaats) verplaatsStop();
  let h = `<h2>${eerste?'Stap 4: ':''}Terrarium inrichten</h2><p class="small">Tik op iets om het erin te zetten of eruit te halen.</p><div class="grid3">`;
  for(const id of D.ITEM_VOLGORDE){ const it = D.ITEMS[id];
    h += `<button class="item ${heeft(id)?'on':''}" data-id="${id}"><img src="${it.img}" alt=""><span>${it.naam}</span><span class="v">${heeft(id)?'✓ erin':''}</span></button>`; }
  h += `</div><div id="uitleg">${expert(D.gen ? D.inrichtTip : isLP() ? 'Wat heeft een luipaardgekko nodig? Denk aan warmte, een warme én een koele schuilplek, een vochtige schuilplaats, water, kalk en meten.' : 'Wat heeft een wimpergekko nodig? Denk aan klimmen, verstoppen, eten, drinken en meten.')}</div>`;
  if(!eerste){
    h += `<p class="small" style="margin-top:10px">Terrarium: <b>${D.TERRARIA[S.terrarium].naam}</b> · Bodem: <b>${D.BODEMS[S.bodem].naam}</b> · Plek: <b>${S.kamer ? KAMERS[S.kamer].naam.toLowerCase() : 'nog niet gekozen'}</b></p>
      <div class="row"><button class="btn ghost" id="bTer">Ander terrarium</button><button class="btn ghost" id="bBod">Andere bodem</button><button class="btn ghost" id="bKamer">Andere plek</button></div>`;
  }
  h += `<div class="row"><button class="btn ghost" id="bVerpl">✋ Spullen verplaatsen</button></div>`;
  h += `<div class="row"><button class="btn" id="bKlaar">${eerste?'Klaar! Nu je '+D.naam+' kiezen':'Klaar'}</button></div>`;
  dlg(h, {onclick: e => {
    const b = e.target.closest('.item');
    if(b){ const id=b.dataset.id; S.items[id] = !S.items[id]; if(!S.items[id]) delete S.items[id]; if(id==='spot' && S.items[id]) S.lampKapot = false; if(id==='uvb' && S.items[id]) S.uvbDag = S.dag;
      b.classList.toggle('on', heeft(id)); b.querySelector('.v').textContent = heeft(id)?'✓ erin':'';
      const oo = D.ITEMS[id].oordeel || 'goed';
      let ex = heeft(id) ? expert(D.ITEMS[id].uitleg, oo==='goed'?'good':oo==='fout'?'bad':'') : expert(D.ITEMS[id].naam+' is eruit.' + (D.ITEMS[id].oordeel==='fout'?' Goede keus!':''), D.ITEMS[id].oordeel==='fout'?'good':'');
      if(heeft(id)) ex += D.ITEMS[id].weet ? leer(D.ITEMS[id].weet) : leer(({uvb:'uvb',warmtesteen:'warmte',dennenschors:'geur',lamp:'donker',lego:'lego',grind:'bodem',spot:'warmtelamp',vochtig:'mos',kalkbak:'kalkbak',voerbak:'meelworm'})[id] || '_') ;
      $('#uitleg').innerHTML = ex; render(); save(); return; }
    if(e.target.id==='bVerpl') return Object.keys(S.items).length ? verplaatsStart(eerste) : toast('Zet eerst iets in het terrarium.');
    if(e.target.id==='bTer') return kiesOpnieuw('terrarium');
    if(e.target.id==='bBod') return kiesOpnieuw('bodem');
    if(e.target.id==='bKamer') return stapKamer(() => stapInrichten(false));
    if(e.target.id==='bKlaar') return klaarInrichten(eerste);
  }});
}
function kiesOpnieuw(wat){
  const lijst = wat==='terrarium'?D.TERRARIA:D.BODEMS;
  let h = `<h2>${wat==='terrarium'?'Ander terrarium':'Andere bodem'}</h2><div class="choices">`;
  for(const [k,t] of Object.entries(lijst)) h += `<button class="choice ${S[wat]===k?'sel':''}" data-k="${k}"><div><b>${t.naam}</b><span>${t.uitleg}</span></div></button>`;
  h += `</div><div class="row"><button class="btn ghost" id="bTerug">Terug</button></div>`;
  dlg(h, {onclick: e => {
    const b = e.target.closest('.choice');
    if(b){ S[wat] = b.dataset.k; if(wat==='bodem' && S.bodem!=='zand' && S.bodem!=='kalkzand' && S.ziek.verstopt) S.ziek.verstopt.oorzaakWeg = true;
      S.stress = clamp(S.stress+5,0,100); save(); toast('Veranderd! Verhuizen geeft wel wat stress.'); return stapInrichten(false); }
    if(e.target.id==='bTerug') stapInrichten(false);
  }});
}
function klaarInrichten(eerste){
  let mist = [];
  if(D.gen) mist = mistX();
  else if(isLP()){
    if(!heeft('spot')) mist.push('een warmtelamp');
    if(!heeft('grot') && !heeft('kurk') && !heeft('lego') && !heeft('kokos')) mist.push('een schuilplek');
    else if(!heeft('kurk') && !heeft('kokos')) mist.push('een schuilplek aan de koele kant');
    if(!heeft('vochtig')) mist.push('een vochtige schuilplaats');
    if(!heeftWater()) mist.push('een waterbak');
    if(!heeft('kalkbak')) mist.push('een kalkschaaltje');
    if(!heeft('uvb')) mist.push('een UVB-lamp');
    if(!heeft('meter')) mist.push('een thermometer');
    if(['lamp','warmtesteen','grind','cactus','dennenschors'].some(heeft)) mist.push('<i>en er staat iets in dat niet goed is voor een gekko</i>');
  } else {
  if(!heeft('kurktak') && !heeft('bamboe')) mist.push('iets om op te klimmen');
  if(!schuil()) mist.push('een schuilplek');
  if(!heeftWater()) mist.push('een waterbakje');
  if(['lamp','warmtesteen','grind','cactus','dennenschors'].some(heeft)) mist.push('<i>en er staat iets in dat niet goed is voor een gekko</i>');
  if(!heeft('voerrichel')) mist.push('een voerplek');
  if(!heeft('meter')) mist.push('een meter voor temperatuur en vocht');
  }
  if(mist.length && !S._mistGezegd){
    S._mistGezegd = true;
    $('#uitleg').innerHTML = expert('Hmm, ik mis nog: <b>'+mist.join(', ')+'</b>. Je mag ook zo verder, maar je '+(D.gen?D.naam:'gekko')+' merkt het wel.','bad');
    $('#bKlaar').textContent = 'Toch verder';
    $('#uitleg').scrollIntoView({behavior:'smooth', block:'center'});
    return;
  }
  S._mistGezegd = false; save();
  if(eerste) stapKies(); else sluit();
}
function stapKies(){
  let h = D.gen ? `<h2>Stap 5: Kies je ${D.naam}</h2><p>${D.kiesTekst}</p><div class="big3">` : `<h2>Stap 5: Kies je baby-gekko</h2><p>${D.Naam}'s wonen alleen. Je kiest er dus één. Of het een jongen of een meisje is, kun je bij een baby nog niet zien. Dat wordt een verrassing!</p><div class="big3">`;
  for(const [k,m] of Object.entries(D.MORPHS)) h += `<button class="choice" data-k="${k}"><img src="${D.gen ? KEUZE[D.id].img.replace(/x(.)_[a-z]+/, (_,c)=>'x'+c+'_'+(c==='b'?'baby':c==='s'?'baby':(k==='bruin'?'bruin':'loop'))) : 'art/'+(isLP()?'lp_':'')+'b_'+k+'.webp'}" alt="" style="filter:${D.gen?(MORPH_FILTER[k]||''):''}"><b>${m.naam}</b><span>${m.tekst}</span></button>`;
  h += `</div><div id="uitleg"></div>`;
  dlg(h, {onclick: e => {
    const b = e.target.closest('.choice'); if(!b) return;
    S.morph = b.dataset.k;
    document.querySelectorAll('.choice').forEach(c=>c.classList.toggle('sel', c===b));
    $('#uitleg').innerHTML = (D.gen ? '' : expert(isLP() ? 'Baby\'s hebben brede strepen. Als ze groeien, worden de strepen stippen.' : 'Baby\'s hebben nog vale kleuren. Als ze groeien, worden de kleuren feller.') + leer('solitair') + (isLP()?leer('strepen'):'')) +
      `<p style="margin-top:12px"><b>Hoe heet je ${D.gen?D.naam:'gekko'}?</b></p><input class="namein" id="nm" maxlength="16" placeholder="Bedenk een naam" autocomplete="off" enterkeyhint="done">
       <div class="row"><button class="btn" id="bStart">Welkom thuis!</button></div>`;
    $('#nm').addEventListener('keydown', ev => { if(ev.key==='Enter' || ev.keyCode===13){ ev.preventDefault(); $('#nm').blur(); $('#bStart').click(); } });
    $('#bStart').onclick = () => {
      const n = $('#nm').value.trim(); if(!n){ $('#nm').focus(); toast('Bedenk eerst een naam!'); return; }
      S.naam = n.slice(0,16); S.t = {}; S.dagIdx = dagIndex(); if(!TEST && faseNu()==='avond') naarAvond(true); save(); render();
      dlg(`<h2>Welkom, ${esc(S.naam)}!</h2><p>${D.id==='tak' ? esc(S.naam)+' is nu '+S.gewicht.toFixed(1)+' cm lang. Zo klein als een stukje spaghetti!' : esc(S.naam)+' weegt nu '+S.gewicht.toFixed(1)+' gram. Dat is net zo zwaar als een paar paperclips.'}</p>
        ${expert((D.gen ? D.welkom : isLP() ? 'Overdag slaapt een luipaardgekko in zijn schuilplek, lekker warm onder de lamp. \'s Avonds wordt '+esc(S.naam)+' wakker en gaat op jacht: tijd voor insecten.' : 'Overdag slaapt een wimpergekko. \'s Avonds wordt '+esc(S.naam)+' wakker: tijd om te sproeien en te voeren.')+' Je mag zelf de dagen doorklikken met de knop onderaan. Maar let op: de echte klok loopt ook door. Kom je een paar dagen niet kijken, dan zorgt niemand voor '+(hij()==='zij'?'haar':'hem')+'!')}
        ${leer('nacht')}<div class="row"><button class="btn" onclick="sluit()">Oké!</button></div>`);
    };
  }});
}
function esc(s){ return String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }

// ---------- tekenen ----------
function gekkoSprite(pose){
  if(D.gen) return spriteX(pose);
  if(isLP()) return gekkoSpriteLP(pose);
  const m = S.morph;
  if(isBaby()) return `art/b_${m}.webp`;
  if(m==='flame'){
    if(S.ziek.vervel || S.vervelBezig) return 'art/z_vervel.webp';
    if(!S.staart) return 'art/z_staartloos.webp';
    if(S.ziek.droog || S.ziek.mager) return 'art/z_droog.webp';
  }
  return `art/g_${m}_${pose}.webp`;
}
function gekkoFilter(){
  if(D.gen) return filterX();
  if(isLP()) return gekkoFilterLP();
  const f = [];
  if(S.morph!=='flame' || isBaby()){
    if(S.ziek.vervel || S.vervelBezig) f.push('grayscale(.55) brightness(1.12)');
    if(S.ziek.droog || S.ziek.mager) f.push('saturate(.6) brightness(.92)');
  }
  if(isBaby()) f.push('saturate(.8)');
  return f.join(' ');
}
function gekkoBreedte(){ if(D.gen) return breedteX('loop'); if(isLP()) return gekkoBreedteLP(); return Math.max(105, 215*Math.cbrt(S.gewicht/45) * (isBaby()?1.05:1)); }

function plek(){
  if(D.gen) return plekX();
  if(isLP()) return plekLP();
  if(S.fase==='dag'){
    if(heeft('kurkbuis')) return {verstopt:true, hol:'kurkbuis', x:732+off('kurkbuis').dx, y:600+off('kurkbuis').dy};
    if(heeft('kokos')) return {verstopt:true, hol:'kokos', x:526+off('kokos').dx, y:600+off('kokos').dy};
    if(heeft('lego')) return {verstopt:true, hol:'lego', x:754+off('lego').dx, y:585+off('lego').dy};
    if(heeft('pothos')) return {pose:'rust', x:520+off('pothos').dx, y:628, flip:false, rot:0};
    if(heeft('bladeren')) return {pose:'rust', x:630+off('bladeren').dx, y:636, flip:false, rot:0};
    return {pose:'rust', x:700, y:630, flip:false, rot:0};
  }
  const w = gekkoBreedte();
  if(jaagt()){ const p = prooiPlek(); return p.y < 400 ? {pose:'loop', x:598+off('kurktak').dx, y:452+off('kurktak').dy - w*.12, flip:true, rot:-33} : {pose:'loop', x:p.x + w*.7, y:628, flip:false, rot:0}; }
  const eten = ((S.bakje && !S.bakje.schimmel) || S.t.insect) && S.t.eetMoment && (!S.t.eetTijd || Date.now()-S.t.eetTijd < 40000);
  if(eten){
    if(heeft('voerrichel')) return {pose:'lik', x:566 + off('voerrichel').dx + gekkoBreedte()*.47, y:206 + off('voerrichel').dy - gekkoBreedte()*.08, flip:false, rot:0};
    return {pose:'lik', x:700, y:628, flip:false, rot:0};
  }
  const slot = (S.dag*3 + Math.floor(Date.now()/30000)) % 4;
  if(slot===2) return {pose:'voor', x:650, y:618, flip:false, rot:0};
  const ok = off('kurktak'), ob = off('bamboe'), ol = off('liaan');
  if(slot===3) return heeft('kurktak') ? {pose:'lik', x:598+ok.dx, y:452+ok.dy - w*.12, flip:true, rot:-33} : {pose:'lik', x:700, y:628, flip:false, rot:0};
  if(heeft('kurktak') && (slot===0 || !heeft('bamboe'))) return {pose:'loop', x:598+ok.dx, y:452+ok.dy - w*.12, flip:true, rot:-33};
  if(heeft('bamboe')) return {pose:'loop', x:772+ob.dx, y:272+ob.dy - w*.12, flip:true, rot:-39};
  if(heeft('liaan')) return {pose:'loop', x:840+ol.dx, y:300+ol.dy, flip:false, rot:-70};
  return {pose:'loop', x:720, y:628, flip:false, rot:0};
}

let gekPos = null;
function render(){
  if(!S) return;
  const sc = $('#scene');
  renderMeters(); renderActs();
  bepaalUitsnede();
  const nacht = S.fase==='avond';
  const donker = nacht ? 'filter:brightness(.42) saturate(.7) hue-rotate(8deg);' : '';
  const sc0 = D.gen ? {bg:D.bg, W:864, H:1152} : SCENE[D.id];
  let h = `<img class="bgimg" src="${sc0.bg}" style="width:${sc0.W/CW*100}%;left:${-CX0/CW*100}%;top:${-CY0/CH*100}%;${donker}" alt="">`;
  h += D.gen ? sceneX(nacht, donker) : isLP() ? sceneLP(nacht, donker) : sceneWimper(nacht, donker);
  h += `<div class="mist" id="mist"></div>`;
  sc.innerHTML = zoomLaag(h, nacht) + `<div class="hint">${hint()}</div>`;
  fitScene();
  // gekko loopt rustig naar zijn nieuwe plek
  const g = sc.querySelector('.gek');
  if(g){
    const nl = g.style.left, nt = g.style.top;
    if(gekPos && gekPos.soort===D.id && (gekPos.l!==nl || gekPos.t!==nt)){ g.style.transition='none'; g.style.left=gekPos.l; g.style.top=gekPos.t; g.getBoundingClientRect(); g.style.transition=''; g.style.left=nl; g.style.top=nt; }
    gekPos = {l:nl, t:nt, soort:D.id};
  } else gekPos = null;

  $('#bWissel').hidden = !S.naam;
  $('#cNaam').textContent = S.naam ? `${D.em||'🦎'} ${S.naam}` : 'Nieuw terrarium';
  $('#cDag').textContent = `Dag ${S.dag} ${S.fase==='dag'?'☀️':'🌙'}`; $('#cDag').title = S.fase==='dag'?'overdag':'avond';
  renderMeters(); renderActs();
  $('#bVolgende').textContent = S.fase==='dag' ? '🌙  Het wordt avond' : `😴  Slapen gaan → dag ${S.dag+1}`;
  $('#bVolgende').disabled = !S.naam; $('#bVolgende').classList.toggle('ghost', S.fase==='dag');
  $('#klok').textContent = `⏰ De echte klok loopt ook door. Kom elke dag even kijken, anders mist ${S.naam||'je '+D.naam} ${D.id==='tak'?'haar':'zijn'} verzorging!`;
}
function sceneWimper(nacht, donker){
  let h = '';
  const b = D.BODEMS[S.bodem];
  if(b.kleur) h += `<div class="soil" style="left:${pctX(438)};top:${pctY(552)};width:${pctW(472)};height:${pctH(100)};${donker}background:${b.kleur}${S.bodem==='zand'?';background-image:radial-gradient(#c9ab70 1px,transparent 1.5px);background-size:6px 6px':''}"></div>`;
  const it = id => itemHtml(id, donker);
  for(const id of D.ITEM_VOLGORDE) if(heeft(id) && D.ITEMS[id].laag==='achter') h += it(id);
  // voer in het bakje
  if(S.bakje){
    const ov = off('voerrichel'), bx = heeft('voerrichel') ? 543+ov.dx : 690, by = heeft('voerrichel') ? 216+ov.dy : 640;
    const kleur = S.bakje.schimmel ? '#8a9a6a' : S.bakje.soort==='insect' ? '#b88a4a' : '#e59a3a';
    h += `<div style="position:absolute;left:${pctX(bx-14)};top:${pctY(by-5)};width:${pctW(28)};height:${pctH(10)};border-radius:50%;${donker}background:${kleur};box-shadow:inset 0 2px 3px rgba(0,0,0,.25)"></div>`;
  }
  if(S.naam) h += gekkoHtml(plek(), nacht);
  h += insectHtml(donker);
  const itd = id => itemHtml(id, donker);
  for(const id of D.ITEM_VOLGORDE) if(heeft(id) && D.ITEMS[id].laag==='voor') h += itd(id);
  S.poep.forEach(pp => h += `<div class="poep" style="left:${pctX(pp[0])};top:${pctY(pp[1])};${donker}"></div>`);
  for(let i=0;i<S.eitjes;i++) h += `<div class="ei" style="left:${pctX(588+i*16)};top:${pctY(596)};${donker}"></div>`;
  h += `<img src="art/fr_bar.webp" style="left:${pctX(416)};top:${pctY(474)};width:${pctW(512)};${donker}" alt="">`;
  h += `<img src="art/fr_onder.webp" style="left:${pctX(412)};top:${pctY(644)};width:${pctW(520)};${donker}" alt="">`;
  if(nacht && heeft('lamp')) h += `<div style="position:absolute;left:${pctX(380)};top:${pctY(40)};width:${pctW(200)};height:${pctH(200)};background:radial-gradient(circle,rgba(190,170,255,.45),transparent 65%);pointer-events:none"></div>`;
  return h;
}
function bepaalUitsnede(){
  const box = document.querySelector('.scenebox'); if(!box) return;
  const r = box.getBoundingClientRect(); if(!r.height || !r.width) return;
  if(D.gen) return uitsnedeX(r);
  if(isLP()){ CX0 = 56; CW = 756; CH = Math.round(clamp(CW*r.height/r.width, 560, 950)); CY0 = 1010 - CH; return; }
  CY0 = 0; CH = 756;
  CW = Math.round(clamp(756*r.width/r.height, 580, 744)); CX0 = Math.round(672 - CW/2);
}
function fitScene(){
  const box = document.querySelector('.scenebox'), sc = $('#scene'); if(!box) return;
  const r = box.getBoundingClientRect(); if(!r.height) return;
  const w = Math.floor(Math.min(r.width, r.height*CW/CH));
  sc.style.width = w+'px'; sc.style.height = Math.floor(w*CH/CW)+'px';
}
let rsT; addEventListener('resize', () => { clearTimeout(rsT); rsT = setTimeout(render, 120); });
function temp(){ return S.fase==='dag' ? S.tempDag : S.tempNacht; }
function renderMeters(){
  if(D.gen) return metersX();
  if(isLP()) return renderMetersLP();
  let h = '';
  if(heeft('meter')){
    const t = temp(), v = Math.round(S.luchtvocht);
    const tc = (t>28||t<16)?'bad':(t>26||t<18)?'warn':'';
    const vc = v<40?'bad':v<50?'warn':'';
    h += `<div class="meter ${tc}">🌡️ ${t} °C</div><div class="meter ${vc}">💧 ${v}%</div>`;
  } else h += `<div class="meter warn">🌡️ ?? <small>geen meter</small></div>`;
  const water = S.waterDag===S.dag;
  h += `<div class="meter ${water?'':'warn'}">🥣 water ${water?'vers':'oud'}</div>`;
  if(S.bakje) h += `<div class="meter ${S.bakje.schimmel?'bad':''}">🍽️ ${S.bakje.schimmel?'beschimmeld!':'voer klaar'}</div>`;
  const laatste = S.log[S.log.length-1];
  h += `<div class="meter">⚖️ ${laatste.g.toFixed(1)} g <small>dag ${laatste.dag}</small></div>`;
  $('#meters').innerHTML = h;
}
const ACTS = [
  ['sproei','Sproeien','art/s_spuit.webp'], ['voer','Voer maken','art/s_papje.webp'], ['insect','Insecten','art/s_meelwormen.webp'],
  ['water','Water','art/i_waterbak.webp'], ['schoon','Schoon- maken','🧽'], ['weeg','Wegen','art/s_weegschaal.webp'],
  ['kijk','Bekijken','🔍'], ['hand','Op je hand','✋'], ['inricht','Inrichten','art/i_kurktak.webp'], ['vet','Dieren- arts','🩺']
];
function renderActs(){
  const done = D.gen ? doneX() : {mos:S.t.mos, sproei:S.t.sproei, voer:S.t.gevoerd, insect:S.t.insect, water:S.waterDag===S.dag, schoon:S.t.schoon, weeg:S.t.weeg};
  $('#acts').innerHTML = (D.ACTS || (isLP()?ACTS_LP:ACTS)).map(([id,naam,ic]) => `<button class="act ${done[id]?'done':''}" data-a="${id}">${ic.startsWith('art')?`<img src="${ic}" alt="">`:`<span class="em">${ic}</span>`}<span>${naam.replace('- ','')}</span></button>`).join('');
}
function hint(){
  if(D.gen) return hintX();
  if(isLP()) return hintLP();
  const n = esc(S.naam||'je gekko');
  if(!S.naam) return 'Richt eerst het terrarium in.';
  const z = Object.keys(S.ziek);
  if(z.length && !Object.values(S.ziek).every(x=>x.beh)) return `${n} ziet er niet goed uit. ${D.ZIEKTES[z[0]].teken}`;
  if(S.vervelBezig) return `${n} is aan het vervellen. Zorg dat het vochtig genoeg is!`;
  if(S.fase==='dag'){
    if(S.poep.length) return 'Er ligt poep. Even opruimen?';
    if(S.bakje && S.bakje.schimmel) return 'Het voer in het bakje is beschimmeld!';
    if(S.bakVies && !S.bakje) return 'Het voerbakje is vies. Even afwassen bij Schoonmaken?';
    const sh = schoonHint(); if(sh) return sh;
    if(S.waterDag!==S.dag && heeft('waterbak')) return 'Het water is van gisteren. Ververs het even.';
    if(S.dag - (S.log[S.log.length-1].dag) >= 7) return `Al een week niet gewogen. Hoe zwaar is ${n} nu?`;
    return (heeft('kurkbuis') ? `${n} slaapt in de kurkbuis.` : heeft('kokos') ? `${n} slaapt in het kokoshuisje.` : heeft('lego') ? `${n} slaapt in het Lego-huisje.` : `${n} slaapt.`) + ' Niks te doen? Tik op ❓ en test wat je weet!';
  }
  if(!S.t.sproei) return `Het is avond. ${n} wordt wakker. Tijd om te sproeien!`;
  if(!S.bakje && !S.t.gevoerd && voerDag()) return `${n} heeft honger. Maak voer klaar!`;
  if(S.t.eetMoment) return `${n} likt aan het voer. Smakelijk!`;
  return `${n} klimt rond en verkent het terrarium. Tik op ❓ voor een uitdaging!`;
}
function voerDag(){ if(isLP()) return voerDagLP(); return isBaby() || S.gewicht < 20 || (S.dag - (S.laatsteVoer||0)) >= 2; }

// ---------- acties ----------
$('#acts').addEventListener('click', e => { const b = e.target.closest('.act'); if(b) actie(b.dataset.a); });
$('#bVolgende').onclick = volgende;
$('#bBoek').onclick = () => boek('weetjes');
$('#bVraag').onclick = () => uitdaging();
$('#bMenu').onclick = () => dlg(`<h2>Menu</h2><div class="row"><button class="btn ghost" onclick="naamWijzigen()">✏️ Naam veranderen</button></div><div class="row"><button class="btn ghost" onclick="sluit();show('sStart');initStart()">Naar het beginscherm</button><button class="btn" onclick="sluit()">Verder spelen</button></div>`);
function naamWijzigen(){
  if(!S || !S.naam) return;
  dlg(`<h2>Naam veranderen ✏️</h2><p>Hoe moet je ${D.gen?D.naam:'gekko'} voortaan heten?</p>
    <input class="namein" id="nm2" maxlength="16" value="${esc(S.naam)}" autocomplete="off" enterkeyhint="done">
    <div class="row"><button class="btn ghost" onclick="sluit()">Laat maar</button><button class="btn" id="bNm2">Opslaan</button></div>`);
  const inp = $('#nm2'), ok = () => {
    const n = inp.value.trim(); if(!n){ inp.focus(); toast('Bedenk eerst een naam!'); return; }
    const oud = S.naam; S.naam = n; save(); sluit(); render();
    if(n !== oud) toast(`${oud} heet nu ${n}!`);
  };
  inp.addEventListener('keydown', ev => { if(ev.key==='Enter' || ev.keyCode===13){ ev.preventDefault(); inp.blur(); ok(); } });
  $('#bNm2').onclick = ok;
  setTimeout(() => { inp.focus(); inp.select(); }, 50);
}
$('#dlg').addEventListener('click', e => { if(e.target.id==='dlg' && S && S.naam) sluit(); });

function actie(a){
  if(!S.naam && a!=='inricht') return;
  if(D.gen) return actieX(a);
  ({mos:mosNat, sproei, voer:voerMaken, insect:insecten, water:waterVerversen, schoon:schoonmaken, weeg:wegen, kijk:bekijken, hand:opHand, inricht:()=>stapInrichten(false), vet:dierenarts})[a]();
}
function sproei(){
  const m = $('#mist'); if(m){ m.classList.add('on'); setTimeout(()=>m.classList.remove('on'), 1200); }
  S.stats.sproei++;
  if(S.fase==='dag'){
    S.t.sproeiDag = (S.t.sproeiDag||0)+1; S.luchtvocht = clamp(S.luchtvocht+15,0,95);
    toast(`Overdag sproeien kan, maar ${S.naam} slaapt. 's Avonds drinkt ${hij()} de druppels.`);
  } else {
    S.t.sproei = (S.t.sproei||0)+1;
    S.luchtvocht = clamp(S.luchtvocht + (S.t.sproei>2?8:22), 0, 97);
    let extra = '';
    if(S.t.sproei===1){ extra = leer('sproeien') || (heeft('meter')&&!S.weetjes.vocht ? leer('vocht') : ''); }
    if(S.t.sproei>3) toast('Nu is het wel heel nat. Het moet ook weer kunnen opdrogen!');
    else if(extra){ save(); render(); return dlg(`<h2>Pssst pssst 💦</h2><p>${esc(S.naam)} likt de druppels van de blaadjes.</p>${extra}<div class="row"><button class="btn" onclick="sluit()">Oké</button></div>`); }
    else toast(`Pssst! ${S.naam} likt de druppels van de blaadjes.`);
  }
  save(); render();
}
function voerMaken(){
  if(S.bakje && !S.bakje.schimmel && S.bakje.dag===S.dag) return toast('Er staat al vers voer klaar.');
  const doel = isBaby() ? 1 : 2;
  let p = 0, w = 0;
  const teken = () => {
    const r = p ? w/p : 0;
    let oordeel = '', f = '';
    if(!p && !w) oordeel = 'Doe er poeder en water in. Op de pot staat: <b>1 schepje poeder op 2 schepjes water</b>.';
    else if(!p) oordeel = 'Alleen water? Dan is het geen voer!', f='opacity(.3)';
    else if(r < 2) oordeel = 'Te dik, als koekdeeg. Er moet meer water bij.', f='saturate(1.3) brightness(.8)';
    else if(r > 2) oordeel = 'Te dun, als soep. Er moet meer poeder bij.', f='saturate(.6) brightness(1.15)';
    else oordeel = p>doel*2 ? 'Goed gemengd, maar wel heel veel. Een '+(isBaby()?'baby':'gekko')+' eet maar een klein beetje.' : 'Perfect! Dik als ketchup.';
    $('#mixUit').innerHTML = expert(oordeel, r===2&&p?'good':'');
    $('#mixImg').style.filter = f; $('#cp').textContent = p; $('#cw').textContent = w;
    $('#bOp').disabled = !p;
  };
  dlg(`<h2>Voer maken</h2><p class="small">${isBaby()?'Een baby eet elke dag.':'Een grotere gekko eet om de dag.'} Hoeveel schepjes heb je nodig?</p>
    <div class="mix">
      <div class="stack"><img src="art/s_poeder.webp" alt=""><b>Poeder</b><div class="cnt" id="cp">0</div><div class="pm"><button data-d="p-">−</button><button data-d="p+">+</button></div></div>
      <div class="stack"><img id="mixImg" src="art/s_papje.webp" alt=""></div>
      <div class="stack"><img src="art/s_spuit.webp" alt="" style="height:70px"><b>Water</b><div class="cnt" id="cw">0</div><div class="pm"><button data-d="w-">−</button><button data-d="w+">+</button></div></div>
    </div><div id="mixUit"></div>
    <div class="row"><button class="btn ghost" onclick="sluit()">Stoppen</button><button class="btn" id="bOp">In het voerbakje</button></div>`,
    {onclick: e => {
      const d = e.target.dataset.d;
      if(d){ if(d==='p+')p=Math.min(p+1,6); if(d==='p-')p=Math.max(p-1,0); if(d==='w+')w=Math.min(w+1,12); if(d==='w-')w=Math.max(w-1,0); teken(); }
      if(e.target.id==='bOp'){
        const goed = w===2*p;
        if(S.bakVies) S.t.viesGevoerd = true;
        S.bakje = {soort:'papje', goed, dag:S.dag, schimmel:false, teveel:p>doel*2};
        S.stats.voer++; S.t.gevoerd = true;
        let extra = (S.t.viesGevoerd ? expert('Let op: het bakje was nog vies van de vorige keer. Was het eerst af, anders groeien er bacteriën in het voer.','bad') : '') + leer('poeder');
        if(!heeft('voerrichel')) extra += expert('Je hebt geen voerrichel. Het bakje staat nu op de bodem. Wimpergekko\'s eten liever hoog.');
        if(S.fase==='avond'){ S.t.eetMoment = true; S.t.eetTijd = Date.now(); }
        save(); render();
        dlg(`<h2>${goed?'Smakelijk!':'Hmm…'}</h2><p>${goed?'Het voer staat klaar.':'Het voer staat klaar, maar het is niet goed gemengd. Misschien eet '+hij()+' er minder van.'} ${S.fase==='dag'?esc(S.naam)+' eet pas als het donker is.':''}</p>${extra}<div class="row"><button class="btn" onclick="sluit()">Oké</button></div>`);
      }
    }});
  teken();
}
function insecten(){
  if(isLP()) return insectenLP();
  let soort = null, kalk = false;
  const teken = () => {
    document.querySelectorAll('.choice[data-s]').forEach(c=>c.classList.toggle('sel', c.dataset.s===soort));
    $('#kalkB').classList.toggle('sel', kalk);
    $('#bGeef').disabled = !soort;
  };
  const deze = S.w.insecten;
  dlg(`<h2>Insecten geven</h2><p class="small">Dit is een keuze. Compleet poedervoer is ook genoeg. Deze week al ${deze}x insecten gegeven.</p>
    <div class="choices">
      <button class="choice" data-s="meelwormen"><img src="art/s_meelwormen.webp" alt=""><div><b>Meelwormen</b><span>Makkelijk, maar vet. Met mate.</span></div></button>
      <button class="choice" data-s="krekels"><img src="art/s_krekels.webp" alt=""><div><b>Krekels</b><span>Springen rond, de gekko moet jagen.</span></div></button>
      <button class="choice" id="kalkB"><img src="art/s_kalk.webp" alt=""><div><b>Bestuiven met kalk</b><span>Tik om aan of uit te zetten.</span></div></button>
    </div><div id="insUit"></div>
    <div class="row"><button class="btn ghost" onclick="sluit()">Toch niet</button><button class="btn" id="bGeef">Geven</button></div>`,
    {onclick: e => {
      const c = e.target.closest('.choice');
      if(c && c.dataset.s){ soort = c.dataset.s; teken(); return; }
      if(c && c.id==='kalkB'){ kalk = !kalk; teken(); return; }
      if(e.target.id==='bGeef'){
        S.t.insect = {soort, kalk, tijd: S.fase==='avond' ? Date.now() : 0, over: soort==='krekels' && kans(.3)}; S.w.insecten++; S.stats.insect++;
        let txt = '';
        if(S.fase==='dag') txt += `<p>${esc(S.naam)} slaapt. ${soort==='krekels'?'De krekels kruipen nu door het terrarium en houden '+hem()+' wakker.':'De meelwormen kruipen in de bodem weg.'}</p>`;
        else { S.t.eetMoment = true; S.t.eetTijd = Date.now(); txt += `<p>Kijk! ${esc(S.naam)} ziet de ${soort==='krekels'?'krekels':'meelwormen'} bewegen…</p>`; }
        if(S.fase==='dag') S.stress = clamp(S.stress+8,0,100);
        if(!kalk) txt += expert('Zonder kalk missen de botten belangrijke stoffen. Bestuif insecten altijd met kalk.','bad');
        if(S.w.insecten>2) txt += expert('Dit is al de '+S.w.insecten+'e keer deze week. 1 of 2 keer is genoeg.','bad');
        txt += leer('insecten') || (soort==='meelwormen' ? leer('meelworm') : leer('kalk'));
        save(); render();
        const av = S.fase==='avond';
        dlg(`<h2>Insecten</h2>${txt}<div class="row"><button class="btn" id="bKijk">${av?'Kijken!':'Oké'}</button></div>`,
          {onclick: e2 => { if(e2.target.id==='bKijk'){ sluit(); if(av) jaagStart(); } }});
      }
    }});
  teken();
}
function waterVerversen(){
  if(!heeftWater()) return dlg(`<h2>Geen waterbakje</h2>${expert('Je hebt nog geen waterbakje in het terrarium. Zet er eentje in via Inrichten.','bad')}<div class="row"><button class="btn" onclick="sluit()">Oké</button></div>`);
  if(S.waterDag===S.dag) return toast('Het water is al vers.');
  S.waterDag = S.dag; save(); render();
  if(sinds('waterSchoon')>=7) toast('Vers water! Maar er zit een glibberig laagje in de bak. Was hem af bij Schoonmaken.');
  else toast('Vers water! 💧');
}
function schoonmaken(){
  const b = S.bakje, oud = b && (b.schimmel || b.dag < S.dag);
  const dagenGroot = S.dag - S.grootSchoon;
  let h = `<h2>Schoonmaken</h2><div class="choices">`;
  h += `<button class="choice" data-k="poep" ${S.poep.length?'':'disabled style="opacity:.5"'}><div class="em">💩</div><div><b>Poep weghalen</b><span>${S.poep.length?S.poep.length+' keer gevonden':'Geen poep te zien'}</span></div></button>`;
  if(S.t.insect && S.t.insect.over && !jaagt()) h += `<button class="choice" data-k="krekel"><div class="em">🦗</div><div><b>Overgebleven krekel weghalen</b><span>Er loopt er nog een rond</span></div></button>`;
  if(!isLP() || heeft('voerbak')) h += `<button class="choice" data-k="bakje" ${b||S.bakVies?'':'disabled style="opacity:.5"'}><div class="em">🍽️</div><div><b>Voerbakje leegmaken en afwassen</b><span>${b ? (oud?'Er zit oud voer in':'Er zit nog vers voer in') : S.bakVies ? 'Het bakje is vies van de vorige keer' : 'Het bakje is schoon'}</span></div></button>`;
  if(S.eitjes) h += `<button class="choice" data-k="ei"><div class="em">🥚</div><div><b>Eitjes weghalen</b><span>${S.eitjes} eitjes in de ${isLP()?'vochtige schuilplaats':'legbak'}</span></div></button>`;
  if(heeftWater()){ const d = sinds('waterSchoon'); h += `<button class="choice" data-k="water"><div class="em">🥣</div><div><b>Waterbak afwassen</b><span>${d>=7?'Er zit een glibberig laagje in! ('+d+' dagen)':'Laatste keer '+d+' dagen geleden'}</span></div></button>`; }
  if(heeft(mosItem())){ const d = sinds('mosSchoon'); h += `<button class="choice" data-k="mos"><div class="em">🌿</div><div><b>Mos verversen</b><span>${d>30?'Het mos ruikt muf en schimmelt!':'Laatste keer '+d+' dagen geleden'}</span></div></button>`; }
  if(heeft('lego')){ const d = sinds('legoSchoon'); h += `<button class="choice" data-k="lego"><div class="em">🧱</div><div><b>Lego-huisje afwassen</b><span>${d>=7?'Er zit vuil in de randjes! ('+d+' dagen)':'Laatste keer '+d+' dagen geleden'}</span></div></button>`; }
  h += `<button class="choice" data-k="groot"><div class="em">🧽</div><div><b>Grote schoonmaak</b><span>${dagenGroot>=30?'Het is tijd: al '+dagenGroot+' dagen geleden!':'Laatste keer '+dagenGroot+' dagen geleden'}</span></div></button>`;
  h += `</div><div id="sUit"></div><div class="row"><button class="btn" onclick="sluit()">Klaar</button></div>`;
  dlg(h, {onclick: e => {
    const c = e.target.closest('.choice'); if(!c || c.disabled) return;
    const k = c.dataset.k; let uit = '';
    if(k==='poep'){ S.poep = []; S.t.schoon = true; S.stats.schoon++; uit = expert('Opgeruimd! Netjes.','good') + leer('schoon'); }
    if(k==='bakje'){
      const wasVies = S.bakVies || oud;
      S.bakje = null; S.t.eetMoment = false; S.bakVies = false; S.t.afgewassen = true;
      uit = expert(b && !oud ? 'Het bakje is leeg en schoon. Er zat nog vers voer in!' : wasVies ? 'Goed zo! Het bakje is afgewassen met heet water en goed afgespoeld. Op een vies bakje groeien bacteriën en schimmel.' : 'Het bakje is weer schoon.', wasVies?'good':'') + (oud?leer('schimmel'):'') + leer('afwas');
    }
    if(k==='krekel'){ S.t.insect.over = false; uit = expert('Goed zo! Een krekel die blijft rondlopen kan \'s nachts aan een slapende gekko knabbelen.','good') + leer('krekels'); }
    if(k==='ei'){ S.eitjes = 0; uit = expert('De eitjes zijn weg. Er zat geen baby in, want er is geen mannetje.','good') + leer('eieren'); }
    if(k==='water'){ const d = sinds('waterSchoon'); S.waterSchoon = S.dag; S.waterDag = S.dag; S.t.schoon = true;
      uit = expert(d>=7 ? 'Goed zo! Het glibberige laagje is weg. Dat zijn bacteriën. Ververs het water elke dag en was de bak elke week af.' : 'De waterbak is schoon en er zit vers water in.', 'good') + leer('waterbak'); }
    if(k==='mos'){ const d = sinds('mosSchoon'); S.mosSchoon = S.dag; S.mos = 100; S.t.schoon = true;
      uit = expert(d>30 ? 'Goed zo! Het oude mos was gaan schimmelen. Nu ligt er vers, nat mos.' : 'Vers mos erin. Dat hoeft maar ongeveer eens per maand.', d>30?'good':'') + leer('mosvers'); }
    if(k==='lego'){ const d = sinds('legoSchoon'); S.legoSchoon = S.dag; S.t.schoon = true;
      uit = expert(d>=7 ? 'Goed zo! Met een oud tandenborsteltje en heet water haal je het vuil uit de randjes. Dit moet elke week.' : 'Het Lego-huisje is weer schoon.', 'good') + leer('lego'); }
    if(k==='groot'){ S.grootSchoon = S.dag; S.waterSchoon = S.dag; S.legoSchoon = S.dag; S.mosSchoon = S.dag; S.poep = []; S.schoon = 100; S.t.schoon = true; S.stress = clamp(S.stress+6,0,100); S.stats.schoon++;
      uit = expert(dagenGroot>=30?'Alles blinkt weer! Een grote schoonmaak geeft wel even wat onrust.':'Alles is schoon. Dit hoeft maar eens per maand, want het geeft onrust.', dagenGroot>=30?'good':''); }
    uit += leer('handen');
    c.disabled = true; c.style.opacity = .5; $('#sUit').innerHTML = uit; save(); render();
  }});
}
function wegen(){
  S.stats.weeg++; S.t.weeg = true;
  const g = Math.round(S.gewicht*10)/10;
  const vorige = S.log[S.log.length-1];
  if(vorige.dag===S.dag) vorige.g = g; else S.log.push({dag:S.dag, g});
  if(S.fase==='dag') S.stress = clamp(S.stress+4,0,100);
  const verschil = vorige.dag!==S.dag ? g - vorige.g : 0;
  const zin = vorige.dag===S.dag ? '' : verschil>0.05 ? `Dat is <b>${verschil.toFixed(1)} gram meer</b> dan op dag ${vorige.dag}.` : verschil < -0.05 ? `Dat is <b>${(-verschil).toFixed(1)} gram minder</b> dan op dag ${vorige.dag}. Let op!` : `Net zo zwaar als op dag ${vorige.dag}.`;
  save(); render();
  dlg(`<h2>Wegen ⚖️</h2><div style="position:relative;text-align:center"><img src="art/s_weegschaal.webp" alt="" style="width:60%"><div style="position:absolute;left:0;right:0;bottom:16%;font-size:38px;font-weight:900">${g.toFixed(1)} g</div></div>
    <p>${esc(S.naam)} weegt <b>${g.toFixed(1)} gram</b>. ${zin}</p>${leer('wegen')}${S.gewicht>=D.sexG&&!S.sexBekend?expert('Weet je wat? Nu '+hij()+' groter is, kun je misschien zien of het een jongen of een meisje is. Kijk met het vergrootglas naar de onderkant!'):''}
    <div class="row"><button class="btn ghost" onclick="boek('groei')">Groeilijn bekijken</button><button class="btn" onclick="sluit()">Oké</button></div>`);
}
function bekijken(){
  const z = Object.keys(S.ziek);
  const zichtbaar = S.fase==='avond' || plek().verstopt !== true;
  let obs = [];
  if(!zichtbaar) obs.push(`${esc(S.naam)} slaapt in ${zijn()} schuilplek. Je ziet alleen een stukje staart.`);
  z.forEach(k => obs.push(D.ZIEKTES[k].teken + (S.ziek[k].beh?' (wordt behandeld)':'')));
  if(S.vervelBezig) obs.push('De huid ziet er grijs en dof uit: '+hij()+' gaat vervellen.');
  if(isLP()){
    if(S.staart===false) obs.push(`${esc(S.naam)} heeft geen staart. Er groeit een nieuwe, dat duurt een paar weken.`);
    else if(S.staart==='nieuw') obs.push('De nieuwe staart is korter en dikker, zonder het oude patroon.');
    if(S.verzadigd < 40) obs.push('Een dunne staart. Daar zit '+zijn()+' voorraad vet. Heeft '+hij()+' genoeg gegeten?');
    else if(!isBaby() && S.verzadigd >= 70 && S.staart===true) obs.push('Een mooie dikke staart: '+hij()+' is goed gevoerd!');
  } else {
    if(!S.staart) obs.push(`${esc(S.naam)} heeft geen staart meer. ${hij()==='zij'?'Ze':'Hij'} is wel gezond.`);
    if(S.verzadigd < 40) obs.push('Een dun buikje. Heeft '+hij()+' genoeg gegeten?');
  }
  obs.push(`${hij()==='zij'?'Ze':'Hij'} is ${tamTekst()}.`);
  if(S.stress > 60) obs.push('Hij schrikt snel en verstopt zich veel. Te veel onrust?');
  if(!z.length && S.verzadigd>=40 && S.stress<=60) obs.push('Heldere ogen, mooie huid. '+(isBaby()?'Nog een echte baby!':isVolw()?'Een prachtige volwassen gekko!':'Lekker aan het groeien.'));
  dlg(`<h2>Bekijken 🔍</h2><img class="belly" src="${gekkoSprite('voor')}" alt="" style="max-height:34vh;filter:${gekkoFilter()}">
    <ul>${obs.map(o=>'<li>'+o+'</li>').join('')}</ul>${leer('oogleden') || (isLP()?leer('vetstaart'):'')}
    <div class="row"><button class="btn ghost" id="bOnder">Onderkant bekijken</button><button class="btn" onclick="sluit()">Klaar</button></div>`,
    {onclick: e => { if(e.target.id==='bOnder') onderkant(); }});
}
function onderkant(){
  const ok = `art/${isLP()?'lp_':''}o_${S.sex}.webp`;
  if(S.gewicht < D.sexG){
    return dlg(`<h2>Onderkant</h2><p>${esc(S.naam)} hangt tegen het glas. Je ziet de buik, maar ${hij()} is nog te klein om te zien of het een jongen of meisje is.</p>${expert('Wacht tot '+hij()+' ongeveer '+D.sexG+' gram weegt. Dan wordt het zichtbaar.')}${leer('geslacht')}<div class="row"><button class="btn" onclick="sluit()">Oké</button></div>`);
  }
  if(S.sexBekend){
    return dlg(`<h2>Onderkant</h2><img class="belly" src="${ok}" alt=""><p>${esc(S.naam)} is een <b>${S.sex==='man'?'mannetje':'vrouwtje'}</b>.</p><div class="row"><button class="btn" onclick="sluit()">Oké</button></div>`);
  }
  dlg(`<h2>Jongen of meisje?</h2><img class="belly" src="${ok}" alt="">
    <p>Kijk goed naar de plek onder de achterpootjes. Zie je twee bultjes en een V van stipjes? Of is het glad?</p>
    <div class="row"><button class="btn" data-g="man">Mannetje</button><button class="btn" data-g="vrouw">Vrouwtje</button></div><div id="gUit"></div>`,
    {onclick: e => {
      const g = e.target.dataset.g; if(!g) return;
      S.sexBekend = true; save();
      const goed = g===S.sex;
      $('#gUit').innerHTML = expert((goed?'Goed gezien! ':'Bijna! ') + `${esc(S.naam)} is een <b>${S.sex==='man'?'mannetje':'vrouwtje'}</b>. ` + (S.sex==='man'?'Je ziet de bultjes en de V van stipjes.':'De onderkant is glad. Een vrouwtje kan later eitjes leggen, ook zonder mannetje. Zorg voor een '+(isLP()?'vochtige schuilplaats!':'legbak!')), 'good') + leer('geslacht') + `<div class="row"><button class="btn" onclick="sluit()">Hoera!</button></div>`;
      document.querySelectorAll('[data-g]').forEach(b=>b.disabled=true); render();
    }});
}
function dierenarts(){
  const z = Object.keys(S.ziek);
  S.stats.vet++;
  const bg = `<div class="vet"><img class="bg" src="art/bg_dierenarts.webp" alt=""><img class="g" src="${gekkoSprite('rust')}" style="filter:${gekkoFilter()}" alt=""></div>`;
  let h = `<h2>Bij de dierenarts 🩺</h2>${bg}`;
  if(!z.length){
    h += expert(`De dierenarts kijkt ${esc(S.naam)} goed na. "Gezond! ${hij()==='zij'?'Ze':'Hij'} weegt ${S.gewicht.toFixed(1)} gram. Ga zo door."`,'good') + leer('dierenarts') + leer('leeftijd');
  } else {
    z.forEach(k => { const d = D.ZIEKTES[k]; S.ziek[k].beh = true;
      if(!S.stats.ziektes.includes(d.naam)) S.stats.ziektes.push(d.naam);
      h += `<div class="expert bad"><div class="av">🩺</div><div><b>${d.naam}</b><br>Wat je ziet: ${d.teken}<br>Hoe komt het: ${d.oorzaak}<br><b>Wat helpt:</b> ${d.help}</div></div>`; });
    h += expert('De dierenarts helpt. Maar jij moet thuis de oorzaak oplossen, anders komt het terug.');
    if(S.ziek.slapstaart) h += leer('slapstaart');
    if(S.ziek.rachitis) h += leer('kalk');
    if(S.ziek.vervel) h += leer('vervellen');
  }
  save(); render();
  dlg(h + `<div class="row"><button class="btn" onclick="sluit()">Naar huis</button></div>`);
}

// ---------- tijd ----------
// Echte tijd: een speeldag loopt van 7:00 tot 7:00. Overdag 7:00-17:00, avond en nacht 17:00-7:00.
const TEST = /[?&]test\b/.test(location.search);
const AVOND = 17, OCHTEND = 7;
function dagIndex(d = new Date()){ const x = new Date(d.getTime() - OCHTEND*3600e3); return Math.round(Date.UTC(x.getFullYear(), x.getMonth(), x.getDate())/864e5); }
function faseNu(d = new Date()){ const h = d.getHours(); return (h>=OCHTEND && h<AVOND) ? 'dag' : 'avond'; }
function naarAvond(stil){
  S.fase = 'avond';
  S.luchtvocht = clamp(S.luchtvocht - 4, 25, 97);
  if(S.bakje && !S.bakje.schimmel){ S.t.eetMoment = true; S.t.eetTijd = Date.now(); }
  if(stil) return;
  save(); render();
  if(!S.weetjes.temp && heeft('meter')) dlg(`<h2>Het is avond 🌙</h2><p>${esc(S.naam)} wordt wakker. Kijk eens op de meter: het is ${S.tempNacht} °C.</p>${leer('temp')}<div class="row"><button class="btn" onclick="sluit()">Oké</button></div>`);
}
function volgende(){ // zelf doorklikken kan altijd; de echte klok loopt daarnaast door
  if(S.fase==='dag') return naarAvond(false);
  const v = nacht(); S.geklikt = true; save(); render(); ochtendMelding(false, v);
}
function tick(){
  if(!S || !S.naam || TEST) return;
  if(S.dagIdx == null){ S.dagIdx = dagIndex(); S.fase = faseNu(); S.t = S.t || {}; }
  const nu = dagIndex();
  let nachten = 0, alles = [], gemist = 0;
  if(S.dagIdx < nu){
    gemist = nu - S.dagIdx;
    // De dag waarop je speelde wordt netjes afgesloten, behalve als je net zelf naar een nieuwe dag klikte.
    const afsluiten = (S.geklikt && !Object.keys(S.t).length) ? 0 : 1;
    nachten = Math.min(60, afsluiten + gemist - 1);
    for(let i=0; i<nachten; i++){ if(S.fase==='dag') naarAvond(true); alles.push(...nacht()); }
    S.dagIdx = nu; S.geklikt = false;
  }
  const f = faseNu();
  if(nachten > 0 || alles.length){
    if(f==='avond' && S.fase==='dag') naarAvond(true);
    save(); render();
    if($('#dlg').hidden || gemist > 1) ochtendMelding(false, [...new Set(alles)], gemist);
    return;
  }
  if(f==='avond' && S.fase==='dag' && !S.geklikt){ naarAvond(false); return; }
  render();
}
setInterval(tick, 30000);
document.addEventListener('visibilitychange', () => { if(!document.hidden) tick(); });
function nacht(){
  const v = D.gen ? nachtX() : isLP() ? nachtLP() : nachtWimper();
  kamerNacht(v); return v;
}
function nachtWimper(){
  const verslag = [];
  const n = esc(S.naam);
  // eten
  let gegeten = false, insectGegeten = false;
  if(S.bakje && !S.bakje.schimmel && !(S.ziek.mondrot && !S.ziek.mondrot.beh)){
    const kans1 = S.bakje.goed ? .92 : .5;
    if(Math.random() < kans1){ gegeten = true; S.laatsteVoer = S.dag; verslag.push(`Het voerbakje is ${S.bakje.teveel?'half':'bijna'} leeg: ${n} heeft gegeten!`); }
    else verslag.push(`${n} heeft het voer niet aangeraakt. Was het wel goed gemengd?`);
    S.bakje.gegeten = gegeten;
  }
  if(S.t.insect){ insectGegeten = true; S.laatsteVoer = S.dag; S.kalk = clamp(S.kalk + (S.t.insect.kalk?6:-6),0,100); }
  if(gegeten){ S.kalk = clamp(S.kalk+3,0,100); }
  if(!gegeten && !insectGegeten){ S.kalk = clamp(S.kalk-2,0,100); }
  if(heeft('uvb')) S.kalk = clamp(S.kalk+1,0,100);
  if(gegeten || insectGegeten){ S.verzadigd = 100; S.honger = 0; }
  else { S.verzadigd = clamp(S.verzadigd - (isBaby()?30:S.gewicht<20?22:14), 0, 100); if(S.verzadigd<25) S.honger++; }
  if(S.t.insect && S.t.insect.soort==='krekels' && kans(.35)) S._krekelWeg = true;
  // vocht
  const sp = S.t.sproei||0;
  let d = -26;
  if(sp) d += 34 + Math.min(sp-1,1)*8;
  if(S.waterDag===S.dag) d += 14;
  if(S.bodem==='papier') d -= 5;
  if(heeft('pothos')||heeft('liaan')) d += 3;
  if(heeft('kokos')) d += 2;
  if(S.tempDag>=28 && !S.t.hitteOk) d -= 15;
  S.vocht = clamp(S.vocht + d, 0, 100);
  S.droogNachten = S.vocht < 30 ? S.droogNachten+1 : 0;
  // stress
  let st = -12;
  if(!schuil()) st += 9;
  if(heeft('lamp')) st += 6;
  if(heeft('cactus') && kans(.12)){ st += 15; verslag.push(`Au! ${n} heeft zich geprikt aan de cactus.`); }
  if(S.terrarium==='liggend') st += 5;
  if(S.terrarium==='klein' && S.gewicht>=20) st += 5;
  if(sp>3) st += 4;
  S.stress = clamp(S.stress + st, 0, 100);
  // poep en schoon
  if((gegeten||insectGegeten) && !S.ziek.verstopt && kans(.6) && S.poep.length<6){
    S.poep.push([rnd(460,880), rnd(598,640)]);
  }
  if(S.bakje) S.bakVies = true;
  S.viesN = (S.t.viesGevoerd || (heeftWater() && sinds('waterSchoon')>=10)) ? (S.viesN||0)+1 : Math.max(0,(S.viesN||0)-1);
  if(S.bakje && (S.bakje.dag < S.dag || S.bakje.gegeten)){ S.bakje.dag < S.dag && (S.bakje.schimmel = true); }
  if(S.bakje && S.bakje.gegeten && !S.bakje.teveel) S.bakje = null;
  S.schoon = clamp(100 - S.poep.length*12 - (S.bakje&&S.bakje.schimmel?25:0) - Math.max(0,S.dag-S.grootSchoon-30)*2 - (heeft('lego') ? Math.max(0,sinds('legoSchoon')-7)*3 : 0) - (heeft(mosItem()) && sinds('mosSchoon')>30 ? 15 : 0), 0, 100);
  S.vies = (S.schoon<40) ? S.vies+1 : 0;
  // vervellen
  if(S.vervelBezig){
    S.vervelBezig = false;
    if(S.luchtvocht>=55 && sp) { verslag.push(`${n} heeft verveld! Het oude vel is opgegeten. Knap gedaan.`); S._vervelWeetje = true; }
    else if(heeft('legbak') && sp) { verslag.push(`${n} heeft verveld in het vochtige mosbakje. Goed dat dat er stond!`); S._vervelWeetje = true; }
    else { S.ziek.vervel = S.ziek.vervel || {dagen:3}; verslag.push(`Oei, er blijven stukjes vel aan ${zijn()} tenen zitten. Het was te droog.`); }
  } else if(--S.vervelOver <= 0){
    S.vervelBezig = true; S.vervelOver = isBaby()?7:S.gewicht<25?12:20;
  }
  // groei
  const ziekErnst = Object.keys(S.ziek).reduce((a,k)=>a+D.ZIEKTES[k].ernst*(S.ziek[k].beh?.4:1),0);
  if((gegeten||insectGegeten) && ziekErnst<40){
    const k = S.bakje&&!S.bakje.goed ? .05 : .085;
    S.gewicht += (k*S.gewicht*(1-S.gewicht/46) + .02) * (S.stress>60?.6:1) * (insectGegeten&&S.t.insect.kalk?1.1:1);
  } else if(S.verzadigd < 30) S.gewicht = Math.max(1.6, S.gewicht*0.985);
  if(S.w.insecten>3 && insectGegeten) S.gewicht += .05;
  // ziektes
  const nieuw = k => { if(!S.ziek[k]){ S.ziek[k] = {dagen: 4}; verslag.push(`${n} ziet er niet goed uit: ${D.ZIEKTES[k].teken.toLowerCase()}`); } };
  if(S.droogNachten>=2) nieuw('droog');
  if(S.honger>=3) nieuw('mager');
  if(S.kalk < 25) nieuw('rachitis');
  if(!heeft('kurktak') && !heeft('bamboe') && !heeft('liaan') && !heeft('pothos')) S.floppy++; else S.floppy = Math.max(0,S.floppy-1);
  if(S.terrarium==='liggend' && S.gewicht>15) S.floppy += .5;
  if(S.floppy>=8) nieuw('slapstaart');
  if(S.vies>=3 && S.stress>45) nieuw('mondrot');
  if(S.koud>=2) nieuw('long');
  if((S.viesN||0)>=3) nieuw('darm');
  if((S.bodem==='zand' || heeft('grind')) && S.dag>4 && kans(.12)) nieuw('verstopt');
  if(heeft('warmtesteen') && kans(.15)) nieuw('brand');
  S.dennen = heeft('dennenschors') ? (S.dennen||0)+1 : 0;
  if(S.dennen >= 4) nieuw('geur');
  if(heeft('waterdiep') && S.gewicht < 8 && kans(.15)){ S.stress = clamp(S.stress+20,0,100); verslag.push(`Oei! ${n} viel in de diepe waterbak en kon er bijna niet uit. Voor een baby is een ondiep bakje beter.`); }
  // eitjes
  if(S.sex==='vrouw' && isVolw()){
    if(++S.eiTimer >= 24){ S.eiTimer = 0;
      if(heeft('legbak') && S.kalk>=45){ S.eitjes = 2; S._eitjes = true; verslag.push(`Kijk! Er liggen 2 eitjes in de legbak. ${n} is dus een vrouwtje.`); S.sexBekend = true; }
      else { nieuw('legnood'); S.sexBekend = true; }
    }
  }
  // genezen
  const fixes = {
    droog: () => S.vocht>=60, mager: () => S.verzadigd>=80, vervel: () => (sp && heeft('legbak')) || (sp>=1 && S.luchtvocht>=60),
    rachitis: () => S.kalk>=50, slapstaart: () => S.floppy===0, mondrot: () => S.schoon>=70, long: () => S.koud===0,
    legnood: () => heeft('legbak') && S.kalk>=45, verstopt: () => S.bodem!=='zand' && !heeft('grind'),
    brand: () => !heeft('warmtesteen'), geur: () => !heeft('dennenschors'), darm: () => !S.viesN
  };
  const zelf = ['droog','mager','vervel','darm'];
  for(const k of Object.keys(S.ziek)){
    const z = S.ziek[k];
    if(fixes[k]()){ if(z.beh || zelf.includes(k)){ z.dagen--; if(z.dagen<=0){ delete S.ziek[k]; verslag.push(`Goed nieuws: ${n} is beter! (${D.ZIEKTES[k].naam})`); if(!S.stats.ziektes.includes(D.ZIEKTES[k].naam)) S.stats.ziektes.push(D.ZIEKTES[k].naam); } } }
    else if(z.beh && kans(.25)) verslag.push(`${D.ZIEKTES[k].naam} gaat nog niet over. De oorzaak is nog niet opgelost.`);
  }
  wennenNacht();
  if(S.t.insect && S.t.insect.over && kans(.35)) verslag.push('Er liep vannacht nog een krekel rond. Haal overgebleven krekels weg, anders knabbelen ze aan je gekko.');
  if(S.t.insect && S.t.insect.soort==='krekels' && S._krekelWeg){ S._krekelWeg=false; verslag.push('Er is een krekel ontsnapt! Hij tjirpt de hele nacht onder de kast. 🦗'); }
  // nieuwe dag
  S.dag++; S.fase = 'dag'; S.t = {};
  if(S.dag - S.w.start >= 7){ S.w = {insecten:0, start:S.dag}; }
  S.luchtvocht = clamp(sp ? 52 + Math.min(sp,2)*4 : 38, 25, 95) - (S.bodem==='papier'?6:0);
  S.tempDag = Math.round(rnd(21.5,25.5)); S.tempNacht = S.tempDag - Math.round(rnd(2,4));
  S.koud = Math.max(0, S.koud-1);
  S.event = null;
  if(S.dag>3 && kans(.18)) S.event = kans(.5) ? 'hitte' : 'koud';
  if(S.event==='hitte'){ S.tempDag = 29; S.tempNacht = 25; }
  if(S.event==='koud'){ S.tempDag = 19; S.tempNacht = 15; }
  return verslag;
}
function ochtendMelding(hervat, verslag=[], dagen=1){
  if(hervat){ if(S.naam) toast(`Welkom terug bij ${S.naam}!`); return; }
  if(D.gen) return ochtendX(verslag, dagen);
  let h = `<h2>${S.fase==='dag'?'Goedemorgen!':'Hallo!'} Dag ${S.dag} ${S.fase==='dag'?'☀️':'🌙'}</h2>`;
  if(dagen > 1) h += expert(`Je bent <b>${dagen-1} ${dagen-1===1?'dag':'dagen'}</b> niet bij ${esc(S.naam)} geweest. In die tijd heeft niemand gesproeid, gevoerd of schoongemaakt. Kijk goed hoe het met ${hij()==='zij'?'haar':'hem'} gaat!`, 'bad');
  if(dagen > 1){
    const w = [];
    if(S.verzadigd < 50) w.push(`${esc(S.naam)} heeft honger.`);
    if(isLP()){ if(heeft('vochtig') && S.mos < 30) w.push('Het mos in de vochtige schuilplaats is droog.'); }
    else if(S.vocht < 50 || S.luchtvocht < 45) w.push('Het terrarium is erg droog. Er is al dagen niet gesproeid.');
    if(S.waterDag < S.dag) w.push('Het water in het bakje is oud.');
    if(S.bakje && S.bakje.schimmel) w.push('Het voer in het bakje is beschimmeld.');
    if(S.poep.length) w.push(`Er ligt ${S.poep.length}x poep.`);
    verslag = [...w, ...verslag];
  }
  if(verslag.length) h += `<ul>${verslag.map(v=>'<li>'+v+'</li>').join('')}</ul>`;
  else h += `<p>${esc(S.naam)} heeft een rustige nacht gehad.</p>`;
  if(S._vervelWeetje){ h += leer('vervellen'); S._vervelWeetje=false; }
  if(S._eitjes){ h += leer('eieren'); S._eitjes=false; }
  if(S.vervelBezig) h += expert(`${esc(S.naam)} ziet er dof en grijs uit. Vannacht gaat ${hij()} vervellen. Zorg dat het vochtig genoeg is!`);
  if(S.terrarium==='klein' && S.gewicht>=D.kleinMax) h += expert(`${esc(S.naam)} wordt te groot voor het kleine terrarium. Kies bij Inrichten een groter terrarium.`,'bad');
  if(S.dag===10 || S.dag===30) h += leer('groei');
  const ander = andereGekko();
  if(ander && kans(.3)){ const v = VERSCHILLEN[Math.floor(Math.random()*VERSCHILLEN.length)];
    h += `<div class="expert"><div class="av">🔁</div><div><b>Verschil met ${esc(ander.naam)}: ${v[0]}</b><br>Wimpergekko: ${v[1]}<br>Luipaardgekko: ${v[2]}</div></div>`; }
  if(S.event && isLP()) return eventLP(h);
  if(S.event){
    const heet = S.event==='hitte';
    h += `<div class="expert bad"><div class="av">${heet?'🔥':'🥶'}</div><div><b>${heet?'Hittegolf!':'Koude nacht op komst!'}</b> ${heeft('meter')?'De meter zegt '+S.tempDag+' °C.':'Je voelt dat het '+(heet?'heel warm':'koud')+' is in de kamer.'} Wat doe je?</div></div>
      <div class="choices" id="evt">
      ${heet?`<button class="choice" data-e="goed"><div><b>Gordijnen dicht, kamer koeler, extra sproeien</b></div></button>
             <button class="choice" data-e="lamp"><div><b>Een extra lamp aanzetten</b></div></button>
             <button class="choice" data-e="niks"><div><b>Niks doen</b></div></button>`
           :`<button class="choice" data-e="goed"><div><b>De verwarming in de kamer iets hoger zetten</b></div></button>
             <button class="choice" data-e="bad"><div><b>${esc(S.naam)} in een warm badje doen</b></div></button>
             <button class="choice" data-e="niks"><div><b>Niks doen</b></div></button>`}
      </div><div id="evUit"></div>`;
    dlg(h + `<div class="row"><button class="btn" id="bOk" disabled>Oké</button></div>`, {onclick: e => {
      if(e.target.id==='bOk') return sluit();
      const c = e.target.closest('[data-e]'); if(!c) return;
      const k = c.dataset.e; let t;
      if(heet){
        if(k==='goed'){ S.tempDag = 26; S.tempNacht = 23; S.t.hitteOk = true; t = expert('Slim! Het blijft onder de 28 graden.','good'); }
        else if(k==='lamp'){ S.tempDag = 31; S.stress = clamp(S.stress+25,0,100); S.vocht = clamp(S.vocht-20,0,100); t = expert('Oei, nu is het nog warmer: 31 °C! Te warm is gevaarlijk voor een wimpergekko. Ze komen uit een koel bergbos.','bad'); }
        else { S.stress = clamp(S.stress+12,0,100); S.vocht = clamp(S.vocht-10,0,100); t = expert('Het wordt 29 °C. Dat is te warm. '+esc(S.naam)+' krijgt het zwaar.','bad'); }
      } else {
        if(k==='goed'){ S.tempNacht = 18; t = expert('Goed zo! \'s Nachts mag het 18 tot 22 °C zijn.','good'); }
        else if(k==='bad'){ S.stress = clamp(S.stress+15,0,100); S.koud++; t = expert('Een badje maakt hem nat, en daarna nog kouder. Geen goed idee.','bad'); }
        else { S.koud += 2; t = expert('Het wordt 15 °C vannacht. Te koud. Pas op voor longontsteking!','bad'); }
      }
      t += leer('temp');
      document.querySelectorAll('[data-e]').forEach(b=>b.disabled=true);
      $('#evUit').innerHTML = t; $('#bOk').disabled = false; save(); render();
    }});
    return;
  }
  dlg(h + `<div class="row"><button class="btn" onclick="sluit()">Oké</button></div>`);
}

// ---------- weet jij het? ----------
function uitdaging(){
  const pot = D.VRAGEN.slice().sort(() => Math.random()-.5).slice(0,5);
  let i = 0, goed = 0, beantwoord = false;
  const toon = () => {
    const q = pot[i]; beantwoord = false;
    const opties = q.o.map((t,k)=>({t,k})).sort(() => Math.random()-.5);
    dlg(`<h2>❓ Weet jij het?</h2><p class="small">Vraag ${i+1} van ${pot.length} · ${'⭐'.repeat(goed)}</p>
      <p style="font-size:21px;font-weight:900">${q.v}</p><div class="choices">${opties.map(o=>`<button class="choice" data-k="${o.k}"><div><b>${o.t}</b></div></button>`).join('')}</div>
      <div id="qUit"></div><div class="row"><button class="btn ghost" id="qStop">Stoppen</button><button class="btn" id="qVerder" hidden>${i+1<pot.length?'Volgende vraag':'Klaar!'}</button></div>`,
      {onclick: e => {
        if(e.target.id==='qStop') return sluit();
        if(e.target.id==='qVerder'){ i++; return i<pot.length ? toon() : einde(); }
        const c = e.target.closest('.choice'); if(!c || beantwoord) return;
        beantwoord = true; const k = +c.dataset.k, ok = k===q.a;
        if(ok) goed++;
        document.querySelectorAll('.choice').forEach(b => { const kk=+b.dataset.k; if(kk===q.a) b.classList.add('sel'); else if(b===c) b.style.borderColor='var(--red)'; });
        let uitleg = '';
        if(q.w){ uitleg = D.WEETJES[q.w][1]; S.weetjes[q.w] = S.weetjes[q.w] || S.dag; }
        if(q.r){ const r = REPTIELEN.find(x=>x.id===q.r); uitleg = r.naam+': '+r.tekst; }
        $('#qUit').innerHTML = expert((ok?'<b>Goed zo!</b> ':'<b>Bijna!</b> Het goede antwoord is groen. ')+uitleg, ok?'good':'');
        $('#qVerder').hidden = false; save();
      }});
  };
  const einde = () => {
    S.sterren = (S.sterren||0) + goed; save();
    dlg(`<h2>${goed>=4?'Echte gekko-expert! 🏆':goed>=2?'Goed bezig! 👍':'Goed geprobeerd! 💪'}</h2>
      <p style="font-size:40px;text-align:center;margin:8px 0">${'⭐'.repeat(goed)}${'☆'.repeat(pot.length-goed)}</p>
      <p>Je had er ${goed} van de ${pot.length} goed. In totaal heb je ${S.sterren} sterren.</p>
      <p class="small">De antwoorden staan ook in je expertboek.</p>
      <div class="row"><button class="btn ghost" onclick="sluit()">Klaar</button><button class="btn" onclick="uitdaging()">Nog een keer</button></div>`);
  };
  toon();
}

// ---------- expertboek ----------
function boek(tab){
  const tabs = [['weetjes','Weetjes'],['verschil','Verschillen'],['reptielen','Andere reptielen'],['groei','Groeilijn'],['spullen','Boodschappen'],['ouders','Voor papa en mama']];
  let h = `<h2>📖 ${D.Naam}-expertboek</h2><div class="tabs">${tabs.map(([k,n])=>`<button class="${k===tab?'on':''}" data-t="${k}">${n}</button>`).join('')}</div>`;
  if(tab==='weetjes'){
    const ids = Object.keys(D.WEETJES), n = Object.keys(S.weetjes).length;
    h += `<p class="small">Je kent ${n} van de ${ids.length} weetjes. Speel verder om er meer te vinden!</p><div class="cards">`;
    ids.forEach(id => h += S.weetjes[id] ? `<div class="card"><b>${D.WEETJES[id][0]}</b>${D.WEETJES[id][1]}</div>` : `<div class="card locked">?</div>`);
    h += `</div>`;
  }
  if(tab==='reptielen'){
    h += `<p class="small">${D.Naam}'s hebben veel familie. Welke vind jij het mooist?</p><div class="cards">`;
    REPTIELEN.forEach(r => h += `<div class="card"><div style="text-align:center;font-size:40px;line-height:1.2">${r.em}</div><img src="art/r_${r.id}.webp" alt="" onload="this.previousElementSibling.remove()" onerror="this.remove()" style="width:100%;border-radius:8px;margin-bottom:4px"><b>${r.naam}</b><span class="small">📍 ${r.waar}</span><br>${r.tekst}</div>`);
    h += `</div>`;
  }
  if(tab==='groei') h += groeiSvg();
  if(tab==='verschil' && D.gen){
    h += `<p class="small">Een ${D.naam} is heel anders dan een gekko.</p><table class="shop"><tr><td></td><td><b>${D.em} ${D.Naam}</b></td><td><b>🦎 Gekko</b></td></tr>`;
    D.VERSCHIL.forEach(v => h += `<tr><td><b>${v[0]}</b></td><td>${v[1]}</td><td>${v[2]}</td></tr>`);
    h += `</table>`;
  }
  else if(tab==='verschil'){
    h += `<p class="small">Een wimpergekko en een luipaardgekko zijn allebei gekko's, maar ze leven heel anders.</p><table class="shop"><tr><td></td><td><b>🦎 Wimpergekko</b></td><td><b>🐆 Luipaardgekko</b></td></tr>`;
    VERSCHILLEN.forEach(v => h += `<tr><td><b>${v[0]}</b></td><td>${v[1]}</td><td>${v[2]}</td></tr>`);
    h += `</table>`;
  }
  if(tab==='spullen'){
    const lijst = D.gen ? ['terrarium','bodem', ...D.ITEM_VOLGORDE.filter(heeft), ...({baard:['spuit','kalk','weegschaal','insecten','groente'], slang:['muizen','pincet','weegschaal'], tak:['spuit','liniaal']})[D.id]]
      : ['terrarium','bodem', ...D.ITEM_VOLGORDE.filter(heeft), 'spuit', ...(isLP()?[]:['poeder']),'kalk','weegschaal', ...(S.stats.insect||isLP()?['insecten']:[])];
    const naam = k => ({groente:'Groente (elke week)', muizen:'Bevroren muizen (per 10)', pincet:'Lange pincet', liniaal:'Liniaal'})[k] || (k==='terrarium'?'Terrarium ('+D.TERRARIA[S.terrarium].naam+')':k==='bodem'?'Bodem ('+D.BODEMS[S.bodem].naam+')':D.ITEMS[k]?D.ITEMS[k].naam:({spuit:'Plantenspuit',poeder:'Poedervoer',kalk:'Kalkpoeder',weegschaal:'Keukenweegschaal',insecten:isLP()||D.id==='baard'?'Insecten (elke week nieuwe!)':'Insecten'})[k]);
    h += `<p class="small">Zoek samen met papa of mama op wat alles kost, en vul het in. Dan rekent het boek het totaal uit.</p><table class="shop">`;
    lijst.forEach(k => h += `<tr><td>${naam(k)}</td><td style="text-align:right">€ <input inputmode="decimal" data-p="${k}" value="${S.prijzen[k]??''}"></td></tr>`);
    h += `<tr><td><b>Totaal</b></td><td style="text-align:right"><b id="tot"></b></td></tr></table>`;
    h += expert('Vergeet niet: elke maand koop je nieuw voer, en eens per jaar ga je naar de dierenarts.');
  }
  if(tab==='ouders' && D.gen) h += oudersX();
  else if(tab==='ouders'){
    const n = Object.keys(S.weetjes).length;
    h += `<div class="card" style="font-size:17px"><p>Ik heb <b>${esc(S.naam)}</b> ${S.dag} dagen verzorgd.</p>
      <p>Ik heb ${S.stats.sproei} keer ${isLP()?'het mos natgemaakt':'gesproeid'}, ${isLP()?'':S.stats.voer+' keer voer gemaakt, '}${S.stats.insect} keer insecten gegeven, ${S.stats.weeg} keer gewogen en ${S.stats.schoon} keer schoongemaakt.</p>
      <p>Ik ken <b>${n}</b> van de ${Object.keys(D.WEETJES).length} weetjes over ${D.mv}.</p>
      <p>${esc(S.naam)} is ${tamTekst()}.</p>
      <p>Bij Weet jij het? heb ik ${S.sterren||0} ⭐ verdiend.</p>
      <p>${S.stats.ziektes.length?'Ziektes die ik heb leren herkennen: <b>'+S.stats.ziektes.join(', ')+'</b>.':'Mijn gekko is nog niet ziek geweest.'}</p>
      <p>${esc(S.naam)} weegt nu ${S.gewicht.toFixed(1)} gram${S.sexBekend?' en is een '+(S.sex==='man'?'mannetje':'vrouwtje'):''}.</p></div>
      ${(S.vorige||[]).map(v=>`<div class="card" style="margin-top:8px"><b>Eerdere ${(SOORTEN[v.soort]||SOORTEN.wimper).naam}: ${esc(v.naam)}</b>${v.dagen} dagen verzorgd, ${(+v.gewicht).toFixed(1)} gram. Naar de opvang op ${esc(v.datum)}.<br><i>"${esc(v.verhaal)}"</i></div>`).join('')}
      ${(isLP()?expert('Een echte luipaardgekko eet alleen levende insecten. Die koop je elke week, of je kweekt ze zelf. Praat er samen over: wie haalt ze, en waar bewaar je ze?'):'')}${expert('Een echte '+D.naam+' kan 15 tot 20 jaar oud worden. Bespreek samen: wie zorgt er voor hem als je op vakantie gaat?')}`;
  }
  h += `<div class="row"><button class="btn" onclick="sluit()">Sluiten</button></div>`;
  dlg(h, {onclick: e => { const t = e.target.dataset.t; if(t) boek(t); }});
  if(tab==='spullen'){
    const tel = () => { let s=0; document.querySelectorAll('[data-p]').forEach(i=>{ const v=parseFloat(i.value.replace(',','.')); if(!isNaN(v)) s+=v; S.prijzen[i.dataset.p]=i.value; }); $('#tot').textContent = '€ '+s.toFixed(2).replace('.',','); save(); };
    document.querySelectorAll('[data-p]').forEach(i=>i.oninput=tel); tel();
  }
}
function groeiSvg(){
  const L = S.log, W = 560, H = 300, p = 42;
  const maxD = Math.max(14, S.dag), maxG = D.maxG;
  const x = d => p + (d-1)/(maxD-1)*(W-p-14), y = g => H-p - g/maxG*(H-p-14);
  let s = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;background:#fff;border-radius:12px">`;
  const stap = maxG>200 ? 100 : maxG>20 ? 10 : 2;
  for(let g=0; g<=maxG; g+=stap) s += `<line x1="${p}" x2="${W-14}" y1="${y(g)}" y2="${y(g)}" stroke="#e8e0cc"/><text x="${p-6}" y="${y(g)+5}" text-anchor="end" font-size="13" fill="#777">${g}</text>`;
  s += `<rect x="${p}" y="${y(maxG)}" width="${W-p-14}" height="${y(D.volw)-y(maxG)}" fill="#e3f2df"/><text x="${W-18}" y="${y(D.volw+1.5)}" text-anchor="end" font-size="13" fill="#3f7a4a">volwassen</text>`;
  s += `<text x="${p}" y="${H-12}" font-size="13" fill="#777">dag 1</text><text x="${W-14}" y="${H-12}" font-size="13" fill="#777" text-anchor="end">dag ${maxD}</text><text x="12" y="${y(maxG/2)}" font-size="13" fill="#777" transform="rotate(-90 12 ${y(maxG/2)})" text-anchor="middle">${D.eenheid==='cm'?'cm':'gram'}</text>`;
  if(L.length>1) s += `<polyline fill="none" stroke="#3f7a4a" stroke-width="3.5" stroke-linejoin="round" points="${L.map(o=>x(o.dag)+','+y(o.g)).join(' ')}"/>`;
  L.forEach(o => s += `<circle cx="${x(o.dag)}" cy="${y(o.g)}" r="5" fill="#3f7a4a"/>`);
  const l = L[L.length-1]; s += `<text x="${x(l.dag)+8}" y="${y(l.g)-8}" font-size="15" font-weight="800" fill="#2c2a22">${l.g.toFixed(l.g>=100?0:1)} ${D.eenheid||'g'}</text>`;
  return s + `</svg><p class="small">Elk bolletje is een keer ${D.eenheid==='cm'?'meten':'wegen'}. Doe het elke week, dan zie je hoe ${esc(S.naam)} groeit.</p>`;
}

initStart();
