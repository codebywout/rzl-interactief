# RZL interactief

Cursuswebsite bij Religie, zingeving en levensbeschouwing voor ingenieurswetenschappen (KU Leuven).

**[Open de site](https://codebywout.github.io/rzl-interactief/)**

- Tien lessen, van verantwoordelijkheid en gedragscodes tot godsgeloof en vergeving
- Bij elk deel staat waar de leerstof vandaan komt, met het tijdstip in de lesopname
- Elke les eindigt met vragen waarvan je het antwoord kan openklikken
- Een examendeel met de cases per theorie, meerkeuzevragen en een begrippenlijst

De teksten, figuren en vragen zijn zelf geschreven. Dit is geen officieel cursusmateriaal. Bij twijfel gelden de slides, de lessen en Toledo.

## Zelf draaien

```
node build.js     # maakt dist/index.html
node serve.js     # http://localhost:8768
```

Testen met Chrome: `npm install --no-save playwright-core` en daarna `node test/paginas.js`.
