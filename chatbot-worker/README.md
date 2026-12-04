# Ask the Sparoows: the AI helper's backend

The website is on GitHub Pages, which can only show files. An AI needs a secret key, and a secret key must never be in a web page.
So the page (`/ask/`) talks to this small program on Cloudflare (a **Worker**), and only the Worker talks to the AI.

## How one question is answered (RAG: Retrieval-Augmented Generation)

1. **Understand** (`PLAN_MODEL`, small and fast): reads the typed words, the voice note or the photo, and the chat so far.
   It writes one clear question and 3 to 6 search phrases in English and Hindi.
2. **Find** (`src/retrieve.ts`): runs every phrase through the site's own search engine (`src/scripts/search-engine.ts`)
   on `search-index.json` and `hi/search-index.json`, adds up the scores, and keeps the best pages.
3. **Write** (`ANSWER_MODEL`): answers from those pages first, citing them as [S1], [S2]; searches Google when the site
   does not cover it. The words stream to the page as they are written.

If Gemini's free limit is used up, a typed question goes to a **backup** model (Groq, text only, site pages only).
If that is also busy, the page still shows the closest site pages. Nothing is ever closed for a visitor.

Protection: only curioussparoows.com may call the Worker, each visitor may ask 6 questions a minute, and photos/voice notes are limited to about 2 MB.

## Put it live (one time, about 15 minutes, all in the browser)

1. **Gemini key:** open https://aistudio.google.com/apikey, sign in with Google, press **Create API key**, copy it.
2. **Groq key (backup, optional):** open https://console.groq.com/keys, sign in, **Create API Key**, copy it.
3. **Cloudflare:**
   - Open https://dash.cloudflare.com, go to **Workers & Pages** once (if it asks for a `workers.dev` name, choose one, e.g. `curioussparoows`).
   - Copy your **Account ID** (right side of that page).
   - Profile icon > **My Profile** > **API Tokens** > **Create Token** > template **Edit Cloudflare Workers** > Continue > Create. Copy the token.
4. **GitHub:** repository **Settings > Secrets and variables > Actions > New repository secret**. Add:
   `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `GEMINI_API_KEY`, and `GROQ_API_KEY` if you made one.
5. **Actions** tab > **Deploy the AI helper** > **Run workflow**. When it is green, the log shows the address, like
   `https://sparoows-ai.curioussparoows.workers.dev`.
6. Put that address in `src/site.config.ts` as `aiUrl`, and merge. The page now answers with AI.

Check it: open `https://<the address>/health`; it should say `{"ok":true}`.

## Change things

- Models: `ANSWER_MODEL`, `PLAN_MODEL`, `BACKUP_MODEL` in `wrangler.toml` (model names: https://ai.google.dev/gemini-api/docs/models).
- Limit per visitor: `[[ratelimits]]` in `wrangler.toml` (`period` can only be 10 or 60 seconds).
- How it answers (tone, Hindi rules, quiz mode): `SYSTEM_EN` and `SYSTEM_HI` in `src/index.ts`.
- Test the page search on your computer after building the site: `cd chatbot-worker && npm install && npm test`.
