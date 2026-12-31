/* Les 5 · ethische cyclus, moreel gesprek en het begin van de deugdethiek */
pagina(5, 'problemen', 'Morele problemen als ontwerpproblemen', 'Opname les 5, 02:40–13:50 · slides 5 · Ethics, Technology and Engineering, hfst. 5',
  'Voor een brug bestaat geen enig juist ontwerp, maar er zijn wel goede en slechte ontwerpen. Met morele problemen is het net zo, en daarom kan je ze even systematisch aanpakken.',
  `<p>Een som in een handboek is goed gestructureerd. De gegevens staan er, en er is één antwoord. Een ontwerpopdracht en een moreel probleem zijn <b>slecht gestructureerd</b>. Dat betekent vier dingen.</p>
  <ul>
    <li>Er is geen definitieve beschrijving van het probleem. Terwijl je eraan werkt, verandert je kijk op wat het probleem is.</li>
    <li>Je informatie is onzeker of onvolledig.</li>
    <li>Er zijn verschillende oplossingen mogelijk, elk met beperkingen.</li>
    <li>Belangen en waarden botsen.</li>
  </ul>
  <p>Een ontwerper kan zelden bewijzen dat een ontwerp het beste is. Wel kan die aantonen dat het voldoet, en waarom andere voorstellen slechter zijn. In de ethiek werkt dat ook zo. Dat er geen enig juist antwoord is, betekent dus niet dat alle antwoorden even goed zijn.</p>
  <p>Je zoekt een manier om botsende ideeën met elkaar te verzoenen. Mensen zijn het oneens over wat ethiek precies is, maar over concrete gevallen zijn ze het vaak verrassend eens. Om niets te vergeten kan je een vast stappenplan volgen.</p>`,
  ['Morele problemen zijn slecht gestructureerd: geen definitieve formulering, onzekere informatie, meerdere oplossingen, botsende waarden.', 'Je toont dat een oplossing goed is, en niet dat ze de enige is.', 'Geen enig juist antwoord betekent niet dat alles even goed is.']);

const cyclus = () => { const s = [['1. Identificeren', 'wat is het morele probleem?'], ['2. Analyseren', 'stakeholders, waarden en feiten'], ['3. Opties bedenken', 'verder dan wel of niet doen'], ['4. Ethisch evalueren', 'formele en informele kaders'], ['5. Reflectie', 'breed reflexief evenwicht']]; return tekening(400, 330, `De vijf stappen van de ethische cyclus: ${s.map(x => x.join(', ')).join('; ')}. Vanuit elke stap kan je terug.`,
  s.map((x, i) => doos(20, 4 + i * 66, 290, 46, x[0], i === 4 ? 'groen' : 'blauw', x[1], 'vet') + (i < 4 ? pijl([[165, 51 + i * 66], [165, 69 + i * 66]]) : '')).join('') + pijl([[311, 291], [350, 291], [350, 27], [312, 27]]) + [1, 2, 3].map(i => `<path d="M311 ${27 + i * 66}H350"/>`).join('') + label(357, 159, 'terug', 'links as')); };
