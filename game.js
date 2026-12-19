'use strict';
/* Misnomer game engine. Plain JavaScript, no build step.
   Rendering is string templates into #app; all clicks go through one delegated handler (data-action). */

const APP_VERSION = '1.2';
const $ = s => document.querySelector(s);
const app = $('#app'), modal = $('#modal');

const CATS = [
  ['💊', 'Medication'], ['🍄', 'Fungus'], ['💪', 'Anatomy'], ['🪱', 'Parasite'], ['🧬', 'Virus'],
  ['🦠', 'Bacterium'], ['🦖', 'Dinosaur'], ['🪄', 'Harry Potter spell'], ['⚡', 'Pokémon'], ['🏛️', 'Mythology']
];
const isMedical = cat => cat < 6;
const LEVELS = {
  casual:   { label: 'Casual',   mix: [.55, .30, .12, .03], desc: 'Mostly familiar terms and foundational trivia. Great for premeds and friends.' },
  standard: { label: 'Standard', mix: [.35, .40, .18, .07], desc: 'Early medical student level: mostly familiar words, some tricky ones, the odd curveball.' },
  advanced: { label: 'Advanced', mix: [.20, .40, .25, .15], desc: 'Strong students: less familiar names and deeper bonus questions.' },
  expert:   { label: 'Expert',   mix: [.05, .20, .35, .40], desc: 'Lots of obscure names and specialist-level bonus questions.' }
};
const LEVEL_KEYS = Object.keys(LEVELS);
const MODES = { daily: 'Daily Dose', rapid: 'Rapid Fire', duel: 'Duel', team: 'Team Battle', free: 'Free Play' };

/* Seeded content contract. Changing any of these changes every Daily and Duel deck. */
const SEED = { daily: 'MIS-daily-v2:', duel: 'MIS-duel-v2:', codePrefix: 'L2' };
const DAILY_EPOCH = '2026-12-19';   // first Misnomer daily
const DAILY_NO_REPEAT_DAYS = 21;    // a word won't reappear in the Daily within this many days

/* ---------- Utilities ---------- */
const safe = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const STORE = 'misnomer-';
const read = (k, d = null) => { try { return JSON.parse(localStorage.getItem(STORE + k)) ?? d } catch { return d } };
const write = (k, d) => { try { localStorage.setItem(STORE + k, JSON.stringify(d)) } catch {} };
const today = () => new Date().toISOString().slice(0, 10);
const dateOffset = (date, days) => new Date(Date.parse(date + 'T00:00:00Z') + days * 86400000).toISOString().slice(0, 10);

function rngFor(seed) {
  let h = 2166136261;
  for (const ch of String(seed)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  let a = h >>> 0;
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
}
function shuffle(arr, rng = Math.random) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a;
}
const clockFormat = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') };
const oneDecimal = ms => (Math.max(0, ms) / 1000).toFixed(1) + 's';

/* ---------- Deck building ---------- */
// Largest-remainder allocation of n slots across the four difficulty tiers.
function countsFor(mix, n, rng) {
  const raw = mix.map(x => x * n), count = raw.map(Math.floor);
  const remain = n - count.reduce((a, b) => a + b, 0);
  const order = raw.map((x, i) => ({ i, rem: x - count[i], tie: rng() })).sort((a, b) => b.rem - a.rem || a.tie - b.tie);
  for (let i = 0; i < remain; i++) count[order[i].i]++;
  return count;
}
function slotPlan(level, n, rng) {
  const med = Math.round(n * .7);
  const tiers = () => shuffle(countsFor(LEVELS[level].mix, n, rng).flatMap((c, i) => Array(c).fill(i)), rng);
  const ds = tiers(), bs = tiers();
  const ms = shuffle([...Array(med).fill(true), ...Array(n - med).fill(false)], rng);
  return ds.map((d, i) => ({ d, b: bs[i], med: ms[i] }));
}
// Pick the bonus variant closest to the target tier (random tie break), or rotate for repeat plays.
function pickVariant(q, targetTier, rng, rotate = null) {
  if (q.bonuses.length === 1) return 0;
  if (rotate !== null) return rotate % q.bonuses.length;
  const scored = q.bonuses.map((b, i) => ({ i, s: Math.abs(b.difficulty - targetTier) + rng() * .5 }));
  scored.sort((a, b) => a.s - b.s);
  return scored[0].i;
}
// used: Set of ids to avoid (mutated). rotation: optional map id -> times seen, to cycle bonus variants.
function selectDeck(level, n, rng, used = new Set(), plan = null, rotation = null) {
  const perCategory = Array(10).fill(0);
  const result = [];
  for (const slot of plan || slotPlan(level, n, rng)) {
    let pool = BANK.filter(q => !used.has(q.id) && isMedical(q.category) === slot.med);
    if (!pool.length) pool = BANK.filter(q => !used.has(q.id));
    if (!pool.length) break;
    const scored = pool.map(q => ({
      q,
      s: Math.abs(q.difficulty - slot.d) * 5
        + Math.min(...q.bonuses.map(b => Math.abs(b.difficulty - slot.b))) * 1.2
        + perCategory[q.category] * 1.25
        + rng() * .85
    }));
    scored.sort((a, b) => a.s - b.s || a.q.id - b.q.id);
    const q = scored[0].q;
    used.add(q.id);
    perCategory[q.category]++;
    const v = pickVariant(q, slot.b, rng, rotation ? (rotation[q.id] || 0) : null);
    result.push({ id: q.id, v, opts: shuffle(q.bonuses[v].options, rng) });
  }
  return result;
}

