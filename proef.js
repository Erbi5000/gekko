// De Zorgproef: echte dagen goed zorgen, om aan papa en mama te laten zien. En het fotoboek met bijzondere momenten.
// S.echt[dagIdx] = {n:{taak:1}, d:{taak:1}}: wat er op die echte dag nodig was en wat er gedaan is. Doorgeklikte dagen tellen niet.

const TAAK = {
  water:['Vers water','water','u_drup'], eten:['Eten geven','','u_voer'], sproei:['Sproeien','sproei','u_spuit'], schoon:['Schoonmaken','schoon','u_pincet'], kijk:['Goed kijken of alles gezond is','kijk','u_loep']
};
// Wat hoort er vandaag bij? [taak, nodig, gedaan]
function takenNu(){
  const t = S.t, l = [];
  if(heeftWater()) l.push(['water', true, S.waterDag===S.dag]);
  if(D.id==='wimper' || D.id==='luipaard'){ const ja = !!(t.insect || t.gevoerd || S.bakje); l.push(['eten', ja || voerDag(), ja]); }
  if(D.id==='baard') l.push(['eten', true, !!t.groente]);
  if(D.id==='slang') l.push(['eten', S.verzadigd<50 || !!t.muis, !!t.muis]);
  if(D.id==='tak') l.push(['eten', (S.blad||0)<40 || !!t.blad, !!t.blad || (S.blad||0)>=40]);
  if(D.id==='wimper') l.push(['sproei', true, !!(t.sproei || t.sproeiDag)]);
  if(D.id==='tak') l.push(['sproei', S.luchtvocht<50 || !!t.sproei, !!t.sproei]);
  if(D.id==='luipaard' && heeft('vochtig')) l.push(['sproei', S.mos<30 || !!t.mos, !!t.mos]);
  const vuil = (D.id==='tak' ? S.poep.length>8 : S.poep.length>0) || (S.bakVies && !S.bakje) || !!schoonHint();
  l.push(['schoon', vuil || !!t.schoon, !vuil]);
  l.push(['kijk', true, !!(t.kijk || t.kijkKlaar || t.hand)]);
  return l;
}
function proefBij(){
  if(!S || !S.naam) return null;
  S.echt = S.echt || {}; const i = TEST || S.dagIdx==null ? dagIndex() : S.dagIdx, r = S.echt[i] = S.echt[i] || {n:{}, d:{}};
  takenNu().forEach(([id, nodig, klaar]) => { if(nodig && !S.geklikt) r.n[id] = 1; if(klaar && (nodig || r.n[id])) r.d[id] = 1; });
  const oud = Object.keys(S.echt); if(oud.length > 400) delete S.echt[oud[0]];
  return r;
}
const dagScore = r => { if(!r) return 0; const n = Object.keys(r.n), g = n.filter(k => r.d[k]).length; return !n.length || g===0 ? 0 : g===n.length ? 2 : 1; };  // 0 = gemist, 1 = half, 2 = goed
function proefStand(){
  const p = S.proef; if(!p) return null;
  const nu = dagIndex(), l = []; for(let i=p.start; i<=(p.af||nu); i++) l.push([i, dagScore(S.echt && S.echt[i])]);
  return {l, goed:l.filter(x=>x[1]===2).length, half:l.filter(x=>x[1]===1).length, mis:l.filter(x=>x[1]===0 && x[0]!==nu).length};
}
// het knopje in de bak
function proefKnop(){
  const b = $('#bProef'); if(!b) return; b.hidden = !S.naam; if(!S.naam) return;
  const r = proefBij(), n = Object.keys(r.n), g = n.filter(k => r.d[k]).length, p = S.proef && proefStand();
  if(p && !S.proef.af && p.goed >= S.proef.doel){ S.proef.af = dagIndex(); S.sterren = (S.sterren||0)+S.proef.doel; save(); klank('ster'); setTimeout(() => { if($('#dlg').hidden && !doeNu) diploma(); }, 900); }
  b.innerHTML = `<span class="tel">${n.map(k => `<i class="${r.d[k]?'ja':''}"></i>`).join('')}</span><b>${n.length && g===n.length ? 'Alles gedaan!' : 'Vandaag '+g+' van '+n.length}</b>`;
}
const datum = i => new Date(i*864e5).toLocaleDateString('nl-NL', {day:'numeric', month:'long', timeZone:'UTC'});
function proef(){
  const r = proefBij(), p = S.proef, st = proefStand(), n = esc(S.naam); save();
  let h = `<h2>🏆 Zorgproef met ${n}</h2>`;
  h += `<p><b>Dit heeft ${n} vandaag nodig:</b></p><div class="taken">${Object.keys(r.n).map(k => `<button data-taak="${k}" class="${r.d[k]?'ja':''}">${plaatje(k==='eten'?(HAP[D.id]||'u_voer'):TAAK[k][2])}<span>${TAAK[k][0]}</span><i>${r.d[k]?'✓':''}</i></button>`).join('')}</div>`;
  if(!p) h += expert(`Wil jij aan papa en mama laten zien dat je goed voor een dier kunt zorgen? Start de Zorgproef. Het gaat om echte dagen: doorklikken telt niet mee.`) + `<div class="row"><button class="btn ghost" data-doel="14">14 goede dagen</button><button class="btn" data-doel="30">30 goede dagen</button></div>`;
  else {
    h += `<p><b>${p.af ? 'Gehaald!' : st.goed+' van de '+p.doel+' goede dagen'}</b></p><span class="doevul breed"><i style="width:${Math.min(100, st.goed/p.doel*100)}%"></i></span>${stempels(st)}`;
    h += `<p class="small">Een dag gemist? Dat mag, je proef gaat gewoon verder. Hij duurt dan alleen een dag langer.</p>`;
  }
  h += `<div class="row">${p&&p.af?'<button class="btn" data-dip="1">Mijn diploma</button>':''}<button class="btn ghost" data-ouders="1">Laat zien aan papa en mama</button><button class="btn" onclick="sluit()">${p&&p.af?'Sluiten':'Verder'}</button></div>`;
  dlg(h, {onclick: e => {
    const b = e.target.closest('button'); if(!b) return;
    if(b.dataset.doel){ S.proef = {doel:+b.dataset.doel, start:dagIndex()}; klank('ster'); save(); proef(); }
    if(b.dataset.dip) diploma();
    if(b.dataset.ouders) boek('ouders');
    const k = b.dataset.taak; if(k){ sluit(); if(k==='eten') openGroep('voeren'); else if(k==='sproei' && D.id==='luipaard') actie('mos'); else actie(TAAK[k][1]); }
  }});
}
function stempels(st){
  const nu = dagIndex(), l = st.l.slice(-42);
  return `<div class="stempels">${l.map(([i,s]) => `<i class="s${s}${i===nu?' nu':''}" title="${datum(i)}">${s===2?'✓':s===1?'½':i===nu?'':'·'}</i>`).join('')}</div>`;
}
// voor de ouders: eerlijke cijfers over echte dagen, en vragen om samen over te praten
function ouderProef(){
  const nu = dagIndex(), e = S.echt || {}, van = S.proef ? S.proef.start : Math.min(nu, ...Object.keys(e).map(Number)), tot = S.proef && S.proef.af || nu;
  let goed = 0, half = 0, mis = 0; const verg = {}, l = [];
  for(let i=van; i<=tot; i++){ const s = dagScore(e[i]); l.push([i,s]); if(i===nu && s<2) continue; s===2?goed++:s===1?half++:mis++; if(e[i]) Object.keys(e[i].n).forEach(k => { if(!e[i].d[k]) verg[k] = (verg[k]||0)+1; }); }
  const top = Object.entries(verg).sort((a,b)=>b[1]-a[1])[0], n = esc(S.naam);
  const V = [`Waarom heeft ${n} kalk of goed licht nodig?`, `Hoe zie je dat ${n} ziek is?`, `Wie zorgt er voor ${n} als we op vakantie zijn?`, `Wat vind je leuk aan zorgen, en wat minder?`, `Wat doe je als je een dag geen zin hebt?`, `Wat kost een echte ${D.naam} per maand, denk je?`, `Wat mag je nooit doen met een ${D.naam}?`];
  if(D.id==='slang') V[0] = `Waarom heeft ${n} een warme en een koele kant nodig?`; if(D.id==='tak') V[0] = `Wat doe je met de eitjes van ${n}?`;
  return `<div class="card rapport"><b>Echt gezorgd sinds ${datum(van)}</b><div class="drie"><span class="s2"><b>${goed}</b>goede dagen</span><span class="s1"><b>${half}</b>half gedaan</span><span class="s0"><b>${mis}</b>gemist</span></div>
    ${stempels({l})}<p class="small">Dit zijn echte dagen op de kalender. Doorgeklikte speeldagen tellen niet mee.${top ? ` Het vaakst vergeten: <b>${TAAK[top[0]][0].toLowerCase()}</b> (${top[1]} keer).` : ''}</p></div>
    <div class="card"><b>Om samen over te praten</b><ul>${[0,1,2].map(i => `<li>${V[(nu+i*2)%V.length]}</li>`).join('')}</ul></div>`;
}
// ---------- diploma ----------
function diploma(){
  if(!S.proef.kind) return dlg(`<h2>🏆 Je hebt de Zorgproef gehaald!</h2><p>Je hebt ${S.proef.doel} echte dagen goed voor ${esc(S.naam)} gezorgd. Daar horen een diploma en ${S.proef.doel} sterren bij.</p><p><b>Welke naam komt erop?</b></p>
    <input class="namein" id="dNaam" maxlength="24" autocomplete="off" enterkeyhint="done"><div class="row"><button class="btn" id="bDip">Maak mijn diploma</button></div>`,
    {onclick: e => { if(e.target.id!=='bDip') return; const v = $('#dNaam').value.trim(); if(!v) return $('#dNaam').focus(); S.proef.kind = v; save(); diploma(); }});
  dlg(`<h2>🏆 Diploma</h2><div id="dipl"><p>Even tekenen…</p></div><div class="row"><button class="btn ghost" id="bDeel">Opslaan of delen</button><button class="btn" onclick="sluit()">Klaar</button></div>`);
  tekenDiploma().then(cv => { const im = new Image(); im.src = cv.toDataURL('image/jpeg', .92); im.alt = 'Diploma'; const d = $('#dipl'); if(!d) return; d.replaceChildren(im);
    $('#bDeel').onclick = () => cv.toBlob(async b => { const f = new File([b], 'zorgdiploma.jpg', {type:'image/jpeg'});
      try{ if(navigator.canShare && navigator.canShare({files:[f]})) return await navigator.share({files:[f]}); }catch(x){ if(x.name==='AbortError') return; }
      const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'zorgdiploma.jpg'; a.click(); toast('Je diploma is opgeslagen.'); }, 'image/jpeg', .92); });
}
const laadPlaat = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
async function tekenDiploma(){
  const W = 1000, H = 1400, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d'), st = proefStand(), p = S.proef;
  const pose = D.id==='slang' ? 'rol' : 'loop', [hout, kamer, dier, bodem] = await Promise.all([laadPlaat('art/u_hout.webp'), laadPlaat(`art/p_${D.id}.webp`), laadPlaat(`art/${beeldNaam(pose)}.webp`), laadPlaat(`art/w_${S.bodem}.webp`)]);
  if(document.fonts) await document.fonts.ready;
  if(hout) for(let x=0;x<W;x+=hout.width) for(let y=0;y<H;y+=hout.height) c.drawImage(hout, x, y); else { c.fillStyle = '#c98d52'; c.fillRect(0,0,W,H); }
  c.shadowColor = 'rgba(50,25,5,.5)'; c.shadowBlur = 26; c.fillStyle = '#fdf4e4'; c.fillRect(56,56,W-112,H-112); c.shadowBlur = 0; c.strokeStyle = '#c99a63'; c.lineWidth = 4; c.strokeRect(80,80,W-160,H-160);
  c.textAlign = 'center'; const f = (g,w=900) => c.font = `${w} ${g}px Nunito, sans-serif`;
  const schrijf = (t, y, g, k='#4a2d12', w=900) => { f(g,w); while(c.measureText(t).width > W-240 && g > 18) f(--g,w); c.fillStyle = k; c.fillText(t, W/2, y); };
  schrijf('Zorgdiploma', 196, 92, '#7a4a20'); schrijf('Dit diploma is van', 262, 32, '#80603f', 800); schrijf(p.kind, 348, 74, '#3f7326');
  const fx = 180, fy = 392, fw = 640, fh = 440; c.save(); c.beginPath(); c.roundRect ? c.roundRect(fx,fy,fw,fh,26) : c.rect(fx,fy,fw,fh); c.clip();
  if(kamer){ const s = Math.max(fw/kamer.width, fh/kamer.height); c.drawImage(kamer, fx+(fw-kamer.width*s)/2, fy-kamer.height*s*.06, kamer.width*s, kamer.height*s); }
  if(bodem) c.drawImage(bodem, fx, fy+fh*.56, fw, fh*.44);
  if(dier){ const s = Math.min(fw*.84/dier.width, fh*.72/dier.height), w = dier.width*s, h = dier.height*s, x = fx+(fw-w)/2, y = fy+fh-h-34; c.fillStyle = 'rgba(20,8,0,.4)'; c.beginPath(); c.ellipse(fx+fw/2, y+h-8, w*.44, 18, 0, 0, 6.3); c.fill(); c.filter = gekkoFilter() || 'none'; c.drawImage(dier, x, y, w, h); c.filter = 'none'; }
  c.restore(); c.strokeStyle = '#8d5a2b'; c.lineWidth = 7; c.beginPath(); c.roundRect ? c.roundRect(fx,fy,fw,fh,26) : c.rect(fx,fy,fw,fh); c.stroke();
  schrijf(`${S.naam}, ${D.naam}`, 894, 40); schrijf(`${p.doel} echte dagen goed verzorgd`, 962, 50, '#3f7326'); schrijf(`van ${datum(p.start)} tot en met ${datum(p.af)}`, 1010, 28, '#80603f', 800);
  schrijf('Elke dag eten, water, schoonmaken en goed kijken.', 1068, 28, '#4a2d12', 800); if(st.mis || st.half) schrijf(`${st.half ? st.half+(st.half===1?' dag':' dagen')+' half gedaan' : ''}${st.half&&st.mis?', ':''}${st.mis ? st.mis+(st.mis===1?' dag':' dagen')+' gemist' : ''}. En toch doorgezet!`, 1108, 26, '#80603f', 800);
  c.strokeStyle = '#a07a50'; c.lineWidth = 2.5; [[150,430],[570,850]].forEach(([a,b]) => { c.beginPath(); c.moveTo(a,1240); c.lineTo(b,1240); c.stroke(); }); f(24,800); c.fillStyle = '#80603f'; c.fillText('Handtekening verzorger', 290, 1276); c.fillText('Handtekening papa of mama', 710, 1276);
  return cv;
}

