/* Bouwstenen van de cursus: elke les bestaat uit delen die je na elkaar leest. */
const lesNaam = l => COURSE.find(c => c[0] === l)[2], delenVan = l => opgaven.filter(o => o.zitting === l);
/* Welke delen zijn klaar? Dat staat enkel in deze browser. */
const Klaar = (() => {
  const S = 'rzl-klaar'; let set; try { set = new Set(JSON.parse(localStorage.getItem(S)) || []); } catch { set = new Set(); }
  return { is: id => set.has(id), zet(id, aan) { set[aan ? 'add' : 'delete'](id); try { localStorage.setItem(S, JSON.stringify([...set])); } catch { /* opslag geblokkeerd: enkel deze keer */ } App.voortgang(); } };
})();
/* Eén deel van een les. bron = plaats in de opname, de slides en de tekst. nietles = uitleg bij een deel dat niet in de les zit.
   De delen krijgen hun nummer in de volgorde waarin ze staan. */
function deel(les, id, titel, { lead, bron, nietles, bouw }) {
  const sleutel = `${les <= LESSEN ? `l${les}` : 'examen'}-${id}`, nr = delenVan(les).length + 1;
  registerOpgave({
    nietles: !!nietles, id: sleutel, zitting: les, nr, titel,
    tabs: [{
      id: 'uitleg', titel: 'Uitleg', bouw(root) {
        const i = opgaven.findIndex(o => o.id === sleutel);
        root.classList.add('handboek', 'boek', 'doorlopend');
        add(root, `<header class="begin"><p class="zacht">${les <= LESSEN ? `Les ${les} · ${COURSE.find(c => c[0] === les)[1]}` : 'Examen'}</p><h2 class="kop">${les <= LESSEN ? `<span>${les}.${nr}</span> ` : ''}${titel}</h2>${bron ? `<p class="zacht bron">${bron}</p>` : ''}<p class="lead">${lead}</p>${nietles ? `<p class="nietdeel"><b>Zelfstudie.</b> ${nietles}</p>` : ''}</header>`);
        bouw(root);
        const knop = (o, kant) => o ? `<a class="${kant}" href="#${o.id}"><small>${kant === 'vorige' ? 'Vorige' : 'Volgende'}${o.zitting === les ? '' : ` · ${lesNaam(o.zitting).toLowerCase()}`}</small><b>${o.titel}</b></a>` : '<span></span>';
        const af = add(root, '<div class="afronden"><button type="button"></button></div>').firstChild, vers = () => { const k = Klaar.is(sleutel); af.innerHTML = k ? `${ico('klaar')}Klaar` : 'Markeer als klaar'; af.setAttribute('aria-pressed', k); };
        af.addEventListener('click', () => { Klaar.zet(sleutel, !Klaar.is(sleutel)); vers(); }); vers();
        const nav = add(root, `<nav class="blader" aria-label="Vorig en volgend deel">${knop(opgaven[i - 1], 'vorige')}${knop(opgaven[i + 1], 'volgende')}</nav>`);
        nav.querySelector('.volgende')?.addEventListener('click', () => Klaar.zet(sleutel, true));
      },
    }],
  });
}
/* Lopende tekst, zonder kaart */
const tekst = (root, html) => add(root, `<section class="prose">${html}</section>`);
/* Kader voor een definitie of waarschuwing. soort: '' | 'let' */
const kader = (naam, html, soort = '') => `<div class="kader ${soort}"><b>${naam}</b><p>${html}</p></div>`;
/* De kern van een deel: altijd in dezelfde vorm, zodat je ze snel terugvindt */
const kern = (root, punten) => add(root, `<section class="kern"><h2>Te onthouden</h2><ul>${punten.map(p => `<li>${p}</li>`).join('')}</ul></section>`);
/* Een gewone pagina: doorlopende tekst en daarna de kern. extra kan { nietles } zijn. */
const pagina = (les, id, titel, bron, lead, html, punten, extra = {}) => deel(les, id, titel, { bron, lead, ...extra, bouw(root) { tekst(root, html); kern(root, punten); } });
/* De herhaling op het einde van een les. groepen: [[titel, [[vraag, antwoord], …]], …] */
const begrip = (les, groepen) => deel(les, 'begrip', 'Begrip toetsen', {
  bron: `Herhaling van les ${les} · eigen vragen`,
  lead: `Met deze vragen ga je na of je les ${les} zonder hulp kan uitleggen. Beantwoord elke vraag eerst zelf, en klik ze pas daarna open.`,
  bouw(root) { groepen.forEach(([t, l]) => vragen(root, t, l.map(([v, a]) => [v, `<p>${a}</p>`]))); },
});
/* De kaart van moreel handelen uit les 3 en 4. nu = welke theorieën al ingevuld zijn */
function handelkaart(nu = []) {
  const kol = [['SUBJECT', 'wie handelt', 'deugden', 'deugdethiek'], ['HANDELING', 'wat je doet', 'normen', 'deontologie'], ['GEVOLGEN', 'bedoeld of niet', 'waarden', 'utilitarisme']], zorg = nu.includes('zorgethiek');
  return tekening(430, zorg ? 208 : nu.length ? 166 : 118, `Kaart van moreel handelen. ${kol.map(k => `Bij ${k[0].toLowerCase()} horen ${k[2]}${nu.includes(k[3]) ? `, bekeken door de ${k[3]}` : ''}`).join('. ')}.${zorg ? ' De zorgethiek kijkt naar de relaties waarbinnen dat gebeurt.' : ''}`,
    kol.map(([t, o, b, th], i) => { const x = 4 + i * 146; return doos(x, 4, 130, 48, t, 'blauw', o, 'vet') + (i < 2 ? pijl([[x + 131, 28], [x + 145, 28]]) : '') + `<path class="stip" d="M${x + 65} 53V73"/>` + doos(x, 74, 130, 34, b) + (nu.includes(th) ? `<path class="stip" d="M${x + 65} 109V125"/>` + doos(x, 126, 130, 34, th, 'groen') : ''); }).join('')
    + (zorg ? doos(4, 172, 422, 32, 'zorgethiek: de relaties met anderen', 'geel') : ''));
}
/* Een deugd tussen tekort en teveel */
const middenfiguur = rijen => tekening(430, 24 + rijen.length * 42, `Deugden tussen een tekort en een teveel: ${rijen.map(r => r.join(', ')).join('; ')}`,
  ['tekort', 'deugd', 'teveel'].map((t, i) => label(69 + i * 146, 10, t, 'as')).join('') + rijen.map((r, y) => r.map((t, i) => doos(4 + i * 146, 22 + y * 42, 130, 32, t, i === 1 ? 'groen' : '') + (i < 2 ? `<path d="M${134 + i * 146} ${38 + y * 42}h16"/>` : '')).join('')).join(''));
