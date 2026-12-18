// Baardagaam, korenslang en wandelende tak: tekenen, verzorgen en de nacht.
// De gegevens staan in data_ex.js. game.js stuurt alles door naar hier als D.gen waar is.

const ALLE = ['wimper','luipaard','baard','slang','tak'];
SOORTEN.wimper.jaren = '15 tot 20 jaar'; SOORTEN.luipaard.jaren = '15 tot 20 jaar';
SOORTEN.wimper.em = '🦎'; SOORTEN.luipaard.em = '🦎';
for(const k in DIER_EXTRA) SOORTEN[k] = DIER_EXTRA[k];

const ACTS_X = {
  baard:[['groente','Groente','art/xi_groente.webp'],['insect','Insecten','art/xi_krekels.webp'],['water','Water','art/xi_water.webp'],['sproei','Sproeien','art/xi_spuit.webp'],['schoon','Schoon- maken','🧽'],
         ['weeg','Wegen','art/s_weegschaal.webp'],['kijk','Bekijken','🔍'],['hand','Oppakken','✋'],['inricht','Inrichten','art/xi_grot.webp'],['vet','Dieren- arts','🩺']],
  slang:[['muis','Muis geven','art/xi_muisvries.webp'],['water','Water','art/xi_waterbak.webp'],['mos','Vervelbak nat','art/xi_mosbak.webp'],['schoon','Schoon- maken','🧽'],['weeg','Wegen','art/s_weegschaal.webp'],
         ['kijk','Bekijken','🔍'],['hand','Oppakken','✋'],['inricht','Inrichten','art/xi_box.webp'],['vet','Dieren- arts','🩺']],
  tak:  [['blad','Verse takken','art/xi_potdicht.webp'],['sproei','Sproeien','art/xi_spuit.webp'],['eitjes','Eitjes','🥚'],['schoon','Schoon- maken','🧽'],['meet','Meten','📏'],
         ['kijk','Bekijken','🔍'],['hand','Op je hand','✋'],['inricht','Inrichten','art/xi_tak2.webp'],['vet','Hulp vragen','📞']]
};
for(const k in ACTS_X) SOORTEN[k].ACTS = ACTS_X[k];

// Wat je ziet bij het kiezen van een dier.
const KEUZE = {
  wimper:{img:'art/g_flame_loop.webp', tekst:'Klimt in een hoog terrarium. Eet vooral een papje van poedervoer. Elke avond sproeien.', let:'Een wimpergekko eet vooral een papje van poedervoer. Insecten mogen erbij, maar hoeven niet elke dag.'},
  luipaard:{img:'art/lp_g_normaal_loop.webp', tekst:'Loopt op de grond in een liggend terrarium. Heeft een warmtelamp nodig. Eet alleen levende insecten.', let:'Let op: een luipaardgekko eet <b>alleen levende insecten</b>, zoals krekels, kakkerlakken en meelwormen. Er bestaat geen papje voor. Vind jij dat oké, en papa en mama ook?'},
  baard:{img:'art/xb_loop.webp', tekst:'Overdag wakker. Heeft een hete lamp en sterk UVB-licht nodig. Eet insecten én groente.', let:'Let op: een baardagaam wordt groot, wel 50 cm. Hij heeft een terrarium van 150 cm nodig, en elke dag groente en vaak <b>levende insecten</b>. Vinden papa en mama dat oké?'},
  slang:{img:'art/xs_rol.webp', tekst:'Een slang! Eet één keer per week of minder een ontdooide muis. Heeft een grote bak nodig: 150 cm lang.', let:'Let op: een korenslang eet <b>muizen</b>. Je koopt ze bevroren en bewaart ze in de vriezer. Vinden papa en mama dat oké? En hij wordt 15 tot 25 jaar oud.<br><br>📏 <b>Grote bak:</b> een volwassen korenslang heeft een terrarium nodig van <b>150 cm lang</b>, 60 cm diep en 80 cm hoog. Dat is ongeveer zo lang als een bed breed is. Past dat in je kamer? Een baby begint vaak in een kleinere bak, maar binnen een jaar moet de grote er toch komen.'},
  tak:{img:'art/xt_loop.webp', tekst:'Een insect dat op een takje lijkt. Eet bladeren van braam of klimop. Makkelijk, maar ze legt héél veel eitjes.', let:'Een wandelende tak eet gewoon bladeren, die je zelf plukt. Ze wordt maar ongeveer een jaar oud. En ze legt eitjes, waar weer baby\'s uit komen!'}
};

// ---------- tekenen ----------
// Waar staat alles op de kamerfoto? L(x) is de voorrand van de bodem (bovenkant van de onderlat).
const GEO = {
  baard:{crop:[70,700,545], x0:205, x1:730, top:402, L:x=>659-(x-197)*55/538, diep:28, rails:[{img:'art/xf_baard.webp', x:186,y:602,w:562}]},
  slang:{crop:[80,650,545], x0:185, x1:684, top:428, L:x=>654-(x-187)*59/493, diep:30, rails:[{img:'art/xf_slang.webp', x:176,y:593,w:518}]},
  tak:  {crop:[170,540,585], x0:250, x1:625, top:360, vloer:[705,828], rails:[{img:'art/xf_tak.webp', x:262,y:749,w:350},{img:'art/xf_tak2.webp', x:258,y:832,w:358}]}
};
// Onderkant van iets op de bodem: d = 0 vooraan, 1 achteraan.
function bodemY(x, d=.5){ const g = GEO[D.id]; return g.L ? g.L(x) + 3 - d*(g.diep+3) : g.vloer[1] - d*(g.vloer[1]-g.vloer[0]); }
// Plek van de bodemspullen uitrekenen (y volgt uit x en de diepte).
for(const k of ['baard','slang','tak']){ const S0 = SOORTEN[k], g = GEO[k];
  for(const id in S0.ITEMS){ const i = S0.ITEMS[id]; if(i.laag!=='vloer') continue;
    const by = g.L ? g.L(i.x+i.w/2) + 3 - (i.d??.5)*(g.diep+3) : g.vloer[1] - (i.d??.5)*(g.vloer[1]-g.vloer[0]);
    i.y = Math.round(by - i.w*i.a); } }

const MORPH_FILTER = {rood:'hue-rotate(-14deg) saturate(1.6)', hypo:'saturate(.5) brightness(1.18)', amel:'saturate(.55) brightness(1.32) hue-rotate(-10deg)', anery:'grayscale(.92) brightness(.92) contrast(1.1)', bruin:''};
const ASP = {xb_loop:.417, xb_voor:.744, xb_rust:.307, xb_zwart:.687, xb_eet:.645, xb_baby:.364, xb_jong:.412, xb_vervel:.563, xb_mager:.401,
  xs_rol:.699, xs_jong:.706, xs_kop:.619, xs_blauw:.641, xs_eet:.729, xs_baby:.715, xs_bult:.661, xt_stok:.348, xt_loop:.448, xt_bruin:.421, xt_baby:.399, xt_vervel:.594};
function spriteNaam(pose){
  const z = S.ziek || {};
  if(D.id==='baard'){
    if(S.gewicht < D.baby) return 'xb_baby';
    if(pose==='zwart' || pose==='voor' || pose==='rust' || pose==='eet') return 'xb_'+pose;
    if(z.mager) return 'xb_mager';
    if(S.vervelBezig || z.vervel) return 'xb_vervel';
    return S.gewicht < 200 ? 'xb_jong' : 'xb_loop';
  }
  if(D.id==='slang'){
    if(pose==='eet') return 'xs_eet';
    if(S.blauw || z.vervel) return 'xs_blauw';
    if(S.gewicht < D.baby) return 'xs_baby';
    if(pose==='rol' && S.dag - (S.laatsteVoer||-9) < 2) return 'xs_bult';
    return {rol:'xs_rol', kruip:'xs_jong', kop:'xs_kop'}[pose] || 'xs_rol';
  }
  if(S.vervelBezig) return 'xt_vervel';
  if(S.gewicht < D.baby) return 'xt_baby';
  if(S.morph==='bruin') return 'xt_bruin';
  return pose==='stok' ? 'xt_stok' : 'xt_loop';
}
function spriteX(pose){ return 'art/'+spriteNaam(pose)+'.webp'; }
const aspX = pose => ASP[spriteNaam(pose)] || .45;
function breedteX(pose){
  const n = spriteNaam(pose);
  // jonge dieren iets groter getekend dan echt, anders zie je ze niet
  if(D.id==='baard') return Math.max(n==='xb_voor' ? 40 : 66, (n==='xb_voor' ? 95 : 170)*Math.cbrt(S.gewicht/400));
  if(D.id==='slang') return Math.max(n==='xs_kop' ? 60 : 72, (n==='xs_jong' ? 190 : n==='xs_kop' ? 130 : 115)*Math.cbrt(S.gewicht/350));
  return Math.max(26, S.gewicht*13);
}
function filterX(){
  const f = [MORPH_FILTER[S.morph]||''];
  if(D.id==='slang' && S.blauw) f.push('brightness(1.05)');
  if(S.ziek.droog || S.ziek.honger) f.push('saturate(.6) brightness(.92)');
  return f.join(' ');
}
const ip = id => { const p = pos(id); return {x:p.x, y:p.y, w:p.w, h:p.w*p.a, mx:p.x+p.w/2, my:p.y+p.w*p.a/2, b:p.y+p.w*p.a}; };
const slotNu = n => (S.dag*3 + Math.floor(Date.now()/30000)) % n;
const wakker = () => D.actief==='dag' ? S.fase==='dag' : S.fase==='avond';

function plekX(){
  // pose op de bodem: x = midden, yb = onderkant
  const op = (pz, x, d=.5, flip=false, rot=0) => { const w = breedteX(pz); return {pose:pz, x, y: bodemY(x, d) - w*aspX(pz)/2, flip, rot}; };
  const hol = id => { const i = ip(id); return {verstopt:true, x:i.mx, y:i.my+10}; };
  if(D.id==='baard'){
    const w = breedteX('loop');
    if(!wakker() || S.winter){
      if(heeft('grot')) return hol('grot');
      if(heeft('lego')) return hol('lego');
      return op('rust', 420, .5);
    }
    if(jaagtX()) return op('eet', 330 + w*.45, .4);
    if(S.t.eetTijd && Date.now()-S.t.eetTijd < 40000 && S.t.groente && heeft('voerbak')){ const v = ip('voerbak'); return op('eet', v.x - w*.42, .25); }
    if(S.stress > 60) return op('zwart', 480, .5, true);
    const sl = slotNu(5);
    if(sl<=1 && heeft('spot') && heeft('steen')){ const st = ip('steen'); return {pose:'rust', x:st.mx, y:st.y + st.h*.35 - breedteX('rust')*aspX('rust')/2, flip:false, rot:0, na:st.b+1}; }
    if(sl===2 && heeft('tak')){ const t = ip('tak'); return {pose:'loop', x:t.mx, y:t.y + t.h*.25, flip:false, rot:-18}; }
    if(sl===3) return op('voor', 380, .45);
    return op('loop', 600, .4, true);
  }
  if(D.id==='slang'){
    if(S.weg) return {verstopt:true, x:-500, y:-500};
    if(!wakker()){
      if(S.vervelBezig && heeft('vochtig')) return hol('vochtig');
      if(heeft('warmhol')) return hol('warmhol');
      if(heeft('kurk')) return hol('kurk');
      if(heeft('lego')) return hol('lego');
      return op('rol', 420, .5);
    }
    if(S.t.muis && S.t.eetTijd && Date.now()-S.t.eetTijd < 40000){ const x = heeft('warmhol') ? ip('warmhol').x - 50 : 480; return op('eet', x, .35); }
    if(S.blauw && heeft('water')){ const wb = ip('water'); return {pose:'rol', x:wb.mx, y:wb.y + wb.h*.45 - 10, flip:false, rot:0}; }
    const sl = slotNu(4);
    if(sl===0 && heeft('tak')){ const t = ip('tak'); return {pose:'kruip', x:t.mx, y:t.y + t.h*.3, flip:false, rot:-14}; }
    if(sl===1) return op('kop', 330, .5);
    if(sl===2) return op('kruip', 520, .4, true);
    return op('rol', 620, .5);
  }
  // wandelende tak: altijd op een takje
  const planten = ['braam','eik','klimop','droogtak'].filter(heeft);
  if(!planten.length) return {pose:'stok', x:430, y:560, flip:false, rot:-80};
  const pl = ip(planten[(wakker() ? slotNu(planten.length) : 0)]);
  if(!wakker()) return {pose:'stok', x:pl.mx + 6, y:pl.y + pl.h*.3, flip:false, rot:-62};
  const sl = slotNu(3);
  return sl===0 ? {pose:'loop', x:pl.mx-6, y:pl.y + pl.h*.25, flip:true, rot:-30}
       : sl===1 ? {pose:'loop', x:pl.mx+4, y:pl.y + pl.h*.4, flip:false, rot:22}
       : {pose:'stok', x:pl.mx, y:pl.y + pl.h*.2, flip:false, rot:-70};
}
const jaagtX = () => !!(D.id==='baard' && S.t.insect && S.t.insect.tijd && S.fase==='dag' && Date.now()-S.t.insect.tijd < 3500);
function dierHtml(p, nacht){
  const w = breedteX(p.pose), n = spriteNaam(p.pose);
  // de foto's kijken naar rechts; flip = naar links
  const tr = `translate(-50%,-50%) ${p.flip?'scaleX(-1)':''} rotate(${p.flip?-p.rot:p.rot}deg)`;
  const licht = nacht ? ' brightness(.78) saturate(.85)' : '';
  return `<img class="gek${S.ziek.rachitis?' trilt':''}" src="art/${n}.webp" style="left:${pctX(p.x)};top:${pctY(p.y)};width:${pctW(w)};transform:${tr};filter:${filterX()}${licht} drop-shadow(0 3px 3px rgba(0,0,0,.35))" alt="">`;
}

