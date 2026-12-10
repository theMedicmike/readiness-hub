#!/usr/bin/env node
/**
 * narrate-hub — read-aloud audio for the Readiness Hub short courses, in the book's voice.
 *
 *   node tools/narrate-hub.cjs --course=ibogaine --check   # what is missing or out of date (free, no API calls)
 *   node tools/narrate-hub.cjs --course=ibogaine           # record only what is missing or out of date
 *
 * Voice: en-US-Chirp3-HD-Iapetus, the same voice as the book (wwtov-reader/src/narrate.cjs). One voice only.
 * Key: read from wwtov-reader/.env.local (GOOGLE_TTS_API_KEY). It is never printed or written anywhere else.
 *
 * Every clip records a hash of the exact lesson content it was made from (audio/manifest.json).
 * course.html computes the same hash in the browser and shows the player ONLY when they match,
 * so a listener never hears a lesson that has since been edited.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'audio');
const MANIFEST = path.join(OUT, 'manifest.json');
const ENV = path.join(ROOT, '..', 'wwtov-reader', '.env.local');
const VOICE = 'en-US-Chirp3-HD-Iapetus';
const MAX_CHUNK = 2400;      // characters per request, as in the book script
const MAX_SENTENCE = 480;    // Google rejects single sentences much over ~600 characters

const args = process.argv.slice(2);
const opt = (k) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=')[1] : null; };
const CHECK = args.includes('--check');
const ONLY = opt('course');

// Same hash as course.html (FNV-1a over the lesson's spoken fields).
function fnv(s) { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16); }
function lessonKey(L) { return fnv(JSON.stringify([L.t, L.p, L.know, L.ask])); }

function plain(s) {
  return String(s || '')
    .replace(/\{[EPH]\}/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, 'and').replace(/&[a-z]+;/g, ' ')
    .replace(/\s+/g, ' ').trim();
}
function stop(s) { return /[.!?]["')\]]?$/.test(s) ? s : s.replace(/[,;:—-]\s*$/, '') + '.'; }

function spoken(course, L, n) {
  const parts = [`${course.name}. Lesson ${n}. ${stop(plain(L.t))}`];
  (L.p || []).forEach((x) => parts.push(stop(plain(x))));
  if ((L.know || []).length) parts.push('What to remember.', ...L.know.map((x) => stop(plain(x))));
  if ((L.ask || []).length) parts.push('Questions to ask your clinician.', ...L.ask.map((x) => stop(plain(x))));
  parts.push('This lesson is education to discuss with your clinician, not medical advice. If you are in crisis, call 988, then press 1.');
  return parts.filter(Boolean);
}

// Split any over-long sentence at a clause boundary so Google accepts it.
function shortSentences(para) {
  const sents = para.match(/[^.!?]+[.!?]+["')\]]?\s*/g) || [para];
  const out = [];
  sents.forEach((s) => {
    s = s.trim();
    while (s.length > MAX_SENTENCE) {
      const cut = Math.max(s.lastIndexOf('; ', MAX_SENTENCE), s.lastIndexOf(', ', MAX_SENTENCE), s.lastIndexOf(' — ', MAX_SENTENCE));
      const at = cut > 120 ? cut : s.lastIndexOf(' ', MAX_SENTENCE);
      out.push(s.slice(0, at).trim().replace(/[,;—]$/, '') + '.');
      s = s.slice(at + 1).trim();
    }
    if (s) out.push(s);
  });
  return out.join(' ');
}
function chunks(paras) {
  const res = []; let cur = '';
  paras.map(shortSentences).forEach((p) => {
    const cand = cur ? cur + '\n\n' + p : p;
    if (cand.length > MAX_CHUNK && cur) { res.push(cur); cur = p; } else cur = cand;
  });
  if (cur) res.push(cur);
  return res;
}

