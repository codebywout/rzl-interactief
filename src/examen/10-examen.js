/* Examen · wat je moet kennen, de cases per theorie, oefenvragen en begrippen */
pagina(11, 'kennen', 'Wat je moet kennen', 'Opname les 2, 12:22–15:56 en 1:10:55 · opname les 6, 46:56',
  'Er staan veel teksten op Toledo, maar je hoeft ze niet allemaal vanbuiten te kennen. In les 2 gaf de docent aan hoe het examen eruitziet en wat erbij hoort.',
  `<p>Het examen telt <b>40 meerkeuzevragen</b> en heeft <b>geen giscorrectie</b>. Vul dus altijd iets in. Het gemiddelde lag vorig jaar rond 13 op 20. Lees op het examen zelf na of er meer dan één antwoord juist kan zijn.</p>
  ${tabel(['Leerstof', 'Hoe grondig'], [
    ['De slides en wat in de les gezegd is', 'Volledig'],
    ['De teksten op Toledo', 'De delen die uitleg geven bij wat in de les aan bod kwam'],
    ['De cases uit de les', 'In grote lijnen, en vanuit verschillende theorieën'],
    ['Van Tongeren, bij les 5, 6 en 8', 'Goed nalezen. De docent noemt ze min of meer een cursustekst.'],
    ['De nota’s bij les 7 tot 10', 'Als cursustekst. Bij Job hoort het artikel van Van Hecke.'],
    ['Het UNESCO-rapport en de volledige ACM-code', 'Niet vanbuiten'],
    ['Extra cases in het handboek', 'Niet extra studeren als ze niet in de les kwamen']])}
  <p>De casus over de twee kruispunten is een twijfelgeval. Ze komt niet voor in de opnames, maar misschien moet je ze zelfstandig studeren. Kijk dus na wat Toledo daarover zegt.</p>
  <h2>De rode draad</h2>
  <p>De tien lessen vormen één redenering. Verantwoordelijkheid (les 1) wordt vastgelegd in codes (les 2), maar die volstaan niet. Theorieën geven argumenten (les 3 en 4), en de ethische cyclus ordent ze (les 5). Dan rijst de vraag wie de persoon is die goed wil handelen (les 6), en waar die wil vandaan komt (les 7). De laatste lessen passen dat toe op het milieu (les 8), op onzekerheid (les 9) en op wat misloopt (les 10).</p>`,
  ['40 meerkeuzevragen zonder giscorrectie.', 'Slides en lessen volledig, teksten voor zover ze de les uitleggen.', 'Cases in grote lijnen, vanuit elke theorie.']);

pagina(11, 'cases', 'Cases vanuit elke theorie', 'Eigen toepassing · cases uit les 1 tot 4 en les 9',
  'Een examenvraag kan een case beschrijven en vragen wat een bepaalde theorie erover zegt. Je herkent het antwoord dan niet aan het oordeel, maar aan het soort reden dat gegeven wordt.',
  `${tabel(['Theorie', 'Woorden die erop wijzen'], [
    ['Utilitarisme', 'gevolgen, kosten en baten, totaal nut, grootste aantal'],
    ['Deontologie', 'regel voor iedereen, plicht, autonomie, louter als middel, inlichten'],
    ['Deugdethiek', 'houding, karakter, moed, eerlijkheid, juiste midden'],
    ['Zorgethiek', 'relatie, afhankelijkheid, kwetsbaarheid, noden']])}
  <p>Twee theorieën kunnen hetzelfde besluit nemen om een andere reden. Een utilitarist en een kantiaan kunnen allebei tegen de Pinto zijn. De eerste vindt dat de schade zwaarder weegt, en de tweede dat de kopers niet zelf konden kiezen.</p>
  <h2>De cases naast elkaar</h2>
  <p>De feiten komen uit de les. Waar de docent een case niet zelf met een theorie besprak, is de analyse een eigen toepassing.</p>
  ${tabel(['Case', 'Utilitarisme', 'Deontologie', 'Deugd en zorg'], [
    ['<b>Challenger</b>', 'De verwachte schade van een ramp woog zwaarder dan de kost van uitstel.', 'De bemanning wist niets en kon niet kiezen. ‘Lanceer bij twijfel’ kan je niet als regel willen.', 'De ingenieurs hadden moed, het management niet. De bemanning was volledig afhankelijk.'],
    ['<b>Ford Pinto</b>', 'De berekening is utilitaristisch. Een regelutilitarist kiest voor veilige auto’s.', 'Het gevaar verzwijgen is niet te veralgemenen, en gebruikt kopers louter als middel.', 'Er ontbrak eerlijkheid tegenover klanten die op Ford vertrouwden.'],
    ['<b>Boeing 737 MAX</b>', 'De besparing op training woog niet op tegen twee crashes.', 'Piloten en maatschappijen kregen de informatie niet.', 'Er was geen openheid voor waarschuwingen. Piloten en passagiers waren kwetsbaar.'],
    ['<b>LeMessurier</b>', 'Herstellen kost minder dan een instorting.', 'De gebruikers hebben er recht op dat het gevaar niet verzwegen wordt.', 'Moed, creativiteit en openheid voor kritiek.'],
    ['<b>IKEA</b>', 'Een boycot kan kinderen slechter af maken.', 'Een regel zonder uitzondering botst met de gevolgen (rigorisme).', 'Zorg voor kinderen met wie je een relatie hebt, met scholing en medische zorg.'],
    ['<b>mRNA-vaccins</b>', 'De gevolgen zijn niet te berekenen.', 'Geen regel zegt wanneer je van regels mag afwijken.', 'Verstandigheid van experts.']])}
  <h2>Overeenkomsten tussen de rampen</h2>
  <p>Bij de Challenger, de Pinto en de Boeing vind je telkens tijdsdruk, commerciële druk en waarschuwingen die niet gehoord werden. Met MacIntyre kan je zeggen dat externe goederen de interne verdrongen. Bij LeMessurier liep het anders, omdat de ingenieur de kritiek ernstig nam.</p>`,
  ['Kijk naar de reden en niet enkel naar het oordeel.', 'Utilitarisme telt gevolgen, Kant toetst de regel, deugdethiek kijkt naar de persoon, zorgethiek naar de relatie.', 'Terugkerend patroon: tijdsdruk, commerciële druk en genegeerde waarschuwingen.']);

