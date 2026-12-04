// Full stories of the Library TREE: one deep, question-by-question story per topic of The Universal Index of Human
// Knowledge. Guide: docs/21-full-stories.md (part 6). The data in src/data/tree/ is made by
// tools/library-tree/build_tree_stories.py from tools/library-tree/stories/<FIELD>/<TOPIC>.md. Do not edit the JSON by hand.
import type { Story } from './stories';
import { FIELDS, fieldSlug } from './library-map';

export type TreeStory = Story & { field: string; branch: string };
type TreeFile = { field: string; stories: TreeStory[] };

const files = import.meta.glob<TreeFile>('./data/tree/*.json', { eager: true, import: 'default' });
const filesHi = import.meta.glob<TreeFile>('./data/tree/hi/*.json', { eager: true, import: 'default' });

/** Every written story of a discipline, in tree order (English) */
export const treeStoriesOf = (field: string): TreeStory[] => files[`./data/tree/${field}.json`]?.stories ?? [];
/** The Hindi text of a tree story, if written */
export const treeStoryHi = (field: string, id: string): TreeStory | undefined =>
  filesHi[`./data/tree/hi/${field}.json`]?.stories.find((s) => s.id === id);
/** The story for one topic (or branch) code, if written */
export const treeStoryFor = (code: string): TreeStory | undefined => treeStoriesOf(code.slice(0, 3)).find((s) => s.id === code);
/** Every written tree story, in tree order */
export const allTreeStories = (): TreeStory[] => FIELDS.flatMap((f) => treeStoriesOf(f.code));

/** Every page of every tree story, for the routes (both languages use the same params) */
export const treeStoryPaths = () =>
  FIELDS.flatMap((f) =>
    treeStoriesOf(f.code).flatMap((s) =>
      s.pages.map((_, n) => {
        const slug = s.url.split('/').filter(Boolean).at(-1)!;
        return { params: { field: fieldSlug(f.code), page: n === 0 ? slug : `${slug}/${n + 1}` }, props: { field: f.code, id: s.id, n } };
      }),
    ),
  );

/** Stories, pages and words written so far for a discipline */
export const treeStats = (field: string) => {
  const st = treeStoriesOf(field);
  return { stories: st.length, pages: st.reduce((a, s) => a + s.pages.length, 0), words: st.reduce((a, s) => a + s.words, 0) };
};
