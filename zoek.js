// ===== ZOEK MIJ =====
// Camouflagespel: je eigen dier zit verstopt in een zoekplaat die elke keer opnieuw wordt opgebouwd uit foto's.
// De plaat wordt net zo lang verschoven tot het dier deels verstopt is, maar zijn kop nog te zien is. Er is dus altijd een eerlijke oplossing.
const ZSPEL = {
  wimper:{plek:'het regenwoud', kop:{rust:[0,.1,.3,.95], loop:[0,0,.28,.6], b:[0,0,.3,.7]}, extra:{img:'art/e_krekels.webp', n:3, een:'krekel', meer:'krekels', maat:.042},
    kaart:'In het wild hangt een wimpergekko overdag doodstil tussen de bladeren.',
    weet:['De wimpers boven zijn ogen en de rand op zijn rug maken zijn omtrek rommelig. Daardoor lijkt een wimpergekko minder op een dier en meer op een blaadje of een stuk schors.','Een wimpergekko kan van kleur veranderen. \'s Nachts worden zijn kleuren vaak feller en overdag weer fletser. Dat heet opvlammen.','Stilzitten is het halve werk. Veel vogels zien iets vooral als het beweegt.']},
  luipaard:{plek:'de rotsige steppe', kop:{rust:[0,.3,.28,1], loop:[0,0,.28,.6], b:[0,0,.3,.7]}, extra:{img:'art/e_meelwormen.webp', n:3, een:'meelworm', meer:'meelwormen', maat:.042},
    kaart:'In het wild schuilt een luipaardgekko overdag tussen de stenen en het droge gras.',
    weet:['Vlekken breken zijn omtrek in stukjes. Van een afstand zie je geen gekko, maar steentjes en schaduw.','Jonge luipaardgekko\'s hebben brede banden. Pas als ze groeien, veranderen die in vlekken.','Helemaal wit of fel oranje is door mensen gefokt. In het wild zou zo\'n dier veel sneller opvallen dan een gele met vlekken.']},
  baard:{plek:'de rode woestijn', kop:{rust:[.62,0,1,.9], loop:[.66,0,1,.6], b:[.66,0,1,.6]}, extra:{img:'art/e_krekels.webp', n:3, een:'krekel', meer:'krekels', maat:.042},
    kaart:'Een wilde baardagaam zit graag op een steen of tak in de zon. Dan moet hij wel goed opgaan in de kleuren.',
    weet:['Baardagamen lijken vaak op de grond waar ze wonen. Op rode grond leven rodere dieren dan op grijze grond.','Een baardagaam kan lichter en donkerder worden. Donker warmt sneller op in de zon, licht blijft koeler.','Komt er gevaar aan, dan drukt een baardagaam zich plat tegen de grond. Zo heeft hij bijna geen schaduw.']},
  slang:{plek:'de rand van het maisveld', kop:{rol:[.62,.42,.96,.72], kruip:[.74,.68,1,1], b:[.55,.25,1,.75]}, extra:{img:'art/e_dubia.webp', n:3, een:'kever', meer:'kevers', maat:.040},
    kaart:'Een korenslang ligt graag opgerold tussen droge bladeren en oud hout.',
    weet:['Oranje lijkt een opvallende kleur, maar tussen droge bladeren zie je een korenslang bijna niet.','Een korenslang lijkt een beetje op de giftige koperkop. Daardoor denken mensen soms dat hij gevaarlijk is, terwijl hij geen gif heeft.','De vlekken op zijn rug maken het lastig om te zien waar de slang begint en waar hij ophoudt.']},
  tak:{plek:'de braamstruik', kop:{stok:[.0,.0,.45,.6], loop:[.0,0,.45,.6], b:[.55,0,1,.6]}, extra:{img:'art/c_ei.webp', n:3, een:'eitje', meer:'eitjes', maat:.030},
    kaart:'Een wandelende tak is de kampioen van het verstoppen. Hij lijkt precies op een takje.',
    weet:['Een wandelende tak legt zijn voorpoten recht naar voren, langs zijn kop. Zo lijkt hij één lang takje.','Ook de eitjes zijn vermomd: die lijken op zaadjes.','Waait het? Dan wiegt een wandelende tak mee, net als de blaadjes om hem heen.']}
};
// naam: [plaatje, breedte (deel van de plaat), draaien, kans]
const ZWERELD = {
  wimper:{muur:1, grond:'art/j_schors.webp', diep:'9,20,8', gloed:'214,240,150', lagen:[[62,.30],[52,.27],[40,.25],[15,.27]],
    dingen:[['c_pothos',1,.6,5],['c_rank',.62,3,4],['c_blad',1.15,.5,3],['i_liaan',.85,.35,5],['c_hang',.62,.3,3],['c_vet',.5,3,1],['i_bladeren',.7,3,2],['i_kurktak',1.35,1.4,3],['kurkbuis',1.2,1.2,1]], steun:'i_kurktak', dek:['c_rank','c_pothos','i_liaan','i_bladeren']},
  tak:{muur:1, grond:'art/j_mos.webp', diep:'10,22,6', gloed:'255,246,190', lagen:[[66,.30],[58,.27],[46,.24],[15,.24]],
    dingen:[['c_braam',1.05,3,6],['c_doorn',1.35,3,6],['xi_eik',.9,3,3],['c_braamblad',.42,3,5],['xi_klimop',1,3,2],['twijg',1.3,3,7]], steun:'twijg', dek:['c_braamblad','c_braam','twijg']},
  luipaard:{grond:'art/j_steppe.webp', diep:'38,26,12', gloed:'255,226,160', tint:'196,160,104', n:150, maat:.20,
    dingen:[['xi_steen',1,.12,6],['n_lei',1.35,.08,4],['lp_i_lei',.95,.12,2],['lp_i_grot',1.1,.05,1.2],['xi_tak',1.2,.4,1.8],['xi_tak2',1.2,.4,1.8],['gras0',.85,.12,7],['gras1',.85,.12,7],['gras2',.7,.12,5],['c_vet',.5,.2,1.6]], dek:['gras0','gras1','gras2','xi_steen','xi_tak2']},
  baard:{grond:'art/j_woestijn.webp', diep:'52,18,6', gloed:'255,206,130', tint:'206,104,48', n:140, maat:.20,
    dingen:[['xi_steen',1.05,.12,5],['n_lei',1.4,.08,6],['xi_tak',1.35,.4,4],['xi_tak2',1.35,.4,4],['n_kurk',1.1,.15,2],['gras0',.95,.12,6],['gras1',.95,.12,6],['gras2',.8,.12,4],['i_bladeren',.55,.4,1.5]], dek:['gras0','gras1','gras2','xi_tak2','xi_steen']},
  slang:{grond:'art/j_akker.webp', diep:'34,18,6', gloed:'255,214,140', tint:'188,112,48', n:200, maat:.205,
    dingen:[['i_bladeren',1,3,19],['x_dennenschors',.8,.5,3.5],['xi_kurk',1.1,.15,1.2],['i_kurktak',1.25,.4,1.3],['xi_tak2',1.2,.5,1.4],['mais0',1.1,.25,6],['mais1',1.1,.25,6],['gras1',.8,.15,3]], dek:['i_bladeren','mais0','mais1','gras1']}
};
const zToeval = zaad => { let a = zaad >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0)/4294967296; }; };
const zDoek = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
const zFoto = {};
const zLaad = src => zFoto[src] ? Promise.resolve(zFoto[src]) : laadPlaat(src).then(i => { if(!i) throw new Error('foto ontbreekt: ' + src); return i; });

