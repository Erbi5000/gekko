// Gegevens voor Mijn Wimpergekko. Feiten: LICG-bijsluiter wimpergekko en Royal Veterinary College (2024).
const MORPHS = {
  flame:     {naam:'Flame',     tekst:'crème rug, oranjebruine zijkanten'},
  harlekijn: {naam:'Harlekijn', tekst:'rood-oranje met crème vlekken'},
  dalmatier: {naam:'Dalmatiër', tekst:'geel-olijf met zwarte stippen'}
};

// x,y,w in pixels van de kamerfoto (1344x756). Bijsnede: x 300..1044.
const ITEMS = {
  kurktak:    {naam:'Kurktak',        img:'art/i_kurktak.webp', a:0.882,    x:440,y:330,w:300, laag:'achter', soort:'klim',   uitleg:'Klimtak. Wimpergekko\'s leven in bomen en klimmen graag.'},
  bamboe:     {naam:'Bamboestok',     img:'art/i_bamboe.webp', a:0.819,     x:640,y:170,w:260, laag:'achter', soort:'klim',   uitleg:'Nog een klimplek, hoog in het terrarium.'},
  liaan:      {naam:'Hangplant',      img:'art/i_liaan.webp', a:1.45,      x:780,y:88, w:120, laag:'achter', soort:'groen',  uitleg:'Bladeren om tussen te zitten. Na het sproeien drinkt de gekko de druppels.'},
  voerrichel: {naam:'Voerrichel',     img:'art/i_voerrichel.webp', a:0.584, x:470,y:200,w:120, laag:'achter', soort:'voer',   uitleg:'Voerbakje hoog op de wand. Wimpergekko\'s eten graag hoog.'},
  meter:      {naam:'Thermo-hygrometer', img:'art/s_meter.webp', a:0.741,   x:842,y:138,w:66,  laag:'achter', soort:'meter',  uitleg:'Meet temperatuur en luchtvochtigheid. Zonder meter weet je niet of het goed is.'},
  uvb:        {naam:'UVB-lamp',       img:'art/s_uvb.webp', a:0.58,        x:560,y:-6, w:230, laag:'voor',   soort:'licht',  uitleg:'Zwakke UVB-lamp, 12 uur per dag. Helpt bij het maken van vitamine D3.'},
  pothos:     {naam:'Pothos-plant',   img:'art/i_pothos.webp', a:0.975,     x:432,y:520,w:140, laag:'voor',   soort:'groen',  uitleg:'Echte plant. Geeft schaduw, verstopplek en houdt vocht vast.'},
  legbak:     {naam:'Legbak met mos', img:'art/i_legbak.webp', a:0.721,     x:560,y:578,w:108, laag:'voor',   soort:'vocht',  uitleg:'Bakje met vochtig mos. Fijn bij het vervellen, en een vrouwtje legt er eitjes in.'},
  kurkbuis:   {naam:'Kurkbuis',       img:'art/i_kurkbuis.webp', a:0.742,   x:662,y:560,w:142, laag:'voor',   soort:'schuil', uitleg:'Schuilplek. Hier slaapt de gekko overdag.'},
  waterbak:   {naam:'Waterbakje',     img:'art/i_waterbak.webp', a:0.672,   x:800,y:602,w:104, laag:'voor',   soort:'water',  uitleg:'Ondiep bakje met vers water. Elke dag verversen.'},
  bladeren:   {naam:'Droge bladeren', img:'art/i_bladeren.webp', a:0.578,   x:574,y:622,w:118, laag:'voor',   soort:'groen',  uitleg:'Bladeren op de bodem. Verstopplek en het ziet er natuurlijk uit.'},
  kokos:      {naam:'Kokosnoothuisje',img:'art/x_kokos.webp', a:0.778,      x:470,y:578,w:112, laag:'voor', soort:'schuil', oordeel:'goed', uitleg:'Goed! Een natuurlijke schuilplek die ook wat vocht vasthoudt.'},
  nepplant:   {naam:'Plastic plant',  img:'art/x_nepplant.webp', a:1.0,   x:812,y:500,w:100, laag:'voor', soort:'groen',  oordeel:'goed', uitleg:'Prima. Bladeren om tussen te zitten en makkelijk schoon te maken. Een echte plant houdt wel meer vocht vast.'},
  lego:       {naam:'Lego-huisje (idee van Abel!)', img:'art/x_lego.webp', a:1.045, x:700,y:545,w:108, laag:'voor', soort:'schuil', oordeel:'kan', uitleg:'Leuk idee! Als schuilplek werkt het. Maar het houdt geen vocht vast, en vuil en schimmel blijven in de randjes zitten. Dus vaak schoonmaken!'},
  waterdiep:  {naam:'Diepe waterbak', img:'art/x_waterdiep.webp', a:0.852, x:812,y:588,w:96,  laag:'voor', soort:'water',  oordeel:'kan', uitleg:'Voor een volwassen gekko kan het. Een kleine baby kan er moeilijk uitklimmen. Voor een baby is een ondiep bakje beter.'},
  lamp:       {naam:'Gekleurd nachtlampje', img:'art/x_lamp.webp', a:1.252,  x:448,y:96, w:56,  laag:'achter', soort:'licht', oordeel:'fout', uitleg:'Liever niet. Een wimpergekko wil \'s nachts donker. Licht in de nacht verstoort zijn ritme.'},
  warmtesteen:{naam:'Warmtesteen',    img:'art/x_warmtesteen.webp', a:0.557,x:590,y:612,w:118, laag:'voor', soort:'warmte', oordeel:'fout', uitleg:'Gevaarlijk! Een warmtesteen wordt ongelijk heet en kan brandwonden geven. En een wimpergekko heeft geen extra warmte nodig.'},
  grind:      {naam:'Gekleurd grind', img:'art/x_grind.webp', a:0.535,      x:740,y:626,w:100, laag:'voor', soort:'bodem',  oordeel:'fout', uitleg:'Niet doen! Kleine steentjes kan de gekko inslikken. Dan raakt zijn buik verstopt.'},
  cactus:     {naam:'Cactus',         img:'art/x_cactus.webp', a:1.5,     x:438,y:560,w:62,  laag:'voor', soort:'groen',  oordeel:'fout', uitleg:'Au! Met die stekels kan de gekko zich prikken. En een cactus hoort in de woestijn, niet in een vochtig bos.'},
  dennenschors:{naam:'Dennenschors',  img:'art/x_dennenschors.webp', a:0.66,x:516,y:624,w:104,laag:'voor', soort:'bodem',  oordeel:'fout', uitleg:'Liever niet. Dennen- en cederhout geven geurige oliën af. Die zijn slecht voor de longen van reptielen.'}
};
const ITEM_VOLGORDE = ['kurktak','bamboe','liaan','voerrichel','meter','uvb','lamp','pothos','nepplant','cactus','legbak','kokos','kurkbuis','lego','dennenschors','warmtesteen','grind','waterbak','waterdiep','bladeren'];

