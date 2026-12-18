// Gegevens voor de luipaardgekko. Feiten: LICG-verzorgingsblad luipaardgekko.
const MORPHS_LP = {
  normaal:   {naam:'Normaal',    tekst:'geel met zwarte stippen'},
  tangerine: {naam:'Tangerine',  tekst:'fel oranje, weinig stippen'},
  macksnow:  {naam:'Mack snow',  tekst:'wit en lila met zwarte stippen'}
};

// x,y,w in pixels van de kamerfoto bg_lp_kamer (864x1152).
const ITEMS_LP = {
  spot:     {naam:'Warmtelamp',            img:'art/lp_i_spot.webp', a:0.957,    x:522,y:498,w:105, laag:'voor',   soort:'warmte', uitleg:'Goed! Een warmtelamp op het gaas maakt een warme plek tot 35 °C. De andere kant blijft koel. Zo kiest de gekko zelf.'},
  uvb:      {naam:'UVB-lamp',              img:'art/s_uvb.webp', a:0.58,        x:170,y:467,w:230, laag:'voor',   soort:'licht',  uitleg:'Goed! Een UVB-lamp, 12 uur per dag. Daarmee kan de gekko kalk opnemen.'},
  meter:    {naam:'Thermometer',           img:'art/s_meter.webp', a:0.741,      x:660,y:661,w:52,  laag:'achter', soort:'meter',  uitleg:'Meet de warmte en de luchtvochtigheid. Zonder meter weet je niet of het goed is.'},
  lei:      {naam:'Platte leisteen',       img:'art/lp_i_lei.webp', a:0.619,     x:452,y:784,w:120, laag:'achter', soort:'warmte', uitleg:'Goed! Onder de lamp wordt de steen lekker warm. Daar ligt de gekko graag op na het eten.'},
  vochtig:  {naam:'Vochtige schuilplaats', img:'art/lp_i_vochtig.webp', a:0.711, x:300,y:805,w:105, laag:'achter', soort:'vocht',  uitleg:'Heel belangrijk! Een donker bakje met nat mos. Hier vervelt de gekko, en een vrouwtje legt er eitjes in.'},
  vetplant: {naam:'Nep-vetplant',          img:'art/lp_i_vetplant.webp', a:1.005,x:690,y:809,w:66,  laag:'achter', soort:'groen',  uitleg:'Prima. Staat mooi en geeft een beetje schaduw. Een nepplant kan niet rotten.'},
  cactus:   {naam:'Cactus',                img:'art/x_cactus.webp', a:1.5,     x:722,y:816,w:46,  laag:'achter', soort:'groen',  oordeel:'fout', uitleg:'Au! Het past wel bij de woestijn, maar met die stekels kan de gekko zich prikken.'},
  lamp:     {naam:'Gekleurd nachtlampje',  img:'art/x_lamp.webp', a:1.252,       x:132,y:645,w:44,  laag:'achter', soort:'licht',  oordeel:'fout', uitleg:'Liever niet. \'s Nachts wil een gekko het donker. Licht in de nacht verstoort zijn ritme.'},
  kurk:     {naam:'Koele schuilplaats (kurk)', img:'art/lp_i_kurk.webp', a:0.73, x:140,y:798,w:140, laag:'voor',  soort:'schuil', uitleg:'Goed! Een schuilplek aan de koele kant. Is het hem te warm, dan kruipt hij hierin.'},
  kokos:    {naam:'Kokosnoothuisje',       img:'art/x_kokos.webp', a:0.778,      x:150,y:816,w:110, laag:'voor',   soort:'schuil', oordeel:'goed', uitleg:'Prima! Ook een fijne schuilplek.'},
  grot:     {naam:'Warme schuilplaats (grot)', img:'art/lp_i_grot.webp', a:0.693, x:572,y:801,w:150, laag:'voor',  soort:'schuil', uitleg:'Goed! Een stenen grot onder de lamp. Hier slaapt hij overdag lekker warm.'},
  lego:     {naam:'Lego-huisje (idee van Abel!)', img:'art/x_lego.webp', a:1.045, x:596,y:806,w:92, laag:'voor',   soort:'schuil', oordeel:'kan', uitleg:'Leuk idee! Als schuilplek werkt het. Maar vuil en poep blijven in de randjes zitten. Je moet het extra vaak schoonmaken.'},
  warmtesteen:{naam:'Warmtesteen',         img:'art/x_warmtesteen.webp', a:0.557,x:330,y:846,w:105, laag:'voor',   soort:'warmte', oordeel:'fout', uitleg:'Gevaarlijk! Een warmtesteen wordt ongelijk heet. De gekko voelt dat niet goed en kan zijn buik branden. Een lamp van boven is veilig.'},
  water:    {naam:'Waterbak',              img:'art/lp_i_water.webp', a:0.693,   x:380,y:858,w:78,  laag:'voor',   soort:'water',  uitleg:'Ondiepe waterbak. Elke dag vers water.'},
  waterdiep:{naam:'Diepe waterbak',        img:'art/x_waterdiep.webp', a:0.852,  x:378,y:840,w:84,  laag:'voor',   soort:'water',  oordeel:'kan', uitleg:'Een volwassen gekko kan het. Een baby kan er moeilijk uit klimmen, want luipaardgekko\'s zijn geen zwemmers.'},
  voerbak:  {naam:'Gladde voerbak',        img:'art/lp_i_voerbak.webp', a:0.88, x:470,y:864,w:58,  laag:'voor',   soort:'voer',   uitleg:'Handig! Meelwormen kunnen hier niet uit kruipen. Zonder bak kruipen ze de bodem in.'},
  kalkbak:  {naam:'Kalkschaaltje',         img:'art/lp_i_kalkbak.webp', a:0.858, x:535,y:878,w:40,  laag:'voor',   soort:'voer',   uitleg:'Goed! Een schaaltje met kalk. De gekko likt er zelf van als hij kalk nodig heeft.'},
  grind:    {naam:'Gekleurd grind',        img:'art/x_grind.webp', a:0.535,      x:225,y:859,w:100, laag:'voor',   soort:'bodem',  oordeel:'fout', uitleg:'Niet doen! Steentjes kan de gekko inslikken als hij een insect vangt. Dan raakt zijn buik verstopt.'},
  dennenschors:{naam:'Dennenschors',       img:'art/x_dennenschors.webp', a:0.66,x:620,y:849,w:96, laag:'voor',   soort:'bodem',  oordeel:'fout', uitleg:'Liever niet. Dennenhout geeft geurige oliën af. Die zijn slecht voor de longen van reptielen.'}
};
const ITEM_VOLGORDE_LP = ['spot','uvb','meter','lamp','lei','vochtig','vetplant','cactus','kurk','kokos','grot','lego','warmtesteen','water','waterdiep','voerbak','kalkbak','grind','dennenschors'];

