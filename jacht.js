// ===== OP JACHT =====
// Het spelletje van Mijn Gekko: je bent zelf het dier, in de natuur. Sluipen, stilstaan, de goede hapjes kiezen en op tijd schuilen.
// Alles klopt met het echte dier: wat hij eet, wie zijn vijand is en wat hij doet als hij schrikt. Geen klok en geen verliezen.
const JSPEL = {
  wimper:{plek:'het regenwoud', goed:['mot','krekel','vijg'], fout:['vuurvlieg','rups'], vijand:'uil', bereik:.62, sprong:.16,
    uitleg:'In het wild springt een wimpergekko \'s nachts van tak naar tak. Hij snoept van rijp fruit en vangt insecten.', betrapt:n => `${n} schrikt en vlucht! In het echt kan een wimpergekko nu zijn staart loslaten. Die groeit nooit meer aan.`,
    weet:['Wimpergekko\'s wonen op eilanden bij Australië. Mensen dachten dat ze uitgestorven waren, tot ze in 1994 werden teruggevonden.','Met duizenden piepkleine haartjes onder zijn tenen plakt een wimpergekko zelfs aan glas.','Zijn ogen vangen heel veel licht. Daardoor ziet een gekko in het donker nog kleuren.']},
  luipaard:{plek:'de rotsige steppe', goed:['krekel','kever','sprinkhaan'], fout:['vuurvlieg','rups'], vijand:'uil', bereik:.66, sprong:.10, kwis:1,
    uitleg:'Een luipaardgekko jaagt in de schemering tussen de stenen. Hij sluipt, kwispelt met zijn staart en hapt dan toe.', betrapt:n => `${n} schrikt en rent weg! In het echt kan een luipaardgekko nu zijn staart loslaten. Er groeit een nieuwe aan, maar die is korter en dikker.`,
    weet:['Vlak voor hij toehapt trilt een luipaardgekko met de punt van zijn staart, net als een kat.','In zijn dikke staart bewaart hij vet. Daar kan hij lang op teren als er weinig eten is.','Luipaardgekko\'s hebben klauwtjes in plaats van plaktenen. Daar lopen ze goed mee over stenen, maar glas lukt niet.']},
  baard:{plek:'de rode woestijn', goed:['sprinkhaan','kever','bloem'], fout:['oleander','rups'], vijand:'roofvogel', bereik:.62, sprong:0, tong:1,
    uitleg:'Een baardagaam is overdag wakker. Hij eet insecten, maar ook bloemen en blaadjes.', betrapt:n => `${n} schrikt! In het echt zet hij nu zijn baard op en doet hij zijn bek wijd open, zodat hij groot en gevaarlijk lijkt.`,
    weet:['Een baardagaam plukt kleine hapjes op met zijn plakkerige tong.','Zwaaien met een voorpoot betekent bij baardagamen: ik ben klein, doe me niets.','Bovenop zijn kop zit een soort derde oog. Dat merkt licht en schaduw op, bijvoorbeeld van een vogel boven hem.']},
  slang:{plek:'het maisveld', goed:['muis'], fout:['pad'], vijand:'uil', bereik:.72, sprong:0, geur:1,
    uitleg:'Een korenslang zoekt muizen bij akkers en schuren. Boeren zijn daar blij mee. Volg de pootafdrukken en ruik met je tong.', betrapt:n => `${n} schrikt en kruipt snel weg! Een korenslang ratelt dan met zijn staart in de droge bladeren, zodat hij op een ratelslang lijkt.`,
    weet:['Een slang ruikt met zijn tong. Aan de twee puntjes merkt hij van welke kant de geur komt.','Een korenslang heeft geen gif. Hij slikt een muis in zijn geheel door en hoeft daarna een week niet te eten.','Slangen hebben geen oren aan de buitenkant. Ze voelen trillingen in de grond met hun kaak.']},
  tak:{plek:'de braamstruik', goed:['braam','eik'], fout:['taxus','laurier'], vijand:'uil', bereik:.40, sprong:0,
    uitleg:'Een wandelende tak eet \'s nachts blaadjes. Kijk goed welk blad het is. En hoor je een uil? Dan ben je gewoon een takje.', betrapt:n => `${n} laat zich vallen en houdt zich stokstijf! Verliest een jonge wandelende tak een poot, dan groeit die terug bij het vervellen.`,
    weet:['Een wandelende tak wiegt bij het lopen heen en weer, net als een takje in de wind.','Bijna alle wandelende takken zijn vrouwtjes. Ze leggen eitjes zonder dat er een mannetje nodig is.','De langste wandelende tak ter wereld is meer dan 60 centimeter lang, met de poten erbij.']}
};
const JLUCHT = {uil:'Een uil', roofvogel:'Een roofvogel'};

