# 21 · Full stories: the deep pages behind every shelf subtopic

[Back to the handbook](README.md)

> Started 4 Dec 2026. Every shelf of the Library (Movies → Sewing) is an index: one or two lines per entry. A **full story** is the deep version of one subtopic, written to encyclopedia depth but told as questions and answers. Each page is two to three minutes long and ends with a hook question that opens the next page; the last page of a story hands over to the next story.

## 1. What a reader sees

| Page | Address | What it shows |
| --- | --- | --- |
| Story page | `/library/<topic>/story/<id>-<name>/`, then `.../2/`, `.../3/` | The page question, a short answer, the detail as smaller questions, a "Did you know?" box, sources, the next question, and sometimes a tap-to-answer quiz |
| Last page of a story | the same | A big card with the next story's first question |
| Shelf overview | `/library/<topic>/#stories` | A **Full stories** list of every story written so far |
| Shelf page | `/library/<topic>/<section>/` | Under every subtopic that has a story: **Read the full story: N pages, about M min →**. A story written for a whole Section shows the same link at the top of the Section's first page |

The left bar lists the pages of the story; the right bar lists nearby stories of the shelf. The ← and → keys turn the pages. Quiz answers are not saved anywhere.

## 2. Where the files are

| File or folder | What it is |
| --- | --- |
| `tools/explore/stories/<topic>/<ID>.md` | One story (English): **the master text** |
| `tools/explore/stories/<topic>/hi/<ID>.md` | The same story in Hindi: same pages, same blocks, same order |
| `tools/explore/build_stories.py` | Turns the story files into website data |
| `src/data/stories/` | What the script writes (`<topic>.json`, `hi/<topic>.json`, `links.json`). Never edit by hand |
| `src/stories.ts` | Reading the story data |
| `src/components/explore/pages/StoryPage.astro` | The story page (both languages); routes in `src/pages/library/[topic]/story/` and `src/pages/hi/library/[topic]/story/` |
| `src/styles/stories.css`, `src/scripts/stories.ts` | The look, and the quiz |

## 3. Write a story

```
# MOV-01.1 Hindi cinema (Bollywood)
> One or two lines that open the story.
## How did Hindi cinema begin?                 <- each "##" is one page (about 350 to 550 words)
**Short answer:** two or three lines.
### A smaller question?
Text, lists (- ...), tables (| a | b |), > boxes. IDs such as MOV-09.2 become links to the shelf.
**Did you know?** one surprising, checked fact.
**Sources:** [Name](https://...) · [Name](https://...)
**Next:** the hook question that the next page answers.
?? Quiz question || wrong || *right || wrong || one line on why     <- optional; the right answer starts with *
```

Rules: the file name and the first line carry the subtopic's ID from the shelf part files. Write fresh text (never copy Wikipedia or a book); check every fact against at least one reliable source and link it; say "reported" or "about" for figures that sources disagree on; cover the earliest history to the latest developments. Keep the humble, friendly voice of the site.

Then, from the repository root:

1. `python3 -I tools/explore/build_stories.py` (writes the story data and `links.json`)
2. `python3 -I tools/explore/build_explore.py` (adds the "Read the full story" links to the shelf pages; the links are added after the word count, so shelf page cuts never move)
3. `npm run build`, then publish as usual ([06](06-pull-requests.md)).

## 4. Hindi

Kritikesh's choice (4 Dec 2026): each batch goes live in English first and its Hindi twin follows in the next pull request. Until a story's Hindi file exists, the Hindi page shows the English text inside the Hindi frame. Write `hi/<ID>.md` with **the same number of pages (`##`) and the same blocks in the same order**, so the language switch lands on the same paragraph (see [15](15-languages-and-hindi.md)). Hindi labels: `**छोटा जवाब:**`, `**क्या आप जानते हैं?**`, `**स्रोत:**`, `**अगला:**`. The script warns if pages or blocks differ.

## 5. Progress