deel(11, 'vragen', 'Oefenvragen', {
  bron: 'Eigen vragen, geen examenvragen',
  lead: 'Deze vragen lopen door alle lessen heen, zoals op het examen. Kies eerst zelf een antwoord en klik daarna pas op de vraag om de uitleg te zien.',
  bouw(root) {
    const mk = (v, opties, uitleg) => [`${v}${opties.map((o, i) => `<span class="optie">${'ABCD'[i]}. ${o}</span>`).join('')}`, `<p>${uitleg}</p>`];
    vragen(root, 'Verantwoordelijkheid en codes', [
      mk('Een ingenieur kon het gevolg van een ontwerpfout onmogelijk kennen. Wat volgt daaruit?', ['De ingenieur is laakbaar, want er is een causaal verband.', 'De ingenieur is niet laakbaar, want voorzienbaarheid ontbreekt.', 'De ingenieur handelde onder dwang.', 'Er is geen norm overtreden.'], 'B. Alle vier de voorwaarden moeten samen vervuld zijn. Over dwang of een norm zegt de vraag niets.'),
      mk('Welke uitspraak past bij technocratie?', ['Iedereen draagt enkel verantwoordelijkheid voor zijn eigen taak.', 'Gebruikers beslissen over de doelen.', 'Experten beslissen ook over het beleid.', 'Ingenieurs voeren enkel uit.'], 'C. Uitspraken A en D passen bij separatisme.'),
      mk('Wat zegt het Collingridge-dilemma?', ['Vroeg kan je bijsturen maar ken je de gevolgen niet, later is het omgekeerd.', 'Elke technologie heeft evenveel voordelen als nadelen.', 'Technologie is altijd neutraal.', 'Gevolgen zijn enkel voor experten te voorspellen.'], 'A. Het gaat om de spanning tussen kennis en invloed in de tijd.'),
      mk('Een vakvereniging schrijft enkel dat haar leden streven naar een veiligere wereld. Welke code is dat?', ['Corporate en disciplinair', 'Professioneel en aspirational', 'Professioneel en adviserend', 'Corporate en aspirational'], 'B. Ze komt van een vakvereniging en noemt enkel een ideaal.')]);
    vragen(root, 'Theorieën', [
      mk('Wat is het beste argument van Kant tegen de verkoop van de Pinto?', ['Er vielen te veel doden.', 'Ford maakte een rekenfout.', 'De kopers waren niet ingelicht en konden niet zelf kiezen.', 'De bestuurders van Ford misten moed.'], 'C. Het argument van A is utilitaristisch en dat van D komt uit de deugdethiek.'),
      mk('Welke uitspraak is relativistisch?', ['Culturen denken anders over eerlijkheid.', 'Omdat culturen verschillen, is elke moraal evenveel waard.', 'De omstandigheden spelen mee in een oordeel.', 'Normen kunnen botsen.'], 'B. Pas de stap naar gelijkwaardigheid maakt het tot relativisme.'),
      mk('Wat onderscheidt Mill van Bentham?', ['Mill verwerpt het nutsprincipe.', 'Mill kijkt enkel naar regels.', 'Mill onderscheidt soorten genot naar kwaliteit.', 'Mill vertrekt van de plicht.'], 'C. Mill voegt ook het no-harm-principe toe.'),
      mk('Welke uitspraak over de middenweg van Aristoteles klopt?', ['Het is het gemiddelde van twee uitersten.', 'Hij is voor iedereen gelijk.', 'Je hebt praktische wijsheid nodig om hem te vinden.', 'Hij is aangeboren.'], 'C. Het midden hangt af van persoon en situatie.'),
      mk('Een leverancier hangt volledig van jou af. Een collega zegt dat je hem daarom niet zomaar kan laten vallen. Welke theorie hoor je?', ['Utilitarisme', 'Deontologie', 'Deugdethiek', 'Zorgethiek'], 'D. De reden is de relatie en de afhankelijkheid.')]);
    vragen(root, 'Cyclus en deugd', [
      mk('Wat hoort in de analysefase van de ethische cyclus?', ['De beste optie kiezen', 'Stakeholders, waarden en feiten in kaart brengen', 'De theorieën toepassen', 'Een breed reflexief evenwicht zoeken'], 'B. Opties bedenken, evalueren en reflecteren komen later.'),
      mk('Wat is een overlappende consensus?', ['Iedereen geeft iets op.', 'De meerderheid beslist.', 'Iedereen steunt het besluit om eigen redenen.', 'Iedereen deelt dezelfde levensvisie.'], 'C. A beschrijft een compromis.'),
      mk('Wat is volgens Augustinus de oorsprong van kwaad?', ['Een gebrek aan kennis', 'Een bewuste keuze van de vrije wil tegen het goede', 'Slechte wetten', 'Een teveel aan gevoelens'], 'B. A is de visie van de klassieke oudheid.'),
      mk('Een schadevergoeding is voor iedereen even hoog als de schade. Welke rechtvaardigheid is dat?', ['Algemene', 'Distributieve', 'Retributieve', 'Theologale'], 'C. Ze herstelt de schade mathematisch, los van de persoon.')]);
    vragen(root, 'Levensbeschouwing, milieu en omgaan met fouten', [
      mk('Waarom is God als verklaring theologisch een probleem?', ['Omdat de wetenschap God weerlegd heeft', 'Omdat zo’n God binnen ons denken past en niet meer transcendent is', 'Omdat de Bijbel geen verhalen bevat', 'Omdat geloof geen waarheidsclaim kent'], 'B. De kritiek vanuit de wetenschap is dat God niet nodig is, en dat is iets anders dan weerlegd.'),
      mk('Wat is de kritiek op het antropocentrische argument voor milieuzorg?', ['Het geeft dieren te veel rechten.', 'Het verbiedt alle technologie.', 'Het herleidt de natuur tot een middel voor de mens.', 'Het negeert toekomstige generaties.'], 'C. Toekomstige generaties horen net wel bij dit argument.'),
      mk('Wat onderscheidt prudentia van astutia?', ['Prudentia is een karakterdeugd.', 'Prudentia is op het moreel goede gericht.', 'Prudentia vermijdt elk risico.', 'Prudentia gaat over theorie.'], 'B. Sluwheid zoekt enkel het resultaat. Prudentia is een intellectuele deugd en is op handelen gericht.'),
      mk('Welke uitspraak over caritas klopt?', ['Ze is een gevoel van sympathie.', 'Ze is universeel, maar niet egalitair.', 'Ze geldt enkel voor gelovigen onder elkaar.', 'Ze vervangt de verstandigheid.'], 'B. Niemand valt erbuiten, maar je mag meer zorg dragen voor wie dichtbij is.'),
      mk('Wat hebben de satan, de vrienden en Job gemeen?', ['Ze vinden Job schuldig.', 'Ze spreken tot God.', 'Ze gaan uit van daad en gevolg.', 'Ze aanvaarden het lijden.'], 'C. Ze trekken er elk een ander besluit uit. God gaat er in de toespraken niet op in.'),
      mk('Wat is vergeven volgens de les?', ['Het onrecht goedkeuren', 'Afzien van wraak en de wrok willen loslaten', 'Vergeten wat er gebeurd is', 'De dader vrijspreken'], 'B. De andere drie worden uitdrukkelijk van vergeving onderscheiden.')]);
  },
});

