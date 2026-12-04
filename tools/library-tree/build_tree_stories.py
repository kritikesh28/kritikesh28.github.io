#!/usr/bin/env python3
"""Builds the full stories of the Library TREE: one deep, question-by-question story per topic of
The Universal Index of Human Knowledge (46 disciplines, 1,557 topics). Guide: docs/21-full-stories.md, part 6.

Run from the repository root:   python3 -I tools/library-tree/build_tree_stories.py
Reads:   tools/library-tree/stories/<FIELD>/<TOPIC>.md       e.g. stories/ASC/ASC.03.01.md (English)
         tools/library-tree/stories/<FIELD>/hi/<TOPIC>.md    the same story in Hindi (same pages and blocks, same order)
         src/data/library/taxonomy.json                     the tree (names, order)
Writes:  src/data/tree/<FIELD>.json and src/data/tree/hi/<FIELD>.json

A story file is written exactly like a shelf story (see tools/explore/build_stories.py), but its first line
names a topic code of the tree:

    # ASC.03.01 Cosmic microwave background
    > One or two lines that open the story.
    ## What is the cosmic microwave background?      <- each "##" is one web page
    ...

The code must exist in taxonomy.json. Each topic's "units" (smaller study units) should be covered as
smaller questions inside the story. Pages: /library/map/<discipline>/<topic code>-<name>/ then /2/, /3/ ...
"""
import json
import re
import sys
from pathlib import Path

sys.dont_write_bytecode = True
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / 'explore'))
import build_explore as be  # noqa: E402
import build_stories as bs  # noqa: E402

ROOT = be.ROOT
STORIES = HERE / 'stories'
OUT = ROOT / 'src' / 'data' / 'tree'
TAX = json.loads((ROOT / 'src' / 'data' / 'library' / 'taxonomy.json').read_text(encoding='utf-8'))
CODE_RE = r'[A-Z]{3}\.\d{2}(?:\.\d{2})?'

# web address of each discipline, from src/library-map.ts (NAMES: code -> [short name, slug, Hindi])
MAP_TS = (ROOT / 'src' / 'library-map.ts').read_text(encoding='utf-8')
FSLUG = {m.group(1): m.group(2) for m in re.finditer(r"^\s*([A-Z]{3}): \['[^']*', '([^']+)'", MAP_TS, re.M)}


def topic_index():
    """code -> (field code, branch code, topic name, position in the tree)"""
    idx, k = {}, 0
    for f in TAX['fields']:
        for b in f['branches']:
            idx[b['code']] = (f['code'], b['code'], b['name'], k); k += 1
            for t in b['topics']:
                idx[t['code']] = (f['code'], b['code'], t['name'], k); k += 1
    return idx


def parse(path):
    text = path.read_text(encoding='utf-8')
    first = text.splitlines()[0]
    m = re.match(r'^# (' + CODE_RE + r')\s+(.+)$', first)
    if not m:
        sys.exit(f'{path}: the first line must be "# <topic code> <Title>", e.g. "# ASC.03.01 Cosmic microwave background"')
    # reuse the shelf parser by giving it a shelf-style ID it accepts, then put the real code back
    tmp = path.with_suffix('.tmp')
    tmp.write_text(re.sub(r'^# ' + re.escape(m.group(1)), '# XXX-00', text, count=1), encoding='utf-8')
    try:
        st = bs.parse(tmp)
    finally:
        tmp.unlink()
    st['id'] = m.group(1)
    return st


def story_url(field, code, title):
    return f'/library/map/{FSLUG[field]}/{code.lower().replace(".", "-")}-{be.slugify(title, 48)}/'


def main():
    linker, _ = bs.make_linker()
    idx = topic_index()
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / 'hi').mkdir(exist_ok=True)
    total = {'en': [0, 0, 0], 'hi': [0, 0, 0]}
    for f in TAX['fields']:
        fc = f['code']
        d = STORIES / fc
        files = sorted(d.glob('*.md')) if d.exists() else []
        if not files:
            for p in (OUT / f'{fc}.json', OUT / 'hi' / f'{fc}.json'):
                p.unlink(missing_ok=True)
            continue
        raw = [parse(p) for p in files]
        for st in raw:
            if st['id'] not in idx or idx[st['id']][0] != fc:
                sys.exit(f'{fc}: {st["id"]} is not a branch or topic of {fc} in taxonomy.json')
        raw.sort(key=lambda s: idx[s['id']][3])
        en_blocks = {}
        for lang in ('en', 'hi'):
            be.LANG = lang
            out = []
            for st in raw:
                hp = d / 'hi' / f'{st["id"]}.md'
                src = st if lang == 'en' else (parse(hp) if hp.exists() else None)
                if src is None:
                    continue
                if lang == 'hi' and len(src['pages']) != len(st['pages']):
                    print(f'  ! {st["id"]}: {len(src["pages"])} pages in Hindi, {len(st["pages"])} in English: Hindi left out', file=sys.stderr)
                    continue
                pages = [bs.render_page(pg, 'tree', linker, st['id'], lang) for pg in src['pages']]
                if lang == 'en':
                    en_blocks[st['id']] = [p['blocks'] for p in pages]
                else:
                    bad = [k + 1 for k, (a, b) in enumerate(zip(en_blocks[st['id']], [p['blocks'] for p in pages])) if a != b]
                    if bad:
                        print(f'  ! {st["id"]}: pages {bad} have a different number of blocks in Hindi', file=sys.stderr)
                for p in pages:
                    p.pop('blocks', None)
                out.append({'id': st['id'], 'title': src['title'], 'url': story_url(fc, st['id'], st['title']),
                            'field': fc, 'branch': idx[st['id']][1],
                            'intro': be.inline(' '.join(src['intro'])) if src['intro'] else '', 'pages': pages,
                            'words': sum(p['words'] for p in pages)})
            path = OUT / (f'{fc}.json' if lang == 'en' else f'hi/{fc}.json')
            if out:
                path.write_text(json.dumps({'field': fc, 'stories': out}, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
            else:
                path.unlink(missing_ok=True)
            n_p = sum(len(s['pages']) for s in out)
            n_w = sum(s['words'] for s in out)
            t = total[lang]; t[0] += len(out); t[1] += n_p; t[2] += n_w
            print(f'{lang} {fc} stories={len(out):3} pages={n_p:4} words={n_w}')
    be.LANG = 'en'
    for lang, (a, b, c) in total.items():
        print(f'{lang} TOTAL stories={a} pages={b} words={c}')


if __name__ == '__main__':
    sys.exit(main())