const TERRARIA_LP = {
  groot:  {naam:'Liggend, 100 x 50 x 40 cm', em:'▭', goed:true,  uitleg:'Goed! Luipaardgekko\'s lopen op de grond. Ze hebben ruimte nodig, geen hoogte. Minstens een halve vierkante meter vloer.'},
  klein:  {naam:'Liggend, 60 x 40 x 30 cm',  em:'▬', goed:true,  uitleg:'Prima voor een baby. Een volwassen gekko heeft een groter terrarium nodig.'},
  staand: {naam:'Staand, 45 x 45 x 60 cm',   em:'🟩', goed:false, uitleg:'Niet zo handig. Een luipaardgekko klimt bijna niet. Hij heeft vloer nodig, geen hoogte.'}
};
const BODEMS_LP = {
  lei:     {naam:'Leisteen-tegels',      em:'⬛', tex:'art/lp_t_lei.webp',     goed:true,  uitleg:'Goed! Makkelijk schoon te maken, en de gekko kan niets inslikken. De tegels moeten wel goed vast liggen.'},
  aarde:   {naam:'Zand met aarde',       em:'🟫', tex:'art/lp_t_aarde.webp',   goed:true,  uitleg:'Goed! Stevige grond waar hij een beetje in kan graven, net als in de natuur.'},
  zand:    {naam:'Woestijnzand (fijn speelzand)', em:'🟨', tex:'art/lp_t_zand.webp', goed:true, oordeel:'kan', uitleg:'Kan, voor een grotere gekko. Het LICG noemt fijn zand als bodem. Maar sommige dierenartsen raden los zand af: als de gekko zand binnenkrijgt bij het jagen, kan zijn buik verstopt raken. Voor een baby liever niet. Tip: geef meelwormen in een voerbak.'},
  papier:  {naam:'Keukenpapier',         em:'⬜', tex:'art/lp_t_papier.webp',  goed:true,  uitleg:'Kan, vooral even, bijvoorbeeld voor een baby of een zieke gekko. Makkelijk, maar niet zo natuurlijk.'},
  kalkzand:{naam:'Gekleurd kalkzand',    em:'🟧', tex:'art/lp_t_kalkzand.webp',goed:false, uitleg:'Niet doen! Het wordt verkocht voor reptielen, maar de gekko likt het op. Dan raakt zijn buik verstopt.'}
};