Kritikesh widened the job on 5 Dec 2026: every section of the Library gets full stories, not only the 12 shelves. His chosen order: **the whole tree first** (the 46 disciplines and 1,557 topics of `src/data/library/taxonomy.json`, in the theme order of `src/library-map.ts`: Cosmos & Matter, Life & Health, Mind & Meaning, Society & Power, Past & Peoples, Words, Arts & Media, Technology & Work), **then the shelves** (Movies from MOV-02 on, Books, Music, Musical Instruments, Cooking, Gardening, Sports and Games, Technology, Crochet, Knitting, Embroidery, Sewing). Each batch goes live as soon as it is done.

| Shelf | Stories live |
| --- | --- |
| Movies | MOV-01 Indian cinema: all 12 stories (MOV-01.1 to MOV-01.12, 61 pages), English 4 Dec 2026, Hindi 5 Dec 2026 |

## 6. Stories for the whole Library tree

Each topic of the tree (a code like `ASC.01.01`) gets one full story, written in exactly the same format as the shelf stories. The topic's smaller study units become the `###` smaller questions.

- **Write** `tools/library-tree/stories/<DISCIPLINE>/<CODE>.md` (for example `ASC/ASC.01.01.md`), first line `# ASC.01.01 Title`. Hindi twin: `.../<DISCIPLINE>/hi/<CODE>.md`, same pages and blocks.
- **Build** `python3 -I tools/library-tree/build_tree_stories.py`, then `npm run build`. It writes `src/data/tree/<DISCIPLINE>.json` (and `hi/`).
- **Pages** `/library/map/<discipline>/<code>-<slug>/` and `/2/`, `/3/` … The discipline page shows "Read the full story" under each written topic and a count pill at the top; the story's right rail lists the branch, with unwritten topics marked "coming".
- **Code** `src/tree-stories.ts`, `src/components/library/TreeStoryPage.astro`, route `src/pages/[...lang]/library/map/[field]/[...page].astro`.

**Announce on the home page (his rule, 5 Dec 2026: do it with every batch from now on).**
- *Just hatched* (top of the home page): `src/data/fresh.ts`. For a normal batch, put 1 or 2 new lines at the top of the first slide (the "Fresh on the tree" slide) and drop its oldest lines, keeping 5. When a whole field is finished, add a new slide of 5 lines at the top and drop the last slide, so there are always 6 slides; for a single item, add one line at the top of the first slide as in docs/17.
- *Newly added courses* (Read deeper band at the bottom): `src/data/courses.ts`, newest first. A tree discipline is a course: give its `field` and the topic and page counts fill in by themselves; `growing: true` adds "more chapters coming" until the discipline is complete. Add a new card when a new discipline starts, and remove `growing` when it ends.

