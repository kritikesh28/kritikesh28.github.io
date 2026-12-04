// The AI helper page (/ask/, src/pages/[...lang]/ask.astro): chat with text, a voice note or a photo.
// It sends the question to the backend (SITE.aiUrl, the Worker in chatbot-worker/) and shows the answer as it streams in,
// with the site pages and web pages it used. When the backend is not set up or fails, it still answers with site search results.
import { loadIndex, search, type Item } from './search-engine';

type Words = Record<string, string>;
type Config = { lang: 'en' | 'hi'; api: string; words: Words; library: string };
type Turn = { role: 'user' | 'model'; text: string };
type Media = { mime: string; data: string; url: string };
type Page = { n: number; t: string; u: string; k: string };

const STORE = 'sparoows-ask';

export function initAsk(signal: AbortSignal) {
  const root = document.querySelector<HTMLElement>('[data-ask]');
  if (!root) return;
  const cfg: Config = JSON.parse(root.dataset.ask!);
  const W = cfg.words;
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const log = $('[data-log]'), form = $<HTMLFormElement>('[data-form]'), input = $<HTMLTextAreaElement>('[data-input]');
  const fileIn = $<HTMLInputElement>('[data-file]'), preview = $('[data-preview]'), previewImg = $<HTMLImageElement>('[data-preview-img]');
  const mic = $<HTMLButtonElement>('[data-mic]'), timer = $('[data-timer]'), sendBtn = $<HTMLButtonElement>('[data-send]');

  let history: Turn[] = [];
  let image: Media | undefined;
  let busy = false;

  // ---- keep the chat when the visitor opens a linked page and comes back (this visit only) ----
  const saved = sessionStorage.getItem(`${STORE}-${cfg.lang}`);
  if (saved) {
    try {
      const s = JSON.parse(saved) as { history: Turn[]; html: string };
      history = s.history;
      log.innerHTML = s.html;
      if (history.length) root.classList.add('chatting');
      log.querySelectorAll<HTMLElement>('.msg.ai').forEach(wireActions);
    } catch { /* ignore a broken copy */ }
  }
  const save = () => sessionStorage.setItem(`${STORE}-${cfg.lang}`, JSON.stringify({ history: history.slice(-20), html: log.innerHTML }));
  // keep the newest words and the typing box in view (not the footer below them)
  const bottom = () => form.scrollIntoView({ block: 'end', behavior: 'smooth' });

  // ---- typing ----
  const grow = () => { input.style.height = 'auto'; input.style.height = `${Math.min(input.scrollHeight, 200)}px`; };
  input.addEventListener('input', grow);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); }
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text && !image) return;
    ask({ text, image });
  });
  root.querySelectorAll<HTMLButtonElement>('[data-chip]').forEach((b) => b.addEventListener('click', () => ask({ text: b.textContent!.trim() })));
  $('[data-new]').addEventListener('click', () => {
    speechSynthesis?.cancel();
    history = []; log.innerHTML = ''; root.classList.remove('chatting');
    sessionStorage.removeItem(`${STORE}-${cfg.lang}`); input.focus();
  });

  // ---- a question sent from the home page box (?q=...) is asked straight away ----
  const fromUrl = new URLSearchParams(location.search).get('q')?.trim();
  if (fromUrl) {
    window.history.replaceState(window.history.state, '', location.pathname);
    setTimeout(() => ask({ text: fromUrl.slice(0, 4000) }), 0);
  }

  // ---- photo: button, paste or drag; made smaller in the browser before sending ----
  $('[data-photo]').addEventListener('click', () => fileIn.click());
  fileIn.addEventListener('change', () => { if (fileIn.files?.[0]) takePhoto(fileIn.files[0]); fileIn.value = ''; });
  input.addEventListener('paste', (e) => {
    const f = [...(e.clipboardData?.files ?? [])].find((f) => f.type.startsWith('image/'));
    if (f) { e.preventDefault(); takePhoto(f); }
  });
  form.addEventListener('dragover', (e) => e.preventDefault());
  form.addEventListener('drop', (e) => {
    const f = [...(e.dataTransfer?.files ?? [])].find((f) => f.type.startsWith('image/'));
    if (f) { e.preventDefault(); takePhoto(f); }
  });
  $('[data-remove]').addEventListener('click', () => setImage(undefined));
  function setImage(m: Media | undefined) {
    image = m;
    preview.hidden = !m;
    previewImg.src = m?.url ?? '';
  }
  async function takePhoto(file: File) {
    try { setImage(await shrink(file)); input.focus(); } catch { note(W.badPhoto); }
  }

  // ---- voice note: tap to start, tap again to send (stops by itself after 60 s) ----
  let rec: MediaRecorder | undefined, chunks: Blob[] = [], started = 0, tick = 0;
  const placeholder = input.placeholder, micLabel = mic.getAttribute('aria-label') ?? '';
  mic.addEventListener('click', async () => {
    if (rec?.state === 'recording') return rec.stop();
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') return note(W.noMic);
    let stream: MediaStream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { return note(W.micDenied); }
    const type = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'].find((t) => MediaRecorder.isTypeSupported(t));
    rec = new MediaRecorder(stream, type ? { mimeType: type, audioBitsPerSecond: 32000 } : undefined);
    chunks = [];
    rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    rec.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop());
      clearInterval(tick); timer.textContent = ''; mic.classList.remove('rec'); mic.setAttribute('aria-label', micLabel);
      input.placeholder = placeholder;
      const blob = new Blob(chunks, { type: rec!.mimeType || 'audio/webm' });
      if (blob.size < 1200) return; // a tap by mistake
      const data = await toBase64(blob);
      ask({ text: input.value.trim(), audio: { mime: blob.type, data, url: '' } });
    };
    rec.start();
    started = Date.now();
    mic.classList.add('rec'); mic.setAttribute('aria-label', mic.dataset.labelStop!);
    input.placeholder = W.listening;
    tick = window.setInterval(() => {
      const s = Math.floor((Date.now() - started) / 1000);
      timer.textContent = `0:${String(s).padStart(2, '0')}`;
      if (s >= 60) rec?.stop();
    }, 250);
  });
  signal.addEventListener('abort', () => { if (rec?.state === 'recording') rec.stop(); speechSynthesis?.cancel(); });

  // ---- asking ----
  async function ask(q: { text: string; image?: Media; audio?: Media }) {
    if (busy) return;
    busy = true; sendBtn.disabled = true;
    root.classList.add('chatting');
    const photo = q.image;
    input.value = ''; grow(); setImage(undefined);

    const u = el('li', 'msg user');
    u.append(el('span', 'who', W.you));
    const ub = el('div', 'bubble');
    if (photo) { const im = document.createElement('img'); im.src = photo.url; im.alt = ''; ub.append(im); }
    ub.append(document.createTextNode(q.text || (q.audio ? W.voiceQ : W.photoQ)));
    u.append(ub);
    log.append(u);

    const a = el('li', 'msg ai');
    a.append(el('span', 'who', W.ai));
    const heard = el('div', 'heard'); heard.hidden = true;
    const bubble = el('div', 'bubble');
    bubble.append(el('span', 'dots', W.thinking));
    a.append(heard, bubble);
    log.append(a);
    bottom();

    let answer = '';
    let pages: Page[] = [];
    try {
      if (!cfg.api) {
        if (photo || q.audio) throw new Soft(W.offlineMedia, false);
        throw new Soft(W.offline, true);
      }
      const res = await fetch(`${cfg.api.replace(/\/$/, '')}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lang: cfg.lang,
          history: history.slice(-10),
          message: { text: q.text, image: photo && { mime: photo.mime, data: photo.data }, audio: q.audio && { mime: q.audio.mime, data: q.audio.data } },
        }),
      });
      if (res.status === 429) throw new Soft(W.slow, false);
      if (!res.ok || !res.body) throw new Soft(W.failed, true);
      let web: { u: string; t: string }[] = [];
      for await (const [event, data] of sse(res.body)) {
        if (event === 'meta') {
          pages = data.pages ?? [];
          if (data.transcript) { heard.hidden = false; heard.textContent = `${W.heard}: “${data.transcript}”`; u.querySelector('.bubble')!.lastChild!.textContent = data.transcript; }
        } else if (event === 'delta') {
          answer += data.text;
          bubble.innerHTML = render(answer, pages);
          bottom();
        } else if (event === 'done') {
          web = data.web ?? [];
        } else if (event === 'error') {
          throw new Soft(data.error === 'busy' ? W.busy : W.failed, true);
        }
      }
      if (!answer) throw new Soft(W.failed, true);
      a.append(sources(pages, web), actions());
      history.push({ role: 'user', text: q.text || heard.textContent || W.photoQ }, { role: 'model', text: answer });
    } catch (e) {
      if (!(e instanceof Soft)) console.error('ask', e);
      const soft = e instanceof Soft ? e : new Soft(W.failed, true);
      bubble.innerHTML = answer ? render(answer, pages) : `<p>${esc(soft.message)}</p>`;
      if (soft.withPages && q.text) {
        const found = await sitePages(q.text);
        if (found.length) a.append(sources(found, []));
        else if (!answer) bubble.innerHTML += `<p>${esc(W.nothing)} <a href="${cfg.library}">→</a></p>`;
      }
    } finally {
      wireActions(a);
      busy = false; sendBtn.disabled = false;
      save(); bottom();
    }
  }

  // closest site pages for a typed question, from the site's own search (used when the AI is not available)
  async function sitePages(text: string): Promise<Page[]> {
    try {
      await loadIndex();
      const { exact, close } = search(text);
      return (exact.length ? exact : close).slice(0, 5).filter((r) => r.item.u).map((r, i) => ({ n: i + 1, t: r.item.t, u: r.item.u, k: r.item.k }));
    } catch { return []; }
  }

  function sources(pages: Page[], web: { u: string; t: string }[]) {
    const box = el('div', 'sources');
    if (pages.length) {
      box.append(el('h4', '', W.fromSite));
      for (const p of pages) {
        const link = el('a', 'src') as HTMLAnchorElement;
        link.href = safe(p.u); link.id = `src-${p.n}`;
        link.innerHTML = `<b>S${p.n}</b><span>${esc(p.t)}<small>${esc(p.k)}</small></span>`;
        box.append(link);
      }
    }
    if (web.length) {
      box.append(el('h4', '', W.fromWeb));
      for (const w of web) {
        const link = el('a', 'src') as HTMLAnchorElement;
        link.href = safe(w.u); link.target = '_blank'; link.rel = 'noopener noreferrer nofollow';
        link.innerHTML = `<b>↗</b><span>${esc(w.t)}</span>`;
        box.append(link);
      }
    }
    return box;
  }

  function actions() {
    const bar = el('div', 'actions');
    bar.innerHTML = `<button type="button" data-say>🔊 ${esc(W.readAloud)}</button><button type="button" data-copy>${esc(W.copy)}</button><button type="button" data-share>${esc(W.share)}</button>`;
    return bar;
  }

  // read-aloud and copy buttons (also on answers restored from this visit)
  function wireActions(msg: HTMLElement) {
    const text = () => msg.querySelector<HTMLElement>('.bubble')?.innerText ?? '';
    msg.querySelector<HTMLButtonElement>('[data-say]')?.addEventListener('click', (e) => {
      const b = e.currentTarget as HTMLButtonElement;
      if (!('speechSynthesis' in window)) return;
      if (speechSynthesis.speaking) { speechSynthesis.cancel(); b.textContent = `🔊 ${W.readAloud}`; return; }
      const say = new SpeechSynthesisUtterance(text().replace(/\[S\d+\]|S\d+/g, ''));
      say.lang = /[ऀ-ॿ]/.test(text()) ? 'hi-IN' : 'en-IN';
      const voice = speechSynthesis.getVoices().find((v) => v.lang.replace('_', '-').startsWith(say.lang.slice(0, 2)));
      if (voice) say.voice = voice;
      say.onend = () => { b.textContent = `🔊 ${W.readAloud}`; };
      b.textContent = `⏹ ${W.stop}`;
      speechSynthesis.speak(say);
    });
    msg.querySelector<HTMLButtonElement>('[data-copy]')?.addEventListener('click', async (e) => {
      const b = e.currentTarget as HTMLButtonElement;
      try { await navigator.clipboard.writeText(text()); b.textContent = W.copied; setTimeout(() => (b.textContent = W.copy), 1500); } catch { /* not allowed */ }
    });
    // share the answer with the page link (phone share sheet; elsewhere copies it)
    msg.querySelector<HTMLButtonElement>('[data-share]')?.addEventListener('click', async (e) => {
      const b = e.currentTarget as HTMLButtonElement;
      const q = (msg.previousElementSibling as HTMLElement | null)?.querySelector('.bubble')?.textContent?.trim() ?? '';
      const body = `${q ? `❓ ${q}\n\n` : ''}${text()}\n\n— Ask Sparoows, curioussparoows.com`;
      const url = location.origin + location.pathname;
      try {
        if (navigator.share) await navigator.share({ title: 'Curious Sparoows', text: body, url });
        else { await navigator.clipboard.writeText(`${body}\n${url}`); b.textContent = W.copied; setTimeout(() => (b.textContent = W.share), 1500); }
      } catch { /* cancelled */ }
    });
  }

  function note(msg: string) {
    root.classList.add('chatting');
    const a = el('li', 'msg ai');
    a.append(el('span', 'who', W.ai), el('div', 'bubble', msg));
    log.append(a); bottom();
  }
}

class Soft extends Error {
  constructor(message: string, public withPages: boolean) { super(message); }
}

function el(tag: string, cls: string, text?: string) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}

const safe = (u: string) => (/^(https?:\/\/|\/)/.test(u) ? u : '#');
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** A small, safe Markdown renderer for the answers: text is escaped first, then **bold**, *italic*, `code`, headings, lists, links and [S1] citations. */
export function render(md: string, pages: { n: number; u: string }[] = []) {
  const inline = (s: string) =>
    esc(s)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*(?!\s)(.+?)\*(?!\*)/g, '$1<em>$2</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, t, u) => `<a href="${u}" target="_blank" rel="noopener noreferrer nofollow">${t}</a>`)
      .replace(/\[S(\d+)(?:\s*,\s*S?(\d+))*\]/g, (m) =>
        [...m.matchAll(/\d+/g)].map(([n]) => {
          const p = pages.find((x) => x.n === Number(n));
          return p ? `<a class="cite" href="${esc(safe(p.u))}" title="S${n}">S${n}</a>` : '';
        }).join(''),
      );
  const out: string[] = [];
  let list: 'ul' | 'ol' | '' = '';
  const close = () => { if (list) { out.push(`</${list}>`); list = ''; } };
  for (const raw of md.split('\n')) {
    const line = raw.trimEnd();
    let m: RegExpMatchArray | null;
    if ((m = line.match(/^\s*[-*•]\s+(.*)$/))) {
      if (list !== 'ul') { close(); out.push('<ul>'); list = 'ul'; }
      out.push(`<li>${inline(m[1])}</li>`);
    } else if ((m = line.match(/^\s*\d+[.)]\s+(.*)$/))) {
      if (list !== 'ol') { close(); out.push('<ol>'); list = 'ol'; }
      out.push(`<li>${inline(m[1])}</li>`);
    } else if ((m = line.match(/^#{1,6}\s+(.*)$/))) {
      close(); out.push(`<h3>${inline(m[1])}</h3>`);
    } else if (!line.trim()) {
      close();
    } else {
      close(); out.push(`<p>${inline(line)}</p>`);
    }
  }
  close();
  return out.join('');
}

// reads "event: x / data: {...}" messages from the backend as they arrive
async function* sse(body: ReadableStream<Uint8Array>): AsyncGenerator<[string, any]> {
  const reader = body.pipeThrough(new TextDecoderStream()).getReader();
  let buf = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += value;
    let i: number;
    while ((i = buf.indexOf('\n\n')) >= 0) {
      const block = buf.slice(0, i);
      buf = buf.slice(i + 2);
      const event = block.match(/^event: (.*)$/m)?.[1] ?? 'message';
      const data = block.match(/^data: (.*)$/m)?.[1];
      if (data) yield [event, JSON.parse(data)];
    }
  }
}

function toBase64(blob: Blob): Promise<string> {
  return new Promise((ok, fail) => {
    const r = new FileReader();
    r.onload = () => ok(String(r.result).split(',')[1] ?? '');
    r.onerror = fail;
    r.readAsDataURL(blob);
  });
}

// makes a photo at most 1280 px on its long side and saves it as JPEG, so it uploads fast on a phone
async function shrink(file: File): Promise<Media> {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, 1280 / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height);
  const url = c.toDataURL('image/jpeg', 0.85);
  return { mime: 'image/jpeg', data: url.split(',')[1], url };
}
