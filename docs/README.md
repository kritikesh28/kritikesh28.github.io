# Handbook: running the Curious Sparoows website on your own

This folder explains, step by step, every task needed to keep the website **curioussparoows.com** running and growing. It is written so that anyone, with no coding background and no AI help, can follow it.

> **Start with [Vision and foundation](VISION.md)**: why this site exists and the ethical rules it never breaks.
>
> **If you only read one task guide:** to add a short library page, open [13 · Add to the library](13-add-to-the-library.md); for a longer article, open [02 · Write and publish a long read](02-write-and-publish-a-post.md) and follow it from step 1.

## Which guide do I need?

| I want to... | Read this |
| --- | --- |
| Understand what each account and service is for | [00 · Accounts and access](00-accounts-and-access.md) |
| Understand how the site works and where each file lives | [01 · How the site works](01-how-the-site-works.md) |
| Write and publish a long read (a full article) | [02 · Write and publish a long read](02-write-and-publish-a-post.md) |
| Add pictures to a post or page | [03 · Images](03-images.md) |
| Change my name, tagline, links, menu, categories, About or Now page | [04 · Edit pages and settings](04-edit-pages-and-settings.md) |
| Add or update a portfolio project | [05 · Portfolio projects](05-portfolio-projects.md) |
| Review, approve and publish changes someone else (or Claude) made | [06 · Pull requests: review and publish](06-pull-requests.md) |
| Run and preview the site on my own computer | [07 · Run the site on your computer](07-run-on-your-computer.md) |
| Fix something that broke | [08 · Fix problems](08-fix-problems.md) |
| Back up the site or restore it from a backup | [09 · Backup and restore](09-backup-and-restore.md) |
| Get help from Claude or any other AI, and the rules we work by | [10 · Working with AI and our rules](10-working-with-ai.md) |
| Add a Leaf, a new course (twig), a curious question, or update the library | [13 · Add to the library](13-add-to-the-library.md) |
| Update the Exam Prep section after changing the Curriculum Index or Exam Guide sheet, or add, change or remove a subject, exam or intro text | [14 · Exam Prep section](14-exam-prep.md) |
| Help aspirants find the site on Google and AI assistants (sitemaps, IndexNow, structured data) | [14 · Exam Prep section](14-exam-prep.md), part 8 |
| Correct an Encyclopedic Index (a Library shelf), or add pictures or videos to it | [16 · Library shelves](16-explore.md) |
| Update the Library tree from the Universal Index, place a new shelf, announce new uploads on the home page, add curious questions, the background sound, My story | [17 · The Library map](17-library-map.md) |
| The top-bar drop-down menus, the Portfolio shelves (projects, research, sketches, kitchen, garden), the home page bands and the About me band, the Curious Sparoows social links | [18 · Portfolio, menus and home page](18-portfolio-and-menus.md) |
| Put past-paper questions (PYQ) on the site as flip cards, quizzes and real MCQs, update them from the Word files, or link them from the Curriculum Index | [19 · PYQ practice](19-pyq-practice.md) |
| Add a talk to Mere Man Ki Baat…, change the home flip card, change the grateful note on every page, add a source to the Credits page, or read the copyright notes | [20 · Mere Man Ki Baat… and credits](20-aspirants-and-credits.md) |
| Write or correct a full story (the deep question-by-question pages behind a shelf subtopic) | [21 · Full stories](21-full-stories.md) |
| Translate a page into Hindi, follow the easy-Hindi rules, or add a new language | [15 · Languages and Hindi](15-languages-and-hindi.md) |
| Understand the plan for the library | [11 · Library plan](11-library-plan.md) |
| See what is waiting to be done, and what to do first | [12 · Pending task list](12-task-list.md) |
| Understand the mission and the ethics everything rests on | [Vision and foundation](VISION.md) |

## The three golden rules

1. **Nothing is lost.** Every change is saved in GitHub's history and can be undone (see [08 · Fix problems](08-fix-problems.md), "Undo a change").
2. **Publishing = saving to the `main` branch.** About two minutes after a change reaches `main`, the live site updates by itself.
3. **When unsure, use a pull request.** A pull request lets you look at a change before it goes live (see [06](06-pull-requests.md)).

## Where the backups are

- **Main copy:** GitHub, <https://github.com/kritikesh28/kritikesh28.github.io>
- **Backup copy:** Google Drive, folder "Digital Ecosystem - Claude Project Files" › "Curious Sparoows Website (backup)". See [09 · Backup and restore](09-backup-and-restore.md).
- **Exam Prep data source:** the Curriculum Index and Exam Guide Google Sheets, in the Drive library folder `06_EXAM_GUIDE_RPSC_RSSB`. See [14](14-exam-prep.md).

_Last updated: 19 November 2026 (guide 20: renamed Mere Man Ki Baat… in Hinglish on both languages, home flip card; guide 15 section 7: switching language keeps the reader's place). Before that: 18 November 2026 (guide 19: Rajasthan real questions sorted by syllabus topic, question-source line, copyright rules). Before that: 15 November 2026 (guide 19, PYQ practice, added; then Curriculum Index topics linked to PYQ cards with "notes coming soon" notes). Before that: 14 November 2026 (guide 18 added). Before that: 2 November 2026 (Exam Prep section added; site made bilingual, English and Hindi). When you change how something works, update the guide for it and the date here._
