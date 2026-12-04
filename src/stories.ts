// The Library's "full stories": deep, question-by-question pages behind each shelf subtopic. Guide: docs/21-full-stories.md
// The data in src/data/stories/ is made by tools/explore/build_stories.py from tools/explore/stories/<topic>/<ID>.md.
// Do not edit the JSON by hand.

export type Quiz = { q: string; opts: string[]; a: number; why: string };
export type StoryPage = { q: string; html: string; words: number; heads: string[]; quiz: Quiz[] };
export type Story = { id: string; title: string; url: string; section: string; intro: string; pages: StoryPage[]; words: number };
type StoryFile = { slug: string; stories: Story[] };

const files = import.meta.glob<StoryFile>('./data/stories/*.json', { eager: true, import: 'default' });
const filesHi = import.meta.glob<StoryFile>('./data/stories/hi/*.json', { eager: true, import: 'default' });

/** Every story of a shelf, in shelf order (English) */
export const storiesOf = (slug: string): Story[] => files[`./data/stories/${slug}.json`]?.stories ?? [];
/** The Hindi text of a story, if written */
export const storyHi = (slug: string, id: string): Story | undefined =>
  filesHi[`./data/stories/hi/${slug}.json`]?.stories.find((s) => s.id === id);
/** A shelf's stories that belong to one Section (e.g. 'MOV-01') */
export const storiesInSection = (slug: string, section: string) => storiesOf(slug).filter((s) => s.section === section);
/** The story whose ID is exactly this one (a story for a whole Section has the Section's ID) */
export const storyById = (slug: string, id: string) => storiesOf(slug).find((s) => s.id === id);

/** Address of page n (from 0): the first page keeps the story's address, the rest add 2/, 3/ ... */
export const storyPageUrl = (s: Story, n: number) => (n === 0 ? s.url : `${s.url}${n + 1}/`);

/** Every story page of every shelf, for the routes in both languages */
export const storyPaths = () =>
  Object.values(files).filter((f) => f.stories).flatMap((f) =>
    f.stories.flatMap((s) =>
      s.pages.map((_, n) => {
        const slug = s.url.split('/').filter(Boolean).at(-1)!;
        return { params: { topic: f.slug, page: n === 0 ? slug : `${slug}/${n + 1}` }, props: { id: s.id, n } };
      }),
    ),
  );

/** Total stories and pages written so far (for the shelf page) */
export const storyStats = (slug: string) => {
  const st = storiesOf(slug);
  return { stories: st.length, pages: st.reduce((a, s) => a + s.pages.length, 0), words: st.reduce((a, s) => a + s.words, 0) };
};
