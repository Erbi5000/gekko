// Zelf doen: verzorgen met je vinger in plaats van met knoppen.
// sproeien (vegen), poep pakken (tikken), water schenken (vasthouden), schrobben (wrijven) en voeren met de pincet.

// ---------- geluid (zonder bestanden) ----------
let geluidAan = localStorage.getItem('gekko.geluid') !== 'uit', gctx = null, ruisBuf = null;
function geluidWissel(){ geluidAan = !geluidAan; localStorage.setItem('gekko.geluid', geluidAan ? 'aan' : 'uit'); if(geluidAan) klank('ster'); return geluidAan; }
function klank(soort){
  if(!geluidAan) return;
  try{
    gctx = gctx || new (window.AudioContext || window.webkitAudioContext)(); if(gctx.state==='suspended') gctx.resume();
    const t = gctx.currentTime;
    if(!ruisBuf){ ruisBuf = gctx.createBuffer(1, gctx.sampleRate, gctx.sampleRate); const d = ruisBuf.getChannelData(0); for(let i=0;i<d.length;i++) d[i] = Math.random()*2-1; }
    const ruis = (type, f0, f1, duur, vol, q=1) => { const b = gctx.createBufferSource(), f = gctx.createBiquadFilter(), g = gctx.createGain(); b.buffer = ruisBuf;
      f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t+duur);
      g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t+duur*.15); g.gain.exponentialRampToValueAtTime(.0001, t+duur);
      b.connect(f).connect(g).connect(gctx.destination); b.start(t, Math.random()*.4, duur+.05); };
    const toon = (f, na, duur, vol, type='sine', naar=f) => { const o = gctx.createOscillator(), g = gctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t+na); o.frequency.exponentialRampToValueAtTime(naar, t+na+duur);
      g.gain.setValueAtTime(.0001, t+na); g.gain.linearRampToValueAtTime(vol, t+na+.012); g.gain.exponentialRampToValueAtTime(.0001, t+na+duur); o.connect(g).connect(gctx.destination); o.start(t+na); o.stop(t+na+duur+.02); };
    if(soort==='psst') ruis('highpass', 3200, 5200, .2, .10);
    if(soort==='water') { ruis('bandpass', 700, 1100, .22, .10, 1.4); toon(420+Math.random()*320, 0, .09, .03, 'sine', 820); }
    if(soort==='schrob') ruis('bandpass', 1500, 2300, .13, .07, .8);
    if(soort==='pluk') toon(300, 0, .09, .10, 'triangle', 170);
    if(soort==='hap') { ruis('lowpass', 1800, 380, .11, .24); toon(190, 0, .11, .13, 'triangle', 85); }
    if(soort==='ster') [659, 880, 1175].forEach((f,i) => toon(f, i*.09, .3, .06));
  }catch(e){}
}

// ---------- de laag over de bak ----------
let doeNu = null;
const PINCET = `<svg viewBox="0 0 200 200"><defs><linearGradient id="pcA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f6f7"/><stop offset=".45" stop-color="#aeb6bb"/><stop offset=".6" stop-color="#e9edef"/><stop offset="1" stop-color="#6d767c"/></linearGradient></defs>
  <path d="M8 196 Q70 104 176 8 Q190 0 196 8 Q198 16 190 24 Q92 116 8 196Z" fill="#59636a"/><path d="M4 192 Q46 92 168 4 Q184 -4 192 6 Q196 14 186 22 Q76 104 4 192Z" fill="url(#pcA)" stroke="#5a646b" stroke-width="1.5"/><path d="M120 58l16 16M128 51l16 16M136 44l16 16" stroke="#7b858b" stroke-width="2.5"/></svg>`;
