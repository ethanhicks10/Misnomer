// Usage: node tools/check_bank.js  -> validates bank.js and prints category/difficulty counts.
const fs = require('fs'), path = require('path');
const BANK = new Function(fs.readFileSync(path.join(__dirname, '..', 'bank.js'), 'utf8') + ';return BANK')();
const names = ['Medication','Fungus','Anatomy','Parasite','Virus','Bacterium','Dinosaur','Spell','Pokemon','Mythology'];
let problems = 0; const seen = new Set();
for (const q of BANK) {
  const key = q.word.toLowerCase();
  if (seen.has(key)) { console.log('Duplicate word:', q.word); problems++ } seen.add(key);
  if (q.category === 4 && /virus/i.test(q.word)) { console.log('Virus prompt contains "virus":', q.word); problems++ }
  for (const b of q.bonuses) if (new Set(b.options).size !== 4 || b.options.some(o => !o)) { console.log('Bad options:', q.word); problems++ }
  if (!q.fact) { console.log('Missing fact:', q.word); problems++ }
}
names.forEach((n, c) => { const qs = BANK.filter(q => q.category === c); console.log(n.padEnd(11), String(qs.length).padStart(3), 'words, tiers', [0,1,2,3].map(d => qs.filter(q => q.difficulty === d).length).join('/')) });
console.log(`${BANK.length} words, ${BANK.reduce((s, q) => s + q.bonuses.length, 0)} bonus questions, ${problems} problems`);
process.exit(problems ? 1 : 0);
