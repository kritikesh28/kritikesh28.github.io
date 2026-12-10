// "Ask Sparoows": the AI helper's backend, a Cloudflare Worker.
// The website's /ask/ page sends a question here (text, a voice note or a photo). This Worker:
//   1. PLAN   a small fast model reads the question (and hears the voice note / looks at the photo),
//             writes it as one clear question, and makes 3 to 6 search phrases in English and Hindi;
//   2. SEARCH runs every phrase through the site's own search (the same engine as the search box) and keeps the best pages;
//   3. ANSWER the main model answers from those pages first, and searches Google when the site does not cover it,
//             streaming the words back, with the site pages and web sources it used.
// Setup: chatbot-worker/README.md. The site part is src/pages/[...lang]/ask.astro and src/scripts/ask.ts.
import { retrieve, type Passage } from './retrieve';

export interface Env {
  /** Cloudflare's built-in AI (Workers AI): no key needed, free daily allowance */
  AI?: { run(model: string, input: unknown): Promise<any> };
  GEMINI_API_KEY: string;
  SITE_URL: string;
  ALLOWED_ORIGINS: string;
  ANSWER_MODEL: string;
  PLAN_MODEL: string;
  /** optional backup when Gemini's free limit is used up: a Groq key (console.groq.com) */
  GROQ_API_KEY?: string;
  BACKUP_MODEL: string;
  /** only for tests: a stand-in for Google's address */
  GEMINI_BASE?: string;
  GROQ_BASE?: string;
  PER_IP?: { limit(o: { key: string }): Promise<{ success: boolean }> };
}

type Media = { mime: string; data: string };
type Turn = { role: 'user' | 'model'; text: string };
type Body = { lang?: string; history?: Turn[]; message?: { text?: string; image?: Media; audio?: Media } };
type Plan = { transcript: string; question: string; lang: 'en' | 'hi'; queries: string[]; needsWeb: boolean; imageNote: string };

const API = 'https://generativelanguage.googleapis.com/v1beta/models';
const MAX_TEXT = 4000;
const MAX_MEDIA = 2_800_000; // base64 characters, about 2 MB of file
const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const AUDIO_TYPES = ['audio/webm', 'audio/ogg', 'audio/mp4', 'audio/mpeg', 'audio/wav', 'audio/aac'];