function doeStart(o){
  doeStop(true); if(zoomAan){ zoomAan = false; } if(!$('#dlg').hidden) sluit(); else render(); $('#toast').hidden = true;
  const el = document.createElement('div'); el.id = 'doe';
  el.innerHTML = `<canvas></canvas><div class="gereed ${o.klas||''}">${o.tool}</div><div class="doebalk"><b>${o.tekst}</b><span class="doevul"><i></i></span></div><button class="btn ghost doestop">${o.stop||'Stoppen'}</button>`;
  $('#scenebox').append(el); $('#sSpel').classList.add('doend');
  const sc = $('#scene').getBoundingClientRect(), box = el.getBoundingClientRect(), cv = el.querySelector('canvas'), r = Math.min(devicePixelRatio||1, 2);
  cv.width = box.width*r; cv.height = box.height*r;
  const c = cv.getContext('2d'); c.scale(r, r);
  const tool = el.querySelector('.gereed'), d = doeNu = {o, el, c, tool, box, sc, neer:false, x:box.width*.62, y:box.height*.6, t0:Date.now(), klaar:false};
  const kant = () => tool.classList.toggle('om', d.x > box.width*.64);  // aan de rechterkant het gereedschap spiegelen, dan blijft het in beeld
  const zet = e => { d.x = e.clientX-box.left; d.y = e.clientY-box.top; kant(); tool.style.left = d.x+'px'; tool.style.top = d.y+'px'; };
  tool.style.left = d.x+'px'; tool.style.top = d.y+'px';
  el.onpointerdown = e => { if(e.target.closest('.doestop')) return; e.preventDefault(); try{ el.setPointerCapture(e.pointerId); }catch(x){} zet(e); d.neer = true; if(!d.klaar && o.neer) o.neer(d); };
  el.onpointermove = e => { const x = d.x, y = d.y; zet(e); if(!d.klaar && o.beweeg) o.beweeg(d, Math.hypot(d.x-x, d.y-y)); };
  el.onpointerup = el.onpointercancel = () => { if(d.neer && !d.klaar && o.op) o.op(d); d.neer = false; };
  el.querySelector('.doestop').onclick = () => { doeStop(); if(o.gestopt) o.gestopt(); };
  if(o.tik) d.klok = setInterval(() => { if(!d.klaar) o.tik(d); }, 50);
  if(o.begin) o.begin(d);
  return d;
}
function doeStop(stil){
  if(!doeNu) return; clearInterval(doeNu.klok); doeNu.el.remove(); doeNu = null; $('#sSpel').classList.remove('doend'); if(!stil) render();
}
const doeVul = (d, f, kleur) => { const i = d.el.querySelector('.doevul i'); i.style.width = clamp(f,0,1)*100+'%'; if(kleur!==undefined) i.style.background = kleur; };
const doeZeg = (d, t) => { const b = d.el.querySelector('.doebalk b'); if(b.dataset.t !== t){ b.dataset.t = t; b.textContent = t; } };
function doeKlaar(d, wacht=500){ if(d.klaar) return; d.klaar = true; clearInterval(d.klok); doeVul(d, 1, ''); klank('ster'); setTimeout(() => { if(doeNu===d){ doeStop(true); d.o.klaar(); } }, wacht); }
// van veldmaten (936 x 830) naar pixels in de laag, en terug
const naarPx = (d, x, y) => [d.sc.left-d.box.left + (x-CX0)/CW*d.sc.width, d.sc.top-d.box.top + (y-CY0)/CH*d.sc.height];
const naarVeld = d => [CX0 + (d.x-(d.sc.left-d.box.left))/d.sc.width*CW, CY0 + (d.y-(d.sc.top-d.box.top))/d.sc.height*CH];
const dierPlek = d => { const g = document.querySelector('#scene .gek'); if(!g) return null; const r = g.getBoundingClientRect(); return {x:r.left+r.width/2-d.box.left, y:r.top+r.height/2-d.box.top, w:r.width, h:r.height, el:g}; };

// Na afloop: alleen een venster als er iets nieuws te leren valt, anders een korte melding.
function naDoen(titel, html, kort){
  save(); render();
  if(/Nieuw weetje|expert bad/.test(html)) dlg(`<h2>${titel}</h2>${html}<div class="row"><button class="btn" onclick="sluit()">Oké</button></div>`);
  else toast(kort || html.replace(/<[^>]+>/g,' ').replace('🦎','').replace(/\s+/g,' ').trim());
}

