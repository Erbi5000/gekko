// Beeld: licht, schaduw, lampen als onderdeel van de bak, en iconen in één stijl.
// Lampen, meter en thermostaat zijn 3D-beelden (art/f_*), precies op de kamerfoto gepast.

// Kleur van de spullen aanpassen aan het licht op de foto.
const TINT = {
  wimper:'brightness(.88) saturate(.92) sepia(.10)', luipaard:'brightness(.95) saturate(.92)',
  baard:'brightness(.9) saturate(.92) sepia(.10)', slang:'brightness(.84) saturate(.9) sepia(.12)', tak:'brightness(.93) saturate(.9)'
};
const NACHT = 'brightness(.68) saturate(.8)';
const tint = donker => `filter:${TINT[D.id]}${donker ? ' '+NACHT : ''};`;

// Hoe een lamp of meter in de bak hangt: beeld (uit/aan), plek en maat op de foto.
const ARMATUUR = {
  wimper:{ uvb:{f:'uvbv', a:.125, x:512,y:27,w:330}, meter:{f:'meter', a:.667, x:798,y:170,w:52} },
  luipaard:{ uvb:{f:'uvbd', a:.156, x:176,y:537,w:250}, spot:{f:'spotd', a:1.08, x:560,y:476,w:104}, meter:{f:'meter', a:.667, x:300,y:640,w:50} },
  baard:{ uvb:{f:'uvbi', a:.188, x:238,y:398,w:262}, spot:{f:'spoti', a:1.27, x:566,y:404,w:66}, meter:{f:'meter', a:.667, x:662,y:472,w:44} },
  slang:{ uvb:{f:'uvbi', a:.188, x:226,y:426,w:220}, lamp:{f:'peer', a:1.48, x:566,y:420,w:34, warm:true}, thermo:{f:'thermo', a:2.6, x:636,y:452,w:27}, meter:{f:'meter', a:.667, x:214,y:474,w:42} },
  tak:{ lamp:{f:'spotd', a:1.08, x:400,y:226,w:92}, meter:{f:'meter', a:.667, x:492,y:398,w:46} }
};
for(const s in ARMATUUR) for(const id in ARMATUUR[s]){
  const it = SOORTEN[s].ITEMS[id], f = ARMATUUR[s][id];
  Object.assign(it, {bak:f, x:f.x, y:f.y, w:f.w, a:f.a});
}

function schaduwHtml(x, y, w, sterk=.55, cls=''){
  return `<div class="schaduw ${cls}" style="left:${pctX(x)};top:${pctY(y)};width:${pctW(w)};height:${pctH(w*.17)};opacity:${sterk}"></div>`;
}
const opBodem = i => i.laag==='vloer' || (D.id==='luipaard' && !i.bak && i.soort!=='licht') || (D.id==='wimper' && i.laag==='voor' && !i.bak);
const tMeter = () => S.fase==='dag' ? S.tempDag : S.tempNacht;

// Eén voorwerp in de bak, met schaduw. Vervangt losse plaatjes.
function itemHtml(id, donker){
  const i = pos(id), nacht = !!donker, k = i.bak, h = i.w*i.a;
  const sleep = verplaats ? 'sleep' : '', data = `data-id="${id}"`;
  const plek = `left:${pctX(i.x)};top:${pctY(i.y)};width:${pctW(i.w)};`;
  if(k){
    const lamp = !['meter','thermo'].includes(k.f), aan = lamp && !nacht;
    const src = `art/f_${k.f}${aan && k.f!=='peer' ? '_aan' : ''}.webp`;
    const lcd = k.f==='meter' ? `<span class="lcd">${tMeter()}°<small>${Math.round(S.luchtvocht)}%</small></span>` : k.f==='thermo' ? '<span class="lcd th">29°</span>' : '';
    return `<div class="bakding ${sleep} ${lamp?'lamp':'muurding'}" ${data} style="${plek}"><img src="${src}" style="filter:${lamp ? (nacht?'brightness(.42)':'none') : (nacht?'brightness(.5)':'brightness(.9)')}" alt="">${lcd}</div>`;
  }
  const vloer = opBodem(i);
  const s = vloer ? schaduwHtml(i.x+i.w/2, i.y+h-i.w*.035, i.w*1.06, nacht?.5:.62) : '';
  const muur = vloer ? '' : ' drop-shadow(3px 5px 4px rgba(0,0,0,.5))';
  return `${s}<img class="ding ${sleep}" ${data} src="${i.img}" style="${plek}filter:${TINT[D.id]}${nacht?' '+NACHT:''}${muur};" alt="">`;
}