| Discipline | Stories live |
| --- | --- |
| Astronomy & Cosmos (ASC) | ASC.01 Astronomy: all 5 topics (ASC.01.01 to ASC.01.05, 15 pages), English and Hindi 5 Dec 2026; ASC.02 Astrophysics: all 6 topics (ASC.02.01 to ASC.02.06, 18 pages), English and Hindi 5 Dec 2026; ASC.03 Cosmology: all 6 topics (ASC.03.01 to ASC.03.06, 18 pages), English and Hindi 5 Dec 2026; ASC.04 Planetary science: all 4 topics (ASC.04.01 to ASC.04.04, 12 pages), English and Hindi 5 Dec 2026; ASC.05 Space science and exploration: all 5 topics (ASC.05.01 to ASC.05.05, 15 pages), English and Hindi 5 Dec 2026; ASC.06 Theoretical and computational astrophysics: all 4 topics (ASC.06.01 to ASC.06.04, 12 pages), English and Hindi 5 Dec 2026 (ASC complete) |
| Physics (PPS) | PPS.01 Acoustics and wave science: all 4 topics (PPS.01.01 to PPS.01.04, 12 pages), English and Hindi 5 Dec 2026; PPS.02 Atomic, molecular and optical physics: all 4 topics (PPS.02.01 to PPS.02.04, 12 pages), English and Hindi 5 Dec 2026; PPS.03 Classical and applied mechanics: all 6 topics (PPS.03.01 to PPS.03.06, 18 pages), English and Hindi 5 Dec 2026; PPS.04 Condensed matter physics: all 6 topics (PPS.04.01 to PPS.04.06, 18 pages), English and Hindi 5 Dec 2026; PPS.05 Electromagnetism and photonics: all 4 topics (PPS.05.01 to PPS.05.04, 12 pages; Optics uses its 6 units), English and Hindi 5 Dec 2026; PPS.06 Mathematical physics: all 3 topics (PPS.06.01 to PPS.06.03, 9 pages), English and Hindi 5 Dec 2026; PPS.07 Nuclear and particle physics: all 5 topics (PPS.07.01 to PPS.07.05, 15 pages; Standard Model uses its 6 units), English and Hindi 5 Dec 2026; PPS.08 Plasma physics: all 4 topics (PPS.08.01 to PPS.08.04, 12 pages), English and Hindi 5 Dec 2026; PPS.09 Quantum physics: all 5 topics (PPS.09.01 to PPS.09.05, 15 pages), English and Hindi 5 Dec 2026; PPS.10 Relativity and gravitation: all 4 topics (PPS.10.01 to PPS.10.04, 12 pages), English and Hindi 5 Dec 2026; PPS.11 Thermodynamics and statistical physics: all 5 topics (PPS.11.01 to PPS.11.05, 15 pages), English and Hindi 5 Dec 2026. **Physics complete: 50 topics, 150 pages, English and Hindi.** |
| Chemistry (CHE) | CHE.01 Analytical chemistry: all 5 topics (CHE.01.01 to CHE.01.05, 15 pages; Chromatography and Spectroscopy use their 6 units), English and Hindi 5 Dec 2026; CHE.02 Biochemistry and chemical biology: all 4 topics (CHE.02.01 to CHE.02.04, 12 pages), English and Hindi 5 Dec 2026; CHE.03 Computational and theoretical chemistry: all 4 topics (CHE.03.01 to CHE.03.04, 12 pages), English and Hindi 5 Dec 2026; CHE.04 Green and sustainable chemistry: all 3 topics (CHE.04.01 to CHE.04.03, 9 pages), English and Hindi 5 Dec 2026; CHE.05 Inorganic chemistry: all 5 topics (CHE.05.01 to CHE.05.05, 15 pages; Coordination chemistry uses its 6 units), English and Hindi 5 Dec 2026; CHE.06 Organic chemistry: CHE.06.01 to CHE.06.03 (9 pages), English and Hindi 5 Dec 2026; CHE.06.04 to CHE.06.06 (9 pages; Reaction mechanisms uses its 7 units), English and Hindi 5 Dec 2026; CHE.07 Physical chemistry: CHE.07.01 to CHE.07.03 (9 pages), English and Hindi 5 Dec 2026; CHE.07.04 to CHE.07.07 (12 pages; Thermodynamics and chemical equilibrium uses its 6 units), English and Hindi 5 Dec 2026; CHE.08 Polymer chemistry: CHE.08.01 to CHE.08.03 (9 pages), English and Hindi 5 Dec 2026; CHE.09 Radiochemistry and nuclear chemistry: CHE.09.01 to CHE.09.02 (6 pages), English and Hindi 5 Dec 2026. **Chemistry complete: 39 topics, 117 pages, English and Hindi.** |
| Mathematics & Statistics (FMS) | FMS.01 Algebra: all 4 topics (FMS.01.01 to FMS.01.04, 12 pages; Abstract, Linear algebra and Number theory use their 4 units), English and Hindi 5 Dec 2026; FMS.02 Analysis: FMS.02.01 to FMS.02.03 (9 pages), English and Hindi 5 Dec 2026; FMS.02.04 to FMS.02.06 (9 pages; Real analysis uses its 6 units), English and Hindi 5 Dec 2026; FMS.03 Applied mathematics: FMS.03.01 to FMS.03.04 (12 pages), English and Hindi 5 Dec 2026; FMS.03.05 to FMS.03.07 (9 pages), English and Hindi 5 Dec 2026 (FMS.03 complete); FMS.04 Discrete mathematics: FMS.04.01 to FMS.04.03 (9 pages), English and Hindi 5 Dec 2026; FMS.04.04 to FMS.04.05 (6 pages; Graph theory uses its 6 units), English and Hindi 5 Dec 2026 (FMS.04 complete); FMS.05 Geometry and topology: FMS.05.01 to FMS.05.03 (9 pages), English and Hindi 5 Dec 2026; FMS.05.04 to FMS.05.06 (9 pages), English and Hindi 5 Dec 2026 (FMS.05 complete); FMS.06 Logic and foundations: FMS.06.01 to FMS.06.03 (9 pages), English and Hindi 5 Dec 2026; FMS.06.04 to FMS.06.05 (6 pages), English and Hindi 5 Dec 2026 (FMS.06 complete); FMS.07 Operations research: FMS.07.01 to FMS.07.03 (9 pages), English and Hindi 5 Dec 2026; FMS.07.04 to FMS.07.05 (6 pages), English and Hindi 5 Dec 2026 (FMS.07 complete); FMS.08 Statistics: FMS.08.01 to FMS.08.03 (9 pages), English and Hindi 5 Dec 2026; FMS.08.04 to FMS.08.06 (9 pages), English and Hindi 5 Dec 2026; FMS.08.07 to FMS.08.09 (9 pages), English and Hindi 5 Dec 2026 (Mathematics complete in English and Hindi: 47 topics, 141 pages) |
| Biology (BIO) | BIO.01 Biochemistry: BIO.01.01 to BIO.01.03 (9 pages; Enzyme kinetics uses its 6 units), English and Hindi 5 Dec 2026; BIO.01.04 to BIO.01.06 (9 pages; Metabolism uses its 5 units), English and Hindi 5 Dec 2026 (BIO.01 Biochemistry complete); BIO.02 Bioinformatics: BIO.02.01 to BIO.02.03 (9 pages), English and Hindi 5 Dec 2026; BIO.02.04 to BIO.02.05 (6 pages), English and Hindi 5 Dec 2026 (BIO.02 Bioinformatics complete); BIO.03 Cell biology: BIO.03.01 to BIO.03.03 (9 pages; cell cycle uses its 5 units, cell division its 3), English and Hindi 5 Dec 2026; BIO.03.04 to BIO.03.06 (9 pages; cell signalling uses its 5 units), English and Hindi 5 Dec 2026; BIO.03.07 to BIO.03.08 (6 pages; membranes use 3 units, organelles 5), English and Hindi 5 Dec 2026 (BIO.03 Cell biology complete); BIO.04 Developmental biology: BIO.04.01 to BIO.04.03 (9 pages), English and Hindi 5 Dec 2026; BIO.04.04 to BIO.04.05 (6 pages; stem cells uses its 6 units), English and Hindi 5 Dec 2026 (BIO.04 Developmental biology complete); BIO.05 Ecology: BIO.05.01 to BIO.05.03 (9 pages; ecosystem ecology uses its 5 units), English and Hindi 5 Dec 2026; BIO.05.04 to BIO.05.06 (9 pages; population ecology uses its 5 units), English and Hindi 5 Dec 2026 (BIO.05 Ecology complete); BIO.06 Evolutionary biology: BIO.06.01 to BIO.06.03 (9 pages; natural selection uses its 5 units), English and Hindi 5 Dec 2026; BIO.06.04 to BIO.06.06 (9 pages, completes BIO.06), English and Hindi 5 Dec 2026; BIO.07 Genetics and genomics: BIO.07.01 to BIO.07.03 (9 pages; epigenetics and gene regulation use their 5 units each), English and Hindi 6 Dec 2026; BIO.07.04 to BIO.07.05 (6 pages), English and Hindi 6 Dec 2026; BIO.07.06 to BIO.07.07 (6 pages, completes BIO.07), English and Hindi 6 Dec 2026; BIO.08 Immunology: BIO.08.01 to BIO.08.03 (9 pages; adaptive immunity uses its 6 units), English and Hindi 6 Dec 2026; BIO.08.04 to BIO.08.06 (9 pages), English and Hindi 6 Dec 2026; BIO.08.07 to BIO.08.08 (6 pages, completes BIO.08; innate immunity uses its 5 units), English and Hindi 6 Dec 2026; BIO.09 Microbiology: BIO.09.01 to BIO.09.03 (9 pages; bacteriology uses its 4 units, mycology its 3), English and Hindi 6 Dec 2026; BIO.09.04 to BIO.09.05 (6 pages, completes BIO.09; parasitology uses its 2 units, virology its 3), English and Hindi 6 Dec 2026; BIO.10 Molecular biology: BIO.10.01 to BIO.10.03 (9 pages; replication and repair uses its 6 units, gene expression its 3), English and Hindi 6 Dec 2026; BIO.10.04 to BIO.10.05 (6 pages, completes BIO.10; techniques uses its 3 units), English and Hindi 6 Dec 2026; BIO.11 Neuroscience: BIO.11.01 to BIO.11.03 (9 pages), English and Hindi 6 Dec 2026; BIO.11.04 to BIO.11.05 (6 pages, completes BIO.11), English and Hindi 6 Dec 2026; BIO.12 Physiology: BIO.12.01 to BIO.12.03 (9 pages), English and Hindi 6 Dec 2026; BIO.12.04 to BIO.12.06 (9 pages, completes BIO.12), English and Hindi 6 Dec 2026; BIO.13 Plant biology: BIO.13.01 to BIO.13.03 (9 pages; photosynthesis uses its 6 units), English and Hindi 6 Dec 2026; BIO.13.04 to BIO.13.05 (6 pages, completes BIO.13), English and Hindi 6 Dec 2026; BIO.14 Zoology: BIO.14.01 to BIO.14.03 (9 pages; animal behaviour uses its 6 units), English and Hindi 6 Dec 2026; BIO.14.04 to BIO.14.06 (9 pages, completes BIO.14), English and Hindi 6 Dec 2026. **Biology complete: 83 topics, 249 pages, English and Hindi.** |
| Anatomy & Structure (AMS) | AMS.01 Comparative anatomy: AMS.01.01 to AMS.01.03 (9 pages, completes AMS.01), English and Hindi 6 Dec 2026; AMS.02 Histology: AMS.02.01 to AMS.02.03 (9 pages; Epithelial tissues uses its 5 units), English and Hindi 6 Dec 2026; AMS.02.04 to AMS.02.05 (6 pages, completes AMS.02), English and Hindi 6 Dec 2026; AMS.03 Human anatomy: AMS.03.01 to AMS.03.03 (9 pages; Cardiovascular anatomy uses its 5 units), English and Hindi 6 Dec 2026; AMS.03.04 to AMS.03.06 (9 pages; Neuroanatomy uses its 7 units), English and Hindi 6 Dec 2026; AMS.03.07 to AMS.03.08 (6 pages, completes AMS.03), English and Hindi 6 Dec 2026; AMS.04 Morphogenesis: AMS.04.01 to AMS.04.02 (6 pages), English and Hindi 6 Dec 2026; AMS.04.03 to AMS.04.04 (6 pages, completes AMS.04), English and Hindi 6 Dec 2026; AMS.05 Structural biology: AMS.05.01 to AMS.05.03 (9 pages), English and Hindi 6 Dec 2026; AMS.05.04 to AMS.05.05 (6 pages), English and Hindi 6 Dec 2026. **Anatomy complete: 25 topics, 75 pages, English and Hindi.** |
| Health & Medicine (HSM) | HSM.01 Allied health and rehabilitation: HSM.01.01 to HSM.01.02 (6 pages), English and Hindi 6 Dec 2026; HSM.01.03 to HSM.01.04 (6 pages, completes HSM.01), English and Hindi 6 Dec 2026; HSM.02 Clinical medicine: HSM.02.01 to HSM.02.03 (9 pages; Cardiology uses its 6 units), English and Hindi 6 Dec 2026; HSM.02.04 to HSM.02.06 (9 pages: gastroenterology, family medicine, infectious diseases), English and Hindi 6 Dec 2026; HSM.02.07 to HSM.02.09 (9 pages: neurology with its 6 units, oncology, ophthalmology), English and Hindi 6 Dec 2026; HSM.02.10 to HSM.02.11 (6 pages: respiratory medicine, rheumatology; completes HSM.02), English and Hindi 6 Dec 2026; HSM.03 Dentistry: HSM.03.01 to HSM.03.03 (9 pages: dental anatomy and occlusion, endodontics, oral and maxillofacial surgery), English and Hindi 6 Dec 2026; HSM.03.04 to HSM.03.06 (9 pages: orthodontics, periodontology, prosthodontics; completes HSM.03), English and Hindi 6 Dec 2026 |
