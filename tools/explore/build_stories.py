#!/usr/bin/env python3
"""Builds the Library's "full stories": the deep, question-by-question pages behind each shelf subtopic.

Run from the repository root:   python3 -I tools/explore/build_stories.py
Reads:   tools/explore/stories/<topic>/<ID>.md        one story per subtopic (English)
         tools/explore/stories/<topic>/hi/<ID>.md     the same story in Hindi (same pages and blocks, same order)
Writes:  src/data/stories/<topic>.json and src/data/stories/hi/<topic>.json
Guide:   docs/21-full-stories.md

A story file:

    # MOV-01.1 Hindi cinema                                  <- the subtopic ID and the story's name
    > One or two lines that open the story (shown on the first page and in lists).
    ## How did Hindi cinema begin?                           <- every "##" is one web page of 2-3 minutes
    **Short answer:** the answer in two or three lines.
    ### A smaller question?                                  <- the detail, as smaller questions
    Text, lists, tables and > boxes, as in the shelf part files. IDs such as MOV-09.2 become links.
    **Did you know?** a surprising fact.
    **Sources:** [Name](https://...) · [Name](https://...)
    **Next:** the hook question that opens the next page.
    ?? Question || wrong answer || *right answer || wrong answer || why          <- quiz lines (any page; shown at its end)

Only the Python standard library is used. The shelf builder (build_explore.py) adds a "Read the full story" link
to every subtopic that has a story here, so run this script first, then build_explore.py.
"""
import json
import re
import sys
from pathlib import Path

sys.dont_write_bytecode = True  # no __pycache__ in the repository
sys.path.insert(0, str(Path(__file__).resolve().parent))
import build_explore as be  # noqa: E402

ROOT = be.ROOT
STORIES = ROOT / 'tools' / 'explore' / 'stories'
OUT = ROOT / 'src' / 'data' / 'stories'

UI = {
    'en': {'dyk': '**Did you know?**', 'src': '**Sources:**'},
    'hi': {'dyk': '**क्या आप जानते हैं?**', 'src': '**स्रोत:**'},
}


def id_key(i):
    """'MOV-01.10' sorts after 'MOV-01.9'."""
    return [int(x) if x.isdigit() else x for x in re.split(r'[-.]', i)]


def story_url(slug, sid, title):
    return f'/library/{slug}/story/{be.id_slug(sid)}-{be.slugify(title, 48)}/'


def parse(path):
    """A story file -> {id, title, intro, pages:[{q, lines, quiz}]}"""
    lines = path.read_text(encoding='utf-8').splitlines()
    head = re.match(r'^# (' + be.ID_RE + r')\s+(.+)$', lines[0])
    if not head:
        sys.exit(f'{path}: the first line must be "# <ID> <Title>"')
    st = {'id': head.group(1), 'title': head.group(2).strip(), 'intro': [], 'pages': []}
    cur = None
    for line in lines[1:]:
        m = re.match(r'^## (.+)$', line)
        if m:
            cur = {'q': m.group(1).strip(), 'lines': [], 'quiz': []}
            st['pages'].append(cur); continue
        if cur is None:
            if line.startswith('>'):
                st['intro'].append(line.lstrip('> ').strip())
            continue
        if line.startswith('?? '):
            parts = [x.strip() for x in line[3:].split('||')]
            q, opts, why = parts[0], parts[1:-1], parts[-1]
            ans = next((k for k, o in enumerate(opts) if o.startswith('*')), 0)
            cur['quiz'].append({'q': q, 'opts': [o.lstrip('*').strip() for o in opts], 'a': ans, 'why': why})
            continue
        cur['lines'].append(line)
    if not st['pages']:
        sys.exit(f'{path}: no pages ("## ..." lines)')
    return st


def render_page(pg, slug, linker, sid, lang):
    atoms, _, words = be.render_blocks(pg['lines'], slug, linker, sid)
    for a in atoms:
        h = a['html']
        if h.startswith('<p>') and ('<strong>' + UI[lang]['dyk'][2:-2] + '</strong>') in h[:80]:
            a['html'] = h.replace('<p>', '<p class="dyk">', 1)
        elif h.startswith('<p>') and ('<strong>' + UI[lang]['src'][2:-2] + '</strong>') in h[:60]:
            a['html'] = h.replace('<p>', '<p class="srcs">', 1).replace('<a href="http', '<a target="_blank" href="http')
    inl = lambda s: be.inline(s, linker, sid)  # noqa: E731
    quiz = [{'q': inl(z['q']), 'opts': [inl(o) for o in z['opts']], 'a': z['a'], 'why': inl(z['why'])} for z in pg['quiz']]
    heads = [a['label'] for a in atoms if a.get('kind') == 'h3' and a.get('label')]
    return {'q': pg['q'], 'html': be.join_atoms(atoms), 'words': words, 'heads': heads, 'quiz': quiz, 'blocks': len(atoms)}