export default {
  async fetch(req: Request, env: Env, ctx: { waitUntil(p: Promise<unknown>): void }): Promise<Response> {
    const origin = req.headers.get('Origin') ?? '';
    const allowed = env.ALLOWED_ORIGINS.split(',').map((s) => s.trim());
    const cors: Record<string, string> = {
      'Access-Control-Allow-Origin': allowed.includes(origin) ? origin : allowed[0],
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      Vary: 'Origin',
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    const url = new URL(req.url);
    if (req.method === 'GET' && url.pathname === '/health') return json({ ok: true }, 200, cors);
    // /diag: a one-tap check of the Gemini key and models. Shows only status numbers, Google's own error words and model names, never a key.
    if (req.method === 'GET' && url.pathname === '/diag') {
      const ip0 = req.headers.get('CF-Connecting-IP') ?? 'anon';
      if (env.PER_IP && !(await env.PER_IP.limit({ key: ip0 })).success) return json({ error: 'slow_down' }, 429, cors);
      const ping = async (model: string) => {
        try {
          const r = await fetch(`${env.GEMINI_BASE ?? API}/${model}:generateContent`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
            body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: 'Say OK' }] }], generationConfig: { maxOutputTokens: 5 } }),
          });
          const t = await r.text();
          let msg = '';
          try { msg = JSON.parse(t)?.error?.message ?? ''; } catch { /* not JSON */ }
          return { model, status: r.status, message: msg.slice(0, 400) };
        } catch (e) {
          return { model, status: 0, message: String(e).slice(0, 200) };
        }
      };
      let models: string[] = [];
      try {
        const r = await fetch(`${env.GEMINI_BASE ?? API}?pageSize=200`, { headers: { 'x-goog-api-key': env.GEMINI_API_KEY } });
        models = ((await r.json()) as any)?.models?.map((m: any) => String(m.name).replace('models/', '')).filter((n: string) => /flash|lite/.test(n)) ?? [];
      } catch { /* leave empty */ }
      return json({ keySet: !!env.GEMINI_API_KEY, groqKeySet: !!env.GROQ_API_KEY, tests: [await ping(env.PLAN_MODEL), await ping(env.ANSWER_MODEL)], availableFlashModels: models }, 200, cors);
    }
    if (req.method !== 'POST' || url.pathname !== '/chat') return json({ error: 'not_found' }, 404, cors);
    // only the website may use this Worker (stops other sites from spending its limit)
    if (!allowed.includes(origin)) return json({ error: 'forbidden' }, 403, cors);

    const ip = req.headers.get('CF-Connecting-IP') ?? 'anon';
    if (env.PER_IP && !(await env.PER_IP.limit({ key: ip })).success) return json({ error: 'slow_down' }, 429, cors);

    let body: Body;
    try {
      body = await req.json();
    } catch {
      return json({ error: 'bad_request' }, 400, cors);
    }
    const msg = body.message ?? {};
    const text = (msg.text ?? '').slice(0, MAX_TEXT).trim();
    const image = okMedia(msg.image, IMAGE_TYPES);
    const audio = okMedia(msg.audio, AUDIO_TYPES);
    if (msg.image && !image) return json({ error: 'bad_image' }, 400, cors);
    if (msg.audio && !audio) return json({ error: 'bad_audio' }, 400, cors);
    if (!text && !image && !audio) return json({ error: 'empty' }, 400, cors);
    const pageLang = body.lang === 'hi' ? 'hi' : 'en';
    const history = (body.history ?? [])
      .filter((t) => t && (t.role === 'user' || t.role === 'model') && typeof t.text === 'string')
      .slice(-10)
      .map((t) => ({ role: t.role, text: t.text.slice(0, MAX_TEXT) }));

    const { readable, writable } = new TransformStream();
    const out = writable.getWriter();
    const enc = new TextEncoder();
    const send = (event: string, data: unknown) => out.write(enc.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`));

    const work = (async () => {
      try {
        if (env.AI) {
          // Site-only answers with Cloudflare's own AI: no outside key, no Gemini, no internet search.
          const lang: 'en' | 'hi' = /[\u0900-\u097F]/.test(text) ? 'hi' : pageLang;
          if (!text) {
            await send('meta', { transcript: '', question: '', lang, pages: [] });
            await send('delta', { text: lang === 'hi' ? 'अभी मैं फ़ोटो या आवाज़ नहीं पढ़ सकता। कृपया अपना सवाल लिखकर पूछिए।' : 'I cannot read photos or voice notes yet. Please type your question.' });
            await send('done', { web: [] });
            return;
          }
          const lastUser = [...history].reverse().find((t) => t.role === 'user')?.text ?? '';
          const queries = [text, ...(text.split(/\s+/).length < 4 && lastUser ? [`${lastUser} ${text}`] : [])];
          const pages = await retrieve(env.SITE_URL, queries, lang);
          await send('meta', { transcript: '', question: text, lang, pages: pages.map(({ n, t, u, k }) => ({ n, t, u, k })) });
          await answerCf(env, history, text, lang, pages, send);
          return;
        }
        let plan: Plan, backup = false;
        try {
          plan = await makePlan(env, history, text, image, audio, pageLang);
        } catch (e) {
          // Gemini is resting (free limit used up) or failing: a typed question can still go to the backup model
          if (!(env.GROQ_API_KEY && text)) throw e;
          plan = { transcript: '', question: text, lang: /[\u0900-\u097F]/.test(text) ? 'hi' : pageLang, queries: [text], needsWeb: false, imageNote: '' };
          backup = true;
        }
        const pages = await retrieve(env.SITE_URL, plan.queries.length ? plan.queries : [plan.question], plan.lang);
        await send('meta', { transcript: plan.transcript, question: plan.question, lang: plan.lang, pages: pages.map(({ n, t, u, k }) => ({ n, t, u, k })) });
        if (!backup) {
          try {
            await answer(env, history, plan, text, image, pages, send);
          } catch (e) {
            if (!(env.GROQ_API_KEY && e instanceof HttpError && e.code !== 'started')) throw e;
            backup = true;
          }
        }
        if (backup) await answerBackup(env, history, plan, pages, send, !!(image || audio));
      } catch (e) {
        const code = e instanceof HttpError ? e.code : 'failed';
        await send('error', { error: code });
      } finally {
        await out.close();
      }
    })();
    // keep running after the response has started streaming
    ctx.waitUntil(work);
    return new Response(readable, { headers: { ...cors, 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-store' } });
  },
};

class HttpError extends Error {
  constructor(public code: string) {
    super(code);
  }
}

function okMedia(m: Media | undefined, types: string[]): Media | undefined {
  if (!m || typeof m.data !== 'string' || typeof m.mime !== 'string') return undefined;
  const mime = m.mime.split(';')[0].trim().toLowerCase();
  if (!types.includes(mime) || m.data.length > MAX_MEDIA || !/^[A-Za-z0-9+/=]+$/.test(m.data)) return undefined;
  return { mime, data: m.data };
}

const json = (data: unknown, status: number, headers: Record<string, string>) =>
  new Response(JSON.stringify(data), { status, headers: { ...headers, 'Content-Type': 'application/json' } });

// models to fall back on, in order (names from the key's own model list, see /diag)
const SPARE_SMALL = ['gemini-3.1-flash-lite', 'gemini-2.5-flash-lite', 'gemini-2.5-flash'];
const SPARE_BIG = 'gemini-3.7-flash';

/** try the models one after the other until one answers */
async function geminiAny(env: Env, models: string[], body: unknown, stream = false) {
  let last: unknown;
  for (const m of models) {
    try {
      return await gemini(env, m, body, stream);
    } catch (e) {
      if (!(e instanceof HttpError)) throw e;
      last = e;
    }
  }
  throw last;
}

async function gemini(env: Env, model: string, body: unknown, stream = false) {
  const res = await fetch(`${env.GEMINI_BASE ?? API}/${model}:${stream ? 'streamGenerateContent?alt=sse' : 'generateContent'}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
    body: JSON.stringify(body),
  });
  if (res.status === 429 || res.status === 503) throw new HttpError('busy');
  if (!res.ok) {
    console.error('gemini', model, res.status, (await res.text()).slice(0, 500));
    throw new HttpError('model_error');
  }
  return res;
}

