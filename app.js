{
/* ================= basics ================= */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const V = $('#view');
const h = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LIB = window.LIB;
const byId = Object.fromEntries(LIB.members.map(m => [m.id, m]));
const DEMO = location.hash === '#demo';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const pad = n => String(n).padStart(2, '0');
const dkey = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const parseD = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const addD = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const today = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return t; };
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const hue = s => { let x = 0; for (const c of String(s)) x = (x * 31 + c.charCodeAt(0)) % 360; return x; };
const initials = n => String(n).replace(/\(.*?\)/g, '').split(/\s+/).filter(w => /^[A-Za-zÀ-ÿ]/.test(w)).map(w => w[0]).filter((c, i, a) => i === 0 || i === a.length - 1).join('').toUpperCase();
const avatar = (name, cls = '') => { const k = hue(name); return `<span class="avatar ${cls}" title="${h(name)}" style="background:linear-gradient(145deg,hsl(${k} 72% 64%),hsl(${(k + 40) % 360} 66% 44%))" aria-hidden="true">${h(initials(name))}</span>`; };
const toast = t => { const el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 2600); };
const lc = s => s ? s[0].toLowerCase() + s.slice(1) : '';
const fmtDay = k => { const d = parseD(k); return DOW[d.getDay()] + ' ' + d.getDate() + ' ' + MON[d.getMonth()]; };
const sure = s => /strong/i.test(s) ? 'mint' : /experiment|test/i.test(s) ? 'hot' : 'gold';

/* ---------- mode: Simple / Advanced ---------- */
let MODE = 'simple'; try { MODE = localStorage.getItem('gp.mode') || 'simple'; } catch (e) {}
const ADV = () => MODE === 'advanced';
function setMode(m) { MODE = m; try { localStorage.setItem('gp.mode', m); } catch (e) {} $$('[data-mode]').forEach(b => b.classList.toggle('on', b.dataset.mode === m)); render(); }

/* ---------- the guide: a glowing seed-spirit ---------- */
let gid = 0;
function guide(cls = '') {
  const k = ++gid;
  return `<svg class="gd ${cls}" viewBox="0 0 200 200" aria-hidden="true"><defs>
<radialGradient id="gB${k}" cx="36%" cy="28%" r="78%"><stop offset="0" stop-color="#FFF6DC"/><stop offset=".42" stop-color="#FFB77E"/><stop offset="1" stop-color="#EE5A36"/></radialGradient>
<radialGradient id="gA${k}"><stop offset="0" stop-color="#FFB27A" stop-opacity=".6"/><stop offset="1" stop-color="#FFB27A" stop-opacity="0"/></radialGradient>
<linearGradient id="gL${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8BE8C0"/><stop offset="1" stop-color="#169A72"/></linearGradient></defs>
<circle class="aura" cx="100" cy="112" r="94" fill="url(#gA${k})"/>
<g class="fl"><g class="sprout"><path d="M100 66V42" stroke="#169A72" stroke-width="5" stroke-linecap="round" fill="none"/>
<path d="M100 50C87 33 66 35 61 46C75 57 92 56 100 50Z" fill="url(#gL${k})"/><path d="M100 44C109 22 135 21 142 32C130 47 111 50 100 44Z" fill="url(#gL${k})"/></g>
<path d="M100 60C143 60 166 94 166 124C166 158 137 178 100 178C63 178 34 158 34 124C34 94 57 60 100 60Z" fill="url(#gB${k})"/>
<ellipse cx="76" cy="90" rx="17" ry="9" fill="#fff" opacity=".5" transform="rotate(-28 76 90)"/>
<g class="pupils"><rect class="eye" x="75" y="107" width="12" height="21" rx="6" fill="#2A1630"/><rect class="eye" x="113" y="107" width="12" height="21" rx="6" fill="#2A1630"/></g>
<g class="happy" stroke="#2A1630" stroke-width="5" stroke-linecap="round" fill="none"><path d="M73 120q8-10 16 0"/><path d="M111 120q8-10 16 0"/></g>
<ellipse cx="64" cy="137" rx="11" ry="6.5" fill="#FF6F91" opacity=".42"/><ellipse cx="136" cy="137" rx="11" ry="6.5" fill="#FF6F91" opacity=".42"/>
<path d="M92 141q8 7 16 0" stroke="#2A1630" stroke-width="4" stroke-linecap="round" fill="none"/></g>
<path class="spark" d="M100 8l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#FFC85A"/><path class="spark" d="M100 192l2.4 6 6 2.4-6 2.4-2.4 6-2.4-6-6-2.4 6-2.4z" fill="#9DB2FF"/></svg>`;
}

/* ---------- small icon set for option cards ---------- */
const IC = {
  mic: 'M12 3a3 3 0 00-3 3v6a3 3 0 006 0V6a3 3 0 00-3-3zM5 11a7 7 0 0014 0M12 18v3M8 21h8',
  spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6', leaf: 'M5 19C5 10 11 5 20 4c0 9-5 15-14 15M5 19l7-7',
  steps: 'M4 20h5v-5h5v-5h5V5', cal: 'M4 6h16v14H4zM4 10h16M9 3v4M15 3v4', clock: 'M12 7v5l3 2M12 21a9 9 0 100-18 9 9 0 000 18z',
  sun: 'M12 4V2M12 22v-2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5M12 17a5 5 0 100-10 5 5 0 000 10z',
  moon: 'M20 14A8 8 0 1110 4a7 7 0 0010 10z', coffee: 'M4 9h12v6a5 5 0 01-5 5H9a5 5 0 01-5-5zM16 11h2a2 2 0 010 4h-2M8 3v3M12 3v3',
  people: 'M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2 20c0-4 3-6 7-6s7 2 7 6M17 11a3 3 0 100-6M22 20c0-3-2-5-5-5.5', user: 'M12 11a4 4 0 100-8 4 4 0 000 8zM4 21c0-4.5 3.5-7 8-7s8 2.5 8 7',
  book: 'M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 21V5M8 7h7', target: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 16a4 4 0 100-8 4 4 0 000 8zM12 12h.01',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7z', heart: 'M12 20s-8-5-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 9c0 6-8 11-8 11z', shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
  map: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15', pencil: 'M4 20l4-1 11-11-3-3L5 16zM14 6l3 3', check: 'M4 12l5 5L20 6',
  wave: 'M3 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0', run: 'M13 4a2 2 0 100-.01M7 21l3-6 3 2v4M10 15l1-5 4 2 3-1M8 9l3-1', money: 'M3 7h18v10H3zM12 15a3 3 0 100-6 3 3 0 000 6z',
  home: 'M3 11l9-7 9 7v9H3zM9 20v-6h6v6', chat: 'M4 5h16v11H9l-5 4z', brain: 'M9 4a3 3 0 00-3 3 3 3 0 00-2 5 3 3 0 002 5 3 3 0 006 1V4M15 4a3 3 0 013 3 3 3 0 012 5 3 3 0 01-2 5 3 3 0 01-6 1',
  question: 'M9 9a3 3 0 115 2c-1 1-2 1.5-2 3M12 18h.01', board: 'M4 4h6v16H4zM14 4h6v10h-6z', star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z', pie: 'M12 3a9 9 0 1 0 9 9h-9z', move: 'M5 12h14M15 8l4 4-4 4', send: 'M4 12l16-8-6 16-2-7z'
};
const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${IC[n] || IC.spark}"/></svg>`;

/* ================= state ================= */
const fresh = () => ({ id: 'p' + Date.now().toString(36), created: dkey(today()), step: 'lobby', a: {}, qi: 0, convo: [], asked: {}, mark: {}, log: {}, passed: {}, chat: [] });
let S = fresh();
try { const cur = localStorage.getItem('gp.current'); if (cur) { S = JSON.parse(cur); if (!S.convo) S = fresh(); } } catch (e) {}
let sample = null, db = null, uid = null, saveT = null;
function save() {
  S.updated = Date.now();
  try { localStorage.setItem('gp.current', JSON.stringify(S)); } catch (e) {}
  clearTimeout(saveT);
  saveT = setTimeout(async () => {
    if (!db || !uid || !S.goal) return;
    try { await db.collection('data/users/' + uid).doc(S.id).set({ title: S.intro?.short_goal || S.goal || 'My plan', updated: S.updated, json: JSON.stringify(S) }); } catch (e) {}
  }, 1200);
}

/* ================= method: the rules every AI call follows ================= */
let VOICE = `How to write anything the person reads: like Feynman explaining to a bright kid, in the voice of a warm, calm counselor. Everyday words, one idea per sentence, practical first. No metaphors, no jargon, no flattery, no guilt, no pressure. Never use these words with them: crux, seat, phase, module, protocol, APPLICATION, GRADE, tier, deliberation, COM-B. Use their own words, and write in the language of their goal text.`;
let EF = `Assume the person has executive dysfunction (it costs nothing to people who don't). Design rules from the Executive function council (Barkley, Gollwitzer, Steel, Wood, Michie) and Planning council (McTighe, Issurin, Ye, Flyvbjerg, Newport):
1. Plans that are too full are the top reason schedules fail (planning fallacy): size each week from what they really did, keep about a fifth free, start small, grow only after a good week (Flyvbjerg, McTighe).
2. One miss turns into quitting: named spare days, never a catch-up pile, after a miss just do the next one, reward the return (Michie, Wood).
3. Knowing is not doing: one next action, shown where it happens, with a visible timer (Barkley: help at the point of performance).
4. Hang every session on something they already do, as an if-then (Gollwitzer: implementation intentions, d = .65 over 94 studies; Wood: stable cues).
5. Unpleasant tasks with far payoff get put off: tiny physical first step, feedback the same day, main distraction removed first (Steel).
Every session has a normal version and a 5-minute minimum version.`;
let KIT = `Protocol Zero kit (the app's master method): build capability, not activity; move up only on evidence (a check passed), never on time alone; start from a real baseline and label self-report as self-report; three separate dials: effort, structure, rigor; make the smallest change that fixes the main bottleneck; keep facts, assumptions, proposals and unknowns apart; the person can change or stop anything at any time.`;
let VET = `Vetting rule (the owner's hard rule): every decision is vetted by a named member (council or library), by a named established system or method, or both. Each rests on something with a strong track record in that domain; say what that track record is in plain words. Never invent studies, numbers or people; if unsure of a number, describe the evidence without one. If nothing with a track record supports a decision, mark sureness "experiment" and say how it will be tested.`;
let RUBRIC = `Hiring rubric (the owner's hard rule, for every proposed member):
- Roles before names. A seat exists only for a decision that can sink this goal.
- First name the best existing method or system for that seat's decision, then look for whoever created it or best understands it.
- 3 real candidates per seat. Gates (pass/fail): fit (their core work is this decision), corpus (5+ primary works in 2+ formats), integrity (no fabricated or retracted core work; conflicts disclosed), top (head to head with the strongest peers for this exact seat, they win or have a stated edge).
- Scores 1-5: track record (independent tests or documented elite results; fame counts zero), fit for this person, source depth.
- The reason says why they are the world's best for this decision, with their key work. Never résumé trivia, never "famous".
- Prefer the actual top expert over the famous one. Never invent a person, work or result. If unsure a person exists and did that work, leave them out.`;
const libPts = L => L.p.map(x => x[0] + ` [${L.sources[x[1]]?.t || 'source'}]`).join(' ');

/* ================= AI provider layer ================= */
const CFG = Object.assign({ endpoint: '/api/ai', providers: ['claude', 'openai', 'gemini'] }, window.GP_CONFIG || {});
const PROVIDERS = { claude: 'Claude', openai: 'ChatGPT', gemini: 'Gemini', openrouter: 'OpenRouter' };
/* ================= protocol engine =================
   The shared client rules live in the protocol engine repo (_shared/client/), not here.
   At start the app fetches each file from the engine's main branch and uses the text under its "## Rule" heading.
   The rule texts written above are the built-in copy, used only if the engine can't be reached. */
const ENGINE = Object.assign({ repo: 'AeonChiron/protocol-engine', ref: 'main', dir: '_shared/client' }, CFG.engine || {});
const ENGINE_FILES = { VOICE: 'voice.md', EF: 'executive-function.md', KIT: 'kit.md', VET: 'vetting.md', RUBRIC: 'hiring-rubric.md', BN_GATE: 'bottleneck-gate.md', JOB_RULE: 'jobs.md' };
const SET_RULE = { VOICE: v => VOICE = v, EF: v => EF = v, KIT: v => KIT = v, VET: v => VET = v, RUBRIC: v => RUBRIC = v, BN_GATE: v => BN_GATE = v, JOB_RULE: v => JOB_RULE = v };
const ENG = { state: 'loading', from: [], missing: [], ready: null };
function ruleText(md) {
  const t = String(md).replace(/\r\n/g, '\n'), i = t.indexOf('\n## Rule\n');
  if (i < 0) return '';
  const body = t.slice(i + 9), j = body.indexOf('\n## ');
  return (j < 0 ? body : body.slice(0, j)).trim();
}
function loadEngine() {
  const base = `https://raw.githubusercontent.com/${ENGINE.repo}/${ENGINE.ref}/${ENGINE.dir}/`;
  const one = async ([name, file]) => {
    try {
      const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 8000);
      const r = await fetch(base + file, { cache: 'no-cache', signal: ctl.signal }); clearTimeout(t);
      const v = r.ok ? ruleText(await r.text()) : '';
      if (v.length > 40) { SET_RULE[name](v); ENG.from.push(name); } else ENG.missing.push(name);
    } catch (e) { ENG.missing.push(name); }
  };
  ENG.ready = Promise.all(Object.entries(ENGINE_FILES).map(one)).then(() => { ENG.state = ENG.missing.length ? (ENG.from.length ? 'partial' : 'built-in') : 'engine'; });
  return ENG.ready;
}
const engineLine = () => ENG.state === 'engine' ? `Rules: loaded from the protocol engine (${h(ENGINE.repo)}, ${h(ENGINE.ref)}).`
  : ENG.state === 'loading' ? 'Rules: loading from the protocol engine…'
  : ENG.state === 'partial' ? `Rules: from the protocol engine, except ${h(ENG.missing.join(', '))} (built-in copy used).`
  : 'Rules: the protocol engine couldn’t be reached, so the built-in copy is in use.';
