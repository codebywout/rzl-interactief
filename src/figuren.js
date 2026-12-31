/* Figuren: vakken, pijlen en labels. Zelf getekend, hoogstens 430 breed. */
/* Hou b op hoogstens 430, dan blijft de tekst leesbaar op 390 pixels. */
const tekening = (b, h, aria, inhoud, schaal = 1.2) => `<svg class="beeld teken" style="max-width:${Math.round(b * schaal)}px" viewBox="0 0 ${b} ${h}" role="img" aria-label="${aria}">${inhoud}</svg>`;
const label = (x, y, t, k = '') => `<text class="${k}" x="${x}" y="${y}">${t}</text>`;
/* Vak met een tekst en eventueel een kleine tweede regel. k: '' | 'blauw' | 'groen' | 'geel' | 'leeg' */
const doos = (x, y, w, h, t = '', k = '', o = '', tk = '') => `<rect class="${k}" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>${t === '' ? '' : label(x + w / 2, y + h / 2 - (o ? 8 : 0), t, tk)}${o ? label(x + w / 2, y + h / 2 + 10, o, 'as') : ''}`;
/* Pijl door de punten [x, y], met de kop op het laatste */
function pijl(punten, k = '') {
  const [x, y] = punten.at(-1), [a, b] = punten.at(-2), l = Math.hypot(x - a, y - b), u = (x - a) / l, v = (y - b) / l, f = n => +n.toFixed(1), q = [f(x - 7 * u), f(y - 7 * v)];
  return `<path class="${k}" d="M${[...punten.slice(0, -1), q].map(p => p.join(' ')).join('L')}"/><path class="punt ${k}" d="M${x} ${y}L${f(x - 9 * u - 5 * v)} ${f(y - 9 * v + 5 * u)}L${f(x - 9 * u + 5 * v)} ${f(y - 9 * v - 5 * u)}Z"/>`;
}
