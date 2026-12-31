/* Gedeelde bouwstenen: tabellen en vragen. */
const tabel = (kop, rijen, { cls = '', rij = () => '' } = {}) => `<div class="schuif"><table class="${cls}">${kop ? `<tr>${kop.map(k => `<th scope="col">${k}</th>`).join('')}</tr>` : ''}${rijen.map((r, i) => `<tr class="${rij(i)}">${r.map(c => Array.isArray(c) ? `<td class="${c[1]}">${c[0]}</td>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
const vak = (root, titel, html) => add(root, `<section class="vak">${titel ? `<h2>${titel}</h2>` : ''}${html}</section>`);

/* Vragen met een uitklapbaar antwoord */
const vragen = (root, titel, lijst, intro = '') => vak(root, titel, `${intro ? `<p>${intro}</p>` : ''}${lijst.map(([v, a]) => `<details><summary>${v}</summary><div class="antwoord">${a}</div></details>`).join('')}`);