function apiKey() {
  const txt = fs.readFileSync(ENV, 'utf8');
  const m = txt.match(/^GOOGLE_TTS_API_KEY=(.+)$/m);
  if (!m) throw new Error('GOOGLE_TTS_API_KEY not found in wwtov-reader/.env.local');
  return m[1].trim().replace(/^["']|["']$/g, '');
}
async function tts(key, text, attempt = 1) {
  const res = await fetch('https://texttospeech.googleapis.com/v1/text:synthesize?key=' + key, {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ input: { text }, voice: { languageCode: 'en-US', name: VOICE }, audioConfig: { audioEncoding: 'MP3' } }),
  });
  const data = await res.json().catch(() => ({}));
  if (res.ok && data.audioContent) return Buffer.from(data.audioContent, 'base64');
  if ((res.status === 429 || res.status >= 500) && attempt < 3) { await new Promise((r) => setTimeout(r, attempt * 2000)); return tts(key, text, attempt + 1); }
  throw new Error('Google TTS ' + res.status + ': ' + JSON.stringify(data.error || data).slice(0, 240));
}

(async () => {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'courses-data.js'), 'utf8'), ctx);
  const C = ctx.window.COURSE_DATA.courses;
  const PAGES = args.includes('--pages');
  const keys = PAGES ? [] : (ONLY ? [ONLY] : Object.keys(C));
  fs.mkdirSync(OUT, { recursive: true });
  const man = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : {};
  const todo = [];
  if (PAGES) {
    // Full pages marked with <!--read:start--> ... <!--read:end-->; text comes from narrate-extract.js,
    // the same code the browser runs, so the page can tell when its audio is out of date.
    const X = require(path.join(ROOT, 'narrate-extract.js'));
    fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).forEach((f) => {
      const html = fs.readFileSync(path.join(ROOT, f), 'utf8');
      if (html.indexOf('<!--read:start-->') < 0) return;
      const paras = X.extract(html), h = X.hashOf(paras), id = 'page-' + f.replace(/\.html$/, ''), file = id + '.mp3';
      const ok = man[id] && man[id].hash === h && man[id].voice === VOICE && fs.existsSync(path.join(OUT, file));
      if (!ok) todo.push({ id, h, file, paras: paras.map(stop).concat(['This page is education to discuss with your clinician, not medical advice. If you are in crisis, call 988, then press 1.']) });
    });
  }
  keys.forEach((ck) => {
    const course = C[ck]; if (!course) throw new Error('No course ' + ck);
    course.lessons.forEach((L, i) => {
      const id = ck + '-' + (i + 1), h = lessonKey(L), file = id + '.mp3';
      const ok = man[id] && man[id].hash === h && man[id].voice === VOICE && fs.existsSync(path.join(OUT, file));
      if (!ok) todo.push({ id, h, file, paras: spoken(course, L, i + 1) });
    });
  });
  const chars = todo.reduce((a, t) => a + t.paras.join('\n\n').length, 0);
  console.log(`${todo.length} lesson(s) to record, ~${chars.toLocaleString()} characters (about $${(chars * 30 / 1e6).toFixed(2)} at $30 per million)`);
  if (CHECK || !todo.length) return;
  const key = apiKey();
  for (const t of todo) {
    const cs = chunks(t.paras), bufs = [];
    for (const c of cs) bufs.push(await tts(key, c));
    const buf = Buffer.concat(bufs);
    fs.writeFileSync(path.join(OUT, t.file), buf);
    // Re-read before writing so two runs never erase each other's entries.
    const disk = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : {};
    disk[t.id] = { hash: t.h, voice: VOICE, file: t.file, bytes: buf.length, minutes: Math.max(1, Math.round(buf.length * 8 / 32000 / 60)), recorded: new Date().toISOString().slice(0, 10) };
    fs.writeFileSync(MANIFEST, JSON.stringify(disk, null, 1));
    console.log(`  ${t.id}: ${cs.length} clip(s), ${(buf.length / 1024).toFixed(0)} KB`);
  }
  console.log('done');
})().catch((e) => { console.error(String(e.message || e).replace(/key=[^&\s]+/g, 'key=REDACTED')); process.exit(1); });
