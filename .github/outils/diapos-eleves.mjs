// Fabrique les diaporamas ouverts aux élèves (cours/diapos/eleve-<niveau>-<n°>.json), sans les notes du prof.
// Usage : node .github/outils/diapos-eleves.mjs   (à relancer après chaque modification d'un diaporama ouvert)
// La liste des chapitres ouverts est DIAPOS_ELEVES dans carreaux/js/17-cours-et-3e.js.
import fs from 'node:fs';
const D = 'carreaux/cours/diapos/', src = fs.readFileSync('carreaux/js/17-cours-et-3e.js', 'utf8');
const list = Function('return ' + src.match(/const DIAPOS_ELEVES=(\{[\s\S]*?\});/)[1])();
const CN = Function('return ' + src.match(/const CN=(\{[\s\S]*?\});/)[1])();
for (const f of fs.readdirSync(D)) if (/^eleve-.*\.json$/.test(f)) fs.unlinkSync(D + f);
for (const [k, o] of Object.entries(list)) {
  const d = JSON.parse(fs.readFileSync(D + k + '.json', 'utf8')), [lv, n] = k.split('-');
  let s = d.s;
  if (o.escales) { // chapitre ouvert en partie : on garde la couverture, le code du vol et les premières escales
    const fin = s.findIndex(x => x.includes(`id="escale-${o.escales + 1}"`));
    s = s.slice(0, fin).filter(x => !/^<section id="plan"/.test(x));
    s[0] = s[0].replace(/(Escales<\/p><p class="val">)\d+/, '$1' + o.escales);
  }
  s = s.map(x => x.replace(/<aside[\s\S]*?<\/aside>\s*/g, ''));
  const ch = Object.keys(CN[lv]).find(c => CN[lv][c] === +n);
  fs.writeFileSync(D + 'eleve-' + k + '.json', JSON.stringify({ titre: d.titre, retour: `lecon-${lv}-${ch}`, css: d.css, s }));
  console.log(k, d.titre, s.length + ' diapos');
}