const WEETJES_LP = {
  lp_kamer:['Waar staat het terrarium?','Reptielen maken zelf geen warmte. Ze zijn zo warm als hun omgeving. Een slaapkamer die niet gestookt wordt, kan in de winter 12 tot 15 °C worden. Dat is te koud voor de meeste reptielen. Kies een kamer die warm genoeg blijft, of zorg voor extra warmte met een thermostaat. En nooit in de zon voor het raam!'],
  lp_solitair:  ['Liever alleen','Luipaardgekko\'s leven alleen. Twee mannetjes samen gaan vechten.'],
  lp_nacht:     ['Schemerdier','Overdag slapen ze in een schuilplek. In de schemering en \'s nachts gaan ze op jacht.'],
  lp_oogleden:  ['Wel oogleden!','Anders dan de wimpergekko kan een luipaardgekko zijn ogen dichtdoen. Hij slaapt met zijn ogen dicht.'],
  lp_plakpoot:  ['Geen plakpootjes','Een luipaardgekko kan niet tegen glas op lopen. Hij heeft nageltjes in plaats van plakpootjes.'],
  lp_terrarium: ['Liggend terrarium','Ze lopen op de grond. Een volwassen gekko heeft minstens een halve vierkante meter vloer nodig, en 40 cm hoogte.'],
  lp_bodem:     ['Zand of niet?','Gekleurd kalkzand is fout: de gekko likt het op. Over gewoon fijn zand zijn de bronnen het oneens. Het LICG vindt het goed, sommige dierenartsen raden het af. Voor een baby kun je beter tegels of papier nemen.'],
  lp_warmtelamp:['Warm en koel','Onder de lamp is het overdag 30 tot 35 °C, aan de andere kant 25 °C. Zo kiest de gekko zelf waar hij ligt. Een gekko heeft warmte nodig om te verteren.'],
  lp_temp:      ['\'s Nachts koeler','\'s Nachts gaat de lamp uit. 20 tot 25 °C is dan goed.'],
  lp_vocht:     ['Droog terrarium','Een luipaardgekko komt uit een droog gebied. Het terrarium mag niet nat zijn. Alleen in de vochtige schuilplaats is het nat.'],
  lp_mos:       ['Vochtige schuilplaats','Een donker bakje met nat mos. Hier vervelt de gekko makkelijker. Maak het mos om de paar dagen nat.'],
  lp_insecten:  ['Alleen levende insecten','Een luipaardgekko eet alleen levende insecten, zoals krekels, kakkerlakken en meelwormen. Hij eet geen fruit of papje.'],
  lp_jagen:     ['Op jacht','Een luipaardgekko ziet een insect bewegen, sluipt erheen en hapt. Soms trilt zijn staart vlak voor hij toeslaat.'],
  lp_kalk:      ['Insecten bestuiven','Voor het voeren bestuif je de insecten met kalkpoeder. Anders worden de botten zacht.'],
  lp_kalkbak:   ['Kalkschaaltje','Een schaaltje met kalk in het terrarium. De gekko likt er zelf van.'],
  lp_meelworm:  ['Meelwormen in een bak','Meelwormen zet je in een gladde bak, anders kruipen ze de bodem in. Ze zijn wat vet: wissel ze af met krekels of kakkerlakken.'],
  lp_wasmot:    ['Een snoepje','Wasmotlarven zijn heel vet. Lekker, maar alleen af en toe, zoals een snoepje voor jou.'],
  lp_krekels:   ['Krekels opruimen','Krekels die over blijven, kunnen \'s nachts aan een slapende gekko knabbelen. Haal ze weg als hij klaar is met eten.'],
  lp_voeren:    ['Hoe vaak eten?','Een baby eet elke dag. Een grotere gekko om de dag, en een volwassen gekko 2 tot 3 keer per week.'],
  lp_vetstaart: ['Voorraadkast in de staart','In zijn staart slaat een luipaardgekko vet op. Een dikke staart betekent: goed gevoerd. Een dunne staart: hij heeft te weinig gegeten.'],
  lp_staart:    ['Staart groeit terug','Bij gevaar laat hij zijn staart los. Die groeit terug, maar korter, dikker en zonder het mooie patroon. En hij verliest zijn voorraad vet.'],
  lp_poephoek:  ['Een poephoek','Een luipaardgekko poept bijna altijd in dezelfde hoek. Handig met schoonmaken!'],
  lp_vervellen: ['Vervellen','Een gekko vervelt regelmatig en eet zijn oude vel op. Blijft er vel aan zijn tenen zitten, dan was het te droog in de vochtige schuilplaats.'],
  lp_strepen:   ['Van strepen naar stippen','Een baby heeft brede strepen. Als hij groeit, veranderen de strepen in stippen.'],
  lp_geslacht:  ['Jongen of meisje?','Een mannetje krijgt twee bultjes onder de staart en een V van stipjes. Bij een baby zie je dat nog niet.'],
  lp_eitemp:    ['Warmte bepaalt jongen of meisje','Bij luipaardgekko\'s bepaalt de warmte van het ei of er een jongen of een meisje uit komt. Warmer geeft meer jongens.'],
  lp_eieren:    ['Eitjes zonder vader','Een vrouwtje kan ook zonder mannetje eitjes leggen. Daar komen geen baby\'s uit. Ze legt ze in de vochtige schuilplaats.'],
  lp_leeftijd:  ['Heel oud','Een luipaardgekko kan wel 20 jaar oud worden. Dat is langer dan jij nu oud bent!'],
  lp_groei:     ['Groeien gaat langzaam','In dit spel groeit je gekko snel. Een echte luipaardgekko is na ongeveer een jaar volwassen, tot 25 cm lang.'],
  lp_hand:      ['Op je hand','Laat hem rustig op je hand lopen. Pak hem nooit bij zijn staart en nooit van bovenaf.'],
  lp_handen:    ['Handen wassen','Reptielen kunnen bacteriën bij zich hebben (salmonella). Was na het aanraken altijd je handen.'],
  lp_schoon:    ['Schoonmaken','Poep haal je meteen weg. Eens per maand maak je alles helemaal schoon.'],
  lp_dierenarts:['Naar de dierenarts','Eens per jaar een controle bij een dierenarts die verstand heeft van reptielen.'],
  lp_uvb:       ['UVB-lamp','Met een UVB-lamp, 12 uur per dag, kan de gekko kalk beter opnemen.'],
  lp_warmte:    ['Geen warmtesteen','Een warmtesteen wordt ongelijk heet en kan brandwonden geven. Warmte komt van een lamp boven het gaas.'],
  lp_geur:      ['Geen dennenhout','Dennen- en cederhout geven geurige oliën af. Die zijn slecht voor reptielen.'],
  lp_donker:    ['\'s Nachts donker','Een gekko wil \'s nachts het donker. Een lampje verstoort zijn ritme.'],
  lp_lego:      ['Zelf bouwen','Je kunt zelf dingen voor je gekko bouwen. Kies spullen die je goed schoon kunt maken en die geen scherpe randjes hebben.'],
  lp_afwas:     ['Voerbak afwassen','Zat er voer in de voerbak? Was hem dan af met heet water en spoel goed na. Op een vies bakje groeien bacteriën.'],
  lp_waterbak:  ['Waterbak afwassen','Ververs het water elke dag. Eens per week was je de bak af, want er groeit een glibberig laagje bacteriën in.'],
  lp_mosvers:   ['Vers mos','Nat mos gaat na een tijdje schimmelen. Ververs het mos in de vochtige schuilplaats ongeveer eens per maand.'],
  lp_wennen:    ['Langzaam wennen','Een gekko moet aan jou wennen. Leg eerst een paar avonden je hand stil in het terrarium. Hij likt dan aan je vinger om je te ruiken.'],
  lp_bijten:    ['Bijten','Een bange of hongerige gekko kan bijten. Dat doet bijna geen pijn. Wees rustig en was je handen na het voeren.'],
  lp_wegen:     ['Elke week wegen','Zo zie je of hij goed groeit. Valt hij af, of wordt zijn staart dunner, dan is er misschien iets mis.']
};