// ---------- sproeien ----------
function druppels(d, x, y, n, straal){
  const c = d.c;
  for(let i=0;i<n;i++){ const a = Math.random()*6.28, r = Math.sqrt(Math.random())*straal, px = x+Math.cos(a)*r, py = y+Math.sin(a)*r, s = .8+Math.random()**3*4.2;
    const g = c.createRadialGradient(px-s*.35, py-s*.4, s*.1, px, py, s); g.addColorStop(0,'rgba(255,255,255,.95)'); g.addColorStop(.35,'rgba(225,242,255,.35)'); g.addColorStop(.8,'rgba(150,195,220,.30)'); g.addColorStop(1,'rgba(60,95,115,.45)');
    c.fillStyle = g; c.beginPath(); c.ellipse(px, py, s, s*1.12, 0, 0, 6.29); c.fill(); }
}
// zone: null = overal, of {x,y,r} in veldmaten; fout(x) geeft een tekst als daar niet gesproeid moet worden
function doeSproei({tekst, zone, keer=9, fout, klaar}){
  const vakjes = new Set(); let laatst = 0, opDier = 0, n = 0, goed = true;
  const psst = d => {
    if(Date.now()-laatst < 230) return; laatst = Date.now(); klank('psst');
    const [vx, vy] = naarVeld(d), g = !zone && dierPlek(d);
    d.tool.classList.remove('psst'); void d.tool.offsetWidth; d.tool.classList.add('psst');
    druppels(d, d.x, d.y, 26, Math.max(30, d.sc.width*.085));
    if(g && Math.abs(d.x-g.x) < g.w*.3 && Math.abs(d.y-g.y) < g.h*.3){ if(!opDier++){ S.stress = clamp(S.stress+2, 0, 100); } return doeZeg(d, `Niet op ${S.naam} zelf! Sproei eromheen.`); }
    if(zone && Math.hypot(vx-zone.x, vy-zone.y) > zone.r) return doeZeg(d, zone.mis);
    const f = fout && fout(vx, vy); if(f) return doeZeg(d, f);
    doeZeg(d, tekst);
    if(zone) n++; else { const v = Math.floor(vx/150)+'_'+Math.floor(vy/150); if(vakjes.has(v)) return; vakjes.add(v); n = vakjes.size; }
    doeVul(d, n/keer); if(n >= keer) doeKlaar(d, 700);
  };
  doeStart({tool:`<img src="art/xi_spuit.webp" alt=""><i class="nevel"></i>`, klas:'spuit', tekst, neer:psst, beweeg:d => { if(d.neer) psst(d); }, tik:d => { if(d.neer) psst(d); }, klaar,
    begin:d => { if(zone){ const [x,y] = naarPx(d, zone.x, zone.y); wijsAan(d, x, y, zone.r/CW*d.sc.width*.8); } }});
}
function wijsAan(d, x, y, r){ const e = document.createElement('i'); e.className = 'wijs'; e.style.cssText = `left:${x}px;top:${y}px;width:${r*2}px;height:${r*2}px`; d.el.prepend(e); return e; }

// ---------- poep pakken ----------
function doePoep(klaar){
  const tak = D.id==='tak', begin = S.poep.length; let los = begin;
  const pak = d => {
    const els = [...document.querySelectorAll('#scene .poep')]; let n = 0;
    els.forEach(e => { if(e.dataset.weg) return; const r = e.getBoundingClientRect(), x = r.left+r.width/2-d.box.left, y = r.top+r.height/2-d.box.top;
      if(Math.hypot(x-d.x, y-d.y) > (tak?34:30)) return;
      e.dataset.weg = 1; n++; los--; e.style.transition = 'transform .45s ease-in, opacity .45s'; e.style.transform = `translateY(${d.sc.height*.25}px) scale(.3)`; e.style.opacity = 0; });
    if(n){ klank('pluk'); d.wijs && d.wijs.remove(); d.wijs = null; d.t0 = Date.now(); d.tool.classList.remove('knijp'); void d.tool.offsetWidth; d.tool.classList.add('knijp'); doeVul(d, 1-los/begin); doeZeg(d, los ? `Goed zo! Nog ${los}.` : 'Alles weg!'); }
    if(!los) doeKlaar(d, 600);
  };
  doeStart({tool:PINCET, klas:'pincet', tekst:tak ? 'Veeg over de keuteltjes om ze op te ruimen' : 'Zoek de poep en tik erop', neer:pak, beweeg:d => { if(tak && d.neer) pak(d); }, klaar,
    gestopt:() => {}, tik:d => { // na een paar tellen zoeken krijg je een aanwijzing
      if(d.wijs || Date.now()-d.t0 < 4500) return; const e = [...document.querySelectorAll('#scene .poep')].find(e => !e.dataset.weg); if(!e) return doeKlaar(d);
      const r = e.getBoundingClientRect(); d.wijs = wijsAan(d, r.left+r.width/2-d.box.left, r.top+r.height/2-d.box.top, 34); }});
}

