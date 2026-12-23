// Nog meer zelf doen: wegen op de weegschaal, meten met de liniaal en voer mengen met lepel en water.
let handNu = null;   // het open doe-venster (klaar = meteen afmaken, gebruikt door de tests)
function zelfVenster(id, html, klaar){
  if(!$('#dlg').hidden) sluit(); $('#toast').hidden = true; const el = document.createElement('div'); el.id = 'zelf'; el.className = id; el.innerHTML = `<div class="wasbak">${html}<button class="btn ghost zstop">Stoppen</button></div>`; document.body.append(el);
  const weg = () => { el.remove(); clearInterval(el.klok); handNu = null; }; el.querySelector('.zstop').onclick = () => { weg(); render(); };
  handNu = {el, weg, klaar:() => { weg(); klaar(); }}; return el;
}

// ---------- wegen ----------
// Bakje erop, op nul zetten, dier erin, en aflezen als hij stilzit. Zo doe je het echt.
function doeWeeg(klaar){
  const g = S.gewicht, dec = g >= 100 ? 0 : 1, bak = D.id==='slang' ? 142 : D.id==='baard' ? 210 : 38, n = esc(S.naam); let stap = 0, tarra = 0, toon = 0, doel = 0, stil = 0, onrust = 0;
  const pose = D.gen ? spriteX({baard:'loop', slang:'rol'}[D.id]||'loop') : gekkoSprite('loop'), b = {wimper:[40,82], luipaard:[42,84], baard:[46,92], slang:[42,74]}[D.id] || [40,80], br = b[0] + (b[1]-b[0])*clamp(g/D.volw, 0, 1);
  const el = zelfVenster('weegt2', `<b class="wt" id="zT">Zet het bakje op de weegschaal</b>
    <div class="weegtoneel"><button class="weegbak" id="zBak" aria-label="Bakje"><i></i><span class="wdier"><img id="zDier" src="${pose}" style="width:${br}%;filter:${gekkoFilter()}" alt=""></span><u></u></button>
      <div class="schaal"><div class="plaat"></div><div class="kast"><div class="cijf" id="zCijf">0<small>g</small></div><button id="zNul">Op nul</button></div></div></div>
    <div class="row"><button class="btn" id="zVerder">Bakje erop</button></div>`, klaar);
  const t = x => el.querySelector('#zT').innerHTML = x, knop = el.querySelector('#zVerder'), cijf = el.querySelector('#zCijf'); let lijf = null;
  const zet = () => { cijf.firstChild.data = (toon < .04 && toon > -.04 ? 0 : toon).toFixed(dec).replace('.', ','); cijf.classList.toggle('stil', stap===3 && stil > .9); };
  const verder = () => {
    if(stap===0){ stap = 1; el.classList.add('erop'); doel = bak; klank('pluk'); t('Het bakje weegt ook iets. Zet de weegschaal eerst op nul'); knop.textContent = `Zet ${S.naam} erin`; knop.classList.add('ghost'); return; }
    if(stap===1 || stap===2){ stap = 3; el.classList.add('erin'); doel = bak - tarra + g; stil = 0; onrust = 1.4; klank('pluk'); if(LEEF.kan()) lijf = LEVEND.hecht(el.querySelector('#zDier'), D.id); knop.textContent = 'Lees af'; knop.classList.remove('ghost'); knop.disabled = true; t(`Wacht tot ${n} stilzit`); return; }
    if(stap===3){ if(!tarra){ t(`Hé, dat is ${doel.toFixed(dec).replace('.', ',')} gram. Het bakje telt nu mee! Zet de weegschaal op nul zonder ${n}`); stap = 1; el.classList.remove('erin'); doel = bak; knop.disabled = false; knop.classList.add('ghost'); knop.textContent = `Zet ${S.naam} erin`; return; }
      stap = 4; klank('ster'); knop.disabled = true; setTimeout(() => handNu && handNu.klaar(), 500); }
  };
  knop.onclick = verder; el.querySelector('#zBak').onclick = () => stap < 3 && (stap || !el.classList.contains('erop')) && verder();
  el.querySelector('#zNul').onclick = () => { klank('schrob'); if(stap===0) return t('Zet eerst het bakje erop'); if(stap===3) return t(`Nu niet: dan staat ${n} zelf op nul`); tarra = bak; doel = 0; stap = 2; knop.classList.remove('ghost'); t(`Goed zo, op nul. Nu mag ${n} erin`); };
  el.klok = setInterval(() => {
    toon += (doel - toon)*.35;
    if(stap===3){ onrust = Math.max(0, onrust - .05*(.5 + (S.tam||0)/70)); if(onrust <= 0 && stil <= .9 && Math.random() < .004*(1 - (S.tam||0)/110)) onrust = .8;   // een tam dier zit sneller stil
      if(onrust > 0){ stil = 0; toon += (Math.random()-.5)*Math.max(.6, g*.10)*onrust; knop.disabled = true; if(lijf && Math.random() < .08) lijf.kijkNaar(Math.random()*2-1, Math.random()*2-1, 1); if(lijf) lijf.gaat = onrust > .5 ? 1 : 0; }
      else { stil += .05; if(lijf) lijf.gaat = 0; if(stil > .9 && knop.disabled){ knop.disabled = false; t(`${n} zit stil. Lees af!`); } } }
    zet(); }, 50);
}

