// Step 2 of the AI helper: find the best pages on the site for the planned search phrases.
// Uses the site's own search engine (src/scripts/search-engine.ts), on the same search-index.json files the search page reads,
// for both languages, and adds up the scores of every phrase (a page that many phrases find strongly wins).
import { buildIndex, search, type Indexed, type Item } from '../../src/scripts/search-engine.ts';

export type Passage = { n: number; t: string; u: string; k: string; d: string; b: string };

type Lang = 'en' | 'hi';
let cache: { at: number; idx: Record<Lang, Indexed[]> } | undefined;
const TTL = 60 * 60 * 1000; // read the index again every hour, so new pages are found soon after a deploy

async function load(site: string) {
  if (cache && Date.now() - cache.at < TTL) return cache.idx;
  const get = async (path: string): Promise<Item[]> => {
    const r = await fetch(`${site}${path}`, { cf: { cacheTtl: 3600 } } as RequestInit);
    if (!r.ok) throw new Error(`index ${path} ${r.status}`);
    return r.json();
  };
  const [en, hi] = await Promise.all([get('/search-index.json'), get('/hi/search-index.json')]);
  cache = { at: Date.now(), idx: { en: buildIndex(en).idx, hi: buildIndex(hi).idx } };
  return cache.idx;
}

/** The same page in both languages has the same address apart from /hi/ at the start. */
const bare = (u: string) => u.replace(/^\/hi(?=\/)/, '');

export function rank(idx: Record<Lang, Indexed[]>, queries: string[], lang: Lang, keep = 6): Omit<Passage, 'n'>[] {
  const other: Lang = lang === 'hi' ? 'en' : 'hi';
  const total = new Map<string, { item: Item; s: number; mine: boolean }>();
  for (const q of queries) {
    for (const [l, w] of [[lang, 1], [other, 0.6]] as const) {
      const { exact } = search(q, idx[l]);
      const top = exact[0]?.score ?? 0;
      // only strong matches: a word in the title or keywords, and not far behind this phrase's best page
      for (const r of exact.slice(0, 10)) {
        if (!r.item.u || r.score < Math.max(2.5, top * 0.45)) continue;
        const key = bare(r.item.u);
        const got = total.get(key) ?? { item: r.item, s: 0, mine: l === lang };
        got.s += w * r.score;
        if (l === lang && !got.mine) Object.assign(got, { item: r.item, mine: true });
        total.set(key, got);
      }
    }
  }
  const list = [...total.values()].sort((a, b) => b.s - a.s);
  const best = list[0]?.s ?? 0;
  return list
    .filter((x) => x.s >= best * 0.25)
    .slice(0, keep)
    .map(({ item }) => ({ t: item.t, u: item.u, k: item.k, d: item.d, b: item.b.slice(0, 1200) }));
}

export async function retrieve(site: string, queries: string[], lang: Lang): Promise<Passage[]> {
  try {
    const idx = await load(site);
    return rank(idx, queries, lang).map((p, i) => ({ ...p, n: i + 1, u: p.u.startsWith('http') ? p.u : `${site}${p.u}` }));
  } catch (e) {
    console.error('retrieve', e);
    return []; // the answer still works from the web if the index cannot be read
  }
}