// ---------- water schenken ----------
function doeWater(klaar){
  const id = ['water','waterbak','waterdiep'].find(heeft), i = ip(id); let v = 0;
  doeStart({tool:`<svg viewBox="0 0 120 150"><defs><linearGradient id="kan" x1="0" x2="1"><stop offset="0" stop-color="#dff1fa" stop-opacity=".85"/><stop offset=".5" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#9cc3d8" stop-opacity=".8"/></linearGradient></defs><g transform="rotate(-28 60 75)"><path d="M84 40q34 4 30 38t-32 34" fill="none" stroke="#b9d5e3" stroke-width="9"/><path d="M14 22L4 14 26 18H88V118Q88 128 78 128H34Q24 128 24 118V36Z" fill="url(#kan)" stroke="#7fa6bb" stroke-width="2.5"/><path d="M25 62L87 88V117Q87 126 78 126H34Q25 126 25 117Z" fill="#58a9d8" fill-opacity=".6"/></g></svg>`,
    klas:'kan', tekst:'Hou je vinger op de waterbak en laat los bij het groene stuk',
    begin:d => { const [x,y] = naarPx(d, i.mx, i.my); d.bx = x; d.by = y; d.x = x; d.y = y; d.tool.style.left = x+'px'; d.tool.style.top = y+'px'; d.tool.classList.toggle('om', x > d.box.width*.64); d.br = Math.max(46, i.w/CW*d.sc.width*.62); wijsAan(d, x, y, d.br); d.el.querySelector('.doevul').classList.add('schenk'); },
    tik:d => {
      const raak = d.neer && Math.hypot(d.x-d.bx, d.y-d.by) < d.br*1.25; d.tool.classList.toggle('giet', !!raak);
      if(!raak){ if(d.neer) doeZeg(d, 'Iets dichter bij de waterbak'); return; }
      v += .022; if(Math.round(v/.022)%4===0) klank('water');
      doeZeg(d, v < .62 ? 'Nog even doorschenken…' : v < .86 ? 'Nu loslaten!' : 'Stop, stop!'); doeVul(d, v, v < .62 ? '#58a9d8' : v < .86 ? '#74b43f' : '#dc5138');
      if(v >= 1){ d.over = true; d.el.classList.add('plons'); doeZeg(d, 'Oeps, over de rand!'); d.o.klaar = () => klaar(true); doeKlaar(d, 900); }
    },
    op:d => { if(v >= .62) doeKlaar(d, 450); else if(v > 0) doeZeg(d, 'Nog niet vol genoeg. Hou nog eens vast'); }, klaar:() => klaar(false)});
}