const JSON_ONLY = 'Reply with one JSON object only. No markdown, no code fences, no text before or after it.';
/* each visitor's own key, per AI; kept only in this browser */
const KEYS = {
  claude: { store: 'gp.anthropicKey', ph: 'sk-ant-...', where: 'https://platform.claude.com/docs/en/get-api-key', whereT: 'Get a Claude key' },
  openai: { store: 'gp.openaiKey', ph: 'sk-...', where: 'https://platform.openai.com/api-keys', whereT: 'Get a ChatGPT (OpenAI) key' },
  gemini: { store: 'gp.geminiKey', ph: 'AIza...', where: 'https://aistudio.google.com/apikey', whereT: 'Get a Gemini key' },
  // one key for many other AIs (DeepSeek, Mistral, Llama, Grok...); the person picks the model, or Auto lets OpenRouter choose
  openrouter: { store: 'gp.openrouterKey', ph: 'sk-or-...', where: 'https://openrouter.ai/settings/keys', whereT: 'Get an OpenRouter key' }
};
const OR_MODEL = { store: 'gp.openrouterModel', auto: 'openrouter/auto' };
const AI = {
  inClaude: () => !!sample,
  hosted: () => !sample && CFG.mode === 'server',
  // On a plain static site (GitHub Pages) each visitor uses their own Claude API key, kept only in their browser.
  byok: () => !sample && CFG.mode !== 'server',
  key(p = AI.provider()) { try { return localStorage.getItem(KEYS[p].store) || ''; } catch (e) { return ''; } },
  setKey(k, p = AI.provider()) { try { k ? localStorage.setItem(KEYS[p].store, k) : localStorage.removeItem(KEYS[p].store); } catch (e) {} },
  ready() { return DEMO || this.inClaude() || this.hosted() || (this.byok() && !!this.key()); },
  async direct(messages, tier, json) {
    const p = this.provider();
    if (p === 'openai') return this.openai(messages, tier, json);
    if (p === 'gemini') return this.gemini(messages, tier, json);
    if (p === 'openrouter') return this.openrouter(messages, tier, json);
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-key': this.key(), 'anthropic-version': '2026-10-21', 'anthropic-beta': 'server-side-fallback-2026-07-01', 'anthropic-dangerous-direct-browser-access': 'true' },
      body: JSON.stringify({ model: 'claude-opus-5-5', max_tokens: 16000, output_config: { effort: { quick: 'low', default: 'medium', complex: 'high' }[tier] || 'medium' }, fallbacks: 'default', ...(json ? { system: 'Reply with one JSON object only. No markdown, no code fences, no text before or after it.' } : {}), messages })
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw { code: r.status === 401 ? 'bad_key' : r.status === 429 ? 'rate_limited' : 'server_error', message: d?.error?.message || r.statusText };
    if (d.stop_reason === 'refusal') throw { code: 'refusal', message: 'Claude declined this request' };
    return (d.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
  },
  // ChatGPT and Gemini with the visitor's own key, straight from the browser. Model names match server.mjs; change both together.
  async openai(messages, tier, json) {
    const r = await this.reach('ChatGPT', 'https://api.openai.com/v1/responses', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + this.key('openai') },
      body: JSON.stringify({ model: { quick: 'gpt-6-luna', default: 'gpt-6.2-sol', complex: 'gpt-6.3-astra' }[tier] || 'gpt-6.2-sol', reasoning: { effort: { quick: 'low', default: 'medium', complex: 'high' }[tier] || 'medium' }, input: [...(json ? [{ role: 'developer', content: JSON_ONLY }] : []), ...messages] }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw { code: r.status === 401 ? 'bad_key' : r.status === 429 ? 'rate_limited' : 'server_error', message: d?.error?.message || r.statusText };
    return (d.output || []).flatMap(o => o.content || []).map(c => c.text || '').join('');
  },
  // OpenAI's error replies carry no browser-access header, so the browser reports them as a network failure
  async reach(name, url, opts) {
    try { return await fetch(url, opts); }
    catch (e) { throw { code: navigator.onLine === false ? 'server_error' : 'bad_key', message: `Couldn’t reach ${name}. Most often the key is wrong or has no credit.` }; }
  },
  orModel() { try { return localStorage.getItem(OR_MODEL.store) || OR_MODEL.auto; } catch (e) { return OR_MODEL.auto; } },
  async openrouter(messages, tier, json) {
    const r = await this.reach('OpenRouter', 'https://openrouter.ai/api/v1/chat/completions', { method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + this.key('openrouter'), 'X-Title': 'TreeHouse', 'HTTP-Referer': location.origin },
      body: JSON.stringify({ model: this.orModel(), messages: [...(json ? [{ role: 'system', content: JSON_ONLY }] : []), ...messages] }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw { code: r.status === 401 ? 'bad_key' : r.status === 429 ? 'rate_limited' : 'server_error', message: d?.error?.message || r.statusText };
    return d.choices?.[0]?.message?.content || '';
  },
  async gemini(messages, tier, json) {
    const m = { quick: 'gemini-3.8-flash', default: 'gemini-3.8-flash', complex: 'gemini-4-argon' }[tier] || 'gemini-3.8-flash';
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': this.key('gemini') },
      body: JSON.stringify({ ...(json ? { systemInstruction: { parts: [{ text: JSON_ONLY }] } } : {}), contents: messages.map(x => ({ role: x.role === 'assistant' ? 'model' : 'user', parts: [{ text: x.content }] })) }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw { code: r.status === 400 && /key/i.test(d?.error?.message || '') || r.status === 401 || r.status === 403 ? 'bad_key' : r.status === 429 ? 'rate_limited' : 'server_error', message: d?.error?.message || r.statusText };
    return (d.candidates?.[0]?.content?.parts || []).map(x => x.text || '').join('');
  },
  provider() { if (this.inClaude()) return 'claude'; let p = null; try { p = localStorage.getItem('gp.provider'); } catch (e) {} return (this.byok() ? Object.keys(KEYS) : CFG.providers).includes(p) ? p : (CFG.default || 'claude'); },
  setProvider(p) { try { localStorage.setItem('gp.provider', p); } catch (e) {} },
  async server(messages, tier, json) {
    const r = await fetch(CFG.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ provider: this.provider(), tier, json, messages }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw { code: d.code || 'server_error', message: d.error || r.statusText };
    return d.text || '';
  },
  async json(prompt, tier) {
    if (this.inClaude()) return sample.json(prompt, { modelTier: tier });
    if (this.hosted()) return parseJSON(await this.server([{ role: 'user', content: prompt }], tier, true));
    if (this.byok() && this.key()) return parseJSON(await this.direct([{ role: 'user', content: prompt }], tier, true));
    throw { code: 'no_claude' };
  },
  async chat(messages, onText, tier = 'quick') {
    if (this.inClaude()) return (await sample(messages, { cache: false, onText, modelTier: tier })).text;
    if (this.hosted()) { const t = await this.server(messages, tier, false); onText && onText({ text: t }); return t; }
    if (this.byok() && this.key()) { const t = await this.direct(messages, tier, false); onText && onText({ text: t }); return t; }
    throw { code: 'no_claude' };
  }
};
function parseJSON(t) {
  t = String(t).replace(/^```(?:json)?\s*|\s*```$/g, '').trim();
  try { return JSON.parse(t); } catch (e) {}
  const a = t.indexOf('{'), b = t.lastIndexOf('}');
  if (a >= 0 && b > a) return JSON.parse(t.slice(a, b + 1));
  throw { code: 'bad_json' };
}
async function ask(tag, prompt, tier = 'default') {
  await ENG.ready;
  if (DEMO) { await sleep(1100); return structuredClone(DEMO_DATA[tag]); }
  let last;
  for (let i = 0; i < 2; i++) {
    try { return await AI.json(prompt, tier); }
    catch (e) { last = e; if (e && (e.code === 'not_granted' || e.code === 'no_claude' || e.code === 'bad_key')) throw e; await sleep(e && e.code === 'rate_limited' ? 5000 : 800); }
  }
  throw last;
}
async function askText(tag, prompt, onText, tier = 'default') {
  await ENG.ready;
  if (DEMO) { const full = DEMO_TEXT[tag] || ''; for (let i = 20; i < full.length + 20; i += 14) { await sleep(45); onText && onText({ text: full.slice(0, i) }); } return full; }
  return AI.chat([{ role: 'user', content: prompt }], onText, tier);
}

/* ================= answers → profile ================= */
const A = id => S.a[id]?.t || '';
const Av = id => S.a[id]?.v;
function dayText() { const d = S.a.days?.v; if (!d) return ''; if (d === 'varies') return 'changes week to week'; return d.map(i => DOW[i]).join(', '); }
function horizonDays() {
  const v = Av('horizon');
  if (v === 'weeks') return 28; if (v === '3m') return 91;
  if (v === 'date' && S.a.horizon.date) return Math.max(1, Math.round((parseD(S.a.horizon.date) - today()) / 864e5));
  return S.frame?.horizon_days || 56;
}
const minutesCap = () => +Av('minutes') || S.frame?.minutes || 30;
const scale = () => { const d = horizonDays(); return d <= 3 ? 'day' : d <= 42 ? 'week' : d <= 200 ? 'month' : 'year'; };
const rigor = () => S.rigor || S.frame?.rigor || 2;
const profile = () => JSON.stringify({
  goal_in_their_words: S.goal, why_it_matters: A('why'), goal_specific_answers: [0, 1, 2].map(i => S.intro?.domain_qs?.[i] && S.a['d' + i] ? { q: S.intro.domain_qs[i].q, a: A('d' + i) } : null).filter(Boolean), effort_dial: A('effort'), minutes_on_a_normal_day: A('minutes'), days: dayText(),
  horizon: A('horizon') + (S.a.horizon?.date ? ' (' + S.a.horizon.date + ')' : ''), horizon_days: horizonDays(), structure_dial: A('structure'), rigor_dial: rigor(),
  baseline_self_report: A('now'), what_stopped_them_before: A('stopped'), anchor_in_their_day: A('anchor'), people_around_them: A('support'),
  safety: A('safety') || 'not asked', main_block: A('block'), block_type: S.a.block?.com || 'unknown', block_detail: A('block2'), mixed_feelings: A('mixed'),
  goal_sentence: S.frame?.goal_sentence, bottleneck: S.frame?.bottleneck?.statement, if_then: S.frame?.if_then
});

/* ================= the interview: a warm conversation =================
   Method: Interview council. W. R. Miller (motivational interviewing: engage, focus, evoke, plan; reflect before steering),
   Krosnick (one idea per question, short balanced choices), Portigal (ask about the last real time), Andreas (fewest, best questions),
   Pearl (one prompt per turn). Bottleneck: Michie's COM-B, Steel, Wood, Deming (check the setup before the person). */
const W = (by, m, sys) => ({ by, m, sys });
const SAFETY_OPTS = {
  physical: [['doc', 'A doctor limits my exercise'], ['chest', 'Chest pain, dizziness or fainting'], ['joint', 'A bone or joint problem'], ['meds', 'Heart or blood-pressure medicine']],
  mental: [['dp', 'Meditation once left me feeling unreal'], ['hard', 'I’m going through a very hard time']],
  diet: [['ed', 'Past eating disorder'], ['diab', 'Diabetes or a similar condition']],
  minor: [['u18', 'I’m under 18']]
};
const BLOCK2 = {
  capability: { q: 'What’s missing most when you try?', o: [['skill', 'The skill itself', 'I can’t do it well yet', 'target'], ['know', 'Knowing what to do', 'I’m not sure of the steps', 'map'], ['focus', 'Focus or memory', 'I drift or forget', 'brain']] },
  opportunity: { q: 'What’s really in short supply?', o: [['time', 'Time', 'no room in my days', 'clock'], ['place', 'Place, tools or money', 'the setup isn’t there', 'home'], ['people', 'People', 'others pull me away', 'people']] },
  motivation: { q: 'Which feels closest?', o: [['doubt', 'I doubt I can', 'not sure it’ll work for me', 'question'], ['far', 'The payoff feels far', 'results take too long', 'map'], ['bad', 'It feels bad to start', 'the task itself is unpleasant', 'wave']] }
};
const FLOW = [
  { id: 'goal', say: () => `Hi${S.name ? ' ' + S.name : ''}. I’m really glad you’re here. What would you like to work on? Big or small, anything goes.`,
    why: W(['miller'], 'Start from what you want, in your words', 'Motivational interviewing: engage first'),
    opts: () => [['Run my first 10K', 'get fit, step by step', 'run'], ['Pass an exam', 'study that sticks', 'book'], ['Start a small business', 'from idea to first sale', 'spark']], ph: 'In my own words…' },
  { call: 'intake' },
  { id: 'quick', when: () => S.intro?.needs_plan === false && S.intro?.quick_answer, say: () => S.intro.quick_answer + '\n\nThat sounds like something you can do once, so you may not need a plan. Want one anyway?',
    opts: () => [['plan', 'Make me a plan anyway', '', 'map'], ['new', 'Ask something else', '', 'chat']], noOwn: true },
  { id: 'why', say: () => `${S.intro.playback}\n\n${S.intro.why_q.q}`, why: W(['miller'], 'Your own reasons carry you further than anyone else’s', 'Motivational interviewing: evoke'),
    opts: () => S.intro.why_q.opts.map(o => [o.t, o.t, o.s, o.icon]), ph: 'My reason is…' },
  ...[0, 1, 2].map(i => ({ id: 'd' + i, when: () => S.intro?.domain_qs?.[i], say: () => (i === 0 ? 'That helps. ' : '') + S.intro.domain_qs[i].q,
    why: () => W(['andreas', 'krosnick'], S.intro.domain_qs[i].why || 'Your topic experts need this to fit the plan to you', 'Ask only what changes the plan'),
    opts: () => S.intro.domain_qs[i].opts.map(o => [o.t, o.t, o.s, o.icon]), ph: 'In my own words…' })),
  { id: 'effort', say: () => `Thanks. Now a few quick ones about time. How much of yourself do you want to give this right now?`, why: W([], 'Sets the size of everything that follows', 'Protocol Zero kit: effort dial'),
    opts: () => [['light', 'Light', 'keep it easy', 'leaf'], ['steady', 'Steady', 'a real habit', 'steps'], ['all', 'All in', 'a top priority', 'bolt']] },
  { id: 'minutes', say: () => `On a normal day, not your best one, how much time could you give it?`, why: W(['flyvbjerg'], 'Plans built on best days fall behind', 'Reference-class forecasting (outside view)'),
    opts: () => [['10', '10 minutes', 'a small slot', 'clock'], ['30', '30 minutes', 'a proper session', 'clock'], ['60', 'An hour or more', 'real time set aside', 'clock']], ph: 'e.g. 20 minutes, or 2 hours on weekends' },
  { id: 'days', type: 'days', say: () => `Which days could this live on?`, why: W(['newport'], 'Planning happens by the week, then by the day', 'Multi-scale planning') },
  { id: 'horizon', say: () => `By when would you like to get there?`, why: W(['issurin', 'mctighe'], 'The time you have sets how the stages are cut', 'Backward design + block periodization'),
    opts: () => [['weeks', 'A few weeks', 'about a month', 'steps'], ['3m', 'About 3 months', 'a real change', 'cal'], ['date', 'By a date', 'there’s a deadline', 'target']], ph: 'e.g. before summer, or no end date' },
  { id: 'structure', say: () => `How much planning feels good to you?`, why: W([], 'Some people want one step, others a full calendar', 'Protocol Zero kit: structure dial'),
    opts: () => [['next', 'Just my next step', 'one thing at a time', 'target'], ['menu', 'A weekly menu', 'I pick the day', 'cal'], ['detailed', 'A detailed schedule', 'everything on the calendar', 'map']] },
  { id: 'now', say: () => `Now a bit about your real life. ${S.intro.now_q.q}`, why: W(['portigal'], 'The last real time tells more than a general guess. Logged as your own report.', 'Portigal: ask about a specific recent time'),
    opts: () => S.intro.now_q.opts.map(o => [o.t, o.t, o.s, o.icon]), ph: 'Last time I…' },
  { id: 'stopped', say: () => `Thanks for being honest. ${S.intro.stopped_q.q}`, why: W(['portigal'], 'We look at the setup before we look at you', 'Deming: check the system before the person'),
    opts: () => S.intro.stopped_q.opts.map(o => [o.t, o.t, o.s, o.icon]), ph: 'It stopped when…' },
  { id: 'anchor', say: () => `When in your day could this fit, next to something you already do?`, why: W(['gollwitzer', 'wood'], 'Hanging it on an existing moment makes it start by itself', 'If-then plans + stable cues'),
    opts: () => [['morning', 'Morning', 'after waking or coffee', 'sun'], ['between', 'Between things', 'lunch, commute, breaks', 'coffee'], ['evening', 'Evening', 'after work or dinner', 'moon']], ph: 'Right after I…' },
  { id: 'support', say: () => `How do the people around you feel about this?`, why: W(['michie'], 'Other people can make it easier or harder', 'COM-B: social opportunity'),
    opts: () => [['cheer', 'They cheer me on', '', 'heart'], ['alone', 'It’s just me', '', 'user'], ['harder', 'Some make it harder', '', 'people']] },
  { id: 'safety', type: 'multi', when: () => S.intro?.risk?.length, say: () => `A quick safety check, so the plan fits your body and mind. Does any of this apply to you?`,
    why: W(['joyner', 'britton', 'hall'], 'Plans that touch the body or mind get a safety review', 'PAR-Q style screening'),
    opts: () => S.intro.risk.flatMap(r => SAFETY_OPTS[r] || []).map(x => [x[0], x[1], '', 'shield']) },
  { call: 'diagnose' },
  { id: 'block', say: () => `${S.diag.reflection}\n\nWhen it gets hard, what gets in the way the most?`, why: W(['michie', 'steel'], 'Find what’s missing before choosing a fix', 'COM-B diagnosis'),
    opts: () => S.diag.blocks.map(b => [b.t, b.t, b.s, b.icon, b.com]), ph: 'What really stops me is…' },
  { id: 'block2', when: () => BLOCK2[S.a.block?.com], say: () => BLOCK2[S.a.block.com].q, why: W(['michie', 'steel'], 'Narrows the fix to the exact thing missing', 'Behaviour Change Wheel'),
    opts: () => BLOCK2[S.a.block.com].o },
  { id: 'mixed', say: () => `Last one. Honestly, how mixed do you feel about doing this? Mixed feelings are normal.`, why: W(['miller'], 'Naming mixed feelings helps them settle', 'Motivational interviewing: ambivalence'),
    opts: () => [['all', 'All in', '', 'bolt'], ['little', 'A little mixed', '', 'wave'], ['quite', 'Quite mixed', '', 'question']] },
  { call: 'frame' }
];

/* ================= navigation ================= */
const STEPI = { lobby: 0, talk: 1, read: 2, council: 3, options: 4, plan: 5, sched: 5.5, home: 6, library: 0 };
function topbar() {
  $('#prog').style.width = (STEPI[S.step] || 0) / 6 * 100 + '%';
  const p = S.plan ? points() : 0; $('#pts').classList.toggle('show', !!S.plan); $('#ptsN').textContent = p;
  V.classList.toggle('wide', ['home', 'plan', 'options', 'council', 'sched'].includes(S.step));
  $$('[data-mode]').forEach(b => b.classList.toggle('on', b.dataset.mode === MODE));
}
function go(step) { S.step = step; save(); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
function render() { topbar(); (R[S.step] || R.lobby)(); }
const R = {};

/* ---------- playful loading ---------- */
const WORDS = ['Thinking', 'Cognizing', 'Pondering', 'Mulling it over', 'Bamboozling the calendar', 'Consulting the council', 'Connecting the dots', 'Untangling', 'Weighing the options', 'Sharpening pencils', 'Brewing a plan', 'Counting the weeks'];
function loading(sub, faces) {
  let i = Math.floor(Math.random() * WORDS.length);
  V.innerHTML = `<div class="screen load">${guide('is-think')}<div class="word" id="lw"><span>${WORDS[i]}…</span></div><p class="soft" id="ls">${h(sub[0])}</p>
  ${faces ? `<div class="tf">${faces.map((n, k) => `<span id="tf${k}">${avatar(n)}</span>`).join('')}</div>` : ''}${ADV() ? '<div class="feed" id="feed"></div>' : ''}</div>`;
  let j = 0;
  const t1 = setInterval(() => { const el = $('#lw'); if (!el) return clearInterval(t1); i = (i + 1 + Math.floor(Math.random() * 3)) % WORDS.length; el.innerHTML = `<span>${WORDS[i]}…</span>`; }, 1900);
  const t2 = setInterval(() => { const el = $('#ls'); if (!el) return clearInterval(t2); j = (j + 1) % sub.length; el.textContent = sub[j]; }, 3400);
  return {
    stop() { clearInterval(t1); clearInterval(t2); },
    feed(t) { const el = $('#feed'); if (el) el.insertAdjacentHTML('beforeend', `<div>${h(t)}</div>`); },
    done(k) { const el = $('#tf' + k); if (el) el.querySelector('.avatar').classList.add('done'); }
  };
}
function fail(e, retry) {
  const no = e && (e.code === 'no_claude' || e.code === 'not_granted' || e.code === 'bad_key');
  const kb = no && AI.byok();
  V.innerHTML = `<div class="screen"><div class="lobby"><div class="stage">${guide()}</div></div><div class="card"><h2>${no ? 'I need an AI to think this through.' : `I couldn’t reach ${PROVIDERS[AI.provider()]} just now.`}</h2>
  <p class="soft">${kb ? (e.code === 'bad_key' ? `That ${PROVIDERS[AI.provider()]} key didn’t work. Check it and paste it again.` : `Connect an AI to start: paste your own ${PROVIDERS[AI.provider()]} key, or switch AI below. It stays in this browser only and goes straight to ${PROVIDERS[AI.provider()]}, nowhere else. You pay them for what you use. <a href="${KEYS[AI.provider()].where}" target="_blank" rel="noopener">${KEYS[AI.provider()].whereT}</a> · <button class="link" id="swAI" style="min-height:0;padding:0">Switch AI</button>`) : no ? 'Open this app inside Claude and allow it to use Claude when asked. On its own website, the app needs its server running.' : 'Your answers are saved. Let’s try again.'}</p>
  ${kb ? keyBox() : ''}
  <div class="row"><button class="btn" id="retry">${kb ? 'Save and continue' : 'Try again'}</button><a class="btn line sm" href="#demo" id="demo">See a demo</a></div></div></div>`;
  if ($('#swAI')) $('#swAI').onclick = aiSettings;
  $('#retry').onclick = () => { if (kb) { const v = $('#apikey').value.trim(); if (!v) return toast('Paste your key first.'); AI.setKey(v); } retry(); };
  $('#demo').onclick = () => setTimeout(() => location.reload(), 50);
}

/* ================= lobby ================= */
R.lobby = () => {
  const hr = new Date().getHours(), hi = hr < 12 ? 'Good morning' : hr < 18 ? 'Hi there' : 'Good evening';
  const inProg = S.goal && !S.plan;
  V.innerHTML = `<div class="screen"><div class="lobby"><div class="stage">${guide()}</div>
  <h1>${hi}. What would you like to make happen?</h1>
  <p class="soft" style="max-width:520px">Tell me in your own words. I’ll listen, find what’s really in the way, and gather the best experts in the world to help you build a plan that fits your real life.</p>
  <div class="tiles">
    <div class="tile" role="button" tabindex="0" id="tNew"><b>${inProg ? 'Continue: ' + h(S.intro?.short_goal || S.goal) : S.plan ? 'Go to my plan' : 'Start a new goal'}</b><span>${inProg ? 'Pick up where we left off' : S.plan ? h(S.plan.title) : 'About 5 minutes of easy questions'}</span></div>
    ${S.goal ? `<div class="tile" role="button" tabindex="0" id="tFresh"><b>A new goal</b><span>Your current plan stays saved</span></div>` : ''}
    <div class="tile" role="button" tabindex="0" id="tLib"><b>Expert library</b><span>${LIB.members.length} experts and the sources they’re built from</span></div>
    <div class="tile" role="button" tabindex="0" id="tAI"><b>AI: ${h(PROVIDERS[AI.provider()])}</b><span>${AI.byok() ? 'Claude, ChatGPT, Gemini and more' : 'Claude, ChatGPT or Gemini'}</span></div>
  </div><div id="plans" style="width:100%"></div>
  <p class="fine" style="margin-top:16px">Experts are simulated from their own published work. They haven’t reviewed or endorsed this app.${ADV() ? ' Advanced mode: you’ll see why each question is asked, every expert’s thinking, and every decision’s evidence.' : ''}</p></div></div>`;
  const tap = (id, f) => { const el = $(id); if (!el) return; el.onclick = f; el.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; };
  tap('#tNew', () => { if (!DEMO && AI.byok() && !AI.key() && !S.plan) return aiSettings(); if (S.plan) go('home'); else if (S.goal) go(S.frame ? (S.council ? (S.options ? 'options' : 'council') : 'read') : 'talk'); else { S = fresh(); go('talk'); } });
  tap('#tFresh', () => { save(); S = fresh(); go('talk'); });
  tap('#tLib', () => go('library')); tap('#tAI', aiSettings);
  listPlans();
};
async function listPlans() {
  let items = [];
  if (db && uid) { try { const q = await db.collection('data/users/' + uid).get(); q.docs.forEach(d => { const x = d.data(); if (d.id !== S.id) items.push({ id: d.id, title: x.title, json: x.json }); }); } catch (e) {} }
  const el = $('#plans'); if (!el || !items.length) return;
  el.innerHTML = `<div class="card flat" style="text-align:left"><h3>Your other plans</h3><div class="tiles">${items.map((p, k) => `<div class="tile" role="button" tabindex="0" data-p="${k}"><b>${h(p.title)}</b><span>Open</span></div>`).join('')}</div></div>`;
  el.querySelectorAll('[data-p]').forEach(c => c.onclick = () => { try { save(); S = JSON.parse(items[+c.dataset.p].json); if (!S.convo) throw 0; go(S.plan ? 'home' : 'lobby'); } catch (e) { toast('That plan was made with an older version.'); } });
}
const keyBox = (p = AI.provider()) => `<input id="apikey" type="password" autocomplete="off" spellcheck="false" placeholder="${KEYS[p].ph}" value="${h(AI.key(p))}" style="width:100%;margin:10px 0;padding:12px 14px;border-radius:12px;border:1px solid rgba(127,127,127,.35);background:transparent;color:inherit;font:inherit">
`;
function aiSettings() {
  const cur = AI.provider(), byok = AI.byok(), locked = AI.inClaude();
  const list = byok ? Object.keys(KEYS) : CFG.providers;
  sheet(`<h2>Which AI thinks for you</h2><p class="soft">${byok ? 'Connect your own key for Claude, ChatGPT, Gemini, or OpenRouter (one key for many other AIs). Keys stay in this browser only and go straight to that AI. You pay them for what you use.' : 'The council, plan and guide work the same way with each one.'}</p>
  <div class="opts">${list.map(p => { const on = byok && AI.key(p); return `<button class="opt ${p === cur ? 'on' : ''}" data-prov="${p}" ${locked && p !== 'claude' ? 'disabled style="opacity:.45"' : ''}><span class="ic">${icon(on ? 'check' : 'spark')}</span><span><b>${h(PROVIDERS[p])}</b><small>${locked && p !== 'claude' ? 'Inside Claude, only Claude' : byok ? (on ? (p === cur ? 'Connected · in use' : 'Connected · tap to use') : 'Not connected · tap to connect') : p === cur ? 'In use' : 'Tap to switch'}</small></span></button>`; }).join('')}</div>
  <div id="conn"></div>
  <p class="fine" style="margin-top:12px">${AI.inClaude() ? 'Inside Claude, the app runs on your Claude account. No key needed.' : byok ? 'Simplest: open TreeHouse inside Claude, where no key is needed.' : 'Switching starts with your next step.'}</p>
  <p class="fine" id="engLine">${engineLine()}</p>`);
  const connect = p => {
    $('#conn').innerHTML = `<h3 style="margin-top:16px">Connect ${h(PROVIDERS[p])}</h3><p class="small soft"><a href="${KEYS[p].where}" target="_blank" rel="noopener">${h(KEYS[p].whereT)}</a>, then paste it here.</p>${keyBox(p)}${p === 'openrouter' ? `<label class="small soft" for="ormodel">Which AI to use. Leave it on Auto, or paste a model name from <a href="https://openrouter.ai/models" target="_blank" rel="noopener">their list</a>, like deepseek/deepseek-v4-pro.</label><input id="ormodel" spellcheck="false" autocomplete="off" value="${h(AI.orModel())}" style="width:100%;margin:6px 0 10px;padding:12px 14px;border-radius:12px;border:1px solid rgba(127,127,127,.35);background:transparent;color:inherit;font:inherit">` : ''}<div class="row"><button class="btn sm" id="saveKey">Connect</button>${AI.key(p) ? '<button class="btn line sm" id="clearKey">Disconnect</button>' : ''}</div>`;
    $('#apikey').focus();
    $('#saveKey').onclick = () => { const v = $('#apikey').value.trim(); if (!v) return toast('Paste your key first.'); AI.setKey(v, p); AI.setProvider(p); if ($('#ormodel')) { try { localStorage.setItem(OR_MODEL.store, $('#ormodel').value.trim() || OR_MODEL.auto); } catch (e) {} } closeSheet(); toast(PROVIDERS[p] + ' connected'); render(); };
    if ($('#clearKey')) $('#clearKey').onclick = () => { AI.setKey('', p); closeSheet(); toast(PROVIDERS[p] + ' disconnected'); render(); };
  };
  $$('[data-prov]').forEach(b => b.onclick = () => {
    if (b.disabled) return; const p = b.dataset.prov;
    if (byok && !AI.key(p)) { $$('[data-prov]').forEach(x => x.classList.toggle('on', x === b)); return connect(p); }
    AI.setProvider(p); closeSheet(); toast('Now using ' + PROVIDERS[p]); render();
  });
  if (byok && AI.key(cur)) { const m = document.createElement('button'); m.className = 'link'; m.textContent = 'Change or remove the ' + PROVIDERS[cur] + ' key'; m.onclick = () => connect(cur); $('#conn').before(m); }
}

/* ================= conversation screen ================= */
const whyLine = w => {
  if (!w || !ADV()) return '';
  const who = (w.by || []).map(id => byId[id]?.name).filter(Boolean).join(', ');
  return `<span class="why">Why I ask: ${h(w.m)} · ${h([who, w.sys].filter(Boolean).join(' · '))}</span>`;
};
const turnHTML = t => t.who === 'me' ? `<div class="turn me"><div class="bub">${h(t.text)}</div></div>` : `<div class="turn g">${guide()}<div class="bub">${h(t.text)}${whyLine(t.why)}</div></div>`;
R.talk = () => {
  V.innerHTML = `<div class="screen"><div class="convo" id="convo">${S.convo.map(turnHTML).join('')}</div><div class="answer" id="ans"></div></div>`;
  scrollEnd(); stepTalk();
};
const scrollEnd = () => requestAnimationFrame(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }));
const addTurn = t => { S.convo.push(t); const c = $('#convo'); if (c) c.insertAdjacentHTML('beforeend', turnHTML(t)); scrollEnd(); };
async function typing(ms = 700) {
  const c = $('#convo'); if (!c) return;
  c.insertAdjacentHTML('beforeend', `<div class="turn g" id="typing">${guide('is-think')}<div class="bub typing"><i></i><i></i><i></i></div></div>`); scrollEnd();
  await sleep(DEMO ? 350 : ms); $('#typing')?.remove();
}
async function stepTalk() {
  let q; while ((q = FLOW[S.qi]) && q.when && !q.when()) S.qi++;
  if (!q) return;
  if (q.call) return runCall(q.call);
  if (!S.asked[q.id]) { S.mark[q.id] = S.convo.length; await typing(); if (S.step !== 'talk') return; S.asked[q.id] = 1; addTurn({ who: 'g', text: q.say(), why: typeof q.why === 'function' ? q.why() : q.why }); save(); }
  drawAnswer(q);
}
function prevQ() { for (let i = S.qi - 1; i >= 0; i--) { const q = FLOW[i]; if (q.id && S.asked[q.id] && q.id !== 'quick') return i; } return -1; }
function undo() {
  const p = prevQ(); if (p < 0) return;
  const q = FLOW[p]; S.convo.length = S.mark[q.id] ?? S.convo.length;
  FLOW.forEach((x, i) => { if (i >= p) { if (x.id) { delete S.asked[x.id]; delete S.a[x.id]; } if (x.call === 'diagnose') delete S.diag; if (x.call === 'frame') delete S.frame; if (x.call === 'intake' && i > p) delete S.intro; } });
  S.qi = p; save(); R.talk();
}
/* voice answers: the browser's own speech-to-text (Web Speech API; Chrome, Edge, Safari). The words appear in the box so the person can check them before sending. */
const MIC = {
  SR: window.SpeechRecognition || window.webkitSpeechRecognition,
  get ok() { return !!this.SR; },
  rec: null,
  stop() { if (this.rec) { try { this.rec.stop(); } catch (e) {} } },
  toggle(input, btn) {
    if (this.rec) return this.stop();
    const r = new this.SR(); this.rec = r;
    r.lang = document.documentElement.lang && document.documentElement.lang !== 'en' ? document.documentElement.lang : (navigator.language || 'en-US');
    r.interimResults = true; r.continuous = true;
    const before = input.value.trim(); let done = '';
    r.onresult = e => { let live = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) done += t; else live += t; } input.value = [before, (done + live).trim()].filter(Boolean).join(' '); };
    r.onerror = e => { toast(e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'The microphone is blocked. Allow it in your browser to answer by voice.' : e.error === 'no-speech' ? 'I didn’t hear anything. Tap the mic and try again.' : 'Voice input stopped. You can type instead.'); };
    r.onend = () => { this.rec = null; btn.classList.remove('on'); btn.setAttribute('aria-pressed', 'false'); btn.setAttribute('aria-label', 'Answer by voice'); input.focus(); };
    try { r.start(); btn.classList.add('on'); btn.setAttribute('aria-pressed', 'true'); btn.setAttribute('aria-label', 'Stop listening'); toast('Listening… tap the mic again when you’re done.'); }
    catch (e) { this.rec = null; toast('Voice input isn’t available here. You can type instead.'); }
  }
};
function drawAnswer(q) {
  const el = $('#ans'); if (!el) return;
  const opts = q.opts ? q.opts() : [], multi = q.type === 'multi';
  const head = `<div class="qhead"><span>${multi ? 'Pick any that apply' : q.type === 'days' ? 'Tap the days' : 'Tap one, or write your own'}</span>${prevQ() >= 0 ? '<button class="link" id="undo" style="min-height:0;padding:0">↶ Change my last answer</button>' : ''}</div>`;
  let body = '';
  if (q.type === 'days') body = `<div class="days">${[1, 2, 3, 4, 5, 6, 0].map(i => `<button data-d="${i}" aria-pressed="false">${DOW[i]}</button>`).join('')}</div><div class="row" style="margin-top:10px"><button class="btn line sm" id="varies">It changes week to week</button><span class="sp" style="flex:1"></span><button class="btn sm" id="ok" disabled>These days</button></div>`;
  else body = `<div class="opts">${opts.map((o, i) => `<button class="opt" data-o="${i}" style="animation-delay:${i * .06}s"><span class="ic">${icon(o[3] || 'spark')}</span><span><b>${h(o[1])}</b>${o[2] ? `<small>${h(o[2])}</small>` : ''}</span></button>`).join('')}</div>
    ${multi ? `<div class="row" style="margin-top:10px"><button class="btn line sm" id="none">None of these</button><span style="flex:1"></span><button class="btn sm" id="ok" disabled>Done</button></div>` : ''}
    ${q.noOwn || multi ? '' : `<div class="own"><input id="own" placeholder="${h(q.ph || 'Or write your own…')}" aria-label="Write your own answer" enterkeyhint="send">${MIC.ok ? `<button class="send mic" id="mic" aria-label="Answer by voice" aria-pressed="false">${icon('mic')}</button>` : ''}<button class="send" id="send" aria-label="Send">${icon('send')}</button></div>`}
    ${q.id === 'horizon' ? `<div id="dt" style="display:none;margin-top:10px"><input type="date" id="date" min="${dkey(addD(today(), 1))}" aria-label="The date"><button class="btn sm" id="dok" style="margin-top:8px" disabled>That date</button></div>` : ''}`;
  el.innerHTML = head + body;
  if ($('#undo')) $('#undo').onclick = undo;
  if (q.type === 'days') {
    let sel = [];
    $$('[data-d]').forEach(b => b.onclick = () => { const i = +b.dataset.d; sel = sel.includes(i) ? sel.filter(x => x !== i) : [...sel, i]; b.classList.toggle('on'); b.setAttribute('aria-pressed', sel.includes(i)); $('#ok').disabled = !sel.length; });
    $('#ok').onclick = () => answer(q, sel.sort((a, b) => ((a + 6) % 7) - ((b + 6) % 7)), sel.sort((a, b) => ((a + 6) % 7) - ((b + 6) % 7)).map(i => DOW[i]).join(', '));
    $('#varies').onclick = () => answer(q, 'varies', 'It changes week to week');
    return;
  }
  if (multi) {
    let sel = [];
    $$('[data-o]').forEach(b => b.onclick = () => { const o = opts[+b.dataset.o]; sel = sel.includes(o) ? sel.filter(x => x !== o) : [...sel, o]; b.classList.toggle('on'); $('#ok').disabled = !sel.length; });
    $('#ok').onclick = () => answer(q, sel.map(o => o[0]), sel.map(o => o[1]).join('; '));
    $('#none').onclick = () => answer(q, [], 'None of these');
    return;
  }
  $$('[data-o]').forEach(b => b.onclick = () => {
    const o = opts[+b.dataset.o];
    if (q.id === 'horizon' && o[0] === 'date') { b.classList.add('on'); $('#dt').style.display = 'block'; $('#date').focus(); return; }
    answer(q, o[0], o[1], o[4]);
  });
  if ($('#date')) { $('#date').oninput = () => $('#dok').disabled = !$('#date').value; $('#dok').onclick = () => { S.a.horizon = { v: 'date', t: 'By ' + fmtDay($('#date').value), date: $('#date').value }; answer(q, 'date', 'By ' + fmtDay($('#date').value), null, true); }; }
  const own = $('#own');
  if (own && $('#mic')) $('#mic').onclick = () => MIC.toggle(own, $('#mic'));
  if (own) { const send = () => { MIC.stop(); const v = own.value.trim(); if (v) answer(q, 'own', v); }; $('#send').onclick = send; own.onkeydown = e => { if (e.key === 'Enter') send(); }; if (q.id === 'goal') own.focus(); }
}
function answer(q, v, t, com, keep) {
  if (!keep) S.a[q.id] = { v, t }; if (com) S.a[q.id].com = com;
  $('#ans').innerHTML = ''; addTurn({ who: 'me', text: t });
  if (q.id === 'goal') { S.goal = t; delete S.intro; }
  if (q.id === 'quick') { if (v === 'new') { S = fresh(); return go('talk'); } S.intro.needs_plan = true; }
  S.qi++; save(); stepTalk();
}

/* ---------- AI calls inside the conversation ---------- */
async function runCall(c) {
  const done = () => { S.qi++; save(); stepTalk(); };
  if (c === 'intake' && S.intro) return done();
  if (c === 'diagnose' && S.diag) return done();
  if (c === 'frame') return frame();
  const cv = $('#convo');
  cv.insertAdjacentHTML('beforeend', `<div class="turn g" id="typing">${guide('is-think')}<div class="bub typing"><i></i><i></i><i></i></div></div>`); scrollEnd();
  try {
    if (c === 'intake') S.intro = await ask('intake', `You are the warm guide of a planning app, at the start of a conversation. Follow the Interview council's method: W. R. Miller (motivational interviewing: reflect before steering, evoke their own reasons), Krosnick (one idea per question; short, balanced, non-leading choices), Portigal (ask about the last real time), Andreas (fewest, best questions).
${VOICE}
Their words: """${S.goal}"""
domain_qs: 1 to 3 questions, only ones whose answer would change what the topic experts recommend; skip anything their words already make clear (Andreas: fewest, best questions).
Each question gets exactly 3 answer choices: a short title (2-5 words) plus an optional subline (max 6 words), realistic for this person and different from each other. Icons from: spark, leaf, steps, cal, clock, sun, moon, coffee, people, user, book, target, bolt, heart, shield, map, pencil, check, wave, run, money, home, chat, brain, question.
Return only JSON:
{"language":"ISO code","short_goal":"3-6 word label in their words","playback":"one warm sentence reflecting what they want, in their words, no advice","why_q":{"q":"one question asking what makes this matter to them now","opts":[{"t":"","s":"","icon":""}]},"now_q":{"q":"one question about the last real time they did or tried this, never 'how good are you'","opts":[{"t":"","s":"","icon":""}]},"stopped_q":{"q":"one question about what they tried before and what made it stop","opts":[{"t":"","s":"","icon":""}]},"domain_qs":[{"q":"one question the topic experts need answered to personalise WHAT to learn or do (e.g. current level in this field, the exact outcome or use case, tools or resources they already have)","why":"short: why the experts need it","opts":[{"t":"","s":"","icon":""}]}],"risk":["any of physical, mental, diet, minor, only if the goal truly touches it"],"needs_plan":true,"quick_answer":"only if this is a one-off question that needs no plan: a short direct answer; else empty"}`, 'default');
    if (c === 'diagnose') S.diag = await ask('diagnose', `You are the warm guide of a planning app, near the end of the interview. ${VOICE}
Person so far: ${profile()}
Diagnose what most likely blocks them, with Michie's COM-B (capability: able to; opportunity: has the chance; motivation: wants to, incl. habit and emotion), Steel (task feels bad, payoff far, low belief), Wood (friction, missing cues) and Deming (look at the setup before the person).
Return only JSON: {"reflection":"one or two warm sentences reflecting their story back in their words, no advice","blocks":[{"t":"short title in their words, max 6 words","s":"subline max 7 words","icon":"from: spark, leaf, steps, cal, clock, sun, moon, coffee, people, user, book, target, bolt, heart, shield, map, pencil, check, wave, run, money, home, chat, brain, question","com":"capability | opportunity | motivation"}]} with exactly 3 blocks, one per COM-B type unless their story clearly rules one out.`, 'default');
    $('#typing')?.remove(); done();
  } catch (e) {
    $('#typing')?.remove();
    if (AI.byok() && e && (e.code === 'no_claude' || e.code === 'bad_key')) return fail(e, () => R.talk());
    cv.insertAdjacentHTML('beforeend', `<div class="turn g">${guide()}<div class="bub">I couldn’t reach ${h(PROVIDERS[AI.provider()])} just now. Your answers are saved.</div></div>`);
    $('#ans').innerHTML = `<div class="row"><button class="btn" id="retry">Try again</button><a class="btn line sm" href="#demo" id="demo">See a demo</a></div>`;
    $('#retry').onclick = () => R.talk(); $('#demo').onclick = () => setTimeout(() => location.reload(), 50);
  }
}

/* ================= read: the bottleneck, in plain words ================= */
const decisionShape = `{"decision":"what was decided, plain","job":"job id from the job map, or empty","members":["member names"],"systems":["named method or system"],"track_record":"its evidence in plain words","sureness":"strong evidence | promising | experiment"}`;
async function frame() {
  S.step = 'read'; topbar();
  const L = loading(['Putting what you told me together…', 'Finding the one thing that matters most.', 'Writing a plan for the day it gets hard.']);
  L.feed('Michie: which of able / chance / want is missing?'); L.feed('Steel and Wood: what makes starting hard here?');
  try {
    S.frame = await ask('frame', `You are the guide of a planning app, closing the interview. ${VOICE}
${KIT}
${EF}
${VET}
Person: ${profile()}
Internally find the one obstacle that matters most (Rumelt's kernel), using COM-B (Michie), and one guiding policy. Pick the smallest change that fixes it. Then write for the person.
Return only JSON: {"goal_sentence":"their goal in one sentence, their words","bottleneck":{"com":"capability | opportunity | motivation","statement":"what is really in the way, one plain sentence","evidence":"what in their answers points to it","confidence":3,"wrong_if":"what we'd see in 2 weeks if this read is wrong"},"if_then":"If [their likeliest stumble], then I [tiny restart]. First person.","baseline":"where they are now, from their own report, one line","starter":{"text":"one tiny, safe, physical first step for today, written out exactly","minutes":2,"anchor":"their anchor in plain words"},"horizon_days":56,"minutes":30,"rigor":2,"facts":["what they told us"],"assumptions":["what we are assuming"],"unknowns":["what we don't know yet"],"decisions":[${decisionShape}]}
rigor: 1 for low stakes, 2 normal, 3 for health risk, money or a hard deadline. horizon_days and minutes: numbers from their answers. decisions: 2-3, covering the bottleneck read and the if-then.`, 'complex');
    L.stop(); if (!S.rigor) S.rigor = S.frame.rigor || 2; save(); render();
  } catch (e) { L.stop(); fail(e, frame); }
}
const COMB = [['capability', 'Able to', 'brain'], ['opportunity', 'Chance to', 'home'], ['motivation', 'Want to', 'heart']];
const meter = n => `<span class="meter" aria-label="${n} of 5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>`;
const vetLine = d => `<div class="member" style="margin:10px 0">${(d.members || []).length ? `<div class="faces">${d.members.map(n => avatar(n, 'sm')).join('')}</div>` : `<span class="ic" style="width:32px;height:32px;border-radius:12px;display:grid;place-items:center;background:var(--skyT);color:var(--sky);flex:none">${icon('book')}</span>`}<div><b>${h(d.decision)}</b><p class="small" style="margin:2px 0">Vetted by ${h([...(d.members || []), ...(d.systems || [])].join(' + ') || 'no one yet')}. ${h(d.track_record || '')}</p><span class="tag ${sure(d.sureness)}">${h(d.sureness || 'experiment')}</span></div></div>`;
R.read = () => {
  if (!S.frame) return frame();
  const f = S.frame, b = f.bottleneck || {};
  V.innerHTML = `<div class="screen"><div class="convo"><div class="turn g">${guide('is-happy')}<div class="bub">Thank you for telling me all that${S.name ? ', ' + h(S.name) : ''}. Here’s what I heard. Change anything that isn’t right.</div></div></div>
  <div class="card"><div class="eyebrow">Your goal, in one sentence</div><h2 id="gs">${h(f.goal_sentence)}</h2><button class="link" id="gsEd">Adjust the wording</button><div id="gsBox" hidden><textarea id="gsTx" rows="2">${h(f.goal_sentence)}</textarea></div></div>
  <div class="card"><div class="eyebrow">What’s really in the way</div>
    <div class="comb">${COMB.map(c => `<div class="${b.com === c[0] ? 'on' : ''}">${icon(c[2])}${c[1]}</div>`).join('')}</div>
    <h3>${h(b.statement)}</h3><p class="small soft">${h(b.evidence)}</p>
    <div class="row small"><span>How sure I am</span>${meter(b.confidence || 3)}</div>
    <p class="fine" style="margin-top:8px">We’ll check this read in 2 weeks. If ${h(lc(b.wrong_if || 'things look different'))}, we change course.</p></div>
  <div class="card"><div class="eyebrow">For the day it gets hard</div><div class="ifthen" id="it">${h(f.if_then)}</div><button class="link" id="itEd">Adjust</button><div id="itBox" hidden><textarea id="itTx" rows="2">${h(f.if_then)}</textarea></div></div>
  <div class="card" style="background:var(--mintT)"><div class="eyebrow" style="color:var(--mint)">Something for today · ${h(f.starter.minutes)} min</div><h3>${h(f.starter.text)}</h3><p class="small soft">${h(f.starter.anchor)}</p>
    <div class="row"><button class="btn sm" id="did">I did it</button><button class="btn ghost sm" id="tmr">Start a ${h(f.starter.minutes)}-minute timer</button></div></div>
  <p class="fine">Where you are now (your own report): ${h(f.baseline)}</p>
  ${ADV() ? `<div class="card flat adv"><h3>Behind the scenes</h3>
    <div class="grid2"><div><b>Facts</b><ul class="small">${(f.facts || []).map(x => `<li>${h(x)}</li>`).join('')}</ul></div><div><b>Assumptions</b><ul class="small">${(f.assumptions || []).map(x => `<li>${h(x)}</li>`).join('')}</ul></div><div><b>Unknowns</b><ul class="small">${(f.unknowns || []).map(x => `<li>${h(x)}</li>`).join('')}</ul></div></div>
    <b>Rigor</b><p class="fine" style="margin:0">How hard the council checks itself. 3 adds a “what could go wrong” review.</p><div class="seg" style="width:max-content;margin:8px 0 12px">${[1, 2, 3].map(n => `<button data-rig="${n}" class="${rigor() === n ? 'on' : ''}">${n}</button>`).join('')}</div>
    <b>Decisions so far</b>${(f.decisions || []).map(vetLine).join('')}</div>` : ''}
  <div class="row between"><button class="link" id="back">← Back to our talk</button><button class="btn" id="next">Gather my council</button></div></div>`;
  $('#gsEd').onclick = () => { $('#gsBox').hidden = false; $('#gsTx').focus(); };
  $('#itEd').onclick = () => { $('#itBox').hidden = false; $('#itTx').focus(); };
  $('#did').disabled = !!S.log.starter;
  $('#did').onclick = e => { S.log.starter = 'done'; save(); burst(e); toast('Nice. That’s your first step done.'); $('#did').disabled = true; topbar(); };
  $('#tmr').onclick = () => timer(f.starter.minutes, f.starter.text, () => { S.log.starter = 'done'; save(); topbar(); });
  $$('[data-rig]').forEach(x => x.onclick = () => { S.rigor = +x.dataset.rig; save(); $$('[data-rig]').forEach(y => y.classList.toggle('on', y === x)); });
  $('#back').onclick = () => { S.qi = FLOW.length - 2; delete S.frame; go('talk'); };
  $('#next').onclick = () => { if (!$('#gsBox').hidden) f.goal_sentence = $('#gsTx').value.trim() || f.goal_sentence; if (!$('#itBox').hidden) f.if_then = $('#itTx').value.trim() || f.if_then; save(); hire(); };
};

/* ================= council: the kit's five seats ================= */
const SEATS = ['practitioner', 'curriculum', 'behavior', 'evaluation', 'integration'];
const libOf = ids => ids.map(id => byId[id]).filter(Boolean).map(m => `${m.id}: ${m.name}, ${m.seat}; systems: ${m.systems.join(', ')}${m.status ? ' (' + m.status + ')' : ''}`).join('\n');
const BN = () => { const b = S.frame?.bottleneck || {}; return `Their #1 bottleneck (${b.com || 'unknown'}): ${b.statement || A('block') || 'not named yet'}. What points to it: ${b.evidence || A('block2') || ''}`; };
const candShape = `{"name":"full real name","library_id":"id or null","known_for":"plain words","best_work":"title (year)","bottleneck_work":"their own published work on THIS person's exact bottleneck as it shows up in this field: title (year) and what it says, in plain words; empty if they have none","gates":{"fit":true,"corpus":true,"integrity":true,"top":true,"bottleneck":true},"scores":{"track":1,"fit":1,"depth":1},"evidence":"one dated line of track record"}`;
let BN_GATE = `Bottleneck gate (pass/fail, the owner's hard rule): the person must have a decent amount of their own published work on THIS person's exact bottleneck as it shows up in this field (named in bottleneck_work). Being top in the field in general does not pass. If no candidate passes, say so; never stretch.`;
let JOB_RULE = `Job rule (the owner's hard rule): every job has exactly one owner, the member whose seat decision clearly covers it. Only the owner works on that job; nobody else adds to it, even to agree. A member never does another member's job. If a job is not clearly anyone's role, it has no owner and a new specialist is found for it.`;
const passes = c => c && ['fit', 'corpus', 'integrity', 'top', 'bottleneck'].every(g => c.gates?.[g]) && !!String(c.bottleneck_work || '').trim() && !(c.r2 && c.r2.bn <= 2);
const tot = c => (c.scores?.track || 0) + (c.scores?.fit || 0) + (c.scores?.depth || 0) + (c.r2 ? c.r2.track + c.r2.fit + c.r2.depth + c.r2.bn : 0);
/* keep the hire only if they pass every gate, incl. the bottleneck; else the best candidate who does; else none */
function pick(s) {
  (s.candidates || []).forEach(c => { c.lib = c.library_id && byId[c.library_id] ? c.library_id : null; });
  const ok = (s.candidates || []).map((c, k) => [c, k]).filter(([c]) => passes(c));
  if (!ok.length) { s.hired = -1; return false; }
  if (!passes(s.candidates[s.hired])) { s.swapped = s.candidates[s.hired]?.name || ''; s.hired = ok.reduce((b, x) => tot(x[0]) > tot(b[0]) ? x : b)[1]; }
  return true;
}
async function rate(list) {
  if (rigor() < 2 || !list.length) return;
  const names = list.map((s, i) => ({ seat: i, title: s.title, decision: s.decision, candidates: s.candidates.map(c => c.name) }));
  try {
    const r2 = await ask('rater', `You are an independent second rater for expert hiring. You have not seen anyone else's scores. ${RUBRIC}
Person: ${profile()}
${BN()}
For each seat, score every candidate 1-5 on track record, fit, source depth, and bn: how much of their own published work is about this person's exact bottleneck in this field (1 = none, 3 = a decent amount, 5 = it is their core work). If you don't recognise a person or doubt their work exists, give 1s and say so.
Seats: ${JSON.stringify(names)}
Return only JSON: {"seats":[{"seat":0,"scores":[{"name":"","track":1,"fit":1,"depth":1,"bn":1,"note":"one line"}]}]}`);
    list.forEach((s, i) => { const o = r2?.seats?.find(x => x.seat === i) || r2?.seats?.[i]; s.candidates.forEach(c => { const m = o?.scores?.find(x => x.name === c.name); if (m) c.r2 = { ...m, bn: +m.bn || 1 }; }); });
  } catch (e) {}
}
function checkOf(s) {
  const hc = hiredOf(s); if (!hc?.r2) return 'single';
  const t2 = c => c.r2 ? c.r2.track + c.r2.fit + c.r2.bn : 0;
  const best2 = s.candidates.reduce((b, c, k) => t2(c) > t2(s.candidates[b]) ? k : b, 0);
  return (Math.abs(hc.r2.fit - hc.scores.fit) > 1 || Math.abs(hc.r2.track - hc.scores.track) > 1) ? 'differ' : best2 !== s.hired && t2(s.candidates[best2]) > t2(hc) ? 'other' : 'agree';
}
async function hire() {
  S.step = 'council'; topbar();
  const L = loading(['Working out which experts you need…', 'Roles first: what has to be decided to get past what’s in your way.', 'Looking for the best person in the world for each one.', 'Each one must have real work on your exact bottleneck.', rigor() >= 2 ? 'A second, separate check on every score.' : 'Keeping it light: one careful check.', 'Giving every job exactly one owner.']);
  L.feed('Roles first, aimed at your bottleneck.'); L.feed('Scheduling, follow-through and interviewing experts work in the background.');
  try {
    const r = await ask('hire', `You build a custom expert council for one person's goal. This council is the main value of the app.
${RUBRIC}
${BN_GATE}
${KIT}
Person: ${profile()}
${BN()}
Exactly 5 voting seats, all TOPIC experts for this goal: the people who know WHAT to learn or do, and HOW, in this field (for a goal like "AI automation" that means AI practitioners and teachers, not scheduling experts).
Roles first: pick the 5 decisions in this field that most decide whether THIS person gets past their bottleneck and reaches the goal. Each seat must say how it attacks the bottleneck. Cover, where they matter: a world-top practitioner of this exact thing; how this skill is best learned (the field's best path, courses or curriculum); how progress in this field is measured; plus the field-specific decisions their situation needs.
Each seat owns 2-4 concrete jobs in building this plan. No job may belong to two seats.
Do NOT seat scheduling, habit, follow-through or interviewing experts: the Executive function, Planning, Interview and Writing councils always work in the background on every plan. Seat a library member only if the goal itself is in their field (e.g. a study-skills goal).
Councils already hired in this project for some fields (still run the rubric; include them among the candidates when the goal is in their field):
${LIB.rosters.map(r => `${r.name} (${r.field}; ${r.status}): ${r.seats.map(s => s[1] + ' (' + s[0] + ')').join(', ')}`).join('\n')}
Library (use library_id when you seat one):
${libOf(LIB.members.filter(m => !m.council.includes('safety')).map(m => m.id))}
Use library ids for library members. Library candidates still need 3 candidates per seat, compared on the rubric.
${S.intro?.risk?.length ? `This goal touches: ${S.intro.risk.join(', ')}. Set "advisor" to the safety reviewer id: joyner (exercise), britton (meditation), hall (food). Advisors don't vote.` : ''}
Return only JSON:
{"seats":[{"key":"short role id","title":"plain seat name a kid would get","decision":"the decision this seat owns","why_needed":"how this seat attacks their bottleneck, one sentence","jobs":["2-4 concrete jobs only this seat does"],"system":"best existing method for this decision","candidates":[${candShape}],"hired":0,"reason":"why this person is the world's best for this decision AND for this bottleneck, with their key work","runner_up_note":"why the runner-up lost"}],"advisor":null,"chair_note":"one sentence: how these five disagree usefully"}`, 'complex');
    r.seats.forEach((s, i) => { s.key = 's' + i; s.jobs = s.jobs || []; });
    L.feed('First rater done.');
    await rate(r.seats); if (rigor() >= 2) L.feed('Second rater done.');
    let gaps = r.seats.filter(s => !pick(s));
    if (gaps.length) {
      L.feed('Nobody passed the bottleneck check for ' + gaps.map(s => s.title).join(', ') + '. Looking again.');
      try {
        const re = await ask('refill', `${RUBRIC}\n${BN_GATE}\nPerson: ${profile()}\n${BN()}\nFor each seat below, every candidate so far failed a gate, most often the bottleneck gate. Find 3 NEW real candidates per seat (not these: ${gaps.flatMap(s => s.candidates.map(c => c.name)).join(', ')}).\nSeats: ${JSON.stringify(gaps.map(s => ({ key: s.key, title: s.title, decision: s.decision, jobs: s.jobs })))}\nReturn only JSON: {"seats":[{"key":"","candidates":[${candShape}],"hired":0,"reason":"","runner_up_note":""}]}`, 'complex');
        const fresh = gaps.map(s => { const n = re?.seats?.find(x => x.key === s.key); return n ? Object.assign(s, { candidates: n.candidates || [], hired: n.hired || 0, reason: n.reason || s.reason, runner_up_note: n.runner_up_note || '' }) : s; });
        await rate(fresh); gaps = fresh.filter(s => !pick(s));
      } catch (e) {}
    }
    r.open = gaps.map(s => ({ title: s.title, decision: s.decision, jobs: s.jobs }));
    r.seats = r.seats.filter(s => s.hired >= 0);
    r.seats.forEach(s => { s.check = checkOf(s); });
    await assignJobs(r, L);
    L.stop(); S.council = r; delete S.options; delete S.positions; save(); pendLibrary(); render();
  } catch (e) { L.stop(); fail(e, hire); }
}
/* one owner per job; jobs nobody clearly owns get a specialist hired for them */
const BGJOB = { ef: 'Executive function council', planning: 'Planning council', interview: 'Interview council', writing: 'Writing council' };
async function assignJobs(r, L) {
  L?.feed('Giving every job exactly one owner.');
  const seatList = r.seats.map(s => ({ id: s.key, title: s.title, decision: s.decision, jobs: s.jobs, member: hiredOf(s).name }));
  const m = await ask('jobs', `You are the council's dispatcher, checking the job map before any work starts. ${JOB_RULE}
Person: ${profile()}
${BN()}
Seats: ${JSON.stringify(seatList)}
Jobs that could not be staffed: ${JSON.stringify(r.open || [])}
List every job needed to build this person's plan (6-10 topic jobs: what to learn or do, in which order, with which resources, how to check progress, the field-specific jobs their bottleneck needs). Then the background jobs, owned by: ef (follow-through, restarts after a miss), planning (when and how much), writing (wording for the person).
owner = a seat id only if that job is clearly inside that seat's decision. If it is only loosely or partly theirs, or fits two seats equally, owner = null. Never stretch a seat to cover a job.
Return only JSON: {"jobs":[{"job":"plain words, max 10 words","owner":"seat id | ef | planning | writing | null","why":"one line: why it is clearly theirs, or why no one fits"}]}`, 'complex');
  const ids = new Set(r.seats.map(s => s.key));
  r.jobs = (m?.jobs || []).map((j, i) => ({ id: 'j' + i, job: j.job, why: j.why || '', owner: ids.has(j.owner) || BGJOB[j.owner] ? j.owner : null }));
  r.specialists = r.specialists || [];
  await staff(r, r.jobs.filter(j => !j.owner), L);
}
async function staff(r, open, L) {
  if (!open.length) return;
  L?.feed('No one on the council clearly owns: ' + open.map(j => j.job).join('; ') + '. Finding the right person.');
  try {
    const sp = await ask('specialist', `${RUBRIC}\n${BN_GATE}\n${JOB_RULE}\nPerson: ${profile()}\n${BN()}\nThe council (do not reuse these people): ${r.seats.concat(r.specialists).map(s => hiredOf(s).name).join(', ')}\nThese jobs are not clearly anyone's role on the council. For each, hire one on-call specialist whose core work IS this job, with 3 real candidates. Specialists don't vote; they own only this job.\nJobs: ${JSON.stringify(open.map(j => ({ id: j.id, job: j.job })))}\nReturn only JSON: {"specialists":[{"job_id":"","title":"plain name for this job","decision":"the job, as a decision","why_needed":"how this job attacks their bottleneck, one sentence","system":"best existing method for this job","candidates":[${candShape}],"hired":0,"reason":"why this person is the world's best for this job and this bottleneck","runner_up_note":""}]}`, 'complex');
    const list = (sp?.specialists || []).filter(s => open.some(j => j.id === s.job_id));
    await rate(list);
    list.forEach(s => {
      if (!pick(s)) return;
      const j = r.jobs.find(x => x.id === s.job_id); if (!j) return;
      s.key = 'p' + (r.specialists.length); s.specialist = true; s.jobs = [j.job]; s.check = checkOf(s);
      r.specialists.push(s); j.owner = s.key;
    });
  } catch (e) {}
}
async function pendLibrary() {
  if (!db) return;
  for (const s of [...S.council.seats, ...(S.council.specialists || [])]) {
    const c = hiredOf(s); if (!c || c.lib) continue;
    const id = c.name.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60); if (!id) continue;
    try { await db.collection('library-pending').doc(id).set({ name: c.name, seat: s.title, decision: s.decision, known_for: c.known_for, best_work: c.best_work, bottleneck_work: c.bottleneck_work || '', on_call: !!s.specialist, evidence: c.evidence, scores: c.scores, second: c.r2 || null, goal: S.intro?.short_goal || '', date: dkey(today()), status: 'needs sources checked' }); } catch (e) { return; }
  }
}
const hiredOf = s => s.candidates[s.hired] || s.candidates[0];
const members = () => [...(S.council?.seats || []), ...(S.council?.specialists || [])].map(s => ({ ...hiredOf(s), seat: s.title, decision: s.decision, key: s.key, s, jobs: jobsOf(s.key) }));
/* the job map is the authority: a member works only on the jobs it gives them */
const jobsOf = key => (S.council?.jobs || []).filter(j => j.owner === key).map(j => j.job);
const ownerOf = j => { if (!j?.owner) return null; if (BGJOB[j.owner]) return BGJOB[j.owner]; const s = [...(S.council?.seats || []), ...(S.council?.specialists || [])].find(x => x.key === j.owner); return s ? hiredOf(s).name : null; };
const jobMap = () => (S.council?.jobs || []).map(j => ({ id: j.id, job: j.job, owner: ownerOf(j) || 'open: no one clearly owns it yet' }));
const SPOTS = [[12, 66], [27, 24], [50, 9], [73, 24], [88, 66]];
R.council = () => {
  if (!S.council) return hire();
  const c = S.council, adv = c.advisor && byId[c.advisor], n = c.seats.length, sp = c.specialists || [];
  const spots = ({ 1: [2], 2: [1, 3], 3: [0, 2, 4], 4: [0, 1, 3, 4] }[n] || [0, 1, 2, 3, 4]).map(k => SPOTS[k]);
  const jobsUl = key => { const js = jobsOf(key); return js.length ? `<p class="fine" style="margin:6px 0 0"><b>Their jobs:</b> ${js.map(h).join(' · ')}</p>` : `<p class="fine" style="margin:6px 0 0">No job on this plan is clearly theirs, so they stay out of it.</p>`; };
  const bnLine = m => m.bottleneck_work ? `<p class="fine" style="margin:6px 0 0"><b>On what’s in your way:</b> ${h(m.bottleneck_work)}</p>` : '';
  V.innerHTML = `<div class="screen"><div class="convo"><div class="turn g">${guide('is-happy')}<div class="bub">Here’s your council. ${n === 5 ? 'Five' : n} people, each picked for what’s really in your way, and each with their own jobs. Only the owner of a job works on it. Tap anyone to see why.</div></div></div>
  <div class="table">${c.seats.map((s, i) => { const m = hiredOf(s); return `<button class="seatp" data-why="${i}" style="left:${spots[i][0]}%;top:${spots[i][1]}%;animation-delay:${.15 + i * .12}s">${avatar(m.name, 'xl')}<span>${h(m.name)}</span><small>${h(s.title)}</small></button>`; }).join('')}<div class="center">${guide()}</div></div>
  <div class="grid2">${c.seats.map((s, i) => { const m = hiredOf(s); return `<div class="card member" style="margin:0">${avatar(m.name)}<div style="flex:1"><div class="seat">${h(s.title)}</div><h3>${h(m.name)}</h3><p class="small">${h(s.reason)}</p>${bnLine(m)}${jobsUl(s.key)}
    <div class="row">${m.lib ? '<span class="tag mint">Sources in library</span>' : '<span class="tag gold">New · sources being checked</span>'}${s.check === 'agree' ? '<span class="tag">Two raters agree</span>' : s.check === 'single' ? '' : '<span class="tag hot">Close call</span>'}</div>
    ${ADV() ? `<p class="fine" style="margin:8px 0 0">Owns: ${h(s.decision)} · Method: ${h(s.system)}</p>` : ''}<button class="link" data-why="${i}">How we chose →</button></div></div>`; }).join('')}</div>
  ${sp.length ? `<div class="card flat"><h3>On call for one job</h3><p class="fine">No one at the table clearly owned these jobs, so we found the right person for each. They don’t vote and work only on their job.</p>${sp.map((s, i) => { const m = hiredOf(s); return `<div class="member" style="margin:10px 0">${avatar(m.name)}<div style="flex:1"><div class="seat">${h(s.title)}</div><b>${h(m.name)}</b><p class="small" style="margin:2px 0">${h(s.reason)}</p>${bnLine(m)}${m.lib ? '' : '<span class="tag gold">New · sources being checked</span>'} <button class="link" data-whysp="${i}">How we chose →</button></div></div>`; }).join('')}</div>` : ''}
  ${(c.jobs || []).length ? `<div class="card"><h3>Who does what</h3><p class="fine">Every job has one owner. Nobody else works on it.</p>${c.jobs.map(j => { const o = ownerOf(j); return `<div class="row between small" style="padding:6px 0;border-top:1px solid var(--line, rgba(0,0,0,.08));gap:10px"><span style="flex:1">${h(j.job)}</span><span class="row" style="gap:6px;flex:none">${o && !BGJOB[j.owner] ? avatar(o, 'sm') : ''}<span class="${o ? '' : 'tag gold'}">${h(o || 'Still looking: treated as an experiment')}</span></span></div>`; }).join('')}</div>` : ''}
  ${(c.open || []).length ? `<p class="fine">Seat left empty because nobody passed the check for real work on your bottleneck: ${c.open.map(o => h(o.title)).join(', ')}. Its jobs went to on-call specialists where one passed.</p>` : ''}
  ${adv ? `<div class="card flat member">${avatar(adv.name)}<div><div class="seat">Safety check (advises, doesn’t vote)</div><h3>${h(adv.name)}</h3><p class="small soft">${h(adv.seat)}. Reviews your plan before you see it.</p></div></div>` : ''}
  <div class="card flat"><h3>Always working in the background</h3><p class="fine">These councils shape every plan, so they don’t take seats at your table.</p><div class="grid2">${LIB.background.map(b => `<div class="member">${b.who.length ? `<div class="faces">${b.who.map(id => avatar(byId[id].name, 'sm')).join('')}</div>` : `<span class="ic" style="width:32px;height:32px;border-radius:12px;display:grid;place-items:center;background:var(--skyT);color:var(--sky);flex:none">${icon('pencil')}</span>`}<div><b>${h(b.name)}</b><p class="fine" style="margin:0">${h(b.job)}${b.note && ADV() ? ' · ' + h(b.note) : ''}</p></div></div>`).join('')}</div></div>
  ${ADV() && c.chair_note ? `<p class="small adv">${h(c.chair_note)}</p>` : ''}
  <p class="fine">Everyone here is simulated from their own published work. They haven’t reviewed or endorsed this plan.</p>
  <div class="row between"><button class="link" id="redo">Choose again</button><button class="btn" id="next">Hear their ideas</button></div></div>`;
  $$('[data-why]').forEach(b => b.onclick = () => whyHire(c.seats[+b.dataset.why]));
  $$('[data-whysp]').forEach(b => b.onclick = () => whyHire(sp[+b.dataset.whysp]));
  $('#redo').onclick = () => { delete S.council; hire(); };
  $('#next').onclick = () => S.options ? go('options') : options();
};
function whyHire(s) {
  const sc = (x, k) => x ? x[k] : '–', m = hiredOf(s), L = m.lib ? byId[m.lib] : null;
  sheet(`<div class="member">${avatar(m.name, 'lg')}<div><div class="seat">${h(s.title)}</div><h2 style="margin:0">${h(m.name)}</h2><p class="soft small">${h(m.known_for)} · ${h(m.best_work)}</p></div></div>
  <p><b>The decision this seat owns:</b> ${h(s.decision)}</p><p><b>Why you need it:</b> ${h(s.why_needed)}</p><p><b>Best known method:</b> ${h(s.system)}</p><p><b>Why them:</b> ${h(s.reason)}</p>${m.bottleneck_work ? `<p><b>Their work on what’s in your way:</b> ${h(m.bottleneck_work)}</p>` : ''}<p><b>Their jobs on your plan:</b> ${h(jobsOf(s.key).join(' · ') || 'none clearly theirs, so they stay out')}</p>${s.swapped ? `<p class="fine">${h(s.swapped)} was the first pick but failed a check (most often: not enough real work on your bottleneck), so we chose the next best who passed.</p>` : ''}
  ${L ? `<h3>From their work</h3><ul class="small">${L.p.map(x => `<li>${h(x[0])} <a class="fine" href="${h(L.sources[x[1]]?.u)}" target="_blank" rel="noopener">source</a></li>`).join('')}</ul>` : ''}
  <h3>Who else we looked at</h3><div style="overflow-x:auto"><table class="t"><thead><tr><th>Candidate</th>${ADV() ? '<th>Checks</th>' : ''}<th class="n">Track record</th><th class="n">Fit</th><th class="n">Depth</th>${ADV() ? '<th class="n">On your bottleneck</th>' : ''}</tr></thead><tbody>${s.candidates.map((c, k) => `<tr><td><b>${h(c.name)}</b>${k === s.hired ? ' <span class="tag mint">chosen</span>' : ''}<br><span class="fine">${h(c.evidence)}</span>${c.r2?.note && ADV() ? `<br><span class="fine">Second rater: ${h(c.r2.note)}</span>` : ''}</td>${ADV() ? `<td class="fine">${['fit', 'corpus', 'integrity', 'top', 'bottleneck'].map(g => `${c.gates?.[g] ? '✓' : '✗'} ${g}`).join('<br>')}</td>` : ''}<td class="n">${sc(c.scores, 'track')} / ${sc(c.r2, 'track')}</td><td class="n">${sc(c.scores, 'fit')} / ${sc(c.r2, 'fit')}</td><td class="n">${sc(c.scores, 'depth')} / ${sc(c.r2, 'depth')}</td>${ADV() ? `<td class="n">${c.gates?.bottleneck && c.bottleneck_work ? '✓' : '✗'} / ${sc(c.r2, 'bn')}</td>` : ''}</tr>`).join('')}</tbody></table></div>
  <p class="fine">Scores 1–5: first rater / independent second rater. ${s.check === 'differ' ? 'The raters differ on this pick, so it’s provisional.' : s.check === 'other' ? 'The second rater preferred someone else, so this pick is provisional.' : ''} ${h(s.runner_up_note || '')}</p>`);
}

/* ================= options: each member thinks alone, then the chair ================= */
const LABELS = ['APPROACH', 'WATCH OUT', 'CONFIDENCE', 'WOULD CHANGE MY MIND', 'BASED ON'];
function parsePos(t) { const o = {}; LABELS.forEach((l, i) => { const re = new RegExp(l + ':\\s*([\\s\\S]*?)(?=\\n\\s*(?:' + LABELS.filter((_, j) => j !== i).join('|') + '):|$)', 'i'); const m = String(t).match(re); o[l] = m ? m[1].trim() : ''; }); return { approach: o.APPROACH, warn: o['WATCH OUT'], confidence: parseInt(o.CONFIDENCE) || 3, change_mind: o['WOULD CHANGE MY MIND'], based_on: o['BASED ON'] }; }
async function options() {
  S.step = 'options'; topbar();
  const ms = members().filter(m => m.jobs.length), adv = ADV();
  let L = null;
  if (adv) {
    V.innerHTML = `<div class="screen"><div class="load" style="padding-top:10px">${guide('is-think')}<div class="word" id="lw"><span>Consulting the council…</span></div><p class="soft">Each member thinks alone first, so nobody just follows the crowd.</p></div>
    <div class="think-grid">${ms.map((m, k) => `<div class="thought" id="th${k}"><div class="member" style="margin-bottom:8px">${avatar(m.name, 'sm')}<div><b>${h(m.name)}</b><div class="fine">${h(m.seat)}</div></div></div><div class="txt" id="tt${k}">Waiting to think…</div></div>`).join('')}</div></div>`;
  } else L = loading(['Each member is thinking on their own…', 'No one sees the others’ answers yet.', 'Then the chair compares them and writes your options.'], ms.map(m => m.name));
  try {
    const pos = [];
    const one = async (m, k) => {
      const Lb = m.lib ? byId[m.lib] : null;
      const prompt = `Simulate how ${m.name} would approach this person's goal, applying only their published work${Lb ? `. Their systems: ${Lb.systems.join('; ')}. What their sources say: ${libPts(Lb)}` : ` (${m.known_for}; ${m.best_work})`}. This is an application of their work, not their words: never quote them or invent studies.
Their seat: ${m.seat}. They own the decision: ${m.decision}
${JOB_RULE}
Their jobs, and the ONLY things they may speak to: ${m.jobs.join('; ')}.
Do not comment on any other job, even to agree; other members own those. If their jobs depend on another job, say so in one short phrase and stop there.
${BN()}
Focus on WHAT to learn or do and HOW, for these jobs, aimed at the bottleneck. When and how much is handled separately by the Executive function and Planning councils.
Person: ${profile()}
${EF}
${VET}
Answer in plain text, exactly these five labelled lines, short:
APPROACH: their best big-picture way to do their jobs for this goal, 2-3 plain sentences
WATCH OUT: the one mistake they'd warn against
CONFIDENCE: a number 1-5
WOULD CHANGE MY MIND: what evidence would change it
BASED ON: the work, method or source this rests on${Lb ? ' (from the list above)' : ''}, or "our application" if it's an extrapolation`;
      const el = $('#tt' + k); if (el) el.textContent = '';
      const txt = await askText('position', prompt, ({ text }) => { const e = $('#tt' + k); if (e) { e.textContent = text; e.scrollTop = e.scrollHeight; } }, 'default');
      pos[k] = { name: m.name, seat: m.seat, jobs: m.jobs, ...parsePos(txt) };
      $('#th' + k)?.classList.add('done'); L?.done(k); L?.feed(m.name + ' is done.');
    };
    const q = ms.map((m, k) => [m, k]);
    await Promise.all(Array.from({ length: Math.min(3, q.length) }, async () => { while (q.length) { const [m, k] = q.shift(); await one(m, k); } }));
    let critic = '';
    if (rigor() >= 3) {
      L?.feed('Gary Klein’s premortem: imagining how this could fail.');
      if (adv) $('.think-grid').insertAdjacentHTML('beforeend', `<div class="thought" id="thc"><div class="member" style="margin-bottom:8px">${avatar('Gary Klein', 'sm')}<div><b>Gary Klein</b><div class="fine">Premortem: how could this fail?</div></div></div><div class="txt" id="ttc"></div></div>`);
      critic = await askText('critic', `Run Gary Klein's premortem (prospective hindsight) on this person's goal. Imagine it is 3 months later and the attempt failed. ${VOICE}\nPerson: ${profile()}\nMember positions: ${JSON.stringify(pos)}\nList the 3 likeliest reasons it failed and one fix for each, plain text, short.`, ({ text }) => { const e = $('#ttc'); if (e) e.textContent = text; }, 'default');
      $('#thc')?.classList.add('done');
    }
    if (adv) { const w = $('#lw'); if (w) w.innerHTML = '<span>The chair is comparing…</span>'; }
    L?.feed('The chair is comparing positions.');
    const r = await ask('options', `You are the neutral chair of an expert council. Members answered alone (below), each only on their own jobs. Weigh reasons and evidence, not headcount; keep a strong lone dissent.
${JOB_RULE}
Job map: ${JSON.stringify(jobMap())}
Use each member's input only for the jobs they own. backers and dissent may name only owners of jobs the option touches. A job marked open is filled with the simplest well-tested default and marked experiment.
${VOICE}
${KIT}
${EF}
${VET}
Person: ${profile()}
Positions: ${JSON.stringify(pos)}
${critic ? 'Premortem (Klein): ' + critic : ''}
Write exactly 3 big-picture options that differ in WHAT they do and HOW (the topic approach), not just in timing; one must be the simplest one that could work. The schedule rules above are applied on top of whichever is chosen. Recommend the one that best fits THIS person's time, effort and bottleneck.
Return only JSON: {"options":[{"name":"2-4 word name","icon":"from: spark, leaf, steps, cal, clock, sun, moon, coffee, people, user, book, target, bolt, heart, shield, map, pencil, check, wave, run, money, home, chat, brain","one_line":"what it is, one line","how":["3 short bullets: how a normal week looks"],"curve":[6 numbers 1-5: how demanding each sixth of the plan is],"good":"short","hard":"short","fits_because":"tie to their time, effort, days and bottleneck","backers":["member names"],"dissent":"who disagrees and why, or empty","vetted":${decisionShape}}],"recommended":0,"why_recommended":"one or two warm plain sentences","decisions":[${decisionShape}]}`, 'complex');
    L?.stop(); S.positions = pos; S.critic = critic; S.options = r; save(); render();
  } catch (e) { L?.stop(); fail(e, options); }
}
function curve(c, rec) {
  const v = (c && c.length ? c : [2, 2, 3, 3, 4, 4]).map(x => Math.max(1, Math.min(5, +x || 3)));
  const w = 260, ht = 70, pts = v.map((y, i) => [12 + i * (w - 24) / (v.length - 1), ht - 20 - (y - 1) / 4 * (ht - 30)]);
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  return `<svg viewBox="0 0 ${w} ${ht}" width="100%" height="${ht}" role="img" aria-label="How demanding it gets over time"><path d="${d} L ${w - 12} ${ht} L 12 ${ht} Z" fill="${rec ? 'var(--tint)' : 'var(--glass2)'}"/><path d="${d}" fill="none" stroke="${rec ? 'var(--accent)' : 'var(--soft)'}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${rec ? 'var(--accent)' : 'var(--soft)'}"/>`).join('')}<text x="12" y="${ht - 1}" class="jl">start</text><text x="${w - 12}" y="${ht - 1}" text-anchor="end" class="jl">goal</text></svg>`;
}
R.options = () => {
  if (!S.options) return options();
  const o = S.options;
  V.innerHTML = `<div class="screen"><div class="convo"><div class="turn g">${guide('is-happy')}<div class="bub">${h(o.why_recommended)}</div></div></div>
  <h2>Three ways to get there</h2><p class="soft small">The line shows how demanding each way gets, from today to your goal.</p>
  <div class="car">${o.options.map((x, i) => { const rec = i === o.recommended; return `<div class="card optc ${rec ? 'rec' : ''}"><div class="row between"><span class="ic" style="width:44px;height:44px;border-radius:15px;display:grid;place-items:center;background:var(--tint);color:var(--accent)">${icon(x.icon)}</span>${rec ? '<span class="tag hot">Our pick for you</span>' : ''}</div>
    <h3 style="margin-top:10px">${h(x.name)}</h3><p class="small">${h(x.one_line)}</p>${curve(x.curve, rec)}
    <ul>${(x.how || []).map(b => `<li>${h(b)}</li>`).join('')}</ul>
    <p class="small"><b>Good:</b> ${h(x.good)}<br><b>Hard:</b> ${h(x.hard)}</p><p class="small soft grow">${h(x.fits_because)}</p>
    <div class="row between"><div class="faces">${(x.backers || []).map(n => avatar(n, 'sm')).join('')}</div><span class="tag ${sure(x.vetted?.sureness)}">${h(x.vetted?.sureness || 'promising')}</span></div>
    ${x.vetted ? `<p class="fine" style="margin:8px 0 0">Vetted by ${h([...(x.vetted.members || []), ...(x.vetted.systems || [])].join(' + '))}. ${h(x.vetted.track_record || '')}</p>` : ''}
    ${x.dissent ? `<p class="fine">Not everyone agrees: ${h(x.dissent)}</p>` : ''}
    <button class="btn ${rec ? '' : 'ghost'}" data-pick="${i}" style="margin-top:12px;width:100%">Choose this</button></div>`; }).join('')}</div>
  ${ADV() ? `<div class="card flat adv"><h3>What each member said alone</h3>${(S.positions || []).map(p => `<div class="member" style="margin:12px 0">${avatar(p.name, 'sm')}<div><b>${h(p.name)}</b> <span class="soft small">· ${h(p.seat)}</span> ${meter(p.confidence)}<p class="small" style="margin:2px 0">${h(p.approach)}</p><p class="fine" style="margin:0">Watch out: ${h(p.warn)} · Would change their mind: ${h(p.change_mind)} · Based on: ${h(p.based_on)}</p></div></div>`).join('')}
    ${S.critic ? `<h3>Premortem (Gary Klein)</h3><p class="small" style="white-space:pre-wrap">${h(S.critic)}</p>` : ''}
    ${(o.decisions || []).length ? `<h3>The chair’s decisions</h3>${o.decisions.map(vetLine).join('')}` : ''}</div>` : `<details class="card flat"><summary>What each member said</summary>${(S.positions || []).map(p => `<div class="member" style="margin:10px 0">${avatar(p.name, 'sm')}<div><b>${h(p.name)}</b><p class="small" style="margin:2px 0">${h(p.approach)}</p></div></div>`).join('')}</details>`}
  <button class="link" id="back">← Back to the council</button></div>`;
  $$('[data-pick]').forEach(b => b.onclick = () => { S.chosen = +b.dataset.pick; delete S.plan; makePlan(); });
  $('#back').onclick = () => go('council');
};

/* ================= plan ================= */
const planShape = `{"title":"short plan name","end_goal":"where this ends, their words","stages":[{"name":"plain name","days":14,"aim":"what changes in this stage","check":"one observable thing they can do to pass this stage (set in advance)","per_week":3,"per_day":1,"weekly":["one short target per week of this stage, max 5 words, showing the step up, e.g. 'Run 1 min × 6'"],"normal":{"minutes":15,"steps":["2-4 steps of one normal session"]},"minimum":{"minutes":5,"step":"the 5-minute version for bad days"},"actions":["one entry per session, in order: the exact action, first physical step written out"]}],"spare_days":1,"after_miss":"one warm sentence: what to do after a miss (no catch-up)","weekly_question":"one short weekly check question","resources":[{"title":"","type":"course | book | tool | community | practice","why":"one line","by":"member name"}],"review_trigger":"when we stop and rethink, e.g. 'two weeks in a row below the minimum'","assumptions":["what the plan assumes"],"unknowns":["what we'll learn as we go"],"decisions":[${decisionShape}]}`;
const timeRules = () => { const d = horizonDays(), sc = scale(), n = Av('days') === 'varies' ? 7 : (Av('days') || []).length || 7; return `Total length: ${d} days (stages' "days" add up to ${d}). ${sc === 'day' ? 'Hours scale: use per_day for blocks each day, per_week = 7, and "weekly" holds one target per day.' : 'Use per_week; at most ' + Math.max(1, n - (n >= 3 ? 1 : 0)) + ' (they have ' + n + ' days and one stays spare). "weekly" has one entry per week of the stage.'} Minutes per session at most ${minutesCap()}, and about a fifth less in the first stage. 2-5 stages. Fill "actions" for the FIRST stage with one action per session; later stages get 3 example actions (broken down when reached). Structure dial: ${A('structure') || 'weekly menu'}.${d > 120 ? ' Long plan: 12-week cycles with a lighter review week.' : ''}`; };
async function makePlan() {
  S.step = 'plan'; topbar();
  const opt = S.options.options[S.chosen];
  const L = loading(['Turning your choice into a real plan…', 'Breaking it down, week by week.', 'Sizing every week for your real days, not your best ones.', 'Adding a 5-minute version for bad days.', 'Checking every decision has evidence behind it.'], members().map(m => m.name));
  L.feed('Planning council: weeks sized from your normal days (Flyvbjerg), ending with checks (McTighe).');
  try {
    const p = await ask('plan', `You are the council's planner. Expand the chosen option into a realistic plan that climbs step by step to the goal. ${VOICE}
${KIT}
${EF}
${VET}
${timeRules()}
Person: ${profile()}
Chosen option: ${JSON.stringify(opt)}
Member positions: ${JSON.stringify(S.positions || [])}
${JOB_RULE}
Job map: ${JSON.stringify(jobMap())}
Each part of the plan comes only from the owner of its job. Every decision gives its job id; its members are that job's owner only.
${A('safety') && A('safety') !== 'None of these' ? 'SAFETY: they reported: ' + A('safety') + '. Keep everything gentle and suggest a check with a professional before anything intense.' : ''}
The content (what to learn or do each week, in which order, with which resources) comes from the topic council's positions. The Executive function and Planning rules decide when and how much, layered on top.
resources: up to 5 real, well-known courses, books, tools or communities the topic members would point to. Name one only if you are confident it exists; otherwise describe the kind of resource instead of inventing a title.
Each week repeats a small set of sessions that step up a little from the week before, so progress is visible. Every action can be started without deciding anything. Tie sessions to their anchor (${A('anchor')}). Move up only by passing each stage's check. decisions: 4-6. Topic decisions (what, how, which resources, the checks) are vetted by topic members; schedule decisions (dose, timing, after-miss rule) by Executive function or Planning members.
Return only JSON: ${planShape}`, 'complex');
    ownJobs(p); L.stop(); S.plan = p; S.start = dkey(addD(today(), 1)); S.view = { next: 'day', menu: 'week', detailed: 'month' }[Av('structure')] || 'journey'; save(); render();
  } catch (e) { L.stop(); fail(e, makePlan); }
}
/* weeks for the journey: one entry per week (or per day on the hours scale) */
function weeks() {
  const p = S.plan; if (!p) return []; const out = []; let d = parseD(S.start || dkey(addD(today(), 1)));
  const dayScale = scale() === 'day';
  p.stages.forEach((st, si) => {
    const n = dayScale ? Math.max(1, Math.round(st.days)) : Math.max(1, Math.ceil((st.days || 7) / 7));
    for (let w = 0; w < n; w++) out.push({ si, w, label: (dayScale ? 'Day ' : 'Week ') + (out.length + 1), target: st.weekly?.[w] || st.weekly?.[st.weekly.length - 1] || st.name, from: dkey(addD(d, w * (dayScale ? 1 : 7))), last: w === n - 1 });
    d = addD(d, Math.round(st.days || 7));
  });
  return out;
}
const STAGEC = ['#EF5530', '#C97E00', '#0E8A68', '#4366D8', '#D9457A'];
const wrap = (s, n) => { const out = []; let line = ''; for (const w of String(s || '').split(/\s+/).filter(Boolean)) { if (line && (line + ' ' + w).length > n) { out.push(line); line = w; } else line = line ? line + ' ' + w : w; } if (line) out.push(line); return out; };
const tsp = (lines, x, y, cls, lh = 16) => `<text x="${x}" y="${y}" text-anchor="middle" class="${cls}">${lines.map((l, k) => `<tspan x="${x}" dy="${k ? lh : 0}">${h(l)}</tspan>`).join('')}</text>`;
function journey() {
  const W = weeks(), sp = 150, nx = nextUp();
  const cur = nx ? W.reduce((c, x, i) => x.from <= nx.date ? i : c, 0) : W.length - 1;
  const P = W.map((x, i) => [90 + i * sp, 150 - (i / Math.max(1, W.length - 1)) * 44 + Math.sin(i * 1.1) * 10]);
  const lines = W.map(x => wrap(x.target, 18)), maxL = Math.max(1, ...lines.map(l => l.length));
  const w = P[P.length - 1][0] + 150, ht = 236 + maxL * 16;
  const seg = (a, b) => { const mx = (a[0] + b[0]) / 2; return `C${mx} ${a[1]} ${mx} ${b[1]} ${b[0]} ${b[1]}`; };
  const road = `M${P[0][0] - 70} ${P[0][1]} L${P[0][0]} ${P[0][1]} ` + P.slice(1).map((p, i) => seg(P[i], p)).join(' ') + ` L${P[P.length - 1][0] + 80} ${P[P.length - 1][1]}`;
  let done = ''; for (let i = 1; i <= cur && i < P.length; i++) done += `<path d="M${P[i - 1][0]} ${P[i - 1][1]} ${seg(P[i - 1], P[i])}" style="stroke:${STAGEC[W[i].si % 5]}" stroke-width="10" fill="none" stroke-linecap="round" opacity=".85"/>`;
  const stages = []; W.forEach((x, i) => { if (!i || W[i - 1].si !== x.si) stages.push([x.si, i, W.filter(y => y.si === x.si).length]); });
  const stageLbl = stages.map(([si, i, n]) => { const x0 = P[i][0] - 30, l = wrap('Stage ' + (si + 1) + ' · ' + S.plan.stages[si].name, Math.max(16, Math.floor(n * sp / 8))); return `<text x="${x0}" y="22" class="jt" style="fill:${STAGEC[si % 5]}">${l.map((s, k) => `<tspan x="${x0}" dy="${k ? 16 : 0}">${h(s)}</tspan>`).join('')}</text>`; }).join('');
  const nodes = W.map((x, i) => { const [cx, cy] = P[i], c = STAGEC[x.si % 5], d = parseD(x.from); return `<g><circle cx="${cx}" cy="${cy}" r="${i === cur ? 12 : 8}" fill="${i < cur ? c : 'var(--bg)'}" stroke="${c}" stroke-width="3.5"/>
    ${i === cur ? `<circle cx="${cx}" cy="${cy}" r="16" fill="none" stroke="${c}" stroke-width="2" opacity=".45"><animate attributeName="r" values="13;24;13" dur="2.4s" repeatCount="indefinite"/></circle><g transform="translate(${cx} ${cy - 30})"><rect x="-46" y="-14" width="92" height="22" rx="11" fill="var(--ink)"/><text y="1" text-anchor="middle" style="fill:var(--bg);font:800 11.5px 'Plus Jakarta Sans',sans-serif">You are here</text></g>` : ''}
    ${x.last ? `<g transform="translate(${cx + 6} ${cy - 50})"><path d="M0 0v34" stroke="var(--ink)" stroke-width="2"/><path d="M0 0h20l-5 7 5 7H0z" fill="${S.passed[x.si] ? 'var(--mint)' : c}"/></g>` : ''}
    <text x="${cx}" y="206" text-anchor="middle" class="jt">${h(x.label)}</text><text x="${cx}" y="222" text-anchor="middle" class="jl">${d.getDate()} ${MON[d.getMonth()]}</text>${tsp(lines[i], cx, 242, 'jl jw')}</g>`; }).join('');
  const g = P[P.length - 1];
  return `<div class="journey" id="jny"><svg width="${w}" height="${ht}" viewBox="0 0 ${w} ${ht}" role="img" aria-label="Your road: ${W.length} steps to the goal">${stageLbl}
  <path d="${road}" style="stroke:var(--road)" stroke-width="34" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${done}
  <path d="${road}" stroke="#fff" stroke-opacity=".75" stroke-width="2.5" stroke-dasharray="10 12" fill="none"/>${nodes}
  <g transform="translate(${g[0] + 92} ${g[1]})"><circle r="20" style="fill:var(--goldT)"/><text y="6" text-anchor="middle" style="font-size:18px">★</text><text y="40" text-anchor="middle" class="jt">Goal</text></g></svg></div>
  <p class="fine" style="margin:4px 2px 0">Scroll along the road. Flags are checks you pass to move on.</p>`;
}
function rhythm(limit) {
  const W = weeks(), sch = schedule(), t = dkey(today()), nx = nextUp(), dayScale = scale() === 'day';
  const rows = W.slice(0, limit || W.length).map((x, i) => {
    const end = W[i + 1]?.from || '9999';
    const items = sch.filter(s => s.date >= x.from && s.date < end);
    const cur = nx && nx.date >= x.from && nx.date < end;
    return `<div class="rw ${cur ? 'cur' : ''}"><div class="wk">${x.label}<small>${h(x.target)}</small></div><div class="cells">${items.map(s => { if (s.kind === 'spare') return `<span class="cell">${DOW[parseD(s.date).getDay()]} · spare</span>`; const v = S.log[s.key]; return `<span class="cell ${v === 'done' ? 'ok' : v === 'min' ? 'min' : nx && s.key === nx.key ? 'now' : ''}" title="${h(actionOf(s))}">${dayScale ? 'Block ' + (s.block + 1) : DOW[parseD(s.date).getDay()]}${v === 'done' ? ' ✓' : v === 'min' ? ' ½' : ''}</span>`; }).join('')}</div></div>`;
  }).join('');
  return `<div class="rhythm">${rows}</div>${limit && W.length > limit ? `<button class="link" id="allw">Show all ${W.length} ${dayScale ? 'days' : 'weeks'}</button>` : ''}`;
}
R.plan = () => {
  if (!S.plan) return makePlan();
  const p = S.plan;
  V.innerHTML = `<div class="screen"><div class="convo"><div class="turn g">${guide('is-happy')}<div class="bub">Here’s your road${S.name ? ', ' + h(S.name) : ''}. Each week steps up a little from the last. Want anything changed? Just say it below.</div></div></div>
  <div class="eyebrow">${h(S.options.options[S.chosen]?.name || '')}</div><h1 style="font-size:clamp(28px,5vw,40px)">${h(p.title)}</h1><p class="soft">${h(p.end_goal)}</p>
  ${journey()}
  <div class="card"><h3>Your weekly rhythm</h3><p class="fine">The same few sessions each week, a small step up each time.</p>${rhythm(8)}</div>
  ${p.stages.map((s, i) => `<details class="card" ${i === 0 ? 'open' : ''}><summary style="color:var(--ink)"><span class="tag" style="background:${STAGEC[i % 5]};color:#fff">Stage ${i + 1}</span> ${h(s.name)} <span class="fine">· ${s.days >= 14 ? Math.round(s.days / 7) + ' weeks' : s.days + ' days'} · ${scale() === 'day' ? (s.per_day || 1) + ' blocks a day' : s.per_week + '× a week'}</span></summary>
    <p class="small">${h(s.aim)}</p>
    <div class="grid2"><div class="card flat" style="margin:0;padding:12px"><b>Normal · ${h(s.normal?.minutes)} min</b><ul class="small">${(s.normal?.steps || []).map(x => `<li>${h(x)}</li>`).join('')}</ul></div><div class="card flat" style="margin:0;padding:12px;background:var(--goldT)"><b>Bad day · ${h(s.minimum?.minutes || 5)} min</b><p class="small">${h(s.minimum?.step)}</p></div></div>
    <p class="small" style="margin-top:10px"><b>You move on when:</b> ${h(s.check)}</p>
    <p class="fine">${i === 0 ? 'Every session, step by step:' : 'Example sessions (broken down when you get here):'}</p><ol class="small">${(s.actions || []).map(x => `<li>${h(x)}</li>`).join('')}</ol></details>`).join('')}
  ${(p.resources || []).length ? `<div class="card"><h3>What to use</h3>${p.resources.map(r => `<div class="member" style="margin:10px 0">${r.by ? avatar(r.by, 'sm') : ''}<div><b>${h(r.title)}</b> <span class="tag">${h(r.type)}</span><p class="small" style="margin:2px 0">${h(r.why)}</p>${r.by ? `<span class="fine">Picked by ${h(r.by)}</span>` : ''}</div></div>`).join('')}<p class="fine">Check details and prices yourself before you sign up for anything.</p></div>` : ''}
  <div class="card"><h3>After a missed day</h3><p>${h(p.after_miss)}</p><p class="small soft">No catch-up, ever.${p.spare_days ? ` ${p.spare_days} spare day${p.spare_days > 1 ? 's' : ''} a week built in.` : ''}</p></div>
  <div class="card"><h3>Who vetted this</h3><p class="fine">Every decision rests on a council member, an established method, or both.</p>${(p.decisions || []).map(vetLine).join('')}</div>
  ${ADV() ? `<div class="card flat adv"><div class="grid2"><div><b>Assumptions</b><ul class="small">${(p.assumptions || []).map(x => `<li>${h(x)}</li>`).join('')}</ul></div><div><b>Unknowns</b><ul class="small">${(p.unknowns || []).map(x => `<li>${h(x)}</li>`).join('')}</ul></div></div><p class="small"><b>We rethink if:</b> ${h(p.review_trigger)}</p><p class="small"><b>Weekly check question:</b> ${h(p.weekly_question)}</p></div>` : ''}
  <div class="card"><label for="tw"><h3>Change something?</h3></label><div class="own" style="margin:0"><input id="tw" placeholder="e.g. Fewer days, no weekends, an easier start…"><button class="send" id="tweak" aria-label="Change it">${icon('send')}</button></div></div>
  <div class="row between"><button class="link" id="back">← Other options</button><button class="btn" id="cal">Put it in my calendar</button></div></div>`;
  if ($('#allw')) $('#allw').onclick = e => { e.target.closest('.card').innerHTML = `<h3>Your weekly rhythm</h3>${rhythm()}`; };
  $('#tweak').onclick = tweak; $('#tw').onkeydown = e => { if (e.key === 'Enter') tweak(); };
  $('#back').onclick = () => go('options');
  $('#cal').onclick = () => go('sched');
};
/* code-side check of the job rule: a decision tied to a job is vetted by that job's owner only */
function ownJobs(p) {
  const byJob = Object.fromEntries((S.council?.jobs || []).map(j => [j.id, j]));
  (p?.decisions || []).forEach(d => { const j = byJob[d.job]; if (!j) return; const o = ownerOf(j); if (o && !BGJOB[j.owner]) d.members = [o]; else if (!o) { d.members = []; d.sureness = 'experiment'; } });
  return p;
}
/* a change request goes only to the owner of the job it touches; if nobody owns it, find the right person first */
async function routeChange(t, L) {
  if (!S.council?.jobs) return [];
  const r = await ask('route', `${JOB_RULE}\nJob map: ${JSON.stringify(jobMap())}\nThe person asks: """${t}"""\nWhich jobs does this request touch? Use existing job ids when the request is clearly inside them. If it needs a job that is not on the map, describe it as a new job.\nReturn only JSON: {"jobs":["job ids"],"new_jobs":["plain words, max 10 words"]}`, 'default');
  const ids = (r?.jobs || []).filter(id => S.council.jobs.some(j => j.id === id));
  const fresh = (r?.new_jobs || []).slice(0, 2).map((job, i) => ({ id: 'j' + (S.council.jobs.length + i), job, owner: null, why: 'added for a change you asked for' }));
  if (fresh.length) { S.council.jobs.push(...fresh); await staff(S.council, fresh, L); save(); }
  return [...ids, ...fresh.map(j => j.id)].map(id => S.council.jobs.find(j => j.id === id)).filter(Boolean);
}
async function tweak() {
  const t = $('#tw').value.trim(); if (!t) return $('#tw').focus();
  const L = loading(['Finding whose job this is…', 'Only that expert changes it.', 'Keeping it realistic.']);
  try {
    const hit = await routeChange(t, L);
    const who = hit.map(j => `${j.id} "${j.job}": ${ownerOf(j) || 'open, no one fits: use the simplest well-tested default and mark it experiment'}`).join('\n');
    const p = await ask('plan', `Revise this plan as the person asks, keeping all the rules. ${VOICE}\n${KIT}\n${EF}\n${VET}\n${timeRules()}\n${JOB_RULE}\nJob map: ${JSON.stringify(jobMap())}\nJobs this request touches, and the only people who may change them:\n${who || 'none matched: change only what they asked, nothing else'}\nApply only each owner's published work to their job. Leave every other part of the plan exactly as it is.\nPerson: ${profile()}\nTheir request: """${t}"""\nCurrent plan: ${JSON.stringify(S.plan)}\nReturn only the full revised plan as JSON in the same shape: ${planShape}`, 'complex');
    ownJobs(p); L.stop(); S.plan = p; save(); render(); toast(hit.length ? 'Done. Changed by ' + [...new Set(hit.map(ownerOf).filter(Boolean))].join(', ') + '.' : 'Done. Here’s the new version.');
  }
  catch (e) { L.stop(); fail(e, () => render()); }
}

/* ================= schedule, points ================= */
function schedule() {
  const p = S.plan; if (!p) return [];
  const out = []; let d = parseD(S.start || dkey(addD(today(), 1))); const mode = S.sched?.mode || 'early';
  const dv = Av('days'), allowed = dv === 'varies' || !dv?.length ? [0, 1, 2, 3, 4, 5, 6] : dv;
  p.stages.forEach((st, si) => {
    const end = addD(d, Math.max(1, Math.round(st.days || 7))); let n = 0;
    if (scale() === 'day') { for (let x = new Date(d); x < end; x = addD(x, 1)) for (let b = 0; b < Math.max(1, st.per_day || 1); b++) out.push({ key: dkey(x) + '#' + b, date: dkey(x), si, n: n++, kind: 's', block: b }); }
    else { let wi = 0; for (let w = new Date(d); w < end; w = addD(w, 7), wi++) {
      const days = []; for (let x = new Date(w); x < end && x < addD(w, 7); x = addD(x, 1)) if (allowed.includes(x.getDay())) days.push(new Date(x));
      const per = Math.max(1, Math.min(st.per_week || 3, days.length));
      const pick = mode === 'early' ? days.map((_, k) => k).slice(0, per) : spreadIdx(days.length, per);
      const spareK = p.spare_days ? (mode === 'early' ? (days.length > per ? per : -1) : days.findIndex((_, k) => !pick.includes(k) && k > pick[0])) : -1;
      const wk = days.map(dkey);
      days.forEach((x, k) => { const key = dkey(x); if (pick.includes(k)) out.push({ key, date: S.moves?.[key] || key, si, n: n++, wi, kind: 's', flex: mode === 'flex', wk }); else if (k === spareK) out.push({ key: key + '#spare', date: key, si, wi, kind: 'spare' }); });
    } }
    d = end;
  });
  return out.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0);
}
const actionOf = s => { const st = S.plan.stages[s.si]; return st.actions?.[s.n] || (st.normal?.steps || []).join(' → ') || st.aim; };
function points() {
  let p = S.log.starter ? 5 : 0, missed = false; const t = dkey(today());
  for (const s of schedule()) { if (s.kind !== 's') continue; const v = S.log[s.key]; if (v) { p += v === 'done' ? 10 : 6; if (missed) p += 5; missed = false; } else if (s.date < t) missed = true; }
  return p;
}
function nextUp() { const t = dkey(today()); return schedule().find(s => s.kind === 's' && !S.log[s.key] && s.date >= t); }

/* ================= schedule: how the plan sits in their week (Planning + Executive function councils) ================= */
const SCHED = {
  steady: { name: 'Same days, same time', icon: 'clock', line: 'Your sessions spread evenly over your days, always at the same moment.', why: 'The same time and place, again and again, is how a habit starts by itself.', by: ['wood', 'gollwitzer'], sys: 'Stable cues + if-then plans' },
  early: { name: 'Early in the week', icon: 'bolt', line: 'Sessions first, the spare day at the end of the week.', why: 'If a day goes wrong, the week still has room. No catch-up pile.', by: ['flyvbjerg', 'michie'], sys: 'A buffer against plans that are too full' },
  flex: { name: 'Weekly menu', icon: 'cal', line: 'Your sessions for the week, and you choose the day. Move any one with a tap.', why: 'Plan the week first, then the day. Good when your weeks change a lot.', by: ['newport'], sys: 'Planning at several time scales' }
};
const ANCHOR_T = { morning: '07:30', between: '12:30', evening: '19:00' };
function schedPick() {
  const st = Av('structure'), blk = S.a.block2?.v;
  if (Av('days') === 'varies' || st === 'menu') return 'flex';
  if (blk === 'time' || S.a.block?.com === 'opportunity') return 'early';
  return 'steady';
}
function weekPreview(mode) {
  const dv = Av('days'), allowed = dv === 'varies' || !dv?.length ? [1, 2, 3, 4, 5, 6, 0] : dv, per = Math.max(1, Math.min(S.plan?.stages?.[0]?.per_week || 3, allowed.length));
  const order = [1, 2, 3, 4, 5, 6, 0], days = order.filter(d => allowed.includes(d));
  const idx = mode === 'early' ? days.slice(0, per) : spreadIdx(days.length, per).map(i => days[i]);
  const spare = S.plan?.spare_days ? days.find(d => !idx.includes(d) && (mode !== 'early' || days.indexOf(d) >= per)) : null;
  return `<div class="wkp">${order.map(d => `<span class="${idx.includes(d) ? (mode === 'flex' ? 'fx' : 'on') : d === spare ? 'sp' : ''}">${DOW[d][0]}</span>`).join('')}</div>`;
}
const spreadIdx = (n, per) => Array.from({ length: per }, (_, k) => Math.floor(k * n / per));
R.sched = () => {
  if (!S.plan) return go('plan');
  const rec = schedPick(), cur = S.sched?.mode || rec, time = S.sched?.time || ANCHOR_T[Av('anchor')] || '', view = S.sched?.view || ({ next: 'board', menu: 'week', detailed: 'month' }[Av('structure')] || 'board');
  V.innerHTML = `<div class="screen"><div class="convo"><div class="turn g">${guide('is-happy')}<div class="bub">Your plan is ready${S.name ? ', ' + h(S.name) : ''}. Now let’s choose how it sits in your week. I marked the one I’d pick for you.</div></div></div>
  <h2>How should your week look?</h2>
  <div class="car">${Object.entries(SCHED).map(([k, o]) => `<button class="card optc schedc ${k === cur ? 'chosen' : ''} ${k === rec ? 'rec' : ''}" data-sm="${k}" aria-pressed="${k === cur}">
    <div class="row between"><span class="ic" style="width:44px;height:44px;border-radius:15px;display:grid;place-items:center;background:var(--tint);color:var(--accent)">${icon(o.icon)}</span>${k === rec ? '<span class="tag hot">Our pick for you</span>' : ''}</div>
    <h3 style="margin-top:10px">${h(o.name)}</h3><p class="small">${h(o.line)}</p>${weekPreview(k)}<p class="small soft">${h(o.why)}</p>
    <div class="row" style="gap:8px"><div class="faces">${o.by.map(id => avatar(byId[id]?.name || id, 'sm')).join('')}</div><span class="fine">Vetted by ${h(o.by.map(id => byId[id]?.name || id).join(' + '))} · ${h(o.sys)}</span></div></button>`).join('')}</div>
  <div class="card"><h3>Around what time?</h3><p class="small soft">Tied to your moment: ${h(A('anchor') || 'not set')}.</p>
    <div class="row"><input type="time" id="stime" class="timei" value="${h(time)}" aria-label="Start time"><button class="btn line sm" id="notime">No set time</button></div></div>
  <div class="card"><h3>How do you want to see it?</h3><div class="tabs" role="tablist">${CALV.filter(v => v[0] !== 'day' && v[0] !== 'year').map(([k, l]) => `<button class="${view === k ? 'on' : ''}" data-sv="${k}" role="tab">${l}</button>`).join('')}</div><p class="fine" style="margin-top:8px">You can switch any time.</p></div>
  <div class="row between"><button class="link" id="back">← Back to the plan</button><button class="btn" id="mk">Build my calendar</button></div></div>`;
  let mode = cur, v = view;
  $$('[data-sm]').forEach(b => b.onclick = () => { mode = b.dataset.sm; $$('[data-sm]').forEach(x => { x.classList.toggle('chosen', x === b); x.setAttribute('aria-pressed', x === b); }); });
  $$('[data-sv]').forEach(b => b.onclick = () => { v = b.dataset.sv; $$('[data-sv]').forEach(x => x.classList.toggle('on', x === b)); });
  $('#notime').onclick = () => { $('#stime').value = ''; };
  $('#back').onclick = () => go('plan');
  $('#mk').onclick = () => { const changed = S.sched?.mode && S.sched.mode !== mode; S.sched = { mode, time: $('#stime').value, view: v }; if (changed) S.moves = {}; S.view = v; go('home'); toast('Your calendar is ready'); };
};
const CALV = [['board', 'Board'], ['week', 'Week'], ['month', 'Month'], ['journey', 'Journey'], ['day', 'Day'], ['year', 'Year']];

/* ================= home ================= */
function greet() { const hr = new Date().getHours(); const n = S.name ? ', ' + S.name : ''; return (hr < 12 ? 'Morning' : hr < 18 ? 'Hi' : 'Evening') + n + '. Here’s the one thing that matters next.'; }
R.home = () => {
  if (!S.plan) return go('plan');
  const sch = schedule(), t = dkey(today()), nx = nextUp(), st = nx ? S.plan.stages[nx.si] : null;
  const missed = sch.filter(s => s.kind === 's' && !S.log[s.key] && s.date < t && s.date >= dkey(addD(today(), -3))).length;
  const doneN = sch.filter(s => s.kind === 's' && S.log[s.key]).length, totalN = sch.filter(s => s.kind === 's').length;
  const view = S.view || 'board', curStage = nx ? nx.si : S.plan.stages.length - 1;
  const needExpand = st && !(st.actions?.length > nx.n) && nx.si > 0;
  V.innerHTML = `<div class="screen"><div class="convo"><div class="turn g">${guide(missed ? '' : 'is-happy')}<div class="bub">${missed ? 'Missed a day or two? That’s okay. No catch-up. Just this next one.' : greet()}</div></div></div>
  ${!S.log.starter && S.frame ? `<div class="card" style="background:var(--mintT)"><div class="eyebrow" style="color:var(--mint)">Today’s first step</div><h3>${h(S.frame.starter.text)}</h3><button class="btn sm" id="st0">I did it</button></div>` : ''}
  ${nx ? `<div class="today"><div class="row between"><span class="eyebrow">${nx.date === t ? 'Today' : 'Next · ' + fmtDay(nx.date)} · ${scale() === 'day' ? 'Block ' + (nx.block + 1) : 'Stage ' + (nx.si + 1)}</span><span class="tag">${h(st.normal?.minutes)} min</span></div>
    <div class="big">${h(actionOf(nx))}</div><div class="ifthen">${h(S.frame?.if_then || '')}</div>
    ${needExpand ? `<button class="btn ghost sm" id="exp">Break this stage into daily steps</button>` : ''}
    <div class="row" style="margin-top:12px"><button class="btn" id="go">Start · ${h(st.normal?.minutes)} min</button><button class="btn ghost sm" id="done">Done</button><button class="btn line sm" id="min">Did the ${h(st.minimum?.minutes || 5)}-min version</button></div>
    <details><summary>Bad-day version</summary><p class="small">${h(st.minimum?.step)}</p></details><button class="link" id="why">Why this?</button></div>`
  : `<div class="today"><div class="big">You reached the end of this plan.</div><p>Did you pass the last check? If yes, it’s time for the next goal. If not, we can stretch the last stage.</p><button class="btn" id="newg">Set my next goal</button></div>`}
  ${calShell(view, sch)}
  <div class="card"><div class="row between"><h3 style="margin:0">Progress</h3><span class="soft small">${doneN} of ${totalN} sessions</span></div><div class="pbar" style="margin:10px 0"><i style="width:${totalN ? Math.round(doneN / totalN * 100) : 0}%"></i></div><p class="fine">Points reward effort and coming back after a miss. You move up a stage only by passing its check.</p>
    <div class="row">${S.plan.stages.map((s, i) => `<button class="btn ${S.passed[i] ? '' : 'line'} sm" data-pass="${i}" ${i > curStage + 1 ? 'disabled' : ''}>${S.passed[i] ? '✓ ' : ''}Stage ${i + 1} check</button>`).join('')}</div></div>
  <div class="card"><div class="row between"><h3 style="margin:0">Your council</h3><button class="link" id="lib">Expert library →</button></div><div class="row" style="margin-top:10px">${members().map((m, i) => `<button class="btn line sm" data-m="${i}" style="gap:10px;padding-left:6px">${avatar(m.name, 'sm')}${h(m.name)}</button>`).join('')}</div></div>
  <div class="row between"><button class="btn ghost" id="talk">Talk to me</button><div class="row"><button class="link" id="plan">See full plan</button><button class="link" id="new">New goal</button></div></div></div>`;
  calendar(view);
  $$('[data-view]').forEach(b => b.onclick = () => { S.view = b.dataset.view; save(); $$('[data-view]').forEach(x => x.classList.toggle('on', x === b)); calendar(S.view); });
  $('#schedSet').onclick = () => go('sched');
  const mark = (v, e) => { S.log[nx.key] = v; save(); burst(e); toast(v === 'done' ? 'Done. Nice work.' : 'The small version counts. Nice.'); setTimeout(render, 700); };
  if (nx) { $('#done').onclick = e => mark('done', e); $('#min').onclick = e => mark('min', e); $('#go').onclick = () => timer(+st.normal?.minutes || 15, actionOf(nx), () => { S.log[nx.key] = 'done'; save(); render(); }); $('#why').onclick = whyThis; if ($('#exp')) $('#exp').onclick = () => expand(nx.si); }
  else $('#newg').onclick = () => { save(); S = fresh(); go('talk'); };
  if ($('#st0')) $('#st0').onclick = e => { S.log.starter = 'done'; save(); burst(e); setTimeout(render, 600); };
  $$('[data-pass]').forEach(b => b.onclick = () => { const i = +b.dataset.pass; sheet(`<h2>Stage ${i + 1} check</h2><p>${h(S.plan.stages[i].check)}</p><p class="soft small">Only mark it if you really can. It’s for you, not for points.</p><div class="row"><button class="btn" id="yes">${S.passed[i] ? 'Undo' : 'I can do this now'}</button><button class="btn line sm" data-close>Not yet</button></div>`); $('#yes').onclick = () => { S.passed[i] = !S.passed[i]; save(); closeSheet(); render(); if (S.passed[i]) toast('Stage passed. That’s real progress.'); }; });
  $$('[data-m]').forEach(b => b.onclick = () => whyHire(members()[+b.dataset.m].s));
  $('#lib').onclick = () => go('library'); $('#talk').onclick = chat; $('#plan').onclick = () => go('plan');
  $('#new').onclick = () => { sheet(`<h2>Start a new goal?</h2><p>This plan stays saved. You can open it again from the lobby.</p><div class="row"><button class="btn" id="yes">Start a new goal</button><button class="btn line sm" data-close>Stay here</button></div>`); $('#yes').onclick = () => { closeSheet(); save(); S = fresh(); go('talk'); }; };
  if (needExpand && AI.ready() && !S.expanding) expand(nx.si, true);
};
/* calendar: warm board look (Seed's reference), three stat tiles, black pill tabs */
const monOf = d => addD(d, -((d.getDay() + 6) % 7));
/* "this week" = Monday of this week up to 7 days ahead, so it is never empty mid-week */
const winOf = () => { const a = dkey(monOf(today())), e = addD(today(), 7), b = dkey(e > addD(monOf(today()), 7) ? e : addD(monOf(today()), 7)); return [a, b, dkey(addD(parseD(b), 7))]; };
function calShell(view, sch) {
  const t = dkey(today()), [m0, m1] = winOf();
  const wk = sch.filter(s => s.kind === 's' && s.date >= m0 && s.date < m1), wkDone = wk.filter(s => S.log[s.key]).length;
  const all = sch.filter(s => s.kind === 's'), doneN = all.filter(s => S.log[s.key]).length, pct = all.length ? Math.round(doneN / all.length * 100) : 0;
  const nx = nextUp(), si = nx ? nx.si : S.plan.stages.length - 1, md = S.sched?.mode && SCHED[S.sched.mode];
  return `<section class="calx" aria-label="Your calendar">
    <div class="row between calhead"><div><div class="eyebrow">Your calendar</div><h2 style="margin:0">${h(S.plan.title || 'Your plan')}</h2></div><button class="pill" id="schedSet">${icon(md ? md.icon : 'clock')}${h(md ? md.name : 'Choose your schedule')}${S.sched?.time ? ' · ' + h(S.sched.time) : ''}</button></div>
    <div class="stats">
      <div class="stat lav"><div class="sh"><span class="si">${icon('check')}</span><span>This week</span></div><div class="sv">${wkDone}<small>/${wk.length}</small></div><div class="sl">sessions done</div></div>
      <div class="stat peach"><div class="sh"><span class="si">${icon('star')}</span><span>Points</span></div><div class="sv">${points()}</div><div class="sl">effort and comebacks</div></div>
      <div class="stat skyb"><div class="sh"><span class="si">${icon('pie')}</span><span>Plan done</span></div><div class="sv">${pct}<small>%</small></div><div class="sl">stage ${si + 1} of ${S.plan.stages.length}</div></div>
    </div>
    <div class="tabs" role="tablist" style="margin:4px 0 14px">${CALV.map(([k, l]) => `<button class="${view === k ? 'on' : ''}" data-view="${k}" role="tab">${l}</button>`).join('')}</div>
    <div id="cal"></div></section>`;
}
const targetOf = s => { const st = S.plan.stages[s.si]; return st.weekly?.[s.wi ?? 0] || st.weekly?.[st.weekly.length - 1] || st.name; };
function kcard(s, t) {
  if (s.kind === 'spare') return `<div class="kc spare"><div class="kt"><span class="tg sky">Spare day</span></div><b>Rest, or use it if you missed one</b><div class="kf"><span class="datec">${icon('cal')}${h(fmtDay(s.date))}</span></div></div>`;
  const st = S.plan.stages[s.si], v = S.log[s.key], past = s.date < t, cls = v === 'done' ? 'ok' : v === 'min' ? 'min' : past ? 'miss' : '';
  return `<div class="kc ${cls}"><div class="kt"><span class="tg lav">Stage ${s.si + 1}</span><span class="tg peach">${h(st.normal?.minutes || 15)} min</span>${s.flex ? '<span class="tg mintg">You pick the day</span>' : ''}${v === 'done' ? '<span class="tg mintg">Done</span>' : v === 'min' ? '<span class="tg goldg">Small version</span>' : ''}</div>
    <b>${h(targetOf(s))}</b><p>${h(actionOf(s))}</p>
    <div class="kf"><span class="datec ${s.date === t ? 'now' : ''}">${icon('cal')}${s.date === t ? 'Today' : h(fmtDay(s.date))}${S.sched?.time ? ' · ' + h(S.sched.time) : ''}</span><span class="row" style="gap:6px">${!v && s.flex && !past ? `<button class="kb" data-mv="${h(s.key)}" aria-label="Move to another day">${icon('move')}Move</button>` : ''}${!v && s.date <= t ? `<button class="kb dark" data-dn="${h(s.key)}">${icon('check')}Done</button>` : ''}</span></div></div>`;
}
function calWire(view) {
  $$('#cal [data-dn]').forEach(b => b.onclick = e => { S.log[b.dataset.dn] = 'done'; save(); burst(e); toast('Done. Nice work.'); setTimeout(render, 600); });
  $$('#cal [data-mv]').forEach(b => b.onclick = () => {
    const s = schedule().find(x => x.key === b.dataset.mv); if (!s) return; const t = dkey(today()), taken = new Set(schedule().filter(x => x.kind === 's' && x.key !== s.key).map(x => x.date));
    const opts = (s.wk || []).filter(k => k >= t);
    sheet(`<h2>Move this session</h2><p class="small soft">${h(targetOf(s))}. Pick another of your days this week.</p><div class="row">${opts.map(k => `<button class="btn ${k === s.date ? '' : 'line'} sm" data-to="${k}">${h(fmtDay(k))}${taken.has(k) ? ' · has one' : ''}</button>`).join('')}</div>`);
    $$('[data-to]').forEach(x => x.onclick = () => { S.moves = S.moves || {}; if (x.dataset.to === s.key) delete S.moves[s.key]; else S.moves[s.key] = x.dataset.to; save(); closeSheet(); calendar(view); toast('Moved to ' + fmtDay(x.dataset.to)); });
  });
}
function calendar(view) {
  const el = $('#cal'), sch = schedule(), t = dkey(today()), byDate = {};
  sch.forEach(s => (byDate[s.date] = byDate[s.date] || []).push(s));
  const chip = s => { if (s.kind === 'spare') return `<span class="dot sp">Spare day</span>`; const v = S.log[s.key]; const cls = v === 'done' ? 'ok' : v === 'min' ? 'min' : s.date < t ? 'miss' : 's'; return `<span class="dot ${cls}" title="${h(actionOf(s))}">${v === 'done' ? '✓ ' : v === 'min' ? '½ ' : ''}${h(targetOf(s))}</span>`; };
  if (view === 'board') {
    const [m0, m1, m2] = winOf();
    const thisW = sch.filter(s => s.date >= m0 && s.date < m1);
    const cols = [['To do this week', thisW.filter(s => s.kind === 's' && !S.log[s.key])], ['Done', thisW.filter(s => s.kind === 's' && S.log[s.key])], ['Spare days', thisW.filter(s => s.kind === 'spare')], ['After that', sch.filter(s => s.kind === 's' && s.date >= m1 && s.date < m2)]];
    el.innerHTML = `<div class="board">${cols.map(([n, xs]) => `<div class="kcol"><div class="kh">${h(n)} <span>(${xs.length})</span></div>${xs.map(s => kcard(s, t)).join('') || `<div class="kc empty">${n === 'Done' ? 'Your finished sessions land here.' : n === 'Spare days' ? 'No spare day this week.' : 'Nothing here.'}</div>`}</div>`).join('')}</div><p class="fine" style="margin-top:10px">Missed one? It just fades. No catch-up, ever. The next one is the only one that matters.</p>`;
    calWire(view);
  }
  else if (view === 'journey') { el.innerHTML = journey() + `<div class="card">${rhythm()}</div>`; const j = $('#jny'), cur = j?.querySelector('animate'); if (cur) j.scrollLeft = Math.max(0, +cur.parentNode.getAttribute('cx') - 120); }
  else if (view === 'day') {
    const d = (nextUp() || {}).date || t, items = byDate[d] || [];
    el.innerHTML = `<div class="card"><div class="eyebrow">${fmtDay(d)}</div>${items.length ? items.map(s => s.kind === 'spare' ? `<p>Spare day. Rest, or use it if you missed one.</p>` : `<div class="wki ${s.date === t ? 'is-today' : ''}" style="box-shadow:none"><div class="when">${scale() === 'day' ? 'Block ' + (s.block + 1) : h(S.plan.stages[s.si].normal?.minutes) + '′'}<small>${h(S.plan.stages[s.si].normal?.minutes)} min</small></div><div><b>${h(actionOf(s))}</b><ol class="small">${(S.plan.stages[s.si].normal?.steps || []).map(x => `<li>${h(x)}</li>`).join('')}</ol></div></div>`).join('') : '<p class="soft">Nothing planned. Enjoy it.</p>'}<p class="fine">Hang it on: ${h(A('anchor'))}</p></div>`;
  } else if (view === 'week') {
    if (S.wo == null) { const nx = nextUp(); S.wo = nx ? Math.round((monOf(parseD(nx.date)) - monOf(today())) / 6048e5) : 0; } const m = addD(monOf(today()), 7 * S.wo);
    el.innerHTML = `<div class="row between" style="margin-bottom:10px"><button class="btn line sm" id="wp" aria-label="Previous week">‹</button><b>${m.getDate()} ${MON[m.getMonth()]} → ${addD(m, 6).getDate()} ${MON[addD(m, 6).getMonth()]}</b><button class="btn line sm" id="wn" aria-label="Next week">›</button></div>
    <div class="board wk7">${Array.from({ length: 7 }, (_, i) => { const d = addD(m, i), k = dkey(d), xs = byDate[k] || []; return `<div class="kcol"><div class="kh ${k === t ? 'now' : ''}">${DOW[d.getDay()]} <span>${d.getDate()}</span></div>${xs.map(s => kcard(s, t)).join('') || '<div class="kc empty">Free</div>'}</div>`; }).join('')}</div>`;
    $('#wp').onclick = () => { S.wo--; calendar('week'); }; $('#wn').onclick = () => { S.wo++; calendar('week'); }; calWire(view);
  } else if (view === 'month') {
    S.mo = S.mo || 0; const base = new Date(today().getFullYear(), today().getMonth() + S.mo, 1), first = addD(base, -((base.getDay() + 6) % 7));
    let cells = ''; for (let i = 0; i < 42; i++) { const d = addD(first, i), k = dkey(d); cells += `<div class="day ${d.getMonth() !== base.getMonth() ? 'out' : ''} ${k === t ? 'is-today' : ''}"><div class="d">${d.getDate()}</div>${(byDate[k] || []).map(chip).join('')}</div>`; }
    el.innerHTML = `<div class="card"><div class="row between" style="margin-bottom:10px"><button class="btn line sm" id="mp" aria-label="Previous month">‹</button><h3 style="margin:0">${MON[base.getMonth()]} ${base.getFullYear()}</h3><button class="btn line sm" id="mn" aria-label="Next month">›</button></div><div class="month">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(x => `<div class="dow">${x}</div>`).join('')}${cells}</div><p class="fine" style="margin-top:10px"><span class="tag hot">planned</span> <span class="tag mint">done</span> <span class="tag gold">small version</span> <span class="tag">spare</span> Missed days just fade. No catch-up.</p></div>`;
    $('#mp').onclick = () => { S.mo--; calendar('month'); }; $('#mn').onclick = () => { S.mo++; calendar('month'); };
  } else {
    let d = parseD(S.start); const nx = nextUp();
    el.innerHTML = `<div class="card"><div class="eyebrow">Where this is going</div><h3>${h(S.plan.end_goal)}</h3><p class="small soft">${h(S.frame?.goal_sentence || '')}</p>${S.plan.stages.map((s, i) => { const a = d; d = addD(d, s.days); const now = nx && nx.si === i; return `<div class="band" style="background:${STAGEC[i % 5]};${now ? 'outline:3px solid var(--ink);outline-offset:2px' : ''}"><div class="row between"><span>${S.passed[i] ? '✓ ' : ''}Stage ${i + 1}: ${h(s.name)}</span><span class="small">${a.getDate()} ${MON[a.getMonth()]} → ${addD(d, -1).getDate()} ${MON[addD(d, -1).getMonth()]}</span></div><div class="small" style="font-weight:600;opacity:.92">Pass: ${h(s.check)}</div>${now ? '<div class="small">← you are here</div>' : ''}</div>`; }).join('')}<p class="fine" style="margin-top:10px">Big goal → this plan → stages → this week → today. Each stage ends with a check you pass, not a date.</p></div>`;
  }
}
async function expand(si, auto) {
  if (S.expanding) return; S.expanding = true;
  const st = S.plan.stages[si], count = schedule().filter(s => s.si === si && s.kind === 's').length;
  const L = auto ? null : loading(['Breaking this stage into daily steps…']);
  try {
    const r = await ask('expand', `Break this stage of a plan into one concrete action per session, in order, each a small step up from the one before. ${VOICE}\n${EF}\nPerson: ${profile()}\nWhole plan: ${JSON.stringify({ title: S.plan.title, stages: S.plan.stages.map(s => ({ name: s.name, aim: s.aim, check: s.check, weekly: s.weekly })) })}\nStage to break down: ${JSON.stringify(st)}\nSessions in this stage: ${count}. The last few sessions practise the stage check.\nReturn only JSON: {"actions":["exactly ${count} actions, each starting with the first physical step"]}`, 'default');
    L?.stop(); st.actions = r.actions; S.expanding = false; save(); render();
  } catch (e) { L?.stop(); S.expanding = false; if (!auto) fail(e, () => render()); }
}
function whyThis() {
  const p = S.plan;
  sheet(`<h2>Why this?</h2><p class="soft small">Each decision in your plan, who vetted it, and the evidence behind it.</p>${(p.decisions || []).map(vetLine).join('')}
  <h3 style="margin-top:18px">How your schedule is built</h3>${LIB.rules.map(r => `<div class="member" style="margin:10px 0"><div class="faces">${r.by.map(id => avatar(byId[id].name, 'sm')).join('')}</div><div><b>${h(r.rule)}</b><p class="small soft" style="margin:2px 0">${h(r.why)}</p><a class="fine" href="${h(r.src)}" target="_blank" rel="noopener">Source</a></div></div>`).join('')}<p class="fine">Experts are simulated from their published work and haven’t endorsed this plan.</p>`);
}

/* ================= library ================= */
R.library = async () => {
  V.innerHTML = `<div class="screen"><button class="link" id="back">← Back</button><h2>Expert library</h2><p class="soft">Who the app can call on, and the sources each one is built from. Experts picked for someone’s council who aren’t here yet wait below until their sources are checked.</p><p class="fine">${h(LIB.note)}</p>
  ${Object.entries(LIB.councils).map(([k, c]) => `<div class="card"><div class="row between"><h3 style="margin:0">${h(c.name)}</h3>${c.standing ? '<span class="tag mint">With every plan</span>' : c.advisory ? '<span class="tag">Advises</span>' : ''}</div><p class="small soft">${h(c.job)}</p>
  ${LIB.members.filter(m => m.council.includes(k)).map(m => `<details><summary style="color:var(--ink);gap:10px">${avatar(m.name, 'sm')} ${h(m.name)} <span class="soft small">· ${h(m.seat)}</span>${m.status ? ' <span class="tag gold">' + h(m.status) + '</span>' : ''}</summary>
    <p class="fine">${h(m.field)} · Systems: ${h(m.systems.join('; '))}</p><ul class="small">${m.p.map(x => `<li>${h(x[0])} <a class="fine" href="${h(m.sources[x[1]]?.u)}" target="_blank" rel="noopener">source</a></li>`).join('')}</ul>
    ${m.never?.length ? `<p class="small"><b>Warns against:</b> ${h(m.never.join(' · '))}</p>` : ''}<ul class="fine">${m.sources.map(s => `<li><a href="${h(s.u)}" target="_blank" rel="noopener">${h(s.t)}</a>${s.y ? ' (' + s.y + ')' : ''}${s.checked ? ' ✓ read' : ' · not yet opened'}</li>`).join('')}</ul></details>`).join('')}</div>`).join('')}
  <div class="card flat" id="pend"><h3>Waiting for source checks</h3><p class="soft small">${db ? 'Loading…' : 'Shown when the app runs inside Claude.'}</p></div></div>`;
  $('#back').onclick = () => go(S.plan ? 'home' : 'lobby');
  if (!db) return;
  let pend = []; try { const q = await db.collection('library-pending').limit(200).get(); pend = q.docs.map(d => d.data()); } catch (e) {}
  const el = $('#pend'); if (el) el.innerHTML = `<h3>Waiting for source checks (${pend.length})</h3>${pend.length ? pend.map(p => `<div class="member" style="margin:8px 0">${avatar(p.name, 'sm')}<div><b>${h(p.name)}</b> <span class="soft small">· ${h(p.seat)}</span><p class="fine" style="margin:0">${h(p.best_work)} · picked for “${h(p.goal)}”</p></div></div>`).join('') : '<p class="soft small">None yet.</p>'}`;
};

/* ================= guide chat ================= */
function chat() {
  const draw = () => {
    sheet(`<div class="member">${guide('is-happy')}<div><h2 style="margin:0">Talk to me</h2><p class="soft small" style="margin:0">A hard day, a question, or changing the plan.</p></div></div>
    <div id="msgs" class="convo">${(S.chat.length ? S.chat : [{ role: 'assistant', content: (S.name ? 'Hi ' + S.name + '. ' : '') + 'What’s on your mind?' }]).map(m => `<div class="turn ${m.role === 'user' ? 'me' : 'g'}"><div class="bub">${h(m.content)}</div></div>`).join('')}</div>
    <div class="own"><input id="cin" placeholder="Type here…" aria-label="Message"><button class="send" id="csend" aria-label="Send">${icon('send')}</button></div>
    <p class="fine" style="margin-top:10px">If you’re in crisis or thinking about hurting yourself, please contact local emergency services or a crisis line now (US: call or text 988; UK & Ireland: Samaritans 116 123; others at findahelpline.com).</p>`);
    const send = async () => {
      const v = $('#cin').value.trim(); if (!v) return; S.chat.push({ role: 'user', content: v }); S.chat = S.chat.slice(-20); save(); draw();
      $('#msgs').insertAdjacentHTML('beforeend', `<div class="turn g"><div class="bub" id="typing">…</div></div>`);
      try {
        const nx = nextUp();
        const sys = `You are the person's guide in a planning app: a warm, honest counselor and main adviser. ${VOICE} About 80 words.
Respond to feelings with motivational interviewing: notice the feeling, name it gently and check, make sense of it, then hand them the next move (they choose). Empower, never enable, never cold. No flattery. You're not their only support: ask about people in their life when it fits. You're not a therapist or doctor.
Missed days: no catch-up, ever; offer the smallest next step.
SAFETY: if they mention self-harm, suicide, abuse or crisis, stop all plan talk, respond with care, and urge them to contact local emergency services or a crisis line (US 988, UK/Ireland 116 123, findahelpline.com).
Their plan: ${JSON.stringify({ goal: S.frame?.goal_sentence, bottleneck: S.frame?.bottleneck?.statement, if_then: S.frame?.if_then, next_action: nx ? actionOf(nx) : null, next_date: nx?.date, stage: nx ? S.plan.stages[nx.si].name : null, minimum: nx ? S.plan.stages[nx.si].minimum : null, after_miss: S.plan?.after_miss, council: members().map(m => m.name + ' (' + m.seat + ')'), who_does_what: jobMap() })}
${JOB_RULE}
When they ask about the content of their plan, answer from the work of the one member who owns that job and name them. If no one owns it, say honestly that it needs the right expert and offer to find one through "Change something" on the plan. Never answer it from another member's field.
Reply in plain text only.`;
        const msgs = [{ role: 'user', content: sys + '\n\nThe conversation follows. Reply to the last message.' }, { role: 'assistant', content: 'Understood.' }, ...S.chat];
        let txt;
        if (DEMO) { await sleep(700); txt = 'That sounds like a tiring day. It makes sense the run felt huge. What if tomorrow is just shoes on and a 5-minute walk? You pick.'; }
        else txt = await AI.chat(msgs, ({ text }) => { const el = $('#typing'); if (el) el.textContent = text; });
        S.chat.push({ role: 'assistant', content: txt }); save(); draw();
      } catch (e) { const el = $('#typing'); if (el) el.textContent = 'I couldn’t reach the AI just now. Try again in a moment.'; }
    };
    $('#csend').onclick = send; $('#cin').onkeydown = e => { if (e.key === 'Enter') send(); }; $('#cin').focus();
    $('#msgs').lastElementChild?.scrollIntoView({ block: 'end' });
  };
  draw();
}

/* ================= sheet, timer, burst ================= */
function sheet(html) { $('#sheetBody').innerHTML = html; $('#sheet').classList.add('open'); $('#sheet').querySelectorAll('[data-close]').forEach(x => x.onclick = closeSheet); }
function closeSheet() { $('#sheet').classList.remove('open'); }
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });
$('#sheet .scrim').onclick = closeSheet;
function timer(min, what, onDone) {
  const T = $('#timer'); let left = Math.round(min * 60), total = left, run = true;
  T.innerHTML = `${guide('is-happy')}<p class="soft" style="max-width:440px;font-weight:700">${h(what)}</p><div class="ring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" stroke="var(--line)" stroke-width="7"/><circle id="arc" cx="50" cy="50" r="44" fill="none" stroke="var(--accent)" stroke-width="7" stroke-linecap="round" stroke-dasharray="276.5" stroke-dashoffset="0" style="transition:stroke-dashoffset 1s linear"/></svg><div class="t" id="tt"></div></div><div class="row" style="justify-content:center"><button class="btn" id="tdone">I’m done</button><button class="btn ghost sm" id="tp">Pause</button><button class="link" id="tx">Close</button></div>`;
  T.classList.add('open');
  const tick = () => { $('#tt').textContent = Math.floor(left / 60) + ':' + pad(left % 60); $('#arc').style.strokeDashoffset = 276.5 * (1 - left / total); };
  tick(); const iv = setInterval(() => { if (!run) return; left = Math.max(0, left - 1); tick(); if (!left) { clearInterval(iv); $('#tt').textContent = 'Done'; } }, 1000);
  const close = () => { clearInterval(iv); T.classList.remove('open'); };
  $('#tp').onclick = () => { run = !run; $('#tp').textContent = run ? 'Pause' : 'Resume'; };
  $('#tx').onclick = close; $('#tdone').onclick = e => { burst(e); close(); onDone && onDone(); toast('Done. That counts.'); };
}
function burst(e) {
  const x = e?.clientX || innerWidth / 2, y = e?.clientY || innerHeight / 2, cols = ['#EF5530', '#FFC85A', '#58DDB5', '#9DB2FF', '#FF83AE'];
  for (let i = 0; i < 18; i++) { const b = document.createElement('i'); b.className = 'burst'; const a = Math.random() * Math.PI * 2, r = 50 + Math.random() * 80; b.style.cssText = `left:${x}px;top:${y}px;background:${cols[i % 5]};--x:${Math.cos(a) * r}px;--y:${Math.sin(a) * r}px`; document.body.appendChild(b); setTimeout(() => b.remove(), 950); }
}

