// ===== RESERVEKOPIE EN GEKKOCODE =====
// De tablet bewaart alles in de browser. Hier komt een tweede kopie bij (IndexedDB), en een code waarmee een dier mee kan naar een ander toestel.
const RESERVE = {
  open(){ return this.p = this.p || new Promise((ja, nee) => {
    const q = indexedDB.open('gekko', 1);
    q.onupgradeneeded = () => q.result.createObjectStore('dier');
    q.onsuccess = () => { q.result.onclose = () => { this.p = null; }; ja(q.result); };
    q.onerror = q.onblocked = () => { this.p = null; nee(q.error); };
  }); },
  async doe(mode, werk){
    try{ const db = await this.open(); return await new Promise((ja, nee) => { const t = db.transaction('dier', mode), r = werk(t.objectStore('dier')); t.oncomplete = () => ja(r.result); t.onabort = t.onerror = () => nee(t.error); }); }
    catch(_){ this.p = null; return undefined; }
  },
  zet(k, v){ return this.doe('readwrite', s => s.put(v, k)); },
  weg(k){ return this.doe('readwrite', s => s.delete(k)); },
  pak(k){ return this.doe('readonly', s => s.get(k)); }
};
let bewaardOk = true, bewaarMelding = false;
const bewaarGewoon = save;
save = function(){
  bewaarGewoon(); if(!S) return; const k = keyVan(S.soort), j = JSON.stringify(S);
  try{ bewaardOk = localStorage.getItem(k) === j; }catch(_){ bewaardOk = false; }
  if(S.naam) RESERVE.zet(k, j);
  if(!bewaardOk && !bewaarMelding){ bewaarMelding = true; setTimeout(() => toast('Bewaren lukt niet op dit toestel. Maak een gekkocode op het beginscherm.'), 600); }
};
function wisDier(soort){ try{ localStorage.removeItem(keyVan(soort)); }catch(_){} RESERVE.weg(keyVan(soort)); }
// Is een dier uit het gewone geheugen verdwenen, dan komt het terug uit de reservekopie.
async function herstel(){
  const terug = [];
  for(const soort of ALLE){
    const k = keyVan(soort), nu = load(soort); if(nu){ if(nu.naam) RESERVE.zet(k, localStorage.getItem(k)); continue; }
    const j = await RESERVE.pak(k); if(!j || load(soort) || (S && S.soort === soort)) continue;
    try{ localStorage.setItem(k, j); const g = load(soort); if(g && g.naam) terug.push(g.naam); }catch(_){}
  }
  if(terug.length && $('#sStart').classList.contains('on') && $('#dlg').hidden){ initStart(); toast(`${terug.join(' en ')} ${terug.length > 1 ? 'zijn' : 'is'} er weer!`); }
}