// ---------- meten (wandelende tak) ----------
function doeMeet(klaar){
  const cm = S.gewicht, breed = cm*5.6/.71, el = zelfVenster('meten', `<b class="wt" id="zT">Schuif de nul van de liniaal naar haar kop</b><div class="meettoneel" id="zM"><img id="zDier" src="art/xt_stok.webp" style="width:${breed}%;left:${24-breed*.29}%;filter:${filterX()}" alt=""><i class="kopstreep"></i><div class="lat" id="zL">${Array.from({length:12}, (_, i) => `<b style="left:${i*5.6}cqw">${i}</b>`).join('')}</div></div><div class="row"><button class="btn" id="zVerder" disabled>Zo goed?</button></div>`, klaar);
  LEVEND.hecht(el.querySelector('#zDier'), 'tak'); const M = el.querySelector('#zM'), L = el.querySelector('#zL'), knop = el.querySelector('#zVerder'); let x = 48, sleept = null;
  const doel = 24, zet = () => { L.style.left = x+'%'; const goed = Math.abs(x-doel) < 1.6; M.classList.toggle('goed', goed); knop.disabled = !goed; el.querySelector('#zT').textContent = goed ? 'Precies goed! Lees af waar haar lijf stopt' : 'Schuif de nul van de liniaal naar haar kop'; if(goed && !sleept) { x = doel; L.style.left = x+'%'; } };
  M.onpointerdown = e => { sleept = [e.clientX, x]; M.setPointerCapture(e.pointerId); }; M.onpointermove = e => { if(!sleept) return; x = clamp(sleept[1] + (e.clientX-sleept[0])/M.offsetWidth*100, -30, 70); zet(); }; M.onpointerup = M.onpointercancel = () => { sleept = null; zet(); };
  zet(); knop.onclick = () => { klank('ster'); handNu.klaar(); };
}

