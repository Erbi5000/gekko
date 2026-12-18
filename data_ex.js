// Drie extra dieren: baardagaam, korenslang en wandelende tak.
// Feiten: LICG-bijsluiters (baardagame, rode rattenslang/korenslang, wandelende tak).
// Plekken (x, y, w) zijn in pixels van de kamerfoto (864 x 1152), net als bij de luipaardgekko.

const DIER_EXTRA = {};

// ---------------- BAARDAGAAM ----------------
DIER_EXTRA.baard = {
  id:'baard', naam:'baardagaam', Naam:'Baardagaam', mv:'baardagamen', em:'🐉', gen:true,
  bg:'art/bg_baard_kamer.webp', actief:'dag', eenheid:'g', jaren:'10 tot 15 jaar',
  start:4, baby:60, volw:350, maxG:500, sexG:120, kleinMax:250, morph:'normaal', bodem:'beuken',
  kiesTekst:'Baardagamen wonen het liefst alleen. Je kiest er dus één. Of het een jongen of een meisje is, zie je pas als hij groter is.',
  inrichtTip:'Wat heeft een baardagaam nodig? Denk aan een hete plek onder de lamp, UVB-licht, een koele kant om af te koelen, een schuilplek, een klimtak en meten.',
  welkom:'Een baardagaam is overdag wakker, net als jij! Dan zonnebadt hij onder de lamp en gaat hij op jacht. \'s Avonds gaan de lampen uit en slaapt hij.',
  MORPHS:{
    normaal:{naam:'Zandkleur', tekst:'Zoals in de Australische woestijn.'},
    rood:{naam:'Rood', tekst:'Een gekweekte kleur, oranjerood.'},
    hypo:{naam:'Licht (hypo)', tekst:'Een heel lichte, zachte kleur.'}
  },
  TERRARIA:{
    groot:{naam:'Liggend, 150 x 60 x 60 cm', em:'▭', goed:true, uitleg:'Goed! Een baardagaam wordt 40 tot 50 cm lang. Hij heeft veel vloer nodig, met een hete en een koele kant.'},
    klein:{naam:'Liggend, 100 x 50 x 50 cm', em:'▬', goed:true, oordeel:'kan', uitleg:'Kan net. Volgens het LICG is dit het minimum voor één baardagaam. Groter is beter.'},
    mini:{naam:'Klein bakje, 60 x 30 x 30 cm', em:'▫️', goed:false, uitleg:'Veel te klein. Daar past straks niet eens zijn staart in, en je krijgt geen warme en koele kant.'}
  },
  BODEMS:{
    beuken:{naam:'Beukensnippers', em:'🟫', tex:'art/x_t_beuken.webp', goed:true, uitleg:'Goed! Het LICG noemt beukensnippers als goede bodem. Houd een hoekje onder een steen een beetje vochtig, voor het vervellen.'},
    lei:{naam:'Leisteen-tegels', em:'⬛', tex:'art/lp_t_lei.webp', goed:true, uitleg:'Goed! Makkelijk schoon te maken en hij kan niets inslikken.'},
    zand:{naam:'Fijn woestijnzand', em:'🟨', tex:'art/lp_t_zand.webp', goed:true, oordeel:'kan', uitleg:'Kan, als het heel fijn is. Scherp of grof zand niet: als hij het binnenkrijgt bij het jagen, kan zijn buik verstopt raken.'},
    papier:{naam:'Keukenpapier', em:'⬜', tex:'art/lp_t_papier.webp', goed:true, oordeel:'kan', uitleg:'Kan, vooral voor een baby. Makkelijk, maar niet zo natuurlijk.'},
    kalkzand:{naam:'Gekleurd kalkzand', em:'🟧', tex:'art/lp_t_kalkzand.webp', goed:false, uitleg:'Niet doen! Hij likt het op en dan raakt zijn buik verstopt.'}
  },
  ITEMS:{
    spot:{naam:'Warmtelamp', img:'art/xi_spot.webp', a:.855, x:560,y:402,w:72, laag:'top', uitleg:'Heel belangrijk! Onder de lamp wordt het 40 tot 45 °C. Daar zonnebadt hij. Een baardagaam komt uit de hete Australische woestijn.', weet:'b_zon'},
    uvb:{naam:'UVB-lamp', img:'art/s_uvb.webp', a:.58, x:250,y:396,w:250, laag:'top', uitleg:'Heel belangrijk! Een sterke UVB-lamp, 12 uur per dag. Zonder UVB maakt hij geen vitamine D en worden zijn botten zwak. Vervang hem elke 6 maanden.', weet:'b_uvb'},
    steen:{naam:'Platte zonnesteen', img:'art/xi_steen.webp', a:.555, x:540,w:110, laag:'vloer', d:.6, uitleg:'Goed! Onder de lamp wordt de steen warm. Daar ligt hij te zonnebaden.'},
    grot:{naam:'Schuilgrot (koele kant)', img:'art/xi_grot.webp', a:.703, x:215,w:110, laag:'vloer', d:.7, uitleg:'Goed! Een schuilplek aan de koele kant. Hier slaapt hij en koelt hij af.'},
    tak:{naam:'Klimtak', img:'art/xi_tak.webp', a:.906, x:400,w:150, laag:'vloer', d:.8, uitleg:'Goed! Baardagamen klimmen graag een beetje, om dichter bij de lamp te komen.'},
    water:{naam:'Ondiep waterbakje', img:'art/xi_water.webp', a:.675, x:330,w:60, laag:'vloer', d:.2, uitleg:'Goed! Een klein, ondiep bakje. Elke dag vers water. Een grote waterbak hoeft niet, hij drinkt ook druppels na het sproeien.'},
    voerbak:{naam:'Groentebakje', img:'art/lp_i_voerbak.webp', a:.88, x:450,w:44, laag:'vloer', d:.1, uitleg:'Goed! Hier komt elke dag verse groente in.'},
    meter:{naam:'Thermometer', img:'art/xi_meter.webp', a:.733, x:660,y:480,w:44, laag:'wand', uitleg:'Meet de warmte. Zonder meter weet je niet of de warme plek heet genoeg is.'},
    nepplant:{naam:'Plastic plant', img:'art/x_nepplant.webp', a:1, x:690,w:48, laag:'vloer', d:.9, oordeel:'goed', uitleg:'Prima. Een echte plant eet hij op, een plastic plant blijft staan.'},
    lego:{naam:'Lego-huisje (idee van Abel!)', img:'art/x_lego.webp', a:1.045, x:300,w:52, laag:'vloer', d:.8, oordeel:'kan', uitleg:'Leuk idee! Als schuilplek kan het, maar niet onder de hete lamp: daar wordt plastic te heet. En vaak schoonmaken.', weet:'lego'},
    warmtesteen:{naam:'Warmtesteen', img:'art/xi_warmtesteen.webp', a:.583, x:620,w:70, laag:'vloer', d:.3, oordeel:'fout', uitleg:'Gevaarlijk! Een warmtesteen wordt ongelijk heet. Een baardagaam voelt dat slecht aan zijn buik en kan zich branden.', weet:'b_brand'},
    cactus:{naam:'Cactus', img:'art/xi_cactus.webp', a:1.534, x:250,w:34, laag:'vloer', d:.3, oordeel:'fout', uitleg:'Au! Het past bij de woestijn, maar hij kan zich prikken. En hij probeert er misschien van te eten.'}
  },
  ITEM_VOLGORDE:['spot','uvb','steen','grot','tak','water','voerbak','meter','nepplant','lego','warmtesteen','cactus'],
  WEETJES:{
    kamer:['Waar staat het terrarium?','Reptielen maken zelf geen warmte. Ze zijn zo warm als hun omgeving. Een slaapkamer die niet gestookt wordt, kan in de winter 12 tot 15 °C worden. Dat is te koud voor de meeste reptielen. Kies een kamer die warm genoeg blijft, of zorg voor extra warmte met een thermostaat. En nooit in de zon voor het raam!'],
    b_zon:['Zonnebaden','Een baardagaam heeft het koud bloed. Hij warmt op onder de lamp tot hij 40 graden heeft op zijn rug. Pas dan kan hij goed rennen en eten verteren.'],
    b_uvb:['UVB-licht','In Australië schijnt de zon fel. UVB-licht helpt de huid vitamine D te maken. Zonder vitamine D gebruikt het lijf geen kalk en worden de botten zacht. Een UVB-lamp is na 6 maanden op, ook al geeft hij nog licht.'],
    b_alles:['Alleseter','Een baardagaam eet insecten én groente. Een baby eet vooral insecten, want hij moet hard groeien. Een volwassen dier eet vooral groente, en een paar keer per week insecten.'],
    b_groente:['Welke groente?','Andijvie, paardenbloem, rucola en witlof zijn goed. IJsbergsla is bijna alleen water. Avocado is giftig. Fruit is snoep: af en toe een klein stukje.'],
    b_kalk:['Kalk op het voer','Bestuif de insecten en de groente met kalkpoeder. Samen met UVB-licht houdt dat de botten sterk.'],
    b_baard:['Zwarte baard','Als een baardagaam bang of boos is, zet hij zijn baard op en wordt die zwart. Zo lijkt hij groter. Een zwarte baard kan ook betekenen dat hij het te koud heeft of ziek is.'],
    b_zwaai:['Zwaaien en knikken','Een baardagaam zwaait langzaam met zijn voorpoot. Dat betekent: ik ben niet gevaarlijk. Snel knikken met zijn kop betekent: dit is mijn plek!'],
    b_winter:['Winterrust','In de winter wordt een volwassen baardagaam soms een paar weken heel rustig. Hij slaapt veel en eet bijna niet. Dat heet winterrust. Een dierenarts kan kijken of hij niet ziek is.'],
    b_hand:['Oppakken?','Het LICG raadt aan hem niet vaak op te pakken: het geeft stress en hij kan vallen. Wil je het toch, pak hem dan van opzij onder zijn buik, laag bij de grond. Nooit bij de staart.'],
    b_brand:['Pas op voor brandwonden','Een baardagaam voelt hitte slecht met zijn buik. Op een warmtesteen kan hij zich branden zonder het te merken. Warmte hoort van boven te komen, zoals de zon.'],
    b_oud:['Hoe oud?','Een baardagaam wordt gemiddeld 11 jaar, soms 15. Hij is na ongeveer een jaar volwassen en wordt 40 tot 50 cm lang, met staart.'],
    b_handen:['Handen wassen','Reptielen kunnen salmonella-bacteriën bij zich hebben. Was na het aanraken altijd je handen met zeep.'],
    lego:['Lego in het terrarium','Abels idee! Lego is van plastic. Onder een hete lamp wordt plastic te heet, dus zet het aan de koele kant. En was het elke week af.']
  },
  ZIEKTES:{
    rachitis:{naam:'Zachte botten (MBD)', ernst:30, teken:'Hij trilt, zijn poten zijn dik en hij loopt moeilijk.', oorzaak:'Te weinig kalk of te weinig UVB-licht.', help:'Kalk op het voer en een goede, nieuwe UVB-lamp.'},
    mager:{naam:'Te mager', ernst:20, teken:'Je ziet zijn heupbotten en de staart is dun.', oorzaak:'Te weinig eten, of te koud om te verteren.', help:'Elke dag voer, en een warme plek onder de lamp.'},
    dik:{naam:'Te dik', ernst:12, teken:'Hij is rond en lui, met vetrollen bij zijn poten.', oorzaak:'Te veel insecten of meelwormen voor een volwassen dier.', help:'Minder insecten, meer groente.'},
    droog:{naam:'Uitgedroogd', ernst:20, teken:'Zijn ogen liggen diep en zijn huid is rimpelig.', oorzaak:'Geen vers water en te weinig sproeien.', help:'Elke dag vers water, en twee keer per week licht sproeien.'},
    verstopt:{naam:'Verstopte buik', ernst:25, teken:'Hij poept niet meer en zijn buik is dik.', oorzaak:'Hij heeft zand of iets anders ingeslikt, of het is te koud om te verteren.', help:'Bij de dierenarts een warm badje. Thuis geen grof zand of kalkzand.'},
    brand:{naam:'Brandwond', ernst:25, teken:'Er zit een rode, kapotte plek op zijn buik.', oorzaak:'Een warmtesteen.', help:'De dierenarts verzorgt de wond. Haal de warmtesteen weg.'},
    vervel:{naam:'Vervel blijft zitten', ernst:10, teken:'Er zitten oude velletjes aan zijn tenen en staart.', oorzaak:'Het is te droog.', help:'Een vochtig hoekje en af en toe licht sproeien.'},
    mondrot:{naam:'Mondrot', ernst:25, teken:'Er zit wit spul in zijn bek.', oorzaak:'Een vies terrarium en stress.', help:'Medicijn van de dierenarts en goed schoonmaken.'},
    parasiet:{naam:'Wormpjes in de darm', ernst:18, teken:'Hij heeft dunne, stinkende poep en valt af.', oorzaak:'Poep die te lang blijft liggen.', help:'Een poepcontrole en medicijn van de dierenarts. Elke dag poep opruimen.'}
  },
  VRAGEN:[
    {v:'Hoe warm is het onder de lamp bij een baardagaam?', o:['40 tot 45 °C','20 °C','30 °C'], a:0, w:'b_zon'},
    {v:'Wat eet een baby-baardagaam vooral?', o:['Insecten','Alleen groente','Poedervoer'], a:0, w:'b_alles'},
    {v:'Welke groente is goed voor een baardagaam?', o:['Andijvie','IJsbergsla','Avocado'], a:0, w:'b_groente'},
    {v:'Hoe vaak moet een UVB-lamp vervangen worden?', o:['Elke 6 maanden','Als hij kapot is','Nooit'], a:0, w:'b_uvb'},
    {v:'Wat betekent een zwarte baard?', o:['Hij is bang, boos of voelt zich niet goed','Hij is blij','Hij heeft honger'], a:0, w:'b_baard'},
    {v:'Wat betekent langzaam zwaaien met een poot?', o:['Ik ben niet gevaarlijk','Hallo, ik wil eten','Ik ben moe'], a:0, w:'b_zwaai'},
    {v:'Waarom is een warmtesteen gevaarlijk?', o:['Hij kan zich branden zonder het te merken','Hij wordt te koud','Hij gaat erop slapen'], a:0, w:'b_brand'},
    {v:'Hoe oud kan een baardagaam worden?', o:['Ongeveer 10 tot 15 jaar','2 jaar','50 jaar'], a:0, w:'b_oud'}
  ],
  VERSCHIL:[
    ['Wanneer wakker','Overdag, net als jij','\'s Avonds en \'s nachts'],
    ['Warmte','Heel heet onder de lamp: 40 tot 45 °C','Wimpergekko: 22 tot 26 °C. Luipaardgekko: tot 35 °C'],
    ['Licht','Sterke UVB-lamp is echt nodig','Zwakke UVB of alleen een warmtelamp'],
    ['Eten','Insecten én groente','Insecten of poedervoer, geen groente'],
    ['Grootte','40 tot 50 cm, wel 400 gram','15 tot 25 cm, 35 tot 70 gram'],
    ['Terrarium','Groot: 150 cm lang','60 tot 100 cm'],
    ['Praten met zijn lijf','Zwaaien, knikken, zwarte baard','Staart bewegen, piepen']
  ]
};

