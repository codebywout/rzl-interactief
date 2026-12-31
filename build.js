/* Bouwt dist/index.html: één zelfstandig bestand met alle CSS en JS ingevoegd.
   Gebruik:  node build.js

   Elke les is een map in src/ (bv. src/l2/) met één bestand per groep delen.
   Een les toevoegen: maak de map aan, zet ze in MODULES hieronder en in COURSE in src/core.js. */
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, 'src');
const MODULES = ['l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7', 'l8', 'l9', 'l10', 'examen'];
const GEDEELD = ['iconen', 'core', 'hulp', 'figuren', 'les', 'zoekbalk'];

const read = f => fs.readFileSync(path.join(SRC, f), 'utf8');

function moduleScript(dir) {
  const files = fs.readdirSync(path.join(SRC, dir)).filter(f => f.endsWith('.js')).sort();
  if (!files.length) throw new Error(`Map src/${dir} bevat geen .js-bestanden.`);
  return `(() => {\n${files.map(f => `/* ---- ${dir}/${f} ---- */\n` + read(path.join(dir, f))).join('\n')}\n})();`;
}

const js = [...GEDEELD.map(f => read(`${f}.js`)), ...MODULES.filter(d => fs.existsSync(path.join(SRC, d)) && fs.readdirSync(path.join(SRC, d)).length).map(moduleScript), 'App.init();'].join('\n\n');
if (js.includes('</script')) throw new Error('Een bronbestand bevat "</script": dat breekt de pagina.');

/* Afdrukken gebruikt altijd de brede indeling: regels voor kleine schermen gelden dus enkel op een scherm */
const css = ['ontwerp', 'styles', 'vak'].map(f => read(`${f}.css`)).join('').replace(/@media\s*\((max-width|max-height|pointer)/g, '@media screen and ($1').replace(/(@media[^{]*),\s*\(max-/g, '$1,screen and (max-') + read('print.css');
const html = read('shell.html').replace('/*STYLES*/', () => css).replace('/*SCRIPTS*/', () => js);

fs.mkdirSync(path.join(__dirname, 'dist'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'dist', 'index.html'), html);
console.log(`dist/index.html geschreven (${(html.length / 1024).toFixed(0)} kB)`);