/* ================= demo data (only with #demo) ================= */
const o3 = (a, b, c) => [a, b, c].map(x => ({ t: x[0], s: x[1], icon: x[2] }));
const DEMO_DATA = {
  intake: { language: 'en', short_goal: 'Run my first 10K', playback: 'So you want to run a whole 10K, and have it feel good instead of like a fight.',
    why_q: { q: 'What makes this matter to you right now?', opts: o3(['Feel fit again', 'more energy day to day', 'heart'], ['Prove I can finish', 'a goal I set myself', 'target'], ['A race with friends', 'there’s a date and people', 'people']) },
    now_q: { q: 'When was the last time you went for a run, and how did it go?', opts: o3(['A few weeks ago', 'it felt really hard', 'run'], ['Months ago', 'I can’t remember well', 'cal'], ['This week', 'short and slow', 'steps']) },
    stopped_q: { q: 'When you tried before, what made it stop?', opts: o3(['I got sick or busy', 'then never restarted', 'wave'], ['It hurt too much', 'legs or breath', 'shield'], ['I got bored', 'same loop every time', 'question']) },
    domain_qs: [{ q: 'What’s the longest you’ve run without stopping lately?', why: 'Sets your starting point', opts: o3(['Under 5 minutes', 'walking mostly', 'steps'], ['About 10 minutes', 'then I need a break', 'clock'], ['20 minutes or more', 'slow but steady', 'run']) },
      { q: 'Where would you run most?', why: 'Changes the kind of sessions', opts: o3(['Streets nearby', 'from my door', 'home'], ['A park or trail', 'softer ground', 'leaf'], ['Treadmill', 'indoors', 'bolt']) }],
    risk: ['physical'], needs_plan: true, quick_answer: '' },
  diagnose: { reflection: 'So you start strong, push hard, and after a missed week it feels easier to stop than to restart.', blocks: [
    { t: 'I go too hard', s: 'then dread the next run', icon: 'bolt', com: 'capability' }, { t: 'Evenings get eaten', s: 'work runs late', icon: 'clock', com: 'opportunity' }, { t: 'Restarting feels heavy', s: 'after one miss', icon: 'wave', com: 'motivation' }] },
  frame: { goal_sentence: 'Run a full 10K in 12 weeks, easy enough that I want to keep going after.', bottleneck: { com: 'motivation', statement: 'Restarting after a missed week feels heavier than the run itself.', evidence: 'You named a missed week as what ended it last time, and you go hard early.', confidence: 4, wrong_if: 'you keep going after misses but runs still feel awful' },
    if_then: 'If I miss a run, then the next one is just a 10-minute walk-jog. No catching up.', baseline: 'Last ran a few weeks ago and it felt really hard (your own report).',
    starter: { text: 'Put your running shoes by the front door, then walk outside for 2 minutes.', minutes: 2, anchor: 'After work' }, horizon_days: 84, minutes: 30, rigor: 2,
    facts: ['Has 30 minutes on a normal day', '3 evenings a week', 'Stopped after a sick week before'], assumptions: ['No injury right now', 'Evenings stay mostly free'], unknowns: ['Current easy pace', 'How legs respond to 3 runs a week'],
    decisions: [{ decision: 'The main block is restarting after a miss', members: ['Susan Michie'], systems: ['COM-B'], track_record: 'Used in hundreds of behaviour-change programmes since 2011.', sureness: 'promising' }, { decision: 'Use an if-then plan for missed runs', members: ['Peter Gollwitzer'], systems: ['Implementation intentions'], track_record: 'Medium-to-large effect across 94 studies (d = .65).', sureness: 'strong evidence' }] },
  hire: { seats: [
    { key: 'coach', title: 'Running coach', decision: 'How much to run each week and how fast to grow it', why_needed: 'You burn out from too much too soon; this seat sets the dose.', system: 'Gradual base building, mostly easy running', candidates: [{ name: 'Example Coach A', library_id: null, known_for: 'demo placeholder', best_work: 'Demo (2020)', gates: { fit: true, corpus: true, integrity: true, top: true }, scores: { track: 5, fit: 5, depth: 4 }, evidence: 'Demo only: not a real person.' },{ name: 'Example Coach B', library_id: null, known_for: 'demo placeholder', best_work: 'Demo (2020)', gates: { fit: true, corpus: true, integrity: true, top: false }, scores: { track: 4, fit: 4, depth: 3 }, evidence: 'Demo only: not a real person.' },{ name: 'Example Coach C', library_id: null, known_for: 'demo placeholder', best_work: 'Demo (2020)', gates: { fit: true, corpus: true, integrity: true, top: false }, scores: { track: 3, fit: 3, depth: 2 }, evidence: 'Demo only: not a real person.' }], hired: 0, reason: 'Demo placeholder: a real run names the world’s best coach for beginner distance running.', runner_up_note: 'Demo.' },
    { key: 'path', title: 'The road from couch to 10K', decision: 'The order of steps from walking to 10K', why_needed: 'Small repeatable steps beat big jumps.', system: 'Walk-run progression', candidates: [{ name: 'Example Coach D', library_id: null, known_for: 'demo placeholder', best_work: 'Demo (2020)', gates: { fit: true, corpus: true, integrity: true, top: true }, scores: { track: 5, fit: 5, depth: 4 }, evidence: 'Demo only: not a real person.' },{ name: 'Example Coach E', library_id: null, known_for: 'demo placeholder', best_work: 'Demo (2020)', gates: { fit: true, corpus: true, integrity: true, top: false }, scores: { track: 4, fit: 4, depth: 3 }, evidence: 'Demo only: not a real person.' },{ name: 'Example Coach F', library_id: null, known_for: 'demo placeholder', best_work: 'Demo (2020)', gates: { fit: true, corpus: true, integrity: true, top: false }, scores: { track: 3, fit: 3, depth: 2 }, evidence: 'Demo only: not a real person.' }], hired: 0, reason: 'Demo placeholder for the best beginner-programme designer.', runner_up_note: 'Demo.' },
    { key: 'injury', title: 'Keeping runs from hurting', decision: 'When to back off and how to avoid injury', why_needed: 'Sore legs end beginner plans.', system: 'Load management', candidates: [{ name: 'Example Physio G', library_id: null, known_for: 'demo placeholder', best_work: 'Demo (2020)', gates: { fit: true, corpus: true, integrity: true, top: true }, scores: { track: 5, fit: 5, depth: 4 }, evidence: 'Demo only: not a real person.' },{ name: 'Example Physio H', library_id: null, known_for: 'demo placeholder', best_work: 'Demo (2020)', gates: { fit: true, corpus: true, integrity: true, top: false }, scores: { track: 4, fit: 4, depth: 3 }, evidence: 'Demo only: not a real person.' },{ name: 'Example Physio I', library_id: null, known_for: 'demo placeholder', best_work: 'Demo (2020)', gates: { fit: true, corpus: true, integrity: true, top: false }, scores: { track: 3, fit: 3, depth: 2 }, evidence: 'Demo only: not a real person.' }], hired: 0, reason: 'Demo placeholder for the top running-injury researcher.', runner_up_note: 'Demo.' },
    { key: 'pace', title: 'Easy pace', decision: 'How easy is easy enough', why_needed: 'You go too hard early.', system: 'Talk test and heart-rate zones', candidates: [{ name: 'Example Scientist J', library_id: null, known_for: 'demo placeholder', best_work: 'Demo (2020)', gates: { fit: true, corpus: true, integrity: true, top: true }, scores: { track: 5, fit: 5, depth: 4 }, evidence: 'Demo only: not a real person.' },{ name: 'Example Scientist K', library_id: null, known_for: 'demo placeholder', best_work: 'Demo (2020)', gates: { fit: true, corpus: true, integrity: true, top: false }, scores: { track: 4, fit: 4, depth: 3 }, evidence: 'Demo only: not a real person.' },{ name: 'Example Scientist L', library_id: null, known_for: 'demo placeholder', best_work: 'Demo (2020)', gates: { fit: true, corpus: true, integrity: true, top: false }, scores: { track: 3, fit: 3, depth: 2 }, evidence: 'Demo only: not a real person.' }], hired: 0, reason: 'Demo placeholder for the top endurance-intensity researcher.', runner_up_note: 'Demo.' },
    { key: 'check', title: 'Knowing it’s working', decision: 'What checks show real progress', why_needed: 'You need proof you’re getting fitter.', system: 'Time-trial checks', candidates: [{ name: 'Example Coach M', library_id: null, known_for: 'demo placeholder', best_work: 'Demo (2020)', gates: { fit: true, corpus: true, integrity: true, top: true }, scores: { track: 5, fit: 5, depth: 4 }, evidence: 'Demo only: not a real person.' },{ name: 'Example Coach N', library_id: null, known_for: 'demo placeholder', best_work: 'Demo (2020)', gates: { fit: true, corpus: true, integrity: true, top: false }, scores: { track: 4, fit: 4, depth: 3 }, evidence: 'Demo only: not a real person.' },{ name: 'Example Coach O', library_id: null, known_for: 'demo placeholder', best_work: 'Demo (2020)', gates: { fit: true, corpus: true, integrity: true, top: false }, scores: { track: 3, fit: 3, depth: 2 }, evidence: 'Demo only: not a real person.' }], hired: 0, reason: 'Demo placeholder for the best person on measuring beginner progress.', runner_up_note: 'Demo.' }
  ], advisor: 'joyner', chair_note: 'The coach wants progress, the physio wants caution, and the pace expert keeps every run easy.' },
  rater: { seats: [] },
  options: { options: [
    { name: 'Walk-run ladder', icon: 'steps', one_line: 'Mix walking and running, a little more running each good week.', how: ['3 short sessions after work', 'Start: run 1 min, walk 2 min', 'Step up only after an easy week'], curve: [1, 2, 2, 3, 4, 4], good: 'Hard to burn out.', hard: 'Feels slow at first.', fits_because: '30 minutes, 3 evenings, and you tend to go too hard.', backers: ['Example Coach A', 'Example Coach D', 'Example Scientist J'], dissent: '', vetted: { decision: 'Walk-run progression', members: ['Example Coach A'], systems: ['Gradual load progression'], track_record: 'Standard beginner method in running programmes.', sureness: 'strong evidence' } },
    { name: 'Two runs and a walk', icon: 'leaf', one_line: 'Two easy runs plus one long walk each week.', how: ['2 easy runs', '1 long weekend walk', 'Runs grow by a few minutes'], curve: [1, 1, 2, 2, 3, 4], good: 'Gentle on legs.', hard: 'Fewer chances to build the habit.', fits_because: 'Fits busy weeks.', backers: ['Example Physio G'], dissent: '', vetted: { decision: 'Lower frequency', members: [], systems: ['Gradual load progression'], track_record: 'Common, less tested for habit building.', sureness: 'promising' } },
    { name: 'Run club', icon: 'people', one_line: 'A beginner group once a week, plus one run alone.', how: ['Group run on a set day', 'One solo run', 'The group keeps you coming'], curve: [2, 2, 3, 3, 4, 5], good: 'People help on hard days.', hard: 'Fixed times.', fits_because: 'Good if restarting alone is the block.', backers: ['Example Coach M'], dissent: 'Example Physio G: group pace may be too fast.', vetted: { decision: 'Social support', members: ['Susan Michie'], systems: ['Social support (BCT 3.1)'], track_record: 'A named, tested behaviour change technique.', sureness: 'promising' } }],
    recommended: 0, why_recommended: 'I’d pick the walk-run ladder. It’s built so you can’t overdo it, and it fits three evenings a week.',
    decisions: [{ decision: 'Recommend the walk-run ladder', members: ['Bent Flyvbjerg', 'Peter Gollwitzer'], systems: ['Outside view'], track_record: 'Weeks sized from real normal days.', sureness: 'strong evidence' }] },
  plan: { title: 'Walk-run to 10K', end_goal: 'Run 10K comfortably and still want to run next week.', stages: [
    { name: 'Get out the door', days: 21, aim: 'Running becomes normal, never hard.', check: 'Three sessions in one week of run 1 min / walk 1 min for 20 minutes, feeling fine the next day.', per_week: 3, weekly: ['Run 1′ walk 2′ × 6', 'Run 1′ walk 2′ × 7', 'Run 1′ walk 1′ × 10'], normal: { minutes: 25, steps: ['Shoes on, out the door', '5 min brisk walk', 'Run 1 min, walk 2 min, repeat', '3 min walk home'] }, minimum: { minutes: 5, step: 'Shoes on and a 5-minute brisk walk. That counts.' }, actions: Array.from({ length: 9 }, (_, i) => `Shoes on after work, then ${6 + i} rounds of run 1 min, walk 2 min`) },
    { name: 'Longer running bits', days: 28, aim: 'Run 5 minutes at a time.', check: 'Run 3 × 5 minutes with 1-minute walks.', per_week: 3, weekly: ['Run 3′ walk 1′ × 5', 'Run 4′ walk 1′ × 4', 'Run 5′ walk 1′ × 3', 'Run 5′ walk 1′ × 4'], normal: { minutes: 30, steps: ['Warm-up walk', 'Run 3–5 min, walk 1 min', 'Cool-down walk'] }, minimum: { minutes: 5, step: '5-minute walk-jog.' }, actions: ['Run 3 min, walk 1 min × 5', 'Run 4 min, walk 1 min × 4', 'Run 5 min, walk 1 min × 3'] },
    { name: 'Toward 10K', days: 35, aim: 'Join the bits into one run.', check: 'Run 10K at an easy pace, walking breaks allowed.', per_week: 3, weekly: ['Easy 20′ run', 'Easy 25′ run', 'Long run 45′', 'Long run 55′', '10K, easy'], normal: { minutes: 30, steps: ['Easy run', 'One longer run a week'] }, minimum: { minutes: 5, step: '5-minute easy jog.' }, actions: ['Easy 20 min run', 'Easy 25 min run', 'Long easy run 45 min'] }],
    resources: [{ title: 'A beginner run-walk programme from your local running club', type: 'community', why: 'Free, and other beginners keep you coming back', by: 'Example Coach A' }, { title: 'A simple run timer app with interval beeps', type: 'tool', why: 'So you never have to count minutes', by: 'Example Coach D' }],
    spare_days: 1, after_miss: 'Missed one? Skip it. The next run is just the next one on the list.', weekly_question: 'How did your legs feel this week?', review_trigger: 'Two weeks in a row below the minimum, or any pain that lasts.',
    assumptions: ['Evenings stay mostly free', 'No injury now'], unknowns: ['How fast your legs adapt'],
    decisions: [{ decision: 'Start with walk-run intervals', members: ['Example Coach A'], systems: ['Gradual load progression'], track_record: 'Standard beginner method.', sureness: 'strong evidence' }, { decision: 'Move up only after passing each check', members: ['Jay McTighe'], systems: ['Backward design'], track_record: 'Widely used curriculum method.', sureness: 'promising' }, { decision: 'One spare day a week, no catch-up', members: ['Susan Michie', 'Wendy Wood'], systems: [], track_record: 'Built-in skip days raised goal success in a large gym study.', sureness: 'promising' }, { decision: 'If-then restart after a miss', members: ['Peter Gollwitzer'], systems: ['Implementation intentions'], track_record: 'd = .65 across 94 studies.', sureness: 'strong evidence' }] },
  expand: { actions: Array.from({ length: 12 }, (_, i) => `Shoes on after work, run 3 min, walk 1 min × ${4 + (i % 3)}`) }
};
/* demo: every seat owns its jobs and every hire has work on the bottleneck; one job is nobody's, so a specialist is found */
[['How much to run each week', 'How fast to grow the weekly load'], ['The order of steps from walking to 10K', 'The first two weeks'], ['When to back off', 'Warm-up and sore-leg rules'], ['How easy an easy run feels'], ['The stage checks', 'Signs it’s working']].forEach((js, i) => {
  const st = DEMO_DATA.hire.seats[i]; st.jobs = js;
  st.candidates.forEach((c, k) => { c.gates.bottleneck = k === 0; c.bottleneck_work = k === 0 ? 'Demo only: written work on restarting training after a missed week.' : ''; });
});
DEMO_DATA.jobs = { jobs: [
  { job: 'How much to run each week', owner: 's0', why: 'Weekly dose is the coach’s decision' }, { job: 'The order of steps from walking to 10K', owner: 's1', why: 'The road is this seat’s decision' },
  { job: 'When to back off', owner: 's2', why: 'Injury risk' }, { job: 'How easy an easy run feels', owner: 's3', why: 'Pace' }, { job: 'The stage checks', owner: 's4', why: 'Measuring progress' },
  { job: 'Shoes and kit for a beginner', owner: null, why: 'Not clearly any seat’s decision' },
  { job: 'Restart after a missed run', owner: 'ef', why: 'Follow-through' }, { job: 'Which days and how long', owner: 'planning', why: 'When and how much' }] };
