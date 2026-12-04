# 08 · Fix problems

[Back to the handbook](README.md)

## The Actions tab shows a red cross (the build failed)

The live site is unaffected; it keeps the last working version.

1. Click the **Actions** tab, then the failed run, then the **build** job.
2. Open the step with the red cross and read the last red lines. They usually name the file and the problem.

| The error mentions... | Likely cause | Fix |
| --- | --- | --- |
| `category` or `Invalid enum value` | The category is misspelled or not in the list | Use one of the slugs in [02](02-write-and-publish-a-post.md) |
| `date` or `Invalid date` | Date not written as YEAR-MONTH-DAY | e.g. `2026-10-25` |
| `title` or `description` `Required` | A front matter line is missing | Add it |
| `YAMLException` or `bad indentation` | A typo in the front matter: missing quote, colon or `---` | Compare with `POST_TEMPLATE.md` line by line. Titles containing `:` must be inside double quotes. |
| An image path | The picture file name or folder is wrong | Check spelling and that it's in `public/images/` |

3. Fix the file and commit again. A new run starts by itself.

## The change is merged but the site looks the same

- Wait 2 minutes and check the Actions tab for a green tick.
- Refresh with `Ctrl` + `Shift` + `R` (Mac: `Cmd` + `Shift` + `R`) to skip the browser's saved copy.
- Check the post has `draft: false`.

## The site shows "404" or the domain stopped working

- Check the domain hasn't expired at the registrar.
- In the repository: **Settings** › **Pages**. The source should be **GitHub Actions** and the custom domain `curioussparoows.com`.
- Check `public/CNAME` still contains `curioussparoows.com`.

## Undo a change

- **Undo a merged pull request:** open the merged pull request and click **Revert** near the bottom. This creates a new pull request that undoes it; merge that.
- **See an old version of a file:** open the file, click **History**, pick a version.

## Re-run the publish job by hand

Actions tab › **Deploy site to GitHub Pages** (left) › **Run workflow** › **Run workflow**.

## Contact form emails stopped

Sign in to Formspree and check the form is active and the monthly limit isn't reached. The form address is `formspreeUrl` in `src/site.config.ts`.

## Exam Prep problems

- **A topic or exam is wrong or missing on the site:** fix it in the Google Sheet, then rebuild the data ([14](14-exam-prep.md), part 4). The site only changes after a rebuild.
- **The rebuild script prints far fewer topics than before:** a sheet tab or column was renamed. Rename it back, or change the name in `tools/exam-prep/build_data.py`.
- **A bar, width or colour set by a script doesn't show:** the site's security setting blocks inline `style="..."`. Set `element.style` in the script instead.
- **The IndexNow job fails with 403:** normal for a few days after the key is new. Run it again later (Actions › "Tell search engines about new pages (IndexNow)" › Run workflow). If it keeps failing, check that `public/a1a8670a13934983a9f2272ac3cd12f2.txt` still exists and holds the same 32 characters as its name.

## Search Console: "Crawled - currently not indexed"

**What it means:** Google visited the page and decided not to put it in search, for now. It is not a bug and not an error
on the page. Google does this when a page looks thin, looks like other pages on the site, or when a young site has many
more pages than Google trusts it with yet. A "Validate fix" can then "fail" simply because some pages are still waiting.

**What we did (5 Dec 2026):** the site had about 4,300 addresses in the sitemap, and most of them were pages Google sees as
weak. Now only real pages are offered to Google (about 2,400):

| Pages | Why they were weak | Now |
|---|---|---|
| Curriculum Index topic pages with no notes and no PYQ practice (822 English + 822 Hindi) | only an outline and "notes coming soon" | `noindex, follow` until the page has PYQ practice (rule in `[major].astro`: `noindex = !hasPyq`) |
| PYQ topic pages `/exam-prep/pyq/topic/…` (100 + 100) | the same flip cards as the full decks, plus "notes coming soon" | `noindex, follow` |
| Library tag pages, site search, AI helper | a few links or an empty tool | `noindex, follow` |
| "Why a timer, and why two?" (about 600 words) | the same text on every quiz and flip-card page | the full text lives once on `/exam-prep/pyq/#why-timer`; quiz pages show the short line and a link |

Visitors still see every page and every link still works. `noindex` pages leave the sitemap automatically
(`src/integrations/sitemap-noindex.mjs`). When you write notes for a Curriculum Index topic, change the `noindex` rule
in `src/pages/[...lang]/exam-prep/curriculum-index/[subject]/[major].astro` so that page joins Google again.

**In Search Console after the change is live:** Sitemaps › open `sitemap-index.xml` › "Resubmit"; then Pages ›
"Crawled - currently not indexed" › "Validate fix" again. Use URL Inspection › "Request indexing" only for a few of the
most important pages (home, Exam Prep, PYQ, Library), about 10 a day. Expect weeks, not days. Pages that now say
`noindex` will move to "Excluded by 'noindex' tag": that is expected and fine for pages that are not in the sitemap.

**Rule for new sections:** do not publish hundreds of empty or "coming soon" pages to Google. Give a page `noindex`
until it has its own text, and keep big repeated text blocks on one page with a link to it.