// Bodem: vooraf in het juiste perspectief gezet, met schaduw aan de randen.
const VLOER = {wimper:[438,556,472,96], luipaard:[112,780,640,138], baard:[205,538.5,525,125.7], slang:[185,530.5,499,129.7], tak:[274,700,327,136]};
function vloerHtml(donker){
  const [x,y,w,h] = VLOER[D.id];
  return `<img class="soil" src="art/v_${D.id}_${S.bodem}.webp" style="left:${pctX(x)};top:${pctY(y)};width:${pctW(w)};height:${pctH(h)};${donker}" alt="">`;
}

// ---------- licht ----------
const GLAS = { // glasvlak op de foto [x0,y0,x1,y1]
  wimper:[428,86,916,648], luipaard:[106,614,757,914], baard:[190,401,734,657], slang:[178,424,684,652], tak:[246,354,624,745]
};
const vlak = ([a,b,c,d]) => `left:${pctX(a)};top:${pctY(b)};width:${pctW(c-a)};height:${pctH(d-b)};`;
// Achter de spullen: diepte in de houten bakken (zijwanden, plafond en achterrand).
function binnenLaag(nacht){
  const g = GEO[D.id]; if(!g || !g.L) return '';
  const [x0,y0,x1] = GLAS[D.id], in_ = 40, y = x => g.L(x);
  const pts = a => a.map(p=>p.join(',')).join(' ');
  const yb0 = y(x0)-g.diep, yb1 = y(x1)-g.diep;
  return `<svg class="laagsvg" viewBox="0 0 864 1152" preserveAspectRatio="none" style="left:${pctX(0)};top:${pctY(0)};width:${pctW(864)};height:${pctH(1152)}">
    <defs><linearGradient id="wl" x1="0" x2="1"><stop offset="0" stop-color="#1a0e05" stop-opacity=".62"/><stop offset="1" stop-color="#1a0e05" stop-opacity=".45"/></linearGradient>
    <linearGradient id="wr" x1="1" x2="0"><stop offset="0" stop-color="#1a0e05" stop-opacity=".55"/><stop offset="1" stop-color="#1a0e05" stop-opacity=".25"/></linearGradient>
    <linearGradient id="pl" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#120903" stop-opacity=".6"/><stop offset="1" stop-color="#120903" stop-opacity="0"/></linearGradient></defs>
    <polygon points="${pts([[x0,y0],[x0+in_,y0+14],[g.x0+38,yb0],[g.x0+2,y(g.x0)+6],[x0,y(x0)+6]])}" fill="url(#wl)"/>
    <polygon points="${pts([[x1,y0],[x1-in_,y0+14],[g.x1-38,yb1],[g.x1-2,y(g.x1)+6],[x1,y(x1)+6]])}" fill="url(#wr)"/>
    <rect x="${x0}" y="${y0}" width="${x1-x0}" height="62" fill="url(#pl)"/>
    <line x1="${x0+in_}" y1="${yb0}" x2="${x1-in_}" y2="${yb1}" stroke="#1a0e05" stroke-opacity=".5" stroke-width="5" style="filter:blur(2px)"/></svg>`;
}
// Voor de spullen: lampen, glas en de nacht.
function lichtLaag(nacht){
  const G = GLAS[D.id], [x0,y0,x1,y1] = G, cx = (x0+x1)/2;
  let h = '';
  const m = id => { const i = pos(id); return {x:i.x+i.w/2, y:i.y+i.w*i.a, w:i.w}; };
  if(!nacht){
    if(heeft('uvb') && D.ITEMS.uvb){ const u = m('uvb'), t = Math.max(u.y-6, y0);
      h += `<div class="licht" style="left:${pctX(u.x-u.w*.75)};top:${pctY(t)};width:${pctW(u.w*1.5)};height:${pctH((y1-t)*.8)};background:radial-gradient(ellipse 52% 100% at 50% 0,rgba(214,226,255,.42),rgba(214,226,255,.12) 45%,transparent 78%)"></div>`; }
    for(const id of ['spot','lamp']) if(heeft(id) && D.ITEMS[id].bak){ const u = m(id), t = Math.max(u.y-u.w*.35, y0);
      h += `<div class="licht" style="left:${pctX(u.x-130)};top:${pctY(t)};width:${pctW(260)};height:${pctH(y1-t)};filter:blur(1.6cqw)"><i class="kegel"></i></div>
        <div class="licht" style="left:${pctX(u.x-u.w*1.1)};top:${pctY(u.y-u.w*1.1)};width:${pctW(u.w*2.2)};height:${pctH(u.w*2.2)};background:radial-gradient(circle,rgba(255,205,130,.34),transparent 60%)"></div>`; }
  } else {
    if(heeft('lamp') && D.ITEMS.lamp && !D.ITEMS.lamp.bak){ const u = m('lamp');
      h += `<div class="licht" style="left:${pctX(u.x-120)};top:${pctY(u.y-150)};width:${pctW(240)};height:${pctH(240)};background:radial-gradient(circle,rgba(190,170,255,.5),transparent 65%)"></div>`; }
    h += `<div class="nachtlaag"></div><div class="licht" style="${vlak([x0,y0,x1,y0+(y1-y0)*.9])}background:radial-gradient(ellipse 60% 90% at 30% 0,rgba(130,165,235,.20),transparent 75%)"></div>`;
  }
  // spiegeling en schaduwrand van het glas
  h += `<div class="glas${D.id==='tak'?' taps':''}" style="${vlak(G)}"></div>`;
  return h;
}