DEMO_DATA.specialist = { specialists: [{ job_id: 'j5', title: 'Beginner shoes and kit', decision: 'What to wear so the first runs don’t hurt', why_needed: 'Sore feet make restarting harder.', system: 'Comfort-first shoe choice', candidates: [
  { name: 'Example Fitter P', library_id: null, known_for: 'demo placeholder', best_work: 'Demo (2020)', bottleneck_work: 'Demo only: work on kit that keeps beginners running.', gates: { fit: true, corpus: true, integrity: true, top: true, bottleneck: true }, scores: { track: 4, fit: 5, depth: 3 }, evidence: 'Demo only: not a real person.' },
  { name: 'Example Fitter Q', library_id: null, known_for: 'demo placeholder', best_work: 'Demo (2020)', bottleneck_work: '', gates: { fit: true, corpus: true, integrity: true, top: false, bottleneck: false }, scores: { track: 3, fit: 3, depth: 2 }, evidence: 'Demo only: not a real person.' }], hired: 0, reason: 'Demo only: the one candidate with real work on keeping beginners comfortable enough to restart.', runner_up_note: 'Demo only.' }] };
DEMO_DATA.refill = { seats: [] };
DEMO_DATA.route = { jobs: ['j0'], new_jobs: [] };
DEMO_DATA.plan.decisions[0].job = 'j1'; DEMO_DATA.plan.decisions[1].job = 'j4';
const DEMO_TEXT = {
  position: 'APPROACH: Keep every run easy and short enough to repeat. Grow only after a week that felt easy, never because the calendar says so.\nWATCH OUT: Running hard because you feel good today.\nCONFIDENCE: 4\nWOULD CHANGE MY MIND: If easy runs still feel awful after three weeks.\nBASED ON: our application of their published method',
  critic: '1. A busy work month eats the evenings. Fix: a 10-minute minimum run that still counts.\n2. Legs get sore from growing too fast. Fix: repeat a week instead of moving up.\n3. Boredom by week 6. Fix: a new route each stage.'
};