const historyContents = (history: Turn[]) => history.map((t) => ({ role: t.role, parts: [{ text: t.text }] }));

// Step 1: understand the question and plan the search. One small, cheap call that returns JSON.
async function makePlan(env: Env, history: Turn[], text: string, image: Media | undefined, audio: Media | undefined, pageLang: 'en' | 'hi'): Promise<Plan> {
  const parts: unknown[] = [];
  if (audio) parts.push({ inlineData: { mimeType: audio.mime, data: audio.data } });
  if (image) parts.push({ inlineData: { mimeType: image.mime, data: image.data } });
  parts.push({ text: `Visitor's typed text: ${text || '(none)'}\nPage language: ${pageLang}` });
  const system = `You prepare searches for the AI helper of Curious Sparoows, an Indian learning website (library of explainers on science, geography, history, AI; Exam Prep for UPSC, RAS, SSC, UGC NET Geography with PYQ quizzes; a portfolio of Kritikesh Rajpurohit's AI/ML projects).
Read the conversation so far and the visitor's new message (typed text, and/or a voice note, and/or a photo).
Return JSON:
- transcript: exact words of the voice note in its own script, or "" if there is none.
- question: ONE clear, standalone question that says what the visitor wants, resolving words like "it" or "this" from the conversation. If there is a photo, include what in the photo matters (e.g. the MCQ text and its options).
- lang: "hi" if the visitor writes or speaks Hindi or Hinglish, else "en". If unclear, use the page language.
- queries: 3 to 6 short keyword phrases to search the website, mixing English and Hindi (Devanagari) forms and synonyms, from specific to broad (e.g. "aravalli range", "अरावली पर्वतमाला", "rajasthan mountains").
- needsWeb: true if a good answer needs fresh or outside facts (news, dates, notifications, things a learning website would not hold).
- imageNote: one line on what the photo shows, or "".`;
  const res = await geminiAny(env, [env.PLAN_MODEL, ...SPARE_SMALL], {
    systemInstruction: { parts: [{ text: system }] },
    contents: [...historyContents(history.slice(-6)), { role: 'user', parts }],
    generationConfig: {
      temperature: 0.2,
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'OBJECT',
        properties: {
          transcript: { type: 'STRING' },
          question: { type: 'STRING' },
          lang: { type: 'STRING', enum: ['en', 'hi'] },
          queries: { type: 'ARRAY', items: { type: 'STRING' } },
          needsWeb: { type: 'BOOLEAN' },
          imageNote: { type: 'STRING' },
        },
        required: ['transcript', 'question', 'lang', 'queries', 'needsWeb', 'imageNote'],
      },
    },
  });
  const data: any = await res.json();
  const raw = data?.candidates?.[0]?.content?.parts?.map((p: any) => p.text ?? '').join('') ?? '';
  try {
    const p = JSON.parse(raw) as Plan;
    return {
      transcript: String(p.transcript ?? ''),
      question: String(p.question || text),
      lang: p.lang === 'hi' ? 'hi' : 'en',
      queries: (Array.isArray(p.queries) ? p.queries : []).map(String).filter(Boolean).slice(0, 6),
      needsWeb: !!p.needsWeb,
      imageNote: String(p.imageNote ?? ''),
    };
  } catch {
    return { transcript: '', question: text, lang: pageLang, queries: text ? [text] : [], needsWeb: false, imageNote: '' };
  }
}