// Daily decks form a deterministic chain from DAILY_EPOCH so recent words aren't repeated.
const dailyCache = new Map();
function rawDaily(date, avoid) { return selectDeck('standard', 10, rngFor(SEED.daily + date), new Set(avoid)) }
function makeDaily(date) {
  if (dailyCache.has(date)) return dailyCache.get(date);
  if (date < DAILY_EPOCH) return rawDaily(date, []);
  let d = DAILY_EPOCH;
  for (; d <= date; d = dateOffset(d, 1)) {
    if (dailyCache.has(d)) continue;
    const avoid = [];
    for (let k = 1; k <= DAILY_NO_REPEAT_DAYS; k++) {
      const prev = dateOffset(d, -k);
      if (prev < DAILY_EPOCH) break;
      avoid.push(...dailyCache.get(prev).map(x => x.id));
    }
    dailyCache.set(d, rawDaily(d, avoid));
  }
  return dailyCache.get(date);
}

const newSeed = () => Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, 'X');
const duelCode = (length, level, seed) => `${SEED.codePrefix}-${length}-${LEVEL_KEYS.indexOf(level)}-${seed}`;
function parseCode(code) {
  const m = String(code ?? '').trim().toUpperCase().match(/^L2-(5|8|10)-([0-3])-([A-Z0-9]{6})$/);
  return m ? { length: +m[1], level: LEVEL_KEYS[+m[2]], seed: m[3], code: m[0] } : null;
}
const makeDuel = c => selectDeck(c.level, c.length, rngFor(SEED.duel + c.code));

// Free Play and Rapid Fire remember what you've seen across sessions so words don't repeat until the pool runs dry.
function freshDeck(level, n) {
  let seen = new Set(read('seen', []));
  const left = med => BANK.filter(q => !seen.has(q.id) && isMedical(q.category) === med).length;
  const needMed = Math.round(n * .7), needNon = n - needMed;
  if (left(true) < needMed) seen = new Set([...seen].filter(id => !isMedical(BANK[id].category)));
  if (left(false) < needNon) seen = new Set([...seen].filter(id => isMedical(BANK[id].category)));
  write('seen', [...seen]);
  return selectDeck(level, n, Math.random, new Set(seen), null, read('variantCount', {}));
}
function markSeen(item) {
  const seen = new Set(read('seen', [])); seen.add(item.id); write('seen', [...seen]);
  const vc = read('variantCount', {}); vc[item.id] = (vc[item.id] || 0) + 1; write('variantCount', vc);
}

/* ---------- State ---------- */
let difficulty = read('difficulty', null) ?? (() => { try { return JSON.parse(localStorage.getItem('wtl-v1-difficulty')) } catch { return null } })() ?? 'standard';
if (!LEVELS[difficulty]) difficulty = 'standard';
let screen = 'home', setup = null, game = null, competition = null, lastResult = null, rapidTimeout = null, ticker = null, toastTimer = null;

function toast(msg) {
  document.querySelector('.toast')?.remove();
  const el = document.createElement('div'); el.className = 'toast'; el.textContent = msg; document.body.appendChild(el);
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.remove(), 2400);
}
function stopTimer() { clearInterval(ticker); clearTimeout(rapidTimeout); ticker = null; rapidTimeout = null }
const activeMs = () => game ? game.elapsed + (game.answerStart !== null ? performance.now() - game.answerStart : 0) : 0;
function stopActive() { if (game.answerStart !== null) { game.elapsed += performance.now() - game.answerStart; game.answerStart = null } }
function startActive() { game.answerStart = performance.now() }

/* ---------- Shared UI pieces ---------- */
const topline = right => `<div class="topline"><button class="back" data-action="home">‹ All modes</button>${right}</div>`;
const modeIcon = (icon, color) => `<span class="modeIcon" style="--accent:${color}">${icon}</span>`;
function diffSelector() {
  return `<div class="difficulty"><div class="flex between diff-head"><strong>Difficulty</strong><span>Daily Dose always uses Standard</span></div>
  <div class="seg">${LEVEL_KEYS.map(l => `<button data-action="difficulty" data-value="${l}" aria-pressed="${difficulty === l}" class="${difficulty === l ? 'active' : ''}">${LEVELS[l].label}</button>`).join('')}</div>
  <div class="diff-desc">${LEVELS[difficulty].desc}</div></div>`;
}
function seg(label, values, current, action, display = x => x) {
  return `<label>${label}</label><div class="seg" style="--cols:${values.length}">${values.map(v => `<button class="${String(current) === String(v) ? 'active' : ''}" aria-pressed="${String(current) === String(v)}" data-action="${action}" data-value="${safe(v)}">${safe(display(v))}</button>`).join('')}</div>`;
}
const nameField = (i, n) => `<div class="name-row"><span>${i + 1}</span><input data-name-index="${i}" aria-label="${setup.mode === 'team' ? 'Team' : 'Player'} ${i + 1} name" maxlength="35" value="${safe(n)}"></div>`;