// ---------- droog gras, maisblad en twijgen (getekend) ----------
function zGroei(naam){
  const r = zToeval(naam.charCodeAt(0)*91 + naam.charCodeAt(naam.length - 1)*7), R = (a, b) => a + r()*(b - a);
  if(naam === 'twijg'){ const c = zDoek(620, 200), x = c.getContext('2d'); x.lineCap = 'round';
    const tak = (x0, y0, x1, y1, d, diep) => { const mx = (x0 + x1)/2 + R(-14, 14), my = (y0 + y1)/2 + R(-16, 16); for(const [b, k, o] of [[d, '#4c4522', 0], [d*.72, '#7d7a3c', -d*.08], [d*.34, '#a9a860', -d*.2]]){ x.strokeStyle = k; x.lineWidth = b; x.beginPath(); x.moveTo(x0, y0 + o); x.quadraticCurveTo(mx, my + o, x1, y1 + o); x.stroke(); }
      for(let i=0;i<5;i++){ const t = R(.1, .9), px = (1-t)*(1-t)*x0 + 2*t*(1-t)*mx + t*t*x1, py = (1-t)*(1-t)*y0 + 2*t*(1-t)*my + t*t*y1; x.fillStyle = 'rgba(60,48,20,.7)'; x.beginPath(); x.ellipse(px, py, d*.32, d*.6, .2, 0, 7); x.fill(); if(diep) tak(px, py, px + R(50, 110), py + (r() < .5 ? -1 : 1)*R(26, 70), d*.5, 0); } };
    tak(12, 112, 608, R(70, 120), 13, 1); return c; }
  const mais = naam.startsWith('mais'), c = zDoek(mais ? 560 : 420, mais ? 420 : 380), x = c.getContext('2d'), W = c.width, H = c.height, n = mais ? 9 : 78;
  for(let i=0;i<n;i++){ const t = i/n, a = R(-1.12, 1.12)*(mais ? 1.05 : .95), l = H*R(.55, .98)*(1 - Math.abs(a)*.22), b = mais ? R(15, 26) : R(3, 6), x0 = W/2 + R(-1, 1)*(mais ? 26 : 44), y0 = H - 5, x1 = clamp(x0 + Math.sin(a)*l, 6, W - 6), y1 = y0 - Math.cos(a)*l, bx = x0 + (x1 - x0)*.28, by = y0 - l*.72, L = 34 + t*30 + R(-7, 7), g = x.createLinearGradient(x0, y0, x1, y1);
    const h = mais ? R(33, 42) : R(38, 47), s = mais ? 44 : 46; g.addColorStop(0, `hsl(${h - 8},${s}%,${L*.42}%)`); g.addColorStop(.5, `hsl(${h},${s}%,${L}%)`); g.addColorStop(1, `hsl(${h + 3},${s + 6}%,${Math.min(80, L + 13)}%)`);
    const nx = (y1 - y0), ny = -(x1 - x0), nl = Math.hypot(nx, ny), px = nx/nl*b, py = ny/nl*b; x.fillStyle = g; x.beginPath(); x.moveTo(x0 - px*.4, y0 - py*.4); x.quadraticCurveTo(bx - px, by - py, x1, y1); x.quadraticCurveTo(bx + px, by + py, x0 + px*.4, y0 + py*.4); x.fill();
    if(mais){ x.strokeStyle = `hsla(${h},40%,${Math.min(86, L + 22)}%,.7)`; x.lineWidth = 2.2; x.beginPath(); x.moveTo(x0, y0); x.quadraticCurveTo(bx, by, x1, y1); x.stroke(); x.strokeStyle = 'rgba(60,32,8,.20)'; x.lineWidth = 1; for(const q of [-.6, -.3, .3, .6]){ x.beginPath(); x.moveTo(x0 + px*.4*q, y0); x.quadraticCurveTo(bx + px*q, by + py*q, x1, y1); x.stroke(); } } }
  return c;
}