// ---------- schrobben ----------
// Een ding afwassen in een bak met sop: wrijf het vuil weg met de spons (of een tandenborstel bij Lego).
function doeSchrob({img, naam, vies=.6, borstel, klaar}){
  const b = 300, el = document.createElement('div'); el.id = 'was';
  el.innerHTML = `<div class="wasbak"><b class="wt">Wrijf ${naam} schoon</b><div class="wd"><img src="${img}" alt=""><canvas width="${b}" height="${b}"></canvas></div><span class="doevul"><i></i></span><button class="btn ghost">Stoppen</button></div><div class="spons">${borstel ? `<svg viewBox="0 0 160 60"><rect x="0" y="18" width="150" height="15" rx="7.5" fill="#3b8fc4"/><rect x="3" y="20" width="140" height="4" rx="2" fill="#9fd2ef"/><g fill="#fdfdf8" stroke="#cfd8d8" stroke-width="1"><path d="M8 33h9v18h-9zM18 33h9v18h-9zM28 33h9v18h-9zM38 33h9v18h-9z"/></g></svg>` : '<img src="art/ic_spons.webp" alt="">'}</div>`;
  if(!$('#dlg').hidden) sluit(); document.body.append(el);
  const cv = el.querySelector('canvas'), c = cv.getContext('2d', {willReadFrequently:true}), wd = el.querySelector('.wd'), sp = el.querySelector('.spons'), vul = el.querySelector('.doevul i');
  let begin = 0, laatst = null, af = false, tel = 0;
  const som = () => { const a = c.getImageData(0,0,b,b).data; let s = 0; for(let i=3;i<a.length;i+=64) s += a[i]; return s; };
  const pic = new Image(); pic.onload = () => {
    const f = Math.min(b/pic.width, b/pic.height), w = pic.width*f, h = pic.height*f;
    for(let i=0;i<34+vies*50;i++){ const x = Math.random()*b, y = Math.random()*b, r = 14+Math.random()*34, g = c.createRadialGradient(x,y,0,x,y,r), k = ['92,78,38','70,86,40','104,72,40'][i%3];
      g.addColorStop(0, `rgba(${k},${.35+vies*.4})`); g.addColorStop(.7, `rgba(${k},${.2+vies*.25})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(0,0,b,b); }
    c.globalCompositeOperation = 'destination-in'; c.drawImage(pic, (b-w)/2, (b-h)/2, w, h); c.globalCompositeOperation = 'destination-out'; begin = som() || 1;
  }; pic.src = img;
  const dicht = () => el.remove();
  const veeg = e => {
    sp.style.left = e.clientX+'px'; sp.style.top = e.clientY+'px'; if(!laatst || !begin || af) return;
    const r = cv.getBoundingClientRect(), x = (e.clientX-r.left)/r.width*b, y = (e.clientY-r.top)/r.height*b, q = borstel ? 25 : 34;
    c.lineWidth = q*2; c.lineCap = 'round'; c.strokeStyle = 'rgba(0,0,0,.5)'; c.beginPath(); c.moveTo(laatst.x, laatst.y); c.lineTo(x+.1, y); c.stroke();
    if(Math.hypot(x-laatst.x, y-laatst.y) > 5 || !tel){ laatst = {x,y};
      if(++tel%4===1){ klank('schrob'); const s = document.createElement('i'); s.className = 'bel'; const m = 9+Math.random()*22; s.style.cssText = `left:${x/b*100+Math.random()*12-6}%;top:${y/b*100+Math.random()*12-6}%;width:${m}px;height:${m}px`; wd.append(s); setTimeout(() => s.remove(), 1500); }
      if(tel%3===0){ const p = clamp((1-som()/begin)/.86, 0, 1); vul.style.width = p*100+'%'; if(p>=1){ af = true; c.globalCompositeOperation = 'source-over'; c.clearRect(0,0,b,b); wd.classList.add('blinkt'); el.querySelector('.wt').textContent = 'Blinkend schoon!'; klank('ster'); setTimeout(() => { dicht(); klaar(); }, 1000); } } }
  };
  el.onpointerdown = e => { if(e.target.closest('button')) return; e.preventDefault(); try{ el.setPointerCapture(e.pointerId); }catch(x){} const r = cv.getBoundingClientRect(); laatst = {x:(e.clientX-r.left)/r.width*b, y:(e.clientY-r.top)/r.height*b}; tel = 0; veeg(e); };
  el.onpointermove = veeg; el.onpointerup = el.onpointercancel = () => laatst = null;
  el.querySelector('button').onclick = () => { dicht(); render(); };
}

// ---------- voeren met de pincet ----------
// Beweeg het hapje rustig vlak voor zijn neus. Te wild: dan schrikt hij.
function doePincet({img, n=3, klaar, breed=46}){
  let zin = 0, op = 0, wild = 0, weg = 0;
  const hapje = d => { d.tool.querySelector('.hapje').style.opacity = 1; };
  doeStart({tool:`${PINCET}<img class="hapje" src="${img}" style="width:${breed}px" alt="">`, klas:'pincet voert', stop:'Neerleggen', tekst:`Beweeg het hapje rustig voor ${S.naam}`,
    begin:d => { LEVEND.thuis(); hapje(d); }, beweeg:(d, v) => { d.v = Math.max(d.v||0, v); },
    tik:d => {
      const g = dierPlek(d); if(!g) return; const v = d.v||0; d.v = 0;
      if(Date.now() < weg) return;
      wild = wild*.86 + v*.14;
      const a = Math.hypot(d.x-g.x, d.y-g.y), dicht = Math.max(g.w*.62, 74);
      if(wild > 26 && a < dicht*2){ wild = 0; zin = 0; weg = Date.now()+1300; doeVul(d, 0); S.stress = clamp(S.stress+1,0,100); g.el.classList.add('schrikt'); setTimeout(() => g.el.classList.remove('schrikt'), 700); return doeZeg(d, 'Oei, te wild. Rustig aan!'); }
      if(a > dicht*1.5){ zin = Math.max(0, zin-.01); doeZeg(d, `Iets dichter bij ${S.naam}`); }
      else if(v > .4){ zin += .03; doeZeg(d, zin > .55 ? `${S.naam} loert…` : `${S.naam} ziet iets bewegen!`); }
      else { zin = Math.max(0, zin-.004); if(zin < .9) doeZeg(d, 'Beweeg het een klein beetje heen en weer'); }
      doeVul(d, zin);
      if(zin >= 1){ zin = 0; op++; weg = Date.now()+1100;
        const dx = clamp(d.x-g.x, -g.w*.45, g.w*.45), dy = clamp(d.y-g.y, -g.h*.5, g.h*.5), el = g.el;
        el.style.transition = 'translate .13s ease-in'; el.style.translate = `${dx}px ${dy}px`; setTimeout(() => { klank('hap'); if(LEVEND.lijf()) LEVEND.lijf().kauw = 1.4; d.tool.querySelector('.hapje').style.opacity = 0; }, 110);
        setTimeout(() => { el.style.transition = 'translate .8s ease-out'; el.style.translate = ''; }, 420); setTimeout(() => el.style.transition = '', 1300);
        doeZeg(d, op < n ? `Hap! Nog ${n-op}.` : 'Hap! Op!'); if(op >= n) return doeKlaar(d, 1300); setTimeout(() => { if(doeNu===d) hapje(d); }, 1000); }
    }, klaar:() => klaar(true), gestopt:() => klaar(false)});
}
const EEN = s => `art/e_${s}.webp`;
// Na het klaarmaken van insecten: met de pincet geven of loslaten en kijken.
function insectGeven(kop, txt, soort, wak, loslaten){
  const zie = wak && !plek().verstopt;
  dlg(`<h2>${kop}</h2>${txt}<div class="row">${zie?'<button class="btn ghost" id="bKijk">Loslaten</button><button class="btn" id="bPincet">Met de pincet</button>':`<button class="btn" id="bKijk">${wak?'Kijken!':'Oké'}</button>`}</div>`, {onclick: e => {
    if(e.target.id==='bKijk'){ if(wak && S.t.insect) S.t.insect.tijd = Date.now(); sluit(); if(wak) loslaten(); }
    if(e.target.id==='bPincet'){ S.t.insect.tijd = 1; doePincet({img:EEN(soort), klaar:op => {
      if(op){ S.t.pincet = true; S.stats.pincet = (S.stats.pincet||0)+1; S.t.insect.over = false; S.tam = clamp((S.tam||0)+1.5, 0, 100); save(); render(); toast(`${S.naam} at uit de pincet. Zo leert ${hij()} jou kennen!`); }
      else { save(); render(); toast('De rest ligt in het terrarium.'); } }}); }
  }});
}