def make_linker():
    """The shelf linker (so IDs such as MOV-09.2 inside stories link to the shelf pages) and each shelf's ID order."""
    linker = be.Linker()
    order = {}
    for slug, _shelf, _short in be.TOPICS:
        for p in be.split_topic(slug):
            for s in p['sections']:
                url = f'/library/{slug}/{be.id_slug(s["id"])}-{be.slugify(s["title"], 48)}/'
                linker.sections[s['id']] = url
                order.setdefault(slug, []).append(s['id'])
                for line in s['lines']:
                    for m in re.finditer(r'(?:^\s*-\s*☐\s*\*\*|^###\s*☐\s*)(' + be.ID_RE + ')', line):
                        linker.entries[m.group(1)] = f'{url}#{be.id_slug(m.group(1))}'
                        order[slug].append(m.group(1))
    return linker, order


def main():
    linker, order = make_linker()
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / 'hi').mkdir(exist_ok=True)
    index = {}
    for slug, _shelf, short in be.TOPICS:
        d = STORIES / slug
        files = sorted(d.glob('*.md'), key=lambda f: id_key(f.stem)) if d.exists() else []
        if not files:
            for f in (OUT / f'{slug}.json', OUT / 'hi' / f'{slug}.json'):
                f.unlink(missing_ok=True)
            continue
        pos = {x: k for k, x in enumerate(order.get(slug, []))}
        raw = [parse(f) for f in files]
        raw.sort(key=lambda s: (pos.get(s['id'], 10 ** 6), id_key(s['id'])))
        for lang in ('en', 'hi'):
            be.LANG = lang
            out = []
            for st in raw:
                src = st if lang == 'en' else (parse(d / 'hi' / f'{st["id"]}.md') if (d / 'hi' / f'{st["id"]}.md').exists() else None)
                if src is None:
                    continue
                if lang == 'hi' and len(src['pages']) != len(st['pages']):
                    print(f'  ! {slug} {st["id"]}: {len(src["pages"])} pages in Hindi, {len(st["pages"])} in English: Hindi left out', file=sys.stderr)
                    continue
                url = story_url(slug, st['id'], st['title'])
                pages = [render_page(pg, slug, linker, st['id'], lang) for pg in src['pages']]
                if lang == 'hi':
                    en_blocks = index[slug][st['id']]
                    bad = [k + 1 for k, (a, b) in enumerate(zip(en_blocks, [p['blocks'] for p in pages])) if a != b]
                    if bad:
                        print(f'  ! {slug} {st["id"]}: pages {bad} have a different number of blocks in Hindi (the language switch may land a little off)', file=sys.stderr)
                out.append({'id': st['id'], 'title': src['title'], 'url': url, 'section': re.match(r'[A-Z]{3}-\d{2}', st['id']).group(0),
                            'intro': be.inline(' '.join(src['intro'])) if src['intro'] else '', 'pages': pages,
                            'words': sum(p['words'] for p in pages)})
                if lang == 'en':
                    index.setdefault(slug, {})[st['id']] = [p['blocks'] for p in pages]
            for s in out:
                for p in s['pages']:
                    p.pop('blocks', None)
            path = OUT / (f'{slug}.json' if lang == 'en' else f'hi/{slug}.json')
            if out:
                path.write_text(json.dumps({'slug': slug, 'stories': out}, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
            else:
                path.unlink(missing_ok=True)
            print(f'{lang} {slug:22} stories={len(out):3} pages={sum(len(s["pages"]) for s in out):4} words={sum(s["words"] for s in out)}')
    be.LANG = 'en'
    # which subtopics have a story, for build_explore.py's "Read the full story" links
    links = {}
    for slug, _s, _x in be.TOPICS:
        f = OUT / f'{slug}.json'
        if f.exists():
            for s in json.loads(f.read_text(encoding='utf-8'))['stories']:
                links[s['id']] = {'url': s['url'], 'pages': len(s['pages']), 'words': s['words']}
    (OUT / 'links.json').write_text(json.dumps(links, ensure_ascii=False, indent=1), encoding='utf-8')


if __name__ == '__main__':
    sys.exit(main())
