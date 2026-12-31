/* Zoekbalk rechtsboven. Bij het eerste gebruik bouwen we alle pagina's één keer buiten beeld en lezen we hun tekst.
   Zo klopt de index altijd met de site, zonder apart bestand. Een pagina is verdeeld in stukken: één per tussentitel, kader of antwoord. */
const Zoekbalk = (() => {
  /* Een ander woord voor hetzelfde begrip vind je ook */
  const OOK = { phronesis: 'verstandigheid', prudentia: 'verstandigheid', caritas: 'liefde', temperantia: 'matigheid', matiging: 'matigheid', plichtethiek: 'deontologie', kantianisme: 'deontologie', consequentialisme: 'utilitarisme', nut: 'utilitarisme', geluk: 'eudaimonia', humility: 'nederigheid', whistleblower: 'klokkenluider', accountability: 'passieve', compromis: 'consensus', temperance: 'matigheid', corona: 'covid', vaccin: 'mrna', dieselgate: 'volkswagen', vergiffenis: 'vergeving', wraak: 'wrok' };
  const veilig = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`), letter = c => /[a-z0-9α-ω]/.test(c || '');
  /* Eén teken blijft één teken, zodat plaatsen in de gewone en de gevouwen tekst gelijk zijn */
  const vouw = s => s.replace(/[^a-z0-9 ]/g, c => /[-–—‑/]/.test(c) ? ' ' : /[’‘`]/.test(c) ? "'" : (c.normalize('NFKD')[0].toLowerCase()));

  /* Leest een pagina: [{ kop, tekst, el, dicht, kader, plek }]. Met plaatsen = true weet je van elk teken in welke tekstknoop het staat. */
  function lees(root, plaatsen) {
    const uit = [], nieuw = (el, kop = '', extra = {}) => { const s = { kop, tekst: '', el, plek: [], ...extra }; uit.push(s); return s; };
    let nu = nieuw(root), los = '';
    const schrijf = k => {
      const t = k.data;
      for (let i = 0; i < t.length; i++) {
        const c = /\s/.test(t[i]) ? ' ' : t[i], eind = nu.tekst.at(-1);
        if (c !== ' ' && nu.tekst && eind !== ' ' && (los === 'blok' || los === 'span' && letter(vouw(c)) && letter(vouw(eind)))) { nu.tekst += ' '; if (plaatsen) nu.plek.push(null); }
        if (c === ' ' && (!nu.tekst || nu.tekst.at(-1) === ' ')) continue;
        nu.tekst += c; if (plaatsen) nu.plek.push([k, i]); if (c !== ' ') los = '';
      }
    };
    const loop = e => {
      for (const k of e.childNodes) {
        if (k.nodeType === 3) { schrijf(k); continue; }
        if (k.nodeType !== 1 || k.matches('svg,canvas,.nietles,button,select,output,script,.speler,.blader,.begin>.zacht,.onzicht,[hidden],[aria-hidden=true]')) continue;
        const naam = k.textContent.replace(/\s+/g, ' ').trim();
        if (k.matches('h2,h3')) { nu = nieuw(k, naam); los = ''; continue; }
        const kop = k.matches('.kader') ? $(':scope>b', k) : k.matches('details') ? $(':scope>summary', k) : null;
        if (kop) { const terug = nu; nu = nieuw(k, kop.textContent.replace(/\s+/g, ' ').trim(), { dicht: k.matches('details'), kader: k.matches('.kader') }); los = ''; loop({ childNodes: [...k.childNodes].filter(x => x !== kop) }); nu = terug; los = 'blok'; continue; }
        const soort = /^(B|I|EM|STRONG|SUB|SUP|CODE|A|SMALL|VAR|MARK)$/.test(k.tagName) ? '' : k.tagName === 'SPAN' ? 'span' : 'blok';
        if (soort) los = los === 'blok' ? los : soort; loop(k); if (soort) los = los === 'blok' ? los : soort;
      }
    };
    loop(root); return uit;
  }

  /* Plaatsen waar een woord begint. Lange woorden mogen ook middenin een samenstelling staan (boom in zoekboom). */
  function plaatsenVan(t, woord) {
    const r = []; let i = -1;
    while ((i = t.indexOf(woord, i + 1)) >= 0 && r.length < 40) {
      const begin = !letter(t[i - 1]) || !letter(woord[0]), eind = !letter(t[i + woord.length]);
      if (begin ? woord.length > 1 || eind : woord.length > 3) r.push([i, woord.length, begin ? eind ? 1 : .8 : .4]);
    }
    return r;
  }
  const treffers = (t, w) => w.flatMap(x => plaatsenVan(t, x)), best = (t, w) => Math.max(0, ...treffers(t, w).map(p => p[2]));
  const woordenVan = v => [...new Set(vouw(v.toLowerCase()).split(' ').filter(Boolean))].map(w => OOK[w] ? [w, OOK[w]] : [w]);

  let index, klaar = false, doel = null, lijst = [], actief = -1;
  function maakIndex() {
    if (index) return; index = [];
    const alle = opgaven.flatMap(o => o.tabs.map(t => [o, t]));
    const stap = () => {
      const t0 = performance.now();
      while (alle.length && performance.now() - t0 < 12) {
        const [o, t] = alle.shift(), root = document.createElement('div'), c = COURSE.find(x => x[0] === o.zitting);
        try { t.bouw(root)?.(); } catch { /* wat er al staat, volstaat */ }
        const titel = o.tabs.length > 1 ? `${o.titel}: ${t.titel}` : o.titel, plaats = c[2] || c[1];
        index.push({ hash: `${o.id}/${t.id}`, titel, plaats, vt: vouw(titel), vp: vouw(`${plaats} ${c[1]} ${$('.begin>.zacht', root)?.textContent || ''}`), stukken: lees(root).map(({ kop, tekst, dicht, kader }) => ({ kop, tekst, dicht, kader, vk: vouw(kop), v: vouw(tekst) })) });
      }
      if (alle.length) setTimeout(stap); else { klaar = true; zoek(); }
    };
    setTimeout(stap);
  }

  function vind(vraag) {
    const w = woordenVan(vraag), zin = w.map(x => x[0]).join(' '), uit = [];
    for (const p of index) {
      const inTitel = w.map(x => best(p.vt, x)), inPlaats = w.map(x => best(p.vp, x)), r = [];
      if (w.every((_, i) => inTitel[i] || inPlaats[i])) r.push({ p, i: 0, s: p.stukken.find(s => s.tekst && !s.dicht) || p.stukken[0], score: 5 + inTitel.reduce((a, x) => a + 14 * x, 0) / w.length + (p.vt === zin ? 6 : 0) });
      p.stukken.forEach((s, i) => {
        let score = 0, hier = 0;
        for (let k = 0; k < w.length; k++) {
          const a = best(s.vk, w[k]), b = best(s.v, w[k]); if (!a && !b && !inTitel[k]) return;
          hier += !!(a || b); score += 8 * a + 2 * b + 3 * inTitel[k];
        }
        if (!hier || !i && r.length) return;
        r.push({ p, i, s, score: score / w.length + (w.length > 1 && (s.v.includes(zin) || s.vk.includes(zin)) ? 4 : 0) + (s.kader && w.every(x => best(s.vk, x)) ? 6 : 0) + (s.vk === zin ? 3 : 0) + Math.min(5, treffers(s.v, w.flat()).length) * .3 - (s.dicht ? 2 : 0) });
      });
      uit.push(...r.sort((a, b) => b.score - a.score).slice(0, 3));
    }
    return uit.sort((a, b) => b.score - a.score).slice(0, 40);
  }

  const merk = (t, w) => {
    const p = treffers(vouw(t), w).sort((a, b) => a[0] - b[0] || b[1] - a[1]); let r = '', i = 0;
    for (const [a, n] of p) { if (a < i) continue; r += `${veilig(t.slice(i, a))}<mark>${veilig(t.slice(a, a + n))}</mark>`; i = a + n; }
    return r + veilig(t.slice(i));
  };
  function stukje(s, w) {
    if (s.dicht) return 'Staat in een antwoord dat openklapt.';
    const a = treffers(s.v, w).sort((x, y) => y[2] - x[2] || x[0] - y[0])[0]?.[0] ?? 0;
    let van = a < 50 ? 0 : s.tekst.indexOf(' ', a - 45) + 1; if (van > a) van = a;
    return (van ? '… ' : '') + merk(s.tekst.slice(van, van + 170), w);
  }

  let el, veld, vak, opties;
  const toonVak = aan => { vak.hidden = !aan; veld.setAttribute('aria-expanded', aan); };
  function kies(n) {
    actief = n; opties.querySelectorAll('a').forEach((a, i) => { a.setAttribute('aria-selected', i === n); if (i === n) a.scrollIntoView({ block: 'nearest' }); });
    if (n < 0) veld.removeAttribute('aria-activedescendant'); else veld.setAttribute('aria-activedescendant', `treffer${n}`);
  }
  function zoek() {
    const vraag = veld.value.trim(), w = woordenVan(vraag), alles = w.flat(), stand = $('p', vak);
    lijst = []; opties.innerHTML = ''; kies(-1);
    if (!w.length) return toonVak(false);
    toonVak(true); vak.scrollTop = 0;
    if (!klaar) { stand.textContent = 'Zoeken …'; return; }
    lijst = vind(vraag);
    stand.textContent = !lijst.length ? `Niets gevonden voor ‘${vraag}’. Probeer één woord, of een ander woord.` : lijst.length === 40 ? 'De 40 beste resultaten' : aantal(lijst.length, 'resultaat', 'resultaten');
    opties.innerHTML = lijst.map(({ p, i, s }, n) => `<a role="option" id="treffer${n}" aria-selected="false" tabindex="-1" href="#${p.hash}" data-n="${n}"><b>${merk(i && s.kop || p.titel, alles)}</b><span>${stukje(s, alles)}</span><small>${p.plaats}${i && s.kop ? ` · ${veilig(p.titel)}` : ''}</small></a>`).join('');
    kies(lijst.length ? 0 : -1);
  }
  const sluit = () => { el.classList.remove('open'); toonVak(false); };
  const open = () => { el.classList.add('open'); maakIndex(); veld.focus(); veld.select(); };
  function ga(n) {
    const { p, i, s } = lijst[n]; doel = { hash: p.hash, i, kop: s.kop, woorden: woordenVan(veld.value).flat() };
    sluit(); veld.blur();
    if (App.hier === p.hash) land(); else location.hash = p.hash;
  }
  const wis = () => window.CSS?.highlights?.delete('zoek');

  /* Na het openen van een resultaat: naar het juiste stuk schuiven en de woorden markeren */
  function land() {
    wis(); if (!doel) return;
    const { hash, i, kop, woorden } = doel; doel = null; if (hash !== App.hier) return;
    const app = $('#app'), st = lees(app.firstElementChild, true), s = st[i]?.kop === kop ? st[i] : st.find(x => x.kop === kop);
    app.focus({ preventScroll: true }); if (!s) return;
    if (s.dicht) s.el.open = true;
    const banen = treffers(vouw(s.tekst), woorden).sort((a, b) => b[2] - a[2] || a[0] - b[0]).flatMap(([a, n]) => { const x = s.plek[a], y = s.plek[a + n - 1]; if (!x || !y) return []; const r = document.createRange(); r.setStart(...x); r.setEnd(y[0], y[1] + 1); return [r]; });
    if (!banen.length && i) { const k = s.el.matches('h2,h3') ? s.el : $(':scope>b,:scope>summary', s.el), r = document.createRange(); r.selectNodeContents(k); banen.push(r); }
    const boven = app.getBoundingClientRect().top, y = r => r.getBoundingClientRect().top - boven + app.scrollTop;
    const top = i ? y(s.el) : 0, eerst = banen[0] ? y(banen[0]) : top;
    app.scrollTop = eerst - top < app.clientHeight * .6 ? top - (i ? 72 : 0) : eerst - app.clientHeight / 3;
    if (banen.length && window.Highlight && CSS.highlights) CSS.highlights.set('zoek', new Highlight(...banen));
  }

  function init() {
    el = $('#zoek'); veld = $('input', el); vak = $('#uitslag'); opties = $('[role=listbox]', vak);
    $('#zoekknop').innerHTML = ico('zoek'); $('.zoekveld', el).insertAdjacentHTML('afterbegin', ico('zoek')); $('.sluit', el).innerHTML = ico('sluit');
    $('#zoekknop').addEventListener('click', open); $('.sluit', el).addEventListener('click', () => { sluit(); $('#zoekknop').focus(); });
    veld.addEventListener('focus', () => { maakIndex(); if (veld.value.trim() && vak.hidden) zoek(); });
    veld.addEventListener('input', zoek);
    veld.addEventListener('keydown', e => {
      const d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (d && lijst.length) { e.preventDefault(); kies((actief + d + lijst.length) % lijst.length); }
      else if (e.key === 'Enter' && actief >= 0) { e.preventDefault(); ga(actief); }
      else if (e.key === 'Escape') { e.preventDefault(); sluit(); veld.blur(); }
    });
    opties.addEventListener('click', e => { const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); ga(+a.dataset.n); });
    addEventListener('pointerdown', e => { if (!el.contains(e.target)) { sluit(); wis(); } });
    el.addEventListener('focusout', e => { if (e.relatedTarget && !el.contains(e.relatedTarget)) sluit(); });
    addEventListener('keydown', e => {
      if (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey) || e.key === '/' && !e.ctrlKey && !e.altKey && !e.target.matches?.('input,textarea,select')) { e.preventDefault(); open(); }
    });
  }
  return { init, land };
})();