/* ================= update: is there a newer TreeHouse on GitHub? =================
   Compares each app file's git blob hash with the repo's main branch (one GitHub API call), so no version
   number has to be bumped by hand. On a downloaded copy the local server swaps in the new files; on the
   website (GitHub Pages) a refresh is enough. Inside Claude the artifact is always current, so no check runs. */
const REPO = CFG.repo || 'AeonChiron/treehouse';
const UPD_FILES = ['index.html', 'app.js', 'library.js'];
const UPD = { state: 'idle', changed: [] };
async function blobSha(txt) {
  const b = new TextEncoder().encode(txt), head = new TextEncoder().encode('blob ' + b.length + '\0'), all = new Uint8Array(head.length + b.length);
  all.set(head); all.set(b, head.length);
  return [...new Uint8Array(await crypto.subtle.digest('SHA-1', all))].map(x => x.toString(16).padStart(2, '0')).join('');
}
async function checkUpdate() {
  if (DEMO || AI.inClaude() || !window.crypto?.subtle || UPD.state !== 'idle') return;
  UPD.state = 'checking';
  try {
    const r = await fetch(`https://api.github.com/repos/${REPO}/git/trees/main?recursive=1`, { cache: 'no-store' });
    if (!r.ok) throw 0;
    const tree = Object.fromEntries(((await r.json()).tree || []).map(t => [t.path, t.sha]));
    const changed = [];
    for (const f of UPD_FILES) { if (!tree[f]) continue; const t = (await (await fetch(f, { cache: 'no-store' })).text()).replace(/\r\n/g, '\n'); if (await blobSha(t) !== tree[f]) changed.push(f); }
    UPD.changed = changed; UPD.state = changed.length ? 'ready' : 'current';
  } catch (e) { UPD.state = 'off'; }
  if (UPD.state === 'ready') drawUpdate();
}
function drawUpdate() {
  if (UPD.state !== 'ready' || $('#updBar')) return;
  document.body.insertAdjacentHTML('beforeend', `<div id="updBar" class="updbar" role="status"><span>${icon('spark')}<b>A new version of TreeHouse is ready.</b></span><span class="row" style="gap:8px"><button class="btn sm" id="updGo">Update</button><button class="link" id="updNo" style="min-height:0">Later</button></span></div>`);
  $('#updNo').onclick = () => $('#updBar').remove();
  $('#updGo').onclick = runUpdate;
}
async function runUpdate() {
  const b = $('#updGo'); b.disabled = true; b.textContent = 'Updating…';
  try {
    if (AI.hosted()) {
      const r = await fetch('/api/update', { method: 'POST' }); const d = await r.json().catch(() => ({}));
      if (!r.ok) throw d.error || 'Update failed';
      if (d.restart) { $('#updBar').innerHTML = `<span>${icon('check')}<b>Updated.</b> Close the TreeHouse window (or the terminal) and start it again to finish.</span>`; return; }
    } else for (const f of UPD.changed) await fetch(f, { cache: 'reload' });
    save(); location.reload();
  } catch (e) { b.disabled = false; b.textContent = 'Try again'; toast('Couldn’t update: ' + (typeof e === 'string' ? e : 'check your connection')); }
}

/* ================= boot ================= */
loadEngine().then(() => { const e = $('#engLine'); if (e) e.innerHTML = engineLine(); });
$('#brand').innerHTML = guide() + '<span class="hide-m">TreeHouse</span>';
$('#brand').onclick = () => go('lobby');
$$('[data-mode]').forEach(b => b.onclick = () => setMode(b.dataset.mode));
if (S.step === 'talk' && !S.goal && !S.convo.length) S.step = 'talk';
render();
(async () => {
  try { sample = await claude.use('sample'); } catch (e) {}
  try { db = await claude.use('db'); const u = await claude.use('user'); uid = u ? await u.id() : null; } catch (e) {}
  if (S.step === 'lobby') listPlans();
  if (S.step === 'home') render();
  checkUpdate();
})();
}