function sceneX(nacht, donker){
  let h = '';
  const g = GEO[D.id], b = D.BODEMS[S.bodem] || Object.values(D.BODEMS)[0];
  if(g.L){
    const ya = Math.min(g.L(g.x0), g.L(g.x1)) - g.diep, yb = Math.max(g.L(g.x0), g.L(g.x1)) + 6, W = g.x1-g.x0, H = yb-ya;
    const P = (x,y) => `${((x-g.x0)/W*100).toFixed(1)}% ${((y-ya)/H*100).toFixed(1)}%`;
    h += `<div class="soil" style="left:${pctX(g.x0)};top:${pctY(ya)};width:${pctW(W)};height:${pctH(H)};border-radius:0;${donker}
      clip-path:polygon(${P(g.x0,g.L(g.x0)-g.diep)},${P(g.x1,g.L(g.x1)-g.diep)},${P(g.x1,g.L(g.x1)+6)},${P(g.x0,g.L(g.x0)+6)});
      background:linear-gradient(to bottom,rgba(0,0,0,.25),rgba(0,0,0,0) 60%),url(${b.tex}) 0 0/${['beuken','espen','ceder'].includes(S.bodem)?'14%':'26%'} auto repeat"></div>`;
  } else if(S.bodem!=='papier'){
    const ya = 698, H = 140, x0 = 272, W = 332, P = (x,y) => `${((x-x0)/W*100).toFixed(1)}% ${((y-ya)/H*100).toFixed(1)}%`;
    h += `<div class="soil" style="left:${pctX(x0)};top:${pctY(ya)};width:${pctW(W)};height:${pctH(H)};border-radius:0;${donker}clip-path:polygon(${P(312,700)},${P(561,700)},${P(601,836)},${P(274,836)});background:url(${b.tex}) 0 0/30% auto repeat"></div>`;
  }
  if(D.id==='slang' && heeft('mat')) h += `<div style="position:absolute;left:${pctX(430)};top:${pctY(g.L(550)-g.diep)};width:${pctW(250)};height:${pctH(g.diep+4)};background:radial-gradient(ellipse,rgba(255,120,40,.28),transparent 70%);pointer-events:none"></div>`;
  if(D.id==='baard' && !nacht && heeft('spot')){ const s = ip('spot'); h += `<div style="position:absolute;left:${pctX(s.mx-130)};top:${pctY(g.L(s.mx)-170)};width:${pctW(260)};height:${pctH(190)};background:radial-gradient(ellipse at 50% 70%,rgba(255,190,90,.34),transparent 65%);pointer-events:none"></div>`; }
  const lijst = [], achter = [], voor = [];
  for(const id of D.ITEM_VOLGORDE){ if(!heeft(id)) continue; const L = D.ITEMS[id].laag;
    if(L==='onder') continue;
    if(L==='wand') achter.push(itemHtml(id, donker));
    else if(L==='top' || L==='vast') voor.push(itemHtml(id, donker));
    else { const i = ip(id); lijst.push([i.b, (id==='voerbak' && S.t.groente) ? itemHtml(id, donker).replace('lp_i_voerbak','xi_groente') : itemHtml(id, donker)]); } }
  h += achter.join('');
  if(S.naam && !(D.id==='slang' && S.weg)){
    const p = plekX();
    const el = p.verstopt ? `<div class="zzz" style="left:${pctX(p.x)};top:${pctY(p.y-40)}">z z z</div>` : dierHtml(p, nacht);
    lijst.push([p.verstopt ? 9999 : p.na ? p.na : (D.id==='tak' || p.rot ? 9998 : p.y + breedteX(p.pose)*aspX(p.pose)/2), el]);
  }
  // restjes op de bodem
  if(jaagtX()){ const x = 330, y = bodemY(x,.4); lijst.push([y, `<img class="prooi" src="art/xi_${S.t.insect.soort==='dubia'?'dubia':'krekels'}.webp" style="left:${pctX(x)};top:${pctY(y-12)};width:${pctW(30)};transform:translate(-50%,-50%);${donker}" alt="">`]); }
  if(D.id==='slang' && (S.muisOver || (S.t.muis && S.fase==='avond' && !(S.t.eetTijd && Date.now()-S.t.eetTijd > 4000)))){
    const x = heeft('warmhol') ? ip('warmhol').x - 60 : 440, y = bodemY(x,.3), m = S.muisOver||S.t.muis;
    lijst.push([y, `<img class="prooi" src="art/xi_muis.webp" style="left:${pctX(x)};top:${pctY(y-10)};width:${pctW(Math.max(22, Math.min(60, m.g*1.6)))};transform:translate(-50%,-50%);${donker}" alt="">`]);
  }
  if(D.id==='slang' && S.huid){ const y = bodemY(260,.5); lijst.push([y, `<img class="prooi" src="art/xs_huid.webp" style="left:${pctX(260)};top:${pctY(y-18)};width:${pctW(80)};transform:translate(-50%,-50%);opacity:.92;${donker}" alt="">`]); }
  S.poep.forEach(pp => { const x = pp[0], y = D.id==='tak' ? pp[1] : bodemY(x, pp[1]>1?.5:pp[1]);
    lijst.push([y, D.id==='tak'
      ? `<div class="poep" style="left:${pctX(x)};top:${pctY(y)};width:${pctW(4)};height:${pctH(3)};border-radius:40%;${donker}"></div>`
      : `<div class="poep" style="left:${pctX(x)};top:${pctY(y-8)};width:${pctW(D.id==='baard'?16:13)};height:${pctH(8)};${donker}"></div>`]); });
  lijst.sort((a,c)=>a[0]-c[0]).forEach(x => h += x[1]);
  if(D.id==='tak'){
    for(let i=0;i<Math.min(S.eitjes||0,40);i++){ const x = 300 + ((i*37)%280), y = 712 + ((i*53)%110);
      h += `<div style="position:absolute;left:${pctX(x)};top:${pctY(y)};width:${pctW(4)};height:${pctH(5)};border-radius:50%;background:#5a3e26;${donker}"></div>`; }
    for(let i=0;i<Math.min(S.babys||0,12);i++){ const x = 290 + ((i*53)%300), y = 420 + ((i*71)%380);
      h += `<img class="prooi" src="art/xt_baby.webp" style="left:${pctX(x)};top:${pctY(y)};width:${pctW(34)};transform:rotate(${(i*47)%360}deg);${donker}" alt="">`; }
  }
  g.rails.forEach(r => h += `<img src="${r.img}" style="left:${pctX(r.x)};top:${pctY(r.y)};width:${pctW(r.w)};${donker}" alt="">`);
  h += voor.join('');
  return h;
}
function uitsnedeX(r){
  const [cx0, cw, cy] = GEO[D.id].crop;
  CX0 = cx0; CW = cw; CH = Math.round(clamp(CW*r.height/r.width, 420, 1100)); CY0 = Math.round(clamp(cy - CH/2, 0, 1152-CH));
}

function metersX(){
  let h = '';
  const t = S.fase==='dag' ? S.tempDag : S.tempNacht;
  if(heeft('meter') || heeft('thermo')){
    if(D.id==='baard'){
      if(S.fase==='dag'){ const warm = heeft('spot') ? 42 : t, koel = t + (heeft('spot')?2:0);
        h += `<div class="meter ${warm<35?'bad':''}">🌡️ warm ${warm}° · koel ${koel}°</div>`; }
      else h += `<div class="meter ${t<16?'bad':''}">🌡️ ${t} °C <small>lampen uit</small></div>`;
    } else if(D.id==='slang'){
      const warm = heeft('mat') ? 29 : heeft('lamp') ? 33 : t;
      h += `<div class="meter ${warm<26?'bad':warm>31?'warn':''}">🌡️ warm ${warm}° · koel ${t}°</div><div class="meter ${S.luchtvocht<40?'warn':''}">💧 ${Math.round(S.luchtvocht)}%</div>`;
    } else h += `<div class="meter ${t<18?'warn':''}">🌡️ ${t} °C</div><div class="meter ${S.luchtvocht<45?'warn':S.luchtvocht>80?'bad':''}">💧 ${Math.round(S.luchtvocht)}%</div>`;
  } else h += `<div class="meter warn">🌡️ ?? <small>geen meter</small></div>`;
  if(D.id!=='tak'){ const water = S.waterDag===S.dag; h += `<div class="meter ${water?'':'warn'}">🥣 water ${water?'vers':'oud'}</div>`; }
  if(D.id==='baard') h += `<div class="meter ${S.t.groente?'':'warn'}">🥬 ${S.t.groente?'groente erin':'nog geen groente'}</div>`;
  if(D.id==='slang'){ const d = S.dag - (S.laatsteVoer||1); h += `<div class="meter">🐭 ${S.laatsteVoer ? d+' dagen geleden' : 'nog niet gegeten'}</div>`; }
  if(D.id==='tak'){ h += `<div class="meter ${(S.blad||0)<30?'warn':''}">🌿 blad ${(S.blad||0)>=60?'vers':(S.blad||0)>=30?'een beetje slap':'verdroogd'}</div>`; if(S.eitjes) h += `<div class="meter">🥚 ${S.eitjes}</div>`; }
  const laatste = S.log[S.log.length-1];
  h += `<div class="meter">${D.eenheid==='cm'?'📏':'⚖️'} ${laatste.g.toFixed(1)} ${D.eenheid} <small>dag ${laatste.dag}</small></div>`;
  $('#meters').innerHTML = h;
}

function hintX(){
  const n = esc(S.naam||('je '+D.naam));
  if(!S.naam) return 'Richt eerst het terrarium in.';
  if(D.id==='slang' && S.weg) return `${n} is ontsnapt! Tik op een knop om te gaan zoeken.`;
  const z = Object.keys(S.ziek);
  if(z.length && !Object.values(S.ziek).every(x=>x.beh)) return `${n} ziet er niet goed uit. ${D.ZIEKTES[z[0]].teken}`;
  if(S.winter) return `${n} is in winterrust. ${Hij()} slaapt veel en eet bijna niets. Water blijft wel belangrijk.`;
  if(D.id==='slang'){
    if(S.blauw) return `${n} heeft blauwe ogen: ${hij()} gaat vervellen. Even niet oppakken en niet voeren.`;
    if(S.muisOver) return 'Er ligt nog een muis die niet is opgegeten. Haal hem weg bij Schoonmaken!';
    if(S.huid) return 'Er ligt een oud slangenvel! Haal het weg en kijk of het heel is.';
  }
  if(S.poep.length && (D.id!=='tak' || S.poep.length>8)) return D.id==='tak' ? 'Er liggen veel keuteltjes. Tijd om het papier te verschonen.' : 'Er ligt poep. Even opruimen?';
  const sh = schoonHint(); if(sh) return sh;
  if(D.id!=='tak' && S.waterDag!==S.dag && heeftWater()) return 'Het water is van gisteren. Ververs het even.';
  if(D.id==='baard'){
    if(S.fase==='dag'){
      if(jaagtX()) return `${n} ziet de insecten en rent erop af!`;
      if(!S.t.groente) return `${n} is wakker en warmt op onder de lamp. Tijd voor verse groente!`;
      if(!S.t.insect && insectDag()) return `${n} heeft ook zin in insecten.`;
      return kijkHintX() || `${n} ligt lekker onder de lamp. Tik op ❓ voor een uitdaging!`;
    }
    return `De lampen zijn uit. ${n} slaapt${heeft('grot')?' in de grot':''}. Morgen weer!`;
  }
  if(D.id==='slang'){
    if(S.fase==='dag') return `${n} slaapt in ${zijn()} schuilplek. Niks te doen? Tik op ❓!`;
    if(muisDag()) return `${n} kruipt rond en proeft de lucht met ${zijn()} tong. Het is tijd voor een muis!`;
    return kijkHintX() || `${n} gaat op verkenning door het terrarium.`;
  }
  if((S.blad||0) < 30) return 'De bladeren zijn verdroogd. Zet verse takken in het potje!';
  if(S.babys) return `Er lopen ${S.babys} kleine takjes rond! Wat ga je met ze doen? Kijk bij Eitjes.`;
  if((S.eitjes||0) >= 20 || (S.eiOud && S.dag - S.eiOud >= 7)) return 'Er liggen eitjes op de bodem. Raap ze elke week op, anders heb je straks heel veel takjes!';
  if(S.fase==='dag') return `Waar is ${n}? Ze zit stil en lijkt precies op een takje. Kun jij haar vinden?`;
  return kijkHintX() || `${n} eet van de bladeren. Je ziet kleine hapjes aan de rand.`;
}
function insectDag(){ const s = S.dag - (S.laatsteInsect||0); return isBaby() ? true : S.gewicht < D.volw ? s >= 2 : (S.w.insecten||0) < 3 && s >= 2; }
function muisDag(){ const s = S.dag - (S.laatsteVoer||0); return !S.laatsteVoer || s >= (isBaby() ? 5 : S.gewicht < D.volw ? 7 : 10); }

