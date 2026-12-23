// ===== SEIZOENEN =====
// Het spel kijkt naar de echte datum. Hooguit een vraag per echte dag, over iets wat dan ook thuis met een echt dier speelt.
// Testen: ?test&dag=12-25 doet alsof het die dag is.
const vandaag = (d = new Date()) => { const m = /[?&]dag=(\d+)-(\d+)/.exec(location.search); return m ? new Date(d.getFullYear(), m[1]-1, +m[2], d.getHours(), d.getMinutes()) : d; };
const TUSSEN = (d, a, b) => { const n = (d.getMonth() + 1)*100 + d.getDate(); return a <= b ? n >= a && n <= b : n >= a || n <= b; };
const SEIZOEN = { kerst:(d = vandaag()) => TUSSEN(d, 1206, 106), vuurwerk:(d = vandaag()) => TUSSEN(d, 1227, 101) };

function seizoenVragen(d){
  const n = esc(S.naam), so = D.id, L = [], tak = so === 'tak', warm = so === 'baard' || so === 'luipaard', add = (van, tot, id, titel, tekst, ops) => { if(TUSSEN(d, van, tot)) L.push({id, titel, tekst, ops}); };
  add(1227, 1230, 'plan', 'Bijna oud en nieuw', `Straks knalt het buiten. ${n} heeft geen oren zoals wij, maar voelt trillingen heel goed. Wat is jouw plan?`, [
    ['Gordijnen dicht, genoeg schuilplekken en de lampen op de gewone tijd','goed','Goed plan. Zo ziet een dier de flitsen niet en blijft de dag gewoon. Een vaste dag geeft rust.'],
    [`Harde muziek aan, dan hoort ${n} de knallen niet`,'kan','Zachte muziek kan. Van harde muziek trilt het terrarium juist nog meer.'],
    [`${n} eruit halen en vasthouden`,'fout','Vastgehouden worden is spannend, zeker als het knalt. Laat je dier lekker zelf een schuilplek kiezen.'] ]);
  add(1231, 101, 'knal', 'Pang!', `Het knalt buiten. ${tak ? `${n} hangt doodstil.` : `${n} zit diep weggekropen.`} Wat doe je?`, [
    ['Met rust laten en morgen kijken of alles gewoon is','goed',`Precies. ${tak ? 'Een wandelende tak houdt zich bij gevaar altijd stokstijf.' : 'Een dag niet eten na zo\'n nacht is niet meteen erg. Duurt het langer, bel dan iemand die er veel van weet.'}`],
    ['Met een zaklamp kijken of het goed gaat','fout','Een felle lamp maakt het nog spannender. Kijk morgen, als het weer stil is.'],
    ['Iets lekkers naar binnen leggen','kan',tak ? 'Verse blaadjes mogen altijd, maar doe het deurtje nu liever niet open.' : 'Lief bedacht, maar een dier dat schrikt heeft geen trek. Doe het terrarium nu liever niet open.'] ]);
  add(1206, 1224, 'cadeau', 'Een dier onder de kerstboom?', `Je neefje vindt ${n} prachtig. Hij vraagt er zelf een voor kerst, als verrassing in een doos. Wat zeg je?`, [
    ['Eerst alles uitzoeken, het terrarium klaarzetten en samen beslissen','goed','Precies. Een dier is geen verrassing. Het hele gezin moet er jaren voor willen zorgen. En het terrarium moet al warm zijn als het dier komt.'],
    ['Leuk! Dan weet hij meteen of hij het kan','fout','Dat is niet eerlijk voor het dier. Eerst leren, dan pas beginnen. Net zoals jij hier doet.'],
    ['Alleen als het een kleintje is','fout',`Kleintjes worden groot. Een ${D.naam} kan ${D.jaren} oud worden.`] ]);
  add(1208, 106, 'kaars', 'Kaarsjes en geurtjes', `Er staan geurkaarsen aan, vlak naast het terrarium van ${n}. Gezellig! Of niet?`, [
    ['De kaarsen naar een andere kamer brengen','goed','Goed gezien. Rook en sterke geurtjes zijn slecht voor kleine dieren. Haarlak en luchtverfrisser ook.'],
    ['Het terrarium dichtplakken','fout','Dan kan er geen frisse lucht meer in. Haal liever de rook en de geur weg.'],
    ['Laten staan, het is zo weer op','kan','Een keertje is niet meteen een ramp, maar waarom zou je? Een andere plek is zo gevonden.'] ]);
  if(tak) add(1201, 228, 'winterblad', 'Waar haal je nu blad?', `Het is winter. De meeste bomen zijn kaal. Wat krijgt ${n}?`, [
    ['Braamblad uit het bos, dat blijft vaak groen','goed','Slim. Zoek een plek zonder gif, uitlaatgassen of hondenplas. Spoel het blad goed af en geef het droog.'],
    ['Een bosje bloemen of een plant uit de winkel','fout','Niet doen. Daar zit vaak gif tegen insecten op. En je tak is een insect.'],
    ['Een takje van de kerstboom','fout','Nee. Dat lust ze niet, en een kerstboom is vaak bespoten.'] ]);
  add(1115, 315, 'stroom', 'De stroom valt uit', `Het vriest buiten en de stroom is weg. ${tak ? 'De kamer koelt af' : 'De warmte van het terrarium is uit'}. Wat doe je voor ${n}?`, [
    ['Een deken om het terrarium, met een kiertje voor lucht, en bellen wanneer de stroom terugkomt','goed','Heel goed. Zo blijft de warmte binnen. Duurt het lang, dan helpt een warme kruik in een handdoek naast de bak.'],
    ['Een föhn erop zodra de stroom terug is','fout','Veel te snel en te heet. Laat het rustig weer warm worden.'],
    ['Niks, dieren kunnen tegen kou','fout','Reptielen en insecten maken zelf geen warmte. Worden ze te koud, dan werkt hun lijf niet goed meer.'] ]);
  if(so === 'wimper' || tak) add(1101, 331, 'droog', 'De verwarming staat aan', `Binnen is de lucht nu heel droog. De meter van ${n} zakt steeds. Wat doe je?`, [
    ['Wat vaker sproeien en elke dag op de meter kijken','goed','Precies. In de winter droogt alles sneller. Laat het tussendoor wel even opdrogen, anders komt er schimmel.'],
    ['Een nat washandje over het gaas leggen, dag en nacht','kan','Even mag, maar dan komt er minder frisse lucht bij. Vaker sproeien is beter.'],
    ['De meter negeren, hij is vast stuk','fout','Meten is weten. Twijfel je? Leg er een tweede meter naast.'] ]);
  if(!tak && so !== 'wimper') add(1101, 228, 'winter', 'Weinig trek', `Het is winter. ${n} eet opeens minder en slaapt veel. Wat doe je?`, [
    ['Elke week wegen, opschrijven en een kenner of dierenarts vragen','goed','Goed zo. Veel reptielen doen het in de winter rustiger aan. Met wegen zie je of het gewoon is of niet.'],
    ['Extra veel voer in de bak leggen','fout','Dat blijft liggen en bederft. Losse insecten kunnen zelfs aan je dier knagen.'],
    ['De lampen uitdoen, dan kan hij een winterslaap houden','fout','Nooit zomaar doen! Dat mag alleen bij een gezond, volwassen dier, met hulp van iemand die het goed kent.'] ]);
  add(401, 930, 'buiten', tak ? 'Een struik langs de weg' : 'Een sprinkhaan in de tuin', tak ? `Langs een drukke weg staat een grote braamstruik. Neem je blad mee voor ${n}?` : `Je vangt buiten een dikke ${so === 'slang' ? 'muis' : 'sprinkhaan'}. Geef je die aan ${n}?`, tak ? [
    ['Nee, ik zoek een plek zonder auto\'s en gif, en ik spoel het blad af','goed','Precies. Op blad langs de weg zit vuil van auto\'s, en soms gif.'],
    ['Ja, even schudden is genoeg','fout','Gif en roet schud je er niet af. Zoek een schone plek.'],
    ['Ja, maar alleen de jonge blaadjes','kan','Jong blad is zacht, maar van een vieze plek blijft het vies. En van heel jong braamblad kunnen ze ziek worden.'] ] : [
    [`Nee, ik geef alleen ${so === 'slang' ? 'ontdooide muizen' : 'insecten'} uit de dierenwinkel`,'goed','Heel verstandig. Dieren van buiten kunnen gif of beestjes bij zich dragen.'],
    ['Ja, in het wild eet hij die ook','fout',so === 'slang' ? 'Zo\'n muis kan gif gegeten hebben. En een levende muis kan je slang flink bijten.' : 'In het wild wel. Maar bij ons kan er gif op zitten van de tuin of de boer.'],
    ['Alleen als ik hem eerst afspoel','fout','Gif zit ook van binnen. Afspoelen helpt niet.'] ]);
  add(601, 831, 'hitte', 'Wat een hitte', `Het is al dagen heet. Op de kamer van ${n} is het 32 graden. Wat doe je?`, [
    [warm ? 'De warmtelamp korter aan, gordijnen dicht en kijken of er een koele kant is' : 'Naar de koelste kamer, gordijnen dicht en vers water','goed',warm ? 'Goed. Een warme plek is fijn, maar er moet altijd een koele kant zijn om af te koelen.' : `Goed. ${so === 'wimper' ? 'Voor een wimpergekko is het boven de 28 graden al gevaarlijk.' : 'Boven de 30 graden wordt het gevaarlijk.'}`],
    ['Het terrarium voor het open raam, in de zon','fout','Heel gevaarlijk! In een glazen bak in de zon wordt het binnen een paar minuten bloedheet.'],
    ['Een ventilator op het terrarium zetten','kan','Een ventilator koelt een dier dat niet zweet bijna niet, en hij droogt de bak uit. De kamer koel houden helpt meer.'] ]);
  add(620, 831, 'vakantie', 'Een week weg', `Jullie gaan een week op vakantie. Wie zorgt er voor ${n}?`, [
    ['Iemand die elke dag komt, met een briefje: wat, hoeveel en wie je belt','goed','Zo hoort het. Laat het voor je vertrek een keer samen zien. Dit moet je geregeld hebben voor je een echt dier neemt.'],
    ['Voer en water voor zeven dagen klaarzetten','fout','Voer bederft, water wordt vies en niemand ziet het als er iets misgaat.'],
    ['Meenemen in de auto','kan','Alleen als het echt niet anders kan. Reizen is spannend en in een warme auto wordt het snel gevaarlijk.'] ]);
  add(1004, 1004, 'dierendag', 'Het is dierendag!', `Hoe verwen je ${n}?`, [
    ['Iets nieuws om te ontdekken: een schone tak of een extra schuilplek','goed','Een mooi cadeau. Een beetje verandering houdt een dier nieuwsgierig.'],
    ['De hele dag op je hand','fout',tak ? 'Dat is niks voor haar. Haar pootjes breken snel.' : 'Vijf of tien minuutjes is genoeg. Daarna wil je dier weer rust en warmte.'],
    ['Dubbel zoveel eten','kan','Eén keer kan geen kwaad, maar van te veel eten worden dieren in een terrarium snel te dik.'] ]);
  return L;
}
function seizoenVraag(){
  if(/[?&]test/.test(location.search) && !/[?&]dag=/.test(location.search)) return;
  if(!S || !S.naam || !$('#dlg').hidden || !$('#sSpel').classList.contains('on') || doeNu || window.jachtNu || document.querySelector('#zelf,#was,#film.los')) return;
  const d = vandaag(), jaar = d.getMonth() ? d.getFullYear() : d.getFullYear() - 1, dag = `${d.getMonth()+1}-${d.getDate()}`; S.sz = S.sz && S.sz.jaar === jaar ? S.sz : {jaar, had:[]}; if(S.sz.dag === dag) return;
  const v = seizoenVragen(d).find(x => !S.sz.had.includes(x.id)); if(!v) return; let klaar = false; const volg = v.ops.map((o, i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  dlg(`<h2>${v.titel}</h2><p>${v.tekst}</p><div class="choices">${volg.map(i => `<button class="choice" data-o="${i}"><div><b>${v.ops[i][0]}</b></div></button>`).join('')}</div><div id="szUit"></div><div class="row" id="szLater"><button class="btn ghost" onclick="sluit()">Later</button></div>`, {onclick: e => {
    const b = e.target.closest('.choice'); if(!b || klaar) return; klaar = true; const o = v.ops[+b.dataset.o], goed = o[1] === 'goed'; b.classList.add('sel'); $('#szLater').hidden = true; S.sz.dag = dag; S.sz.had.push(v.id); if(goed){ S.sterren = (S.sterren || 0) + 1; klank('ster'); } save();
    $('#szUit').innerHTML = expert(`<b>${goed ? 'Goed zo!' : o[1] === 'kan' ? 'Dat kan, maar…' : 'Liever niet.'}</b> ${o[2]}${goed ? ' Je krijgt een ⭐.' : ` Het beste is: ${v.ops.find(x => x[1] === 'goed')[0][0].toLowerCase() + v.ops.find(x => x[1] === 'goed')[0].slice(1)}.`}`, goed ? 'good' : o[1] === 'kan' ? '' : 'bad') + ok(); $('#szUit').scrollIntoView({behavior:'smooth', block:'nearest'});
  }});
}
// na het openen eerst even rustig kijken, dan pas de vraag; staat er al iets open, dan straks nog eens
setInterval(() => { if(!document.hidden && $('#sSpel').classList.contains('on') && S && S.naam){ seizoenVraag.t = (seizoenVraag.t || 0) + 1; if(seizoenVraag.t >= 9){ seizoenVraag.t = 0; seizoenVraag(); } } else seizoenVraag.t = 0; }, 1000);

// ---------- lichtjes in de kamer rond kerst ----------
if(SEIZOEN.kerst()){
  const n = 13, W = 400, y = i => { const t = (i % 4.34)/4.34; return 10 + Math.sin(t*Math.PI)*24; }, K = ['#ffcf5a', '#ff7a5c', '#8fd46a', '#6cc4f0'], el = document.createElement('div'); el.className = 'slinger'; let p = 'M0 10'; for(let i=0;i<=n;i+=.25) p += `L${(i/n*W).toFixed(1)} ${y(i).toFixed(1)}`;
  el.innerHTML = `<svg viewBox="0 0 400 58" preserveAspectRatio="xMidYMin slice"><path d="${p}" fill="none" stroke="#2c3a22" stroke-width="2.4"/>${Array.from({length:n}, (_, i) => { const x = (i + .5)/n*W, h = y(i + .5), k = K[i % 4]; return `<g style="animation-delay:${-i*.37}s"><circle cx="${x}" cy="${h + 11}" r="15" fill="${k}" opacity=".28"/><rect x="${x - 2.6}" y="${h}" width="5.200" height="5" rx="1.500" fill="#2c3a22"/><path d="M${x} ${h + 19}c-6-5-6.500-9-3.500-14h7c3 5 2.500 9-3.500 14z" fill="${k}"/><circle cx="${x - 1.4}" cy="${h + 9}" r="1.500" fill="#fff" opacity=".9"/></g>`; }).join('')}</svg>`;
  $('#sStart .held').append(el);
}