pagina(5, 'cyclus', 'De ethische cyclus', 'Opname les 5, 16:26–55:12 · slides 5 · Ethics, Technology and Engineering, hfst. 5',
  'Als je onder druk staat, spring je snel van een buikgevoel naar een besluit. De ethische cyclus splitst dat denkwerk in vijf stappen, waarbij je telkens kan terugkeren als je iets nieuws ontdekt.',
  `${cyclus()}
  <p>De cyclus is <b>iteratief</b>. Inzichten uit een latere stap veranderen soms je vraag uit de eerste. Het is ook maar één mogelijk model. Een ouder schema is zien, oordelen en handelen.</p>
  <h2>Stap 1 en 2: het probleem</h2>
  <p>Eerst formuleer je wat het probleem is, wie iets moet doen en waarom het een moreel probleem is. Twee begrippen haal je hier best niet door elkaar.</p>
  ${tabel(['Begrip', 'Betekenis'], [['<b>Moreel probleem</b>', 'Twee of meer positieve waarden of normen kunnen niet tegelijk volledig gerealiseerd worden.'], ['<b>Moreel dilemma</b>', 'Je moet kiezen tussen twee kwaden. Welke keuze je ook maakt, je doet iets verkeerds.']])}
  ${kader('Let op het woordgebruik', 'In de les valt het woord dilemma ook bij een botsing van positieve waarden. De slides en het handboek houden de twee uit elkaar, zoals in de tabel.', 'let')}
  <p>Daarna analyseer je. Je zoekt de <b>stakeholders</b> en hun belangen, de <b>morele waarden</b> en de <b>feiten</b>. Bij de feiten vraag je wat zeker is, wat onzeker is en wat ontbreekt. Hangt je oordeel van een onzeker feit af, dan formuleer je het voorwaardelijk, bijvoorbeeld ‘als de stof schadelijk is, dan…’. Ook de natuur kan een stakeholder zijn, maar iemand moet dan voor haar spreken.</p>
  <h2>Stap 3: de opties</h2>
  <p>De <b>zwart-witstrategie</b> kent maar twee opties, iets doen of het laten. Meestal bestaat er meer. Je kan een <b>creatieve middenweg</b> zoeken die de botsende waarden verzoent, of overleggen en samenwerken met stakeholders. Klokkenluiden is het laatste redmiddel.</p>
  <h2>Stap 4: de evaluatie</h2>
  <p>Je toetst elke optie met twee soorten kaders. <b>Formele kaders</b> zijn gedragscodes en de ethische theorieën. <b>Informele kaders</b> zijn je intuïtie en je gezond verstand. Bij gezond verstand bepaal je welke waarde het zwaarst weegt, en kies je wat die het best beschermt. Veiligheid is bijvoorbeeld intrinsiek en winst instrumenteel, dus gaat veiligheid voor.</p>
  <h2>Stap 5: de reflectie</h2>
  <p>De kaders kunnen elk iets anders zeggen. In de laatste stap weeg je ze af en kom je tot een beargumenteerde keuze. De methode heet <b>breed reflexief evenwicht</b>. Je brengt drie lagen met elkaar in overeenstemming, namelijk je oordeel over de concrete situatie, je morele principes en de theorieën erachter. Past er iets niet, dan mag je elk van de drie bijstellen. Zo hangt je besluit niet van één theorie af.</p>
  <p>De cyclus is geen garantie. Je kan alle stappen volgen en toch slecht beslissen. Wel kan je achteraf uitleggen waarom je zo koos.</p>`,
  ['De stappen zijn identificeren, analyseren, opties bedenken, evalueren en reflecteren, en je kan altijd terug.', 'Een moreel probleem is een botsing van positieve waarden, een moreel dilemma een keuze tussen twee kwaden.', 'In stap 2 beslis je nog niets. De beoordeling hoort bij stap 4.', 'Breed reflexief evenwicht verbindt concrete oordelen, principes en theorieën.']);

