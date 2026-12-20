// TreeHouse: tiny server for running the app on its own website.
// It serves the app files and one endpoint, POST /api/ai, that sends the app's
// request to Claude, ChatGPT (OpenAI) or Gemini. API keys stay here, never in the browser.
//
// Keys (set the ones you have):  ANTHROPIC_API_KEY  OPENAI_API_KEY  GEMINI_API_KEY
// Optional model overrides per tier (quick | default | complex), e.g. OPENAI_MODEL_COMPLEX=...
// Run: cd server && npm install && npm start   -> http://localhost:8787
// Optional: SITE_PASSWORD=... locks the whole site behind a password (any user name works).
import http from 'node:http';
import { createHash, timingSafeEqual } from 'node:crypto';
import { readFile, writeFile, rename } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Anthropic from '@anthropic-ai/sdk';

const here = path.dirname(fileURLToPath(import.meta.url));
const APP = path.resolve(here, '..');
const PORT = Number(process.env.PORT || 8787);

// Model choices. Claude: one model, depth set by effort. OpenAI and Gemini IDs were read from
// their docs on 2026-12-07 and may change: override with env vars if a call says the model is unknown.
const MODELS = {
  claude: { quick: 'claude-opus-5-5', default: 'claude-opus-5-5', complex: 'claude-opus-5-5' },
  openai: { quick: 'gpt-6-luna', default: 'gpt-6.2-sol', complex: 'gpt-6.3-astra' },
  gemini: { quick: 'gemini-3.8-flash', default: 'gemini-3.8-flash', complex: 'gemini-4-argon' }
};
const model = (p, tier) => process.env[`${p.toUpperCase()}_MODEL_${tier.toUpperCase()}`] || MODELS[p][tier] || MODELS[p].default;
const EFFORT = { quick: 'low', default: 'medium', complex: 'high' };
const JSON_RULE = 'Reply with one JSON object only. No markdown, no code fences, no text before or after it.';

let anthropic = null;
async function callClaude(messages, tier, json) {
  anthropic ??= new Anthropic(); // reads ANTHROPIC_API_KEY
  const res = await anthropic.beta.messages.create({
    model: model('claude', tier),
    max_tokens: 16000,
    output_config: { effort: EFFORT[tier] },
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default', // if a safety check declines, the API retries on a suitable model
    ...(json ? { system: JSON_RULE } : {}),
    messages
  });
  if (res.stop_reason === 'refusal') throw Object.assign(new Error('Claude declined this request'), { code: 'refusal' });
  return res.content.filter(b => b.type === 'text').map(b => b.text).join('');
}

async function callOpenAI(messages, tier, json) {
  if (!process.env.OPENAI_API_KEY) throw Object.assign(new Error('OPENAI_API_KEY is not set'), { code: 'no_key' });
  const r = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: JSON.stringify({
      model: model('openai', tier),
      reasoning: { effort: EFFORT[tier] },
      input: [...(json ? [{ role: 'developer', content: JSON_RULE }] : []), ...messages]
    })
  });
  const d = await r.json();
  if (!r.ok) throw Object.assign(new Error(d?.error?.message || `OpenAI error ${r.status}`), { code: r.status === 429 ? 'rate_limited' : 'provider_error' });
  return (d.output || []).flatMap(o => o.content || []).map(c => c.text || '').join('');
}

async function callGemini(messages, tier, json) {
  if (!process.env.GEMINI_API_KEY) throw Object.assign(new Error('GEMINI_API_KEY is not set'), { code: 'no_key' });
  const contents = messages.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] }));
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model('gemini', tier)}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
    body: JSON.stringify({ ...(json ? { systemInstruction: { parts: [{ text: JSON_RULE }] } } : {}), contents })
  });
  const d = await r.json();
  if (!r.ok) throw Object.assign(new Error(d?.error?.message || `Gemini error ${r.status}`), { code: r.status === 429 ? 'rate_limited' : 'provider_error' });
  return (d.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('');
}

const CALL = { claude: callClaude, openai: callOpenAI, gemini: callGemini };
const available = () => Object.keys(CALL).filter(p => p === 'claude' ? true : !!process.env[{ openai: 'OPENAI_API_KEY', gemini: 'GEMINI_API_KEY' }[p]]);
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png' };

