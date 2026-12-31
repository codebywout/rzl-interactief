/* Geraamte van de site: menu met lessen, navigatie op de hash (#l2-codes). */
const COURSE = [
  [1, 'Verantwoordelijkheid', 'Les 1'], [2, 'Gedragscodes en normen', 'Les 2'], [3, 'Begrippen en utilitarisme', 'Les 3'],
  [4, 'Plicht, deugd en zorg', 'Les 4'], [5, 'Ethische cyclus en deugdethiek', 'Les 5'], [6, 'De deugd en de deugden', 'Les 6'],
  [7, 'Godsgeloof', 'Les 7'], [8, 'Matigheid, milieu en schepping', 'Les 8'], [9, 'Verstandigheid, nederigheid en liefde', 'Les 9'],
  [10, 'Lijden en vergeving', 'Les 10'], [11, 'Leerstof, cases en oefenvragen', 'Examen'],
];
const LESSEN = 10;
const $ = (s, r = document) => r.querySelector(s);
const add = (root, html) => { root.insertAdjacentHTML('beforeend', html); return root.lastElementChild; };
const ico = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONEN[n]}"/></svg>`;

/* { id, zitting, nr, titel, tabs: [{ id, titel, bouw(root) }] }
   bouw mag een functie teruggeven die bij het verlaten van het tabblad loopt (timers stoppen). */
const opgaven = [];
const registerOpgave = o => { opgaven.push(o); opgaven.sort((a, b) => a.zitting - b.zitting || a.nr - b.nr); };

const aantal = (n, een, meer) => `${n} ${n === 1 ? een : meer}`;
/* Een kompas als logo */
const MERK = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="6" fill="#0f6cbd"/><circle cx="16" cy="16" r="10" fill="none" stroke="#fff" stroke-width="2"/><path d="M20.500 11.500L17.800 17.800L11.500 20.500L14.200 14.200Z" fill="#fff"/></svg>';

const App = {
  init() {
    const menu = $('#menu'), knop = $('#menuknop'), doek = $('#doek');
    this.menu = open => { menu.classList.toggle('open', open); doek.hidden = !open; knop.setAttribute('aria-expanded', open); };
    knop.innerHTML = ico('menu');
    knop.addEventListener('click', () => this.menu(!menu.classList.contains('open')));
    doek.addEventListener('click', () => this.menu(false));
    menu.addEventListener('click', e => { if (e.target.closest('a')) this.menu(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape') this.menu(false); });
    $('.skip').addEventListener('click', e => { e.preventDefault(); $('#app').focus(); });
    Zoekbalk.init();
    addEventListener('hashchange', () => this.toon());
    this.toon();
  },
  /* Vinkje bij elk deel dat klaar is, en per les hoeveel */
  voortgang() {
    document.querySelectorAll('#menu a[data-d]').forEach(a => { const k = Klaar.is(a.hash.slice(1)); $('.nr', a).innerHTML = k ? `${ico('klaar')}<span class="onzichtbaar">klaar</span>` : a.dataset.d; });
    document.querySelectorAll('#menu [data-m]').forEach(s => { const l = opgaven.filter(o => o.zitting === +s.dataset.m), k = l.filter(o => Klaar.is(o.id)).length; s.textContent = k ? `${k} / ${l.length}` : ''; s.title = `${k} van ${l.length} delen klaar`; });
  },
  toon() {
    const menu = $('#menu');
    const [oid, tid] = location.hash.slice(1).split('/');
    const o = opgaven.find(x => x.id === oid) || opgaven[0], tab = o.tabs.find(t => t.id === tid) || o.tabs[0];
    this.opruimen?.(); this.hier = `${o.id}/${tab.id}`;
    document.title = `${o.titel} · RZL`;
    $('#titel').textContent = o.titel;
    $('#menu').innerHTML = `<a class="merk" href="#${opgaven[0].id}">${MERK}<span><b>RZL</b>Ingenieurswetenschappen</span></a>`
      + COURSE.filter(([n]) => opgaven.some(x => x.zitting === n)).map(([n, t, naam]) => `${n === 1 ? '<p>Leerstof</p>' : n === 11 ? '<p>Oefenen</p>' : ''}<details${n === o.zitting ? ' open' : ''}><summary><b>${naam}<span data-m="${n}"></span></b>${t}</summary>` + opgaven.filter(x => x.zitting === n).map(x => `<a href="#${x.id}" data-d="${n <= LESSEN ? `${n}.${x.nr}` : x.nr}"${x === o ? ' aria-current="page"' : ''}><span class="nr">${n <= LESSEN ? `${n}.${x.nr}` : x.nr}</span><span>${x.titel}${x.nietles ? ' <small>zelfstudie</small>' : ''}</span></a>`).join('') + '</details>').join('');
    this.voortgang();
    menu.querySelector('details[open]')?.scrollIntoView({ block: 'nearest' });
    const app = $('#app');
    app.innerHTML = '<div class="blad"></div>'; app.scrollTop = 0;
    this.opruimen = tab.bouw(app.firstElementChild);
    Zoekbalk.land();
  },
};
