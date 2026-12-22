// Beeld: iconen in één stijl en de tekening van een bak.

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