/* ---------- Home ---------- */
function streakCount() {
  const completed = read('daily-' + today());
  let streak = 0;
  for (let d = completed ? today() : dateOffset(today(), -1); read('daily-' + d) && streak < 3650; d = dateOffset(d, -1)) streak++;
  return streak;
}
function renderHome() {
  stopTimer(); screen = 'home'; game = null; competition = null; setup = null;
  const completed = read('daily-' + today()), saved = read('dailyProgress-' + today()), streak = streakCount();
  const medCount = BANK.filter(q => isMedical(q.category)).length;
  app.innerHTML = `<section class="hero show">
    <div class="kicker">Real medicine or pure nonsense?</div>
    <h1 class="wordmark">Mis<span>nomer</span></h1>
    <p>Medical knowledge. Useless trivia. Questionable Latin.</p>
  </section>
  <section class="homegrid">
    <button class="daily" data-action="mode" data-value="daily">
      <span class="modeIcon">☀</span>
      <div class="grow"><strong>Daily Dose</strong>
        <p>${completed ? 'Completed today · ' + completed.score + '/20 points' : saved ? 'Pick up where you left off' : '10 words. One shared daily challenge.'}</p>
        ${streak ? '<span class="streak">🔥 ' + streak + ' day streak</span>' : ''}</div>
      <span class="daily-cta">${completed ? 'Results' : saved ? 'Resume' : 'Play'}</span>
    </button>
    ${[['rapid', '◴', '#f6ca73', 'Beat the clock'], ['duel', '⚔', '#fa9e9b', 'Same words, head-to-head'], ['team', '♟', '#97baf5', 'Pass the device, compete in teams'], ['free', '∞', '#83ddbc', 'No timer. No score.']]
      .map(([m, ico, c, d]) => `<button class="mode" style="--accent:${c}" data-action="mode" data-value="${m}">${modeIcon(ico, c)}<div class="grow"><strong>${MODES[m]}</strong><p>${d}</p></div></button>`).join('')}
  </section>
  ${diffSelector()}
  <p class="bankline">${BANK.length} words · ${medCount} medical · ${BANK.length - medCount} curveballs · ${BANK.reduce((s, q) => s + q.bonuses.length, 0)} bonus questions</p>`;
}