// ---------- geluid ----------
function jKlank(soort, kracht=1){
  if(!geluidAan) return;
  try{
    if(!gctx) klank('stil'); if(!gctx) return; const t = gctx.currentTime, toon = (f, na, duur, vol, type='sine', naar=f) => { const o = gctx.createOscillator(), g = gctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t + na); o.frequency.exponentialRampToValueAtTime(naar, t + na + duur); g.gain.setValueAtTime(.0001, t + na); g.gain.linearRampToValueAtTime(vol, t + na + duur*.2); g.gain.exponentialRampToValueAtTime(.0001, t + na + duur); o.connect(g).connect(gctx.destination); o.start(t + na); o.stop(t + na + duur + .02); };
    const ruis = (f, duur, vol, q=1) => { if(!ruisBuf) return; const b = gctx.createBufferSource(), l = gctx.createBiquadFilter(), g = gctx.createGain(); b.buffer = ruisBuf; l.type = 'bandpass'; l.frequency.value = f; l.Q.value = q; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + duur); b.connect(l).connect(g).connect(gctx.destination); b.start(t, Math.random()*.5, duur + .02); };
    if(soort === 'uil'){ toon(400, 0, .22, .11, 'sine', 370); toon(410, .34, .16, .09, 'sine', 380); toon(390, .58, .55, .13, 'sine', 330); }
    if(soort === 'roofvogel') toon(2300, 0, .75, .045, 'sawtooth', 1350);
    if(soort === 'stap') ruis(1600 + Math.random()*1200, .06, .035*kracht, .8);
    if(soort === 'krekel') for(let i=0;i<3;i++) toon(4300, i*.055, .035, .010*kracht);
    if(soort === 'weg') ruis(2600, .18, .10, .7);
    if(soort === 'fout'){ toon(240, 0, .16, .09, 'triangle', 170); toon(180, .15, .22, .09, 'triangle', 120); }
  }catch(_){}
}

const jLuid = () => `<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z" fill="currentColor"/>${geluidAan ? '<path d="M15.5 9a4.5 4.5 0 0 1 0 6M18.3 6.5a8.3 8.3 0 0 1 0 11"/>' : '<path d="M16 9.5l5 5M21 9.5l-5 5"/>'}</svg>`;

// ---------- vooraf ----------
function jachtKaart(){
  const J = JSPEL[D.id], n = (S.best && S.best.jacht || 0) + 1, naam = esc(S.naam), slaapt = !wakker();
  dlg(`<div class="jkaart"><img src="art/jk_${D.id}.webp" alt=""><h2>Op jacht</h2></div>
    <p>${slaapt ? `${naam} slaapt en droomt van ${J.plek}.` : `Hoe zou ${naam} leven in ${J.plek}?`} ${J.uitleg}</p>
    <div class="jgoed"><div><b>Lekker</b>${J.goed.map(k => `<span>${JVOER[k].naam}</span>`).join('')}</div><div class="nee"><b>Pas op!</b><span>Niet alles is gezond.</span></div></div>
    <p class="small">Dit is een spel. Laat een echt dier nooit buiten los.</p>
    <div class="row"><button class="btn ghost" onclick="sluit()">Terug</button><button class="btn" id="jStart">${n > 1 ? `Start ronde ${n}` : 'Start'}</button></div>`,
    {onclick: e => { if(e.target.id === 'jStart') jacht(); }});
}

