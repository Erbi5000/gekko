// Bediening: naamkaart, ronde meters, de vier knoppen, de balk onderaan en het startscherm ("de kamer").

const met = (dier, f) => { const s0 = S; S = dier; zetSoort(); try{ return f(); } finally { S = s0; zetSoort(); } };
const plaatje = (n, cls='') => `<img class="${cls}" src="art/${n}.webp" alt="">`;

// ---------- naamkaart ----------
const portret = () => `art/${S.naam ? beeldNaam(D.id==='slang' ? 'rol' : 'loop') : KEUZE[D.id].img.slice(4,-5)}.webp`;
function naamkaart(){
  const l = S.log[S.log.length-1];
  $('#cNaam').innerHTML = `<span class="rondje"><img src="${portret()}" style="filter:${S.naam?gekkoFilter():''}" alt=""></span><span class="kn"><b>${S.naam ? esc(S.naam) : 'Nieuw terrarium'}</b>
    <small><span id="cDag">${S.fase==='dag'?'☀️':'🌙'} Dag ${S.dag}</span>${S.naam ? `<span>${l.g.toFixed(1)} ${D.eenheid||'g'}</span>` : ''}${S.sterren ? `<span>⭐ ${S.sterren}</span>` : ''}</small></span>`;
}

// ---------- meters ----------
// De temperatuur die nu telt: overdag de warme plek onder de lamp. ok = goede waarden, schaal = de hele meter.
function warmNu(){
  const dag = S.fase==='dag', t = dag ? S.tempDag : S.tempNacht;
  if(D.id==='luipaard') return dag ? {t:lampAan()?Math.min(S.tempDag+10,40):S.tempDag, koel:S.tempDag+(lampAan()?2:0), ok:[30,36], schaal:[14,46]} : {t, ok:[20,27], schaal:[8,36]};
  if(D.id==='baard') return dag ? {t:heeft('spot')?42:t, koel:t+(heeft('spot')?2:0), ok:[36,44], schaal:[14,56]} : {t, ok:[16,25], schaal:[6,36]};
  if(D.id==='slang'){ const w = heeft('mat') ? 29 : heeft('lamp') ? 33 : t; return {t:w, koel:t, ok:[26,31], schaal:[12,42]}; }
  return D.id==='tak' ? {t, ok:[18,26], schaal:[8,36]} : {t, ok:[18,26], schaal:[8,36]};
}
const VOCHT_OK = {wimper:[50,85], luipaard:[25,50], baard:[20,45], slang:[40,65], tak:[45,80]};
const BOOG = [135, 270]; // begin en lengte in graden
function boogPad(f0, f1, r=38){
  const p = f => { const a = (BOOG[0]+BOOG[1]*f)*Math.PI/180; return [(50+r*Math.cos(a)).toFixed(2), (50+r*Math.sin(a)).toFixed(2)]; };
  return `M${p(f0)}A${r} ${r} 0 ${(f1-f0)*BOOG[1]>180?1:0} 1 ${p(f1)}`;
}
function wijzer(titel, inhoud, onder, svg, klas=''){
  return `<div class="wijzer meter ${klas}"><b>${titel}</b><div class="boog"><svg viewBox="8 8 84 74" aria-hidden="true">${svg}</svg><div class="mid">${inhoud}</div></div><small>${onder}</small></div>`;
}
// Meter met een groen stuk (goed) en een bolletje op de waarde.
function zoneMeter(titel, v, ok, schaal, tekst, icoontje, onder, klas){
  const f = x => clamp((x-schaal[0])/(schaal[1]-schaal[0]), 0, 1), a = f(ok[0]), b = f(ok[1]), p = f(v), h = (BOOG[0]+BOOG[1]*p)*Math.PI/180;
  const svg = `<path d="${boogPad(0,1)}" class="b0"/><path d="${boogPad(Math.max(0,a-.16),a)}" class="blet"/><path d="${boogPad(b,Math.min(1,b+.16))}" class="blet"/><path d="${boogPad(a,b)}" class="bgoed"/>
    <circle cx="${(50+38*Math.cos(h)).toFixed(1)}" cy="${(50+38*Math.sin(h)).toFixed(1)}" r="7" class="bol"/>`;
  return wijzer(titel, icoontje+`<i>${tekst}</i>`, onder, svg, klas);
}
function volMeter(titel, v, kleur, icoontje, onder, klas){
  return wijzer(titel, icoontje, onder, `<path d="${boogPad(0,1)}" class="b0"/>${v>2?`<path d="${boogPad(0,clamp(v,4,100)/100)}" class="${kleur}"/>`:''}`, klas);
}
const staat = (v, [a,b], ruim) => v>=a && v<=b ? '' : v>=a-ruim && v<=b+ruim ? 'warn' : 'bad';
const HAP = {slang:'xi_muis', tak:'u_sprig'};
// Wat hij vandaag at telt meteen mee op de meter; de nacht rekent het echt uit.
const etenNu = () => clamp((S.verzadigd??80) + (S.t.pincet || S.t.muis || (S.t.insect && wakker()) ? 40 : 0) + (S.t.groente ? 25 : 0), 0, 100);
function renderMeters(){
  let h = ''; const zie = heeft('meter') || heeft('thermo');
  if(zie){
    const w = warmNu(), k = staat(w.t, w.ok, 3), lcv = Math.round(S.luchtvocht), vo = VOCHT_OK[D.id], kv = staat(lcv, vo, 10);
    h += zoneMeter('Temperatuur', w.t, w.ok, w.schaal, `${Math.round(w.t)}°`, plaatje('u_zon'), w.koel!==undefined ? `koele kant ${Math.round(w.koel)}°` : k ? (w.t<w.ok[0]?'te koud':'te warm') : 'goed', k);
    h += zoneMeter('Vochtigheid', lcv, vo, [0,100], `${lcv}%`, plaatje('u_drup'), kv ? (lcv<vo[0]?'te droog':'te nat') : 'goed', kv);
  } else h += wijzer('Temperatuur','<i>?</i>','geen meter',`<path d="${boogPad(0,1)}" class="b0"/>`,'warn') + wijzer('Vochtigheid','<i>?</i>','geen meter',`<path d="${boogPad(0,1)}" class="b0"/>`,'warn');
  const e = etenNu();
  h += volMeter('Eten', e, e<25?'brood':e<50?'boranje':'bgroen', plaatje(HAP[D.id]||'u_hap'), e>=75?'buikje vol':e>=50?'genoeg':e>=25?'heeft trek':'grote honger', e<25?'bad':e<50?'warn':'');
  if(D.id==='tak'){ const b = clamp(S.blad||0,0,100); h += volMeter('Bladeren', b, b<30?'brood':b<60?'boranje':'bgroen', plaatje('u_sprig'), b>=60?'vers':b>=30?'beetje slap':'verdroogd', b<30?'bad':b<60?'warn':''); }
  else { const vers = S.waterDag===S.dag, v = isLP() ? clamp(100-(S.dorst||0)*34, 0, 100) : clamp(S.vocht??80, 0, 100);
    h += volMeter('Drinken', v, v<30?'brood':'bblauw', plaatje('u_drup','groot'), v<30?'heeft dorst':vers?'water vers':'water oud', v<30?'bad':vers?'':'warn'); }
  $('#meters').innerHTML = h;
}