// Schaduw onder het dier, loopt mee.
function dierSchaduw(p, w, hoogte){
  if(p.verstopt || p.rot || D.id==='tak') return '';
  return schaduwHtml(p.x, p.y + hoogte/2 - w*.03, w*.94, .6, 'gekschaduw');
}

// ---------- iconen ----------
const FOTO_IC = {loep:'art/ic_loep.webp', spons:'art/ic_spons.webp', steth:'art/ic_steth.webp', liniaal:'art/ic_lineaal.webp', telefoon:'art/ic_telefoon.webp', hand:'art/ic_hand.webp'};
const FOTO_EMOJI = {'🔍':'loep','🧽':'spons','🩺':'steth','📏':'liniaal','📞':'telefoon','✋':'hand','🤲':'hand','🖐':'hand','🫱':'hand'};
const icoon = (naam, cls='') => `<svg class="ic ${cls}" aria-hidden="true"><use href="#i-${naam}"/></svg>`;
const icRe = () => icoonRe || (icoonRe = new RegExp('(' + Object.keys(EMOJI_IC).sort((a,b)=>b.length-a.length).join('|') + ')\uFE0F?', 'gu'));
let icoonRe = null;
// Emoji in teksten worden iconen in één stijl, ook in dialogen en meldingen.
function iconen(root){
  if(root.nodeType===3) return icoonTekst(root);
  if(root.nodeType!==1 || root.closest('svg,input,textarea,script,style')) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), l = [];
  while(w.nextNode()) l.push(w.currentNode);
  l.forEach(icoonTekst);
}
function icoonTekst(n){
  const p = n.parentElement; if(!p || p.closest('svg,script,style,textarea')) return;
  icRe().lastIndex = 0; if(!icRe().test(n.data)) return;
  const groot = p.classList.contains('em') && !p.closest('.act') ? n.data.trim().replace('\uFE0F','') : '';
  if(FOTO_EMOJI[groot]){ p.innerHTML = `<img src="${FOTO_IC[FOTO_EMOJI[groot]]}" alt="">`; return; }
  icRe().lastIndex = 0;
  const s = document.createElement('span'); s.className = 'ict';
  s.innerHTML = n.data.replace(/[&<>]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])).replace(icRe(), (_,e) => icoon(EMOJI_IC[e]));
  n.replaceWith(...s.childNodes);
}
new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(iconen))).observe(document.body, {childList:true, subtree:true});
iconen(document.body);

const lampInBak = i => !!(i.bak && !['meter','thermo'].includes(i.bak.f));

// Tekening van een bak in de juiste verhouding, uit de maten in de naam (l x d x h).
function bakTekening(naam){
  const maat = t => { const q = t.match(/(\d+) x (\d+)(?: x (\d+))?/); return q ? [+q[1], q[2]*.45, +(q[3]||40)] : [60,20,40]; };
  const [l,d,hh] = maat(naam), alle = Object.values(D.TERRARIA).map(t => maat(t.naam));  // zelfde schaal, zodat je het verschil ziet
  const f = Math.min(...alle.map(([l,d,h]) => Math.min(80/(l+d), 58/(h+d*.6)))), L = l*f, Dx = d*f, Dy = d*f*.6, H = hh*f;
  const x = (84-L-Dx)/2, y = 62-H;
  return `<span class="baktek"><svg viewBox="0 0 84 64"><g fill="#cfe2d6" fill-opacity=".55" stroke="#3b5a45" stroke-width="1.6" stroke-linejoin="round">
    <path d="M${x} ${y}l${Dx} ${-Dy}h${L}l${-Dx} ${Dy}z"/><path d="M${x+L} ${y}l${Dx} ${-Dy}v${H}l${-Dx} ${Dy}z" fill-opacity=".35"/><path d="M${x} ${y}h${L}v${H}h${-L}z"/></g>
    <path d="M${x+1} ${y+H*.8}h${L-2}v${H*.2-1}h${2-L}z" fill="#9a7446"/></svg></span>`;
}