// ---------- kijkopdrachten ----------
const KIJK_X = {
  baard:[{id:'voor', t:'Kijkt hij jou recht aan? Tik op hem als je het ziet!', ok:p=>p.pose==='voor'},
         {id:'zon', t:'Ligt hij te zonnebaden onder de lamp? Tik op hem als je het ziet!', ok:p=>p.pose==='rust'},
         {id:'klim', t:'Klimt hij op de tak? Tik op hem als je het ziet!', ok:p=>p.rot!==0}],
  slang:[{id:'kop', t:'Steekt hij zijn kop omhoog om te ruiken? Tik op hem als je het ziet!', ok:p=>p.pose==='kop'},
         {id:'klim', t:'Klimt hij over de tak? Tik op hem als je het ziet!', ok:p=>p.rot!==0},
         {id:'rol', t:'Ligt hij opgerold? Tik op hem als je het ziet!', ok:p=>p.pose==='rol'}],
  tak:  [{id:'vind', t:'Kun je haar vinden? Tik op de wandelende tak!', ok:()=>true},
         {id:'stok', t:'Doet ze alsof ze een stokje is, met haar voorpoten recht naar voren? Tik op haar als je het ziet!', ok:p=>p.pose==='stok'}]
};
function kijkHintX(){
  if(!wakker() || !S.naam || S.t.kijkKlaar || jaagtX()) return '';
  if(!S.t.kijkId){ const pot = KIJK_X[D.id]; S.t.kijkId = pot[Math.floor(Math.random()*pot.length)].id; }
  const k = KIJK_X[D.id].find(x=>x.id===S.t.kijkId);
  return k ? '🔍 Kijkopdracht: '+k.t : '';
}
function tikX(){
  const k = KIJK_X[D.id].find(x=>x.id===S.t.kijkId);
  if(D.id==='tak' && !wakker() && !S.t.gevonden){ S.t.gevonden = true; S.sterren = (S.sterren||0)+1; save(); return toast('Gevonden! Wat lijkt ze op een takje. Je krijgt een ⭐'); }
  if(!k || S.t.kijkKlaar || !wakker()){ toast(!wakker() ? `Ssst, ${S.naam} slaapt.` : `${S.naam} kijkt even naar je.`); return; }
  if(k.ok(plekX())){ S.t.kijkKlaar = true; S.sterren = (S.sterren||0)+1; save(); render(); toast('Goed gezien! Je krijgt een ⭐'); }
  else toast('Nog niet. Blijf kijken, '+hij()+' beweegt zo weer!');
}

// ---------- inrichten ----------
function grenzenX(id, x){
  const i = D.ITEMS[id], h = i.w*i.a, g = GEO[D.id];
  if(i.laag==='vast' || i.laag==='onder') return [i.x, i.x, i.y, i.y];
  if(i.laag==='top') return [g.x0, g.x1-i.w, i.y, i.y];
  const bodem = x => (g.L ? g.L(x) : g.vloer[1]);
  if(i.laag==='wand') return [g.x0, g.x1-i.w, g.top+4, bodem((x??i.x)+i.w/2) - (g.diep||40) - h*.4];
  const mx = (x??pos(id).x) + i.w/2;
  return [g.x0, g.x1-i.w, bodemY(mx, 1) - h, bodemY(mx, 0) - h];
}
function mistX(){
  const m = [], fout = Object.keys(D.ITEMS).filter(k => D.ITEMS[k].oordeel==='fout').some(heeft);
  if(D.id==='baard'){
    if(!heeft('spot')) m.push('een warmtelamp');
    if(!heeft('uvb')) m.push('een UVB-lamp');
    if(!heeft('grot') && !heeft('lego')) m.push('een schuilplek');
    if(!heeft('water')) m.push('een waterbakje');
    if(!heeft('voerbak')) m.push('een groentebakje');
    if(!heeft('meter')) m.push('een thermometer');
  }
  if(D.id==='slang'){
    if(!heeft('mat') && !heeft('lamp')) m.push('iets voor warmte');
    if(heeft('mat') && !heeft('thermo')) m.push('een thermostaat bij de warmtemat');
    if(!heeft('warmhol') || !(heeft('kurk') || heeft('lego'))) m.push('een schuilplek aan de warme én aan de koele kant');
    if(!heeft('water')) m.push('een grote waterbak');
    if(!heeft('vochtig')) m.push('een vochtig vervelbakje');
    if(!heeft('slot') && S.terrarium!=='open') m.push('een slot');
    if(!heeft('meter')) m.push('een thermometer');
  }
  if(D.id==='tak'){
    if(!['braam','eik','klimop'].some(heeft)) m.push('bladeren om te eten');
    if(!heeft('droogtak') && !['braam','eik','klimop'].some(heeft)) m.push('iets om aan te hangen');
    if(!heeft('meter')) m.push('een thermometer');
  }
  if(fout) m.push(`<i>en er staat iets in dat niet goed is voor een ${D.naam}</i>`);
  return m;
}
function checkX(){
  const t = [], mid = id => ip(id).mx;
  if(D.id==='baard' && heeft('spot')){
    const l = mid('spot');
    if(heeft('steen') && Math.abs(mid('steen')-l) > 110) t.push('De zonnesteen ligt niet onder de warmtelamp. Dan wordt hij niet warm.');
    if(heeft('grot') && Math.abs(mid('grot')-l) < 140) t.push('De schuilgrot staat onder de lamp. Dan kan hij nergens afkoelen.');
    if(heeft('lego') && Math.abs(mid('lego')-l) < 110) t.push('Het Lego-huisje staat onder de hete lamp. Daar wordt plastic te heet!');
    if(heeft('water') && Math.abs(mid('water')-l) < 100) t.push('De waterbak staat onder de lamp. Het water wordt warm en verdampt.');
  }
  if(D.id==='slang' && heeft('mat')){
    const m0 = D.ITEMS.mat.x, m1 = m0 + D.ITEMS.mat.w;
    if(heeft('warmhol') && (mid('warmhol') < m0 || mid('warmhol') > m1)) t.push('De schuilbox staat niet boven de warmtemat. Dan is hij niet warm.');
    if(heeft('kurk') && mid('kurk') > m0 && mid('kurk') < m1) t.push('De koele schuilplek staat nu op de warmtemat. Dan is hij niet koel meer.');
  }
  if(t.length) return expert(t.join(' ') + ' Zorg voor een warme en een koele kant.','bad');
  return expert('Mooi ingericht! Zo ziet het terrarium eruit zoals jij het wilt.','good');
}