// ---------------- KORENSLANG ----------------
DIER_EXTRA.slang = {
  id:'slang', naam:'korenslang', Naam:'Korenslang', mv:'korenslangen', em:'🐍', gen:true,
  bg:'art/bg_slang_kamer.webp', actief:'nacht', eenheid:'g', jaren:'15 tot 25 jaar',
  start:7, baby:40, volw:300, maxG:600, sexG:9999, kleinMax:80, morph:'normaal', bodem:'beuken',
  kiesTekst:'Korenslangen wonen alleen. Ze kunnen elkaar zelfs opeten! Je kiest er dus één. Of het een jongen of meisje is, kan alleen een dierenarts zien.',
  inrichtTip:'Wat heeft een korenslang nodig? Denk aan een warme en een koele kant, schuilplekken aan beide kanten, een grote waterbak, iets om in te klimmen, een vochtig vervelbakje en: een slot!',
  welkom:'Een korenslang slaapt overdag in zijn schuilplek. In de schemering en \'s nachts gaat hij op verkenning. Hij eet niet elke dag, maar één keer per week of nog minder.',
  MORPHS:{
    normaal:{naam:'Oranje (normaal)', tekst:'Oranje met rode vlekken met een zwart randje.'},
    amel:{naam:'Amel', tekst:'Wit en rood, met rode ogen. Hij heeft geen zwart.'},
    anery:{naam:'Anery', tekst:'Grijs en zwart, zonder rood.'}
  },
  TERRARIA:{
    groot:{naam:'150 x 60 x 80 cm, met slot', em:'▭', goed:true, uitleg:'Goed! Een volwassen korenslang wordt 1,5 meter lang. Het LICG zegt: minstens 150 cm lang en 80 cm hoog, want ze klimmen graag.'},
    klein:{naam:'60 x 40 x 40 cm', em:'▬', goed:true, oordeel:'kan', uitleg:'Kan voor een baby. Een baby voelt zich veilig in een kleine bak. Maar over een paar maanden is hij te klein.'},
    open:{naam:'Aquarium met los deksel', em:'🟦', goed:false, uitleg:'Niet doen! Korenslangen zijn echte ontsnappingskunstenaars. Ze duwen een los deksel open en zijn weg.'}
  },
  BODEMS:{
    beuken:{naam:'Beukensnippers', em:'🟫', tex:'art/x_t_beuken.webp', goed:true, uitleg:'Goed! Het LICG noemt beukensnippers. Een slang kan zich erin ingraven.'},
    espen:{naam:'Espensnippers', em:'🟨', tex:'art/x_t_espen.webp', goed:true, uitleg:'Goed! Zachte houtkrullen van espenhout. Veel slangenhouders gebruiken dit: hij kan zich er lekker in ingraven.'},
    papier:{naam:'Keukenpapier', em:'⬜', tex:'art/lp_t_papier.webp', goed:true, oordeel:'kan', uitleg:'Kan. Makkelijk schoon te maken, maar hij kan zich niet ingraven.'},
    aarde:{naam:'Humus (bosgrond)', em:'🟤', tex:'art/lp_t_aarde.webp', goed:true, uitleg:'Goed! Houdt een beetje vocht vast, fijn bij het vervellen.'},
    zand:{naam:'Zand', em:'🟨', tex:'art/lp_t_zand.webp', goed:false, uitleg:'Niet doen, zegt het LICG. Een slang kan het inslikken met zijn eten, en het irriteert zijn huid.'},
    ceder:{naam:'Cedersnippers', em:'🟧', tex:'art/x_t_espen.webp', goed:false, uitleg:'Niet doen! Cederhout ruikt lekker, maar is giftig voor slangen.'}
  },
  ITEMS:{
    mat:{naam:'Warmtemat (aan één kant)', img:'art/xi_mat.webp', a:.584, x:430,y:600,w:240, laag:'onder', uitleg:'Goed! Een warmtemat onder één kant maakt die kant warm: 28 tot 30 °C. De andere kant blijft koel.', weet:'s_warm'},
    thermo:{naam:'Thermostaat', img:'art/xi_thermo.webp', a:.785, x:620,y:440,w:52, laag:'wand', uitleg:'Heel belangrijk! De thermostaat zet de warmtemat uit als het te heet wordt. Zonder thermostaat kan een mat te heet worden.', weet:'s_warm'},
    meter:{naam:'Thermometer', img:'art/xi_meter2.webp', a:.68, x:200,y:450,w:44, laag:'wand', uitleg:'Meet de warmte en het vocht. Goed is 40 tot 60 procent vocht.'},
    uvb:{naam:'UVB-lamp', img:'art/s_uvb.webp', a:.58, x:260,y:420,w:240, laag:'top', uitleg:'Goed! Het LICG raadt een UV-lamp aan, behalve voor een sneeuwwitte slang. Vervang hem elke 4 maanden.'},
    warmhol:{naam:'Schuilbox (warme kant)', img:'art/xi_box.webp', a:.655, x:520,w:84, laag:'vloer', d:.6, uitleg:'Goed! Een donkere schuilplek boven de warmtemat. Hier verteert hij zijn eten.'},
    kurk:{naam:'Kurkbuis (koele kant)', img:'art/xi_kurk.webp', a:.699, x:200,w:100, laag:'vloer', d:.6, uitleg:'Goed! Ook aan de koele kant een schuilplek. Dan kan hij kiezen: warm of koel, en toch verstopt.'},
    vochtig:{naam:'Vochtig vervelbakje', img:'art/xi_mosbak.webp', a:.72, x:420,w:80, laag:'vloer', d:.8, uitleg:'Goed! Een bakje met nat mos. Hier kruipt hij in als hij gaat vervellen.', weet:'s_vervel'},
    water:{naam:'Grote waterbak', img:'art/xi_waterbak.webp', a:.692, x:320,w:76, laag:'vloer', d:.2, uitleg:'Goed! Zo groot dat hij erin past. Slangen liggen soms in hun waterbak, vooral voor het vervellen.'},
    tak:{naam:'Klimtak', img:'art/xi_tak2.webp', a:.812, x:300,w:190, laag:'vloer', d:.9, uitleg:'Goed! Korenslangen klimmen graag. Zet de tak goed vast.'},
    nepplant:{naam:'Plastic plant', img:'art/xi_nepplant.webp', a:1.614, x:630,y:432,w:52, laag:'wand', oordeel:'goed', uitleg:'Prima. Daar kan hij tussendoor kruipen en zich verstoppen.'},
    slot:{naam:'Slot op de deur', img:'art/xi_slot.webp', a:1.083, x:452,y:520,w:30, laag:'vast', uitleg:'Heel belangrijk! Korenslangen zijn ontsnappingskunstenaars. En een kind mag het terrarium nooit zonder papa of mama openmaken.', weet:'s_ontsnap'},
    lego:{naam:'Lego-huisje (idee van Abel!)', img:'art/x_lego.webp', a:1.045, x:600,w:50, laag:'vloer', d:.3, oordeel:'kan', uitleg:'Leuk idee! Als schuilplek kan het. Maar was het elke week af.', weet:'lego'},
    warmtesteen:{naam:'Warmtesteen', img:'art/xi_warmtesteen.webp', a:.583, x:240,w:70, laag:'vloer', d:.2, oordeel:'fout', uitleg:'Niet doen, zegt het LICG. Een slang gaat eromheen liggen en kan zich branden.', weet:'s_warm'},
    lamp:{naam:'Warmtelamp zonder kap', img:'art/xi_lamp.webp', a:.837, x:560,y:428,w:52, laag:'top', oordeel:'fout', uitleg:'Gevaarlijk! Een slang klimt overal heen. Zonder beschermkap kan hij om de hete lamp kruipen en zich branden.', weet:'s_warm'}
  },
  ITEM_VOLGORDE:['mat','thermo','meter','uvb','warmhol','kurk','vochtig','water','tak','nepplant','slot','lego','warmtesteen','lamp'],
  WEETJES:{
    kamer:['Waar staat het terrarium?','Reptielen maken zelf geen warmte. Ze zijn zo warm als hun omgeving. Een slaapkamer die niet gestookt wordt, kan in de winter 12 tot 15 °C worden. Dat is te koud voor de meeste reptielen. Kies een kamer die warm genoeg blijft, of zorg voor extra warmte met een thermostaat. En nooit in de zon voor het raam!'],
    s_eten:['Een muis per week','Een korenslang eet muizen. Geen levende! Je koopt ze bevroren en laat ze langzaam ontdooien. Een baby eet elke 5 tot 7 dagen een babymuisje, een volwassen slang elke 1 tot 2 weken een muis.'],
    s_dooi:['Ontdooien','Laat de muis ontdooien in de koelkast of in een zakje in lauw water. Nooit in de magnetron: dan wordt hij van binnen heet en kan hij openbarsten.'],
    s_pincet:['Met een pincet','Geef de muis met een lange pincet. Ruikt je hand naar muis, dan denkt de slang dat je hand eten is!'],
    s_grootte:['Hoe groot moet de muis zijn?','De muis mag ongeveer zo dik zijn als het dikste stuk van de slang. Is hij te groot, dan spuugt de slang hem weer uit.'],
    s_rust:['Rust na het eten','Na het eten moet een slang 2 dagen met rust gelaten worden. Pak je hem op, dan kan hij zijn eten uitspugen.'],
    s_vervel:['Vervellen','Een slang vervelt in één stuk, als een sok die binnenstebuiten gaat. Een paar dagen ervoor worden zijn ogen blauw en melkachtig. Dan ziet hij slecht en kan hij schrikken en bijten.'],
    s_huid:['Het oude vel','Kijk of het oude vel in één stuk is, ook over de ogen en de staartpunt. Blijven er stukjes zitten, dan was het te droog.'],
    s_tong:['Ruiken met je tong','Een slang ruikt met zijn tong. Hij haalt geurtjes uit de lucht en brengt ze naar een speciaal plekje in zijn bek.'],
    s_ontsnap:['Ontsnappingskunstenaar','Een korenslang past door een kier zo dik als zijn kop. Altijd het terrarium op slot! Een ontsnapte slang zit vaak achter de kast of bij de verwarming.'],
    s_warm:['Warmte met een thermostaat','Een slang heeft een warme kant van 28 tot 30 °C en een koele kant. Een warmtemat of lamp moet altijd aan een thermostaat, en een lamp altijd in een kap.'],
    s_oud:['Hoe oud?','Een korenslang wordt vaak 15 jaar of ouder, soms wel 25. Hij blijft zijn hele leven een beetje groeien, tot zo\'n 1,5 meter.'],
    s_hand:['Oppakken','Til hem van onderen op, met twee handen, en laat hem door je handen kruipen. Niet bij de kop of de staart pakken. Altijd met papa of mama erbij.'],
    s_handen:['Handen wassen','Slangen kunnen salmonella bij zich hebben. Was je handen 30 seconden met zeep, voor én na het aanraken.'],
    lego:['Lego in het terrarium','Abels idee! Als schuilplek kan het. Lego heeft wel veel randjes waar vuil in blijft zitten, dus elke week afwassen.']
  },
  ZIEKTES:{
    vervel:{naam:'Vervel blijft zitten', ernst:15, teken:'Er zitten stukjes oud vel aan hem, ook over zijn ogen.', oorzaak:'Het was te droog bij het vervellen.', help:'Een vochtig vervelbakje en een grote waterbak. De dierenarts haalt de oogkapjes eraf.'},
    braak:{naam:'Eten uitgespuugd', ernst:15, teken:'De muis ligt weer in het terrarium, half verteerd.', oorzaak:'Opgepakt na het eten, een te grote muis of te koud.', help:'Een week niets geven, dan een kleinere muis. En 2 dagen rust na het eten.'},
    mager:{naam:'Te mager', ernst:20, teken:'Hij is dun en je ziet zijn ruggengraat.', oorzaak:'Te weinig of te kleine muizen.', help:'Op tijd een muis van de goede grootte.'},
    dik:{naam:'Te dik', ernst:10, teken:'Hij is heel dik en lui.', oorzaak:'Te vaak gevoerd.', help:'Een volwassen slang eet maar elke 1 tot 2 weken.'},
    mijt:{naam:'Mijten', ernst:20, teken:'Er lopen kleine zwarte puntjes over hem heen, en hij ligt veel in zijn waterbak.', oorzaak:'Een vies terrarium en oude bodem.', help:'Medicijn van de dierenarts. Alle bodem eruit en alles schoonmaken.'},
    mondrot:{naam:'Mondrot', ernst:25, teken:'Er zit slijm en wit spul in zijn bek.', oorzaak:'Vies en te koud, of stress.', help:'Medicijn van de dierenarts en goed schoonmaken.'},
    long:{naam:'Longontsteking', ernst:30, teken:'Hij ademt met zijn bek open en piept.', oorzaak:'Te koud.', help:'Medicijn van de dierenarts en een warme kant van 28 °C.'},
    brand:{naam:'Brandwond', ernst:25, teken:'Hij heeft een rode, kapotte plek op zijn buik.', oorzaak:'Een warmtesteen, een lamp zonder kap of een mat zonder thermostaat.', help:'De dierenarts verzorgt de wond. Warmte altijd met thermostaat en kap.'},
    droog:{naam:'Uitgedroogd', ernst:20, teken:'Zijn huid is rimpelig en dof.', oorzaak:'Geen vers water.', help:'Elke dag vers water in een grote bak.'}
  },
  VRAGEN:[
    {v:'Wat eet een korenslang?', o:['Muizen','Groente','Krekels'], a:0, w:'s_eten'},
    {v:'Hoe ontdooi je een muis?', o:['In de koelkast of in lauw water','In de magnetron','In de oven'], a:0, w:'s_dooi'},
    {v:'Hoe vaak eet een volwassen korenslang?', o:['Elke 1 tot 2 weken','Elke dag','Eén keer per jaar'], a:0, w:'s_eten'},
    {v:'Wat zie je vlak voordat een slang gaat vervellen?', o:['Blauwe, melkachtige ogen','Rode stippen','Een zwarte baard'], a:0, w:'s_vervel'},
    {v:'Waarom moet een slangenterrarium op slot?', o:['Slangen ontsnappen heel makkelijk','Anders wordt het te warm','Dat hoeft niet'], a:0, w:'s_ontsnap'},
    {v:'Waarmee ruikt een slang?', o:['Met zijn tong','Met zijn staart','Met zijn buik'], a:0, w:'s_tong'},
    {v:'Wat doe je na het voeren?', o:['2 dagen met rust laten','Meteen oppakken','Een tweede muis geven'], a:0, w:'s_rust'},
    {v:'Hoe lang wordt een volwassen korenslang?', o:['Ongeveer 1,5 meter','20 cm','5 meter'], a:0, w:'s_oud'}
  ],
  VERSCHIL:[
    ['Poten','Geen poten, hij kruipt','Vier poten'],
    ['Eten','Een ontdooide muis, elke 1 tot 2 weken','Insecten of papje, elke dag of om de dag'],
    ['Vervellen','In één stuk, als een sok','In stukjes, en ze eten hun vel op'],
    ['Oogleden','Geen oogleden, een doorzichtig kapje','Wimpergekko geen, luipaardgekko wel'],
    ['Ruiken','Met zijn tong','Met zijn neus, en ze likken'],
    ['Lengte','Wel 1,5 meter','15 tot 25 cm'],
    ['Ontsnappen','Een echte kunstenaar: altijd op slot','Kan ook, maar minder vaak']
  ]
};