const ZIEKTES_LP = {
  droog:   {naam:'Uitdroging',          teken:'Rimpelige huid en ingevallen ogen.', oorzaak:'Dagen geen vers water.', help:'Elke dag vers water in de waterbak.', ernst:30},
  mager:   {naam:'Te mager',            teken:'Zijn staart is dun geworden en hij valt af.', oorzaak:'Te weinig gegeten.', help:'Vaker insecten geven: een baby elke dag, een grotere gekko om de dag.', ernst:25},
  vervel:  {naam:'Vervelling blijft zitten', teken:'Stukjes oud vel op zijn tenen en staartpunt.', oorzaak:'Het mos in de vochtige schuilplaats was droog.', help:'Een vochtige schuilplaats met nat mos. Nooit aan het vel trekken.', ernst:15},
  rachitis:{naam:'Botziekte (rachitis)',teken:'Hij trilt en zijn pootjes zijn slap.', oorzaak:'Te weinig kalk.', help:'Insecten bestuiven met kalk, een kalkschaaltje en een UVB-lamp.', ernst:40},
  mondrot: {naam:'Mondrot',             teken:'Witte of gele smurrie bij zijn bek.', oorzaak:'Stress en een vies terrarium.', help:'Schoonmaken, rust, en de dierenarts geeft medicijnen.', ernst:35},
  long:    {naam:'Longontsteking',      teken:'Hij ademt moeilijk en heeft slijm bij zijn neus.', oorzaak:'Te koud, of een nat terrarium.', help:'Een warmtelamp, en het terrarium droog houden. De dierenarts geeft medicijnen.', ernst:40},
  legnood: {naam:'Legnood',             teken:'Dikke buik, maar ze kan haar eitjes niet kwijt.', oorzaak:'Geen vochtige schuilplaats of te weinig kalk.', help:'Een vochtige schuilplaats en genoeg kalk. De dierenarts helpt.', ernst:45},
  verstopt:{naam:'Verstopping',         teken:'Hij poept niet en heeft een dikke buik.', oorzaak:'Hij heeft zand of steentjes ingeslikt.', help:'Geen kalkzand of grind, en voor een baby ook geen los zand. Tegels, papier of zand-aarde zijn veiliger. De dierenarts helpt.', ernst:35},
  brand:   {naam:'Brandwond',           teken:'Een rode, kale plek op zijn buik.', oorzaak:'Hij lag op de warmtesteen.', help:'Warmtesteen eruit, een warmtelamp erboven. De dierenarts verzorgt de wond.', ernst:35},
  geur:    {naam:'Last van geurstoffen',teken:'Hij is sloom en ademt moeilijk.', oorzaak:'Dennenschors geeft geurige oliën af.', help:'Dennenschors eruit.', ernst:30},
  darm:    {naam:'Buikpijn en dunne poep', teken:'Dunne, vieze poep en hij eet minder.', oorzaak:'Bacteriën uit een vieze voerbak.', help:'De voerbak na elke maaltijd afwassen met heet water.', ernst:25},
  krekel:  {naam:'Krekelbeetjes',       teken:'Kleine wondjes op zijn rug en staart.', oorzaak:'Er liepen \'s nachts nog krekels rond.', help:'Krekels die over zijn weghalen. De wondjes genezen vanzelf.', ernst:10},
  dik:     {naam:'Te dik',              teken:'Een heel dikke buik en vetbultjes onder zijn oksels.', oorzaak:'Te vaak gevoerd, of te veel wasmotlarven.', help:'Een volwassen gekko maar 2 tot 3 keer per week voeren. Wasmotlarven alleen als snoepje.', ernst:20}
};