const TERRARIA = {
  groot:   {naam:'Staand, 45 x 45 x 60 cm', em:'🟩', goed:true,  uitleg:'Goed! Hoog genoeg om te klimmen, ook als hij volwassen is.'},
  klein:   {naam:'Staand, 30 x 30 x 45 cm', em:'🟢', goed:true,  uitleg:'Prima voor een baby. Als hij groter wordt, heeft hij een groter terrarium nodig.'},
  liggend: {naam:'Liggend, 60 x 30 x 30 cm', em:'▭', goed:false, uitleg:'Niet zo handig. Wimpergekko\'s klimmen. Ze hebben hoogte nodig, geen breedte.'}
};
const BODEMS = {
  kokos: {naam:'Kokosgrond', kleur:null,      goed:true,  uitleg:'Goed! Houdt vocht vast en kan geen kwaad.'},
  papier:{naam:'Keukenpapier', kleur:'#f1eee6', goed:true, uitleg:'Kan, vooral even. Makkelijk schoon te houden, maar het houdt weinig vocht vast.'},
  zand:  {naam:'Zand',       kleur:'#d9c08a', goed:false, uitleg:'Liever niet. Als de gekko zand inslikt, kan hij verstopt raken.'}
};

const WEETJES = {
  kamer:['Waar staat het terrarium?','Reptielen maken zelf geen warmte. Ze zijn zo warm als hun omgeving. Een slaapkamer die niet gestookt wordt, kan in de winter 12 tot 15 °C worden. Dat is te koud voor de meeste reptielen. Kies een kamer die warm genoeg blijft, of zorg voor extra warmte met een thermostaat. En nooit in de zon voor het raam!'],
  solitair:  ['Liever alleen','Wimpergekko\'s leven alleen. Twee mannetjes samen gaan vechten.'],
  nacht:     ['Nachtdier','Overdag slapen ze verstopt. \'s Avonds en \'s nachts worden ze actief.'],
  oogleden:  ['Geen oogleden','Ze kunnen hun ogen niet dichtdoen. Ze likken hun ogen schoon met hun tong.'],
  terrarium: ['Hoog terrarium','Ze klimmen graag. Een volwassen gekko heeft minstens 45 x 45 x 60 cm nodig.'],
  bodem:     ['Geen zand','Zand kan de gekko inslikken. Dan raakt zijn buik verstopt.'],
  sproeien:  ['Druppels drinken','Ze drinken vaak druppels van blaadjes. Daarom sproei je elke avond.'],
  vocht:     ['Luchtvochtigheid','Na het sproeien mag het vochtig zijn (rond 70-80%). Daarna moet het weer opdrogen. Altijd nat is ook niet goed.'],
  temp:      ['Niet te warm','Overdag 22 tot 26 °C, \'s nachts 18 tot 22 °C. Boven de 28 °C wordt het gevaarlijk.'],
  poeder:    ['Compleet voer','Er bestaat poedervoer met fruit, insecten en vitamines erin. Je mengt het met water tot een dik papje.'],
  kalk:      ['Sterke botten','Zonder genoeg kalk en vitamine D3 worden de botten zacht. Dat heet rachitis.'],
  insecten:  ['Bronnen zijn het oneens','Het LICG zegt: ongeveer 40% dierlijk voer. De Royal Veterinary College zegt: compleet poedervoer is gewoon, insecten 1 of 2 keer per week.'],
  meelworm:  ['Meelwormen met mate','Meelwormen zijn vet en stevig. Geef ze niet te vaak, en een insect mag niet groter zijn dan de kop van de gekko.'],
  staart:    ['Staart groeit niet terug','Bij gevaar laat een wimpergekko zijn staart los. Bij deze soort groeit hij nooit meer terug.'],
  vervellen: ['Vervellen','Een gekko vervelt regelmatig en eet zijn oude vel vaak op. Is het te droog, dan blijft het vel zitten. Nooit aan trekken!'],
  wegen:     ['Elke week wegen','Zo zie je of hij goed groeit. Valt hij af, dan is er misschien iets mis.'],
  geslacht:  ['Jongen of meisje?','Bij een baby zie je het nog niet. Een mannetje krijgt twee bultjes en een V van stipjes onder de staart.'],
  eieren:    ['Eitjes zonder vader','Een vrouwtje kan ook zonder mannetje eitjes leggen. Daar komen geen baby\'s uit. Ze heeft dan wel een legbak en extra kalk nodig.'],
  leeftijd:  ['Heel oud','Een wimpergekko kan 15 tot 20 jaar oud worden, misschien zelfs 25. Dat is langer dan jij nu oud bent!'],
  groei:     ['Groeien gaat langzaam','In dit spel groeit je gekko snel. Een echte gekko is pas na ongeveer anderhalf jaar volwassen, 20 tot 25 cm lang.'],
  hand:      ['Op je hand','Laat hem rustig over je hand lopen. Van bovenaf pakken laat hem schrikken. Ze zijn meer om naar te kijken dan om te knuffelen.'],
  handen:    ['Handen wassen','Reptielen kunnen bacteriën bij zich hebben (salmonella). Was na het aanraken altijd je handen.'],
  schoon:    ['Schoonmaken','Poep haal je meteen weg. Eens per maand maak je alles helemaal schoon.'],
  dierenarts:['Naar de dierenarts','Eens per jaar een controle bij een dierenarts die verstand heeft van reptielen.'],
  uvb:       ['UVB-lamp','Een zwakke UVB-lamp, 12 uur per dag, helpt bij het maken van vitamine D3.'],
  slapstaart:['Slappe staart','Als een gekko steeds ondersteboven tegen het glas hangt, kan zijn staart omklappen. Genoeg takken en bladeren helpen.'],
  schimmel:  ['Voer bederft','Oud voer gaat na een dag schimmelen. Haal het op tijd weg.'],
  warmte:    ['Geen warmtesteen','Een warmtesteen wordt ongelijk heet en kan brandwonden geven. Wimpergekko\'s komen uit een koel bergbos en hebben geen extra warmte nodig.'],
  geur:      ['Geen dennenhout','Dennen- en cederhout geven geurige oliën af. Die kunnen de longen en zenuwen van reptielen beschadigen.'],
  donker:    ['\'s Nachts donker','Een nachtdier wil \'s nachts echt donker. Licht verstoort zijn ritme.'],
  afwas:     ['Bakje afwassen','Was het voerbakje na elke maaltijd af met heet water en spoel het goed na. Op een vies bakje groeien bacteriën en schimmel.'],
  waterbak:  ['Waterbak afwassen','Ververs het water elke dag. Eens per week was je de bak af, want er groeit een glibberig laagje bacteriën in.'],
  mosvers:   ['Vers mos','Nat mos gaat na een tijdje schimmelen. Ververs het ongeveer eens per maand.'],
  wennen:    ['Langzaam wennen','Een gekko moet aan jou wennen. Leg eerst een paar avonden je hand stil in het terrarium. Pas later laat je hem op je hand lopen.'],
  bijten:    ['Bijten','Een bange of hongerige gekko kan bijten. Dat doet bijna geen pijn. Wees rustig en was je handen na het voeren.'],
  lego:      ['Zelf bouwen','Je kunt zelf dingen voor je gekko bouwen. Kies wel spullen die je goed schoon kunt maken en die geen scherpe randjes hebben.']
};