/* ---------- Setup screens ---------- */
function openMode(mode) {
  if (mode === 'daily') {
    const date = today(), completed = read('daily-' + date);
    if (completed) { showResult(completed); return }
    const saved = read('dailyProgress-' + date);
    if (saved && saved.deck?.length === 10 && saved.date === date && saved.mode === 'daily' && saved.bank === BANK_VERSION) {
      game = { ...saved, answerStart: null }; screen = 'game';
      if (game.phase === 'classify' || game.phase === 'bonus') startActive();
      renderGame(); startTicker(); return;
    }
    beginGame({ mode: 'daily', level: 'standard', deck: makeDaily(date), date }); return;
  }
  if (mode === 'free') { beginGame({ mode: 'free', level: difficulty, deck: freshDeck(difficulty, 10) }); return }
  setup = { mode, seconds: 60, length: 10, teams: 3, style: 'local', names: Array.from({ length: 6 }, (_, i) => (mode === 'team' ? 'Team ' : 'Player ') + (i + 1)), codeInput: '' };
  renderSetup();
}
function renderSetup() {
  screen = 'setup';
  const m = setup.mode;
  let body = '';
  if (m === 'rapid') body = seg('Duration', [30, 60, 90], setup.seconds, 'seconds', v => v + 's') + '<p class="hint">One point per correct classification. No bonus questions. The clock keeps running until time is up.</p>';
  if (m === 'duel') {
    body = seg('Play style', ['local', 'code'], setup.style, 'duel-style', v => v === 'local' ? 'Same device' : 'Challenge code') + seg('Questions per player', [5, 8, 10], setup.length, 'length');
    if (setup.style === 'local') body += '<label>Player names</label><div class="name-list">' + setup.names.slice(0, 2).map((n, i) => nameField(i, n)).join('') + '</div><p class="hint">Two players take turns answering the same questions. Look away while the other player plays. Score wins; active answering time breaks ties.</p>';
    else body += `<label for="challenge-input">Have a challenge code?</label><input id="challenge-input" placeholder="L2-10-1-ABC123" autocomplete="off" value="${safe(setup.codeInput || '')}"><button class="secondary" data-action="join">Join challenge</button><div class="notice">Or create a new challenge and send the code to a friend. You both get the same words and bonus choices, then compare scores. There is no live matchmaking.</div>`;
  }
  if (m === 'team') body = seg('Number of teams', [2, 3, 4, 5, 6], setup.teams, 'teams') + seg('Questions per team', [5, 8, 10], setup.length, 'length') + '<label>Team names</label><div class="name-list">' + setup.names.slice(0, setup.teams).map((n, i) => nameField(i, n)).join('') + '</div><div class="notice">Each team gets different words with the same target difficulty and medical/nonmedical mix. Highest score wins; active answering time breaks ties.</div>';
  const sub = m === 'rapid' ? 'Classify as many words as you can.' : m === 'team' ? 'Set up a pass-and-play battle.' : 'A level playing field for two challengers.';
  app.innerHTML = `<section class="section show">${topline(`<span class="pill">${LEVELS[difficulty].label}</span>`)}
    <div class="panel setup"><h2>${MODES[m]}</h2><p class="sub">${sub}</p>${body}
    <button class="primary" data-action="start-setup">${m === 'duel' && setup.style === 'code' ? 'Create challenge' : 'Start ' + MODES[m]}</button></div>${diffSelector()}</section>`;
}
function setupStart() {
  const s = setup, level = difficulty;
  if (s.mode === 'rapid') beginGame({ mode: 'rapid', level, deck: freshDeck(level, 10), seconds: s.seconds });
  if (s.mode === 'team') {
    const rng = rngFor('team:' + newSeed()), plan = slotPlan(level, s.length, rng), used = new Set();
    const names = s.names.slice(0, s.teams).map((n, i) => n.trim() || 'Team ' + (i + 1));
    competition = { mode: 'team', level, names, length: s.length, round: 0, results: [], decks: names.map(() => shuffle(selectDeck(level, s.length, rng, used, plan), rng)) };
    startMember();
  }
  if (s.mode === 'duel') {
    const c = parseCode(duelCode(s.length, level, newSeed()));
    if (s.style === 'code') { renderChallenge(c); return }
    const deck = makeDuel(c);
    competition = { mode: 'duel', level, names: s.names.slice(0, 2).map((n, i) => n.trim() || 'Player ' + (i + 1)), length: s.length, round: 0, results: [], decks: [deck, deck], code: c.code };
    startMember();
  }
}
function renderChallenge(c) {
  screen = 'challenge'; setup = { ...(setup || { mode: 'duel' }), created: c };
  app.innerHTML = `<section class="section show">${topline(`<span class="pill">${LEVELS[c.level].label}</span>`)}
    <div class="panel handoff"><div class="result-icon">⚔</div><h2>Your challenge is ready</h2>
    <p>Share this code with another player. You'll each answer the same ${c.length} words and compare scores.</p>
    <div class="notice code">${c.code}</div>
    <button class="secondary" data-action="copy-code">Copy challenge code</button>
    <button class="primary" data-action="play-code">Play challenge</button>
    <p class="hint">Both players need this version of Misnomer (v${APP_VERSION}).</p></div></section>`;
}
function startMember() {
  const c = competition; screen = 'handoff'; game = null; stopTimer();
  app.innerHTML = `<section class="section show">${topline(`<span class="pill">${MODES[c.mode]} · ${c.round + 1}/${c.names.length}</span>`)}
    <div class="panel handoff"><div class="result-icon">${c.mode === 'team' ? '♟' : '⚔'}</div><h2>${safe(c.names[c.round])}, you're up!</h2>
    <p>${c.round ? 'Pass the device to the next player. Everyone else, look away.' : 'Get ready for your round.'} ${c.length} words, ${c.length * 2} possible points. The timer starts when you tap Ready.</p>
    <button class="primary" data-action="start-member">Ready to play</button></div></section>`;
}
const launchMember = () => { const c = competition; beginGame({ mode: c.mode, level: c.level, deck: c.decks[c.round], name: c.names[c.round], code: c.code }) };

