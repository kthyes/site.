// Vérification automatique de Carreaux : ouvre toutes les pages et génère des exercices.
import { chromium } from 'playwright';
import path from 'node:path';
const ROOT = path.resolve(process.argv[2] || '.');
const URL = 'file://' + path.join(ROOT, 'carreaux/index.html');
const problems = [];
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
async function page(w = 1100) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
  await ctx.route(/^https?:/, r => r.abort());
  const pg = await ctx.newPage();
  pg.errs = [];
  pg.on('pageerror', e => pg.errs.push(String(e.message || e)));
  return pg;
}
async function visit(pg, hash, minText = 40) {
  pg.errs.length = 0;
  await pg.goto(URL + hash);
  await pg.waitForTimeout(250);
  const n = await pg.evaluate(() => (document.querySelector('#app')?.innerText || '').length);
  if (pg.errs.length) problems.push(`${hash} : ${[...new Set(pg.errs)].join(' | ')}`);
  else if (n < minText) problems.push(`${hash} : page vide`);
}
for (const w of [1100, 390]) {
  const pg = await page(w);
  await visit(pg, '');
  if (w === 1100) {
    const bad = await pg.evaluate(() => {
      const bad = []; let n = 0;
      for (const L of LEVELS) for (const c of L.chapters) {
        const gens = c.skills ? c.skills.flatMap(s => [1, 2, 3, 4].map(l => [L.id + '/' + c.id + '/' + s.id + '/' + l, r => s.g(r, l)])) : c.gen ? [[L.id + '/' + c.id, c.gen]] : [];
        for (const [nm, g] of gens) for (let i = 0; i < 6; i++) {
          n++; let q;
          try { q = g(Math.random) } catch (e) { bad.push(nm + ' : plantage ' + e.message); break }
          const txt = (q.text || '') + (q.explain || '') + (q.display || '') + (q.lines ? q.lines.flat().join('') : '');
          if (/undefined|NaN|Infinity|\[object/.test(txt)) { bad.push(nm + ' : texte ' + txt.slice(0, 120)); break }
          if (q.type === 'choice' && !q.choices.includes(q.answer)) { bad.push(nm + ' : bonne réponse absente des choix'); break }
        }
      }
      return [n, [...new Set(bad)]];
    });
    console.log(`${bad[0]} exercices générés`);
    bad[1].forEach(b => problems.push('Exercice ' + b));
    const rb = await pg.evaluate(() => { const bad = []; for (const L of LEVELS) for (const ch of L.chapters) { if (!RDG.has(L, ch)) continue; for (let i = 0; i < 50; i++) { let ex; try { ex = RDG.make(L, ch, Math.random); if (ex.kind === 'eq') ex.a.split('=').forEach(RDX.parse); else RDX.parse(ex.a) } catch (e) { bad.push(L.id + '/' + ch.id + ' : ' + e); break } if (/undefined|NaN/.test(ex.html + ex.sol.join(''))) { bad.push(L.id + '/' + ch.id + ' : texte'); break } } } const C = RDX.check; if (!C({ kind: 'x', a: '((3)/(4))+((5)/(8))', rules: ['sameden'], final: 'frac' }, ['\\frac{6}{8}+\\frac{5}{8}', '\\frac{11}{8}']).ok) bad.push('moteur fractions'); if (!C({ kind: 'eq', a: '(3*x+(5))=(1*x+(-7))', rules: ['steps1'], final: 'xeq' }, ['2x=-12', 'x=-6']).ok) bad.push('moteur équations'); return bad });
    rb.forEach(b => problems.push('Rédaction ' + b));
    try { await pg.evaluate(() => { for (let d = 1; d <= 25; d++) for (let t = 0; t < 4; t++) xmasQ(mulberry(d * 9 + t), t % 4) }) } catch (e) { problems.push('Calendrier : ' + e.message) }
  }
  const levels = await pg.evaluate(() => [...new Set([...document.querySelectorAll('a[href^="#niveau-"]')].map(a => a.getAttribute('href')))]);
  if (!levels.length) problems.push('Accueil : aucun cahier trouvé');
  for (const h of ['#cahiers', '#bilan', '#hangar', '#sauvegarde']) await visit(pg, h, 10);
  let nch = 0;
  for (const lv of levels) {
    await visit(pg, lv);
    const chaps = await pg.evaluate(() => [...document.querySelectorAll('a.chap, a.fv-l')].map(a => a.getAttribute('href')));
    if (!chaps.length) problems.push(`${lv} : aucun chapitre`);
    for (const c of chaps) { nch++; await visit(pg, c) }
  }
  console.log(`Largeur ${w}px : ${levels.length} cahiers, ${nch} chapitres ouverts`);
  await pg.context().close();
}
{ // site de cours particuliers
  const pg = await page();
  pg.errs.length = 0;
  await pg.goto('file://' + path.join(ROOT, 'index.html'));
  await pg.waitForTimeout(250);
  if (pg.errs.length) problems.push('kilianthyes.fr (accueil) : ' + pg.errs.join(' | '));
}
await browser.close();
if (problems.length) {
  console.log(`\n${problems.length} problème(s) :`);
  problems.slice(0, 60).forEach(p => console.log(' - ' + p));
  process.exit(1);
}
console.log('\nTout est bon.');
