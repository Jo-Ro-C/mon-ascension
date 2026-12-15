// Donne le même numéro de version à tous les fichiers du jeu : node outils/version.mjs 2.0.1
import { readFileSync, writeFileSync } from 'node:fs';
const v = process.argv[2];
if (!/^\d+\.\d+(\.\d+)?$/.test(v || '')) { console.error('Exemple : node outils/version.mjs 2.0.1'); process.exit(1); }
const N = '\\d+(?:\\.\\d+)+';
const regles = {
  'index.html': [[`data-version="${N}"`, `data-version="${v}"`], [`\\?v=${N}`, `?v=${v}`], [`Version ${N}`, `Version ${v}`]],
  'style.css': [[`--version:"${N}"`, `--version:"${v}"`]],
  'route.js': [[`vRoute='${N}'`, `vRoute='${v}'`]],
  'montagnes.js': [[`vMontagnes='${N}'`, `vMontagnes='${v}'`]],
  'ciel.js': [[`vCiel='${N}'`, `vCiel='${v}'`]],
  'meteo.js': [[`vMeteo='${N}'`, `vMeteo='${v}'`]],
  'grimpeur.js': [[`vGrimpeur='${N}'`, `vGrimpeur='${v}'`]],
  'vol.js': [[`vVol='${N}'`, `vVol='${v}'`]],
  'camp.js': [[`vCamp='${N}'`, `vCamp='${v}'`]],
  'boutique.js': [[`vBoutique='${N}'`, `vBoutique='${v}'`]],
  'grades.js': [[`vGrades='${N}'`, `vGrades='${v}'`]],
  'ambiance.js': [[`vAmbiance='${N}'`, `vAmbiance='${v}'`]],
  'app.js': [[`vApp='${N}'`, `vApp='${v}'`]],
  'sw.js': [[`'ascension-${N}'`, `'ascension-${v}'`]],
};
for (const [f, l] of Object.entries(regles)) {
  let t = readFileSync(f, 'utf8');
  for (const [motif, neuf] of l) {
    const r = new RegExp(motif, 'g');
    if (!r.test(t)) { console.error(`${f} : numéro de version introuvable (${motif})`); process.exit(1); }
    t = t.replace(r, neuf);
  }
  writeFileSync(f, t);
}
console.log(`Version ${v}`);
