/* TreeHouse record: keeps the person's data as an engine-style client record (clients/<slug>/...)
   on their own device, with zip download and upload. Plain browser JS, no libraries.
   Layout and rules follow protocol-engine/_shared/memory.md and projects/engine-rebuild/shapes.md. */
(function () {
  'use strict';
  const pad = n => String(n).padStart(2, '0');
  const dk = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const day = t => dk(t ? new Date(t) : new Date());
  const one = s => String(s == null ? '' : s).replace(/<private>[\s\S]*?<\/private>/g, '[private]').replace(/\s+/g, ' ').trim();
  const TYPES = ['session', 'decision', 'setback', 'win', 'change', 'failure', 'review'];
  const diaryKey = S => 'gp.diary.' + ((S && S.id) || 'current');
  const store = () => { try { return window.localStorage; } catch (e) { return null; } };

  function slugOf(S) {
    const src = (S && (S.goal || (S.intro && S.intro.short_goal) || (S.frame && S.frame.goal_sentence))) || '';
    let s = String(src).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    if (s.length > 40) { s = s.slice(0, 40); const cut = s.lastIndexOf('-'); if (cut > 20) s = s.slice(0, cut); s = s.replace(/-+$/, ''); }
    return s || 'my-goal';
  }
  const ans = (S, id) => { const a = S.a && S.a[id]; if (!a) return ''; return one(a.t || (Array.isArray(a.v) ? a.v.join(', ') : a.v)); };

  /* question text where the app keeps it (the rest of the wording lives in app.js FLOW) */
  function qText(S, id) {
    const I = S.intro || {};
    if (id === 'goal') return 'What would you like to work on?';
    if (id === 'why') return I.why_q && I.why_q.q;
    if (/^d\d$/.test(id)) return I.domain_qs && I.domain_qs[+id[1]] && I.domain_qs[+id[1]].q;
    if (id === 'now') return I.now_q && I.now_q.q;
    if (id === 'stopped') return I.stopped_q && I.stopped_q.q;
    return { effort: 'How much of yourself do you want to give this right now?', minutes: 'On a normal day, how much time could you give it?', days: 'Which days could this live on?',
      horizon: 'By when would you like to get there?', structure: 'How much planning feels good to you?', anchor: 'When in your day could this fit?',
      support: 'How do the people around you feel about this?', safety: 'Safety check: does any of this apply to you?', block: 'When it gets hard, what gets in the way the most?',
      block2: 'What exactly is missing?', mixed: 'How mixed do you feel about doing this?', quick: 'Want a plan anyway?' }[id] || '';
  }

  /* "- [type] fact (source, as of date)": source is a schema label written lowercase */
  function profileLines(S) {
    const out = [], d1 = S.updated ? day(S.updated) : day(), d0 = S.created || d1;
    const add = (type, fact, src, d) => { fact = one(fact); if (fact) out.push(`- [${type}] ${fact} (${src}, as of ${d})`); };
    const MAP = [['goal', 'goal', 'In their words: '], ['why', 'goal', 'Why it matters: '], ['effort', 'preference', 'Effort: '], ['minutes', 'time', 'Normal day: '],
      ['days', 'time', 'Days: '], ['horizon', 'time', 'By when: '], ['structure', 'preference', 'Planning style: '], ['anchor', 'time', 'Fits next to: '],
      ['now', 'fact', 'Last time: '], ['stopped', 'fact', 'Stopped before because: '], ['support', 'fact', 'People around them: '], ['safety', 'constraint', 'Safety: '],
      ['block', 'bottleneck', 'What gets in the way: '], ['block2', 'bottleneck', 'Missing: '], ['mixed', 'fact', 'Mixed feelings: ']];
    MAP.forEach(([id, type, pre]) => { const t = ans(S, id); if (t) add(type, pre + t, 'said', d0);
      if (id === 'why') [0, 1, 2].forEach(i => { const x = ans(S, 'd' + i); if (x) add('fact', (qText(S, 'd' + i) || 'Detail') + ' ' + x, 'said', d0); }); });
    const F = S.frame;
    if (F) {
      add('goal', 'Goal sentence: ' + (F.goal_sentence || ''), 'assumed', d1);
      if (F.bottleneck) add('bottleneck', F.bottleneck.statement + (F.bottleneck.confidence ? ` (confidence ${F.bottleneck.confidence}/5)` : ''), 'assumed', d1);
      (F.assumptions || []).forEach(x => add('fact', 'Assumed: ' + x, 'assumed', d1));
    }
    const opt = S.options && S.options.options && S.chosen != null ? S.options.options[S.chosen] : null;
    if (opt) add('decision', 'Chose the option: ' + opt.name, 'observed', d1);
    if (S.plan) {
      add('decision', 'Plan: ' + (S.plan.title || '') + (S.start ? ', starting ' + S.start : ''), 'observed', d1);
      if (S.sched && S.sched.mode) add('preference', 'Calendar mode: ' + S.sched.mode + (S.sched.time ? ' at ' + S.sched.time : ''), 'observed', d1);
      const st = steps(S), done = st.filter(x => x.done).length; if (st.length) add('fact', `Progress: ${done} of ${st.length} steps done`, 'observed', d1);
    }
    return out.slice(0, 40);
  }
  function profileText(S) { return '## Profile\n' + (profileLines(S || {}).join('\n') || '- (nothing yet)') + '\n'; }

  /* calendar steps in the memory.md shape. Sessions follow the plan's stage order (per_week x weeks per stage);
     logged dates in S.log are matched to sessions in date order, since the exact dates come from app.js schedule(). */
  function steps(S) {
    const out = [], P = S.plan;
    if (S.frame && S.frame.starter) out.push({ id: 'starter', title: one(S.frame.starter.text), stage: 'First step', depends_on: [], defer_until: null, done: !!(S.log && S.log.starter), done_on: null, evidence: S.log && S.log.starter ? 'state.json#log.starter' : null });
    if (!P || !Array.isArray(P.stages)) return out;
    const logged = Object.keys(S.log || {}).filter(k => k !== 'starter' && !/#spare$/.test(k) && /^\d{4}-\d\d-\d\d/.test(k)).sort();
    let li = 0, prev = null;
    P.stages.forEach((st, si) => {
      const n = Math.max(1, (st.per_week || 3) * Math.max(1, Math.ceil((st.days || 7) / 7)));
      for (let i = 0; i < n; i++) {
        const k = logged[li], id = `s${si + 1}-${pad(i + 1)}`;
        const title = (st.actions && st.actions[i]) || (st.normal && st.normal.steps || []).join(' → ') || st.aim || st.name;
        out.push({ id, title: one(title), stage: one(st.name), depends_on: prev ? [prev] : [], defer_until: null, done: !!k, done_on: k ? k.slice(0, 10) : null,
          evidence: k ? 'state.json#log.' + k : null, how: k ? S.log[k] : undefined });
        if (k) li++; prev = id;
      }
      out.push({ id: `check-${si + 1}`, title: 'Stage check: ' + one(st.check), stage: one(st.name), depends_on: [prev], defer_until: null,
        done: !!(S.passed && S.passed[si]), done_on: null, evidence: S.passed && S.passed[si] ? 'state.json#passed.' + si : null });
      prev = `check-${si + 1}`;
    });
    return out;
  }

  const bullets = a => (a || []).map(x => '- ' + one(typeof x === 'string' ? x : x.decision || x.t || JSON.stringify(x))).join('\n');
  function files(S) {
    S = S || {}; const root = 'clients/' + slugOf(S) + '/', f = {}, today = S.updated ? day(S.updated) : day();
    const status = S.plan ? (S.sched ? 'active' : 'planned') : S.options ? 'choosing' : S.council ? 'council' : S.frame ? 'framed' : S.goal ? 'interview' : 'new';
    const desc = one((S.intro && S.intro.short_goal) || S.goal || 'A new goal').replace(/"/g, "'");
    f['CONTEXT.md'] = `---\ntype: client\nstatus: ${status}\ndescription: "${desc}"\nupdated: ${today}\n---\n# ${desc}\n\nStatus: ${status}. ` +
      (S.plan ? `Plan "${one(S.plan.title)}" ${S.sched ? 'on the calendar' : 'made, calendar not set'}.` : 'No plan yet.') +
      ' Labels: said = their words, observed = what they did in the app, assumed = the AI\'s read, not yet confirmed.\n\n' + profileText(S) + '\n## History\n';
    const ids = Object.keys(S.a || {});
    if (ids.length) f['interview/answers.md'] = '# Interview answers (said)\n\n' + ids.map(id => `## ${id}\n` + (qText(S, id) ? `Q: ${one(qText(S, id))}\n` : '') + `A: ${ans(S, id)}\n`).join('\n');
    const F = S.frame;
    if (F && F.bottleneck) f['bottleneck.md'] = `# Bottleneck (assumed)\n\n${one(F.bottleneck.statement)}\n\n- Type: ${one(F.bottleneck.com)}\n- Evidence: ${one(F.bottleneck.evidence)}\n- Confidence: ${F.bottleneck.confidence || '?'}/5\n- Wrong if: ${one(F.bottleneck.wrong_if)}\n` +
      (F.if_then ? `- If-then plan: ${one(F.if_then)}\n` : '') + (F.baseline ? `- Baseline: ${one(F.baseline)}\n` : '') +
      (S.diag && S.diag.reflection ? `\n## Reflection\n${one(S.diag.reflection)}\n` : '') + (F.facts ? `\n## Facts\n${bullets(F.facts)}\n` : '') +
      (F.assumptions ? `\n## Assumptions\n${bullets(F.assumptions)}\n` : '') + (F.unknowns ? `\n## Unknowns\n${bullets(F.unknowns)}\n` : '') + (F.decisions ? `\n## Decisions\n${bullets(F.decisions)}\n` : '');
    const C = S.council;
    if (C && (C.seats || C.specialists)) {
      const seat = s => { const m = (s.candidates || [])[s.hired >= 0 ? s.hired : 0] || {}; return `## ${one(s.title)}\n- Hired: ${one(m.name)}${m.known_for ? ' (' + one(m.known_for) + ')' : ''}\n- Decides: ${one(s.decision)}\n- Why needed: ${one(s.why_needed)}\n` + (s.reason ? `- Why them: ${one(s.reason)}\n` : '') + ((s.jobs || []).length ? `- Jobs: ${(s.jobs || []).map(j => one(j.job || j)).join('; ')}\n` : ''); };
      f['council.md'] = '# Council\n\n' + [...(C.seats || []), ...(C.specialists || [])].map(seat).join('\n') + (C.chair_note ? `\n## Chair\n${one(C.chair_note)}\n` : '') +
        (S.positions ? '\n## Positions\n' + Object.values(S.positions).map(p => `- ${one(p.name)} (${one(p.seat)}): ${one(p.approach || p.position || '')}${p.warn ? ' Watch out: ' + one(p.warn) : ''}`).join('\n') + '\n' : '');
    }
    const O = S.options;
    if (O && O.options) f['options.md'] = '# Options\n\n' + O.options.map((o, i) => `## ${i + 1}. ${one(o.name)}${i === S.chosen ? ' (chosen)' : ''}${i === O.recommended ? ' (recommended)' : ''}\n${one(o.one_line)}\n` +
      bullets(o.how) + `\n- Good: ${one(o.good)}\n- Hard: ${one(o.hard)}\n- Fits because: ${one(o.fits_because)}\n` + (o.dissent ? `- Dissent: ${one(o.dissent)}\n` : '')).join('\n') + (O.why_recommended ? `\n## Why recommended\n${one(O.why_recommended)}\n` : '');
    const P = S.plan;
    if (P && P.stages) f['plan.md'] = `# ${one(P.title)}\n\nEnd goal: ${one(P.end_goal)}\n` + (S.start ? `Starts: ${S.start}\n` : '') + '\n' + P.stages.map((st, i) => `## Stage ${i + 1}: ${one(st.name)} (${st.days || '?'} days, ${st.per_week || '?'} a week)\n` +
      `- Aim: ${one(st.aim)}\n- Check: ${one(st.check)}\n` + (st.normal ? `- Normal (${st.normal.minutes || '?'} min): ${(st.normal.steps || []).map(one).join(' → ')}\n` : '') + (st.minimum ? `- Minimum (${st.minimum.minutes || '?'} min): ${one(st.minimum.step)}\n` : '') +
      ((st.weekly || []).length ? `- Weekly: ${st.weekly.map(one).join(' | ')}\n` : '')).join('\n') +
      (P.after_miss ? `\n## After a miss\n${one(P.after_miss)}\n` : '') + (P.review_trigger ? `\n## Review when\n${one(P.review_trigger)}\n` : '') + (P.decisions ? `\n## Decisions\n${bullets(P.decisions)}\n` : '');
    const st = steps(S);
    if (st.length) f['calendar/steps.json'] = JSON.stringify({ start: S.start || null, mode: (S.sched && S.sched.mode) || null, time: (S.sched && S.sched.time) || null, steps: st }, null, 2) + '\n';
    const diary = readDiary(S);
    if (diary) f['log.md'] = '# Diary (append-only)\n\n' + diary;
    f['state.json'] = JSON.stringify(S);
    const out = {}; Object.keys(f).forEach(k => { out[root + k] = f[k]; }); return out;
  }

  /* diary: "## [YYYY-MM-DD] type | title", then at most 3 lines; only ever appended */
  function readDiary(S) { const ls = store(); try { return (ls && ls.getItem(diaryKey(S))) || ''; } catch (e) { return ''; } }
  function log(S, type, text) {
    type = TYPES.includes(type) ? type : 'session';
    const lines = String(text == null ? '' : text).replace(/<private>[\s\S]*?<\/private>/g, '[private]').split('\n').map(x => x.trim()).filter(Boolean);
    const entry = `## [${day()}] ${type} | ${one(lines[0] || type)}\n` + lines.slice(1, 4).map(l => l + '\n').join('') + '\n';
    const ls = store(); if (!ls) return entry;
    try { ls.setItem(diaryKey(S), readDiary(S) + entry); } catch (e) {}
    return entry;
  }
  function recent(S, n) {
    n = n == null ? 5 : n; const parts = readDiary(S).split(/^(?=## \[)/m).filter(x => /^## \[/.test(x));
    return n > 0 ? parts.slice(-n).join('').trim() : '';
  }

  /* ZIP, store method only */
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = b => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  function zipBytes(files) {
    const enc = new TextEncoder(), now = new Date(), parts = [], cent = [];
    const time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1), date = ((Math.max(1980, now.getFullYear()) - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
    let off = 0;
    for (const path of Object.keys(files)) {
      const name = enc.encode(path), data = enc.encode(String(files[path])), crc = crc32(data);
      const h = new DataView(new ArrayBuffer(30));
      [[0, 0x04034b50, 4], [4, 20, 2], [6, 0x0800, 2], [8, 0, 2], [10, time, 2], [12, date, 2], [14, crc, 4], [18, data.length, 4], [22, data.length, 4], [26, name.length, 2], [28, 0, 2]]
        .forEach(([o, v, s]) => s === 4 ? h.setUint32(o, v, true) : h.setUint16(o, v, true));
      const c = new DataView(new ArrayBuffer(46));
      [[0, 0x02014b50, 4], [4, 20, 2], [6, 20, 2], [8, 0x0800, 2], [10, 0, 2], [12, time, 2], [14, date, 2], [16, crc, 4], [20, data.length, 4], [24, data.length, 4], [28, name.length, 2], [30, 0, 2], [32, 0, 2], [34, 0, 2], [36, 0, 2], [38, 0, 4], [42, off, 4]]
        .forEach(([o, v, s]) => s === 4 ? c.setUint32(o, v, true) : c.setUint16(o, v, true));
      parts.push(new Uint8Array(h.buffer), name, data); cent.push(new Uint8Array(c.buffer), name);
      off += 30 + name.length + data.length;
    }
    const csize = cent.reduce((s, p) => s + p.length, 0), n = Object.keys(files).length, e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, n, true); e.setUint16(10, n, true); e.setUint32(12, csize, true); e.setUint32(16, off, true);
    const all = [...parts, ...cent, new Uint8Array(e.buffer)], out = new Uint8Array(all.reduce((s, p) => s + p.length, 0));
    let p = 0; for (const a of all) { out.set(a, p); p += a.length; }
    return out;
  }
  const zip = files => new Blob([zipBytes(files)], { type: 'application/zip' });
  function unzipSync(buf) {
    const u = new Uint8Array(buf), v = new DataView(u.buffer, u.byteOffset, u.byteLength), dec = new TextDecoder('utf-8');
    let e = -1; for (let i = u.length - 22; i >= Math.max(0, u.length - 22 - 65535); i--) if (v.getUint32(i, true) === 0x06054b50) { e = i; break; }
    if (e < 0) throw new Error('This is not a zip file (no end-of-archive record found).');
    const n = v.getUint16(e + 10, true), out = {}; let p = v.getUint32(e + 16, true);
    for (let k = 0; k < n; k++) {
      if (v.getUint32(p, true) !== 0x02014b50) throw new Error('The zip file is damaged (bad central directory).');
      const method = v.getUint16(p + 10, true), crc = v.getUint32(p + 16, true), size = v.getUint32(p + 20, true), nl = v.getUint16(p + 28, true), xl = v.getUint16(p + 30, true), cl = v.getUint16(p + 32, true), lo = v.getUint32(p + 42, true);
      const name = dec.decode(u.subarray(p + 46, p + 46 + nl)); p += 46 + nl + xl + cl;
      if (method !== 0) throw new Error(`"${name}" is compressed (method ${method}); only TreeHouse zips (stored, uncompressed) can be read. Upload the zip TreeHouse downloaded, not a re-zipped copy.`);
      if (v.getUint32(lo, true) !== 0x04034b50) throw new Error('The zip file is damaged (bad local header for "' + name + '").');
      const start = lo + 30 + v.getUint16(lo + 26, true) + v.getUint16(lo + 28, true), data = u.subarray(start, start + size);
      if (crc32(data) !== crc) throw new Error('The zip file is damaged ("' + name + '" failed its CRC check).');
      if (!name.endsWith('/')) out[name] = dec.decode(data);
    }
    return out;
  }
  const unzip = buf => new Promise((res, rej) => { try { res(unzipSync(buf)); } catch (err) { rej(err); } });

  function download(S) {
    const blob = zip(files(S)), url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = `treehouse-${slugOf(S)}-${day()}.zip`; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function upload(file) {
    const fs = await unzip(await file.arrayBuffer()), key = Object.keys(fs).find(k => /^clients\/[^/]+\/state\.json$/.test(k));
    if (!key) throw new Error('No saved plan found in this zip (missing clients/<name>/state.json).');
    let S; try { S = JSON.parse(fs[key]); } catch (e) { throw new Error('The saved plan in this zip could not be read (state.json is not valid JSON).'); }
    if (!S || typeof S !== 'object' || Array.isArray(S)) throw new Error('The saved plan in this zip is not a TreeHouse state.');
    const lg = fs[key.replace(/state\.json$/, 'log.md')], ls = store();   /* bring the diary back only if this device has none for it */
    if (lg && ls && !readDiary(S)) { const body = lg.replace(/^# Diary \(append-only\)\n\n/, ''); try { ls.setItem(diaryKey(S), body); } catch (e) {} }
    return S;
  }

  window.TH_RECORD = { files, log, recent, profileText, zip, unzip, download, upload };
})();