// ---------- spelen ----------
async function jacht(ronde, zaad){
  if(jacht.bezig || window.jachtNu) return; jacht.bezig = true; const s0 = S; if(!window.THREE) toast('De natuur wordt gebouwd…');
  const kan = await jLaad() && jKan(); jacht.bezig = false; if(S !== s0 || !$('#sSpel').classList.contains('on')) return;
  if(!kan) return dlg(`<h2>Op jacht</h2>${expert('Dit spel kan op dit toestel nu niet worden getekend. Probeer het later nog eens, of op een andere tablet.','warn')}${ok()}`);
  $('#dlg').hidden = $('#toast').hidden = true; const soort = D.id, J = JSPEL[soort], N = ronde || (S.best && S.best.jacht || 0) + 1, naam = esc(S.naam), T = THREE, R = JT.r;
  const el = document.createElement('div'); el.id = 'jacht'; if(!JWERELD[soort].nacht) el.className = 'licht';
  el.innerHTML = `<div class="jrand"></div><div class="jtop"><button class="jx" aria-label="Stoppen">×</button><div class="jstand"></div><button class="jg" aria-label="Geluid">${jLuid()}</button></div><div class="jzeg" hidden></div><div class="jpijl" hidden><i></i></div><div class="jgevaar" hidden></div>`;
  const cv = R.domElement; el.prepend(cv); document.body.append(el);
  const w = jWereld(soort, zaad || 1 + Math.floor(Math.random()*1e6)), ik = new JachtDier(soort, S.morph, {anis:Math.min(8, R.capabilities.getMaxAnisotropy())}); w.scene.add(ik.groep);
  const schuil = w.schuil, thuis = schuil[0]; ik.plaats(thuis.x, thuis.z, Math.PI/2); for(let i=0;i<24;i++) ik.stap(1/60, .5, Math.PI/2);
  const st = {t:0, wil:null, neer:null, doel:null, gegeten:0, missers:[], gezien:0, slag:null, slik:0, kauw:0, vogel:null, volgV:rnd(15, 20), naarHuis:false, klaar:false, stil:0, lawaai:0, ring:0, geenV:0, ver:0, krekelT:2, tipS:0}, nGoed = Math.min(7, 3 + Math.floor((N - 1)/2)), nFout = Math.min(5, 1 + Math.floor(N/2));
  let W = 0, H = 0, ratio = Math.min(devicePixelRatio || 1, 2), zegT = 0, traag = 0;
  const maat = () => { W = el.clientWidth; H = el.clientHeight; R.setPixelRatio(ratio); R.setSize(W, H, false); w.kijk(ik.x, ik.z, 0, W, H); }; maat(); addEventListener('resize', maat);
  const $z = el.querySelector('.jzeg'), zeg = (t, ms=2600) => { $z.innerHTML = t; $z.hidden = false; $z.classList.remove('op'); void $z.offsetWidth; $z.classList.add('op'); clearTimeout(zegT); zegT = setTimeout(() => $z.hidden = true, ms); };
  const stand = () => el.querySelector('.jstand').innerHTML = Array.from({length:nGoed}, (_, i) => `<i class="${i < st.gegeten ? 'ja' : ''}"></i>`).join('');
  stand();
  // hapjes neerzetten: eerst de goede, dan de verkeerde
  const eten = [], plek = van => { for(let q=0;q<200;q++){ const a = rnd(0, 6.28), d = rnd(2.4, JR - 1.4), x = Math.cos(a)*d, z = Math.sin(a)*d; if(w.vrij(x, z, .45) && w.vrij(x, z, .16, w.groen) && eten.every(p => Math.hypot(p.x - x, p.z - z) > (q < 120 ? 2.6 : 1.4)) && schuil.every(h => Math.hypot(h.x - x, h.z - z) > 1.2)) return [x, z]; } return [rnd(-4, 4), rnd(3, 5)]; };
  const zet = (type, goed) => { const [x, z] = plek(), {g, leef} = jVoer(type, w), p = {type, goed, x, z, g, leef, h:rnd(0, 6.28), alert:0, f:rnd(0, 7), V:JVOER[type], y:0, rust:rnd(1, 4)}; const s = soort === 'slang' ? 1.3 : soort === 'tak' ? 1.15 : 1.25; g.scale.setScalar(s); g.position.set(x, 0, z); p.ring = w.plat(w.ringT, 0xffffff, 0, .7, false); eten.push(p); return p; };
  for(let i=0;i<nGoed;i++) zet(J.goed[(i + N) % J.goed.length], true); for(let i=0;i<nFout;i++) zet(J.fout[(i + N) % J.fout.length], false);
  // rimpels van je eigen lawaai, het licht bij je huis en pootafdrukken van muizen
  const rimpel = Array.from({length:5}, () => { const q = w.plat(w.ringT, 0xffffff, 0, 1, false); q.t = 9; return q; }), huisG = w.plat(w.gloedT, 0xffd88a, 0, 2.6), tikG = w.plat(w.ringT, 0xffffff, 0, .5, false);
  let print = null; if(J.geur){ const pg = w.bij(new T.CylinderGeometry(.021, .021, .002, 7)); print = {n:0, m:new T.InstancedMesh(pg, w.bij(new T.MeshBasicMaterial({color:0x140b05, transparent:true, opacity:.75, depthWrite:false})), 420), M:new T.Matrix4()}; print.m.count = 0; print.m.frustumCulled = false; w.scene.add(print.m);
    print.zet = (x, z, h) => { for(const k of [-1, 1]) for(const v of [0, .055]){ print.M.makeTranslation(x + Math.cos(h)*v - Math.sin(h)*k*(.034 + v*.3), .008, z + Math.sin(h)*v + Math.cos(h)*k*(.034 + v*.3)); print.m.setMatrixAt(print.n % 420, print.M); print.n++; } print.m.count = Math.min(420, print.n); print.m.instanceMatrix.needsUpdate = true; };
    eten.filter(p => p.goed).forEach(p => { let x = p.x, z = p.z, h = Math.atan2(-z, -x) + rnd(-.5, .5); for(let i=0;i<13;i++){ print.zet(x, z, h + Math.PI); x += Math.cos(h)*.27; z += Math.sin(h)*.27; h += rnd(-.32, .32); } }); }
  const neus = () => ik.neus, afst = p => Math.hypot(p.x - neus()[0], p.z - neus()[2]), onder = () => schuil.find(h => Math.hypot(h.x - ik.x, h.z - ik.z) < h.r), vol = () => st.gegeten >= nGoed;
  ik.opStap = (x, z) => { if(st.t > .5) jKlank('stap', clamp(ik.v/1.6, .15, 1)); };

  // toeslaan: een korte, snelle uitval
  function slag(p){
    if(st.slag || st.klaar || p.op) return; const [nx, , nz] = neus(), h = Math.atan2(p.z - nz, p.x - nx); st.slag = {p, t:0, x:ik.x, z:ik.z, h, d:Math.max(0, Math.hypot(p.x - nx, p.z - nz) - (J.tong ? .34 : .05))}; st.doel = null; if(ik.soort !== 'tak') jKlank('weg');
  }
  function gepakt(p){
    p.op = true; p.ring.material.opacity = 0; p.g.visible = false; if(p.g.gl) p.g.gl.visible = false; ik.tong = 0;
    if(p.goed){ st.gegeten++; st.kauw = soort === 'slang' ? 0 : 1.1; if(soort === 'slang') st.slik = .001; klank('hap'); stand(); const nog = nGoed - st.gegeten; if(nog) zeg(`<b>${hoofd(JVOER[p.type].naam)}!</b> Nog ${nog}.`, 2000); else { st.naarHuis = true; zeg(`<b>Buikje vol!</b> Kruip nu terug naar je schuilplek.`, 4200); } }
    else { st.missers.push(p.type); st.schud = 1; jKlank('fout'); zeg(`<b>Bah, een ${JVOER[p.type].naam}!</b> ${JVOER[p.type].fout}`, 6500); }
  }
  const hoofd = t => t[0].toUpperCase() + t.slice(1), inBereik = () => eten.filter(p => !p.op && afst(p) < J.bereik + (p.vlucht ? -1 : 0)).sort((a, b) => afst(a) - afst(b));

  // bediening: vasthouden = erheen, dichtbij = sluipen, ver weg = rennen, tikken = happen
  const punt = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  cv.onpointerdown = e => { e.preventDefault(); try{ cv.setPointerCapture(e.pointerId); }catch(_){} st.neer = {id:e.pointerId, p:punt(e), p0:punt(e), t:st.t, echt:performance.now()}; st.stilTip = 0; };
  cv.onpointermove = e => { if(st.neer && e.pointerId === st.neer.id) st.neer.p = punt(e); };
  cv.onpointerup = cv.onpointercancel = e => { const n = st.neer; if(!n || e.pointerId !== n.id) return; st.neer = null; if(e.type !== 'pointerup' || performance.now() - n.echt > 260 || Math.hypot(n.p[0] - n.p0[0], n.p[1] - n.p0[1]) > 16) return; tik(n.p); };
  function tik([px, py]){
    if(st.klaar || st.vlucht) return; const g = w.naarGrond(px, py, W, H), p = inBereik().sort((a, b) => Math.hypot(a.x - g[0], a.z - g[1]) - Math.hypot(b.x - g[0], b.z - g[1]))[0];
    if(p && (Math.hypot(p.x - g[0], p.z - g[1]) < .75 || Math.hypot(ik.x - g[0], ik.z - g[1]) < .7)) return slag(p); st.doel = g; tikG.position.set(g[0], .014, g[1]); tikG.t = 0;
  }
  const TOETS = {ArrowUp:[0,-1], ArrowDown:[0,1], ArrowLeft:[-1,0], ArrowRight:[1,0], w:[0,-1], s:[0,1], a:[-1,0], d:[1,0]}, druk = new Set();
  const toets = e => { if(!$('#dlg').hidden) return; if(e.key === ' ' || e.key === 'Enter'){ e.preventDefault(); if(e.type === 'keydown' && !e.repeat){ const p = inBereik()[0]; if(p) slag(p); } return; } if(e.key === 'Shift') st.shift = e.type === 'keydown'; if(!TOETS[e.key]) return; e.preventDefault(); e.type === 'keydown' ? druk.add(e.key) : druk.delete(e.key); }; addEventListener('keydown', toets); addEventListener('keyup', toets);
  el.querySelector('.jx').onclick = () => stop(); el.querySelector('.jg').onclick = e => { geluidWissel(); e.currentTarget.innerHTML = jLuid(); };

  // ---------- een tijdstap ----------
  function stap(dt){
    st.t += dt; const J_ = JDIER[soort]; let wil = 0, hoek = null;
    if(st.klaar){}
    else if(st.vlucht){ const h = st.vlucht.h, dx = h.x - ik.x, dz = h.z - ik.z; st.vlucht.t -= dt; if(Math.hypot(dx, dz) < .35 || st.vlucht.t < 0){ st.vlucht = null; } else { wil = J_.snel*1.35; hoek = Math.atan2(dz, dx); } }
    else if(st.slag){ const s = st.slag; s.t += dt; const du = soort === 'tak' ? .5 : .17, voor = J.kwis && s.t < .42 ? 1 : 0, t = clamp((s.t - (J.kwis ? .42 : 0))/du, 0, 1), e = t*t*(3 - 2*t); ik.kwis = voor; ik.sluip = voor ? 1 : 0; hoek = s.h; ik.h = ik.h + Math.atan2(Math.sin(s.h - ik.h), Math.cos(s.h - ik.h))*Math.min(1, dt*14); if(!voor){ ik.x = s.x + Math.cos(s.h)*s.d*e; ik.z = s.z + Math.sin(s.h)*s.d*e; ik.af += s.d*dt/du; ik.hoog = Math.sin(t*3.14)*J.sprong; ik.buk = J.sprong ? 0 : t; if(J.tong) ik.tong = Math.sin(Math.min(1, t*1.1)*1.57)*.34; } if(t >= 1){ const p = s.p; st.slag = null; ik.hoog = 0; gepakt(p); } }
    else {
      let g = null; if(st.neer && performance.now() - st.neer.echt > (handNu3() ? 0 : 130)) g = w.naarGrond(...st.neer.p, W, H); if(druk.size){ let x = 0, z = 0; druk.forEach(k => { x += TOETS[k][0]; z += TOETS[k][1]; }); if(x || z){ const l = Math.hypot(x, z), a = st.shift ? .9 : 3; g = [ik.x + x/l*a, ik.z + z/l*a]; } }
      if(g){ st.doel = null; const [nx, , nz] = neus(), d = Math.hypot(g[0] - nx, g[1] - nz), dm = Math.hypot(g[0] - ik.x, g[1] - ik.z); if(d > .16 && dm > .25){ hoek = Math.atan2(g[1] - ik.z, g[0] - ik.x); wil = d < 1.25 ? .30 + d*.28 : Math.min(J_.snel, .65 + (d - 1.25)*1.35); } }
      else if(st.doel){ const [nx, , nz] = neus(), d = Math.hypot(st.doel[0] - nx, st.doel[1] - nz); if(d < .18 || (st.doelT = (st.doelT || 0) + dt) > 9){ st.doel = null; st.doelT = 0; } else { hoek = Math.atan2(st.doel[1] - ik.z, st.doel[0] - ik.x); wil = Math.min(.66, .25 + d*.4); } } else st.doelT = 0;
      ik.sluip += ((wil > 0 && wil < .72 ? 1 : 0) - ik.sluip)*(1 - Math.exp(-dt*6)); const na = inBereik()[0]; ik.kwis += ((J.kwis && na && na.goed && ik.v < .4 ? 1 : 0) - ik.kwis)*(1 - Math.exp(-dt*5)); ik.buk *= Math.exp(-dt*6); ik.tong *= Math.exp(-dt*9);
      if(soort === 'slang'){ const q = (st.t % 2.3)/.5; if(q < 1) ik.tong = Math.sin(q*3.14)*(.10 + .02*Math.sin(st.t*50)); }
      // hij kijkt naar wat het dichtste bij is
      const k = eten.filter(p => !p.op && afst(p) < 1.8).sort((a, b) => afst(a) - afst(b))[0]; ik.kijkW = k ? clamp(Math.atan2(Math.sin(Math.atan2(k.z - ik.z, k.x - ik.x) - ik.h), Math.cos(Math.atan2(k.z - ik.z, k.x - ik.x) - ik.h)), -.75, .75) : Math.sin(st.t*.5)*.35*(Math.sin(st.t*.23) > 0 ? 1 : 0);
    }
    ik.kauw = st.kauw > 0 ? 1 : 0; st.kauw -= dt; ik.schud = st.schud > 0 ? 1 : 0; st.schud -= dt; if(st.slik){ st.slik += dt; ik.slik = .2 + st.slik*.55; if(st.slik > 2.4){ st.slik = 0; ik.slik = undefined; } }
    // botsen: stenen, stammen en de rand
    const doelH = hoek; if(st.om){ st.om.t -= dt; if(st.om.t < 0 || wil < .05) st.om = null; else if(hoek !== null) hoek = st.om.h; }   // langs een steen of stam heen lopen
    if(!st.slag) ik.stap(dt, wil, hoek); else { ik.v = 0; ik.stap(dt, 0, null); }
    if(!st.vlucht || st.vlucht.t < 3.4) for(const h of w.hard){ const dx = ik.x - h.x, dz = ik.z - h.z, d = Math.hypot(dx, dz), m = h.r + (soort === 'slang' ? .06 : .12); if(d < m && d > .001){ ik.x = h.x + dx/d*m; ik.z = h.z + dz/d*m; if(wil > .1 && doelH !== null && Math.cos(doelH - Math.atan2(dz, dx)) < .1){ if(!st.om) st.om = {z:Math.sin(doelH - Math.atan2(dz, dx)) >= 0 ? 1 : -1}; st.om.t = .45; st.om.h = Math.atan2(dz, dx) + st.om.z*1.40; } } }
    const rd = Math.hypot(ik.x, ik.z); if(rd > JR - .3){ ik.x *= (JR - .3)/rd; ik.z *= (JR - .3)/rd; }
    st.stil = ik.v < .05 ? st.stil + dt : 0;
    // lawaai: rennen is te horen
    const hard = clamp((ik.v - .85)/1.2, 0, 1); st.ring -= dt; if(hard > .1 && st.ring < 0){ st.ring = .42; const q = rimpel.find(q => q.t > 1) || rimpel[0]; q.t = 0; q.k = hard; q.position.x = ik.x; q.position.z = ik.z; } rimpel.forEach(q => { q.t += dt*1.1; q.material.opacity = q.t < 1 ? (1 - q.t)*.30*q.k : 0; q.scale.set(.5 + q.t*4.4, 1, .5 + q.t*4.4); });
    if(tikG.t !== undefined){ tikG.t += dt; tikG.material.opacity = Math.max(0, .5 - tikG.t); }
    // prooien
    const oor = 2.5 + Math.min(1.3, N*.13), be = st.slag || st.vlucht ? null : inBereik()[0];
    for(const p of eten){ if(p.op) continue; const d = afst(p), V = p.V;
      if(p.vlucht){ const q = p.vlucht; q.t += dt; const t = clamp(q.t/q.d, 0, 1), e = V.wijs === 'loop' ? t : t*(2 - t); p.x = q.x0 + (q.x1 - q.x0)*e; p.z = q.z0 + (q.z1 - q.z0)*e; p.y = V.wijs === 'spring' ? Math.abs(Math.sin(t*3.14*q.n))*.42 : V.wijs === 'vlieg' ? Math.sin(t*3.14)*.85 : Math.abs(Math.sin(q.t*26))*.02; if(print && p.type === 'muis' && (q.s = (q.s || 0) + dt) > .10){ q.s = 0; print.zet(p.x, p.z, p.h); } if(t >= 1){ p.vlucht = null; p.alert = .25; p.y = 0; } }
      else if(V.schrik && p.goed){ p.alert = clamp(p.alert + (hard*Math.max(0, 1 - d/oor)*2.6*V.schrik + (d < .34 && !st.slag ? 1.2 : 0) - (hard < .05 ? .42 : .1))*dt, 0, 1); if(p.alert >= 1 && !(st.slag && st.slag.p === p)) schrik(p); p.rust -= dt; if(p.rust < 0 && d > 1.6){ p.rust = rnd(2, 6); const a = p.h + rnd(-1.2, 1.2), x = p.x + Math.cos(a)*.35, z = p.z + Math.sin(a)*.35; if(w.vrij(x, z, .2) && Math.hypot(x, z) < JR - .8){ p.h = a; p.vlucht = {x0:p.x, z0:p.z, x1:x, z1:z, t:0, d:V.wijs === 'spring' ? .32 : .7, n:1}; if(V.wijs === 'spring') p.vlucht.d = .3; } } }
      p.g.position.set(p.x, p.y, p.z); p.g.rotation.y = -p.h; p.leef(st.t + p.f, p); const o = p.ring; o.position.x = p.x; o.position.z = p.z; const zien = p === be || (p.alert > .06 && !p.vlucht); o.material.opacity += ((zien ? .85 : 0) - o.material.opacity)*(1 - Math.exp(-dt*9)); o.material.color.set(p.alert > .06 && p !== be ? (p.alert > .6 ? 0xff5a3c : 0xffb43c) : 0x9dff7a); const rs = p === be ? .60 + .05*Math.sin(st.t*7) : .55 + p.alert*.35; o.scale.set(rs, 1, rs);
    }
    if(be && !st.uitlegTik){ st.uitlegTik = 1; zeg(J.geur ? 'Dichtbij genoeg. <b>Tik op de muis!</b>' : `Een ${be.V.naam}! Is dat lekker? <b>Tik erop om te happen.</b>`, 4200); }
    vogel(dt); huis(dt);
    // schuilplek doorzichtig als je eronder zit
    for(const h of schuil){ const in_ = Math.hypot(h.x - ik.x, h.z - ik.z) < h.r + .25, m = h.m.material; m.opacity += ((in_ ? .38 : 1) - m.opacity)*(1 - Math.exp(-dt*7)); m.depthWrite = m.opacity > .9; h.m.castShadow = m.opacity > .7; }
    // vooruit kijken in de looprichting
    st.krekelT -= dt; if(st.krekelT < 0 && w.W.nacht){ st.krekelT = rnd(.5, 2.4); jKlank('krekel', rnd(.4, 1)); }
    st.ver += ((clamp(ik.v/J_.snel, 0, 1)) - st.ver)*(1 - Math.exp(-dt*1.5)); const kx = soort === 'slang' ? -.7 : -.25; w.kijk(ik.x + Math.cos(ik.h)*(kx + ik.v*.42), ik.z + Math.sin(ik.h)*(kx + ik.v*.42), dt, W, H, st.ver*(soort === 'slang' ? 1.3 : 1));
  }
  const handNu3 = () => window.jachtTest;
  function schrik(p){ jKlank('weg'); const weg = Math.atan2(p.z - ik.z, p.x - ik.x); let b = null; for(let i=0;i<24;i++){ const a = weg + rnd(-.9, .9)*(1 + i/12), l = rnd(1.8, 2.7), x = p.x + Math.cos(a)*l, z = p.z + Math.sin(a)*l; if(Math.hypot(x, z) < JR - .9 && w.vrij(x, z, .3)){ b = [x, z, a, l]; break; } } if(!b){ p.alert = .3; return; } p.h = b[2]; p.vlucht = {x0:p.x, z0:p.z, x1:b[0], z1:b[1], t:0, d:b[3]/(p.V.wijs === 'loop' ? 2.6 : 2.9), n:2}; st.gemist = (st.gemist || 0) + 1; if(st.gemist < 3 || st.gemist % 3 === 0) zeg('Weg is hij! <b>Hij hoorde je rennen.</b> Houd je vinger dichterbij, dan sluip je.', 3800); }

  // ---------- gevaar uit de lucht ----------
  const $g = el.querySelector('.jgevaar');
  function vogel(dt){
    if(st.klaar) return; const q = st.vogel;
    if(!q){ if(st.slag || st.vlucht) return; st.volgV -= dt; if(st.volgV > 0) return; const a = rnd(0, 6.28); st.vogel = {t:0, a, s:0}; jKlank(J.vijand); $g.hidden = false; $g.className = 'jgevaar'; $g.innerHTML = `<b>${JLUCHT[J.vijand]}!</b><span>Sta stil of schuil</span>`; el.classList.add('gevaar'); return; }
    q.t += dt; const A = 1.9, B = 3.4 + Math.min(1.4, N*.12), t = (q.t - A*.55)/(B + A*.45), v = w.vogel; v.material.opacity = clamp(Math.min(t*5, (1 - t)*5), 0, 1)*(w.W.nacht ? .62 : .5); const l = (t - .5)*11; if(q.t < A + B*.4){ q.x = ik.x; q.z = ik.z; } v.position.set(q.x + Math.cos(q.a)*l, .02, q.z + Math.sin(q.a)*l); v.rotation.y = -q.a - Math.PI/2; v.scale.set(3.6*(1 + .06*Math.sin(q.t*4)), 1, 3.6);
    if(q.t > A && q.t < A + B - .3 && !q.gezien){ const veilig = !!onder(); if(q.t - dt <= A){ $g.classList.add('nu'); $g.innerHTML = `<b>${veilig ? 'Goed verstopt' : 'Niet bewegen'}</b><span>Hij kijkt…</span>`; } if(!veilig && ik.v > .16) q.s += dt; if(q.s > .22){ q.gezien = true; st.gezien++; st.slag = null; st.doel = null; st.neer = null; ik.hoog = 0; const h = schuil.slice().sort((a, b) => Math.hypot(a.x - ik.x, a.z - ik.z) - Math.hypot(b.x - ik.x, b.z - ik.z))[0]; st.vlucht = {h, t:5}; jKlank('weg'); jKlank(J.vijand); zeg(J.betrapt(naam), 6500); } }
    if(q.t > A + B){ st.vogel = null; st.volgV = rnd(20, 30) - Math.min(7, N*.5); v.material.opacity = 0; $g.hidden = true; el.classList.remove('gevaar'); if(!q.gezien) zeg(onder() ? '<b>Weg is hij.</b> Slim, onder je schuilplek ziet niemand je.' : '<b>Weg is hij.</b> Doodstil zitten werkt: een vogel ziet vooral wat beweegt.', 3200); }
  }

  // ---------- de weg wijzen en thuiskomen ----------
  const $p = el.querySelector('.jpijl');
  function huis(dt){
    huisG.position.x = thuis.x; huisG.position.z = thuis.z; huisG.material.opacity += ((st.naarHuis ? .55 + .2*Math.sin(st.t*3) : 0) - huisG.material.opacity)*(1 - Math.exp(-dt*4));
    let d = st.naarHuis ? thuis : null; if(!d){ const l = eten.filter(p => !p.op && p.goed).sort((a, b) => afst(a) - afst(b)); if(l[0]){ const [x, y] = w.naarScherm(l[0].x, .1, l[0].z, W, H); if(x > 20 && x < W - 20 && y > 90 && y < H - 20) st.geenV = 0; else { st.geenV += dt; if(st.geenV > 1.5) d = l[0]; } } }
    if(d && !st.klaar){ const [x, y] = w.naarScherm(d.x, .1, d.z, W, H), [ax, ay] = w.naarScherm(ik.x, .1, ik.z, W, H), binnen = x > 40 && x < W - 40 && y > 110 && y < H - 50; const h = Math.atan2(y - ay, x - ax), m = Math.min((h ? Math.abs((W/2 - 44)/Math.cos(h)) : W), Math.abs((H/2 - 96)/Math.sin(h || .01))); $p.hidden = binnen; $p.style.transform = `translate(${clamp(ax + Math.cos(h)*m, 40, W - 40)}px,${clamp(ay + Math.sin(h)*m, 120, H - 60)}px) rotate(${h}rad)`; $p.classList.toggle('thuis', st.naarHuis); } else $p.hidden = true;
    if(st.naarHuis && !st.klaar && !st.vogel && !st.vlucht && Math.hypot(ik.x - thuis.x, ik.z - thuis.z) < .6){ st.klaar = true; ik.sluip = 1; klank('ster'); zeg(`<b>${naam} is weer veilig thuis.</b>`, 2500); setTimeout(einde, 1700); }
  }
  function einde(){
    if(window.jachtNu !== api) return; stop(true); const goedK = !st.missers.length, onge = !st.gezien, eerste = !S.t.jachtster; S.best = S.best || {}; S.best.jacht = Math.max(S.best.jacht || 0, N); if(eerste){ S.t.jachtster = true; S.sterren = (S.sterren || 0) + 1; } S.jachtW = (S.jachtW || 0) + 1; save();
    const rij = (ja, t) => `<li class="${ja ? 'ja' : ''}">${t}</li>`;
    dlg(`<div class="jkaart"><img src="art/jk_${soort}.webp" alt=""><h2>Buikje vol!</h2></div><ul class="jlijst">${rij(true, `${nGoed} hapjes gevangen`)}${rij(goedK, goedK ? 'Alleen gezonde hapjes gekozen' : `Vergist in: ${[...new Set(st.missers)].map(k => JVOER[k].naam).join(' en ')}`)}${rij(onge, onge ? `Niet gezien door de ${J.vijand}` : `De ${J.vijand} zag je bewegen`)}</ul>
      ${eerste ? '<p>Je krijgt een ⭐ voor vandaag.</p>' : ''}${expert('<b>Wist je dat?</b> ' + J.weet[(S.jachtW - 1) % J.weet.length], 'good')}
      <div class="row"><button class="btn ghost" onclick="sluit()">Klaar</button><button class="btn" id="jNog">Ronde ${N + 1}</button></div>`, {onclick: e => { if(e.target.id === 'jNog') jacht(N + 1); }});
  }
  let raf = 0, vorig = 0; const lus = nu => { raf = requestAnimationFrame(lus); if(window.jachtTest || document.hidden || !$('#dlg').hidden){ vorig = nu; return; } const echt = (nu - vorig)/1000; vorig = nu; const dt = Math.min(.045, echt || .016); stap(dt); w.teken(st.t, dt, ik.x, ik.z);
    // haalt het toestel het niet, dan iets minder scherp tekenen
    if(st.t > 1.5){ traag = traag*.97 + echt*.03; if(traag > .030 && ratio > 1){ ratio = Math.max(1, ratio - .35); traag = 0; maat(); } } };
  function stop(klaar){ if(window.jachtNu !== api) return; cancelAnimationFrame(raf); clearTimeout(zegT); removeEventListener('resize', maat); removeEventListener('keydown', toets); removeEventListener('keyup', toets); cv.onpointerdown = cv.onpointermove = cv.onpointerup = cv.onpointercancel = null; window.jachtNu = null; ik.weg(); w.weg(); cv.remove(); el.remove(); if(!klaar) sluit(); }
  const api = window.jachtNu = {st, ik, w, eten, stap, tik, slag, schuil, thuis, N, stop, teken:(dt=.016) => w.teken(st.t, dt, ik.x, ik.z), kapot(){ stop(true); dlg(`<h2>Op jacht</h2>${expert('Het tekenen stopte even. Start het spel gerust opnieuw.','warn')}${ok()}`); }};
  zeg(N === 1 ? `<b>Houd je vinger op de grond</b> en ${naam} loopt erheen. Dichtbij is sluipen, ver weg is rennen.` : `<b>Ronde ${N}.</b> Vang ${nGoed} hapjes en kruip weer naar huis.`, 5200);
  requestAnimationFrame(n => { vorig = n; lus(n); });
}