// ---------- fotoboek ----------
// [id, titel, raadsel zolang je het niet hebt gezien, wanneer, houding]
const MOMENT = [
  ['eerste','De eerste dag','', () => true, 'loop'],
  ['pincet','Eten uit de pincet','Hij eet iets wat jij vasthoudt', () => S.t.pincet || S.stats.pincet, 'lik'],
  ['jacht','Op jacht','Iets kleins loopt weg, maar niet ver genoeg', () => D.id!=='slang' && D.id!=='tak' && S.stats.insect>0, 'lik'],
  ['vervel','Een nieuw jasje','Zijn huid wordt opeens dof', () => S.vervelBezig || S.huid || S.stats.vervel, 'rust'],
  ['ruik','Even aan je hand ruiken','Iets met je hand', () => (S.tam||0)>=20, 'lik'],
  ['hand','Op je hand','Alleen als hij je echt vertrouwt', () => (S.tam||0)>=70, 'voor'],
  ['sexe','Jongen of meisje?','Kijk aan de onderkant als hij groter is', () => S.sexBekend && D.id!=='tak', 'voor'],
  ['groot','Geen baby meer','Goed eten en wachten', () => !isBaby(), 'loop'],
  ['volw','Helemaal volwassen','Dit duurt weken', () => isVolw(), 'rust'],
  ['staart','Staart kwijt','Dit gebeurt soms als hij heel erg schrikt', () => !D.gen && S.staart!==true, 'loop'],
  ['nieuw','Een nieuwe staart','Dat kan alleen een luipaardgekko', () => D.id==='luipaard' && S.staart==='nieuw', 'loop'],
  ['beter','Weer beter','Goed kijken en op tijd hulp halen', () => S.stats.ziektes.length>0 && !Object.keys(S.ziek).length, 'voor'],
  ['week','Zeven goede dagen','Echte dagen, met alles gedaan', () => Object.values(S.echt||{}).filter(r => dagScore(r)===2).length>=7, 'voor'],
  ['proef','Zorgproef gehaald','Laat zien dat je het kunt', () => S.proef && S.proef.af, 'voor']
];
const momenten = () => MOMENT.filter(m => D.gen ? !['staart','nieuw'].includes(m[0]) && !(D.id==='tak' && ['hand','ruik','sexe','pincet','jacht'].includes(m[0])) && !(D.id==='slang' && m[0]==='jacht') : D.id==='luipaard' || m[0]!=='nieuw');
const fotoPose = p => D.id==='slang' ? ({loop:'kruip', lik:'kop', rust:'rol', voor:'kop'})[p] : D.id==='tak' ? 'loop' : D.id==='baard' && p==='lik' ? 'eet' : p;
function fotoKijk(){
  if(!S || !S.naam) return;
  const eerst = !S.album, a = S.album = S.album || {}; let nieuw = null;
  momenten().forEach(([id, titel,, als, pose]) => { if(a[id]) return; let ja = false; try{ ja = als(); }catch(e){} if(!ja) return;
    a[id] = {dag: id==='eerste' ? 1 : S.dag, i: dagIndex(), f:`${beeldNaam(fotoPose(pose))}`, k:gekkoFilter()}; nieuw = titel; });
  if(nieuw){ save(); if(!eerst && !doeNu) setTimeout(() => { if($('#toast').hidden && $('#dlg').hidden && !doeNu) toast(`📖 Nieuwe foto in je fotoboek: ${nieuw}`); }, 2900); }
}
function album(){
  fotoKijk(); const a = S.album, l = momenten();
  return `<p class="small">${Object.keys(a).filter(k => l.some(m => m[0]===k)).length} van de ${l.length} momenten met ${esc(S.naam)}. De rest komt vanzelf, als je goed blijft zorgen en kijken.</p><div class="fotos">${l.map(([id,titel,raadsel],n) => { const f = a[id];
    return f ? `<figure style="rotate:${[-1.6,1.2,-.6,1.8][n%4]}deg"><div style="background-image:url(art/w_${S.bodem}.webp),url(art/p_${D.id}.webp)"><img src="art/${f.f}.webp" style="filter:${f.k}" alt=""></div><figcaption><b>${titel}</b>dag ${f.dag}</figcaption></figure>` : `<figure class="leeg"><div>?</div><figcaption>${raadsel}</figcaption></figure>`; }).join('')}${filmKaartjes()}</div>`;
}