pagina(5, 'verkeer', 'Uitgewerkt voorbeeld: twee kruispunten', 'Ethics, Technology and Engineering, hfst. 5 (paragraaf 5.4) · tabellen nagerekend',
  'Een ingenieur heeft geld om één van twee gevaarlijke kruispunten veiliger te maken. Het voorbeeld doorloopt de hele cyclus en toont hoe dezelfde cijfers tot een ander besluit leiden, naargelang je naar het totaal of naar het individu kijkt.',
  `<p>David Weber beheert 50 000 dollar voor verkeersveiligheid. Dat volstaat voor één kruispunt.</p>
  ${tabel(['Per jaar', 'A (stad)', 'B (platteland)'], [
    ['Voertuigen per dag, hoofdweg + zijweg', '20 000 + 4 000', '5 000 + 1 000'],
    ['Doden', '2', '1'], ['Gewonden', '6', '2'], ['Ongevallen met enkel materiële schade', '40', '12'],
    ['Verwachte daling doden', '50%', '50%'], ['Verwachte daling gewonden', '50%', '60%'], ['Verwachte daling materiële schade', '25%', '25% stijging']])}
  <p>Het <b>morele probleem</b> is een botsing tussen twee waarden. Zo veel mogelijk slachtoffers vermijden is goed, en elke weggebruiker even goed beschermen ook. Stakeholders zijn de weggebruikers van beide kruispunten, de overheid en David zelf.</p>
  <h2>De evaluatie</h2>
  <p>Een <b>utilitarist</b> telt de vermeden schade op. Op A vermijd je elk jaar één dode en drie gewonden, op B een halve dode en 1,2 gewonden. A wint dus, en ook in geld blijft dat zo bij de verschillende schattingen die het boek vergelijkt.</p>
  <p>Wie van <b>gelijkheid</b> vertrekt, kijkt naar het risico per voertuig.</p>
  ${tabel(['', 'Berekening', 'Kans op een dode per voertuig'], [
    ['A', '2 / (24 000 × 365)', '2,3 per 10 miljoen'], ['B', '1 / (6 000 × 365)', '4,6 per 10 miljoen']])}
  <p>Wie over B rijdt, loopt dus dubbel zo veel risico. Vanuit gelijke bescherming kies je B. <b>Gezond verstand</b> geeft geen uitsluitsel, want de absolute cijfers wijzen naar A en de relatieve naar B. Een <b>beroepscode</b> of de deugdethiek wijst nog op iets anders. Misschien is dit een politieke keuze, en moet David de overheid goed inlichten en haar laten beslissen.</p>
  <h2>De reflectie</h2>
  <p>Het utilitaristische besluit is robuust, want het verandert niet als je andere geldwaarden neemt. Het gelijkheidsargument wordt zwakker als je het tot het uiterste volgt, omdat overal exact hetzelfde risico onhaalbaar is. Een minimum aan veiligheid voor iedereen is wel verdedigbaar. Je kan ook teruggaan naar stap 3 en goedkopere ingrepen zoeken, zoals verkeersborden op beide plaatsen.</p>`,
  ['Utilitarisme kijkt naar het totaal en kiest A.', 'Gelijke bescherming kijkt naar het risico per persoon en kiest B.', 'Andere opties: de overheid laten beslissen, of goedkopere ingrepen op beide plaatsen.', 'Leer vooral de redenering, en niet enkel de uitkomst.'],
  { nietles: 'Deze casus uit het handboek komt niet voor in de opnames. Misschien moet je hem zelfstandig studeren. Kijk op Toledo na of dat zo is.' });

pagina(5, 'gesprek', 'Het morele gesprek', 'Opname les 5, 56:44–1:09:03 · slides 5 · Ethics, Technology and Engineering, hfst. 5',
  'Een ziekenhuis heeft een ethische commissie en geen ethische expert, omdat een groep meer ziet dan één persoon. De meeste morele beslissingen neem je dus samen, ook met mensen die er anders over denken.',
  `<p>Verschillen verdwijnen niet altijd door harder na te denken. Je hebt de kritiek van anderen nodig om je eigen oordeel te verbeteren, zoals onderzoekers elkaars artikels nalezen. Twee filosofen beschrijven hoe zo’n gesprek tot een goed besluit kan leiden.</p>
  <p>Volgens <b>Jürgen Habermas</b> haalt een moreel oordeel zijn legitimiteit uit het gesprek zelf. Dat moet eerlijk en oprecht verlopen, met argumenten en zonder machtsspel.</p>
  <p><b>John Rawls</b> vraagt hoe mensen met verschillende levensvisies toch kunnen samenleven. Zijn antwoord is de <b>overlappende consensus</b>. Iedereen steunt hetzelfde besluit, maar elk vanuit eigen overtuigingen. Dat is geen compromis, want daarbij geeft iedereen iets op. Rawls vraagt wel dat je <b>publieke redenen</b> gebruikt, die ook voor anderen begrijpelijk en aanvaardbaar zijn. Een private reden overtuigt enkel wie je levensvisie al deelt.</p>
  <p>Zo’n gesprek vraagt dat je bereid bent om te leren en dat je een onderbouwde eigen positie hebt. Je hebt er dus eerlijkheid, openheid en bescheidenheid voor nodig. Dat zijn eigenschappen van personen. Een goede methode heeft dus goede mensen nodig, en daarmee kom je bij de deugd.</p>`,
  ['Habermas: legitimiteit ontstaat in een eerlijk gesprek met argumenten en zonder machtsspel.', 'Rawls: bij een overlappende consensus steunt ieder het besluit om eigen redenen. Een compromis is iets anders.', 'Publieke redenen zijn begrijpelijk en aanvaardbaar voor anderen, private redenen enkel binnen je eigen levensvisie.']);