// ---------------- WANDELENDE TAK ----------------
DIER_EXTRA.tak = {
  id:'tak', naam:'wandelende tak', Naam:'Wandelende tak', mv:'wandelende takken', em:'🌿', gen:true, insect:true,
  bg:'art/bg_tak_kamer.webp', actief:'nacht', eenheid:'cm', jaren:'ongeveer 1 jaar',
  start:1.4, baby:4, volw:8, maxG:10, sexG:0, kleinMax:5, morph:'groen', bodem:'papier',
  kiesTekst:'Je kiest een Indische wandelende tak. Bijna alle Indische wandelende takken zijn meisjes! Ze kunnen eitjes leggen zonder mannetje.',
  inrichtTip:'Wat heeft een wandelende tak nodig? Denk aan verse bladeren om te eten, hoogte om te vervellen, iets om aan te hangen en een veilig waterpotje.',
  welkom:'Een wandelende tak zit overdag doodstil en lijkt op een takje. Zo verstopt ze zich. \'s Nachts gaat ze eten. Kun jij haar vinden?',
  MORPHS:{
    groen:{naam:'Groen', tekst:'Zo valt ze niet op tussen de blaadjes.'},
    bruin:{naam:'Bruin', tekst:'Zo lijkt ze precies op een droog takje.'}
  },
  TERRARIA:{
    hoog:{naam:'Hoog gaasbak, 30 x 30 x 45 cm', em:'▯', goed:true, uitleg:'Goed! Het LICG zegt: minstens 3 keer zo hoog als het dier. Ze hangt aan het plafond om te vervellen en heeft ruimte nodig om haar oude vel uit te trekken.'},
    laag:{naam:'Plat bakje, 40 x 20 x 15 cm', em:'▬', goed:false, uitleg:'Te laag! Een wandelende tak hangt ondersteboven als ze vervelt. In een lage bak lukt dat niet en kan ze een pootje verliezen.'},
    pot:{naam:'Jampot met gaatjes', em:'🫙', goed:false, uitleg:'Veel te klein en er komt bijna geen frisse lucht in. Dan gaat het beschimmelen.'}
  },
  BODEMS:{
    papier:{naam:'Keukenpapier', em:'⬜', tex:'art/lp_t_papier.webp', goed:true, uitleg:'Goed! Dan zie je de keutels en de eitjes goed liggen, en het is makkelijk te verschonen.'},
    aarde:{naam:'Potgrond zonder mest', em:'🟫', tex:'art/lp_t_aarde.webp', goed:true, oordeel:'kan', uitleg:'Kan. Houdt wat vocht vast. Maar eitjes en keutels zie je slecht.'},
    zand:{naam:'Zand', em:'🟨', tex:'art/lp_t_zand.webp', goed:true, oordeel:'kan', uitleg:'Kan, het LICG noemt het. Wel minder makkelijk schoon te maken.'}
  },
  ITEMS:{
    braam:{naam:'Braamtak in een potje met deksel', img:'art/xi_potdicht.webp', a:1.673, x:300,w:80, laag:'vloer', d:.7, uitleg:'Goed! Bijna alle wandelende takken eten braamblad. De tak staat in een potje water met een dekseltje: zo blijft hij vers en kan er niemand in vallen.', weet:'t_eten'},
    eik:{naam:'Eikentak', img:'art/xi_eik.webp', a:.819, x:420,y:470,w:150, laag:'wand', uitleg:'Goed! Eikenblad lusten ze ook.', weet:'t_eten'},
    klimop:{naam:'Klimop', img:'art/xi_klimop.webp', a:.751, x:270,y:560,w:170, laag:'wand', oordeel:'goed', uitleg:'Goed! De Indische wandelende tak eet ook klimop. Handig in de winter, want klimop is altijd groen.', weet:'t_winter'},
    droogtak:{naam:'Droge tak om aan te hangen', img:'art/xi_tak2.webp', a:.812, x:300,y:380,w:250, laag:'wand', uitleg:'Goed! Een stevige tak hoog in de bak. Daar hangt ze aan om te vervellen.', weet:'t_vervel'},
    meter:{naam:'Thermometer', img:'art/xi_meter2.webp', a:.68, x:560,y:600,w:50, laag:'wand', uitleg:'Meet de warmte en het vocht. Kamertemperatuur, 20 tot 25 °C, is goed.'},
    potopen:{naam:'Braamtak in een open glas', img:'art/xi_braam.webp', a:1.064, x:470,w:110, laag:'vloer', d:.3, oordeel:'fout', uitleg:'Gevaarlijk! Een kleine wandelende tak kan in het water vallen en verdrinken. Zet takken in een potje met een dekseltje.', weet:'t_verdrink'},
    sla:{naam:'Slablad', img:'art/xi_sla.webp', a:.807, x:330,w:80, laag:'vloer', d:.1, oordeel:'fout', uitleg:'Dit eet ze niet. Een wandelende tak eet bladeren van struiken en bomen, geen sla.', weet:'t_eten'},
    lamp:{naam:'Warmtelamp', img:'art/xi_spot.webp', a:.855, x:400,y:362,w:70, laag:'top', oordeel:'fout', uitleg:'Niet nodig. Gewone kamertemperatuur is goed. Een lamp droogt de bladeren uit en maakt het te warm.'},
    lego:{naam:'Lego-huisje (idee van Abel!)', img:'art/x_lego.webp', a:1.045, x:500,w:60, laag:'vloer', d:.5, oordeel:'kan', uitleg:'Kan, maar een wandelende tak gebruikt geen huisje. Ze verstopt zich door op een takje te lijken!', weet:'t_camouflage'}
  },
  ITEM_VOLGORDE:['braam','eik','klimop','droogtak','meter','potopen','sla','lamp','lego'],
  WEETJES:{
    kamer:['Waar staat de bak?','Een wandelende tak is een insect. Onder de 18 °C eet ze weinig en groeit ze heel langzaam. Een slaapkamer die niet gestookt wordt, is in de winter te koud. Kamertemperatuur, 20 tot 25 °C, is goed. En nooit in de zon voor het raam!'],
    t_eten:['Wat eet ze?','Bijna alle wandelende takken eten braamblad. De Indische wandelende tak eet ook eik, roos, framboos en klimop. Pluk takken waar niet gespoten is met gif.'],
    t_winter:['Eten in de winter','In de winter hebben bramen nog wat bladeren, en klimop is altijd groen. Zo heeft je wandelende tak het hele jaar eten.'],
    t_vervel:['Vervellen ondersteboven','Een wandelende tak vervelt een stuk of 6 keer. Ze hangt dan ondersteboven en trekt haar oude vel uit. Daarvoor moet de bak hoog genoeg zijn. Niet aanraken tijdens het vervellen!'],
    t_poot:['Een pootje kwijt?','Als een pootje vast blijft zitten, laat ze het los. Bij een jong dier groeit het na een paar keer vervellen weer aan, eerst wat kleiner. Een volwassen tak krijgt geen nieuw pootje meer.'],
    t_camouflage:['Verstoppen door te lijken','Een wandelende tak verstopt zich niet in een hol. Ze lijkt op een takje! Overdag zit ze doodstil met haar voorpoten naar voren. Soms wiegt ze heen en weer, als een takje in de wind.'],
    t_eitjes:['Eitjes zonder mannetje','Bijna alle Indische wandelende takken zijn vrouwtjes. Ze leggen eitjes zonder mannetje, wel een paar per dag! Uit die eitjes komen weer meisjes.'],
    t_teveel:['Te veel eitjes','Na een paar maanden komen de eitjes uit. Dan heb je opeens tientallen baby\'s. Geef eitjes weg aan iemand die ze wil, of gooi ze bij het restafval. Nooit buiten loslaten: ze horen niet in de Nederlandse natuur.'],
    t_voorkomen:['Hoe voorkom je te veel takken?','Raap de eitjes elke week op. Op keukenpapier zie je ze goed liggen. Wil je geen baby\'s? Leg de eitjes een dag in de vriezer en gooi ze dan bij het restafval. Wil je later een nieuwe wandelende tak, want ze leeft maar een jaar? Bewaar dan maar een paar eitjes.'],
    t_drinken:['Drinken','Een wandelende tak drinkt bijna niet uit een bakje. Ze likt druppeltjes van de bladeren. Daarom sproei je een paar keer per week een beetje.'],
    t_verdrink:['Pas op voor water','Zet voedseltakken in een potje met een dekseltje met een gaatje. In een open glas water kan een kleine wandelende tak verdrinken.'],
    t_oud:['Hoe oud?','Een Indische wandelende tak wordt ongeveer een jaar oud. Na een paar maanden is ze volwassen, zo\'n 8 tot 10 cm lang.'],
    t_hand:['Op je hand','Laat haar zelf op je hand lopen. Pak haar niet bij een pootje, dat kan losgaan. En niet aanraken als ze net verveld is: haar nieuwe huid is nog zacht.'],
    t_handen:['Handen wassen','Was je handen voor je haar aanraakt, vooral als je net iets met zeep of crème hebt gedaan.']
  },
  ZIEKTES:{
    poot:{naam:'Pootje kwijt', ernst:5, teken:'Ze mist een pootje.', oorzaak:'Het vervellen lukte niet goed: te laag of te droog, of ze werd aangeraakt.', help:'Zorg voor hoogte en een beetje vocht. Bij een jong dier groeit het pootje terug na een paar keer vervellen.'},
    schimmel:{naam:'Schimmel', ernst:20, teken:'Er zit wit pluis op de bladeren en het ruikt muf.', oorzaak:'Te nat en te weinig frisse lucht.', help:'Minder sproeien, oude bladeren weg en verse takken erin.'},
    honger:{naam:'Honger', ernst:20, teken:'Ze is slap en dun. De bladeren zijn verdroogd.', oorzaak:'Geen verse bladeren.', help:'Elke paar dagen verse takken in een potje water.'},
    droog:{naam:'Uitgedroogd', ernst:20, teken:'Ze beweegt traag en ziet er verschrompeld uit.', oorzaak:'Te weinig gesproeid en droge bladeren.', help:'Een paar keer per week licht sproeien en verse bladeren.'}
  },
  VRAGEN:[
    {v:'Wat eet een wandelende tak het liefst?', o:['Braamblad','Sla','Insecten'], a:0, w:'t_eten'},
    {v:'Hoe verstopt een wandelende tak zich?', o:['Ze lijkt op een takje','Ze graaft een hol','Ze zwemt weg'], a:0, w:'t_camouflage'},
    {v:'Waarom moet de bak hoog zijn?', o:['Ze vervelt ondersteboven hangend','Ze springt graag','Dat hoeft niet'], a:0, w:'t_vervel'},
    {v:'Kan een Indische wandelende tak eitjes leggen zonder mannetje?', o:['Ja','Nee'], a:0, w:'t_eitjes'},
    {v:'Hoe voorkom je dat je opeens heel veel wandelende takken hebt?', o:['Elke week de eitjes oprapen','Niks doen','Meer bladeren geven'], a:0, w:'t_voorkomen'},
    {v:'Wat doe je met te veel eitjes?', o:['Weggeven of bij het restafval','Buiten in de tuin leggen','In de wc gooien'], a:0, w:'t_teveel'},
    {v:'Hoe drinkt een wandelende tak?', o:['Ze likt druppeltjes van de blaadjes','Uit een grote waterbak','Ze drinkt nooit'], a:0, w:'t_drinken'},
    {v:'Waarom geen open glas water?', o:['Ze kan erin verdrinken','Het water wordt te warm','Dan wordt ze nat'], a:0, w:'t_verdrink'},
    {v:'Hoe oud wordt een Indische wandelende tak?', o:['Ongeveer 1 jaar','15 jaar','1 week'], a:0, w:'t_oud'}
  ],
  VERSCHIL:[
    ['Wat voor dier','Een insect, met 6 poten','Een reptiel, met 4 poten'],
    ['Eten','Bladeren van braam, eik of klimop','Insecten of papje'],
    ['Warmte','Gewoon kamertemperatuur','Wimpergekko kamertemperatuur, luipaardgekko een warmtelamp'],
    ['Verstoppen','Lijkt op een takje','Kruipt in een schuilplek'],
    ['Leeftijd','Ongeveer 1 jaar','15 tot 20 jaar'],
    ['Samen wonen','Mag in een groepje','Altijd alleen'],
    ['Eitjes','Zonder mannetje, wel honderden','Zonder mannetje, maar weinig en ze komen niet uit']
  ]
};