// ---------- acties ----------
function actieX(a){
  if(D.id==='slang' && S.weg && a!=='inricht') return zoekSlang();
  ({groente, insect:insectX, water:waterX, sproei:sproeiX, schoon:schoonX, weeg:wegX, meet:wegX, kijk:kijkX, hand:handX,
    inricht:()=>stapInrichten(false), vet:vetX, muis, mos:mosX, blad, eitjes})[a]();
}
function doneX(){
  return {groente:S.t.groente, insect:S.t.insect, water:S.waterDag===S.dag, sproei:S.t.sproei, schoon:S.t.schoon, weeg:S.t.weeg, meet:S.t.weeg,
    muis:S.t.muis, mos:S.t.mos, blad:S.t.blad, eitjes:S.t.eitjes, hand:S.t.hand};
}
const ok = () => `<div class="row"><button class="btn" onclick="sluit()">Oké</button></div>`;
function waterX(){
  if(!heeftWater()) return dlg(`<h2>Geen waterbak</h2>${expert('Je hebt nog geen waterbak in het terrarium. Zet er eentje in via Inrichten.','bad')}${ok()}`);
  if(S.waterDag===S.dag) return toast('Het water is al vers.');
  S.waterDag = S.dag; save(); render();
  toast(sinds('waterSchoon')>=7 ? 'Vers water! Maar er zit een glibberig laagje in de bak. Was hem af bij Schoonmaken.' : 'Vers water! 💧');
}
function sproeiX(){
  const m = $('#mist'); if(m){ m.classList.add('on'); setTimeout(()=>m.classList.remove('on'), 1200); }
  S.t.sproei = (S.t.sproei||0)+1; S.w.sproei = (S.w.sproei||0)+1; S.stats.sproei++;
  S.luchtvocht = clamp(S.luchtvocht + (D.id==='baard'?10:15), 20, 95);
  let t;
  if(D.id==='baard'){
    t = S.w.sproei>3 ? expert('Al '+S.w.sproei+' keer deze week. Een baardagaam komt uit de woestijn: 2 keer per week licht sproeien aan de koele kant is genoeg. Te nat geeft schimmel.','bad')
      : expert(esc(S.naam)+' likt de druppels op. Twee keer per week licht sproeien aan de koele kant is goed.','good');
  } else {
    t = S.t.sproei>1 ? expert('Eén keer per dag is echt genoeg. Te nat geeft schimmel.','bad')
      : S.w.sproei>4 ? expert('Al '+S.w.sproei+' keer deze week. Een paar keer per week is genoeg, anders wordt het te nat.','bad')
      : expert(esc(S.naam)+' likt een druppeltje van een blad. Zo drinkt een wandelende tak!','good');
    t += leer('t_drinken');
  }
  save(); render(); dlg(`<h2>Pssst 💦</h2>${t}${ok()}`);
}
function groente(){
  if(S.t.groente) return toast('Er ligt al verse groente.');
  const G = [['andijvie','Andijvie','goed'],['paardenbloem','Paardenbloemblad','goed'],['witlof','Witlof','goed'],['boerenkool','Boerenkool','kan'],['aardbei','Stukje aardbei','kan'],['ijsberg','IJsbergsla','fout'],['avocado','Avocado','fout']];
  let k = null, kalk = false;
  const teken = () => { document.querySelectorAll('[data-g]').forEach(c=>c.classList.toggle('sel', c.dataset.g===k)); $('#kalkB').classList.toggle('sel', kalk); $('#bGeef').disabled = !k; };
  dlg(`<h2>Groente 🥬</h2><p class="small">${isBaby()?'Een baby eet vooral insecten, maar leert ook groente eten.':'Een volwassen baardagaam eet elke dag groente.'} Wat geef je?</p><div class="choices">
    ${G.map(g=>`<button class="choice" data-g="${g[0]}"><div><b>${g[1]}</b></div></button>`).join('')}
    <button class="choice" id="kalkB"><img src="art/xi_kalk.webp" alt=""><div><b>Bestuiven met kalk</b><span>Tik om aan of uit te zetten.</span></div></button>
    </div><div class="row"><button class="btn ghost" onclick="sluit()">Toch niet</button><button class="btn" id="bGeef">In het bakje</button></div>`,
    {onclick: e => {
      const c = e.target.closest('.choice');
      if(c && c.dataset.g){ k = c.dataset.g; return teken(); }
      if(c && c.id==='kalkB'){ kalk = !kalk; return teken(); }
      if(e.target.id!=='bGeef') return;
      const g = G.find(x=>x[0]===k);
      S.t.groente = {soort:k, oordeel:g[2], kalk, dag:S.fase==='dag'}; S.stats.voer++;
      if(S.fase==='dag'){ S.t.eetTijd = Date.now(); }
      let t = g[2]==='goed' ? expert('Goed! '+g[1]+' is gezonde groente voor een baardagaam.','good')
        : k==='boerenkool' ? expert('Kan, maar met mate. Kool is niet goed als hij het te vaak krijgt.')
        : k==='aardbei' ? expert('Fruit is snoep: lekker, maar niet te vaak. Er zit veel suiker in.')
        : k==='ijsberg' ? expert('IJsbergsla is bijna alleen water. Daar groeit hij niet van.','bad')
        : expert('Niet doen! Avocado is giftig voor reptielen. Gelukkig ruikt hij eraan en laat hij het liggen.','bad');
      if(!kalk) t += expert('Vergeet de kalk niet! Bestuif groente en insecten met kalkpoeder.','bad');
      if(!heeft('voerbak')) t += expert('Er staat geen groentebakje. Nu ligt het op de bodem en plakt er zand of snippers aan.','bad');
      if(S.fase==='avond') t += expert(esc(S.naam)+' slaapt al. Een baardagaam eet overdag. Morgen is de groente verlept.','bad');
      t += leer('b_groente') || leer('b_alles');
      save(); render(); dlg(`<h2>Smakelijk!</h2>${t}${ok()}`);
    }});
  teken();
}
function insectX(){
  if(S.t.insect) return toast('Je hebt vandaag al insecten gegeven.');
  let soort = null, kalk = false;
  const I = [['krekels','Krekels','Springen rond. Hij moet jagen!'],['sprinkhanen','Sprinkhanen','Groot en voedzaam.'],['dubia','Kakkerlakken (dubia)','Rustig en voedzaam.'],['meelwormen','Meelwormen','Vet. Alleen af en toe.']];
  const teken = () => { document.querySelectorAll('[data-s]').forEach(c=>c.classList.toggle('sel', c.dataset.s===soort)); $('#kalkB').classList.toggle('sel', kalk); $('#bGeef').disabled = !soort; };
  dlg(`<h2>Insecten 🦗</h2><p class="small">${isBaby()?'Een baby eet elke dag insecten.':S.gewicht<D.volw?'Een jonge baardagaam eet om de dag insecten.':'Een volwassen baardagaam eet 2 of 3 keer per week insecten.'} Deze week al ${S.w.insecten||0}x.</p><div class="choices">
    ${I.map(i=>`<button class="choice" data-s="${i[0]}"><img src="art/${i[0]==='dubia'?'xi_dubia':i[0]==='meelwormen'?'lp_s_meelwormen':'xi_krekels'}.webp" alt=""><div><b>${i[1]}</b><span>${i[2]}</span></div></button>`).join('')}
    <button class="choice" id="kalkB"><img src="art/xi_kalk.webp" alt=""><div><b>Bestuiven met kalk</b><span>Tik om aan of uit te zetten.</span></div></button>
    </div><div class="row"><button class="btn ghost" onclick="sluit()">Toch niet</button><button class="btn" id="bGeef">Geven</button></div>`,
    {onclick: e => {
      const c = e.target.closest('.choice');
      if(c && c.dataset.s){ soort = c.dataset.s; return teken(); }
      if(c && c.id==='kalkB'){ kalk = !kalk; return teken(); }
      if(e.target.id!=='bGeef') return;
      S.t.insect = {soort, kalk, tijd: S.fase==='dag' ? Date.now() : 0, dag:S.fase==='dag'}; S.w.insecten = (S.w.insecten||0)+1; S.stats.insect++;
      let t = '';
      if(S.fase==='avond'){ S.stress = clamp(S.stress+8,0,100); t += expert(esc(S.naam)+' slaapt al. De insecten kruipen de hele nacht rond en houden '+hem()+' wakker. Geef insecten overdag.','bad'); }
      else t += `<p>Kijk! ${esc(S.naam)} ziet ze bewegen…</p>`;
      if(!kalk) t += expert('Zonder kalk worden de botten zwak. Bestuif insecten altijd met kalk.','bad');
      if(soort==='meelwormen' && !isBaby()) t += expert('Meelwormen zijn vet. Af en toe is goed, niet elke keer.');
      if(!isBaby() && S.gewicht>=D.volw && S.w.insecten>3) t += expert('Dit is al de '+S.w.insecten+'e keer deze week. Een volwassen baardagaam wordt dan te dik. Geef meer groente.','bad');
      t += leer('b_alles') || leer('b_kalk');
      save(); render();
      const dag = S.fase==='dag';
      dlg(`<h2>Insecten</h2>${t}<div class="row"><button class="btn" id="bKijk">${dag?'Kijken!':'Oké'}</button></div>`,
        {onclick: e2 => { if(e2.target.id==='bKijk'){ sluit(); if(dag){ render(); setTimeout(()=>{ if(S){ render(); toast(`Hap! ${S.naam} heeft een insect gevangen.`); } }, 3600); } } }});
    }});
  teken();
}
const MUIZEN = [['roze','Roze babymuisje','2 g',2],['springer','Springertje','6 g',6],['muis','Volwassen muis','20 g',20],['rat','Jonge rat','50 g',50]];
function muisGoed(){ const g = S.gewicht; return g < 25 ? 'roze' : g < 80 ? 'springer' : g < 450 ? 'muis' : 'rat'; }
function muis(){
  if(S.t.muis) return toast('Je hebt vandaag al een muis gegeven.');
  let maat = null, dooi = null;
  const sinds = S.laatsteVoer ? S.dag - S.laatsteVoer : null;
  const stap1 = () => dlg(`<h2>Muis geven 🐭</h2><p class="small">${sinds===null?'Hij heeft nog niet gegeten bij jou.':'Laatste muis: '+sinds+' dagen geleden.'} ${isBaby()?'Een baby eet elke 5 tot 7 dagen.':S.gewicht<D.volw?'Een jonge slang eet elke week.':'Een volwassen slang eet elke 1 tot 2 weken.'} ${esc(S.naam)} weegt ongeveer ${Math.round(S.gewicht)} gram.</p>
    <p><b>Welke muis pak je uit de vriezer?</b></p><div class="choices">${MUIZEN.map(m=>`<button class="choice" data-m="${m[0]}"><img src="art/xi_muisvries.webp" alt="" style="transform:scale(${.5+m[3]/90})"><div><b>${m[1]}</b><span>${m[2]}</span></div></button>`).join('')}</div>
    <div class="row"><button class="btn ghost" onclick="sluit()">Toch niet</button></div>`,
    {onclick: e => { const c = e.target.closest('[data-m]'); if(c){ maat = c.dataset.m; stap2(); } }});
  const stap2 = () => dlg(`<h2>Ontdooien ❄️</h2><p>De muis is bevroren. Hoe ontdooi je hem?</p><div class="choices">
    <button class="choice" data-d="koelkast"><div class="em">🧊</div><div><b>Een nacht in de koelkast, daarna op kamertemperatuur</b></div></button>
    <button class="choice" data-d="water"><div class="em">💧</div><div><b>In een zakje in lauw water</b></div></button>
    <button class="choice" data-d="magnetron"><div class="em">📡</div><div><b>Snel in de magnetron</b></div></button>
    <button class="choice" data-d="levend"><div class="em">🐁</div><div><b>Liever een levende muis kopen</b></div></button></div>`,
    {onclick: e => { const c = e.target.closest('[data-d]'); if(!c) return; dooi = c.dataset.d;
      if(dooi==='levend') return dlg(`<h2>Levende muis?</h2>${expert('Nee! Levende muizen voeren mag niet in Nederland. Het is zielig voor de muis, en een muis kan de slang bijten. Een slang eet gewoon een ontdooide muis.','bad')}${leer('s_eten')}<div class="row"><button class="btn" id="bT">Opnieuw kiezen</button></div>`, {onclick: e2 => { if(e2.target.id==='bT') stap2(); }});
      if(dooi==='magnetron') return dlg(`<h2>Pang! 💥</h2>${expert('Oei. In de magnetron wordt de muis van binnen heet en hij barst open. Die kun je niet meer geven. Ontdooi langzaam.','bad')}${leer('s_dooi')}<div class="row"><button class="btn" id="bT">Opnieuw, met een nieuwe muis</button></div>`, {onclick: e2 => { if(e2.target.id==='bT') stap2(); }});
      stap3(); }});
  const stap3 = () => dlg(`<h2>Geven</h2><p>De muis is ontdooid en op kamertemperatuur. Hoe geef je hem?</p><div class="choices">
    <button class="choice" data-g="pincet"><div class="em">🥢</div><div><b>Met een lange pincet</b></div></button>
    <button class="choice" data-g="hand"><div class="em">✋</div><div><b>Met je hand</b></div></button>
    <button class="choice" data-g="leg"><div class="em">⬇️</div><div><b>Neerleggen bij zijn schuilplek</b></div></button></div><div id="mUit"></div>`,
    {onclick: e => { const c = e.target.closest('[data-g]'); if(!c) return; const g = c.dataset.g;
      const m = MUIZEN.find(x=>x[0]===maat), goed = muisGoed();
      S.t.muis = {maat, g:m[3], goed: maat===goed, groot: MUIZEN.findIndex(x=>x[0]===maat) > MUIZEN.findIndex(x=>x[0]===goed), dag: S.fase==='dag'}; S.stats.voer++;
      let t = '';
      if(g==='hand' && kans(.5)){ t += `<div class="expert bad"><div class="av">🫢</div><div><b>Hap!</b> ${esc(S.naam)} bijt in je hand: die ruikt naar muis! Gebruik altijd een pincet. Het bloedt een beetje, maar het is niet gevaarlijk.</div></div>`; S.tam = Math.max(0,(S.tam||0)-5); }
      else if(g==='hand') t += expert('Pas op! Je hand ruikt nu naar muis. Gebruik liever een pincet.','bad');
      if(g==='pincet') t += expert('Goed! Met een pincet blijft je hand veilig.','good');
      if(S.t.muis.groot) t += expert('Hmm, die muis is wel erg groot voor '+hem()+'. Een muis mag zo dik zijn als het dikste stuk van de slang.','bad');
      else if(!S.t.muis.goed) t += expert('Die muis is wel klein. '+Hij()+' eet hem vast op, maar wordt er niet echt vol van.');
      if(S.blauw) t += expert(esc(S.naam)+' heeft blauwe ogen. Vlak voor het vervellen eet een slang meestal niet.','bad');
      if(sinds!==null && sinds < (isBaby()?4:6)) t += expert('Hij heeft pas '+sinds+' dagen geleden gegeten. Zo vaak hoeft niet, dan wordt hij te dik.','bad');
      if(S.fase==='dag') t += expert('Overdag slaapt '+hij()+'. Een korenslang eet in de schemering of \'s nachts.');
      else { S.t.eetTijd = Date.now(); t += `<p>${esc(S.naam)} proeft de lucht met ${zijn()} tong… en hapt toe!</p>`; }
      t += leer('s_pincet') || leer('s_grootte') || leer('s_rust');
      save(); render(); dlg(`<h2>Smakelijk 🐍</h2>${t}${ok()}`); }});
  stap1();
}
function mosX(){
  if(!heeft('vochtig')) return dlg(`<h2>Geen vervelbakje</h2>${expert('Je hebt nog geen vochtig vervelbakje. Zet er eentje in via Inrichten.','bad')}${ok()}`);
  if(S.t.mos) return toast('Het mos is al nat.');
  S.t.mos = true; S.mos = 100; S.luchtvocht = clamp(S.luchtvocht+6, 20, 90); save(); render();
  dlg(`<h2>Mos nat 💦</h2>${expert('Het mos in het vervelbakje is weer vochtig. Hier kruipt '+esc(S.naam)+' in als '+hij()+' gaat vervellen.','good')}${leer('s_vervel')}${ok()}`);
}
function blad(){
  if(!['braam','eik','klimop'].some(heeft)) return dlg(`<h2>Geen voedselplant</h2>${expert('Er staat nog geen tak met bladeren in het terrarium. Zet er een in via Inrichten.','bad')}${ok()}`);
  if(S.t.blad) return toast('Er staan al verse takken in.');
  dlg(`<h2>Verse takken 🌿</h2><p>Waar pluk je nieuwe takken?</p><div class="choices">
    <button class="choice" data-k="bos"><div class="em">🌳</div><div><b>Bramen in het bos of park</b></div></button>
    <button class="choice" data-k="klimop"><div class="em">🍃</div><div><b>Klimop van de schutting in de tuin</b></div></button>
    <button class="choice" data-k="weg"><div class="em">🚗</div><div><b>Bramen langs een drukke weg</b></div></button>
    <button class="choice" data-k="roos"><div class="em">🌹</div><div><b>Een roos van het tuincentrum</b></div></button></div><div id="bUit"></div>`,
    {onclick: e => { const c = e.target.closest('[data-k]'); if(!c) return; const k = c.dataset.k;
      S.t.blad = k; S.stats.voer++; let t;
      if(k==='roos'){ S.gif = true; S.blad = 40; t = expert('Pas op! Planten uit het tuincentrum zijn vaak gespoten met gif tegen insecten. En een wandelende tak is een insect…','bad'); }
      else if(k==='weg'){ S.blad = 80; S.gif = false; t = expert('Kan, maar langs een drukke weg zit vies stof van auto\'s op de bladeren. Een rustig bos of park is beter.'); }
      else { S.blad = 100; S.gif = false; t = expert('Goed! Verse takken in het potje water met een dekseltje. Over een paar dagen zijn ze slap en heb je weer nieuwe nodig.','good'); }
      t += leer(k==='klimop'?'t_winter':'t_eten');
      save(); render(); $('#bUit').innerHTML = t + ok(); document.querySelectorAll('[data-k]').forEach(b=>b.disabled=true); }});
}
function eitjes(){
  const e0 = S.eitjes||0, b0 = S.babys||0;
  if(!e0 && !b0) return dlg(`<h2>Eitjes 🥚</h2><p>${isVolw() ? 'Er liggen nu geen eitjes.' : esc(S.naam)+' is nog niet volwassen. Pas als ze volwassen is, gaat ze eitjes leggen.'}</p>${leer('t_eitjes')}${ok()}`);
  dlg(`<h2>Eitjes 🥚</h2><p>${e0?'Op de bodem liggen <b>'+e0+' eitjes</b>. Ze lijken op zaadjes.':''} ${b0?'Er lopen <b>'+b0+' baby-takjes</b> rond!':''} Wat doe je ermee?</p><div class="choices">
    <button class="choice" data-k="geef"><div class="em">🎁</div><div><b>Weggeven aan iemand die ze graag wil</b><span>Bijvoorbeeld een klasgenoot of de dierenwinkel.</span></div></button>
    <button class="choice" data-k="rest"><div class="em">🧊</div><div><b>Een dag in de vriezer, dan bij het restafval</b><span>Dan komen ze niet uit.</span></div></button>
    <button class="choice" data-k="paar"><div class="em">🫙</div><div><b>Een paar bewaren, de rest in de vriezer</b><span>Voor als ze oud wordt.</span></div></button>
    <button class="choice" data-k="bewaar"><div class="em">🫙</div><div><b>Bewaren in een bakje, dan komen ze uit</b></div></button>
    <button class="choice" data-k="buiten"><div class="em">🌳</div><div><b>Buiten loslaten in de tuin</b></div></button></div><div id="eUit"></div>`,
    {onclick: e => { const c = e.target.closest('[data-k]'); if(!c) return; const k = c.dataset.k; let t;
      if(k==='buiten'){ t = expert('Nee! De Indische wandelende tak komt uit India. Ze hoort niet in de Nederlandse natuur, en buiten gaat ze in de winter dood. Losla ten is zelfs verboden.'.replace('Losla ten','Loslaten'),'bad') + leer('t_teveel');
        $('#eUit').innerHTML = t; return; }
      S.t.eitjes = true; S.eitjes = 0; S.eiOud = 0;
      if(k==='bewaar'){ S.kweek = (S.kweek||[]).concat([{dag:S.dag, n:e0}]); t = expert('Over een paar maanden komen ze uit. Dan heb je er heel veel! Bedenk vast wie ze wil hebben.','bad'); }
      else if(k==='paar'){ S.kweek = (S.kweek||[]).concat([{dag:S.dag, n:Math.min(3,e0)}]); S.babys = 0; t = expert('Slim! Een paar eitjes bewaar je in een bakje. Als '+esc(S.naam)+' oud wordt, heb je weer een paar nieuwe takjes. Niet te veel, niet te weinig.','good'); }
      else { if(k==='geef') S.weggegeven = (S.weggegeven||0) + e0 + b0; S.babys = 0;
        t = expert(k==='geef' ? 'Wat lief! Nu kan iemand anders ook een wandelende tak verzorgen.' : 'Dat is een goede keus als niemand ze wil. Ze komen dan niet uit.', 'good'); }
      t += leer('t_voorkomen') || leer('t_teveel'); save(); render(); $('#eUit').innerHTML = t + ok(); document.querySelectorAll('[data-k]').forEach(b=>b.disabled=true); }});
}
function wegX(){
  S.stats.weeg++; S.t.weeg = true;
  const cm = D.eenheid==='cm', g = Math.round(S.gewicht*10)/10;
  const vorige = S.log[S.log.length-1];
  if(vorige.dag===S.dag) vorige.g = g; else S.log.push({dag:S.dag, g});
  if(!wakker() && !cm) S.stress = clamp(S.stress+4,0,100);
  const v = vorige.dag!==S.dag ? g - vorige.g : 0;
  const zin = vorige.dag===S.dag ? '' : v>0.05 ? `Dat is <b>${v.toFixed(1)} ${D.eenheid} meer</b> dan op dag ${vorige.dag}.` : v<-0.05 ? `Dat is <b>${(-v).toFixed(1)} ${D.eenheid} minder</b> dan op dag ${vorige.dag}. Let op!` : `Hetzelfde als op dag ${vorige.dag}.`;
  let t = '';
  if(cm) t = expert('Je meet haar zonder haar aan te raken, met een liniaal naast het takje. Een wandelende tak groeit alleen als ze vervelt.');
  if(D.id==='slang' && S.dag - (S.laatsteVoer||-9) < 2) t += expert('Hij heeft net gegeten. Na het eten liever 2 dagen niet oppakken!','bad');
  save(); render();
  dlg(`<h2>${cm?'Meten 📏':'Wegen ⚖️'}</h2>${cm?'':`<div style="position:relative;text-align:center"><img src="art/s_weegschaal.webp" alt="" style="width:60%"><div style="position:absolute;left:0;right:0;bottom:16%;font-size:38px;font-weight:900">${g.toFixed(g>=100?0:1)} g</div></div>`}
    <p>${esc(S.naam)} ${cm?'is':'weegt'} <b>${g.toFixed(1)} ${cm?'cm lang':'gram'}</b>. ${zin}</p>${t}
    <div class="row"><button class="btn ghost" onclick="boek('groei')">Groeilijn bekijken</button><button class="btn" onclick="sluit()">Oké</button></div>`);
}
function kijkX(){
  const n = esc(S.naam), z = Object.keys(S.ziek), obs = [];
  const p = plekX();
  if(p.verstopt) obs.push(`${n} ligt in ${zijn()} schuilplek. Je ziet alleen een stukje.`);
  z.forEach(k => obs.push(D.ZIEKTES[k].teken + (S.ziek[k].beh?' (wordt behandeld)':'')));
  if(D.id==='baard'){
    if(S.stress>60) obs.push('Zijn baard is zwart. Hij is gestrest, of hij heeft het koud.');
    if(S.verzadigd<40) obs.push('Hij is dun. Krijgt hij genoeg te eten?');
    if(S.vervelBezig) obs.push('Er laten velletjes los. Hij is aan het vervellen, in stukjes.');
    if(S.winter) obs.push('Hij is in winterrust: heel rustig, met zijn ogen dicht.');
  }
  if(D.id==='slang'){
    if(S.blauw) obs.push('Zijn ogen zijn blauw en melkachtig. Hij gaat vervellen. Dan ziet hij slecht.');
    if(S.dag - (S.laatsteVoer||-9) < 2) obs.push('Je ziet een bult in zijn buik: de muis zit erin!');
    if(S.verzadigd<40) obs.push('Hij is dun. Je ziet zijn ruggengraat een beetje.');
  }
  if(D.id==='tak'){
    obs.push(`Ze heeft ${S.poten??6} van de 6 poten.`);
    if(S.vervelBezig) obs.push('Ze hangt stil ondersteboven: ze gaat vervellen. Niet aanraken!');
    obs.push(isVolw() ? 'Ze is volwassen.' : `Ze moet nog ${Math.max(1, Math.round((D.volw - S.gewicht)/1.1))} keer vervellen voor ze volwassen is.`);
  }
  if(D.id!=='tak') obs.push(`${Hij()} is ${tamTekst()}.`);
  if(!z.length && S.verzadigd>=40 && S.stress<=60) obs.push('Heldere ogen, gezond. '+(isBaby()?'Nog een echte baby!':isVolw()?'Een prachtig volwassen dier!':'Lekker aan het groeien.'));
  const w = {baard:['b_baard','b_zwaai'], slang:['s_tong','s_vervel'], tak:['t_camouflage','t_poot']}[D.id];
  dlg(`<h2>Bekijken 🔍</h2><img class="belly" src="${spriteX(D.id==='slang'?'kop':D.id==='tak'?'loop':'loop')}" alt="" style="max-height:26vh;width:90%;filter:${filterX()}">
    <ul>${obs.map(o=>'<li>'+o+'</li>').join('')}</ul>${leer(w[0]) || leer(w[1])}${ok()}`);
}
function handX(){
  const n = esc(S.naam);
  const K = {
    baard:[['onder','🤲','Van opzij onder zijn buik optillen','Laag bij de grond, met je andere hand onder zijn achterpoten.'],['kijk','👀','Niet pakken, alleen kijken',''],['boven','🫳','Snel van boven pakken',''],['staart','🫴','Bij de staart optillen','']],
    slang:[['onder','🤲','Van onderen optillen met twee handen','Laat hem door je handen kruipen.'],['kijk','👀','Niet pakken, alleen kijken',''],['kop','🫳','Bij zijn kop pakken',''],['staart','🫴','Bij de staart optillen','']],
    tak:  [['onder','🫱','Je hand ervoor houden','Laat haar zelf op je hand lopen.'],['kijk','👀','Niet pakken, alleen kijken',''],['poot','🤏','Bij een pootje oppakken','']]
  }[D.id];
  dlg(`<h2>${D.id==='tak'?'Op je hand':'Oppakken'}</h2><p>${D.id==='tak'?'':n+' is '+tamTekst()+'. '}Wat doe je?</p><div class="choices">${K.map(k=>`<button class="choice" data-k="${k[0]}"><div class="em">${k[1]}</div><div><b>${k[2]}</b>${k[3]?'<span>'+k[3]+'</span>':''}</div></button>`).join('')}</div><div id="hUit"></div><div class="row"><button class="btn ghost" onclick="sluit()">Klaar</button></div>`,
    {onclick: e => { const c = e.target.closest('.choice'); if(!c) return; const k = c.dataset.k; let t = '';
      S.tam = S.tam||0;
      if(k==='kijk'){ t = expert('Ook goed! Kijken is net zo leuk, en het geeft geen stress.','good'); }
      else S.t.hand = (S.t.hand||0)+1;
      if(D.id==='baard' && k!=='kijk'){
        if(k==='onder'){
          if(!wakker()){ S.stress = clamp(S.stress+10,0,100); t += expert(n+' lag te slapen en schrikt. Overdag is beter.','bad'); }
          else if(S.t.hand>1){ S.stress = clamp(S.stress+8,0,100); t += expert('Alweer? Het LICG zegt: niet te vaak oppakken, het geeft stress.','bad'); }
          else { S.tam = clamp(S.tam+5,0,100); t += expert(n+' zit rustig op je hand. Voel je de ruwe, stekelige huid? Het prikt niet echt.','good'); }
          t += leer('b_hand');
        }
        if(k==='boven'){ S.stress = clamp(S.stress+22,0,100); S.tam = Math.max(0,S.tam-8); t += expert(n+' schrikt en zet zijn baard op. Hij wordt helemaal zwart! Van boven voelt als een roofvogel.','bad') + leer('b_baard'); }
        if(k==='staart'){ S.stress = clamp(S.stress+20,0,100); S.tam = Math.max(0,S.tam-10); t += expert('Au, nee! Zijn staart laat niet los zoals bij een gekko, maar het doet pijn en hij kan zijn rug bezeren. Pak hem altijd onder zijn buik.','bad'); }
        t += leer('b_handen');
      }
      if(D.id==='slang' && k!=='kijk'){
        const net = S.dag - (S.laatsteVoer||-9) < 2;
        if(k==='onder'){
          if(net){ S.ziek.braak = S.ziek.braak || {dagen:3}; S.muisOver = null; S.stress = clamp(S.stress+15,0,100); t += expert('Oei! Hij heeft net gegeten. Door het optillen spuugt hij de muis weer uit. Na het eten 2 dagen rust!','bad') + leer('s_rust'); }
          else if(S.blauw && kans(.5)){ t += `<div class="expert bad"><div class="av">🫢</div><div><b>Hap!</b> ${n} ziet slecht door zijn blauwe ogen en schrikt. Laat hem met rust als hij gaat vervellen.</div></div>` + leer('s_vervel'); }
          else if(S.t.muis && kans(.5)){ t += `<div class="expert bad"><div class="av">🫢</div><div><b>Hap!</b> Je handen ruiken nog naar muis. Was ze eerst goed!</div></div>`; }
          else if(!wakker() && S.tam<40){ S.stress = clamp(S.stress+8,0,100); t += expert(n+' lag te slapen en wil terug in zijn schuilplek. In de schemering gaat het beter.','bad'); }
          else if(S.t.hand>1){ S.stress = clamp(S.stress+8,0,100); t += expert('Eén keer per dag is genoeg. Kort en rustig.','bad'); }
          else { S.tam = clamp(S.tam+6,0,100); t += expert(n+' kruipt rustig door je handen. Voel je hoe glad en droog hij is? Slangen zijn niet slijmerig!','good'); }
          t += leer('s_hand');
        }
        if(k==='kop'){ S.stress = clamp(S.stress+20,0,100); S.tam = Math.max(0,S.tam-10); t += (kans(.6) ? `<div class="expert bad"><div class="av">🫢</div><div><b>Hap!</b> Bij zijn kop pakken vindt hij eng. Een korenslang is niet giftig, maar het doet wel pijn.</div></div>` : expert('Hij kronkelt weg. Bij de kop pakken vindt een slang eng.','bad')) + leer('s_hand'); }
        if(k==='staart'){ S.stress = clamp(S.stress+15,0,100); S.tam = Math.max(0,S.tam-8); t += expert('Nee! Aan zijn staart hangen kan zijn rug bezeren. Til hem altijd van onderen op.','bad') + leer('s_hand'); }
        t += leer('s_handen');
      }
      if(D.id==='tak' && k!=='kijk'){
        if(k==='onder'){
          if(S.vervelBezig){ verliesPoot('Ze was net aan het vervellen. Haar nieuwe huid was nog zacht.'); t += expert('Oei! Ze was aan het vervellen. Daarbij mag je haar echt niet storen: er is een pootje losgeraakt.','bad') + leer('t_vervel'); }
          else { t += expert('Ze loopt heel langzaam over je hand, met wiegende stapjes. Kriebelt dat?','good'); }
          t += leer('t_hand');
        }
        if(k==='poot'){ verliesPoot('Je pakte haar bij een pootje.'); t += expert('Oh nee! Het pootje laat los. Zo ontsnapt een wandelende tak aan vijanden. Pak haar nooit bij een poot.','bad') + leer('t_poot'); }
        t += leer('t_handen');
      }
      document.querySelectorAll('.choice').forEach(x=>x.disabled=true); $('#hUit').innerHTML = t; save(); render(); }});
}
function verliesPoot(reden){
  S.poten = Math.max(3, (S.poten??6) - 1); S.ziek.poot = S.ziek.poot || {dagen:2, reden};
}
function vetX(){
  const z = Object.keys(S.ziek); S.stats.vet++;
  const tak = D.id==='tak';
  let h = `<h2>${tak?'Hulp vragen 📞':'Bij de dierenarts 🩺'}</h2>`;
  if(tak) h += `<p>Je belt iemand van een vereniging voor insectenliefhebbers. Je vertelt hoe ${esc(S.naam)} eruitziet.</p>`;
  else h += `<div class="vet"><img class="bg" src="art/bg_dierenarts.webp" alt=""><img class="g" src="${spriteX(D.id==='slang'?'rol':'loop')}" style="filter:${filterX()};${D.id==='slang'?'width:30%;left:35%;top:40%':''}" alt=""></div>`;
  if(!z.length) h += expert(tak ? 'Ze klinkt gezond! Geef verse bladeren, sproei een paar keer per week en raak haar niet aan als ze vervelt.' : `De dierenarts kijkt ${esc(S.naam)} goed na. "Gezond! ${Hij()} weegt ${Math.round(S.gewicht)} gram. Ga zo door."`, 'good');
  z.forEach(k => { const d = D.ZIEKTES[k]; S.ziek[k].beh = true; if(!S.stats.ziektes.includes(d.naam)) S.stats.ziektes.push(d.naam);
    h += `<div class="expert bad"><div class="av">${tak?'📞':'🩺'}</div><div><b>${d.naam}</b><br>Wat je ziet: ${d.teken}<br>Hoe komt het: ${d.oorzaak}<br><b>Wat helpt:</b> ${d.help}</div></div>`; });
  if(z.length) h += expert('Maar jij moet thuis de oorzaak oplossen, anders komt het terug.');
  if(D.id==='slang' && !S.sexBekend && S.gewicht >= 60){ S.sexBekend = true; h += expert(`De dierenarts kijkt ook of het een jongen of een meisje is. Dat doet ze met een dun staafje bij de staart. ${esc(S.naam)} is een <b>${S.sex==='man'?'mannetje':'vrouwtje'}</b>!`, 'good'); }
  if(D.id==='baard' && !S.sexBekend && S.gewicht >= D.sexG){ S.sexBekend = true; h += expert(`De dierenarts kijkt naar de onderkant van de staart. ${S.sex==='man'?'Twee bultjes en grote gaatjes aan de dijen: een <b>mannetje</b>!':'Geen bultjes: een <b>vrouwtje</b>!'}`, 'good'); }
  if(D.id==='baard' && S.dag - (S.poepCheck||-99) > 300){ S.poepCheck = S.dag; h += expert('Het LICG raadt aan om elk jaar een beetje poep te laten onderzoeken op wormpjes.'); }
  save(); render(); dlg(h + `<div class="row"><button class="btn" onclick="sluit()">${tak?'Ophangen':'Naar huis'}</button></div>`);
}
function schoonX(){
  const n = esc(S.naam), dagenGroot = S.dag - S.grootSchoon;
  let h = `<h2>Schoonmaken</h2><div class="choices">`;
  const knop = (k, em, t, s, aan=true) => h += `<button class="choice" data-k="${k}" ${aan?'':'disabled style="opacity:.5"'}><div class="em">${em}</div><div><b>${t}</b><span>${s}</span></div></button>`;
  knop('poep', D.id==='tak'?'🟤':'💩', D.id==='tak'?'Keuteltjes opruimen':'Poep weghalen', S.poep.length ? (D.id==='tak'?'Er liggen er '+S.poep.length:S.poep.length+' keer gevonden') : 'Niks te zien', S.poep.length>0);
  if(D.id==='slang' && S.muisOver) knop('muis','🐭','Oude muis weghalen','Hij is niet opgegeten');
  if(D.id==='slang' && S.huid) knop('huid','🧦','Oud slangenvel weghalen','Kijk of het in één stuk is');
  if(D.id==='baard' && S.groenteOud) knop('groente','🥬','Verlepte groente weghalen','Van gisteren');
  if(D.id==='tak') knop('blad','🍂','Oude blaadjes weghalen', (S.blad||0)<30?'Ze zijn verdroogd':'Ze zijn nog goed');
  if(heeftWater()){ const d = sinds('waterSchoon'); knop('water','🥣','Waterbak afwassen', d>=7?'Er zit een glibberig laagje in! ('+d+' dagen)':'Laatste keer '+d+' dagen geleden'); }
  if(heeft('vochtig')){ const d = sinds('mosSchoon'); knop('mos','🌿','Mos verversen', d>30?'Het mos ruikt muf!':'Laatste keer '+d+' dagen geleden'); }
  if(heeft('lego')){ const d = sinds('legoSchoon'); knop('lego','🧱','Lego-huisje afwassen', d>=7?'Er zit vuil in de randjes! ('+d+' dagen)':'Laatste keer '+d+' dagen geleden'); }
  if(heeft('uvb')){ const d = S.dag - (S.uvbDag||1), max = D.id==='baard'?180:120; knop('uvb','💡','UVB-lamp vervangen', d>=max?'Hij is op! ('+d+' dagen oud)':'Hij is '+d+' dagen oud. Vervangen na '+max+' dagen.'); }
  knop('groot','🧽', D.id==='tak'?'Papier verschonen en alles schoon':'Grote schoonmaak, nieuwe bodem', dagenGroot>=30?'Het is tijd: al '+dagenGroot+' dagen geleden!':'Laatste keer '+dagenGroot+' dagen geleden');
  h += `</div><div id="sUit"></div><div class="row"><button class="btn" onclick="sluit()">Klaar</button></div>`;
  dlg(h, {onclick: e => {
    const c = e.target.closest('.choice'); if(!c || c.disabled) return;
    const k = c.dataset.k; let u = '';
    if(k==='poep'){ S.poep = []; S.poepOud = 0; S.t.schoon = true; S.stats.schoon++; u = expert('Opgeruimd! Netjes.','good'); }
    if(k==='muis'){ S.muisOver = null; S.t.schoon = true; u = expert('Goed! Een muis die blijft liggen gaat stinken en rotten. Haal hem na een paar uur weg.','good'); }
    if(k==='huid'){ const heel = S.huid==='heel'; S.huid = null; S.t.schoon = true; u = expert(heel ? 'Het vel is in één stuk, met de oogkapjes en de staartpunt erbij. Perfect verveld!' : 'Het vel is in stukjes. Kijk goed of er niets aan '+n+' blijft zitten.', heel?'good':'bad') + leer('s_huid'); }
    if(k==='groente'){ S.groenteOud = false; S.t.schoon = true; u = expert('Weg met de oude groente. Verse groente elke dag!','good'); }
    if(k==='blad'){ S.t.schoon = true; S.bladOud = 0; u = expert('De oude blaadjes zijn weg. Zo gaat er niets schimmelen.','good'); }
    if(k==='water'){ S.waterSchoon = S.dag; S.waterDag = S.dag; S.t.schoon = true; u = expert('De waterbak is schoon en er zit vers water in.','good'); }
    if(k==='mos'){ S.mosSchoon = S.dag; S.mos = 100; S.t.schoon = true; u = expert('Vers mos erin. Dat hoeft ongeveer eens per maand.','good'); }
    if(k==='lego'){ S.legoSchoon = S.dag; S.t.schoon = true; u = expert('Met een oud tandenborsteltje en heet water haal je het vuil uit de randjes.','good') + leer('lego'); }
    if(k==='uvb'){ const d = S.dag-(S.uvbDag||1); S.uvbDag = S.dag; u = expert(d >= (D.id==='baard'?180:120) ? 'Goed! Een oude UVB-lamp geeft nog wel licht, maar bijna geen UVB meer.' : 'Een nieuwe lamp. Dat had nog niet gehoeven, maar het kan geen kwaad.', 'good') + leer('b_uvb'); }
    if(k==='groot'){ S.grootSchoon = S.dag; S.waterSchoon = S.dag; S.legoSchoon = S.dag; S.mosSchoon = S.dag; S.poep = []; S.schoon = 100; S.t.schoon = true; S.stats.schoon++; S.stress = clamp(S.stress+6,0,100);
      if(D.id==='tak'){ const e0 = S.eitjes||0; if(e0) u += expert('Je vindt '+e0+' eitjes in het oude papier. Wat doe je ermee? Kijk bij Eitjes.'); }
      u = expert('Alles is weer schoon, met een nieuwe bodem. Dit hoeft eens per maand, want het geeft onrust.','good') + u; }
    c.disabled = true; c.style.opacity = .5; $('#sUit').innerHTML = u; save(); render();
  }});
}
// Ontsnapt! Waar is hij?
function zoekSlang(){
  const P = [['kast','Achter de kast','warm en donker'],['verwarming','Bij de verwarming','lekker warm'],['wasmand','In de wasmand',''],['tuin','Buiten in de tuin','']];
  dlg(`<h2>${esc(S.naam)} is weg! 😱</h2><p>Het terrarium is leeg. Waar zoek je eerst? Een slang zoekt een warm en donker plekje.</p><div class="choices">${P.map(p=>`<button class="choice" data-k="${p[0]}"><div><b>${p[1]}</b></div></button>`).join('')}</div><div id="zUit"></div>`,
    {onclick: e => { const c = e.target.closest('[data-k]'); if(!c) return; const k = c.dataset.k;
      if(k===S.weg){ S.weg = null; S.stress = clamp(S.stress+15,0,100); save(); render();
        return dlg(`<h2>Gevonden! 🎉</h2>${expert(esc(S.naam)+' lag opgerold '+(k==='kast'?'achter de kast':'bij de verwarming')+'. Papa of mama zet '+hem()+' terug. Zet een slot op het terrarium!','good')}${leer('s_ontsnap')}${ok()}`); }
      c.disabled = true; c.style.opacity = .5;
      $('#zUit').innerHTML = expert(k==='tuin' ? 'Een korenslang zoekt het binnen warm. Buiten is het in Nederland te koud.' : 'Hier is '+hij()+' niet. Zoek een warm, donker plekje.','bad'); }});
}