// ---------- gekkocode ----------
const naarTekst = u => { let s = ''; u.forEach(b => s += String.fromCharCode(b)); return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); };
const naarBytes = t => Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')), c => c.charCodeAt(0));
const pers = async (u, Soort) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new Soort('deflate'))).arrayBuffer());
async function maakCode(g){
  const u = new TextEncoder().encode(JSON.stringify(g));
  try{ return 'GEKKO1.' + naarTekst(await pers(u, CompressionStream)); }catch(_){ return 'GEKKO0.' + naarTekst(u); }
}
// Een code is tekst van buiten: alleen bekende dieren en spullen, echte getallen, en nergens tekens waarmee je een pagina kunt veranderen.
const veilig = (v, diep=0) => typeof v === 'string' ? v.replace(/[<>"`]/g, '').slice(0, 4000) : typeof v === 'number' ? (isFinite(v) ? v : 0) : !v || typeof v !== 'object' ? v : diep > 8 ? null : Array.isArray(v) ? v.slice(0, 2000).map(x => veilig(x, diep + 1)) : Object.fromEntries(Object.entries(v).filter(([k]) => /^[\w. -]{1,60}$/.test(k) && k !== '__proto__').map(([k, x]) => [k, veilig(x, diep + 1)]));
async function leesCode(tekst){
  const r = /GEKKO([01])\.([\w-]+)/.exec(tekst.replace(/\s+/g,'')); if(!r) return null;
  try{
    let u = naarBytes(r[2]); if(r[1] === '1') u = await pers(u, DecompressionStream);
    const g = veilig(JSON.parse(new TextDecoder().decode(u))), leeg = nieuweStaat();
    if(!g || g.v !== 1 || !ALLE.includes(g.soort) || typeof g.naam !== 'string' || !g.naam.trim() || !Array.isArray(g.log) || !g.log.length) return null;
    const d = SOORTEN[g.soort]; if(!d.MORPHS[g.morph] || !d.BODEMS[g.bodem] || !d.TERRARIA[g.terrarium]) return null;
    for(const k in leeg) if(typeof leeg[k] === 'number' && typeof g[k] !== 'number') g[k] = leeg[k];
    if(!(g.dag >= 1) || !(g.gewicht > 0) || !g.log.every(l => l && l.dag >= 0 && l.g > 0)) return null;
    g.naam = g.naam.slice(0, 14); g.items = Object.fromEntries(Object.entries(g.items || {}).filter(([k]) => d.ITEMS[k])); g.sterren = Math.max(0, Math.floor(+g.sterren || 0));
    return {...leeg, ...g};
  }catch(_){ return null; }
}
function meeDlg(){
  const lijst = eigenDieren(), dicht = () => { $('#dlg').hidden = true; if($('#sSpel').classList.contains('on')) sluit(); };
  dlg(`<h2>Dier meenemen</h2><p>Met een gekkocode neem je een dier mee naar een andere tablet of telefoon. Bewaar de code ook als reserve, bijvoorbeeld in een notitie.</p>
    <div class="choices">${lijst.map(g => met(g, () => `<button class="choice" data-mee="${g.soort}"><span class="rondje"><img src="${portret()}" style="filter:${gekkoFilter()}" alt=""></span><div><b>Code van ${esc(g.naam)} maken</b><span>${D.Naam}, dag ${g.dag}</span></div></button>`)).join('')}</div>
    <div id="codeUit"></div>
    <div class="codekaart"><b>Heb je een code?</b><textarea class="codevak" id="codeIn" rows="3" placeholder="Plak hier je gekkocode" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea><div id="codeMeld"></div><div class="row"><button class="btn" id="bHaal">Haal mijn dier op</button></div></div>
    <div class="row"><button class="btn ghost" id="bMeeDicht">Terug</button></div>`, {onclick: async e => {
    const b = e.target.closest('[data-mee]');
    if(b){
      const g = load(b.dataset.mee), code = await maakCode(g), tekst = `Gekkocode van ${g.naam}:\n${code}`;
      $('#codeUit').innerHTML = `<div class="codekaart"><b>De code van ${esc(g.naam)}</b><textarea class="codevak" id="codeVak" rows="3" readonly></textarea><div class="row"><button class="btn" id="bKopie">Kopieer</button>${navigator.share ? '<button class="btn ghost" id="bDeel">Deel</button>' : ''}</div><p class="small">Open daarna de app op het andere toestel, tik op "Dier meenemen" en plak de code. Zorg daarna op één toestel voor ${esc(g.naam)}, anders lopen ze uit elkaar.</p></div>`;
      $('#codeVak').value = code;
      $('#bKopie').onclick = async ev => { ev.stopPropagation(); let gelukt = false;
        try{ await navigator.clipboard.writeText(code); gelukt = true; }catch(_){ const v = $('#codeVak'); v.focus(); v.setSelectionRange(0, code.length); try{ gelukt = document.execCommand('copy'); }catch(_){} }
        toast(gelukt ? 'Code gekopieerd!' : 'Houd de code ingedrukt en kies Kopiëren.'); };
      if(navigator.share) $('#bDeel').onclick = ev => { ev.stopPropagation(); navigator.share({text:tekst}).catch(() => {}); };
      return $('#codeUit').scrollIntoView({behavior:'smooth', block:'nearest'});
    }
    if(e.target.id === 'bMeeDicht') return dicht();
    if(e.target.id === 'bHaal' || e.target.id === 'bVervang'){
      const g = await leesCode($('#codeIn').value);
      if(!g){ $('#codeMeld').innerHTML = expert('Deze code klopt niet helemaal. Kopieer hem nog een keer, van het begin tot het eind.', 'bad'); return; }
      const oud = load(g.soort);
      if(oud && oud.naam && e.target.id !== 'bVervang'){
        $('#codeMeld').innerHTML = expert(`Hier woont al een ${SOORTEN[g.soort].naam}: ${esc(oud.naam)} (dag ${oud.dag}). In de code zit ${esc(g.naam)} (dag ${g.dag}). Er past maar één terrarium per soort. Vraag het eerst aan papa of mama.`, 'bad') + `<div class="row"><button class="btn ghost" id="bVervang">Vervang ${esc(oud.naam)} door ${esc(g.naam)}</button></div>`; return; }
      S = g; zetSoort(); save(); if(!bewaardOk) return; openGekko(g.soort); toast(`${g.naam} is er weer!`);
    }
  }});
}
$('#bMee').onclick = meeDlg;
herstel();
if(navigator.storage && navigator.storage.persist && !/Firefox/.test(navigator.userAgent)) navigator.storage.persist().catch(() => {});