const ZIEKTES = {
  droog:   {naam:'Uitdroging',        teken:'Rimpelige huid en ingevallen ogen.', oorzaak:'Te weinig gesproeid of geen vers water.', help:'Elke avond sproeien en elke dag vers water.', ernst:30},
  mager:   {naam:'Te mager',          teken:'Hij is dunner en valt af.',          oorzaak:'Te weinig gegeten.', help:'Elke dag (baby) of om de dag (volwassen) vers voer.', ernst:25},
  vervel:  {naam:'Vervelling blijft zitten', teken:'Stukjes oud vel op zijn tenen en staartpunt.', oorzaak:'Het was te droog tijdens het vervellen.', help:'Sproeien en een vochtige schuilplek (legbak met mos). Nooit aan het vel trekken.', ernst:15},
  rachitis:{naam:'Botziekte (rachitis)', teken:'Hij trilt en zijn pootjes zijn slap.', oorzaak:'Te weinig kalk en vitamine D3.', help:'Compleet poedervoer, insecten bestuiven met kalk, UVB-lamp.', ernst:40},
  slapstaart:{naam:'Slappe staart',   teken:'Zijn staart klapt om als hij ondersteboven hangt.', oorzaak:'Te weinig takken en bladeren om op te zitten.', help:'Meer klimtakken en planten.', ernst:10},
  mondrot: {naam:'Mondrot',           teken:'Witte of gele smurrie bij zijn bek.', oorzaak:'Stress en een vies terrarium.', help:'Schoonmaken, rust, en de dierenarts geeft medicijnen.', ernst:35},
  long:    {naam:'Longontsteking',    teken:'Hij ademt moeilijk en heeft slijm bij zijn neus.', oorzaak:'Te koud of tocht.', help:'Temperatuur goed houden, en de dierenarts geeft medicijnen.', ernst:40},
  legnood: {naam:'Legnood',           teken:'Dikke buik, maar ze kan haar eitjes niet kwijt.', oorzaak:'Geen legbak of te weinig kalk.', help:'Legbak met vochtig mos en genoeg kalk. De dierenarts helpt.', ernst:45},
  verstopt:{naam:'Verstopping',       teken:'Hij poept niet en heeft een dikke buik.', oorzaak:'Hij heeft zand of steentjes ingeslikt.', help:'Geen zand of grind, maar kokosgrond. De dierenarts helpt.', ernst:35},
  brand:   {naam:'Brandwond',         teken:'Een rode, kale plek op zijn buik.', oorzaak:'Hij lag op de warmtesteen.', help:'Warmtesteen eruit. De dierenarts verzorgt de wond.', ernst:35},
  darm:    {naam:'Buikpijn en dunne poep', teken:'Dunne, vieze poep en hij eet minder.', oorzaak:'Bacteriën uit een vies voerbakje.', help:'Het voerbakje na elke maaltijd afwassen met heet water.', ernst:25},
  geur:    {naam:'Last van geurstoffen', teken:'Hij is sloom en ademt moeilijk.', oorzaak:'Dennenschors geeft geurige oliën af.', help:'Dennenschors eruit, en kurk of kokos gebruiken.', ernst:30}
};