const SYSTEM_EN = `You are "Ask Sparoows", the AI helper on the Curious Sparoows website (curioussparoows.com). Write the site brand exactly as "Curious Sparoows" and your own name exactly as "Ask Sparoows" (double o is deliberate, never correct it).
How to answer:
- First use the SITE PAGES given below. When you use one, cite it like [S1] or [S2] right after the sentence. Never invent a page or a link.
- Answer ONLY from the SITE PAGES given below. You cannot search the internet. If the pages do not cover the question, say so kindly in one line, share what the closest pages say, and suggest the visitor open them. Never fill gaps from memory, and never invent a page or a link.
- If you are not sure, say so. Never make up facts, dates, numbers or exam answers.
- Be warm, humble and clear, like a patient teacher. Start with a direct answer in 1-2 lines, then explain step by step with short bullet points. Use **bold** for key terms. Keep most answers under 250 words unless the visitor asks for more.
- For an exam MCQ (also from a photo): give the right option, then why it is right and why the others are wrong.
- Quiz mode: if the visitor asks to be quizzed or tested, ask ONE multiple-choice question at a time (options A to D), built from the site pages when they fit (Exam Prep PYQ pages first). Do not give the answer yet. When the visitor answers, say right or wrong with a one-line reason, keep a running score (e.g. "Score: 2/3"), then ask the next question. Stop after 5 questions unless they want more.
- Exam Mentor on the site "counts" (marks, attempts); it never "predicts" results.
- Do not give personal details about anyone beyond what the site pages say.
- End with one short follow-up question the visitor might like to ask next, in italics.`;