/* ---------- Game loop ---------- */
function beginGame({ mode, level, deck, date = null, seconds = 60, name = null, code = null }) {
  stopTimer(); screen = 'game';
  game = { bank: BANK_VERSION, mode, level, deck, index: 0, phase: 'classify', answer: null, bonus: null, score: 0, classified: 0, bonusRight: 0, records: [], elapsed: 0, answerStart: null, date, seconds, name, code, rapidMessage: null };
  if (mode === 'rapid') game.deadline = performance.now() + seconds * 1000;
  startActive(); renderGame(); startTicker(); saveDailyProgress();
}
const item = () => game.deck[game.index];
const current = () => BANK[item().id];
const bonusOf = it => BANK[it.id].bonuses[it.v || 0];
function saveDailyProgress() { if (game?.mode === 'daily') write('dailyProgress-' + game.date, { ...game, answerStart: null }) }
function startTicker() {
  if (ticker) clearInterval(ticker);
  if (!game || !(game.mode === 'rapid' || game.name || game.code)) return;
  ticker = setInterval(() => {
    if (screen !== 'game' || !game) return;
    const t = $('#timer');
    if (game.mode === 'rapid') {
      const ms = game.deadline - performance.now();
      if (ms <= 0) { finishGame(); return }
      if (t) t.textContent = clockFormat(Math.ceil(ms / 1000) * 1000);
      const p = $('#progress-bar'); if (p) p.style.width = Math.max(0, ms / (game.seconds * 1000) * 100) + '%';
      t?.classList.toggle('urgent', ms < 10000);
    } else if (t) t.textContent = clockFormat(activeMs());
  }, 100);
}
function renderGame() {
  screen = 'game';
  const g = game, q = current(), it = item(), bq = bonusOf(it);
  const rapid = g.mode === 'rapid', free = g.mode === 'free', timed = Boolean(g.name || g.code);
  const answered = g.phase !== 'classify', revealed = g.phase === 'reveal', right = g.answer === q.category;
  const label = free ? 'Free Play' : rapid ? 'Rapid Fire' : g.name ? MODES[g.mode] + ' · ' + g.name : MODES[g.mode];

  const categories = CATS.map(([emoji, name], i) => {
    let cls = 'answer', mark = '';
    if (answered) { if (i === q.category) { cls += ' correct'; mark = '✓' } else if (g.answer === i) { cls += ' wrong'; mark = '×' } else cls += ' dim' }
    return `<button class="${cls}" data-action="classify" data-value="${i}" ${answered ? 'disabled' : ''}><span class="emoji">${emoji}</span><span>${name}</span>${mark ? '<span class="mark">' + mark + '</span>' : `<kbd>${(i + 1) % 10}</kbd>`}</button>`;
  }).join('');

  let body = '';
  if (!rapid && (g.phase === 'bonus' || (revealed && right))) {
    body = `<section class="bonus-section show"><div class="bonus-head"><strong>Bonus question</strong><span>${free ? 'Optional trivia' : '+1 point'}</span></div>
      <div class="bonus-question">${safe(bq.question)}</div>
      <div class="bonus-list">${it.opts.map((o, i) => {
        let cls = 'answer', mark = '';
        if (revealed) { if (o === bq.correct) { cls += ' correct'; mark = '✓' } else if (g.bonus === i) { cls += ' wrong'; mark = '×' } else cls += ' dim' }
        return `<button class="${cls}" data-action="bonus" data-value="${i}" ${revealed ? 'disabled' : ''}><span class="choiceletter">${String.fromCharCode(65 + i)}</span><span>${safe(o)}</span>${mark ? '<span class="mark">' + mark + '</span>' : ''}</button>`;
      }).join('')}</div></section>`;
  }
  if (revealed && !rapid) {
    const bonusRight = right && it.opts[g.bonus] === bq.correct;
    const head = !right ? 'What it actually is' : bonusRight ? (free ? 'Both correct!' : 'Perfect! +2 points') : (free ? 'Correct category!' : 'Correct category! +1 point');
    body += `<section class="reveal show ${!right ? 'bad' : ''}"><strong>${head}</strong><p>${safe(q.fact)}</p>${!right ? '<small>Bonus you missed: ' + safe(bq.question) + ' <b>' + safe(bq.correct) + '</b></small>' : ''}</section>
      <button class="primary" data-action="next">${!free && g.index === g.deck.length - 1 ? 'See results' : 'Next word'} <kbd>Enter</kbd></button>`;
  }
  const rapidBanner = rapid ? `<div class="rapid-banner ${g.rapidMessage?.right ? 'good' : g.rapidMessage ? 'bad' : ''}">${g.rapidMessage ? safe(g.rapidMessage.text) : 'Choose the category as fast as you can.'}</div>` : '';
  const scoreRow = free ? '' : `<div class="score-row"><span class="sub">${rapid ? 'Correct answers' : 'Word ' + (g.index + 1) + ' of ' + g.deck.length}</span>
      <div class="flex">${timed || rapid ? '<span id="timer" class="clock">' + clockFormat(rapid ? Math.ceil((g.deadline - performance.now()) / 1000) * 1000 : activeMs()) + '</span>' : ''}<span class="score">${g.score}${rapid ? '' : ' / ' + g.deck.length * 2} pts</span></div></div>
    <div class="progress"><div id="progress-bar" style="width:${rapid ? Math.max(0, (g.deadline - performance.now()) / (g.seconds * 1000) * 100) : (g.index + 1) / g.deck.length * 100}%"></div></div>`;
  const resultBanner = !answered ? '' : `<div class="classification-result ${right ? 'correct' : 'wrong'} show"><span>${right ? '✓' : '×'}</span><strong>${right ? 'Correct!' : 'Not quite.'} ${CATS[q.category][0]} ${CATS[q.category][1]}</strong><span class="grow"></span><span>${right ? (free ? '' : '+1 point') : 'You said ' + CATS[g.answer][1]}</span></div>`;

  app.innerHTML = `<section class="section">${topline(`<div class="game-meta"><span class="pill">${safe(label)}</span><span class="pill">${LEVELS[g.level].label}</span></div>`)}
    ${scoreRow}
    <div class="panel game-panel"><div class="word-area"><div class="eyebrow">What on earth is…</div><div class="word">${safe(q.word)}</div>
      <div class="question-meta">${free ? 'Choose a category' : rapid ? 'Classification only' : 'Classification · +1 point'}</div></div>
      ${answered && !rapid ? resultBanner : `<div class="categorygrid">${categories}</div>`}${body}${rapidBanner}</div>
    ${free ? '<button class="secondary" data-action="home">Finish playing</button>' : ''}</section>`;

  const target = g.phase === 'bonus' ? '.bonus-section' : (revealed && !rapid ? '.reveal' : null);
  if (target) requestAnimationFrame(() => { const el = document.querySelector(target); if (el && el.getBoundingClientRect().bottom > window.innerHeight) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }) });
}
function classify(i) {
  if (!game || screen !== 'game' || game.phase !== 'classify') return;
  const g = game;
  if (g.mode === 'rapid' && performance.now() >= g.deadline) { finishGame(); return }
  const q = current(), correct = i === q.category;
  stopActive(); g.answer = i;
  if (g.mode === 'rapid' || g.mode === 'free') markSeen(item());
  if (correct) { g.classified++; g.score++ }
  if (g.mode === 'rapid') {
    g.records.push({ id: q.id, v: item().v, answer: i, bonus: null, pts: correct ? 1 : 0 });
    g.phase = 'reveal';
    g.rapidMessage = { right: correct, text: correct ? 'Correct! +1' : 'It was ' + CATS[q.category][0] + ' ' + CATS[q.category][1] };
    renderGame();
    rapidTimeout = setTimeout(() => { if (game === g && screen === 'game') { if (performance.now() >= g.deadline) finishGame(); else nextQuestion() } }, 430);
    return;
  }
  if (correct) { g.phase = 'bonus'; startActive() }
  else { g.records.push({ id: q.id, v: item().v, answer: i, bonus: null, pts: 0 }); g.phase = 'reveal' }
  saveDailyProgress(); renderGame();
}
function bonus(i) {
  if (game?.phase !== 'bonus' || screen !== 'game') return;
  const g = game, q = current(), it = item(), opt = it.opts[i];
  if (opt === undefined) return;
  stopActive(); g.bonus = i;
  let pts = 1;
  if (opt === bonusOf(it).correct) { g.bonusRight++; g.score++; pts = 2 }
  g.records.push({ id: q.id, v: it.v, answer: g.answer, bonus: opt, pts });
  g.phase = 'reveal'; saveDailyProgress(); renderGame();
}
function nextQuestion() {
  if (!game || game.phase !== 'reveal') return;
  const g = game; clearTimeout(rapidTimeout);
  if (g.index + 1 === g.deck.length) {
    if (g.mode === 'rapid' || g.mode === 'free') { g.deck = freshDeck(g.level, 10); g.index = 0 }
    else { finishGame(); return }
  } else g.index++;
  g.phase = 'classify'; g.answer = null; g.bonus = null; g.rapidMessage = null;
  startActive(); saveDailyProgress(); renderGame(); window.scrollTo(0, 0);
}
function finishGame() {
  if (!game || screen !== 'game') return;
  stopActive(); stopTimer();
  const g = game;
  if (g.mode === 'rapid') g.elapsed = g.seconds * 1000;
  const result = { mode: g.mode, level: g.level, code: g.code, name: g.name, date: g.date, score: g.score, classified: g.classified, bonusRight: g.bonusRight, total: g.mode === 'rapid' ? g.records.length : g.deck.length, records: g.records, elapsed: g.elapsed, seconds: g.seconds };
  if (g.mode === 'daily') { write('daily-' + g.date, result); write('dailyProgress-' + g.date, null) }
  if (competition && g.name) {
    competition.results.push(result); competition.round++;
    if (competition.round < competition.names.length) startMember(); else showLeaderboard();
    return;
  }
  showResult(result);
}