const normwaarde = () => tekening(430, 116, 'De deugd ligt tussen norm en waarde. Ze maakt de norm eigen en de waarde concreet.',
  doos(4, 14, 120, 50, 'NORM', 'blauw', 'van buitenaf', 'vet') + doos(155, 14, 120, 50, 'DEUGD', 'groen', 'een houding', 'vet') + doos(306, 14, 120, 50, 'WAARDE', 'geel', 'een ideaal', 'vet') + pijl([[125, 39], [154, 39]]) + pijl([[305, 39], [276, 39]]) + label(106, 88, 'de deugd verinnerlijkt', 'as') + label(106, 104, 'de norm', 'as') + label(324, 88, 'de deugd maakt', 'as') + label(324, 104, 'de waarde concreet', 'as'));
pagina(5, 'waarom', 'Waarom opnieuw naar de deugd kijken', 'Opname les 5, 1:20:06–1:52:21 · slides 5 · Van Tongeren, deugdethiek (via slides en les)',
  'Stel dat je partner enkel trouw blijft omdat het zo afgesproken is. Het resultaat is hetzelfde, maar je had op een andere reden gehoopt. Paul van Tongeren laat zien dat de deugdethiek net dat ontbrekende stuk kan benoemen.',
  `<p>Van Tongeren geeft drie redenen om de deugd ernstig te nemen. De eerste is dat ze <b>normen en waarden verbindt</b>.</p>
  ${normwaarde()}
  <p>Een norm komt van buitenaf, is vaak negatief verwoord en trekt een grens. Ze wordt opgelegd en overtreding wordt bestraft. Een waarde is subjectiever en positief, maar vaak een ideaal dat weinig concreet is. Een deugd is een houding waarin je de norm verinnerlijkt en de waarde concreet maakt. Je leert haar door te oefenen en door naar voorbeelden te kijken.</p>
  <p>In de beroepsethiek gaat veel aandacht naar codes en commissies. Die zijn nodig, maar maken nog geen goede arts of ingenieur. Een goede professional doet met overtuiging waar het beroep voor dient.</p>
  <h2>Een weg in een pluralistische wereld</h2>
  <p>De tweede reden is het <b>pluralisme</b>. Veel levensvisies bestaan vandaag naast elkaar. Dat geeft vrijheid, maar ook de last om voortdurend te kiezen. De deugdethiek legt geen regel op die voor iedereen gelijk is. Ze laat je ook niet alleen, want je kan je spiegelen aan voorbeelden. Zo loopt ze tussen relativisme en universalisme door.</p>
  <h2>De vraag waarom je het zou willen</h2>
  <p>De derde reden is <b>morele motivatie</b>. Utilitarisme en deontologie zeggen wat je moet doen, maar niet waarom je het zou willen. De deugdethiek vertrekt van het verlangen om ten volle te worden wie je bent. Soms beperk je een verlangen om een dieper verlangen te volgen, wat een <b>therapie van de verlangens</b> heet. Op het einde wil je het goede vanzelf.</p>
  <p>Neem opnieuw de trouwe partner. De ene wil bedriegen, maar houdt zich aan de regel. De andere wil het gewoon niet. Beiden doen hetzelfde, maar volgens de deugdethiek is de tweede houding beter.</p>`,
  ['Reden 1: de deugd verinnerlijkt de norm en maakt de waarde concreet.', 'Reden 2: ze past bij pluralisme, tussen relativisme en universalisme, met voorbeelden als houvast.', 'Reden 3: ze verklaart morele motivatie, omdat ze vertrekt van ons verlangen.']);