// ---------- voer mengen ----------
// Tik op de pot voor een schepje poeder, op het kannetje voor een schepje water, en roer met je vinger.
function doeMeng(doel, klaar){
  let p = 0, w = 0, roer = 0; const N = 300;
  const el = zelfVenster('mengen', `<b class="wt" id="zT">Op de pot staat: 1 schepje poeder, 2 schepjes water</b>
    <div class="mengtoneel"><button class="mpot" id="zP"><img src="art/s_poeder.webp" alt=""><b>Poeder</b><em id="cp">0</em></button><div class="kom" id="zK"><canvas width="${N}" height="${N}"></canvas><svg class="lepel" id="zLe" viewBox="0 0 60 200"><defs><linearGradient id="lpG" x1="0" x2="1"><stop offset="0" stop-color="#8f989d"/><stop offset=".45" stop-color="#f7fafb"/><stop offset="1" stop-color="#79838a"/></linearGradient></defs><path d="M26 74h8l5 120q-9 8-18 0Z" fill="url(#lpG)"/><ellipse cx="30" cy="42" rx="20" ry="36" fill="url(#lpG)" stroke="#6d777d"/><ellipse cx="30" cy="44" rx="14" ry="28" fill="#5d666c" opacity=".35"/></svg></div><button class="mpot" id="zW"><svg viewBox="0 0 100 110"><path d="M14 16L6 10 24 12H78V94Q78 104 68 104H30Q20 104 20 94V26Z" fill="#e8f4fa" fill-opacity=".9" stroke="#7fa6bb" stroke-width="3"/><path d="M21.500 40H76.500V93Q76.500 102 68 102H30Q21.500 102 21.500 93Z" fill="#5fb0dd" fill-opacity=".75"/><path d="M78 30q22 2 18 32t-18 26" fill="none" stroke="#9fc3d4" stroke-width="7"/></svg><b>Water</b><em id="cw">0</em></button></div>
    <div class="meteruit" id="zU"></div><div class="row"><button class="btn ghost" id="zLeeg">Opnieuw</button><button class="btn" id="bOp" disabled>In het voerbakje</button></div>`, () => klaar(p||1, w||2));
  const cv = el.querySelector('canvas'), c = cv.getContext('2d'), K = el.querySelector('#zK'), Le = el.querySelector('#zLe'), kleur = () => { const r = p ? w/p : 9; return r < 2 ? '#b3621c' : r > 2 ? '#f0b877' : '#e08a2c'; };
  const leeg = () => { p = w = roer = 0; c.globalCompositeOperation = 'source-over'; c.fillStyle = '#f3ede2'; c.fillRect(0, 0, N, N); meld(); };
  const vlek = (x, y, r, k) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, k); g.addColorStop(.75, k); g.addColorStop(1, k + '00'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
  function meld(){
    const r = p ? w/p : 0; let t, k = '';
    if(!p && !w) t = `${isBaby() ? 'Een baby heeft aan 1 schepje poeder genoeg.' : 'Een gekko eet maar een klein beetje. 1 of 2 schepjes poeder is genoeg.'}`; else if(!p) t = 'Alleen water? Dan is het nog geen voer!'; else if(!w) t = 'Droog poeder. Er moet water bij.';
    else if(roer < 1) t = 'Roer nu goed met je vinger, tot alle klontjes weg zijn.'; else if(r < 2) t = 'Te dik, als koekdeeg. Er moet meer water bij.'; else if(r > 2) t = 'Te dun, als soep. Er moet meer poeder bij.'; else if(p > doel*2) t = 'Goed gemengd, maar wel heel veel.'; else { t = 'Perfect! Zo dik als ketchup.'; k = 'good'; }
    el.querySelector('#zU').innerHTML = expert(t, k); el.querySelector('#cp').textContent = p; el.querySelector('#cw').textContent = w; el.querySelector('#bOp').disabled = !p || !w || roer < 1;
  }
  el.querySelector('#zP').onclick = () => { if(p >= 6) return; p++; roer = 0; klank('schrob'); const x = N*(.36 + Math.random()*.28), y = N*(.36 + Math.random()*.28); for(let i=0;i<150;i++){ const a = Math.random()*6.3, q = Math.sqrt(Math.random())*N*.17; c.fillStyle = ['#c9762a','#dc8f3f','#b5651f','#e8a55b'][i%4]; c.beginPath(); c.arc(x + Math.cos(a)*q, y + Math.sin(a)*q, 2 + Math.random()*6, 0, 7); c.fill(); } meld(); };
  el.querySelector('#zW').onclick = () => { if(w >= 12) return; w++; roer = 0; klank('water'); const x = N*(.3 + Math.random()*.4), y = N*(.3 + Math.random()*.4); c.globalAlpha = .55; vlek(x, y, N*.2, '#bfe0ee'); c.globalAlpha = .7; vlek(x-14, y-16, N*.035, '#ffffff'); c.globalAlpha = 1; meld(); };
  let laatst = null, tel = 0;
  const veeg = e => { const r = cv.getBoundingClientRect(), x = (e.clientX-r.left)/r.width*N, y = (e.clientY-r.top)/r.height*N; Le.style.left = clamp(x/N*100, 14, 86)+'%'; Le.style.top = clamp(y/N*100, 14, 86)+'%'; if(!laatst) return laatst = [x, y];
    const dx = x-laatst[0], dy = y-laatst[1], a = Math.hypot(dx, dy); if(a < 3) return;
    if(p && w && Math.hypot(x-N/2, y-N/2) < N*.52){   // echt smeren: neem het stuk onder de lepel mee
      const q = N*.15, stuk = document.createElement('canvas'); stuk.width = stuk.height = q*2; const s = stuk.getContext('2d'); s.drawImage(cv, laatst[0]-q, laatst[1]-q, q*2, q*2, 0, 0, q*2, q*2); s.globalCompositeOperation = 'destination-in'; const g = s.createRadialGradient(q, q, q*.2, q, q, q); g.addColorStop(0, 'rgba(0,0,0,.8)'); g.addColorStop(1, 'rgba(0,0,0,0)'); s.fillStyle = g; s.fillRect(0, 0, q*2, q*2); c.drawImage(stuk, x-q, y-q);
      roer = Math.min(1, roer + a/N*.10); c.globalAlpha = .05 + roer*.12; vlek(x, y, N*.24, kleur()); c.globalAlpha = 1; if(roer > .55){ c.globalAlpha = (roer-.5)*.09; c.fillStyle = kleur(); c.fillRect(0, 0, N, N); c.globalAlpha = 1; }
      if(++tel % 9 === 0) klank('schrob'); if(roer >= 1 && el.querySelector('#bOp').disabled){ klank(w===2*p ? 'ster' : 'pluk'); meld(); }
    } laatst = [x, y]; };
  K.onpointerdown = e => { e.preventDefault(); K.setPointerCapture(e.pointerId); laatst = null; veeg(e); if(!p || !w) meld(); }; K.onpointermove = e => { if(laatst) veeg(e); }; K.onpointerup = K.onpointercancel = () => laatst = null;
  el.querySelector('#zLeeg').onclick = leeg; el.querySelector('#bOp').onclick = () => handNu.klaar(); leeg();
}