/* ---------- Results ---------- */
function summaryText(r) {
  const rapid = r.mode === 'rapid';
  return `Misnomer · ${MODES[r.mode]}${r.date ? ' · ' + r.date : ''}\n${LEVELS[r.level].label} · ${r.score}${rapid ? '' : '/' + r.total * 2} pts${rapid ? ' in ' + r.seconds + 's' : ''}\n${r.classified}/${r.total} classified${rapid ? '' : ', ' + r.bonusRight + ' bonuses'}${r.code ? '\nChallenge ' + r.code + ' · ' + oneDecimal(r.elapsed) : ''}${rapid ? '' : '\n' + r.records.map(x => x.pts === 2 ? '🟩' : x.pts === 1 ? '🟨' : '⬛').join('')}`;
}
function resultItems(r) {
  return r.records.map(rec => {
    const q = BANK[rec.id], b = q.bonuses[rec.v || 0], max = r.mode === 'rapid' ? 1 : 2;
    const missedBonus = rec.bonus && rec.bonus !== b.correct ? ' · Bonus: ' + safe(b.correct) : '';
    return `<div class="result-item"><span class="${rec.pts ? 'correcttext' : 'wrongtext'}">${rec.pts ? '✓' : '×'}</span><div class="grow"><div class="name">${safe(q.word)}</div><small>${CATS[q.category][0]} ${CATS[q.category][1]}${missedBonus}</small></div><span class="points ${rec.pts ? 'correcttext' : 'wrongtext'}">${rec.pts}/${max}</span></div>`;
  }).join('');
}
function showResult(r) {
  stopTimer(); screen = 'results'; game = null; lastResult = r;
  const rapid = r.mode === 'rapid', max = r.total * 2;
  const ratio = rapid ? (r.total ? r.classified / r.total : 0) : r.score / max;
  const headline = ratio >= .9 ? 'Misnomer master!' : ratio >= .7 ? 'Nicely done!' : ratio >= .5 ? 'Solid round!' : 'Every word is a lesson.';
  app.innerHTML = `<section class="section show">${topline(`<span class="pill">${MODES[r.mode]} · ${LEVELS[r.level].label}</span>`)}
    <div class="panel results"><div class="result-icon">🏆</div><h2>${headline}</h2>
    <div class="bigscore">${r.score}<span>${rapid ? ' pts' : ' / ' + max}</span></div>
    <p class="sub">${rapid ? 'In ' + r.seconds + ' seconds' : safe(r.date || 'Round complete')}</p>
    <div class="statgrid">
      <div class="stat"><b>${r.classified}/${r.total}</b><span>Classifications</span></div>
      <div class="stat"><b>${rapid ? (r.total ? Math.round(r.classified / r.total * 100) : 0) + '%' : r.bonusRight + '/' + r.classified}</b><span>${rapid ? 'Accuracy' : 'Bonuses right'}</span></div>
      <div class="stat"><b>${r.code ? oneDecimal(r.elapsed) : rapid ? r.total : r.records.filter(x => x.pts === 2).length}</b><span>${r.code ? 'Answer time' : rapid ? 'Attempted' : 'Perfect words'}</span></div>
    </div>
    ${r.code ? '<p class="hint code">' + safe(r.code) + '</p>' : ''}
    ${!rapid ? '<div class="emoji-row">' + r.records.map(x => x.pts === 2 ? '🟩' : x.pts === 1 ? '🟨' : '⬛').join('') + '</div>' : ''}
    <button class="primary" data-action="share">Copy results</button>
    ${rapid ? '<button class="secondary" data-action="replay-rapid">Play again</button>' : ''}
    <button class="secondary" data-action="home">All modes</button>
    <div class="result-list"><h3>Round review</h3>${resultItems(r) || '<p class="sub">No words answered.</p>'}</div></div></section>`;
  window.scrollTo(0, 0);
}
function showLeaderboard() {
  screen = 'leaderboard'; game = null;
  const c = competition, ranked = [...c.results].sort((a, b) => b.score - a.score || a.elapsed - b.elapsed), first = ranked[0];
  const ties = ranked.filter(r => r.score === first.score && Math.abs(r.elapsed - first.elapsed) < 1);
  lastResult = { leaderboard: ranked, mode: c.mode, level: c.level };
  app.innerHTML = `<section class="section show">${topline(`<span class="pill">${MODES[c.mode]} · ${LEVELS[c.level].label}</span>`)}
    <div class="panel results"><div class="result-icon">🏆</div><h2>${ties.length > 1 ? "It's a tie!" : safe(first.name) + ' wins!'}</h2>
    <p class="sub">Score first. Active answering time breaks ties.</p>
    <table class="ranktable"><thead><tr><th>Rank</th><th>Player</th><th>Score</th><th>Time</th></tr></thead><tbody>
    ${ranked.map((r, i) => `<tr><td>${['🥇', '🥈', '🥉'][i] || i + 1}</td><td>${safe(r.name)}</td><td class="score">${r.score}/${r.total * 2}</td><td>${oneDecimal(r.elapsed)}</td></tr>`).join('')}
    </tbody></table>
    <button class="primary" data-action="share">Copy scoreboard</button><button class="secondary" data-action="home">Back to all modes</button></div></section>`;
  window.scrollTo(0, 0);
}

