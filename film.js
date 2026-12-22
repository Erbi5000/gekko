// Filmpjes: kijk 's avonds rustig van dichtbij (zoomknop), dan zie je soms iets bijzonders. Daarna staan ze in het fotoboek.
// lijkt(): is het dier in het filmpje hetzelfde als jouw dier? Zo niet, dan zeggen we dat er eerlijk bij.
const FILMS = [
  {id:'oog', soort:'wimper', src:'art/film_wimper_oog.mp4', titel:'Oog schoonlikken', raadsel:'Kijk ’s avonds eens rustig van dichtbij', weetje:'oogleden', plek:'63% 0', begin:.1,
    lijkt:() => S.morph==='harlekijn' && !isBaby() && S.staart===true, tekst:n => `${n} likt zijn oog schoon!`, kort:'Een wimpergekko likt zijn ogen schoon, want hij kan niet knipperen.'}
];
const filmsVan = () => FILMS.filter(f => f.soort===D.id);
let filmNu = null, filmT = 0;
function filmStop(){ clearTimeout(filmT); if(!filmNu) return; filmNu.el.remove(); if(filmNu.url) URL.revokeObjectURL(filmNu.url); filmNu = null; }
async function filmBron(f){ const r = await fetch(f.src); if(!r.ok) throw 0; return URL.createObjectURL(await r.blob()); }
async function filmSpeel(f, klaar, inBak){
  filmStop();
  const el = document.createElement('div'), zelfde = f.lijkt(), nu = filmNu = {el}; el.id = 'film'; el.className = inBak ? 'inbak' : 'los';
  el.innerHTML = `<div class="filmkader"><video muted playsinline preload="auto" style="object-position:${f.plek}"></video><b class="filmtekst">${zelfde ? f.tekst(esc(S.naam)) : `Zo doet een volwassen ${D.naam} dat. ${esc(S.naam)} kan dit ook!`}</b></div><button class="btn ghost filmdicht">Sluiten</button>`;
  const v = el.querySelector('video'), eind = () => { if(filmNu!==nu) return; el.classList.remove('aan'); setTimeout(() => { if(filmNu===nu){ filmStop(); klaar && klaar(true); } }, 450); };
  v.muted = true; v.onended = eind; el.querySelector('.filmdicht').onclick = eind;
  let direct = false; v.onerror = () => { if(direct || filmNu!==nu) return filmNu===nu && filmStop(); direct = true; v.src = f.src; v.play().catch(()=>{}); };
  v.onplaying = () => el.classList.add('aan');
  (inBak ? $('#scenebox') : document.body).append(el);
  try{ const u = await filmBron(f); if(filmNu!==nu) return URL.revokeObjectURL(u); nu.url = u; v.src = u; }catch(e){ direct = true; v.src = f.src; }
  v.play().catch(() => { if(filmNu===nu) v.controls = true, el.classList.add('aan'); });
}
// Na het inzoomen: even stil kijken, en dan gebeurt er iets. De eerste keer altijd, daarna soms.
function filmKans(){
  clearTimeout(filmT);
  if(!zoomAan || !S.naam || !wakker() || plek().verstopt || S.t.film || Object.keys(S.ziek).length) return;
  S.films = S.films || {}; const l = filmsVan(), nieuw = l.filter(f => !S.films[f.id]), f = nieuw[0] || l[Math.floor(Math.random()*l.length)];
  if(!f || (!nieuw.length && !kans(.5))) return;
  filmT = setTimeout(() => {
    if(!zoomAan || !S || D.id!==f.soort || !$('#dlg').hidden || doeNu) return;
    $('#toast').hidden = true; S.t.film = true; S.t.kijk = true;
    filmSpeel(f, () => { const eerst = !S.films[f.id]; S.films[f.id] = S.films[f.id] || S.dag; zoomAan = false;
      if(eerst){ S.sterren = (S.sterren||0)+1; klank('ster'); }
      naDoen(f.titel+' 👀', expert(f.kort,'good') + leer(f.weetje), eerst ? 'Goed gekeken! Je krijgt een ⭐ en het filmpje staat in je fotoboek.' : f.kort); }, true);
  }, $('#toast').hidden ? 2600 : 5200);
}
// in het fotoboek: tik op het filmpje om het nog eens te zien
function filmKaartjes(){
  const F = S.films || {};
  return filmsVan().map(f => F[f.id] ? `<figure class="filmpje" data-film="${f.id}"><div><video muted playsinline preload="metadata" src="${f.src}#t=1.6" style="object-position:${f.plek}"></video><i>▶</i></div><figcaption><b>${f.titel}</b>tik om te kijken</figcaption></figure>` : `<figure class="leeg"><div>▶</div><figcaption>${f.raadsel}</figcaption></figure>`).join('');
}
document.addEventListener('click', e => { const k = e.target.closest && e.target.closest('[data-film]'); if(k) filmSpeel(FILMS.find(f => f.id===k.dataset.film)); });