pagina(5, 'praxis', 'Het leven als praxis', 'Opname les 6, 03:02–35:51 · slides 5 en 6 · Van Tongeren, deugdethiek (via slides en les)',
  'Wie een tafel maakt, is klaar als de tafel er staat, maar wie voetbalt om te spelen, wil net niet dat het voorbij is. Met dat onderscheid legt Aristoteles uit wat voor vraag de ethiek eigenlijk stelt.',
  `<p>Bij <b>poièsis</b>, maken, ligt het doel buiten de activiteit. Het gaat om het product. Bij <b>praxis</b> ligt het doel in de activiteit zelf. Je doet het goed als je de activiteit goed uitoefent, volgens haar eigen regels en criteria.</p>
  <p>Het zijn geen twee soorten handelingen, maar twee manieren om ernaar te kijken. Programmeren is poièsis als je naar de app kijkt, en praxis als je opgaat in het werk. Een timmerman kan plezier vinden in het vak, en een profvoetballer speelt ook voor het loon. Een deugd is de kwaliteit waarmee je een praxis uitstekend uitoefent.</p>
  <h2>De praxis die alles omvat</h2>
  <p>Alles wat je doet, heeft uiteindelijk zin omdat het deel is van je leven. Dat leven zelf heeft geen doel buiten zichzelf. Het is dus de <b>omvattende praxis</b>. Was het een productieproces, dan moest je alle doelen zo snel mogelijk afvinken, en was je daarna klaar.</p>
  <p>Een leven heeft wel eigen maatstaven. Ze zijn moeilijk te definiëren, maar je herkent ze als iemand zegt dat iets ‘geen leven’ is. Iets is moreel relevant als het bijdraagt aan het doel van het leven als geheel, of daar net tegenin gaat. De deugdethiek vraagt dus niet eerst ‘wat moet ik doen?’, maar ‘hoe moet ik leven?’.</p>
  <p>Dat is niet egoïstisch. Je leven speelt zich af in relaties, en slaagt pas als ook die goed zijn. Mensen komen tot bloei in een goede samenleving.</p>
  <h2>Drie vragen van Kant</h2>
  <p>Kant onderscheidde drie vragen, die samen neerkomen op de vraag wat het betekent mens te zijn. ‘Wat kan ik weten?’ hoort bij de kennisleer, ‘wat moet ik doen?’ bij de ethiek en ‘wat mag ik hopen?’ bij de godsdienstfilosofie. Ze hangen samen. Hoe je moet leven, hangt af van wat je kan weten en van wat je als doel van het leven ziet. Daarom loopt de ethiek in les 7 over in levensbeschouwing.</p>`,
  ['Bij poièsis ligt het doel buiten de activiteit, bij praxis erin.', 'Het zijn twee manieren om naar een handeling te kijken.', 'Het leven is de omvattende praxis, met eigen maatstaven en zonder doel daarbuiten.', 'De vraag wordt ‘hoe moet ik leven?’, en dat is niet egoïstisch omdat je leven uit relaties bestaat.']);

begrip(5, [
  ['De ethische cyclus', [
    ['Iemand bepaalt in stap 2 al welke optie de beste is. Wat loopt er mis?', 'Stap 2 is enkel analyse van stakeholders, waarden en feiten. Opties bedenk je in stap 3 en je beoordeelt ze pas in stap 4.'],
    ['Een arts kan maar één van twee patiënten redden. Is dat een moreel probleem of een moreel dilemma?', 'Volgens de definities van de slides een moreel dilemma. Welke keuze de arts ook maakt, er sterft iemand.'],
    ['Wat zijn de drie lagen van het breed reflexief evenwicht?', 'Je oordelen over de concrete situatie, de morele principes en de achterliggende theorieën. Je mag ze alle drie bijstellen tot ze samen passen.'],
    ['Waarom is de zwart-witstrategie meestal te arm?', 'Ze herleidt de keuze tot doen of niet doen. Een creatieve middenweg of overleg kan meer waarden tegelijk realiseren.']]],
  ['Gesprek en deugd', [
    ['Drie partijen steunen een verbod op een stof, de ene om gezondheid, de andere om de natuur en de derde om religieuze redenen. Hoe heet dat bij Rawls?', 'Een overlappende consensus. Ze staan achter hetzelfde besluit, elk om een eigen reden. Niemand levert iets in, dus het is geen compromis.'],
    ['Waarom volstaat een gedragscode niet om een goede ingenieur te zijn?', 'Een code legt normen van buitenaf op. Een goede ingenieur heeft die verinnerlijkt en wil ze ook waarmaken. Dat is een houding.'],
    ['Is gitaar spelen poièsis of praxis?', 'Dat hangt af van hoe je ernaar kijkt. Speel je om het spelen, dan is het praxis. Speel je om een opname te verkopen, dan bekijk je het als poièsis.'],
    ['Waarom is het leven volgens Van Tongeren een praxis en geen poièsis?', 'Omdat het geen product buiten zichzelf voortbrengt dat er de zin van is. Andere activiteiten krijgen net zin omdat ze deel zijn van het leven.']]]]);
