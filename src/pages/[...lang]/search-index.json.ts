// Everything the site search can find, built fresh on every deploy, once per language
// (/search-index.json for English, /hi/search-index.json for Hindi). Used by /search/ and the search boxes.
import type { GetStaticPaths, APIContext } from 'astro';
import { BANKS, splitTitle, CI_PACK_IDS, ciPack } from '../../pyq';
import { ciTopic } from '../../exam-prep';
import { getQuestions } from '../../data/curious-questions';
import { getTrees } from '../../library.config';
import { categoryLabel } from '../../site.config';
import { getLibraryPages, getPosts, getProjects, libraryUrl, plainText } from '../../lib';
import { langFromPath, langParams, localizePath, pick } from '../../i18n/config';
import { useT } from '../../i18n/ui';
import { TOPICS, getTopic } from '../../explore';
import { PF_SECTIONS, pfName } from '../../portfolio.config';
import { EXAM_CATALOGUE } from '../../data/exam-catalogue';

export const getStaticPaths: GetStaticPaths = () => langParams().map((params) => ({ params }));

export async function GET({ url }: APIContext) {
  const lang = langFromPath(url.pathname);
  const t = useT(lang);
  const L = (p: string) => localizePath(p, lang);
  const trees = getTrees(lang);
  const items: { t: string; d: string; u: string; k: string; w: string; b: string }[] = [];
  const twigTitle = (id: string) =>
    trees.flatMap((tr) => tr.branches.flatMap((b) => b.twigs)).find((tw) => id.startsWith(`${tw.slug}/`))?.title ?? t('nav.library');

  for (const p of await getLibraryPages(lang)) {
    const kind = p.data.kind === 'leaf' ? t('search.kind.leaf', { twig: twigTitle(p.slug) }) : p.data.kind === 'gateway' ? t('search.kind.course') : t('search.kind.recap');
    items.push({ t: p.data.title, d: p.data.answer ?? p.data.description, u: libraryUrl(p.slug, p.data.kind, lang), k: kind, w: p.data.keywords.join(' '), b: plainText(p.body).slice(0, 2500) });
  }
  for (const p of await getPosts(lang))
    items.push({ t: p.data.title, d: p.data.description, u: L(`/library/read/${p.slug}/`), k: t('search.kind.longRead', { cat: categoryLabel(p.data.category, lang) }), w: p.data.tags.join(' '), b: plainText(p.body).slice(0, 2500) });
  for (const p of await getProjects(lang))
    items.push({ t: p.data.title, d: p.data.summary, u: L(`/portfolio/${p.slug}/`), k: t('search.kind.project'), w: p.data.tags.join(' '), b: plainText(p.body).slice(0, 1500) });
  for (const q of getQuestions(lang))
    items.push({ t: q.q, d: q.a, u: q.link ?? '', k: t('search.kind.question', { topic: q.topic }), w: q.topic, b: '' });
  // the old six subject trees now forward to the one Library tree, so they are not listed here (14 Nov 2026)
  for (const ps of PF_SECTIONS)
    items.push({ t: pfName(ps, lang), d: lang === 'hi' ? ps.blurbHi : ps.blurbEn, u: L(`/portfolio/${ps.slug}/`), k: t('search.kind.project'), w: (lang === 'hi' ? ps.comingHi : ps.comingEn).join(' '), b: '' });
  // The 12 shelves: every topic and every page, with the names of its entries as keywords (Hindi where it is written)
  for (const ts of TOPICS) {
    const tp = getTopic(ts.slug, lang);
    const ix = tp.hiText ? 'विश्वकोशीय सूचकांक' : 'Encyclopedic Index';
    items.push({ t: `${tp.short}: ${tp.hiText ? ix : 'The ' + ix}`, d: tp.subtitle, u: L(ts.url), k: `${t('nav.library')} · ${ix}`, w: `${tp.short} ${tp.code} ${tp.tagline}`, b: '' });
    for (const p of tp.parts)
      for (const sec of p.sections)
        items.push({ t: sec.title, d: sec.summary, u: L(sec.url), k: `${t('nav.library')} · ${tp.short} · ${sec.id}`, w: sec.entries.map((e) => e.name).join(' ').slice(0, 600), b: '' });
  }
  const pages = pick({
    en: [
      { t: 'About Kritikesh', d: 'Who writes Curious Sparoows: background, skills and interests.', u: '/about/', w: 'about author geography geology ai teacher educator' },
      { t: 'Portfolio', d: 'Applied AI, data and GIS projects.', u: '/portfolio/', w: 'projects work ai data gis qgis' },
      { t: 'Contact', d: 'Write to me, or suggest a question for the library.', u: '/contact/', w: 'contact email suggest question' },
      { t: 'The Library', d: 'Every course and question in the library.', u: '/library/', w: 'library courses learn topics' },
      { t: 'My story', d: 'Who built Curious Sparoows, and why.', u: '/about/my-story/', w: 'story background journey kritikesh' },
    ],
    hi: [
      { t: 'कृतिकेश के बारे में', d: 'Curious Sparoows कौन लिखता है: पढ़ाई, हुनर और शौक।', u: '/about/', w: 'परिचय लेखक भूगोल भूविज्ञान AI शिक्षक about' },
      { t: 'मेरा काम (पोर्टफ़ोलियो)', d: 'AI, डेटा और GIS (कंप्यूटर पर नक्शे) के प्रोजेक्ट।', u: '/portfolio/', w: 'प्रोजेक्ट काम AI डेटा नक्शा GIS QGIS portfolio' },
      { t: 'संपर्क', d: 'मुझे लिखिए, या लाइब्रेरी के लिए कोई सवाल सुझाइए।', u: '/contact/', w: 'संपर्क ईमेल सुझाव सवाल contact' },
      { t: 'लाइब्रेरी', d: 'लाइब्रेरी के सारे कोर्स और सवाल।', u: '/library/', w: 'लाइब्रेरी कोर्स पढ़ाई सीखें विषय library' },
      { t: 'मेरी कहानी', d: 'Curious Sparoows किसने बनाया, और क्यों।', u: '/about/my-story/', w: 'कहानी सफ़र परिचय कृतिकेश story' },
    ],
  }, lang);
  // every exam of India (src/data/exam-catalogue.ts), so "SSC CGL" or "RBI Grade B" finds its place
  const hi = lang === 'hi';
  const exK = hi ? 'परीक्षा' : 'Exam';
  for (const g of EXAM_CATALOGUE) {
    for (const e of g.exams) {
      items.push({ t: hi ? e.hi : e.en, d: `${hi ? g.hi : g.en}: ${hi ? e.noteHi : e.noteEn}`, u: L(e.href ?? `/exam-prep/all-exams/#${g.id}`), k: `${exK} · ${hi ? g.hi : g.en}`, w: `${e.en} ${e.hi} ${g.en} ${g.hi} exam परीक्षा`, b: '' });
    }
  }
  items.push({ t: hi ? 'भारत की सभी सरकारी परीक्षाएँ' : 'All government exams of India', d: hi ? 'UPSC, SSC, बैंक, रेलवे, NTA, CAT, रक्षा, शिक्षक और राज्य आयोग, एक सूची में।' : 'UPSC, SSC, banking, railways, NTA, CAT, defence, teaching and state commissions, in one list.', u: L('/exam-prep/all-exams/'), k: t('search.kind.page'), w: 'upsc ssc bank rbi ibps sbi railway rrb nta net cat gate nda cds sarkari naukri सरकारी नौकरी परीक्षा', b: '' });
  // PYQ practice: each bank, each sub-topic (its questions as keywords) and each chapter of real questions
  const pk = hi ? 'PYQ अभ्यास' : 'PYQ practice';
  items.push({ t: hi ? 'PYQ अभ्यास: पुराने सवाल' : 'PYQ practice: previous year questions', d: hi ? 'फ़्लिप कार्ड, झटपट क्विज़ और असली परीक्षा के MCQ।' : 'Flip cards, quick quizzes and real exam MCQs.', u: L('/exam-prep/pyq/'), k: pk, w: 'pyq previous year questions old papers mcq quiz flash cards पुराने प्रश्न प्रश्नपत्र', b: '' });
  for (const bk of BANKS) {
    const nm = bk.name[lang];
    items.push({ t: nm, d: bk.blurb[lang], u: L(`/exam-prep/pyq/${bk.slug}/`), k: pk, w: `${bk.name.en} ${bk.name.hi} ${bk.exams.en} ${bk.key === 'net' ? 'ugc net jrf geography paper 2 code 80 assistant professor set slet भूगोल नेट' : 'rajasthan geography rajasthan bhugol राजस्थान भूगोल ras patwari rpsc rssb'} pyq`, b: '' });
    for (const g of bk.groups) for (const s of g.subs) {
      const [st] = splitTitle(s.t);
      items.push({ t: `${st} · ${bk.short[lang]} PYQ`, d: `${s.rows.length} ${hi ? 'फ़्लिप कार्ड' : 'flip cards'} · ${splitTitle(g.t)[0]}`, u: L(`/exam-prep/pyq/${bk.slug}/${s.slug}/1/`), k: pk, w: `${s.t} ${bk.short.en} pyq`, b: s.rows.slice(0, 120).map((r) => `${r.q} ${r.a}`).join(' ').slice(0, 2500) });
    }
    for (const p of bk.papers) {
      items.push({ t: `${p.code ? `${p.code} ` : p.no != null ? (hi ? `अध्याय ${p.no} ` : `Chapter ${p.no} `) : ''}${p.t} · ${bk.short[lang]} ${hi ? 'असली सवाल' : 'real questions'}`, d: `${p.m.length} ${hi ? 'MCQ, उत्तर सहित' : 'MCQs with answers'}`, u: L(`/exam-prep/pyq/${bk.slug}/paper/${p.id}/1/`), k: pk, w: `${p.t} ${bk.short.en} mcq pyq`, b: p.m.slice(0, 60).map((m) => m.s[0]?.p ?? '').join(' ').slice(0, 2000) });
    }
  }
  // practice pages of syllabus topics (PYQ cards on one Curriculum Index topic)
  for (const id of CI_PACK_IDS) {
    const tp = ciTopic(id, lang);
    const pk2 = ciPack(id);
    if (!tp || !pk2) continue;
    items.push({ t: `${tp.t} · PYQ`, d: `${pk2.cards.length} ${hi ? 'फ़्लिप कार्ड' : 'flip cards'} · ${id}`, u: L(`/exam-prep/pyq/topic/${id.toLowerCase().replaceAll('.', '-')}/`), k: pk, w: `${id} ${tp.t} pyq`, b: pk2.cards.slice(0, 40).map((c) => `${c.row.q} ${c.row.a}`).join(' ').slice(0, 1500) });
  }
  for (const p of pages) items.push({ ...p, u: L(p.u), k: t('search.kind.page'), b: '' });
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
