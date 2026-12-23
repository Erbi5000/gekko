// De hand in de bak: het dier kijkt, ruikt, zet zijn pootjes erop, klimt erop, vlucht of bijt.
// Hoe ver het gaat, hangt af van S.tam. De hand (art/hand.webp) is een 3D-beeld.

const VOELT = {
  wimper:{ruik:'Zijn tong is klein, nat en zacht. Je voelt het bijna niet.', poten:'Zijn teentjes plakken een beetje, alsof er een stukje plakband op je vinger zit.', op:'Hij weegt bijna niets. De plakteentjes trekken zacht aan je huid en hij voelt koel. Let op: wimpergekko’s springen ineens! Hou je hand laag.',
    hap:'Een wimpergekko heeft piepkleine tandjes. Het voelt als een wasknijper: je schrikt meer dan dat het pijn doet.'},
  luipaard:{ruik:'Een zacht, nat likje. Zo proeft en ruikt hij wie je bent.', poten:'Zachte teentjes met kleine nageltjes. Het kriebelt een beetje.', op:'Zijn buik is zacht en warm van de steen. Zijn huid heeft kleine bobbeltjes en je voelt zijn nageltjes. Hij plakt niet.',
    hap:'Een baby voel je bijna niet. Een volwassen luipaardgekko knijpt stevig, en soms zie je kleine puntjes in je huid.'},
  baard:{ruik:'Hij tikt met een droge, plakkerige tong tegen je vinger.', poten:'Zijn nagels zijn scherp, maar hij zet ze rustig neer.', op:'Zijn schubben zijn ruw, maar de stekels buigen mee en prikken niet echt. Hij is zwaarder dan je denkt en lekker warm. Ondersteun altijd zijn buik en zijn poten.',
    hap:'Een baardagaam bijt bijna nooit, maar als hij het doet, is het hard. Zijn kaken zijn sterk en het kan bloeden.'},
  slang:{ruik:'Zijn tong is zo dun dat je hem amper voelt. Een slang ruikt met zijn tong!', poten:'Hij schuift met zijn kin over je vingers. Glad en droog, helemaal niet slijmerig.', op:'Glad, droog en koel. Je voelt de spieren onder zijn huid bewegen, en hij houdt zich een beetje vast om je hand.',
    hap:'Het gaat razendsnel en voelt als een paar kleine speldenprikjes. Een korenslang is niet giftig.'},
  tak:{ruik:'Haar dunne sprieten voelen aan je vinger. Dat kriebelt heel zacht.', poten:'Aan elke poot zitten twee mini-haakjes. Het kriebelt.', op:'Ze is zo licht als een veertje. Je voelt alleen de haakjes van haar pootjes. Trek haar nooit los: laat haar zelf van je hand lopen.'}
};
const NA_BEET = {
  baard:'Blijf rustig en trek niet. Was de plek met water en zeep. Bloedt het, laat papa of mama er dan naar kijken.',
  slang:'Blijf rustig en trek niet, dan laat hij zelf los. Was de plek met water en zeep en vertel het papa of mama.'
};
// Hoe goed vertrouwt het dier je? Dat bepaalt hoe dichtbij het komt.
const handStap = () => { const t = S.tam||0; return t<20 ? 'ver' : t<45 ? 'ruik' : t<70 ? 'poten' : 'op'; };
function handStapTekst(stap){
  const n = esc(S.naam), Z = hij()==='zij'?'Ze':'Hij';
  return {ver:`${n} blijft op een afstand en kijkt naar je hand. ${Z} vertrouwt het nog niet. Dat is heel normaal. Morgen weer proberen!`,
    ruik:`${n} komt voorzichtig dichterbij en likt even aan je vinger. Zo ruikt ${hij()} wie je bent.`,
    poten:`${n} zet twee pootjes op je vingers en kijkt je aan. ${Z} begint je te vertrouwen!`,
    op:`Wauw, ${n} stapt helemaal zelf op je hand! Dat doet ${hij()} alleen als ${hij()} je vertrouwt.`}[stap];
}
function podiumDier(pose){
  if(D.gen){ const p = pose==='lik' ? (D.id==='slang'?'kop':'loop') : pose==='op' ? {baard:'rust', slang:'kruip', tak:'loop'}[D.id] : pose==='sta' && D.id==='slang' ? 'kop' : 'loop'; return spriteX(p); }
  return gekkoSprite(pose==='lik' ? 'lik' : 'loop');
}
function podiumBreedte(){
  const f = clamp(S.gewicht/D.volw, 0, 1), [a,b] = {wimper:[24,44], luipaard:[24,46], baard:[26,54], slang:[24,42], tak:[14,38]}[D.id];
  return a + (b-a)*Math.sqrt(f);
}
function podiumHtml(){
  setTimeout(podiumLijf);
  const b = podiumBreedte();
  return `<div class="podium ${S.fase==='avond'?'avond':''} gaat-kijk" id="podium" style="--w:${b}cqw;--v:${50-b/2}cqw">
    <div class="pbg" style="background-image:url(art/p_${D.id}${S.fase==='avond'?'_n':''}.webp)"></div>
    <img class="pvloer" src="art/w_${S.bodem}.webp" alt="">
    <div class="phand"><i class="pschaduw"></i><img src="art/hand.webp" alt="Je hand"></div>
    <div class="pdier"><i class="pschaduw"></i><img class="${D.gen?'':'om'}" id="pImg" src="${podiumDier('sta')}" style="filter:${D.gen?filterX():gekkoFilter()}" alt=""></div>
  </div>`;
}
// Het dier bij de hand leeft ook: aanhaken zodra het in beeld staat.
let podLijf = null, podImg = null;
function podiumLijf(){ const i = $('#pImg'); if(!i) return null; if(podImg !== i){ podImg = i; podLijf = LEVEND.hecht(i, D.id, {donker:S.fase==='avond'}); } return podLijf; }
// uit: ver, ruik, poten, op, hap, vlucht. hoe: gewoon, boven of staart.
function podiumSpeel(uit, hoe='gewoon', los=false){
  const p = $('#podium'); if(!p) return;
  $('#pImg').src = podiumDier(uit==='ruik' ? 'lik' : uit==='op' ? 'op' : 'sta');
  if(uit==='dreig') setTimeout(() => { const i = $('#pImg'); if(i) i.src = spriteX('zwart'); }, 1100);
  p.className = `podium ${S.fase==='avond'?'avond':''} hoe-${hoe} uit-${uit}`;
  if(hoe==='staart') $('#pImg').classList.toggle('om', D.gen);
  if(los){
    const i = $('#pImg'), s = i.cloneNode(); s.removeAttribute('id'); s.className = 'pstaart'; s.src = gekkoSprite('loop', true);
    s.style.clipPath = `inset(0 0 0 ${isBaby()&&isLP() ? 77 : 74}%)`; p.querySelector('.pdier').insertAdjacentElement('afterend', Object.assign(document.createElement('div'), {className:'plos'})).appendChild(s);
  }
  const lf = podiumLijf(); if(lf && uit!=='ver') setTimeout(() => { if(uit==='hap') lf.doe('hap', .5); else if(uit==='ruik'){ lf.doe('hoog', 2.4); lf.tong = 1; } }, 900);
  document.querySelectorAll('#dlgbox .choices').forEach(c => c.hidden = true);
  $('#dlgbox').scrollTop = 0;
}
function voeltHtml(uit){
  const t = VOELT[D.id][uit]; if(!t) return '';
  const na = uit==='hap' ? `<br><b>En dan?</b> ${NA_BEET[D.id] || 'Blijf rustig en trek je hand niet weg, dan laat hij vanzelf los. Was daarna je vinger met water en zeep.'}` : '';
  return `<div class="expert voelt"><div class="av"><img src="art/ic_hand.webp" alt=""></div><div><b>Hoe voelt dat?</b> ${vrouw(t)}${vrouw(na)}</div></div>`;
}
// Bij een vrouwtje: zij en haar.
function vrouw(t){
  if(hij()!=='zij' || D.id==='tak') return t;
  return t.replace(/\bHij\b/g,'Ze').replace(/\bhij\b/g,'ze').replace(/\bZijn\b/g,'Haar').replace(/\bzijn (tong|teentjes|huid|nageltjes|buik|poten|kin)/g,'haar $1').replace(/\bhem\b/g,'haar');
}
function handKlaar(t, uit, hoe, los){
  podiumSpeel(uit, hoe, los);
  $('#hUit').innerHTML = `<div class="voeltwacht">${voeltHtml(uit)}${t}</div>`;
}

// alvast ophalen, zodat de hand er meteen is
addEventListener('load', () => ['hand','ic_hand'].forEach(n => { new Image().src = `art/${n}.webp`; }));