const VRAGEN_LP = [
  {v:'Wat eet een luipaardgekko?', o:['Fruitpapje','Levende insecten','Sla en wortel'], a:1, w:'lp_insecten'},
  {v:'Kan een luipaardgekko zijn ogen dichtdoen?', o:['Ja, hij heeft oogleden','Nee, nooit','Alleen onder water'], a:0, w:'lp_oogleden'},
  {v:'Kan een luipaardgekko tegen glas op lopen?', o:['Ja, met plakpootjes','Nee, hij heeft geen plakpootjes','Alleen als het nat is'], a:1, w:'lp_plakpoot'},
  {v:'Welk terrarium past bij een luipaardgekko?', o:['Een hoog terrarium','Een liggend terrarium met veel vloer','Een aquarium met water'], a:1, w:'lp_terrarium'},
  {v:'Waar komt de warmte vandaan in het terrarium?', o:['Een warmtelamp boven het gaas','Een warmtesteen','De verwarming van je kamer'], a:0, w:'lp_warmtelamp'},
  {v:'Waarom moet één kant van het terrarium koel blijven?', o:['Dan kiest de gekko zelf waar hij ligt','Dat is mooier','Voor de planten'], a:0, w:'lp_warmtelamp'},
  {v:'Waarvoor is de vochtige schuilplaats?', o:['Om te zwemmen','Om makkelijk te vervellen','Om voer te bewaren'], a:1, w:'lp_mos'},
  {v:'Mag het hele terrarium nat gesproeid worden?', o:['Ja, elke dag','Nee, het moet droog blijven','Alleen in de zomer'], a:1, w:'lp_vocht'},
  {v:'Wat zit er in de staart van een luipaardgekko?', o:['Water','Een voorraad vet','Niks'], a:1, w:'lp_vetstaart'},
  {v:'Wat zie je aan een dunne staart?', o:['Hij heeft te weinig gegeten','Hij is moe','Hij gaat vervellen'], a:0, w:'lp_vetstaart'},
  {v:'Groeit de staart terug als hij hem verliest?', o:['Nee, nooit','Ja, maar korter en zonder patroon','Ja, precies hetzelfde'], a:1, w:'lp_staart'},
  {v:'Hoe vaak eet een volwassen luipaardgekko?', o:['5 keer per dag','2 tot 3 keer per week','1 keer per maand'], a:1, w:'lp_voeren'},
  {v:'Wat doe je met krekels die over zijn?', o:['Laten zitten voor morgen','Weghalen','Extra kalk geven'], a:1, w:'lp_krekels'},
  {v:'Waarom zet je meelwormen in een gladde bak?', o:['Anders kruipen ze de bodem in','Dan smaken ze lekkerder','Dat hoeft niet'], a:0, w:'lp_meelworm'},
  {v:'Wat zijn wasmotlarven voor een gekko?', o:['Gezond hoofdvoer','Een vet snoepje','Medicijn'], a:1, w:'lp_wasmot'},
  {v:'Waar poept een luipaardgekko meestal?', o:['Overal','In dezelfde hoek','In de waterbak'], a:1, w:'lp_poephoek'},
  {v:'Hoe ziet een baby-luipaardgekko eruit?', o:['Met brede strepen','Met stippen','Helemaal wit'], a:0, w:'lp_strepen'},
  {v:'Wat bepaalt of er een jongen of meisje uit het ei komt?', o:['De warmte van het ei','De kleur van de moeder','Het eten'], a:0, w:'lp_eitemp'},
  {v:'Is gekleurd kalkzand een goede bodem?', o:['Ja, het is voor reptielen','Nee, hij kan het inslikken','Alleen voor baby\'s'], a:1, w:'lp_bodem'},
  {v:'Hoe oud kan een luipaardgekko worden?', o:['2 jaar','Ongeveer 20 jaar','100 jaar'], a:1, w:'lp_leeftijd'},
  {v:'Waar komt de luipaardgekko vandaan?', o:['Regenwoud in Brazilië','Droge streken in Pakistan en India','De Noordpool'], a:1, r:'luipaard'}
];