// ---------- de nacht ----------
function nachtX(){
  const v = [], n = esc(S.naam);
  const nieuw = k => { if(!S.ziek[k]){ S.ziek[k] = {dagen: 4}; v.push(`${n} ziet er niet goed uit: ${D.ZIEKTES[k].teken.toLowerCase()}`); } };
  let gegeten = false;
  if(D.id==='baard'){
    S.winter = !TEST && isVolw() && [11,0,1].includes(new Date().getMonth()) && !Object.keys(S.ziek).length && S.dag > 30;
    const warm = heeft('spot');
    const ins = S.t.insect, gr = S.t.groente;
    let eiwit = 0, plant = 0;
    if(ins && ins.dag && warm){ eiwit = 1; S.laatsteInsect = S.dag; S.kalk = clamp(S.kalk + (ins.kalk?6:-5),0,100); if(ins.soort==='meelwormen') S.vet = (S.vet||0)+1; }
    if(ins && !ins.dag){ eiwit = .3; v.push('De insecten hebben de hele nacht rondgekropen. Ze werden pas \'s ochtends gevonden.'); }
    if(gr && gr.oordeel!=='fout'){ plant = gr.dag ? (gr.soort==='ijsberg'?.3:1) : .4; S.kalk = clamp(S.kalk + (gr.kalk?3:-1),0,100); }
    if(gr && gr.soort==='avocado') S.stress = clamp(S.stress+5,0,100);
    if(gr) S.groenteOud = true;
    const uvbOk = heeft('uvb') && S.dag - (S.uvbDag||1) < 200;
    S.kalk = clamp(S.kalk + (uvbOk ? 1 : -4), 0, 100);
    gegeten = eiwit + plant > 0;
    const nodig = isBaby() ? eiwit : S.gewicht < D.volw ? (eiwit || plant ? 1 : 0) : plant;
    if(S.winter){ S.verzadigd = clamp(S.verzadigd - 2, 30, 100); }
    else if(gegeten){ S.verzadigd = clamp(S.verzadigd + 40*(eiwit+plant), 0, 100); S.honger = 0; }
    else { S.verzadigd = clamp(S.verzadigd - (isBaby()?30:18), 0, 100); if(S.verzadigd<25) S.honger++; }
    if(gegeten && kans(.6) && S.poep.length<5) S.poep.push([rnd(200,680), rnd(880,900)]);
    if(!S.winter && gegeten && warm){
      const f = isBaby() ? (eiwit ? 1 : .2) : S.gewicht < D.volw ? (eiwit ? 1 : .55) : .5;
      S.gewicht += .07*S.gewicht*(1-S.gewicht/430)*f*(S.stress>60?.6:1) * (gr && gr.kalk || ins && ins.kalk ? 1 : .85);
    } else if(!S.winter && S.verzadigd < 30) S.gewicht *= .985;
    if(!warm && !S.winter) v.push('Zonder warmtelamp heeft '+n+' het koud. Dan kan '+hij()+' zijn eten niet verteren.');
    if(isVolw() && (S.w.insecten||0) > 4) S.vetN = (S.vetN||0)+1; else S.vetN = Math.max(0,(S.vetN||0)-.3);
    if(S.vetN >= 6 || (S.vet||0) > 12) nieuw('dik');
    if(S.kalk < 25) nieuw('rachitis');
    if(S.honger >= 3) nieuw('mager');
    if(heeft('warmtesteen') && kans(.15)) nieuw('brand');
    if(S.bodem==='kalkzand' && kans(.12)) nieuw('verstopt');
    if(S.bodem==='zand' && ins && kans(isBaby()?.03:.01)) nieuw('verstopt');
    if(!heeft('grot') && !heeft('lego')) S.stress = clamp(S.stress+8,0,100);
    if(heeft('uvb') && !uvbOk && kans(.3)) v.push('De UVB-lamp is al heel oud. Hij geeft bijna geen UVB meer. Vervang hem bij Schoonmaken.');
  }
  if(D.id==='slang'){
    const m = S.t.muis;
    const warm = heeft('mat') || heeft('lamp');
    if(m){
      const eet = S.blauw ? 0 : !warm ? .4 : m.dag ? .55 : .92;
      if(kans(eet)){
        gegeten = true;
        const dagen = Math.min(14, S.dag - (S.laatsteVoer || S.dag-7));
        if(S.laatsteVoer && dagen < (isBaby()?4:6)) S.teVaak = (S.teVaak||0)+1; else S.teVaak = Math.max(0,(S.teVaak||0)-1);
        S.laatsteVoer = S.dag; S.honger = 0; S.verzadigd = 100;
        if(m.groot && kans(.5)){ S.ziek.braak = S.ziek.braak || {dagen:3}; v.push(`${n} heeft de muis weer uitgespuugd. Hij was te groot.`); }
        else if(!warm && kans(.5)){ S.ziek.braak = S.ziek.braak || {dagen:3}; v.push(`${n} heeft de muis weer uitgespuugd. Het was te koud om te verteren.`); }
        else { const f = m.goed ? 1 : m.groot ? 1 : .45; S.gewicht += .05*S.gewicht*(1-S.gewicht/650)*dagen*f*(S.stress>60?.7:1); v.push(`De muis is weg: ${n} heeft gegeten!`); }
        if(kans(.8)) S._poepOver = 2;
      } else { S.muisOver = m; v.push(S.blauw ? `${n} heeft de muis laten liggen. Met blauwe ogen eet een slang meestal niet.` : `${n} heeft de muis niet opgegeten. Haal hem weg.`); }
    }
    if(S._poepOver && --S._poepOver===0 && S.poep.length<4) S.poep.push([rnd(200,680), rnd(880,900)]);
    const sinds = S.dag - (S.laatsteVoer||1);
    const max = isBaby() ? 8 : S.gewicht < D.volw ? 12 : 18;
    if(!gegeten){ S.verzadigd = clamp(S.verzadigd - 100/max, 0, 100); if(sinds > max) S.honger++; }
    if(S.honger >= 4) nieuw('mager');
    if((S.teVaak||0) >= 4) nieuw('dik');
    if(S.muisOver && S.muisOver !== m) S.vies = (S.vies||0)+2;
    // vervellen: eerst een paar dagen blauwe ogen
    if(S.blauw){ if(--S.blauw <= 0){ S.blauw = 0; S.vervelBezig = false;
        const vocht = (heeft('vochtig') && (S.mos||0) >= 30) || (S.luchtvocht >= 55 && heeftWater());
        if(vocht){ S.huid = 'heel'; v.push(`${n} heeft verveld! Er ligt een lang, doorzichtig vel in het terrarium.`); }
        else { S.huid = 'stukjes'; nieuw('vervel'); }
      } }
    else if(--S.vervelOver <= 0){ S.blauw = 4; S.vervelBezig = true; S.vervelOver = isBaby() ? 14 : S.gewicht < D.volw ? 20 : 30; }
    S.mos = Math.max(0, (S.mos||0) - 18);
    if(!warm){ S.koud = (S.koud||0)+1; if(S.koud>=4) nieuw('long'); } else S.koud = 0;
    if((heeft('mat') && !heeft('thermo') && kans(.04)) || (heeft('lamp') && kans(.1)) || (heeft('warmtesteen') && kans(.12))) nieuw('brand');
    if(S.dag - S.grootSchoon > 45 && kans(.15)) nieuw('mijt');
    if(!heeft('warmhol') && !heeft('kurk') && !heeft('lego')) S.stress = clamp(S.stress+10,0,100);
    // ontsnappen
    if(S.dag > 2 && (S.terrarium==='open' || !heeft('slot')) && kans(S.terrarium==='open' ? .18 : .08)){
      S.weg = kans(.5) ? 'kast' : 'verwarming'; S.muisOver = null;
      v.push(`<b>${n} is ontsnapt!</b> Het terrarium is leeg. Het slot ontbrak.`);
    }
  }
  if(D.id==='tak'){
    const voer = ['braam','eik','klimop'].some(heeft);
    if(!voer) S.blad = 0;
    gegeten = (S.blad||0) > 15 && !S.gif;
    if(S.gif && (S.blad||0) > 0){ S.stress = clamp(S.stress+20,0,100); v.push(`${n} eet niet van de gespoten roos. Ze beweegt traag. Geef verse takken uit het bos!`); }
    S.blad = Math.max(0, (S.blad||0) - (heeft('lamp') ? 40 : 22));
    if(gegeten){ S.honger = 0; S.verzadigd = clamp(S.verzadigd+30,0,100); S.groei = (S.groei||0)+1; if(kans(.8) && S.poep.length<30) S.poep.push([rnd(315,550), rnd(899,913)]); }
    else { S.honger++; S.verzadigd = clamp(S.verzadigd-25,0,100); }
    if(S.honger >= 3) nieuw('honger');
    const sp = S.t.sproei||0;
    S.luchtvocht = clamp(S.luchtvocht + (sp ? 12 : -2) + (50-S.luchtvocht)*.15 - (heeft('lamp') ? 6 : 0), 30, 95);
    S.natN = S.luchtvocht > 80 ? (S.natN||0)+1 : 0;
    if(S.natN >= 3 || (S.bladOud||0) > 10) nieuw('schimmel');
    S.bladOud = (S.blad||0) < 30 ? (S.bladOud||0)+1 : 0;
    S.droogN = S.luchtvocht < 40 ? (S.droogN||0)+1 : 0;
    if(S.droogN >= 4) nieuw('droog');
    // vervellen en groeien
    if(S.vervelBezig){
      S.vervelBezig = false;
      const goed = S.terrarium==='hoog' && (heeft('droogtak') || voer) && S.luchtvocht >= 40;
      if(goed){ S.gewicht = Math.min(D.maxG, S.gewicht + 1.15); v.push(`${n} heeft verveld en is weer gegroeid! Ze is nu ${S.gewicht.toFixed(1)} cm.`); if((S.poten??6) < 6 && !isVolw() && kans(.5)){ S.poten++; v.push('En kijk: er groeit een klein nieuw pootje!'); } }
      else { verliesPoot('Vervellen lukte niet goed.'); v.push(`Het vervellen ging moeilijk. ${S.terrarium!=='hoog'?'De bak is te laag om aan te hangen.':'Het was te droog.'} Er is een pootje vast blijven zitten.`); }
    } else if(!isVolw() && (S.groei||0) >= 10){ S.groei = 0; S.vervelBezig = true; }
    // eitjes
    if(isVolw() && gegeten){ const e = Math.floor(rnd(1,4)); S.eitjes = (S.eitjes||0) + e; if(!S.eiOud) S.eiOud = S.dag; if(!S._eiGezegd){ S._eiGezegd = true; v.push(`Op de bodem liggen kleine bruine korreltjes. Dat zijn eitjes! ${n} legt ze zonder mannetje.`); } }
    const uit = (S.kweek||[]).filter(k => S.dag - k.dag >= 80);
    if(S.eiOud && S.dag - S.eiOud >= 80 && S.eitjes){ uit.push({n:S.eitjes}); S.eitjes = 0; S.eiOud = 0; }
    if(uit.length){ const b = Math.round(uit.reduce((a,k)=>a+k.n,0)*.6); S.babys = (S.babys||0) + b; S.kweek = (S.kweek||[]).filter(k => S.dag - k.dag < 80); v.push(`Verrassing! Er zijn eitjes uitgekomen. Er lopen nu <b>${S.babys} baby-takjes</b> rond. Wat doe je met al die takjes?`); }
    if(heeft('potopen') && S.gewicht < 4 && kans(.12)){ S.stress = clamp(S.stress+25,0,100); v.push(`Oei! ${n} viel in het open glas water. Je hebt haar er net op tijd uitgehaald. Zet een dekseltje op het potje!`); }
    if(S.dag > 330 && kans(.2)) v.push(`${n} wordt al oud. Een Indische wandelende tak leeft ongeveer een jaar.`);
  }
  // voor allemaal
  if(D.id!=='tak'){
    const water = S.waterDag===S.dag;
    S.vocht = clamp(S.vocht + (water ? 10 : -22) + (S.t.sproei ? 6 : 0), 0, 100);
    if(S.vocht < 25) S.droogN = (S.droogN||0)+1; else S.droogN = 0;
    if(S.droogN >= 2) nieuw('droog');
    if(D.id==='baard'){
      if(S.vervelBezig){ S.vervelBezig = false; if(S.w.sproei || S.luchtvocht>=40) v.push(`${n} heeft verveld. De oude velletjes zijn eraf.`); else nieuw('vervel'); }
      else if(--S.vervelOver <= 0){ S.vervelBezig = true; S.vervelOver = isBaby() ? 10 : S.gewicht < D.volw ? 18 : 40; }
      S.luchtvocht = clamp(30 + (S.t.sproei?12:0) + rnd(-4,4), 20, 70);
    }
    if(D.id==='slang') S.luchtvocht = clamp(42 + (heeft('vochtig') && (S.mos||0)>30 ? 8 : 0) + (heeftWater() ? 4 : 0) + rnd(-5,5), 25, 80);
    if(S.poep.length) S.poepOud = (S.poepOud||0)+1; else S.poepOud = 0;
    if(D.id==='baard' && S.poepOud >= 4) nieuw('parasiet');
  }
  S.schoon = clamp(100 - S.poep.length*(D.id==='tak'?2:12) - Math.max(0,S.dag-S.grootSchoon-30)*2 - (heeft('lego') ? Math.max(0,sinds('legoSchoon')-7)*3 : 0) - (S.muisOver?25:0), 0, 100);
  S.vies = S.schoon < 40 ? (S.vies||0)+1 : 0;
  if(S.vies >= 3 && S.stress > 45 && D.ZIEKTES.mondrot) nieuw('mondrot');
  if(heeftWater() && sinds('waterSchoon') >= 10 && D.ZIEKTES.droog && kans(.2)) v.push('De waterbak is glibberig en vies. Was hem af bij Schoonmaken.');
  if(heeft('cactus') && kans(.1)){ S.stress = clamp(S.stress+12,0,100); v.push(`Au! ${n} heeft zich geprikt aan de cactus.`); }
  S.stress = clamp(S.stress - 10, 0, 100);
  // genezen
  const fix = {
    rachitis:()=>S.kalk>=50, mager:()=>S.verzadigd>=70, dik:()=>(S.vetN||0)<2 && (S.teVaak||0)<2, droog:()=>S.vocht>=60 || (D.id==='tak' && S.luchtvocht>=50),
    verstopt:()=>S.bodem!=='kalkzand', brand:()=>!heeft('warmtesteen') && !heeft('lamp') && (!heeft('mat') || heeft('thermo')), vervel:()=>true, mondrot:()=>S.schoon>=70,
    parasiet:()=>!S.poep.length, braak:()=>true, mijt:()=>S.dag - S.grootSchoon < 20, long:()=>!S.koud, poot:()=>true, schimmel:()=>S.luchtvocht<75 && (S.bladOud||0)<3, honger:()=>!S.honger
  };
  const zelf = ['mager','dik','droog','vervel','braak','poot','honger','schimmel'];
  for(const k of Object.keys(S.ziek)){
    const z = S.ziek[k];
    if(fix[k] && fix[k]()){ if(z.beh || zelf.includes(k)){ z.dagen--; if(z.dagen<=0){ delete S.ziek[k]; if(k!=='poot') v.push(`Goed nieuws: ${n} is beter! (${D.ZIEKTES[k].naam})`); if(!S.stats.ziektes.includes(D.ZIEKTES[k].naam)) S.stats.ziektes.push(D.ZIEKTES[k].naam); } } }
    else if(z.beh && kans(.25)) v.push(`${D.ZIEKTES[k].naam} gaat nog niet over. De oorzaak is nog niet opgelost.`);
  }
  if(D.id!=='tak') wennenNacht();
  // nieuwe dag
  S.dag++; S.fase = 'dag'; S.t = {};
  if(S.dag - S.w.start >= 7) S.w = {insecten:0, sproei:0, start:S.dag};
  S.tempDag = Math.round(rnd(20.5,24.5)); S.tempNacht = S.tempDag - Math.round(rnd(1,3));
  return v;
}