// ---------- de vier knoppen ----------
const GROEP = {
  voeren:{naam:'Voeren', ic:'u_voer', acts:['voer','insect','groente','muis','blad','water']},
  sproeien:{naam:'Sproeien', ic:'u_spuit', acts:['sproei','mos']},
  schoon:{naam:'Schoonmaken', ic:'u_pincet', acts:['schoon','eitjes']},
  checken:{naam:'Checken', ic:'u_loep', acts:['kijk','weeg','meet','hand','vet']}
};
const WAT = {
  voer:'Een papje van poeder en water.', insect:'Levende insecten met kalkpoeder.', groente:'Vers gesneden groente en blaadjes.', muis:'Een ontdooide muis, met een pincet.', blad:'Verse takken met bladeren.', water:'Elke dag schoon water.',
  sproei:'Druppels om te drinken.', mos:'Het mos in de schuilplek nat houden.', schoon:'Poep weghalen en spullen afwassen.', eitjes:'Kijken of er eitjes liggen.',
  kijk:'Goed kijken: ogen, huid en staart.', weeg:'Hoe zwaar is je dier nu?', meet:'Hoe lang is ze nu?', hand:'Rustig aan elkaar wennen.', vet:'Voor als er iets niet klopt.'
};
const WAT_TAK = {kijk:'Goed kijken: poten, ogen en huid.', schoon:'Keuteltjes en oude blaadjes weghalen.', vet:'Bellen met iemand die er veel van weet.'};
const alleActs = () => D.ACTS || (isLP() ? ACTS_LP : ACTS);
const actsVan = g => GROEP[g].acts.map(id => alleActs().find(a => a[0]===id)).filter(Boolean);
const gedaan = () => D.gen ? doneX() : {mos:S.t.mos, sproei:S.t.sproei, voer:S.t.gevoerd||S.bakje, insect:S.t.insect, water:S.waterDag===S.dag, schoon:S.t.schoon, weeg:S.t.weeg};
// Wat heeft het dier nu nodig? Dan krijgt de knop een stipje.
function nodig(){
  if(!S.naam) return {};
  const wak = wakker(), n = {}, honger = D.gen ? (S.verzadigd<50 && !S.t.insect && !S.t.groente && !S.t.muis && D.id!=='tak') : voerDag() && !S.t.insect && !S.t.gevoerd && !S.bakje;
  if(heeftWater() && S.waterDag!==S.dag) n.water = n.voeren = 1;
  if(wak && honger) n.voeren = 1;
  if(D.id==='baard' && S.fase==='dag' && !S.t.groente) n.groente = n.voeren = 1;
  if(D.id==='tak' && (S.blad||0)<40) n.blad = n.voeren = 1;
  if(D.id==='wimper' && wak && !S.t.sproei) n.sproei = n.sproeien = 1;
  if(isLP() && heeft('vochtig') && S.mos<30) n.mos = n.sproeien = 1;
  if((D.id==='tak' ? S.poep.length>8 : S.poep.length) || (S.bakVies && !S.bakje) || schoonHint()) n.schoon = 1;
  if(Object.values(S.ziek).some(z => !z.beh)) n.kijk = n.vet = n.checken = 1;
  if(S.dag - S.log[S.log.length-1].dag >= 7) n.weeg = n.meet = n.checken = 1;
  return n;
}
function renderActs(){
  $('#bJacht').classList.toggle('nieuw', !(S.best && S.best.jacht));
  const n = nodig();
  $('#acts').innerHTML = Object.entries(GROEP).map(([g,x]) => { const ic = g==='voeren' ? (HAP[D.id]||x.ic) : x.ic;
    return `<button class="groep g-${g} ${n[g]?'nodig':''}" data-g="${g}"><span>${plaatje(ic)}<b>${x.naam}</b></span></button>`; }).join('');
}
function openGroep(g){
  if(!S || !S.naam) return;
  const l = actsVan(g), d = gedaan(), n = nodig(); if(l.length===1) return actie(l[0][0]);
  dlg(`<h2 class="gt g-${g}">${plaatje(g==='voeren'?(HAP[D.id]||GROEP[g].ic):GROEP[g].ic)}${GROEP[g].naam}</h2><div class="choices">${l.map(([id,naam,ic]) => `<button class="choice act ${d[id]?'done':''} ${n[id]?'nodig':''}" data-a="${id}"><img src="${ic}" alt=""><div><b>${naam.replace('- ','')}</b><span>${(D.id==='tak' && WAT_TAK[id]) || WAT[id]||''}</span></div></button>`).join('')}</div>
    <div class="row"><button class="btn ghost" onclick="sluit()">Terug</button></div>`, {onclick: e => { const b = e.target.closest('.act'); if(b) actie(b.dataset.a); }});
}
$('#acts').addEventListener('click', e => { const b = e.target.closest('.groep'); if(b) openGroep(b.dataset.g); });
$('#nav').addEventListener('click', e => {
  const b = e.target.closest('button'); if(!b || !S) return;
  if(b.id==='bWissel') return naarKamer();
  if(b.id==='bJacht') return S.naam ? jachtKaart() : null;
  if(b.id==='bVraag') return uitdaging();
  if(b.id==='bSpullen') return actie('inricht');
  if(zoomAan) zoomWissel();
});