// ---------- de zoekplaat bouwen ----------
// Alles is een ding: {b: beeld, x, y, w: breedte, h, r: draaiing, f: spiegelen, l: donkerder, z: volgorde}
async function zPlaat(soort, {verh=1.6, ronde=1, zaad=1, dier, dubbel, extra}){
  const Z = ZWERELD[soort], r = zToeval(zaad), R = (a, b) => a + r()*(b - a), kies = l => l[Math.floor(r()*l.length)];
  const opp = 2.7e6, W = Math.round(Math.sqrt(opp/verh)), H = Math.round(W*verh), u = Math.sqrt(W*H);
  const alias = {kurkbuis:'i_kurkbuis'}, getekend = n => /^(gras|mais|twijg)/.test(n);
  const namen = [...new Set([...Z.dingen.map(d => d[0]), ...(Z.dek || []), ...(Z.steun ? [Z.steun] : [])])];
  await Promise.all(namen.map(async n => { if(!zFoto[n]) zFoto[n] = getekend(n) ? zGroei(n) : await zLaad(`art/${alias[n] || n}.webp`); }));
  const grond = await zLaad(Z.grond), dierB = await zVerf(dier.img, dier.filter), dubB = dubbel ? await zVerf(dubbel.img, '') : null, exB = await zVerf(extra.img, '');
  const maatVan = Object.fromEntries(Z.dingen.map(d => [d[0], d])), som = Z.dingen.reduce((s, d) => s + d[3], 0), trek = () => { let k = r()*som; for(const d of Z.dingen){ k -= d[3]; if(k <= 0) return d; } return Z.dingen[0]; };
  const ding = (naam, x, y, basis, z, l) => { const [, m, dr] = maatVan[naam] || [naam, 1, .3], b = zFoto[naam], w = basis*u*m*R(.82, 1.2); return {n:naam, b, x, y, w, h:w*b.height/b.width, r:R(-dr, dr), f:r() < .5, l, z}; };
  const D_ = [], diepte = y => .62 + .62*(y/H);
  if(Z.muur) Z.lagen.forEach(([n, basis], k) => { const kol = Math.max(2, Math.round(Math.sqrt(n/verh))), rij = Math.ceil(n/kol); for(let i=0;i<rij*kol;i++){ const x = ((i % kol) + R(-.15, 1.15))/kol*W, y = (Math.floor(i/kol) + R(-.15, 1.15))/rij*H; D_.push(ding(trek()[0], x, y, basis, k + r()*.98, [.80, .58, .30, .10][k] + R(-.07, .07))); } });
  else { const kol = Math.max(3, Math.round(Math.sqrt(Z.n/verh))), rij = Math.ceil(Z.n/kol); for(let i=0;i<rij*kol;i++){ const y = Math.pow(clamp((Math.floor(i/kol) + R(-.2, 1.2))/rij, 0, 1.05), 1.22)*H*1.06, d = trek(), q = ding(d[0], ((i % kol) + R(-.2, 1.2))/kol*W, y, Z.maat*diepte(y), y, clamp(.40 - .5*y/H, 0, .4) + R(0, .12)); q.y = y - q.h*.36; D_.push(q); } }

  // hoe goed is iets te zien? Alles wat ervoor ligt wordt in het vlak van het dier uitgeveegd.
  const KW = 116, zicht = (q, lijst, kop) => {
    const s = KW/q.w, kh = Math.max(1, Math.ceil(q.h*s)), c = zicht.c || (zicht.c = zDoek(KW, kh)), x = c.getContext('2d', {willReadFrequently:true}); c.width = KW; c.height = kh; x.drawImage(q.b, 0, 0, KW, kh);
    if(!q.vol){ const a = x.getImageData(0, 0, KW, kh).data; let n = 0, k = 0; for(let i=3, p=0;i<a.length;i+=4, p++) if(a[i] > 110){ n++; if(kop){ const px = (p % KW)/KW, py = Math.floor(p/KW)/kh; if(px >= kop[0] && px <= kop[2] && py >= kop[1] && py <= kop[3]) k++; } } q.vol = [n, k]; }
    x.globalCompositeOperation = 'destination-out'; x.setTransform(1, 0, 0, 1, KW/2, kh/2); x.scale((q.f ? -1 : 1)*s, s); x.rotate(-q.r); x.translate(-q.x, -q.y); const base = x.getTransform ? x.getTransform() : null, ver = Math.hypot(q.w, q.h)/2;
    for(const o of lijst){ if(o === q || o.z <= q.z || Math.hypot(o.x - q.x, o.y - q.y) > ver + Math.hypot(o.w, o.h)/2) continue; x.save(); x.translate(o.x, o.y); x.rotate(o.r); if(o.f) x.scale(-1, 1); x.drawImage(o.b, -o.w/2, -o.h/2, o.w, o.h); x.restore(); }
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; const a = x.getImageData(0, 0, KW, kh).data; let n = 0, k = 0; for(let i=3, p=0;i<a.length;i+=4, p++) if(a[i] > 110){ n++; if(kop){ const px = (p % KW)/KW, py = Math.floor(p/KW)/kh; if(px >= kop[0] && px <= kop[2] && py >= kop[1] && py <= kop[3]) k++; } }
    return {deel:n/q.vol[0], kop:q.vol[1] ? k/q.vol[1] : 1, a, kh};
  };
  // een plek zoeken: te goed verstopt = andere plek, te goed zichtbaar = een blad of graspol erbij
  const bezet = [], zet = (b, breed, van, tot, kop, kopMin, dr, steun) => {
    let beste = null;
    for(let i=0;i<70;i++){
      const y = R(.17, .84)*H, f = Z.muur ? 1 : diepte(y)/.95, w = breed*u*f, h = w*b.height/b.width, x = R(w*.42, W - w*.42), q = {b, x, y, w, h, r:R(-dr, dr), f:r() < .5, z:Z.muur ? 2.42 + r()*.1 : y + h*.42, l:Z.muur ? .16 : clamp(.30 - .4*y/H, 0, .3), dier:1};
      if(bezet.some(o => Math.hypot(o.x - x, o.y - y) < (o.w + w)*.56)) continue; const v = zicht(q, D_, kop), kosten = Math.max(0, van - v.deel)*3 + Math.max(0, kopMin - v.kop)*3 + Math.max(0, v.deel - tot); if(!beste || kosten < beste.k) beste = {k:kosten, q, v}; if(kosten < .02) break;
    }
    const {q} = beste; let {v} = beste;
    // te veel ervoor? dan de bovenste dingen weghalen tot hij eerlijk te vinden is
    for(let i=0;i<30 && (v.deel < van || v.kop < kopMin);i++){ const over = D_.filter(o => o.z > q.z && !o.dier && Math.hypot(o.x - q.x, o.y - q.y) < (Math.hypot(o.w, o.h) + q.w)/2); if(!over.length) break; let b0 = null; for(const o of over){ const w = zicht(q, D_.filter(p => p !== o), kop), win = Math.min(w.deel, tot) - v.deel + (Math.min(w.kop, .9) - v.kop)*.8; if(!b0 || win > b0.win) b0 = {o, win, w}; } D_.splice(D_.indexOf(b0.o), 1); v = b0.w; }
    for(let i=0;i<60 && v.deel > tot;i++){ const o = ding(kies(Z.dek), q.x + R(-.6, .6)*q.w, q.y + R(-.35, .5)*Math.max(q.h, q.w*.35), (Z.muur ? .15 : Z.maat*.72*diepte(q.y))*Math.min(1, breed/.16 + .25), q.z + (Z.muur ? .02 + r()*.4 : 2 + r()*30), q.l + R(-.04, .08)); const w = zicht(q, [...D_, o], kop); if(w.kop >= kopMin && w.deel >= van && w.deel < v.deel - .015){ D_.push(o); v = w; } }
    if(steun && Z.steun){ const o = ding(Z.steun, q.x, q.y + q.h*.40, q.w/u/(maatVan[Z.steun][1])*1.35, q.z - .01, q.l + .08); o.r = q.r + (Z.steun === 'i_kurktak' ? (o.f ? -.62 : .62) : 0); if(Z.steun === 'i_kurktak') o.y = q.y + q.h*.62; D_.push(o); }
    D_.push(q); bezet.push(q); q.v = v; return q;
  };
  const N = ronde - 1, groot = dier.maat*Math.max(.56, 1 - N*.075), tot = Math.max(.42, .74 - N*.055), van = Math.max(.27, tot - .22), dr = dier.draai || (Z.muur ? .5 : .10);
  const doel = zet(dierB, groot, van, tot, dier.kop, Math.max(.42, .72 - N*.05), dr, true), dub = dubB ? zet(dubB, groot*.95, .5, .85, null, 0, dr, true) : null;
  const exs = Array.from({length:extra.n}, () => zet(exB, extra.maat*(1.12 - Math.min(.25, N*.04)), .66, 1, null, 0, 1.5));

  // ---------- tekenen ----------
  const c = zDoek(W, H), x = c.getContext('2d', {alpha:false}); x.imageSmoothingQuality = 'high';
  if(Z.muur){ const p = 620; for(let i=0;i*p<W;i++) for(let j=0;j*p<H;j++) x.drawImage(grond, i*p, j*p, p + 1, p + 1); x.fillStyle = `rgba(${Z.diep},.80)`; x.fillRect(0, 0, W, H); }
  else { let sy = 0; for(let y=0;y<H;y+=5){ const s = diepte(y)*.62, bw = grond.width*s, sh = Math.max(1, Math.ceil(5/s/.55)); sy = (sy + 5/s/.55) % (grond.height - 20); for(let q = W/2 - Math.ceil(W/2/bw)*bw; q < W; q += bw) x.drawImage(grond, 0, sy, grond.width, sh, q, y, bw + 1, 6); } x.fillStyle = `rgba(${Z.tint},.38)`; x.fillRect(0, 0, W, H); }
  const verf = {}, tint = (o, kleur, a) => { const st = Math.round(a*8)/8; if(st <= 0) return o.b; const k = (o.n || 'd' + o.b.src) + kleur + st + (o.dier ? o.w : ''); if(verf[k]) return verf[k]; const t = zDoek(o.b.width, o.b.height), g = t.getContext('2d'); g.drawImage(o.b, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = `rgba(${kleur},${st})`; g.fillRect(0, 0, t.width, t.height); return verf[k] = t; };
  const teken = (g, o, schaduw=true) => { g.save(); if(schaduw){ g.shadowColor = `rgba(${Z.muur ? '2,8,2,.62' : '22,10,2,.62'})`; g.shadowBlur = u*(o.dier ? .009 : .013); g.shadowOffsetY = u*(o.dier ? .005 : .009); g.shadowOffsetX = u*.004; } g.translate(o.x, o.y); g.rotate(o.r); if(o.f) g.scale(-1, 1); g.drawImage(tint(o, Z.diep, clamp(o.l, 0, .9)), -o.w/2, -o.h/2, o.w, o.h); g.restore(); };
  D_.sort((a, b) => a.z - b.z); let geteld = 0, t0 = performance.now();
  // een zweem van de omgeving over het dier, zodat hij bij het licht van de plaat hoort
  const zweem = o => { if(!Z.tint || !o.dier) return; const t = zDoek(o.b.width, o.b.height), g = t.getContext('2d'); g.drawImage(o.b, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = `rgba(${Z.tint},${Math.min(.26, .10 + N*.025)})`; g.fillRect(0, 0, t.width, t.height); t.src = 'z' + o.w; o.b = t; };
  for(const o of D_){ zweem(o); teken(x, o); if(++geteld % 12 === 0 && performance.now() - t0 > 24){ await new Promise(k => setTimeout(k)); t0 = performance.now(); } }
  // voorgrond: grote onscherpe bladeren in de hoeken, zoals op een echte foto
  for(const [hx, hy] of [[0, 0], [1, 0], [0, 1], [1, 1]]){ if(r() < .25) continue; const n = Z.muur ? kies(Z.dek.slice(0, 2)) : kies(Z.dek.slice(0, 2)), b = zFoto[n], w = u*R(.42, .56), h = w*b.height/b.width, px = hx*W + (hx ? 1 : -1)*w*.12, py = hy*H + (hy ? 1 : -1)*h*(hy || Z.muur ? .16 : .4); if([doel, dub, ...exs].some(q => q && Math.abs(q.x - px) < (q.w + w)*.52 && Math.abs(q.y - py) < (q.h + h)*.62)) continue;
    const k = zDoek(30, 30*h/w + 1), g = k.getContext('2d'); g.drawImage(b, 2, 2, 26, k.height - 4); g.globalCompositeOperation = 'source-atop'; g.fillStyle = `rgba(${Z.diep},.5)`; g.fillRect(0, 0, 40, 60); x.save(); x.globalAlpha = .93; x.translate(px, py); x.rotate(R(-.5, .5)); x.drawImage(k, -w/2, -h/2, w, h); x.restore(); }
  // licht: zon van linksboven, donker aan de randen
  const licht = (g, soortG, k0, k1) => { x.globalCompositeOperation = soortG; g.addColorStop(0, k0); g.addColorStop(1, k1); x.fillStyle = g; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over'; };
  licht(x.createRadialGradient(W*.28, H*.12, 0, W*.28, H*.12, u*.95), 'soft-light', `rgba(${Z.gloed},${Z.muur ? .5 : .58})`, `rgba(${Z.gloed},0)`); licht(x.createRadialGradient(W/2, H/2, u*.42, W/2, H/2, u*.86), 'multiply', 'rgba(255,255,255,1)', `rgba(${Z.muur ? '70,84,60' : '120,88,60'},1)`);
  // zachte zonnestralen: heel klein getekend en opgerekt, dan zijn de randen vanzelf wazig
  if(!Z.muur){ x.globalCompositeOperation = 'overlay'; x.fillStyle = 'rgba(255,236,205,.15)'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over'; }
  if(Z.muur){ const k = zDoek(36, 36*H/W), g = k.getContext('2d'), kw = k.width, kh = k.height; for(let i=0;i<4;i++){ const bx = kw*R(-.1, .75), b = kw*R(.05, .13), l = g.createLinearGradient(bx, 0, bx + kw*.4, kh*.75); l.addColorStop(0, `rgba(${Z.gloed},.20)`); l.addColorStop(1, `rgba(${Z.gloed},0)`); g.fillStyle = l; g.beginPath(); g.moveTo(bx, 0); g.lineTo(bx + b, 0); g.lineTo(bx + b*2.2 + kw*.45, kh); g.lineTo(bx + kw*.38, kh); g.fill(); } x.globalCompositeOperation = 'screen'; x.drawImage(k, 0, 0, W, H); x.globalCompositeOperation = 'source-over'; }

  // het zichtbare stukje dier apart, om te laten bewegen bij een hint
  const m = Math.hypot(doel.w, doel.h)/2 + 6, stuk = zDoek(m*2, m*2), sx = stuk.getContext('2d'); sx.drawImage(c, doel.x - m, doel.y - m, m*2, m*2, 0, 0, m*2, m*2);
  const masker = zDoek(m*2, m*2), mx = masker.getContext('2d'); mx.translate(m - doel.x, m - doel.y); teken(mx, doel, false); mx.globalCompositeOperation = 'destination-out'; for(const o of D_) if(o.z > doel.z && Math.hypot(o.x - doel.x, o.y - doel.y) < m + Math.hypot(o.w, o.h)/2) teken(mx, o, false);
  sx.globalCompositeOperation = 'destination-in'; sx.drawImage(masker, 0, 0);
  return {c, W, H, u, doel, dub, exs, stuk, m, dierB, n:D_.length};
}
// het dier in zijn eigen kleur (MORPH_FILTER); kan het toestel dat niet, dan de gewone foto
async function zVerf(src, filter){ const i = await zLaad(src), c = zDoek(i.width, i.height), x = c.getContext('2d'); if(filter && 'filter' in x) x.filter = filter; x.drawImage(i, 0, 0); c.src = src + filter; return c; }
// ligt punt (x, y) op ding q? marge in plaatpunten
function zRaak(q, x, y, marge){ const dx = x - q.x, dy = y - q.y, c = Math.cos(-q.r), s = Math.sin(-q.r), lx = (dx*c - dy*s)*(q.f ? -1 : 1), ly = dx*s + dy*c; if(Math.abs(lx) > q.w/2 + marge || Math.abs(ly) > q.h/2 + marge) return false;
  const {a, kh} = q.v, KW = 116, k = KW/q.w, px = (lx + q.w/2)*k, py = (ly + q.h/2)*k, m = Math.max(1, marge*k); for(let j=Math.max(0, Math.floor(py - m)); j<Math.min(kh, py + m); j++) for(let i=Math.max(0, Math.floor(px - m)); i<Math.min(KW, px + m); i++) if(a[(j*KW + i)*4 + 3] > 110 && Math.hypot(i - px, j - py) <= m) return true; return false; }

// ---------- kiezen welk spel ----------
function spelKeuze(){
  const nw = k => !(S.best && S.best[k]);
  dlg(`<h2>Spelletjes met ${esc(S.naam)}</h2><div class="spellen"><button data-s="jacht"><img src="art/jk_${D.id}.webp" alt=""><b>Op jacht</b><small>Sluip rond en vang gezonde hapjes</small></button><button data-s="zoek"><img src="art/ck_${D.id}.webp" alt=""><b>Zoek mij</b><small>Waar zit ${esc(S.naam)} verstopt?</small>${nw('zoek') ? '<i>Nieuw</i>' : ''}</button></div><div class="row"><button class="btn ghost" onclick="sluit()">Terug</button></div>`,
    {onclick: e => { const b = e.target.closest('[data-s]'); if(b) b.dataset.s === 'jacht' ? jachtKaart() : zoekKaart(); }});
}
function zoekKaart(){
  const J = ZSPEL[D.id], n = (S.best && S.best.zoek || 0) + 1, naam = esc(S.naam);
  dlg(`<div class="jkaart"><img src="art/ck_${D.id}.webp" alt=""><h2>Zoek mij</h2></div><p>${J.kaart} ${naam} heeft zich verstopt in ${J.plek}. Zie jij waar?</p>
    <ul class="jlijst zuit"><li><b>Tik</b> op ${naam} als je iets ziet</li><li><b>Twee vingers</b> om in te zoomen</li><li>Vind ook <b>${J.extra.n} ${J.extra.meer}</b></li></ul>
    <div class="row"><button class="btn ghost" onclick="sluit()">Terug</button><button class="btn" id="zStart">${n > 1 ? `Zoekplaat ${n}` : 'Start'}</button></div>`, {onclick: e => { if(e.target.id === 'zStart') zoek(); }});
}

// ---------- spelen ----------
const ZMAAT = {wimper:.27, luipaard:.25, baard:.26, slang:.22, tak:.27};
function zDier(ronde){
  const jong = D.gen ? S.gewicht < D.baby : isBaby(), pose = {wimper:['rust','loop'], luipaard:['rust','loop'], baard:['rust','loop'], slang:['rol','kruip'], tak:['stok','loop']}[D.id][ronde % 2], img = gekkoSprite(pose), Z = ZSPEL[D.id];
  const kop = jong ? Z.kop.b : /xs_(rol|bult|blauw)/.test(img) ? Z.kop.rol : /xt_bruin/.test(img) ? [.6,0,1,.6] : Z.kop[pose]; return {img, filter:gekkoFilter(), kop, maat:ZMAAT[D.id]*(jong ? .86 : 1), draai:D.id === 'tak' ? .9 : 0};
}
// vanaf plaat 3 zit er soms een soortgenoot met een andere kleur bij: dan moet je echt goed kijken
function zDubbel(ronde, z){
  if(ronde < 3 || ronde % 2 === 0) return null; const m = Object.keys(D.MORPHS).filter(k => k !== S.morph), k = m[z % m.length]; if(!k) return null;
  if(D.id === 'tak') return S.gewicht < D.baby ? null : {img:`art/${S.morph === 'bruin' ? 'xt_loop' : 'xt_bruin'}.webp`, naam:D.MORPHS[k].naam};
  if(D.gen) return null; const lp = isLP() ? 'lp_' : ''; return {img:`art/${lp}${isBaby() ? 'b_' + k : 'g_' + k + '_loop'}.webp`, naam:D.MORPHS[k].naam};
}
async function zoek(ronde, zaad){
  if(zoek.bezig || window.zoekNu) return; zoek.bezig = true; const s0 = S, soort = D.id, J = ZSPEL[soort], N = ronde || (S.best && S.best.zoek || 0) + 1, z = zaad || 1 + Math.floor(Math.random()*1e6), naam = esc(S.naam); $('#dlg').hidden = $('#toast').hidden = true;
  const el = document.createElement('div'); el.id = 'zoek'; el.innerHTML = `<div class="zveld"></div><div class="jtop"><button class="jx" aria-label="Stoppen">×</button><div class="zdoel"></div><button class="jg" aria-label="Geluid">${jLuid()}</button></div><div class="zladen"><b>${naam} verstopt zich…</b><span>Niet spieken!</span></div><button class="zhint" hidden>Hint</button><div class="jzeg" hidden></div>`; document.body.append(el);
  const veld = el.querySelector('.zveld'); let weg = false; const stop = klaar => { if(weg) return; weg = true; clearInterval(klok); clearTimeout(zegT); removeEventListener('resize', pas); if(window.zoekNu === api) window.zoekNu = null; zoek.bezig = false; el.remove(); if(P) P.c.width = P.c.height = 0; if(!klaar) sluit(); };
  let klok = 0, zegT = 0, P = null, api = null; const $z = el.querySelector('.jzeg'), $h = el.querySelector('.zhint');
  const zeg = (t, ms=2600) => { $z.innerHTML = t; $z.hidden = false; $z.classList.remove('op'); void $z.offsetWidth; $z.classList.add('op'); clearTimeout(zegT); zegT = setTimeout(() => $z.hidden = true, ms); };
  el.querySelector('.jx').onclick = () => stop(); el.querySelector('.jg').onclick = e => { geluidWissel(); e.currentTarget.innerHTML = jLuid(); };
  const dier = zDier(N + z), dub = zDubbel(N, z), st = {s:1, x:0, y:0, mis:0, hint:0, ex:new Set(), gevonden:false, rust:0};
  function pas(){ if(!P) return; st.W = el.clientWidth; st.H = el.clientHeight; st.b = Math.min(st.W/P.W, st.H/P.H); grens(); }
  function grens(){ st.s = clamp(st.s, 1, 5); const k = st.b*st.s, w = P.W*k, h = P.H*k; st.x = w <= st.W ? (st.W - w)/2 : clamp(st.x, st.W - w, 0); st.y = h <= st.H ? (st.H - h)/2 : clamp(st.y, st.H - h, 0); veld.style.transform = `translate(${st.x}px,${st.y}px) scale(${k})`; }
  try{ await new Promise(k => setTimeout(k, 60)); const verh = clamp(el.clientHeight/el.clientWidth, .5, 2.1); P = await zPlaat(soort, {verh, ronde:N, zaad:z, dier, dubbel:dub, extra:J.extra}); }
  catch(e){ console.warn('zoek', e); if(!weg){ stop(true); dlg(`<h2>Zoek mij</h2>${expert('De zoekplaat kon nu niet worden gemaakt. Probeer het straks nog eens.','warn')}${ok()}`); } return; }
  zoek.bezig = false; if(weg || S !== s0){ stop(true); return; }
  veld.style.width = P.W + 'px'; veld.style.height = P.H + 'px'; veld.append(P.c); P.stuk.className = 'zstuk'; P.stuk.style.left = P.doel.x - P.m + 'px'; P.stuk.style.top = P.doel.y - P.m + 'px'; veld.append(P.stuk); el.querySelector('.zladen').remove(); $h.hidden = false; pas(); addEventListener('resize', pas);
  const stand = () => el.querySelector('.zdoel').innerHTML = `<span class="${st.gevonden ? 'ja' : ''}"><img src="${dier.img}" style="filter:${dier.filter}" alt=""></span><span class="${st.ex.size === J.extra.n ? 'ja' : ''}"><img src="${J.extra.img}" alt=""><b>${st.ex.size}/${J.extra.n}</b></span>`; stand();
  const merk = (x, y, w, klas) => { const i = document.createElement('i'); i.className = 'zmerk ' + klas; i.style.cssText = `left:${x - w/2}px;top:${y - w/2}px;width:${w}px;height:${w}px;border-width:${Math.max(3, 3/(st.b*st.s))}px`; veld.append(i); return i; };
  const beweeg = () => { P.stuk.classList.remove('leeft'); void P.stuk.offsetWidth; P.stuk.classList.add('leeft'); };

  function tik(px, py){
    if(st.gevonden === 'bezig') return; veld.querySelectorAll('.lamp').forEach(m => m.remove()); const k = st.b*st.s, x = (px - st.x)/k, y = (py - st.y)/k, marge = 20/k; st.rust = 0; if(x < 0 || y < 0 || x > P.W || y > P.H) return;
    const e = P.exs.findIndex((q, i) => !st.ex.has(i) && zRaak(q, x, y, marge)); if(!st.gevonden && zRaak(P.doel, x, y, marge*.8)) return gevonden();
    if(e >= 0){ const q = P.exs[e]; st.ex.add(e); klank('hap'); merk(q.x, q.y, q.w*1.7, 'ex'); stand(); const nog = J.extra.n - st.ex.size; if(!nog && st.gevonden) return setTimeout(einde, 700); return zeg(nog ? `<b>Een ${J.extra.een}!</b> Nog ${nog}.` : `<b>Alle ${J.extra.meer} gevonden!</b>${st.gevonden ? '' : ` Nu ${naam} nog.`}`, 1900); }
    if(P.dub && zRaak(P.dub, x, y, marge*.6)){ st.mis++; jKlank('fout'); merk(P.dub.x, P.dub.y, P.dub.w*1.05, 'mis'); return zeg(`<b>Bijna!</b> Dit is een andere ${D.naam}. Vergelijk hem eens met het plaatje van ${naam} bovenaan.`, 4200); }
    if(st.gevonden || P.exs.some(q => zRaak(q, x, y, marge))) return; st.mis++; const r = merk(x, y, 56/k, 'plons'); setTimeout(() => r.remove(), 700); jKlank('stap'); const d = Math.hypot(x - P.doel.x, y - P.doel.y)/P.u; zeg(d < .17 ? '<b>Heet!</b> Je bent er bijna.' : d < .34 ? '<b>Warm.</b>' : d < .55 ? '<b>Lauw.</b>' : '<b>Koud.</b>', 1100);
  }
  function hint(){ st.rust = 0; if(st.gevonden) return; st.hint++; if(st.hint === 1){ beweeg(); return zeg(`Kijk goed: <b>${naam} beweegt even.</b> Zag je het?`, 3000); }
    if(st.hint === 2){ const w = P.u*.62, dx = (Math.sin(z)*.24)*w, dy = (Math.cos(z)*.24)*w, m = merk(P.doel.x + dx, P.doel.y + dy, w, 'lamp'); st.s = 1; grens(); setTimeout(() => m.remove(), 5200); setTimeout(beweeg, 900); return zeg(`${naam} zit ergens <b>in deze cirkel.</b>`, 4200); }
    const w = P.doel.w*1.7, m = merk(P.doel.x, P.doel.y, w, 'lamp'); naar(P.doel, 2); beweeg(); setTimeout(() => m.remove(), 4200); zeg(`Hier! <b>Zie je zijn kop?</b>`, 3600); }
  $h.onclick = hint;
  function naar(q, s){ veld.classList.add('glijd'); st.s = s; const k = st.b*s; st.x = st.W/2 - q.x*k; st.y = st.H/2 - q.y*k; grens(); setTimeout(() => veld.classList.remove('glijd'), 900); }
  function gevonden(){
    st.gevonden = 'bezig'; $h.hidden = true; klank('ster'); naar(P.doel, clamp(st.W*.62/(P.doel.w*st.b), 1.2, 3.4)); const q = P.doel, i = P.dierB; i.className = 'zheel'; i.style.cssText = `left:${q.x - q.w/2}px;top:${q.y - q.h/2}px;width:${q.w}px;height:${q.h}px;transform:rotate(${q.r}rad) scaleX(${q.f ? -1 : 1})`; veld.append(i); void i.offsetWidth; i.classList.add('op'); stand();
    zeg(`<b>Gevonden!</b> Daar zit ${naam}.`, 2600); setTimeout(() => { if(!weg){ st.gevonden = true; einde(); } }, window.jachtTest ? 60 : 2500);
  }
  function einde(){
    if(weg) return; const eerste = !S.t.zoekster, nieuw = !st.geteld; S.best = S.best || {}; if(nieuw){ st.geteld = 1; S.best.zoek = Math.max(S.best.zoek || 0, N); S.zoekW = (S.zoekW || 0) + 1; if(eerste){ S.t.zoekster = true; S.sterren = (S.sterren || 0) + 1; } save(); }
    const nog = J.extra.n - st.ex.size, rij = (ja, t) => `<li class="${ja ? 'ja' : ''}">${t}</li>`;
    dlg(`<h2>Goed gezien!</h2><ul class="jlijst">${rij(true, `${naam} gevonden${st.hint ? '' : ' zonder hint'}`)}${rij(!nog, nog ? `${st.ex.size} van de ${J.extra.n} ${J.extra.meer} gevonden` : `Alle ${J.extra.n} ${J.extra.meer} gevonden`)}</ul>${eerste && nieuw ? '<p>Je krijgt een ⭐ voor vandaag.</p>' : ''}${expert('<b>Wist je dat?</b> ' + J.weet[(S.zoekW - 1) % J.weet.length], 'good')}
      <div class="row"><button class="btn ghost" id="zKlaar">Klaar</button>${nog ? `<button class="btn ghost" id="zVerder">Zoek ${J.extra.meer}</button>` : ''}<button class="btn" id="zNog">Zoekplaat ${N + 1}</button></div>`,
      {onclick: e => { const id = e.target.id; if(id === 'zKlaar') stop(); if(id === 'zNog'){ stop(true); zoek(N + 1); } if(id === 'zVerder'){ $('#dlg').hidden = true; veld.classList.add('glijd'); st.s = 1; grens(); setTimeout(() => veld.classList.remove('glijd'), 900); zeg(`Nog ${nog} ${nog > 1 ? J.extra.meer : J.extra.een}.`, 1800); } }});
  }

  // slepen, knijpen, tikken en het muiswiel
  const v = new Map(); let begin = null; const plek = e => { const b = el.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; }, zoomOp = (mx, my, s) => { const o = st.s; s = clamp(s, 1, 5); st.x = mx - (mx - st.x)*s/o; st.y = my - (my - st.y)*s/o; st.s = s; grens(); };
  veld.parentNode.addEventListener('pointerdown', e => { if(e.target.closest('button')) return; e.preventDefault(); try{ el.setPointerCapture(e.pointerId); }catch(_){} v.set(e.pointerId, plek(e)); if(v.size === 1) begin = {p:plek(e), t:performance.now(), sleep:false}; else if(begin) begin.sleep = true; });
  el.addEventListener('pointermove', e => { if(!v.has(e.pointerId)) return; const oud = v.get(e.pointerId), nu = plek(e); if(v.size === 2){ const [a, b] = [...v.entries()].map(([i, p]) => i === e.pointerId ? [oud, nu] : [p, p]), d0 = Math.hypot(a[0][0] - b[0][0], a[0][1] - b[0][1]), d1 = Math.hypot(a[1][0] - b[1][0], a[1][1] - b[1][1]), mx = (a[1][0] + b[1][0])/2, my = (a[1][1] + b[1][1])/2; st.x += mx - (a[0][0] + b[0][0])/2; st.y += my - (a[0][1] + b[0][1])/2; zoomOp(mx, my, st.s*d1/Math.max(20, d0)); }
    else if(begin){ if(!begin.sleep && Math.hypot(nu[0] - begin.p[0], nu[1] - begin.p[1]) > 9) begin.sleep = true; if(begin.sleep){ st.x += nu[0] - oud[0]; st.y += nu[1] - oud[1]; grens(); } } v.set(e.pointerId, nu); st.rust = 0; });
  const los = e => { if(!v.delete(e.pointerId)) return; if(!v.size && begin){ const b = begin; begin = null; if(e.type === 'pointerup' && !b.sleep && performance.now() - b.t < 700) tik(...b.p); } }; el.addEventListener('pointerup', los); el.addEventListener('pointercancel', los);
  el.addEventListener('wheel', e => { e.preventDefault(); zoomOp(...plek(e), st.s*Math.exp(-e.deltaY*.0016)); }, {passive:false});
  // wie lang zoekt, ziet hem vanzelf een keer bewegen: beweging verraadt
  klok = setInterval(() => { if(document.hidden || st.gevonden || !$('#dlg').hidden) return; if(++st.rust % 25 === 0) beweeg(); }, 1000);
  api = window.zoekNu = {st, P, N, tik, hint, stop, naar, einde}; zeg(N === 1 ? `Waar zit <b>${naam}</b>? Tik als je iets ziet.` : dub ? `<b>Zoekplaat ${N}.</b> Pas op: er zit nog een ${D.naam} in. Welke is ${naam}?` : `<b>Zoekplaat ${N}.</b> ${naam} heeft zich beter verstopt.`, 3600);
}