// Verschillen tussen de twee soorten: [onderwerp, wimpergekko, luipaardgekko].
const VERSCHILLEN = [
  ['Waar woont hij?', 'In bomen. Hij klimt, dus zijn terrarium is hoog.', 'Op de grond. Zijn terrarium is laag en breed.'],
  ['Pootjes', 'Plakpootjes: hij loopt zo tegen het glas op.', 'Geen plakpootjes, maar nageltjes. Tegen glas op lopen lukt niet.'],
  ['Ogen', 'Geen oogleden. Hij likt zijn ogen schoon met zijn tong.', 'Wel oogleden. Hij slaapt met zijn ogen dicht.'],
  ['Warmte', 'Gewone kamerwarmte, 22 tot 26 °C. Boven de 28 °C wordt het gevaarlijk.', 'Een warmtelamp: aan één kant tot 35 °C, de andere kant koeler.'],
  ['Vocht', 'Elke avond sproeien. Hij drinkt de druppels van de blaadjes.', 'Droog terrarium. Alleen het mos in de vochtige schuilplaats is nat.'],
  ['Eten', 'Vooral een papje van poedervoer. Insecten mogen erbij.', 'Alleen levende insecten, zoals krekels en meelwormen.'],
  ['Staart', 'Valt hij eraf, dan groeit hij nooit meer terug.', 'Groeit terug, maar korter. In zijn staart zit een voorraad vet.'],
  ['Baby\'s', 'Vale kleuren, die later feller worden.', 'Brede strepen, die later stippen worden.'],
  ['Waar komt hij vandaan?', 'Nieuw-Caledonië: een vochtig bos op eilanden bij Australië.', 'Droge streken in Pakistan, Afghanistan en India.'],
  ['Poep', 'Overal in het terrarium.', 'Bijna altijd in dezelfde hoek.']
];