// ---------- de kamer (startscherm) ----------
function naarKamer(){ if(S && S.naam) save(); $('#dlg').hidden = true; if(verplaats) verplaatsStop(); zoomAan = false; filmStop(); show('sStart'); initStart(); }
function toestand(){
  if(Object.values(S.ziek).some(z=>!z.beh)) return ['Voelt zich niet goed','bad'];
  if(D.id==='slang' && S.weg) return ['Ontsnapt! Ga snel zoeken','bad'];
  const n = nodig();
  if(etenNu() < 25) return ['Heeft grote honger','bad'];
  if(n.blad) return ['Wil verse bladeren','warn'];
  if(n.water) return ['Wil schoon water','warn'];
  if(n.voeren) return ['Heeft trek','warn'];
  if(n.sproeien) return [D.id==='wimper'?'Wacht op water uit de spuit':'Het mos is droog','warn'];
  if(n.schoon) return ['Terrarium schoonmaken','warn'];
  return [wakker() ? 'Wakker, alles goed' : 'Slaapt lekker','goed'];
}
function initStart(){
  migreer();
  const lijst = eigenDieren(), laatst = localStorage.getItem('gekko.actief');
  lijst.sort((a,b) => (b.soort===laatst)-(a.soort===laatst));
  $('#sStart').classList.toggle('leeg', !lijst.length);
  $('#sStart').classList.toggle('avond', faseNu()==='avond');
  $('#startTekst').textContent = lijst.length ? (lijst.length>1 ? 'Bij wie ga je kijken?' : 'Fijn dat je er weer bent!') : 'Kies een dier, richt een terrarium in en zorg dat het groot en gezond wordt. Net als echt.';
  $('#gLijst').innerHTML = lijst.map(g => met(g, () => { const [t,k] = toestand();
    return `<button class="dierkaart" data-ga="${g.soort}"><span class="rondje"><img src="${portret()}" style="filter:${gekkoFilter()}" alt=""></span><span class="dk"><b>${esc(g.naam)}</b><small>${D.Naam} · dag ${g.dag}</small><em class="${k}">${t}</em></span><i class="pijl"></i></button>`; })).join('');
  $('#gLijst').onclick = e => { const b = e.target.closest('[data-ga]'); if(b) openGekko(b.dataset.ga, !!(S && S.naam && S.soort!==b.dataset.ga)); };
  $('#soorten').innerHTML = lijst.length ? '' : ALLE.map(k => `<button class="soort" data-k="${k}"><span class="rondje"><img src="${KEUZE[k].img}" alt=""></span><b>${SOORTEN[k].Naam}</b></button>`).join('');
  $('#soorten').onclick = e => { const b = e.target.closest('[data-k]'); if(b) $('#bNieuw').click(); };
  $('#bNieuw').hidden = lijst.length > 0;
  $('#bNieuw').onclick = () => { S = nieuweStaat(); zetSoort(); stapSoort(); };
  $('#bTweede').hidden = !lijst.length || lijst.length >= ALLE.length;
  $('#bTweede').onclick = () => tweedeGekko();
  $('#bOuders').hidden = !lijst.length;
  $('#bOuders').onclick = () => {
    if(lijst.length===1) return ouderslot(lijst[0]);
    dlg(`<h2>Welk dier?</h2><div class="choices">${lijst.map(g=>`<button class="choice" data-k="${g.soort}"><img src="${KEUZE[g.soort].img}" alt=""><div><b>${esc(g.naam)}</b><span>${SOORTEN[g.soort].Naam}</span></div></button>`).join('')}</div><div class="row"><button class="btn ghost" onclick="$('#dlg').hidden=true">Terug</button></div>`,
      {onclick: e => { const c = e.target.closest('.choice'); if(c) ouderslot(lijst.find(g=>g.soort===c.dataset.k)); }});
  };
}

