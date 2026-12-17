// Gegevens voor Mijn Wimpergekko. Feiten: LICG-bijsluiter wimpergekko en Royal Veterinary College (2024).
const MORPHS = {
  flame:     {naam:'Flame',     tekst:'crème rug, oranjebruine zijkanten'},
  harlekijn: {naam:'Harlekijn', tekst:'rood-oranje met crème vlekken'},
  dalmatier: {naam:'Dalmatiër', tekst:'geel-olijf met zwarte stippen'}
};

// x,y,w in pixels van de kamerfoto (1344x756). Bijsnede: x 300..1044.
const ITEMS = {
  kurktak:    {naam:'Kurktak',        img:'art/i_kurktak.webp',    x:440,y:330,w:300, laag:'achter', soort:'klim',   uitleg:'Klimtak. Wimpergekko\'s leven in bomen en klimmen graag.'},
  bamboe:     {naam:'Bamboestok',     img:'art/i_bamboe.webp',     x:640,y:170,w:260, laag:'achter', soort:'klim',   uitleg:'Nog een klimplek, hoog in het terrarium.'},
  liaan:      {naam:'Hangplant',      img:'art/i_liaan.webp',      x:780,y:88, w:120, laag:'achter', soort:'groen',  uitleg:'Bladeren om tussen te zitten. Na het sproeien drinkt de gekko de druppels.'},
  voerrichel: {naam:'Voerrichel',     img:'art/i_voerrichel.webp', x:470,y:200,w:120, laag:'achter', soort:'voer',   uitleg:'Voerbakje hoog op de wand. Wimpergekko\'s eten graag hoog.'},
  meter:      {naam:'Thermo-hygrometer', img:'art/s_meter.webp',   x:842,y:138,w:66,  laag:'achter', soort:'meter',  uitleg:'Meet temperatuur en luchtvochtigheid. Zonder meter weet je niet of het goed is.'},
  uvb:        {naam:'UVB-lamp',       img:'art/s_uvb.webp',        x:560,y:-6, w:230, laag:'voor',   soort:'licht',  uitleg:'Zwakke UVB-lamp, 12 uur per dag. Helpt bij het maken van vitamine D3.'},
  pothos:     {naam:'Pothos-plant',   img:'art/i_pothos.webp',     x:432,y:520,w:140, laag:'voor',   soort:'groen',  uitleg:'Echte plant. Geeft schaduw, verstopplek en houdt vocht vast.'},
  legbak:     {naam:'Legbak met mos', img:'art/i_legbak.webp',     x:560,y:578,w:108, laag:'voor',   soort:'vocht',  uitleg:'Bakje met vochtig mos. Fijn bij het vervellen, en een vrouwtje legt er eitjes in.'},
  kurkbuis:   {naam:'Kurkbuis',       img:'art/i_kurkbuis.webp',   x:662,y:560,w:142, laag:'voor',   soort:'schuil', uitleg:'Schuilplek. Hier slaapt de gekko overdag.'},
  waterbak:   {naam:'Waterbakje',     img:'art/i_waterbak.webp',   x:800,y:602,w:104, laag:'voor',   soort:'water',  uitleg:'Ondiep bakje met vers water. Elke dag verversen.'},
  bladeren:   {naam:'Droge bladeren', img:'art/i_bladeren.webp',   x:574,y:622,w:118, laag:'voor',   soort:'groen',  uitleg:'Bladeren op de bodem. Verstopplek en het ziet er natuurlijk uit.'}
};
const ITEM_VOLGORDE = ['kurktak','bamboe','liaan','voerrichel','meter','uvb','pothos','legbak','kurkbuis','waterbak','bladeren'];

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
  schimmel:  ['Voer bederft','Oud voer gaat na een dag schimmelen. Haal het op tijd weg.']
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
  verstopt:{naam:'Verstopping',       teken:'Hij poept niet en heeft een dikke buik.', oorzaak:'Hij heeft zand ingeslikt.', help:'Andere bodem (kokosgrond). De dierenarts helpt.', ernst:35}
};