function ochtendX(verslag, dagen){
  const n = esc(S.naam);
  let h = `<h2>${S.fase==='dag'?'Goedemorgen!':'Hallo!'} Dag ${S.dag} ${S.fase==='dag'?'☀️':'🌙'}</h2>`;
  if(dagen > 1){
    h += expert(`Je bent <b>${dagen-1} ${dagen-1===1?'dag':'dagen'}</b> niet bij ${n} geweest. In die tijd heeft niemand voor ${hem()} gezorgd. Kijk goed hoe het met ${hem()} gaat!`, 'bad');
    const w = [];
    if(D.id!=='tak' && S.waterDag < S.dag) w.push('Het water in de bak is oud.');
    if(D.id==='tak' && (S.blad||0) < 30) w.push('De bladeren zijn verdroogd.');
    if(S.verzadigd < 50) w.push(`${n} heeft honger.`);
    if(S.poep.length && D.id!=='tak') w.push(`Er ligt ${S.poep.length}x poep.`);
    verslag = [...w, ...verslag];
  }
  if(verslag.length) h += `<ul>${verslag.map(x=>'<li>'+x+'</li>').join('')}</ul>`;
  else h += `<p>${n} heeft een rustige nacht gehad.</p>`;
  if(D.id==='slang' && S.blauw) h += expert(`${n} heeft blauwe, melkachtige ogen. Over een paar dagen gaat ${hij()} vervellen. Maak het vervelbakje nat, en even niet oppakken of voeren.`);
  if(D.id==='baard' && S.winter && !S._winterGezegd){ S._winterGezegd = true; h += expert(`${n} is heel rustig en eet bijna niets. Het is winter: ${hij()} is in winterrust. Water blijft belangrijk.`) + leer('b_winter'); }
  if(D.id==='tak' && S.vervelBezig) h += expert(`${n} hangt stil ondersteboven. Ze gaat vervellen. Niet aanraken!`) + leer('t_vervel');
  if(S.terrarium!=='groot' && S.terrarium!=='hoog' && S.gewicht >= D.kleinMax) h += expert(`${n} wordt te groot voor dit terrarium. Kies bij Inrichten een groter terrarium.`,'bad');
  if(kans(.3)){ const r = D.VERSCHIL[Math.floor(Math.random()*D.VERSCHIL.length)];
    h += `<div class="expert"><div class="av">🔁</div><div><b>Anders dan een gekko: ${r[0]}</b><br>${D.Naam}: ${r[1]}<br>Gekko: ${r[2]}</div></div>`; }
  dlg(h + ok());
}