const LOCK = process.env.SITE_PASSWORD || '';
const unlocked = (h = '') => {
  if (!h.startsWith('Basic ')) return false;
  const pass = Buffer.from(h.slice(6), 'base64').toString().split(':').slice(1).join(':');
  const a = createHash('sha256').update(pass).digest(), b = createHash('sha256').update(LOCK).digest();
  return timingSafeEqual(a, b);
};

// Update button: downloads the newest app files from the GitHub repo's main branch and swaps them in.
// Off on hosts that redeploy from GitHub by themselves (Render), or with ALLOW_UPDATE=no.
const REPO = process.env.TREEHOUSE_REPO || 'AeonChiron/treehouse';
const UPDATE_FILES = ['index.html', 'app.js', 'library.js', 'README.md', 'server/server.mjs', 'server/package.json'];
async function update() {
  if (process.env.RENDER || process.env.ALLOW_UPDATE === 'no') return [403, { error: 'This copy updates itself from GitHub' }];
  const got = [];
  for (const f of UPDATE_FILES) {
    const r = await fetch(`https://raw.githubusercontent.com/${REPO}/main/${f}`, { cache: 'no-store' });
    if (!r.ok) return [502, { error: `Couldn't download ${f} (${r.status})` }];
    got.push([f, Buffer.from(await r.arrayBuffer())]);
  }
  let restart = false;
  for (const [f, buf] of got) {
    const dest = path.join(APP, f);
    const old = await readFile(dest).catch(() => null);
    if (old && old.equals(buf)) continue;
    if (f.startsWith('server/')) restart = true;
    await writeFile(dest + '.new', buf); await rename(dest + '.new', dest);
  }
  return [200, { ok: true, restart }];
}

http.createServer(async (req, res) => {
  const send = (code, body, type = 'application/json') => { res.writeHead(code, { 'Content-Type': type }); res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body)); };
  // Optional lock: set SITE_PASSWORD and the browser asks for it before showing anything.
  if (LOCK && !unlocked(req.headers.authorization)) {
    res.writeHead(401, { 'WWW-Authenticate': 'Basic realm="TreeHouse", charset="UTF-8"', 'Content-Type': 'text/plain' });
    return res.end('Password needed');
  }
  try {
    const url = new URL(req.url, 'http://x');
    if (req.method === 'POST' && url.pathname === '/api/ai') {
      let raw = ''; for await (const c of req) { raw += c; if (raw.length > 2e6) return send(413, { error: 'Too large' }); }
      const { provider = 'claude', tier = 'default', json = false, messages } = JSON.parse(raw || '{}');
      if (!CALL[provider]) return send(400, { error: 'Unknown provider' });
      if (!Array.isArray(messages) || !messages.length) return send(400, { error: 'No messages' });
      const clean = messages.filter(m => ['user', 'assistant'].includes(m.role)).map(m => ({ role: m.role, content: String(m.content) }));
      const t = ['quick', 'default', 'complex'].includes(tier) ? tier : 'default';
      return send(200, { text: await CALL[provider](clean, t, !!json) });
    }
    if (req.method === 'POST' && url.pathname === '/api/update') return send(...await update());
    if (url.pathname === '/config.js') {
      return send(200, `window.GP_CONFIG=${JSON.stringify({ mode: 'server', endpoint: '/api/ai', providers: available(), default: process.env.DEFAULT_PROVIDER || 'claude' })};`, TYPES['.js']);
    }
    const rel = url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname).replace(/^\/+/, '');
    const file = path.resolve(APP, rel);
    if (!file.startsWith(APP + path.sep) || file.startsWith(path.join(APP, 'server'))) return send(404, 'Not found', 'text/plain');
    return send(200, await readFile(file), TYPES[path.extname(file)] || 'application/octet-stream');
  } catch (e) {
    const code = e.code === 'ENOENT' ? 404 : e.status === 429 || e.code === 'rate_limited' ? 429 : 502;
    send(code, { error: e.message || 'Error', code: e.code || 'server_error' });
  }
}).listen(PORT, () => console.log(`TreeHouse on http://localhost:${PORT}  (AI: ${available().join(', ')})`));