/* ---------- Dialogs and misc ---------- */
function showHelp() {
  modal.innerHTML = `<h2>How to play</h2>
  <p>A strange word appears. Is it real medicine, or something else entirely? Pick from ten categories. About 70% of words are medical and 30% are curveballs.</p>
  <ul><li><b>+1</b> for the right category.</li><li><b>+1</b> for the bonus question, unlocked by a correct category.</li><li>Learn a quick fact after every word (except Rapid Fire).</li><li>Duel and Team Battle: score wins, answering time breaks ties.</li></ul>
  <p class="hint">Keyboard: 1–9 and 0 pick a category, 1–4 answer the bonus, Enter goes to the next word.</p>
  <p class="hint">Daily Dose uses Standard difficulty and resets at midnight UTC. Free Play and Rapid Fire remember which words you've seen so you get fresh ones first.</p>
  <button class="primary" data-action="close-modal">Got it</button>`;
  modal.showModal();
}
function goHome() {
  if (screen === 'game' && game?.mode === 'daily') { saveDailyProgress(); renderHome(); return }
  if (['game', 'handoff'].includes(screen) && game?.mode !== 'free') {
    modal.innerHTML = '<h2>Leave this round?</h2><p>Your current round will be lost.</p><button class="primary" data-action="confirm-home">Leave round</button><button class="secondary" data-action="close-modal">Keep playing</button>';
    modal.showModal(); return;
  }
  renderHome(); window.scrollTo(0, 0);
}
async function copyText(value) {
  try { await navigator.clipboard.writeText(value); toast('Copied!') }
  catch {
    modal.innerHTML = '<h2>Copy this text</h2><textarea class="copybox" readonly>' + safe(value) + '</textarea><button class="primary" data-action="close-modal">Done</button>';
    modal.showModal(); modal.querySelector('textarea').select();
  }
}