// Bij wisselen: een verschil met de gekko's.
function verschilTipX(){
  S.vIdx = ((S.vIdx||0) + 1) % D.VERSCHIL.length; save();
  const r = D.VERSCHIL[S.vIdx];
  dlg(`<h2>Hallo ${esc(S.naam)}! 🔁</h2><p>Je bent nu bij je ${D.naam}. Die is heel anders dan een gekko!</p>
    <div class="card"><b>${r[0]}</b><span>${D.em} <span style="font-weight:800">${D.Naam}:</span> ${r[1]}</span><br><span>🦎 <span style="font-weight:800">Gekko:</span> ${r[2]}</span></div>
    <div class="row"><button class="btn ghost" onclick="boek('verschil')">Alle verschillen</button><button class="btn" onclick="sluit()">Oké</button></div>`);
}

function oudersX(){
  const n = Object.keys(S.weetjes).length, s = S.stats;
  const extra = {
    baard:'Een echte baardagaam heeft een groot terrarium en sterke lampen nodig. Die lampen staan elke dag 12 uur aan: dat kost stroom. En hij eet levende insecten.',
    slang:'Een echte korenslang eet muizen uit de vriezer. Bespreek samen: mag dat in jullie vriezer? En wie zorgt ervoor als jullie op vakantie gaan? Hij kan 15 tot 25 jaar oud worden.',
    tak:'Een echte wandelende tak is goedkoop en makkelijk. Maar ze legt heel veel eitjes. Bespreek samen wat je daarmee doet. En ze leeft maar ongeveer een jaar: dat kan verdrietig zijn.'
  }[D.id];
  return `<div class="card" style="font-size:17px"><p>Ik heb <b>${esc(S.naam)}</b> ${S.dag} dagen verzorgd.</p>
    <p>Ik heb ${s.voer} keer eten gegeven${s.insect?', '+s.insect+' keer insecten':''}, ${s.sproei} keer gesproeid, ${s.weeg} keer ${D.eenheid==='cm'?'gemeten':'gewogen'} en ${s.schoon} keer schoongemaakt.</p>
    <p>Ik ken <b>${n}</b> van de ${Object.keys(D.WEETJES).length} weetjes over ${D.mv}.</p>
    ${D.id!=='tak'?`<p>${esc(S.naam)} is ${tamTekst()}.</p>`:''}
    ${D.id==='tak' && S.weggegeven ? `<p>Ik heb ${S.weggegeven} eitjes en baby's weggegeven.</p>`:''}
    <p>Bij Weet jij het? heb ik ${S.sterren||0} ⭐ verdiend.</p>
    <p>${s.ziektes.length?'Wat ik heb leren herkennen: <b>'+s.ziektes.join(', ')+'</b>.':'Mijn '+D.naam+' is nog niet ziek geweest.'}</p>
    <p>${esc(S.naam)} ${D.eenheid==='cm' ? 'is nu '+S.gewicht.toFixed(1)+' cm lang' : 'weegt nu '+Math.round(S.gewicht)+' gram'}${S.sexBekend && D.id!=='tak'?' en is een '+(S.sex==='man'?'mannetje':'vrouwtje'):''}.</p></div>
    ${(S.vorige||[]).map(x=>`<div class="card" style="margin-top:8px"><b>Eerdere ${(SOORTEN[x.soort]||SOORTEN.wimper).naam}: ${esc(x.naam)}</b>${x.dagen} dagen verzorgd. Weggegeven op ${esc(x.datum)}.<br><i>"${esc(x.verhaal)}"</i></div>`).join('')}
    ${expert(extra)}`;
}

// ---------- waar staat het terrarium? (voor alle dieren) ----------
const KAMERS = {
  koud:{naam:'Op mijn slaapkamer, verwarming uit', em:'🛏️', oordeel:'kan'},
  warm:{naam:'Op mijn slaapkamer, verwarming laag aan', em:'🛏️🔥', oordeel:'goed'},
  woon:{naam:'In de woonkamer of leefkeuken', em:'🛋️', oordeel:'goed'},
  raam:{naam:'Voor het raam, in de zon', em:'☀️', oordeel:'fout'}
};
const isWinter = () => [10,11,0,1,2].includes(new Date().getMonth());
function kamerUitleg(k){
  const n = D.naam;
  if(k==='koud'){
    const kou = {
      wimper:'Te koud voor een wimpergekko: onder de 16 °C kan hij longontsteking krijgen.',
      luipaard:'De warmtelamp brandt alleen overdag. \'s Nachts wordt het te koud: hij kan longontsteking krijgen.',
      baard:'Een baardagaam kan \'s nachts best 15 °C hebben. Maar een baby heeft het dan wel koud, en overdag moet de lamp alles opwarmen.',
      slang:'Met een warmtemat met thermostaat blijft de warme kant toch warm genoeg. Zonder mat is het te koud.',
      tak:'Ze gaat niet dood, maar ze eet en groeit dan heel langzaam.'
    }[D.id];
    return `Lekker rustig! Maar je slaapkamer wordt niet gestookt. In de winter kan het daar 's nachts 12 tot 15 °C worden. ${kou}`;
  }
  if(k==='warm') return `Goed! Rustig én warm genoeg: 's nachts minstens 18 °C. Dat kost wel wat extra stookgeld. Overleg het met papa en mama.`;
  if(k==='woon') return `Goed! Daar wordt het nooit kouder dan 15 °C. Het is er wel drukker. Zet het terrarium niet naast de tv of de speakers, en niet in de zon.`;
  return `Niet doen! Door het glas wordt het terrarium in de zon een oven. Het kan wel 40 °C worden, ook in de winter.`;
}
function stapKamer(volgende){
  let h = `<h2>Waar zet je het terrarium?</h2><p>Een ${D.naam} heeft rust nodig, maar ook de goede warmte. Waar komt het te staan?</p><div class="choices">`;
  for(const [k,t] of Object.entries(KAMERS)) h += `<button class="choice ${S.kamer===k?'sel':''}" data-k="${k}"><div class="em" style="font-size:30px">${t.em}</div><div><b>${t.naam}</b></div></button>`;
  h += `</div><div id="uitleg"></div>`;
  dlg(h, {onclick: e => {
    const b = e.target.closest('.choice'); if(!b) return;
    const k = b.dataset.k, t = KAMERS[k]; S.kamer = k;
    document.querySelectorAll('.choice').forEach(c=>c.classList.toggle('sel', c===b));
    $('#uitleg').innerHTML = expert(kamerUitleg(k), t.oordeel==='goed'?'good':t.oordeel==='fout'?'bad':'') + leer('kamer') +
      `<div class="row">${t.oordeel==='goed'?'':'<button class="btn ghost" id="bAnders">Toch ergens anders</button>'}<button class="btn" id="bDoor">${t.oordeel==='goed'?'Verder':'Ik kies dit toch'}</button></div>`;
    $('#bDoor').onclick = () => { save(); volgende(); };
    if($('#bAnders')) $('#bAnders').onclick = () => stapKamer(volgende);
  }});
}
// Na elke nacht: hoe warm was het in de kamer?
function kamerNacht(v){
  const k = S.kamer, n = esc(S.naam);
  if(!k || k==='woon' || k==='warm'){ if(k==='woon' && !D.gen) S.stress = clamp(S.stress+1,0,100); return; }
  if(k==='raam'){
    S.tempDag = Math.max(S.tempDag, 31); S.stress = clamp(S.stress+10,0,100);
    if(D.gen) S.vocht = clamp((S.vocht||60)-10,0,100); else S.vocht = clamp(S.vocht-10,0,100);
    if(kans(.5)) v.push(`Overdag scheen de zon op het terrarium. Het werd veel te heet! Zet het ergens anders neer, via Inrichten.`);
    return;
  }
  if(!isWinter()) return;
  S.tempNacht = Math.round(rnd(12,15)); S.tempDag = Math.round(rnd(15,17));
  const zeg = t => { if(!S._kouGezegd || kans(.35)){ S._kouGezegd = true; v.push(t); } };
  if(D.id==='wimper' || D.id==='luipaard'){ S.koud = (S.koud||0) + 1.5; zeg(`Brrr! Vannacht was het maar ${S.tempNacht} °C in je slaapkamer. Te koud voor ${n}. Zet de verwarming laag aan, of zet het terrarium in de woonkamer.`); }
  else if(D.id==='slang'){ if(heeft('mat') && heeft('thermo')) zeg(`Het was ${S.tempNacht} °C in je slaapkamer. Gelukkig houdt de warmtemat de warme kant warm.`); else { S.koud = (S.koud||0)+1; zeg(`Brrr! Het was maar ${S.tempNacht} °C. Zonder warmtemat heeft ${n} het veel te koud.`); } }
  else if(D.id==='baard'){ if(isBaby()){ S.verzadigd = clamp(S.verzadigd-8,0,100); zeg(`Het was maar ${S.tempNacht} °C. Voor een baby is dat koud: ${n} is traag en eet minder.`); } else zeg(`Het was ${S.tempNacht} °C in je slaapkamer. Voor een volwassen baardagaam kan dat 's nachts net.`); }
  else if(D.id==='tak'){ S.groei = Math.max(0,(S.groei||0)-.6); zeg(`Het was maar ${S.tempNacht} °C. ${n} zit stil en eet weinig. Zo groeit ze heel langzaam.`); }
}