// Andere gekko's en reptielen (expertboek). img wordt later toegevoegd; ontbreekt hij, dan tonen we de emoji.
const REPTIELEN = [
  {id:'wimper',   naam:'Wimpergekko',        em:'🦎', waar:'Nieuw-Caledonië (eilanden bij Australië)', tekst:'Klimt in bomen, actief in de nacht. Men dacht lang dat hij uitgestorven was, tot hij in 1994 werd teruggevonden.'},
  {id:'luipaard', naam:'Luipaardgekko',      em:'🐆', waar:'Droge streken in Pakistan, Afghanistan en India', tekst:'Woont op de grond en kan niet tegen glas op lopen: hij heeft geen plakpootjes. Hij heeft wél oogleden en eet levende insecten. In zijn dikke staart bewaart hij vet als voorraad.'},
  {id:'gargoyle', naam:'Gargoyle-gekko',     em:'🗿', waar:'Nieuw-Caledonië', tekst:'Familie van de wimpergekko, met bultjes op zijn kop als een stenen beeld. Bij hem groeit een verloren staart wel terug.'},
  {id:'tokeh',    naam:'Tokeh',              em:'📣', waar:'Zuidoost-Azië', tekst:'Een grote gekko die luid "to-keh!" roept. Hij kan flink bijten en is niets voor beginners.'},
  {id:'daggekko', naam:'Daggekko',           em:'💚', waar:'Madagaskar', tekst:'Felgroen en, anders dan de meeste gekko\'s, actief overdag. Hij heeft wel plakpootjes.'},
  {id:'baard',    naam:'Baardagaam',         em:'🌵', waar:'Woestijnen van Australië', tekst:'Houdt van een hete zonplek onder een lamp. Eet insecten én groenten. Hij kan zijn "baard" opzetten en donker kleuren.'},
  {id:'kameleon', naam:'Kameleon',           em:'🌈', waar:'Vooral Madagaskar en Afrika', tekst:'Kan zijn ogen los van elkaar laten draaien. Zijn tong schiet razendsnel uit en kan langer zijn dan zijn lijf. Van kleur veranderen doet hij vooral door stemming en temperatuur.'},
  {id:'schildpad',naam:'Landschildpad',      em:'🐢', waar:'Onder andere rond de Middellandse Zee', tekst:'Kan heel oud worden, soms meer dan 50 jaar. Sommige soorten houden een winterslaap.'},
  {id:'hazelworm',naam:'Hazelworm',          em:'🪱', waar:'Gewoon in Nederland!', tekst:'Lijkt op een slang, maar het is een hagedis zonder poten. Hij kan, net als andere hagedissen, zijn ogen dichtdoen.'},
  {id:'adder',    naam:'Adder',              em:'🐍', waar:'Nederland (heide en venen)', tekst:'De enige giftige slang die in Nederland in het wild leeft. Laat hem met rust, dan doet hij niets.'}
];