// ---------- afsluiten ----------
// Een geïnstalleerde app kan zichzelf sluiten. Mag dat niet (bijvoorbeeld in een browsertab), dan zeggen we gedag en leggen we uit hoe het wel kan.
function afsluiten(){
  if(S && S.naam) save();
  if(document.fullscreenElement) document.exitFullscreen().catch(() => {});
  if($('#dag')) return;
  const el = document.createElement('div'); el.id = 'dag';
  el.innerHTML = `<div><img src="icons/icon-192.png" alt=""><h2>${(new Date().getHours()>=19 || new Date().getHours()<5) ? 'Welterusten!' : 'Tot straks!'}</h2><p>Alles is bewaard.</p><p class="small" hidden>Je kunt de app nu wegvegen, of op de thuisknop van je tablet drukken.</p><button class="btn ghost" hidden>Toch verder spelen</button></div>`;
  document.body.append(el); el.querySelector('button').onclick = () => el.remove();
  setTimeout(() => window.close(), 900);
  setTimeout(() => el.querySelectorAll('[hidden]').forEach(e => e.hidden = false), 1500);
}
$('#bAf').onclick = afsluiten;
document.addEventListener('visibilitychange', () => { const d = $('#dag'); if(!document.hidden && d) d.remove(); });

initStart();
