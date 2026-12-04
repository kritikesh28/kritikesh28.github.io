// Checks that the AI helper finds the right site pages. Run after building the site: cd chatbot-worker && npm test
import { readFileSync } from 'node:fs';
import { buildIndex } from '../../src/scripts/search-engine.ts';
import { rank } from '../src/retrieve.ts';

const read = (p: string) => JSON.parse(readFileSync(new URL(`../../dist/${p}`, import.meta.url), 'utf8'));
const idx = { en: buildIndex(read('search-index.json')).idx, hi: buildIndex(read('hi/search-index.json')).idx };

const cases: [string, string[], 'en' | 'hi'][] = [
  ['big bang', ['big bang', 'बिग बैंग', 'origin of universe'], 'en'],
  ['RAS hindi', ['RAS preparation', 'आरएएस तैयारी', 'rajasthan public service commission'], 'hi'],
  ['aravalli', ['aravalli range', 'अरावली पर्वतमाला', 'rajasthan mountains'], 'hi'],
  ['mlops', ['predictive maintenance', 'MLOps project', 'machine learning portfolio'], 'en'],
  ['typo', ['blak hole', 'black holes'], 'en'],
];
let bad = 0;
for (const [name, qs, lang] of cases) {
  const r = rank(idx, qs, lang);
  console.log(`\n# ${name} (${lang})`);
  r.forEach((p, i) => console.log(`  ${i + 1}. ${p.t}  ${p.u}`));
  if (!r.length) { bad++; console.log('  !! nothing found'); }
  if (lang === 'hi' && r[0] && !r[0].u.startsWith('/hi/')) console.log('  (top result is English)');
}
process.exit(bad ? 1 : 0);