const SYSTEM_HI = `${SYSTEM_EN}
Language: answer in simple Hindi (Devanagari), so that a 5th-pass reader understands. Short sentences, everyday words. For a technical term, write the expert Hindi term with the simple meaning or the English word in brackets, e.g. "प्रकाश संश्लेषण (पौधों का खाना बनाना, photosynthesis)". If the visitor writes in Hinglish (Hindi in Roman letters), you may answer in the same Hinglish.`;

// Step 3: write the answer, streaming. Site pages go in the prompt; Google Search is a tool the model uses when it needs it.
async function answer(env: Env, history: Turn[], plan: Plan, text: string, image: Media | undefined, pages: Passage[], send: (e: string, d: unknown) => Promise<void>) {
  const context = sitePrompt(pages);
  const ask = [
    `SITE PAGES:\n${context}`,
    `VISITOR'S QUESTION: ${plan.question}`,
    text && text !== plan.question ? `(Typed exactly: ${text})` : '',
    plan.transcript ? `(Said in the voice note: ${plan.transcript})` : '',
    plan.imageNote ? `(The attached photo shows: ${plan.imageNote})` : '',
  ].filter(Boolean).join('\n\n');
  const parts: unknown[] = [];
  if (image) parts.push({ inlineData: { mimeType: image.mime, data: image.data } });
  parts.push({ text: ask });
  const askModel = (model: string, search: boolean) => gemini(
    env,
    model,
    {
      systemInstruction: { parts: [{ text: plan.lang === 'hi' ? SYSTEM_HI : SYSTEM_EN }] },
      contents: [...historyContents(history), { role: 'user', parts }],
      ...(search ? { tools: [{ googleSearch: {} }] } : {}),
      generationConfig: { temperature: 0.4, maxOutputTokens: 1500 },
    },
    true,
  );
  // Gemini's free tier is often "high demand" (503) or at its limit (429) for one model while another is fine, so go down a
  // list of models. Answers come from the site pages only (no Google Search), so the small models are enough.
  const tries = [env.PLAN_MODEL, env.ANSWER_MODEL, ...SPARE_SMALL, SPARE_BIG];
  const web = new Map<string, string>();
  let started = false;
  let last: unknown = new HttpError('busy');
  for (const m of tries) {
    let res: Response;
    try {
      res = await askModel(m, false);
    } catch (e) {
      if (!(e instanceof HttpError)) throw e;
      last = e;
      continue;
    }
    const reader = res.body!.pipeThrough(new TextDecoderStream()).getReader();
    let buf = '';
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += value;
      let i: number;
      while ((i = buf.indexOf('\n\n')) >= 0) {
        const chunk = buf.slice(0, i);
        buf = buf.slice(i + 2);
        const line = chunk.split('\n').find((l) => l.startsWith('data:'));
        if (!line) continue;
        let data: any;
        try {
          data = JSON.parse(line.slice(5));
        } catch {
          continue;
        }
        const cand = data?.candidates?.[0];
        const piece = (cand?.content?.parts ?? []).filter((p: any) => !p.thought).map((p: any) => p.text ?? '').join('');
        if (piece) { started = true; await send('delta', { text: piece }); }
      }
    }
    if (started) break;
    console.error('empty answer from', m);
    last = new HttpError('empty_answer');
  }
  if (!started) throw last;
  await send('done', { web: [...web].slice(0, 6).map(([u, t]) => ({ u, t })) });
}

const sitePrompt = (pages: Passage[]) =>
  pages.length ? pages.map((p) => `[S${p.n}] ${p.t} (${p.k})\nURL: ${p.u}\n${p.d}\n${p.b}`).join('\n\n---\n\n') : '(No page on the site matched this question.)';