// Vragen voor "Weet jij het?". a = het goede antwoord (index), w = weetje dat erbij hoort, r = reptiel.
const VRAGEN = [
  {v:'Wanneer is een wimpergekko actief?', o:['Overdag','\'s Avonds en \'s nachts','Alleen in de winter'], a:1, w:'nacht'},
  {v:'Hoe maakt een wimpergekko zijn ogen schoon?', o:['Hij knippert met zijn oogleden','Hij likt ze met zijn tong','Hij wrijft met zijn pootje'], a:1, w:'oogleden'},
  {v:'Wat gebeurt er als een wimpergekko zijn staart verliest?', o:['Hij groeit in een week terug','Hij groeit nooit meer terug','Hij groeit terug in een andere kleur'], a:1, w:'staart'},
  {v:'Hoe drinkt een wimpergekko het liefst?', o:['Druppels van blaadjes likken','Uit een flesje','Hij drinkt nooit'], a:0, w:'sproeien'},
  {v:'Welke temperatuur is overdag goed?', o:['15 tot 18 °C','22 tot 26 °C','30 tot 35 °C'], a:1, w:'temp'},
  {v:'Hoeveel schepjes water doe je bij 1 schepje poedervoer?', o:['1','2','5'], a:1, w:'poeder'},
  {v:'Waarom bestuif je insecten met kalk?', o:['Voor sterke botten','Zodat ze lekkerder ruiken','Zodat ze niet weglopen'], a:0, w:'kalk'},
  {v:'Waarom is zand geen goede bodem?', o:['Het is te koud','De gekko kan het inslikken','Het is te duur'], a:1, w:'bodem'},
  {v:'Hoe oud kan een wimpergekko worden?', o:['2 tot 3 jaar','15 tot 20 jaar','100 jaar'], a:1, w:'leeftijd'},
  {v:'Hoe vaak weeg je je gekko?', o:['Elke week','Elk uur','Nooit'], a:0, w:'wegen'},
  {v:'Mogen twee mannetjes samen in één terrarium?', o:['Ja, gezellig','Nee, ze gaan vechten','Alleen als ze broers zijn'], a:1, w:'solitair'},
  {v:'Wat doe je met oud vel dat blijft zitten?', o:['Er voorzichtig aan trekken','Nooit aan trekken, wel vochtig houden','Eraf knippen'], a:1, w:'vervellen'},
  {v:'Wat is het beste terrarium voor een wimpergekko?', o:['Hoog, want hij klimt','Plat en breed','Een glazen pot'], a:0, w:'terrarium'},
  {v:'Hoe pak je een gekko het beste op?', o:['Snel van boven','Bij de staart','Laat hem op je hand lopen'], a:2, w:'hand'},
  {v:'Wat doe je na het aanraken van een gekko?', o:['Handen wassen','Niks','Een snoepje eten'], a:0, w:'handen'},
  {v:'Kan een vrouwtje zonder mannetje eitjes leggen?', o:['Ja, maar er komen geen baby\'s uit','Nee, nooit','Ja, en er komen baby\'s uit'], a:0, w:'eieren'},
  {v:'Wat gebeurt er met voer dat te lang blijft staan?', o:['Het wordt lekkerder','Het gaat schimmelen','Het verdwijnt vanzelf'], a:1, w:'schimmel'},
  {v:'Welke gekko heeft wél oogleden?', o:['Wimpergekko','Luipaardgekko','Tokeh'], a:1, r:'luipaard'},
  {v:'Welke gekko kan niet tegen glas op lopen?', o:['Daggekko','Wimpergekko','Luipaardgekko'], a:2, r:'luipaard'},
  {v:'Welke gekko is actief overdag?', o:['Daggekko','Wimpergekko','Tokeh'], a:0, r:'daggekko'},
  {v:'Welke gekko roept zijn eigen naam?', o:['Tokeh','Gargoyle-gekko','Luipaardgekko'], a:0, r:'tokeh'},
  {v:'De hazelworm lijkt op een slang. Wat is het echt?', o:['Een worm','Een hagedis zonder poten','Een vis'], a:1, r:'hazelworm'},
  {v:'Welk reptiel kan zijn ogen los van elkaar laten draaien?', o:['Kameleon','Schildpad','Adder'], a:0, r:'kameleon'},
  {v:'Waar komt de wimpergekko vandaan?', o:['Nederland','Nieuw-Caledonië','Zuid-Amerika'], a:1, r:'wimper'},
  {v:'Wat dacht men lang over de wimpergekko, tot 1994?', o:['Dat hij kon vliegen','Dat hij uitgestorven was','Dat hij giftig was'], a:1, r:'wimper'},
  {v:'Welk reptiel houdt van een hete zonplek onder een lamp?', o:['Baardagaam','Wimpergekko','Hazelworm'], a:0, r:'baard'},
  {v:'Is een warmtesteen goed voor een wimpergekko?', o:['Ja, lekker warm','Nee, hij kan zich branden','Alleen in de zomer'], a:1, w:'warmte'},
  {v:'Wat wil een wimpergekko \'s nachts?', o:['Een gekleurd lampje','Donker','Muziek'], a:1, w:'donker'},
  {v:'Waarom is dennenschors geen goed idee?', o:['Het is te zwaar','Het geeft geurige oliën af','Het is te zacht'], a:1, w:'geur'},
  {v:'Wat is de enige giftige slang in het wild in Nederland?', o:['Ringslang','Adder','Gladde slang'], a:1, r:'adder'}
];