// Alles per soort bij elkaar.
const SOORTEN = {
  wimper: {
    id:'wimper', naam:'wimpergekko', Naam:'Wimpergekko', mv:'wimpergekko\'s',
    MORPHS, ITEMS, ITEM_VOLGORDE, TERRARIA, BODEMS, WEETJES, ZIEKTES,
    VRAGEN: VRAGEN.filter(q => q.r!=='luipaard'),
    start:2.0, baby:8, volw:35, maxG:50, sexG:15, kleinMax:20, morph:'flame', bodem:'kokos'
  },
  luipaard: {
    id:'luipaard', naam:'luipaardgekko', Naam:'Luipaardgekko', mv:'luipaardgekko\'s',
    MORPHS:MORPHS_LP, ITEMS:ITEMS_LP, ITEM_VOLGORDE:ITEM_VOLGORDE_LP, TERRARIA:TERRARIA_LP, BODEMS:BODEMS_LP, WEETJES:WEETJES_LP, ZIEKTES:ZIEKTES_LP,
    VRAGEN: [...VRAGEN_LP, ...VRAGEN.filter(q => q.r && !['wimper'].includes(q.r) && !(q.o||[]).includes('Wimpergekko'))],
    start:3.5, baby:10, volw:45, maxG:70, sexG:20, kleinMax:25, morph:'normaal', bodem:'lei'
  }
};