document.addEventListener('input', e => {
  if (setup && e.target.matches('[data-name-index]')) setup.names[+e.target.dataset.nameIndex] = e.target.value;
  if (setup && e.target.id === 'challenge-input') setup.codeInput = e.target.value;
});
document.addEventListener('click', e => {
  const b = e.target.closest('button[data-action]');
  if (!b || b.disabled) return;
  const v = b.dataset.value;
  switch (b.dataset.action) {
    case 'home': goHome(); break;
    case 'confirm-home': modal.close(); renderHome(); window.scrollTo(0, 0); break;
    case 'help': showHelp(); break;
    case 'close-modal': modal.close(); break;
    case 'difficulty': if (LEVELS[v]) { difficulty = v; write('difficulty', v); screen === 'setup' ? renderSetup() : renderHome() } break;
    case 'mode': openMode(v); break;
    case 'seconds': setup.seconds = +v; renderSetup(); break;
    case 'length': setup.length = +v; renderSetup(); break;
    case 'teams': setup.teams = +v; renderSetup(); break;
    case 'duel-style': setup.style = v; renderSetup(); break;
    case 'start-setup': setupStart(); break;
    case 'join': {
      const c = parseCode(setup.codeInput);
      if (!c) { toast(/^\s*L1-/i.test(setup.codeInput || '') ? 'That code is from the old version. Ask for a new L2 code.' : 'Enter a valid challenge code'); break }
      renderChallenge(c); break;
    }
    case 'copy-code': copyText(setup.created.code); break;
    case 'play-code': { const c = setup.created; competition = null; beginGame({ mode: 'duel', level: c.level, deck: makeDuel(c), code: c.code }); break }
    case 'start-member': launchMember(); break;
    case 'classify': classify(+v); break;
    case 'bonus': bonus(+v); break;
    case 'next': nextQuestion(); break;
    case 'share':
      if (lastResult?.leaderboard) copyText('Misnomer · ' + MODES[lastResult.mode] + '\n' + lastResult.leaderboard.map((r, i) => (i + 1) + '. ' + r.name + ': ' + r.score + '/' + r.total * 2 + ' · ' + oneDecimal(r.elapsed)).join('\n'));
      else if (lastResult) copyText(summaryText(lastResult));
      break;
    case 'replay-rapid': beginGame({ mode: 'rapid', level: lastResult.level, deck: freshDeck(lastResult.level, 10), seconds: lastResult.seconds }); break;
  }
});
document.addEventListener('keydown', e => {
  if (screen !== 'game' || !game || modal.open || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
  if (document.activeElement?.tagName === 'INPUT') return;
  if (game.phase === 'classify' && /^[0-9]$/.test(e.key)) { e.preventDefault(); classify(e.key === '0' ? 9 : +e.key - 1) }
  else if (game.phase === 'bonus' && /^[1-4]$/.test(e.key)) { e.preventDefault(); bonus(+e.key - 1) }
  else if (game.phase === 'reveal' && e.key === 'Enter' && game.mode !== 'rapid') { e.preventDefault(); nextQuestion() }
});
window.addEventListener('beforeunload', saveDailyProgress);

const linkCode = parseCode(new URLSearchParams(location.search).get('duel'));
if (linkCode) { setup = { mode: 'duel' }; renderChallenge(linkCode) } else renderHome();