deel(11, 'begrippen', 'Begrippenlijst', {
  bron: 'Alle lessen',
  lead: 'Dit zijn de vaktermen van de cursus in één zin, met de les waar je de uitleg vindt. Dek de rechterkolom af om jezelf te testen.',
  bouw(root) {
    const g = [
      ['Mensen en hun kernidee', [
        ['Collingridge', 'Vroeg kan je bijsturen zonder kennis, later heb je kennis maar weinig invloed.', 1], ['Bentham', 'Het grootste geluk voor het grootste aantal, in een morele balans.', 3], ['Mill', 'Kwaliteit van genot en het no-harm-principe.', 3], ['Kant', 'De categorische imperatief, uit plicht en autonomie.', 4], ['Ross', 'Normen gelden op het eerste gezicht, en bij een botsing gaat er één voor.', 4], ['Aristoteles', 'Deugd, middenweg, eudaimonia en praktische wijsheid.', 4], ['Gilligan', 'Moraal ontstaat in relaties.', 4], ['Habermas', 'Legitimiteit door een eerlijk gesprek.', 5], ['Rawls', 'Overlappende consensus en publieke redenen.', 5], ['Van Tongeren', 'Drie redenen voor deugdethiek, en matigheid als grond voor milieuzorg.', 5], ['Ambrosius', 'Gaf de kardinale deugden hun naam.', 6], ['Augustinus', 'De vrije wil, en de goede wil als genade.', 6], ['Thomas van Aquino', 'Verbindt Aristoteles met het christendom. Theologale deugden, prudentia en caritas.', 6], ['Verhack', 'Transcendentie als gegevenheid.', 7], ['Franciscus (paus)', 'Laudato si’ en integrale ecologie.', 8], ['Camus', 'Het leven is absurd, en liefde is het antwoord.', 7], ['MacIntyre', 'Praktijk, interne en externe goederen.', 9], ['Bergen en Robaey', 'Ontwerpen in onzekerheid.', 9], ['Griswold', 'Vergeving en haar voorwaarden.', 10]]],
      ['Begrippen', [
        ['Laakbaar', 'Aan te rekenen: fout, causaal verband, voorzienbaarheid en vrijheid van handelen.', 1], ['Separatisme', 'Ieder is enkel verantwoordelijk voor zijn eigen deel.', 1], ['Technocratie', 'Experten beslissen over het beleid.', 1], ['Aspirational', 'Een code die enkel waarden en idealen noemt.', 2], ['Window-dressing', 'Een code die vooral dient om er goed uit te zien.', 2], ['Descriptief', 'Beschrijvend, waar of onwaar.', 3], ['Normatief', 'Beoordelend, met argumenten.', 3], ['Intrinsieke waarde', 'Goed op zich.', 3], ['Regelutilitarisme', 'Beoordeelt het nut van een regel die iedereen volgt.', 3], ['Rigorisme', 'Een regel zonder uitzondering toepassen.', 4], ['Eudaimonia', 'Een vervuld leven waarin je je mogelijkheden ontwikkelt.', 4], ['Moreel dilemma', 'Kiezen tussen twee kwaden.', 5], ['Breed reflexief evenwicht', 'Oordelen, principes en theorieën op elkaar afstemmen.', 5], ['Poièsis', 'Het doel ligt buiten de activiteit.', 5], ['Praxis', 'Het doel ligt in de activiteit zelf.', 5], ['Distributieve rechtvaardigheid', 'Proportioneel verdelen naar verdienste.', 6], ['Retributieve rechtvaardigheid', 'Schade mathematisch herstellen.', 6], ['Genade', 'Een geschenk van God, zoals de goede wil bij Augustinus.', 6], ['Transcendentie', 'Een werkelijkheid die het menselijke bestaan overstijgt.', 7], ['Erfzonde', 'Augustinus’ verklaring waarom alle mensen soms tegen het goede kiezen.', 6], ['Immanentie', 'Wat binnen de waarneembare wereld ligt.', 7], ['Theïsme', 'Hier: het moderne beeld van God als eerste oorzaak.', 7], ['Monolatrie', 'Eén god vereren zonder andere te ontkennen.', 7], ['Negatieve theologie', 'Zeggen wat God niet is.', 7], ['Antropocentrisme', 'De mens staat centraal, de natuur is een middel.', 8], ['Biocentrisme', 'De natuur heeft een intrinsieke waarde.', 8], ['Integrale ecologie', 'Milieu en sociale rechtvaardigheid horen samen.', 8], ['Docilitas', 'De bereidheid om te leren.', 9], ['Memoria', 'De waarde van ervaring erkennen.', 9], ['Astutia', 'Sluwheid, enkel gericht op resultaat.', 9], ['Forma virtutum', 'De liefde als vorm van alle deugden.', 9], ['Daad en gevolg', 'Het idee dat goed beloond en kwaad bestraft wordt.', 10], ['Wrok', 'Blijvende verontwaardiging over onrecht.', 10], ['Gulden regel', 'Behandel anderen zoals je zelf behandeld wil worden.', 10]]]];
    g.forEach(([t, l]) => tekst(root, `<h2>${t}</h2>${tabel(['Term', 'Betekenis', 'Les'], l.map(([a, b, c]) => [`<b>${a}</b>`, b, `<a href="#${delenVan(c)[0].id}">${c}</a>`]))}`));
  },
});