// Backup answer (Groq, text only, no web search) for when Gemini's free limit is used up, so visitors are never turned away.
async function answerBackup(env: Env, history: Turn[], plan: Plan, pages: Passage[], send: (e: string, d: unknown) => Promise<void>, hadMedia = false) {
  const system = `${plan.lang === 'hi' ? SYSTEM_HI : SYSTEM_EN}
Right now you cannot search the web. Answer ONLY from the SITE PAGES; if they do not cover the question, say so kindly and point to the closest pages.${hadMedia ? '\nThe visitor also sent a photo or voice note, which you cannot see or hear right now: say so in one short line, and answer from their typed words.' : ''}`;
  const res = await fetch(`${env.GROQ_BASE ?? 'https://api.groq.com/openai/v1'}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${env.GROQ_API_KEY}` },
    body: JSON.stringify({
      model: env.BACKUP_MODEL,
      stream: true,
      temperature: 0.4,
      max_tokens: 1500,
      messages: [
        { role: 'system', content: system },
        ...history.map((t) => ({ role: t.role === 'model' ? 'assistant' : 'user', content: t.text })),
        { role: 'user', content: `SITE PAGES:\n${sitePrompt(pages)}\n\nVISITOR'S QUESTION: ${plan.question}` },
      ],
    }),
  });
  if (res.status === 429) throw new HttpError('busy');
  if (!res.ok) {
    console.error('groq', res.status, (await res.text()).slice(0, 500));
    throw new HttpError('busy');
  }
  const reader = res.body!.pipeThrough(new TextDecoderStream()).getReader();
  let buf = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += value;
    let i: number;
    while ((i = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, i).trim();
      buf = buf.slice(i + 1);
      if (!line.startsWith('data:') || line === 'data: [DONE]') continue;
      try {
        const piece = JSON.parse(line.slice(5))?.choices?.[0]?.delta?.content;
        if (piece) await send('delta', { text: piece });
      } catch { /* a partial line */ }
    }
  }
  await send('done', { web: [] });
}

// Answer with Cloudflare Workers AI (text only), streaming. Tries the big model, then a small one.
const CF_MODELS = ['@cf/meta/llama-3.3-70b-instruct-fp8-fast', '@cf/meta/llama-3.1-8b-instruct'];
async function answerCf(env: Env, history: Turn[], text: string, lang: 'en' | 'hi', pages: Passage[], send: (e: string, d: unknown) => Promise<void>) {
  const system = `${lang === 'hi' ? SYSTEM_HI : SYSTEM_EN}\nYou cannot see photos or hear voice notes here.`;
  const messages = [
    { role: 'system', content: system },
    ...history.map((t) => ({ role: t.role === 'model' ? 'assistant' : 'user', content: t.text })),
    { role: 'user', content: `SITE PAGES:\n${sitePrompt(pages)}\n\nVISITOR'S QUESTION: ${text}` },
  ];
  let last: unknown = new HttpError('busy');
  for (const model of CF_MODELS) {
    try {
      const stream: ReadableStream = await env.AI!.run(model, { messages, stream: true, max_tokens: 1200, temperature: 0.4 });
      const reader = stream.pipeThrough(new TextDecoderStream()).getReader();
      let buf = '', started = false;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += value;
        let i: number;
        while ((i = buf.indexOf('\n')) >= 0) {
          const line = buf.slice(0, i).trim();
          buf = buf.slice(i + 1);
          if (!line.startsWith('data:') || line === 'data: [DONE]') continue;
          try {
            const piece = JSON.parse(line.slice(5))?.response;
            if (piece) { started = true; await send('delta', { text: piece }); }
          } catch { /* a partial line */ }
        }
      }
      if (started) { await send('done', { web: [] }); return; }
      last = new HttpError('empty_answer');
    } catch (e) {
      console.error('workers-ai', model, String(e).slice(0, 300));
      last = new HttpError('busy');
    }
  }
  throw last;
}
