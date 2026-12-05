import { LEVELS, TOPICS, Q1_SPLIT, SLOTS, PLAN, PYQS, TRICKS, FORMULAS, CARDS, QUICK_PROMPTS } from './data.js'

// ───────── helpers ─────────
const $ = (s, el = document) => el.querySelector(s)
const $$ = (s, el = document) => [...el.querySelectorAll(s)]
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d } catch { return d } }
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} }
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36)
const fmt1 = (n) => (Math.round(n * 10) / 10).toFixed(1)
const TOPIC = Object.fromEntries(TOPICS.map((t) => [t.id, t]))
const UNITS = { 1: 'Errors & curve fitting', 2: 'Equations & linear systems', 3: 'Finite differences & interpolation', 4: 'Differentiation, integration & difference eq.', 5: 'ODEs & PDEs', 0: 'Coding (Units 1–3)' }
const SHORT = {
  't-err': 'Errors', 't-ls': 'Least squares', 't-mpv': 'Moments',
  't-bisrf': 'Bisection·RF·Secant', 't-nr': 'Newton-Raphson', 't-gj': 'Gauss·G-Jordan', 't-jgs': 'Jacobi·Seidel',
  't-ops': 'Operators', 't-newton': 'Newton fwd/bwd', 't-lag': 'Lagrange·div. diff',
  't-diff': 'Derivatives·max/min', 't-int': 'Trap·Simpson·Weddle', 't-de': 'Difference eq.',
  't-ode': 'Euler·Taylor·RK', 't-lap': 'Laplace·Poisson', 't-code': 'Programs',
}

// ───────── markdown + KaTeX ─────────
const md = new marked.Marked({ gfm: true })
md.use(markedKatex({ throwOnError: false, nonStandard: true }))
// Display maths must sit on its own lines for marked-katex ("$$\n…\n$$"). Models often write
// "$$\boxed{…" with the maths on the same line, or \[ … \]; normalise both, but leave code alone.
const mathPre = (s) => s
  .replace(/\\\[([\s\S]+?)\\\]/g, (_, m) => `\n$$\n${m.trim()}\n$$\n`)
  .replace(/\$\$([\s\S]+?)\$\$/g, (all, m) => m.includes('\n') ? `\n\n$$\n${m.trim()}\n$$\n\n` : all)
  .replace(/\\\(([\s\S]+?)\\\)/g, (_, m) => `$${m.trim()}$`)
  .replace(/\n{3,}/g, '\n\n')
const mdPre = (s) => s
  .replace(/\[([^\]\n]+)\]\(file:\/\/[^)\s]+\)/g, (_, t) => '`' + t.replace(/`/g, '') + '`')
  .split(/(```[\s\S]*?(?:```|$)|`[^`\n]*`)/).map((part, i) => i % 2 ? part : mathPre(part)).join('')
// ───────── syntax colours (C / C++ / Python / Kotlin) ─────────
const KW = {
  c: new Set('if else for while do return break continue switch case default goto sizeof struct union enum typedef static const extern register volatile'.split(' ')),
  py: new Set('if elif else for while return break continue def class import from as in not and or is lambda pass try except finally raise with yield global nonlocal assert del'.split(' ')),
  kt: new Set('fun val var if else for while do return break continue when in is as class object import package until downTo step true false null'.split(' ')),
}
KW.cpp = new Set([...KW.c, ...'using namespace class public private new delete template typename auto true false nullptr'.split(' ')])
const TY = {
  c: new Set('int float double char void long short unsigned signed bool FILE size_t'.split(' ')),
  py: new Set('True False None int float str list range len print input abs round min max sum map zip enumerate math'.split(' ')),
  kt: new Set('Int Double String Boolean Long Unit Array DoubleArray IntArray Scanner'.split(' ')),
}
TY.cpp = new Set([...TY.c, ...'string vector cin cout endl fixed setprecision setw std'.split(' ')])
const TOK = {
  c: /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(^[ \t]*#[^\n]*)|(\b\d+\.?\d*(?:[eE][+-]?\d+)?[fFlLuU]?\b|\.\d+(?:[eE][+-]?\d+)?\b)|([A-Za-z_]\w*)(?=\s*\()|([A-Za-z_]\w*)/gm,
  kt: /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(^[ \t]*(?:import|package)\b[^\n]*)|(\b\d+\.?\d*(?:[eE][+-]?\d+)?[fFL]?\b|\.\d+\b)|([A-Za-z_]\w*)(?=\s*[({])|([A-Za-z_]\w*)/gm,
  py: /(#[^\n]*)|("{3}[\s\S]*?(?:"{3}|$)|'{3}[\s\S]*?(?:'{3}|$)|[rfbRFB]?"(?:\\.|[^"\\\n])*"?|[rfbRFB]?'(?:\\.|[^'\\\n])*'?)|(^[ \t]*@[\w.]+)|(\b\d+\.?\d*(?:[eE][+-]?\d+)?j?\b|\.\d+\b)|([A-Za-z_]\w*)(?=\s*\()|([A-Za-z_]\w*)/gm,
}
TOK.cpp = TOK.c
const LANG = { c: 'c', h: 'c', cpp: 'cpp', 'c++': 'cpp', cc: 'cpp', hpp: 'cpp', py: 'py', python: 'py', python3: 'py', kt: 'kt', kotlin: 'kt', kts: 'kt' }
function hl(code, lang) {
  const L = LANG[(lang || '').toLowerCase()]
  if (!L) return esc(code)
  let out = '', last = 0
  const sp = (c, t) => `<span class="tk-${c}">${esc(t)}</span>`
  for (const m of code.matchAll(TOK[L])) {
    out += esc(code.slice(last, m.index)); last = m.index + m[0].length
    const [t, com, str, pre, num, fn] = m
    out += com ? sp('com', t) : str ? sp('str', t) : pre ? sp('pre', t) : num ? sp('num', t)
      : KW[L].has(t) ? sp('kw', t) : TY[L].has(t) ? sp('ty', t) : fn ? sp('fn', t) : esc(t)
  }
  return out + esc(code.slice(last))
}
md.use({ renderer: { code({ text, lang }) { const l = (lang || '').split(/\s/)[0]; return `<pre><code class="hl${l ? ' language-' + esc(l) : ''}">${hl(text, l)}</code></pre>\n` } } })
const renderMd = (s) => { try { return md.parse(mdPre(s || '')) } catch (e) { return `<pre>${esc(s)}</pre>` } }
const mdCache = new Map()
const mdc = (s) => { if (!mdCache.has(s)) mdCache.set(s, renderMd(s)); return mdCache.get(s) }

// Hosted copy (tools/build-static.mjs sets M3_STATIC): no server, so no agy, no running code, no voice, no sync.
// Progress stays in this browser.
const STATIC = !!window.M3_STATIC
if (STATIC) document.documentElement.classList.add('static')
// ───────── state ─────────
const DEFAULT = { readiness: {}, checks: {}, plan: {}, cards: {}, code: {}, examDate: '2026-12-03', examTime: '10:00', theme: 'light', savedAt: 0 }
let S = structuredClone(DEFAULT)
// Progress sync: the server keeps one shared copy. Each change goes up as a small patch (only the values that
// changed), and the server tells every open page (Mac, phone) to pull the latest. Changes not yet sent stay on top.
const NOSYNC = new Set(['theme', 'savedAt'])   // per-device
const CLIENT = Math.random().toString(36).slice(2)
let base = {}   // the server's copy as last seen
const isObj = (x) => x && typeof x === 'object' && !Array.isArray(x)
function diff(a, b, path = [], out = { set: [], del: [] }) {
  for (const k of Object.keys(b)) {
    if (!path.length && NOSYNC.has(k)) continue
    // objects are compared key by key, so a change only ever sends single values, never a whole section
    if (isObj(b[k]) && (isObj(a?.[k]) || a?.[k] === undefined)) diff(a?.[k] || {}, b[k], [...path, k], out)
    else if (JSON.stringify(a?.[k]) !== JSON.stringify(b[k])) out.set.push([[...path, k], b[k]])
  }
  for (const k of Object.keys(a || {})) if (!(k in b) && !(!path.length && NOSYNC.has(k))) out.del.push([...path, k])
  return out
}
function patch(obj, { set, del }) {
  for (const [p, v] of set) { let o = obj; for (const k of p.slice(0, -1)) o = isObj(o[k]) ? o[k] : (o[k] = {}); o[p.at(-1)] = structuredClone(v) }
  for (const p of del) { let o = obj; for (const k of p.slice(0, -1)) { o = o?.[k]; if (!isObj(o)) break } if (isObj(o)) delete o[p.at(-1)] }
  return obj
}
async function pull() {
  const r = await fetch('/api/state/sync'); if (!r.ok) throw new Error('sync ' + r.status)
  const { state } = await r.json()
  const mine = diff(base, S)                       // local changes the server hasn't got yet
  const keep = Object.fromEntries([...NOSYNC].filter((k) => k in S).map((k) => [k, S[k]]))
  base = state
  const before = JSON.stringify(S)
  S = patch({ ...structuredClone(DEFAULT), ...structuredClone(state), ...keep }, mine)
  lsSet('m3.state', S)
  if (mine.set.length || mine.del.length) flush()
  return before !== JSON.stringify(S)
}
async function loadState() {
  const local = lsGet('m3.state', null)
  S = { ...structuredClone(DEFAULT), ...(isObj(local) ? local : {}) }
  if (STATIC) return
  base = structuredClone(S)                        // the local cache is not a change: the server's copy wins
  const pending = lsGet('m3.pending', null)        // unsent changes from the last visit (e.g. offline)
  try { await pull(); if (pending && (pending.set?.length || pending.del?.length)) { patch(S, pending); flush() } } catch { base = structuredClone(S) }
}
let saveTimer, sending = false
function save() {
  lsSet('m3.state', S)
  if (STATIC) return
  clearTimeout(saveTimer); saveTimer = setTimeout(flush, 250)
}
async function flush() {
  clearTimeout(saveTimer)
  if (sending) { saveTimer = setTimeout(flush, 250); return }
  const d = diff(base, S)
  if (!d.set.length && !d.del.length) { lsSet('m3.pending', null); return }
  lsSet('m3.pending', d)
  sending = true
  try {
    const r = await fetch('/api/state/sync', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ client: CLIENT, ...d }) })
    if (!r.ok) throw new Error('sync ' + r.status)
    patch(base, d)
    if (!diff(base, S).set.length && !diff(base, S).del.length) lsSet('m3.pending', null)
  } catch { saveTimer = setTimeout(flush, 4000) } finally { sending = false }
}
// redraw after a change from the other device, but never under the user's fingers
let redrawLater = false
function redraw() {
  const a = document.activeElement
  if (a && a.closest('#view') && a.matches('input:not([type=checkbox]):not([type=radio]), textarea, select, [contenteditable]')) { redrawLater = true; return }
  redrawLater = false; render()
}
document.addEventListener('focusout', () => { if (redrawLater) setTimeout(redraw, 0) })
let syncToast = 0
async function syncNow() {
  try { if (await pull()) { redraw(); chatsChanged(); if (Date.now() - syncToast > 15000) { syncToast = Date.now(); toast('Updated from your other device') } } } catch {}
}
function chatsChanged() {
  if (typeof syncThreads !== 'function') return
  syncThreads()
  if (!$('#dock').hidden) { renderThreads(); if (editing < 0) renderMsgs() }
}
function startSync() {
  if (STATIC) return
  // the first message after every (re)connect has client '' and pulls; later ones come from other pages
  const es = new EventSource('/api/state/events')
  es.onmessage = (e) => { const m = JSON.parse(e.data); if (m.client !== CLIENT) { syncNow(); if (!m.client) flush() } }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { syncNow(); flush() } })
  addEventListener('online', () => { syncNow(); flush() })
}
let toastTimer
function toast(msg, action) {
  let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t) }
  t.textContent = msg; t.hidden = false; clearTimeout(toastTimer)
  if (action) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn sm'; b.textContent = action.label; b.onclick = () => { t.hidden = true; action.fn() }; t.append(' ', b) }
  toastTimer = setTimeout(() => { t.hidden = true }, action ? 6000 : 2200)
}

// ───────── marks model ─────────
const lvl = (id, R = S.readiness) => R[id] ?? 0
// Programs: each program marked done adds a slice (18 done = "can do it cold"); the readiness level is the floor.
const progTotal = () => (PROGS || []).length || 18
const progDone = () => (PROGS || []).filter((p) => S.checks[`progdone:${p.id}`]).length
const fr = (id, R) => id === 't-code' ? Math.max(LEVELS[lvl(id, R)].f, LEVELS[3].f * progDone() / progTotal()) : LEVELS[lvl(id, R)].f
// one segment per program, filled when done
const progSegs = (cls = '') => `<div class="psegs ${cls}" role="img" aria-label="${progDone()} of ${progTotal()} programs done">${(PROGS || []).map((p) =>
  `<i class="${S.checks[`progdone:${p.id}`] ? 'on' : ''}" title="${esc(p.title)}"></i>`).join('')}</div>`
function marks(R = S.readiness) {
  const q1u = {}
  let q1 = 0
  for (const u in Q1_SPLIT) { q1u[u] = 0; for (const [t, w] of Object.entries(Q1_SPLIT[u])) q1u[u] += 4 * w * fr(t, R); q1 += q1u[u] }
  const slots = SLOTS.map((s) => ({ ...s, exp: 8 * Object.entries(s.w).reduce((a, [t, w]) => a + w * fr(t, R), 0) }))
  const best = [...slots].sort((a, b) => b.exp - a.exp || (a.assumed ? 1 : -1)).slice(0, 5)
  return { q1, q1u, slots, bestIds: new Set(best.map((s) => s.id)), total: q1 + best.reduce((a, s) => a + s.exp, 0) }
}
function roi() {
  const base = marks().total
  return TOPICS.map((t) => {
    const cur = lvl(t.id); if (cur >= 3) return null
    const gain = marks({ ...S.readiness, [t.id]: 3 }).total - base
    const hrs = Math.max(0.25, t.hours * (1 - fr(t.id) / 0.95))
    return { t, cur, gain, hrs, rate: gain / hrs }
  }).filter(Boolean).sort((a, b) => b.rate - a.rate)
}
function setLevel(id, l) {
  S.readiness[id] = l; save()
  if (route().v === 'notes') syncLv(id); else render()
}
// update readiness controls in place (keeps a playing video alive on the notes page)
function syncLv(id) {
  $$(`[data-act="lvl"][data-t="${id}"]`).forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.l === lvl(id))))
  $$(`.notes-nav a[href="#notes/${id}"] .dot`).forEach((d) => { d.outerHTML = dot(id) })
}
const lvSeg = (id) => `<span class="seg lv" role="group" aria-label="Readiness">${LEVELS.map((L) =>
  `<button type="button" data-act="lvl" data-t="${id}" data-l="${L.id}" aria-pressed="${lvl(id) === L.id}" title="${L.label} (${Math.round(L.f * 100)}%)">${L.short}</button>`).join('')}</span>`
const dot = (id) => `<span class="dot l${lvl(id)}" title="${LEVELS[lvl(id)].label}"></span>`

// ───────── time / plan ─────────
const examAt = () => new Date(`${S.examDate}T${S.examTime || '10:00'}`)
function dayDate(day) { const d = new Date(`${S.examDate}T00:00`); d.setDate(d.getDate() - 3 + day); return d }
function blockTimes(b) {
  const d = dayDate(b.day); const [h1, m1] = b.at.split(':').map(Number); const [h2, m2] = b.end.split(':').map(Number)
  const s = new Date(d); s.setHours(h1, m1, 0, 0); const e = new Date(d); e.setHours(h2, m2, 0, 0); return [s, e]
}
function nowBlock() {
  const now = new Date()
  const cur = PLAN.find((b) => { const [s, e] = blockTimes(b); return s <= now && now < e })
  if (cur) return { b: cur, state: 'now' }
  const next = PLAN.find((b) => blockTimes(b)[0] > now)
  return next ? { b: next, state: 'next' } : null
}
function countdown() {
  const ms = examAt() - new Date()
  if (ms <= 0) return { d: 0, h: 0, m: 0, over: true }
  return { d: Math.floor(ms / 864e5), h: Math.floor(ms / 36e5) % 24, m: Math.floor(ms / 6e4) % 60 }
}
function tickTop() {
  const c = countdown()
  const nx = c.over && SEM.find(([, , d]) => semAt(d) > Date.now() - 3 * 36e5)
  const left = (t) => { const ms = t - Date.now(), d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60; return ms <= 0 ? 'progress' : d ? `${d}d ${h}h` : `${h}h ${m}m` }
  $('#top-count').textContent = !c.over ? `Maths in ${c.d ? c.d + 'd ' : ''}${c.h}h ${c.m}m` : nx ? `${nx[1]} in ${left(semAt(nx[2]))}` : ''
  const big = $('#count-big')
  if (big) big.innerHTML = c.over ? '<b>Go!</b>' : `<div><b>${c.d}</b><span>days</span></div><div><b>${c.h}</b><span>hrs</span></div><div><b>${c.m}</b><span>min</span></div>`
}

// ───────── agy ask helpers ─────────
const askTopic = (t) => `Teach me "${t.name}" from zero for the exam, in about 10 minutes of reading: key formulas, one fully solved past-paper question written the way I should write it, and the twists sir uses. Then give me one practice question and wait for my answer.`
const askPyq = (src, q) => `Solve this past-paper question exactly as I should write it in the exam (formula, neat table, boxed answer). It is ${src}: "${q}". Look up the full question and data in notes.md (or sources/) first.`
const askBtn = (q, label = 'Ask agy') => `<button class="btn sm" type="button" data-act="ask" data-q="${esc(q)}">${label}</button>`

// ───────── views ─────────
const ROUTES = [['dash', 'Today'], ['notes', 'Learn'], ['code', 'Code'], ['map', 'Marks map'], ['check', 'Checklist'], ['plan', '2-day plan'], ['revise', 'Revise']]
// the same subject bar as the Sem-3 hub (index.html), with Maths current
const SEM = [['maths', 'Maths', '2026-12-03'], ['dsa', 'DSA', '2026-12-08'], ['de', 'DE', '2026-12-11'], ['oop', 'OOP', '2026-12-16'], ['coa', 'COA', '2026-12-21'], ['dc', 'DC', '2026-12-24']]
const semAt = (d) => new Date(`${d}T10:00:00+05:30`)
function paintSubjTabs() {
  const el = $('#subj-tabs'); if (!el) return
  el.innerHTML = SEM.map(([id, n, d]) => `<a href="${id === 'maths' ? '#dash' : '/#' + id}" ${id === 'maths' ? 'aria-current="page"' : ''}>${n}${semAt(d) < Date.now() - 3 * 36e5 ? ' ✓' : ''}</a>`).join('')
}
function route() { const [v, ...rest] = location.hash.slice(1).split('/'); return { v: ROUTES.some(([r]) => r === v) ? v : 'dash', arg: rest.join('/') } }

function viewDash() {
  const M = marks(), nb = nowBlock(), r = roi().slice(0, 4)
  const pct = Math.min(100, (M.total / 60) * 100), pot = (marks(Object.fromEntries(TOPICS.map((t) => [t.id, 3]))).total / 60) * 100
  const today = PLAN.filter((b) => { const d = dayDate(b.day); const n = new Date(); return d.toDateString() === n.toDateString() })
  const units = [1, 2, 3, 4, 5, 0].map((u) => {
    const ts = TOPICS.filter((t) => t.unit === u)
    const v = ts.reduce((a, t) => a + fr(t.id) / 0.95, 0) / ts.length
    const cx = u ? `u:${u}` : 't:t-code'
    return `<span data-ctx="${cx}" style="color:var(--u${u});font-family:var(--display);font-weight:700">${u ? 'U' + u : 'Code'}</span>${u ? `<div class="bar" data-ctx="${cx}"><i style="width:${v * 100}%;background:var(--u${u})"></i></div>` : `<a href="#code" data-ctx="${cx}" class="pseg-link">${progSegs()}</a>`}<span class="small muted">${Math.round(v * 100)}%</span>`
  }).join('')
  return `
  <div class="hero">
    <section class="card">
      <div class="eyebrow">Maths-III end-sem · ${esc(new Date(examAt()).toLocaleString(undefined, { weekday: 'long', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }))}</div>
      <div class="count" id="count-big" style="margin:.6rem 0 .9rem"></div>
      <div class="row small">
        <label>Exam date <input type="date" data-set="examDate" value="${esc(S.examDate)}"></label>
        <label>Time <input type="time" data-set="examTime" value="${esc(S.examTime)}"></label>
      </div>
      ${nb ? `<div class="now-block" style="margin-top:1rem">
        <div class="eyebrow">${nb.state === 'now' ? 'Right now' : 'Up next'} · Day ${nb.b.day} · ${nb.b.at}–${nb.b.end}</div>
        <div class="t">${esc(nb.b.title)}</div>
        <div class="row" style="margin-top:.4rem">${nb.b.t.map((t) => `<span class="chip" data-ctx="t:${t}">${dot(t)} ${esc(SHORT[t])}</span>`).join('')}
          ${nb.b.go ? `<a class="btn primary sm" href="${nb.b.go}">Open</a>` : ''}${nb.b.ask ? askBtn(nb.b.ask, 'Start with agy') : ''}</div>
      </div>` : ''}
    </section>
    <section class="card">
      <div class="eyebrow">Expected marks (from your readiness)</div>
      <div class="gauge">
        <svg viewBox="0 0 220 128" role="img" aria-label="Expected ${fmt1(M.total)} of 60">
          <path d="M20 112 A90 90 0 0 1 200 112" fill="none" stroke="var(--grid)" stroke-width="18" stroke-linecap="round"/>
          <path d="M20 112 A90 90 0 0 1 200 112" fill="none" stroke="var(--accent-soft)" stroke-width="18" stroke-linecap="round" pathLength="100" stroke-dasharray="${pot} 100"/>
          <path d="M20 112 A90 90 0 0 1 200 112" fill="none" stroke="var(--accent)" stroke-width="18" stroke-linecap="round" pathLength="100" stroke-dasharray="${Math.max(0.01, pct)} 100"/>
          <text x="110" y="96" text-anchor="middle" class="num" font-size="40" fill="var(--ink)">${fmt1(M.total)}</text>
          <text x="110" y="120" text-anchor="middle" font-size="13" fill="var(--muted)" font-family="var(--display)">of 60 · pass 24</text>
        </svg>
        <div class="stack small" style="flex:1;min-width:160px">
          <div>Q1 (compulsory): <b>${fmt1(M.q1)}</b> / 20</div>
          <div>Best 5 of Section B: <b>${fmt1(M.total - M.q1)}</b> / 40</div>
          <div class="muted">Mark topics in the <a href="#check">checklist</a> or the <a href="#map">map</a>. The light arc is your ceiling if every topic is “cold”.</div>
        </div>
      </div>
      <div class="unitbars" style="margin-top:.8rem">${units}</div>
    </section>
  </div>
  <div class="grid g2" style="margin-top:16px">
    <section class="card">
      <div class="row spread"><h3>Do next: most marks per hour</h3><span class="small muted">Right-click any topic for more</span></div>
      ${r.length ? `<div class="stack">${r.map((x) => `<div class="row spread" data-ctx="t:${x.t.id}">
        <div><div style="font-weight:600">${dot(x.t.id)} ${esc(x.t.name)}</div><div class="small muted">+${fmt1(x.gain)} marks · ~${fmt1(x.hrs)} h · ${esc(x.t.freq)}</div></div>
        <div class="row">${x.t.unit ? `<a class="btn sm" href="#notes/${x.t.id}">Notes</a>` : `<a class="btn sm" href="#code">Code</a>`}${askBtn(askTopic(x.t), 'Teach me')}</div></div>`).join('')}</div>` : '<p>Everything is at “cold”. Do a mock paper.</p>'}
    </section>
    <section class="card">
      <h3>Today’s blocks</h3>
      ${today.length ? today.map(planRow).join('') : `<p class="muted">No plan blocks today. See the <a href="#plan">2-day plan</a>.</p>`}
    </section>
  </div>`
}

function planRow(b) {
  const [s, e] = blockTimes(b), now = new Date(), isNow = s <= now && now < e
  return `<div class="blk${b.brk ? ' brk' : ''}${S.plan[b.id] ? ' done' : ''}${isNow ? ' now' : ''}">
    <input type="checkbox" data-plan="${b.id}" ${S.plan[b.id] ? 'checked' : ''} aria-label="Done: ${esc(b.title)}">
    <span class="tm">${b.at}–${b.end}</span>
    <div><div class="ti">${esc(b.title)}</div>${b.t.length ? `<div class="row" style="margin-top:.25rem">${b.t.map((t) => `<span class="chip" data-ctx="t:${t}">${dot(t)} ${esc(SHORT[t])}</span>`).join('')}</div>` : ''}</div>
    <div class="acts">${b.go ? `<a class="btn sm" href="${b.go}">Open</a>` : ''}${b.ask ? askBtn(b.ask, 'agy') : ''}</div>
  </div>`
}

function viewPlan() {
  const days = [1, 2].map((d) => {
    const bl = PLAN.filter((b) => b.day === d), work = bl.filter((b) => !b.brk), done = work.filter((b) => S.plan[b.id]).length
    return `<section class="card day"><h3><span>Day ${d} · ${dayDate(d).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })}</span><span class="small muted">${done}/${work.length} done</span></h3>${bl.map(planRow).join('')}</section>`
  }).join('')
  return `<div class="row spread" style="margin-bottom:.8rem"><h2>2-day plan</h2><span class="small muted">Ordered by marks per hour. Times are a guide: slide them, don’t skip the mock.</span></div>
  <div class="callout small" style="margin-bottom:16px">Sleep matters more than the last 2 hours. Difference equations (Day 2) are the block to drop if you’re behind: Q5 can be skipped since you choose 5 of 7.</div>
  <div class="grid g2">${days}</div>`
}

function viewMap() {
  const M = marks(), R = roi()
  // metro
  const lines = [1, 2, 3, 4, 5, 0], W = 960, top = 46, gap = 66, x0 = 150, step = 190
  const svgLines = lines.map((u, i) => {
    const y = top + i * gap, ts = TOPICS.filter((t) => t.unit === u)
    const x1 = x0 + (ts.length - 1) * step
    const q1 = u ? `Q1: ${fmt1(M.q1u[u])}/4` : 'slot: ' + fmt1(M.slots.find((s) => s.id === 'Code').exp) + '/8'
    return `<g>
      <text x="16" y="${y + 5}" class="lbl" style="fill:var(--u${u})">${u ? 'Unit ' + u : 'Code'}</text>
      <line x1="${x0 - 30}" y1="${y}" x2="${x1 + 30}" y2="${y}" stroke="var(--u${u})" stroke-width="8" stroke-linecap="round"/>
      ${ts.map((t, j) => {
        const x = x0 + j * step, L = lvl(t.id), fill = ['var(--card)', 'var(--l1)', 'var(--l2)', 'var(--l3)'][L]
        return `<g class="st" data-act="cycle" data-t="${t.id}" tabindex="0" role="button" aria-label="${esc(t.name)}: ${LEVELS[L].label}. Click to change.">
          <title>${esc(t.name)} — ${LEVELS[L].label} (click to cycle)</title>
          <circle class="ring" cx="${x}" cy="${y}" r="13" fill="${fill}" stroke="var(--u${u})" stroke-width="4"/>
          ${L === 3 ? `<path d="M${x - 5} ${y} l3.5 3.5 l6.5 -7" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>` : ''}
          <text x="${x}" y="${y + 30}" text-anchor="middle" class="lbl">${esc(SHORT[t.id])}</text>
        </g>`
      }).join('')}
      <text x="${W - 16}" y="${y + 5}" text-anchor="end" class="sub">${q1}</text>
    </g>`
  }).join('')
  const metro = `<svg class="metro" viewBox="0 0 ${W} ${top + lines.length * gap - 10}" role="group" aria-label="Topic map">${svgLines}</svg>`
  // tiles
  const tiles = `<div class="tile q1"><div class="q">Q1</div><div class="small">10 × 2 marks, compulsory</div><div class="m">${fmt1(M.q1)}<span class="small"> / 20</span></div></div>` +
    M.slots.map((s) => `<div class="tile${M.bestIds.has(s.id) ? ' best' : ''}">${M.bestIds.has(s.id) ? '<span class="badge">COUNTS ✓</span>' : ''}
      <div class="q">${s.id}</div><div class="small">${esc(s.title)}${s.assumed ? ' <span class="muted">(assumed)</span>' : ''}</div>
      <div class="m">${fmt1(s.exp)}<span class="small"> / 8</span></div>
      <div class="row" style="margin-top:.3rem">${Object.keys(s.w).map((t) => `<span class="chip" data-ctx="t:${t}" title="${esc(TOPIC[t].name)}">${dot(t)} ${esc(SHORT[t])}</span>`).join('')}</div></div>`).join('')
  const rows = R.map((x) => `<tr data-ctx="t:${x.t.id}"><td>${dot(x.t.id)} ${esc(x.t.name)}<div class="small muted">${esc(x.t.freq)}</div></td><td>${lvSeg(x.t.id)}</td>
    <td class="num">+${fmt1(x.gain)}</td><td class="num">${fmt1(x.hrs)} h</td><td class="num"><b>${fmt1(x.rate)}</b>/h</td>
    <td>${x.t.unit ? `<a class="btn sm" href="#notes/${x.t.id}">Notes</a>` : `<a class="btn sm" href="#code">Code</a>`}</td></tr>`).join('')
  return `<div class="row spread" style="margin-bottom:.8rem"><h2>Marks map</h2>
    <div class="row small"><span class="dot"></span> not started <span class="dot l1"></span> read <span class="dot l2"></span> solved a PYQ <span class="dot l3"></span> cold</div></div>
  <section class="card"><div class="row spread"><h3>Topic lines</h3><span class="small muted">Click a station to change its readiness</span></div><div class="metro-wrap">${metro}</div></section>
  <section class="card" style="margin-top:16px"><div class="row spread"><h3>Paper blueprint · expected ${fmt1(M.total)} / 60</h3><span class="small muted">Q1 + your best 5 of Q2–Q8 (green). The program slot is an assumption until sir confirms the pattern.</span></div>
    <div class="tiles" style="margin-top:.6rem">${tiles}</div></section>
  <section class="card" style="margin-top:16px"><h3>Return on time: what to study next</h3>
    <div class="small muted" style="margin-bottom:.4rem">“+marks” = how much your expected total rises if you take this topic to “cold”. Sorted by marks per hour.</div>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Topic</th><th>Readiness</th><th>+marks</th><th>Time</th><th>Rate</th><th></th></tr></thead><tbody>${rows || '<tr><td colspan="6">All topics cold.</td></tr>'}</tbody></table></div></section>`
}

let PROGS = null
async function loadProgs() { if (!PROGS) { try { PROGS = await (await fetch(STATIC ? '/code.json' : '/api/code')).json() } catch { PROGS = [] } } return PROGS }

function viewCheck() {
  const progs = PROGS || []
  let html = `<div class="row spread"><h2>Checklist</h2><span class="small muted">Ticking a PYQ moves that topic up to “PYQ”.</span></div>`
  for (const u of [1, 2, 3, 4, 5, 0]) {
    const ts = TOPICS.filter((t) => t.unit === u)
    html += `<div class="unit-h" data-ctx="${u ? `u:${u}` : 't:t-code'}"><span class="ubadge" style="background:var(--u${u})">${u ? 'U' + u : '</>'}</span><h3 style="margin:0">${esc(UNITS[u])}</h3></div><div class="grid g2">`
    for (const t of ts) {
      const list = PYQS[t.id] || []
      const done = list.filter((_, i) => S.checks[`pyq:${t.id}:${i}`]).length
      html += `<section class="card topic" data-ctx="t:${t.id}"><div class="head"><div><div class="name">${esc(t.name)}</div><div class="small muted">${esc(t.freq)} · ~${t.hours} h</div></div>${lvSeg(t.id)}</div>
        <div class="row" style="margin-top:.5rem">${t.unit ? `<a class="btn sm" href="#notes/${t.id}">Notes</a>` : ''}${askBtn(askTopic(t), 'Teach me')}${list.length ? `<span class="small muted">${done}/${list.length} PYQs</span>` : ''}</div>`
      if (list.length) {
        html += `<ul class="pyqs">${list.map(([src, q], i) => { const k = `pyq:${t.id}:${i}`; return `<li class="${S.checks[k] ? 'done' : ''}" data-ctx="pyq:${t.id}:${i}">
          <input type="checkbox" data-chk="${k}" data-topic="${t.id}" ${S.checks[k] ? 'checked' : ''} aria-label="Solved ${esc(src)}">
          <div><span class="src">${esc(src)}</span><span class="qt">${esc(q)}</span></div>${askBtn(askPyq(src, q), 'Solve')}</li>` }).join('')}</ul>`
      }
      if (t.id === 't-code') {
        html += `<div class="row spread small" style="margin-top:.6rem"><span class="muted">Programs done</span><span class="muted">${progDone()}/${progTotal()}</span></div>${progSegs()}<ul class="pyqs">${progs.map((p) => `<li class="${S.checks[`progdone:${p.id}`] ? 'done' : ''}"><input type="checkbox" data-chk="progdone:${p.id}" ${S.checks[`progdone:${p.id}`] ? 'checked' : ''} aria-label="Done: ${esc(p.title)}" title="Mark this program done"><div><span class="src">Unit ${p.unit}</span><a href="#code/${p.id}">${esc(p.title)}</a></div>
          <span class="row">${LANGS.map(([l, n]) => `<label class="small"><input type="checkbox" data-chk="prog:${p.id}:${l}" data-topic="t-code" ${S.checks[`prog:${p.id}:${l}`] ? 'checked' : ''}> ${n === 'Python' ? 'Py' : n === 'Kotlin' ? 'Kt' : n}</label>`).join('')}</span></li>`).join('')}</ul>
          <div class="small muted" style="margin-top:.4rem">Left box: mark the program done. Language boxes: tick when you can write it from memory (use Practice mode on the Code tab).</div>`
      }
      html += `</section>`
    }
    html += `</div>`
  }
  return html
}

// notes: pre-rendered by tools/build-notes.mjs into notes.json
let NOTES = null
async function loadNotes() { if (!NOTES) { try { NOTES = await (await fetch('/notes.json')).json() } catch { NOTES = { pages: {}, anchors: {}, pyq: {} } } } return NOTES }
const NOTE_GROUPS = () => [
  ['Start here', 0, ['start']],
  ...[1, 2, 3, 4, 5].map((u) => [`Unit ${u} · ${UNITS[u]}`, u, [...TOPICS.filter((t) => t.unit === u).map((t) => t.id), `u${u}-2m`]]),
  ['Solved past papers', 0, ['pyq-2324', 'pyq-2425', 'pyq-2526']],
  ['Reference', 0, ['formulas']],
]
const NOTE_ORDER = () => NOTE_GROUPS().flatMap((g) => g[2]).filter((id) => NOTES.pages[id])
const pageShort = (id) => SHORT[id] || (id.endsWith('-2m') ? '2-mark answers' : NOTES.pages[id]?.title.replace(', solved', '') || id)
function noteTarget(arg) {
  const a = arg || 'start'
  if (NOTES.pages[a]) return { page: a, at: null }
  if (NOTES.anchors[a]) return { page: NOTES.anchors[a], at: a }
  return { page: 'start', at: null }
}
// "2024-25 Q1(A,B) · CT-2" → { year, srcs: ['1A', '1B'] }; CT-2-only and sir's-notes labels have no solved block
function pyqKeys(label) {
  const m = label.replace(/\s*·.*$/, '').match(/^(20\d\d-\d\d) Q(\d)(?:\(([^)]+)\))?$/)
  if (!m) return null
  const [, year, q, parts] = m
  const ps = parts ? parts.split(',').map((x) => x.trim()) : [null]
  return { year, srcs: ps.map((x) => year === '2023-24' ? (x ? `Q${q} (${x})` : `Q${q}`) : q === '1' && x ? `1${x}` : x ? `Q${q} (${x})` : `Q${q}`) }
}
function pyqSolution(label) {
  const k = pyqKeys(label); if (!k) return ''
  const blocks = k.srcs.map((x) => NOTES.pyq[k.year]?.[x]).filter(Boolean)
  return blocks.length ? `<details class="pyq-sol"><summary>Worked solution</summary>${blocks.join('')}</details>` : ''
}
const playing = new Set()
const ytEmbed = (id, autoplay) => `<iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0${autoplay ? '&autoplay=1' : ''}" title="YouTube video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
const ytCard = (v) => `<figure class="yt-card"><div class="yt-frame">${playing.has(v.id) ? ytEmbed(v.id, false)
  : `<button type="button" data-act="yt" data-id="${esc(v.id)}" style="background-image:url(https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg)" aria-label="Play video: ${esc(v.title)}"></button>`}</div>
  <figcaption><span>${esc(v.title)}</span><a href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener">YouTube ↗</a></figcaption></figure>`
function viewNotes(arg) {
  if (!NOTES) return '<p>Loading notes…</p>'
  const { page } = noteTarget(arg), P = NOTES.pages[page], t = TOPIC[page]
  if (!P) return '<p>Notes not built. Run <code>npm run build-notes</code> in site/.</p>'
  const groups = NOTE_GROUPS()
  const nav = groups.map(([label, u, ids]) => `<h4 style="${u ? `--uc:var(--u${u})` : ''}">${u ? '<i></i>' : ''}${esc(label.replace(/ · .*/, ''))}</h4>${ids.filter((id) => NOTES.pages[id]).map((id) =>
    `<a href="#notes/${id}" ${id === page ? 'aria-current="page"' : ''}>${TOPIC[id] ? dot(id) : ''}<span>${esc(pageShort(id))}</span>${NOTES.pages[id].videos?.length ? '<span class="yt" title="Has video">▶</span>' : ''}</a>`).join('')}`).join('')
  const jump = `<select class="notes-jump" id="note-jump" aria-label="Jump to page">${groups.map(([label, , ids]) => `<optgroup label="${esc(label)}">${ids.filter((id) => NOTES.pages[id]).map((id) => `<option value="${id}" ${id === page ? 'selected' : ''}>${esc(pageShort(id))}</option>`).join('')}</optgroup>`).join('')}</select>`
  const u = t?.unit || +(page.match(/^u(\d)-2m$/)?.[1] || 0)
  const head = t
    ? `<div class="eyebrow">Unit ${t.unit} · ${esc(UNITS[t.unit])}</div><h2>${esc(t.name)}</h2>
       <div class="row"><span class="small muted">${esc(t.freq)} · ~${t.hours} h</span>${lvSeg(t.id)}${askBtn(askTopic(t), 'Teach me')}</div>`
    : `<div class="eyebrow">${u ? `Unit ${u} · ${esc(UNITS[u])}` : page.startsWith('pyq') ? 'Past paper' : 'Notes'}</div><h2>${esc(P.title)}</h2>
       ${u ? `<div class="row">${askBtn(`Quiz me on the Unit ${u} 2-mark questions: ask ONE at a time, wait for my answer, grade it out of 2 with the ideal exam answer, then ask the next.`, 'Quiz me on these')}</div>` : ''}`
  const videos = P.videos?.length ? `<div class="videos">${P.videos.map(ytCard).join('')}</div>` : ''
  const list = t ? PYQS[t.id] || [] : []
  const pyqs = list.length ? `<section class="note-block"><h3>Past-paper questions on this topic</h3><ul class="pyqs">${list.map(([src, q], i) => {
    const k = `pyq:${t.id}:${i}`
    return `<li class="${S.checks[k] ? 'done' : ''}" data-ctx="pyq:${t.id}:${i}"><input type="checkbox" data-chk="${k}" data-topic="${t.id}" ${S.checks[k] ? 'checked' : ''} aria-label="Solved ${esc(src)}">
      <div><span class="src">${esc(src)}</span><span class="qt">${esc(q)}</span>${pyqSolution(src)}</div>${askBtn(askPyq(src, q), 'Solve')}</li>` }).join('')}</ul></section>` : ''
  const progs = P.code?.length ? `<section class="note-block"><h3>Programs for this topic</h3><div class="row">${P.code.map((id) =>
    `<a class="btn sm" href="#code/${id}">${esc((PROGS || []).find((x) => x.id === id)?.title || id)}</a>`).join('')}</div></section>` : ''
  const order = NOTE_ORDER(), i = order.indexOf(page), prev = order[i - 1], next = order[i + 1]
  const pager = `<nav class="note-pager" aria-label="Previous and next page">${prev ? `<a href="#notes/${prev}">← ${esc(pageShort(prev))}</a>` : '<span></span>'}${next ? `<a href="#notes/${next}">${esc(pageShort(next))} →</a>` : ''}</nav>`
  return `<div class="notes-layout">
    <nav class="card notes-nav" aria-label="Notes pages">${nav}</nav>
    <article style="min-width:0">${jump}
      <header class="note-head" ${t ? `data-ctx="t:${t.id}"` : u ? `data-ctx="u:${u}"` : ''} style="${u ? `--uc:var(--u${u})` : ''}">${head}</header>
      ${videos}<div class="notes">${P.html}</div>${pyqs}${progs}${pager}
    </article></div>`
}

// revise
let rv = { tab: 'formulas', unit: 0, cardUnit: 0, idx: 0, show: false, onlyNew: false }
function deck() { return CARDS.filter((c) => (!rv.cardUnit || c[1] === rv.cardUnit) && (!rv.onlyNew || S.cards[c[0]] !== 'k')) }
function viewRevise(arg) {
  if (arg) rv.tab = arg
  const tabs = [['formulas', 'Formula cards'], ['tricks', 'Paper tricks'], ['cards', '2-mark flashcards'], ...(STATIC ? [] : [['quiz', 'Rapid-fire with agy']])]
  if (STATIC && rv.tab === 'quiz') rv.tab = 'formulas'
  let body = ''
  if (rv.tab === 'formulas') {
    const us = rv.unit ? [rv.unit] : [1, 2, 3, 4, 5]
    body = `<div class="row" style="margin-bottom:.8rem"><span class="seg">${[0, 1, 2, 3, 4, 5].map((u) => `<button type="button" data-act="f-unit" data-u="${u}" aria-pressed="${rv.unit === u}">${u ? 'Unit ' + u : 'All'}</button>`).join('')}</span></div>
      <div class="grid fgrid">${us.map((u) => `<section class="card formula-card" data-ctx="u:${u}" style="--uc:var(--u${u})"><div class="row spread"><h3 style="color:var(--u${u})">Unit ${u} · ${esc(UNITS[u])}</h3><a class="btn sm" href="#notes/f-u${u}">Full sheet</a></div><div class="md">${mdc(FORMULAS[u])}</div></section>`).join('')}</div>`
  } else if (rv.tab === 'tricks') {
    body = `<section class="card" style="max-width:860px"><div class="md">${mdc(TRICKS)}</div></section>`
  } else if (rv.tab === 'cards') {
    const d = deck(); if (rv.idx >= d.length) rv.idx = 0
    const c = d[rv.idx], known = CARDS.filter((x) => S.cards[x[0]] === 'k').length
    body = `<div class="fc"><div class="row spread" style="margin-bottom:.6rem"><span class="seg">${[0, 1, 2, 3, 4, 5].map((u) => `<button type="button" data-act="c-unit" data-u="${u}" aria-pressed="${rv.cardUnit === u}">${u ? 'U' + u : 'All'}</button>`).join('')}</span>
      <label class="small"><input type="checkbox" data-act="c-new" ${rv.onlyNew ? 'checked' : ''}> hide ones I know</label></div>
      ${c ? `<section class="card face" data-act="c-flip" tabindex="0" role="button" aria-label="Reveal answer">
        <div class="row spread"><span class="chip" style="color:var(--u${c[1]})">Unit ${c[1]}</span><span class="small muted">${rv.idx + 1} / ${d.length}</span></div>
        <div class="qtext md">${mdc(c[2])}</div>
        ${rv.show ? `<div class="ans md">${mdc(c[3])}</div>` : '<div class="small muted">Say the answer out loud, then click or press Space to reveal.</div>'}
      </section>
      <div class="row spread" style="margin-top:.7rem"><div class="row"><button class="btn" data-act="c-again" type="button">↺ Again</button><button class="btn primary" data-act="c-know" type="button">✓ Knew it</button></div>
        <div class="row">${askBtn(`Explain this 2-mark question more deeply and give me a similar one to answer: ${c[2]}`, 'Go deeper')}<button class="btn ghost" data-act="c-next" type="button">Skip →</button></div></div>`
      : `<section class="card"><p>Deck empty: you know every card in this filter. 🎉</p></section>`}
      <div class="fc stats" style="margin-top:.8rem"><span>known ${known}/${CARDS.length}</span><button class="btn sm ghost" data-act="c-reset" type="button">reset</button></div></div>`
  } else {
    body = `<div class="grid g3">${[1, 2, 3, 4, 5].map((u) => `<section class="card" data-ctx="u:${u}"><h3 style="color:var(--u${u})">Unit ${u}</h3><p class="small muted">${esc(UNITS[u])}</p>
      ${askBtn(`Rapid-fire quiz on Unit ${u} (${UNITS[u]}): 8 short questions mixing 2-mark theory and quick numericals from the past papers. Ask ONE at a time, wait for my answer, grade it out of 2 with the ideal answer, then ask the next. Keep a running score.`, 'Start quiz')}</section>`).join('')}
      <section class="card"><h3>Mixed Q1 mock</h3><p class="small muted">10 parts, 2 units each, like the real Q1.</p>${askBtn('Give me a full mock Q1: 10 two-mark parts (2 per unit) in the style of the 2023-26 papers. Show all 10 at once; I will answer them all in one message and then you grade each out of 2.', 'Start mock Q1')}</section>
      <section class="card"><h3>Program viva</h3><p class="small muted">Algorithm steps and code from memory.</p>${askBtn('Quiz me on the Unit 1–3 programs (code/ folder): name a method, I write the algorithm in steps and the key loop in C; you check it against the reference. One at a time.', 'Start')}</section></div>`
  }
  return `<div class="row spread" style="margin-bottom:.8rem"><h2 style="margin:0">Quick revision</h2></div>
    <div class="subtabs">${tabs.map(([id, l]) => `<a class="btn${rv.tab === id ? ' primary' : ''}" href="#revise/${id}">${l}</a>`).join('')}</div>${body}`
}

// code
const LANGS = [['c', 'C', 'c'], ['cpp', 'C++', 'cpp'], ['py', 'Python', 'python'], ['kt', 'Kotlin', 'kotlin']]
const langName = (l) => (LANGS.find((x) => x[0] === l) || LANGS[0])[1]
const langFence = (l) => (LANGS.find((x) => x[0] === l) || LANGS[0])[2]
const SKEL = {
  c: (t) => `// ${t}\n#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    \n    return 0;\n}\n`,
  cpp: (t) => `// ${t}\n#include <iostream>\n#include <iomanip>\n#include <cmath>\nusing namespace std;\n\nint main() {\n    \n    return 0;\n}\n`,
  py: (t) => `# ${t}\nimport math\n\n`,
  kt: (t) => `// ${t}\nimport java.util.Scanner\nimport kotlin.math.*\n\nfun main() {\n    val sc = Scanner(System.\`in\`)\n    \n}\n`,
}
const skeleton = (p, lang) => (SKEL[lang] || SKEL.c)(p.title)
let cv = { id: null, lang: LANGS.some((x) => x[0] === lsGet('m3.lang', 'c')) ? lsGet('m3.lang', 'c') : 'c', mode: 'ref', out: null, cmp: null, running: false }
const codeKey = () => `${cv.id}.${cv.lang}${cv.mode === 'practice' ? '.p' : ''}`
function curProg() { return (PROGS || []).find((p) => p.id === cv.id) }
function editorValue() { const p = curProg(); return S.code[codeKey()] ?? (cv.mode === 'practice' ? skeleton(p, cv.lang) : p[cv.lang]) }
function viewCode(arg) {
  const progs = PROGS || []
  if (!progs.length) return '<p>Loading programs… (is the server running?)</p>'
  if (arg && arg !== cv.id) { cv.id = arg; cv.out = null; cv.cmp = null }
  if (!curProg()) cv.id = progs[0].id
  const p = curProg()
  const doneP = (x) => !!S.checks[`progdone:${x.id}`]
  const list = `<div class="prog-count"><div class="row spread small"><b>Progress</b><span class="muted">${progs.filter(doneP).length}/${progs.length} done</span></div>${progSegs()}</div>` + [1, 2, 3].map((u) => `<h4>Unit ${u}</h4>${progs.filter((x) => x.unit === u).map((x) =>
    `<a href="#code/${x.id}" aria-current="${x.id === cv.id}" class="${doneP(x) ? 'done' : ''}"><span>${esc(x.title)}</span><span class="ticks">${LANGS.filter(([l]) => S.checks[`prog:${x.id}:${l}`]).map(([, n]) => n === 'Python' ? 'Py' : n === 'Kotlin' ? 'Kt' : n).join(' ')}</span></a>`).join('')}`).join('')
  return `<div class="code-layout">
    <nav class="card prog-list" aria-label="Programs">${list}</nav>
    <section class="stack">
      <div class="card">
        <div class="row spread"><div><div class="eyebrow">Unit ${p.unit} · ${esc(p.pyq || '')}</div><h2 style="margin:.2rem 0" data-ctx="p:${p.id}">${esc(p.title)}</h2><label class="done-toggle small"><input type="checkbox" data-chk="progdone:${p.id}" ${doneP(p) ? 'checked' : ''}> Done</label></div>
          <div class="row"><span class="seg" role="group" aria-label="Language">${LANGS.map(([l, n]) => `<button type="button" data-act="lang" data-v="${l}" aria-pressed="${cv.lang === l}">${n}</button>`).join('')}</span>
          <span class="seg" role="group" aria-label="Mode"><button type="button" data-act="mode" data-v="ref" aria-pressed="${cv.mode === 'ref'}">Reference</button><button type="button" data-act="mode" data-v="practice" aria-pressed="${cv.mode === 'practice'}">Practice from memory</button></span></div></div>
        <div class="callout exam small" style="margin-top:.6rem"><b>Formula:</b> ${esc(p.hint)}</div>
        ${cv.mode === 'practice' ? '<p class="small muted" style="margin:.5rem 0 0">Write it without looking, then <b>Check</b>: it runs both programs on the same input and compares the output.</p>' : ''}
      </div>
      <div class="code-ed"><pre class="code-hl" id="code-hl" aria-hidden="true">${hl(editorValue() + '\n', cv.lang)}</pre><textarea class="editor" id="editor" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Code editor">${esc(editorValue())}</textarea></div>
      <div class="row spread">
        <div class="row">
          ${STATIC ? '<span class="small muted">Running programs needs the local version of this site (it compiles on your own computer).</span>' : `<button class="btn primary" type="button" data-act="run" ${cv.running ? 'disabled' : ''}>▶ Run</button>`}
          ${cv.mode === 'practice' ? `<button class="btn primary" type="button" data-act="check" ${cv.running ? 'disabled' : ''}>✓ Check vs reference</button>` : ''}
          <button class="btn" type="button" data-act="explain">${cv.mode === 'practice' ? 'Ask agy to review' : 'Ask agy to explain'}</button>
          <button class="btn ghost" type="button" data-act="copy">Copy</button>
        </div>
        <button class="btn ghost danger" type="button" data-act="reset">${cv.mode === 'practice' ? 'Clear' : 'Reset to reference'}</button>
      </div>
      <div class="grid g2">
        <div><div class="eyebrow">Input (stdin)</div><textarea class="stdin" id="stdin" spellcheck="false" aria-label="Program input">${esc(S.code[`${cv.id}.stdin`] ?? p.input)}</textarea></div>
        <div><div class="row spread"><span class="eyebrow">Output</span><span class="status" id="run-status"></span></div><pre class="out" id="out">${outHtml()}</pre></div>
      </div>
      ${cv.cmp ? cmpHtml() : ''}
    </section></div>`
}
// input lines go where the program read them, in their own colour, like a terminal echo
const outBody = (o) => Array.isArray(o.events) && o.events.length ? o.events.map((e) => 'i' in e ? `<span class="in">${esc(e.i)}</span>\n` : esc(e.o)).join('') : esc(o.out)
function outHtml() {
  const o = cv.out
  if (!o) return '<span style="opacity:.6">Press Run (⌘/Ctrl+Enter).</span>'
  if (o.error) return `<span class="err">${esc(o.error)}</span>`
  return `${outBody(o)}${o.err ? `<span class="err">${o.out ? '\n' : ''}${esc(o.err)}</span>` : ''}${!o.out && !o.err ? '<span style="opacity:.6">(no output)</span>' : ''}`
}
const norm = (s) => (s || '').trim().split('\n').map((l) => l.trimEnd().replace(/\s+/g, ' ')).join('\n')
function cmpHtml() {
  const { mine, ref } = cv.cmp, same = mine.ok && norm(mine.out) === norm(ref.out)
  return `<section class="card"><h3 style="color:var(${same ? '--ok' : '--bad'})">${same ? '✓ Output matches the reference. Tick it in the checklist.' : '✗ Output differs from the reference'}</h3>
    ${same ? `<label class="small"><input type="checkbox" data-chk="prog:${cv.id}:${cv.lang}" data-topic="t-code" ${S.checks[`prog:${cv.id}:${cv.lang}`] ? 'checked' : ''}> I wrote this from memory (${langName(cv.lang)})</label>` : ''}
    <div class="cmp" style="margin-top:.5rem"><div><div class="eyebrow">Yours</div><pre class="out">${outBody(mine)}<span class="err">${esc(mine.err)}</span></pre></div><div><div class="eyebrow">Reference</div><pre class="out">${outBody(ref)}</pre></div></div>
    <p class="small muted">Small number-format differences are fine in the exam; the method and the loop are what get marks.</p></section>`
}
async function runCode(code, lang, stdin) {
  try { const r = await fetch('/api/run', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ lang, code, stdin }) }); return await r.json() } catch (e) { return { ok: false, out: '', err: String(e.message || e), stage: 'net' } }
}
async function doRun(check) {
  const code = $('#editor').value, stdin = $('#stdin').value, lang = cv.lang
  cv.running = true; $('#run-status').textContent = lang === 'kt' ? 'compiling Kotlin (a few seconds)…' : 'running…'; $('#run-status').className = 'status'
  $$('[data-act="run"],[data-act="check"]').forEach((b) => { b.disabled = true })
  const mine = await runCode(code, lang, stdin)
  cv.out = mine
  if (check) cv.cmp = { mine, ref: await runCode(curProg()[lang], lang, stdin) }
  cv.running = false
  render()
  const st = $('#run-status')
  if (st) { st.textContent = `${mine.stage === 'compile' ? 'compile ' : ''}${mine.ok ? 'ok' : 'error'} · ${mine.ms ?? '?'} ms`; st.className = `status ${mine.ok ? 'ok' : 'bad'}` }
}

// ───────── render / router ─────────
function renderTabs() {
  const { v } = route()
  paintSubjTabs()
  $('#tabs').innerHTML = ROUTES.map(([r, l]) => `<a href="#${r}" ${r === v ? 'aria-current="page"' : ''}>${l}</a>`).join('')
}
let lastView = '', lastKey = ''
function render() {
  const { v, arg } = route()
  renderTabs()
  const main = $('#view'), y = scrollY
  const nt = v === 'notes' && NOTES ? noteTarget(arg) : null, key = nt ? `notes/${nt.page}` : v
  const html = v === 'map' ? viewMap() : v === 'plan' ? viewPlan() : v === 'check' ? viewCheck() : v === 'revise' ? viewRevise(arg) : v === 'code' ? viewCode(arg) : v === 'notes' ? viewNotes(arg) : viewDash()
  main.innerHTML = html
  const at = nt?.at && document.getElementById(nt.at)
  if (at && at.tagName !== 'SECTION') at.scrollIntoView(); else if (key === lastKey) scrollTo(0, y); else scrollTo(0, 0)
  if (v === 'notes') applyJump(at)
  lastView = v; lastKey = key
  tickTop()
}
addEventListener('hashchange', () => { render(); if (route().v !== lastView) $('#view').focus({ preventScroll: true }) })

// ───────── global events ─────────
document.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-act]'); if (!el) return
  const a = el.dataset.act
  switch (a) {
    case 'lvl': setLevel(el.dataset.t, +el.dataset.l); break
    case 'cycle': setLevel(el.dataset.t, (lvl(el.dataset.t) + 1) % 4); break
    case 'ask': askAgy(el.dataset.q); break
    case 'yt': playing.add(el.dataset.id); el.outerHTML = ytEmbed(el.dataset.id, true); break
    case 'f-unit': rv.unit = +el.dataset.u; render(); break
    case 'c-unit': rv.cardUnit = +el.dataset.u; rv.idx = 0; rv.show = false; render(); break
    case 'c-new': rv.onlyNew = el.checked; rv.idx = 0; rv.show = false; render(); break
    case 'c-flip': if (!e.target.closest('a,button')) { rv.show = !rv.show; render() } break
    case 'c-know': case 'c-again': case 'c-next': {
      const c = deck()[rv.idx]
      if (c && a !== 'c-next') { S.cards[c[0]] = a === 'c-know' ? 'k' : 'a'; save() }
      const n = deck().length
      if (!(a === 'c-know' && rv.onlyNew)) rv.idx = n ? (rv.idx + 1) % n : 0
      else if (rv.idx >= n) rv.idx = 0
      rv.show = false; render(); break
    }
    case 'c-reset': S.cards = {}; save(); render(); break
    case 'lang': cv.lang = el.dataset.v; lsSet('m3.lang', cv.lang); cv.out = null; cv.cmp = null; render(); break
    case 'mode': cv.mode = el.dataset.v; cv.out = null; cv.cmp = null; render(); break
    case 'run': doRun(false); break
    case 'check': doRun(true); break
    case 'reset': delete S.code[codeKey()]; save(); cv.cmp = null; render(); break
    case 'copy': try { await navigator.clipboard.writeText($('#editor').value); toast('Copied') } catch { toast('Copy failed') } break
    case 'explain': {
      const p = curProg(), code = $('#editor').value, L = langName(cv.lang), fence = langFence(cv.lang)
      askAgy(cv.mode === 'practice'
        ? `I wrote this ${L} program for "${p.title}" from memory. Compare it with the reference in code/${cv.lang}/${p.id}.${cv.lang}, list my mistakes, and say what marks it would get in the exam:\n\n\`\`\`${fence}\n${code}\n\`\`\``
        : `Explain this ${L} program for "${p.title}" line by line, then give the algorithm in 4–6 exam steps and the sample output for the input:\n\n\`\`\`${fence}\n${code}\n\`\`\``)
      break
    }
    case 'chat-toggle': toggleDock(); break
    case 'chat-close': toggleDock(false); break
    case 'chat-full': setFull(!$('#dock').classList.contains('full')); break
    case 'chat-new': newThread(); break
    case 'chat-del': deleteThread(); break
    case 'chat-stop': stopChat(); break
    case 'mic': micToggle(); break
    case 'qp': {
      const q = el.dataset.q
      if (q.endsWith(': ')) { const ta = $('#prompt'); ta.value = q; ta.focus(); autosize() } else send(q)
      break
    }
    case 'm-edit': if (busy) { toast('Wait for the answer or press Stop'); break } editing = +el.dataset.i; renderMsgs(); { const ta = $('#edit-ta'); ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); ta.style.height = Math.min(260, ta.scrollHeight + 4) + 'px' } break
    case 'm-edit-cancel': editing = -1; renderMsgs(); break
    case 'm-edit-save': editSave(+el.dataset.i); break
    case 'm-rewind': rewindTo(+el.dataset.i); break
    case 'm-retry': retry(+el.dataset.i); break
    case 'm-fork': forkAt(+el.dataset.i); break
    case 'copy-msg': { const m = curThread().msgs[+el.dataset.i]; try { await navigator.clipboard.writeText(m.text); toast('Copied') } catch {} break }
  }
})
document.addEventListener('change', (e) => {
  const el = e.target
  if (el.dataset.plan) { S.plan[el.dataset.plan] = el.checked; save(); render() }
  else if (el.dataset.chk) {
    S.checks[el.dataset.chk] = el.checked
    const t = el.dataset.topic
    if (el.checked && t) {
      if (t === 't-code') {
        const n = Object.keys(S.checks).filter((k) => k.startsWith('prog:') && S.checks[k]).length
        const want = n >= 8 ? 2 : 1
        if (lvl(t) < want) { S.readiness[t] = want; toast(`Programs → “${LEVELS[want].label}”`) }
      } else if (lvl(t) < 2) { S.readiness[t] = 2; toast(`${SHORT[t]} → “Solved a PYQ”`) }
    }
    save()
    const v = route().v
    if (v === 'notes') { el.closest('li')?.classList.toggle('done', el.checked); if (t) syncLv(t) } else if (v !== 'code') render()
    if (el.dataset.chk.startsWith('progdone:')) toast(`Programs ${progDone()}/${progTotal()} done · expected ${marks().total.toFixed(1)}/60`)
    if (v === 'code' && el.dataset.chk.startsWith('progdone:')) { const nav = document.querySelector('.prog-list'); if (nav) { const st = nav.scrollTop; nav.outerHTML = viewCode().match(/<nav class="card prog-list"[\s\S]*?<\/nav>/)[0]; document.querySelector('.prog-list').scrollTop = st } }
  } else if (el.dataset.set) { S[el.dataset.set] = el.value; save(); render() }
  else if (el.id === 'note-jump') location.hash = `#notes/${el.value}`
})
document.addEventListener('input', (e) => {
  if (e.target.id === 'editor') { S.code[codeKey()] = e.target.value; save(); paintEditor() }
  else if (e.target.id === 'stdin') { S.code[`${cv.id}.stdin`] = e.target.value; save() }
  else if (e.target.id === 'prompt') autosize()
})
document.addEventListener('keydown', (e) => {
  const t = e.target, typing = t.matches?.('input, textarea, select, [contenteditable]')
  if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); return }
  if (!typing && e.key === '/' && !e.metaKey && !e.ctrlKey) { e.preventDefault(); openSearch(); return }
  if (t.id === 'editor') {
    if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); const s = t.selectionStart; t.setRangeText('    ', s, t.selectionEnd, 'end'); t.dispatchEvent(new Event('input', { bubbles: true })) }
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); doRun(cv.mode === 'practice') }
    return
  }
  if (t.id === 'edit-ta') {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); editSave(+t.closest('.msg').dataset.i) }
    else if (e.key === 'Escape') { e.preventDefault(); editing = -1; renderMsgs() }
    return
  }
  if (t.id === 'prompt' && e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); $('#composer').requestSubmit(); return }
  if (!typing && e.key === 'C' && e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); toggleDock(); return }
  if (e.key === 'Escape' && $('#dock').classList.contains('full')) { setFull(false); return }
  if (!typing && route().v === 'revise' && rv.tab === 'cards') {
    if (e.key === ' ' || e.key === 'Enter') { if (t.closest?.('button,a')) return; e.preventDefault(); rv.show = !rv.show; render() }
    else if (e.key === 'ArrowRight') { rv.idx = (rv.idx + 1) % Math.max(1, deck().length); rv.show = false; render() }
    else if (e.key === 'ArrowLeft') { const n = Math.max(1, deck().length); rv.idx = (rv.idx - 1 + n) % n; rv.show = false; render() }
  }
  if (!typing && (e.key === 'Enter' || e.key === ' ') && t.matches?.('.metro .st')) { e.preventDefault(); t.dispatchEvent(new MouseEvent('click', { bubbles: true })) }
})

// ───────── right-click menu: notes / agy actions for whatever topic, question, program or unit is under the pointer ─────────
const askQuiz = (t) => `Quiz me on "${t.name}" for the exam: 5 questions, ONE at a time, mixing 2-mark theory and short numericals in the style of the past papers (see notes.md). Wait for my answer, grade it with the ideal exam answer, then ask the next. Keep a running score.`
const askRecap = (t) => `Give me a 2-minute recap of "${t.name}" for the exam: the formulas I must write, the steps, and the twists sir uses. Short, no long worked example.`
const askPractice = (t) => `Give me ONE past-paper question on "${t.name}" (from notes.md or sources/) that I haven't seen in this chat. Let me solve it step by step: check each step I send, give hints rather than the answer, and show the model answer only when I ask or get it right.`
const askUnit = (u) => `Give me a 10-minute overview of Unit ${u} (${UNITS[u]}) for the exam: which topics come in which questions, the must-know formulas, and the one question type I should practise first.`
const askRapid = (u) => `Rapid-fire quiz on Unit ${u} (${UNITS[u]}): 8 short questions mixing 2-mark theory and quick numericals from the past papers. Ask ONE at a time, wait for my answer, grade it out of 2 with the ideal answer, then ask the next. Keep a running score.`
const ICON = {
  notes: 'M5 4h10l4 4v12H5zM15 4v4h4M8 12h8M8 16h6',
  teach: 'M3 9l9-5 9 5-9 5zM7 11.5V16c0 1.5 2.2 3 5 3s5-1.5 5-3v-4.5',
  quiz: 'M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
  recap: 'M13 3 5 14h6l-1 7 8-11h-6z',
  pen: 'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',
  list: 'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01',
  sigma: 'M18 5H6l6 7-6 7h12',
  code: 'm8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14',
  check: 'm5 12.5 4.5 4.5L19 7',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',
  copy: 'M9 9h10v11H9zM5 15V4h10',
}
const ico = (k) => `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="${ICON[k]}"/></svg>`
function ctxTopicItems(t) {
  const it = []
  if (t.unit) { if (location.hash.split('#')[1] !== `notes/${t.id}`) it.push(['notes', 'Open notes', () => { location.hash = `#notes/${t.id}` }]) }
  else it.push(['code', 'Open the Code tab', () => { location.hash = '#code' }])
  it.push(['teach', 'Teach me this (agy)', () => askAgy(askTopic(t))],
    ['recap', '2-minute recap (agy)', () => askAgy(askRecap(t))],
    ['quiz', 'Quiz me on this (agy)', () => askAgy(askQuiz(t))])
  if (t.unit) it.push(['pen', 'Practise a past-paper question (agy)', () => askAgy(askPractice(t))])
  if (t.unit) it.push('-', ['list', `Unit ${t.unit} 2-mark answers`, () => { location.hash = `#notes/u${t.unit}-2m` }], ['sigma', `Unit ${t.unit} formula sheet`, () => { location.hash = `#notes/f-u${t.unit}` }])
  return it
}
function ctxTarget(el) {
  const near = el.closest('[data-ctx], a[href^="#notes/"], a[href^="#code/"]'), c = near?.dataset.ctx
  if (c) { const [k, a, b] = c.split(':'); return { k, a, b } }
  const href = near?.getAttribute('href')
  if (href?.startsWith('#code/')) return { k: 'p', a: href.slice(6) }
  if (href) { const id = href.slice(7), u = id.match(/^(?:u|f-u)(\d)(?:-2m)?$/)?.[1]; if (TOPIC[id]) return { k: 't', a: id }; if (u) return { k: 'u', a: u } }
  const dt = el.closest('[data-t]')?.dataset.t; if (dt && TOPIC[dt]) return { k: 't', a: dt }
  const h = el.closest('.notes h3, .notes h4'); if (h) { const pg = route().arg.split('#')[0]; return { k: 'sec', a: h.textContent.trim(), b: TOPIC[pg] ? pg : null } }
  return null
}
function ctxBuild(tg, sel) {
  let head = '', items = [], lv = null
  if (sel) {
    const s = sel.length > 60 ? sel.slice(0, 60) + '…' : sel
    head = `“${esc(s)}”`
    items = [['teach', 'Explain this (agy)', () => askAgy(`Explain this briefly, exam-style, using the notes: "${sel}"`)],
      ['search', 'Search notes for this', async () => { await openSearch(); $('#sq').value = sel.slice(0, 80); $('#sq').dispatchEvent(new Event('input', { bubbles: true })) }],
      ['copy', 'Copy', async () => { try { await navigator.clipboard.writeText(sel); toast('Copied') } catch {} }]]
  } else if (tg.k === 't' && TOPIC[tg.a]) {
    const t = TOPIC[tg.a]; head = `${dot(t.id)} ${esc(t.name)}<small>${esc(t.freq)}</small>`; items = ctxTopicItems(t); lv = t.id
  } else if (tg.k === 'pyq') {
    const t = TOPIC[tg.a], [src, q] = (PYQS[tg.a] || [])[+tg.b] || []; if (!q) return null
    const k = `pyq:${t.id}:${tg.b}`, done = !!S.checks[k]
    head = `${esc(src)}<small>${esc(q.length > 110 ? q.slice(0, 110) + '…' : q)}</small>`
    items = [['pen', 'Solve it (agy)', () => askAgy(askPyq(src, q))],
      ['recap', 'Just give me a hint (agy)', () => askAgy(`Past-paper question ${src}: "${q}". Look up the full question in notes.md. Give me ONLY the method and the first step as a hint, then wait for me to try.`)],
      ['check', done ? 'Mark as not solved' : 'Mark as solved', () => { const cb = document.querySelector(`input[data-chk="${k}"]`); if (cb) cb.click(); else { S.checks[k] = !done; save(); render() } }],
      '-', ...ctxTopicItems(t).filter((x) => x === '-' || x[0] === 'notes' || x[0] === 'teach' || x[0] === 'quiz')]
    lv = t.id
  } else if (tg.k === 'p') {
    const p = (PROGS || []).find((x) => x.id === tg.a); if (!p) return null
    head = `${esc(p.title)}<small>Unit ${p.unit} program${p.pyq ? ' · ' + esc(p.pyq) : ''}</small>`
    items = [['code', 'Open in the Code tab', () => { location.hash = `#code/${p.id}` }],
      ['pen', 'Practise it from memory', () => { cv.mode = 'practice'; cv.out = null; cv.cmp = null; if (location.hash === `#code/${p.id}`) render(); else location.hash = `#code/${p.id}` }],
      ['teach', 'Explain it line by line (agy)', () => askAgy(`Explain the ${langName(cv.lang)} program for "${p.title}" (code/${cv.lang}/${p.id}.${cv.lang}) line by line, then give the algorithm in 4–6 exam steps.`)],
      ['quiz', 'Viva on this program (agy)', () => askAgy(`Viva on the "${p.title}" program (code/ folder): ask me ONE question at a time about its algorithm, key loop, stopping condition and output; check my answer, then ask the next. 5 questions.`)]]
  } else if (tg.k === 'u') {
    const u = +tg.a; if (!UNITS[u] || !u) return null
    head = `Unit ${u}<small>${esc(UNITS[u])}</small>`
    items = [['list', '2-mark answers', () => { location.hash = `#notes/u${u}-2m` }], ['sigma', 'Formula sheet', () => { location.hash = `#notes/f-u${u}` }],
      ['teach', 'Unit overview (agy)', () => askAgy(askUnit(u))], ['quiz', 'Rapid-fire quiz (agy)', () => askAgy(askRapid(u))]]
  } else if (tg.k === 'sec') {
    head = `${esc(tg.a)}${tg.b ? `<small>${esc(TOPIC[tg.b].name)}</small>` : ''}`
    items = [['teach', 'Explain this section (agy)', () => askAgy(`Explain the "${tg.a}" part${tg.b ? ` of ${TOPIC[tg.b].name}` : ''} from notes.md, exam-style, with one short solved example.`)],
      ['quiz', 'Quiz me on this section (agy)', () => askAgy(`Quiz me on "${tg.a}"${tg.b ? ` (${TOPIC[tg.b].name})` : ''}: 3 questions, ONE at a time, wait for my answer and grade it with the ideal exam answer.`)]]
    if (tg.b) items.push('-', ...ctxTopicItems(TOPIC[tg.b]).filter((x) => x[0] === 'teach' || x[0] === 'pen'))
  } else return null
  return { head, items, lv }
}
let ctxFns = []
function ctxClose() { const m = $('#ctx'); if (m && !m.hidden) { m.hidden = true; ctxFns = [] } }
function ctxOpen(menu, x, y, fromKey) {
  let m = $('#ctx')
  if (!m) { m = document.createElement('div'); m.id = 'ctx'; m.className = 'ctx-menu'; m.setAttribute('role', 'menu'); document.body.append(m) }
  ctxFns = []
  if (STATIC) menu.items = menu.items.filter((it) => it === '-' || !/\(agy\)/.test(it[1])).filter((it, i, a) => it !== '-' || (i > 0 && a[i - 1] !== '-' && i < a.length - 1))
  m.innerHTML = `<div class="ctx-h">${menu.head}</div>` + menu.items.map((it) => {
    if (it === '-') return '<div class="ctx-sep" role="separator"></div>'
    ctxFns.push(it[2]); return `<button type="button" role="menuitem" data-ctx-i="${ctxFns.length - 1}">${ico(it[0])}<span>${esc(it[1])}</span></button>`
  }).join('') + (menu.lv ? `<div class="ctx-sep" role="separator"></div><div class="ctx-lv"><span class="small muted">Readiness</span>${lvSeg(menu.lv)}</div>` : '')
  m.hidden = false
  const r = m.getBoundingClientRect(), pad = 8
  m.style.left = Math.max(pad, Math.min(x, innerWidth - r.width - pad)) + 'px'
  m.style.top = Math.max(pad, y + r.height > innerHeight - pad ? y - r.height : y) + 'px'
  if (fromKey) m.querySelector('[role=menuitem]')?.focus()
}
document.addEventListener('contextmenu', (e) => {
  const el = e.target
  if (el.closest('#ctx')) { e.preventDefault(); return }
  if (el.closest('input, textarea, select, [contenteditable], .dock, dialog')) return ctxClose()
  const sel = String(getSelection() || '').replace(/\s+/g, ' ').trim()
  const tg = ctxTarget(el), menu = sel && sel.length < 400 && getSelection().containsNode(el, true) ? ctxBuild(null, sel) : tg && ctxBuild(tg)
  if (!menu) return ctxClose() // nothing we know: keep the browser's own menu
  e.preventDefault()
  const fromKey = e.clientX === 0 && e.clientY === 0, b = el.getBoundingClientRect()
  ctxOpen(menu, fromKey ? b.left + 8 : e.clientX, fromKey ? b.bottom + 4 : e.clientY, fromKey)
})
document.addEventListener('pointerdown', (e) => { if (!e.target.closest('#ctx')) ctxClose() }, true)
document.addEventListener('click', (e) => {
  const m = $('#ctx'); if (!m || m.hidden) return
  const b = e.target.closest('[data-ctx-i]')
  if (b) { const fn = ctxFns[+b.dataset.ctxI]; ctxClose(); fn?.(); return }
  if (e.target.closest('#ctx [data-act="lvl"]')) { setTimeout(ctxClose, 0); return }
  if (!e.target.closest('#ctx')) ctxClose()
}, true)
document.addEventListener('keydown', (e) => {
  const m = $('#ctx'); if (!m || m.hidden) return
  if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); ctxClose(); return }
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault(); const bs = [...m.querySelectorAll('[role=menuitem]')], i = bs.indexOf(document.activeElement)
    bs[(i + (e.key === 'ArrowDown' ? 1 : -1) + bs.length) % bs.length]?.focus()
  }
}, true)
for (const ev of ['scroll', 'resize', 'hashchange', 'blur']) addEventListener(ev, ctxClose, ev === 'scroll' ? { capture: true, passive: true } : undefined)

// keep the colour layer under the editor in step with its text and scroll
function paintEditor() {
  const ta = $('#editor'), pre = $('#code-hl'); if (!ta || !pre) return
  pre.innerHTML = hl(ta.value + '\n', cv.lang); pre.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft
}
document.addEventListener('scroll', (e) => {
  if (e.target.id === 'editor') { const pre = $('#code-hl'); if (pre) { pre.scrollTop = e.target.scrollTop; pre.scrollLeft = e.target.scrollLeft } }
}, true)

// ───────── quick search ( / or ⌘K ) ─────────
const snorm = (s) => String(s).toLowerCase().replace(/[^\p{L}\p{N}]/gu, ' ')
const mdPlain = (s) => String(s).replace(/\$+([^$]*)\$+/g, ' $1 ').replace(/\\[a-zA-Z]+/g, ' ').replace(/[*_`{}]/g, '')
let SIDX = null, sres = [], sAt = 0, pendingJump = null
function htmlPlain(html) {
  const d = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html').body.firstChild
  d.querySelectorAll('.katex').forEach((k) => {
    const m = k.querySelector('.katex-mathml'); m?.querySelector('annotation')?.remove()
    const leaves = m ? [...m.querySelectorAll('mi,mn,mo,mtext')].map((x) => x.textContent.trim()).filter(Boolean) : []
    k.replaceWith(` ${leaves.join(' ').replace(/([(\[{]) /g, '$1').replace(/ ([)\]},])/g, '$1')} `)
  })
  return d
}
const squash = (s) => s.replace(/\s+/g, ' ').trim()
// extra words so symbol-heavy titles can be typed: "delta inverse", "rk4", "gs"
const ALIAS = [[/Δ/, 'delta forward difference'], [/∇/, 'nabla backward difference'], [/[ΕE] ?(?:operator|=)|shift/i, 'shift operator E'], [/Runge/i, 'rk rk4'], [/Gauss-Seidel/i, 'gs'], [/Newton-Raphson/i, 'nr'], [/Regula/i, 'rf false position'], [/⁻¹|inverse/i, 'inverse'], [/Simpson/i, '1/3 3/8'], [/least squares/i, 'curve fitting lsm']]
const alias = (t) => ' ' + ALIAS.filter(([re]) => re.test(t)).map(([, w]) => w).join(' ')
function buildIndex() {
  const E = []
  const add = (kind, title, sub, text, href, jump) => E.push({ kind, title, sub, text: squash(text), href, jump, nt: snorm(title + alias(title)), nb: snorm(squash(text)) })
  for (const t of TOPICS) if (t.unit) add('Topic', t.name, `Unit ${t.unit} · ${t.freq}`, `${SHORT[t.id] || ''} ${UNITS[t.unit]}`, `#notes/${t.id}`)
  if (NOTES) {
    for (const [pid, P] of Object.entries(NOTES.pages)) {
      if (pid.startsWith('pyq-')) continue
      const root = htmlPlain(P.html), label = TOPIC[pid] ? SHORT[pid] : pageShort(pid)
      let cur = null
      for (const el of root.children) {
        if (el.tagName === 'H3' && el.id) {
          cur = { title: squash(el.textContent.replace(/^[\d.★✎\s]+(?=\p{L})/u, '')), id: el.id, text: '' }
          add('Notes', cur.title, label, '', `#notes/${el.id}`); cur.e = E[E.length - 1]
        } else if (cur) { cur.e.text += ' ' + el.textContent }
        else if (pid === 'start') { /* plan page: one entry */ }
      }
      if (pid === 'start') add('Notes', P.title, 'Start here', root.textContent, '#notes/start')
    }
    for (const e of E) if (e.kind === 'Notes') { e.text = squash(e.text); e.nb = snorm(e.text) }
    for (const [pid, year] of [['pyq-2324', '2023-24'], ['pyq-2425', '2024-25'], ['pyq-2526', '2025-26']])
      for (const [src, html] of Object.entries(NOTES.pyq[year] || {})) {
        const t = htmlPlain(html).textContent, q = squash(t.replace(src, '')).slice(0, 110)
        add('Solved paper', `${year} ${src}`, q, t, `#notes/${pid}`, src)
      }
  }
  for (const p of PROGS || []) add('Program', p.title, `Code · Unit ${p.unit}`, `${p.hint || ''} ${p.pyq || ''} ${p.id.replace(/_/g, ' ')} program code c c++ cpp python kotlin`, `#code/${p.id}`)
  for (const [tid, list] of Object.entries(PYQS)) for (const [src, q] of list)
    if (NOTES && !pyqSolution(src)) add('Question', q, `${src} · ${SHORT[tid] || ''}`, '', `#notes/${tid}`)
  for (const [, u, q, a] of CARDS) add('2-mark', mdPlain(q), `Unit ${u} · 2-mark answer`, mdPlain(a), `#notes/u${u}-2m`)
  return E
}
const KIND_W = { Topic: 8, Program: 5, Notes: 4, '2-mark': 3, 'Solved paper': 2, Question: 2 }
const tokRe = (t) => t.length < 2 ? new RegExp(`(?:^| )${t}(?= |$)`, 'g') : null
function findTok(hay, t, from = 0) {
  const re = tokRe(t); if (!re) return hay.indexOf(t, from)
  re.lastIndex = from; const m = re.exec(hay); return m ? m.index + (m[0].length - t.length) : -1
}
function searchIdx(q) {
  const toks = snorm(q).split(' ').filter(Boolean)
  if (!toks.length) return SIDX.filter((e) => e.kind === 'Topic')
  const phrase = toks.join(' '), out = []
  for (const e of SIDX) {
    let s = 0
    for (const t of toks) {
      const ti = findTok(e.nt, t)
      if (ti >= 0) s += (ti === 0 || e.nt[ti - 1] === ' ') ? 14 : 8
      else if (findTok(e.nb, t) >= 0) s += 1
      else { s = -1; break }
    }
    if (s < 0) continue
    if (toks.length > 1) { if (e.nt.includes(phrase)) s += 12; else if (e.nb.includes(phrase)) s += 5 }
    out.push([s + KIND_W[e.kind], e])
  }
  return out.sort((a, b) => b[0] - a[0]).slice(0, 40).map((x) => x[1])
}
// wrap query words in <mark> (positions line up because snorm() keeps length)
function hiText(s, toks) {
  const n = snorm(s), on = new Array(s.length).fill(false)
  for (const t of toks) { let i = 0; while ((i = findTok(n, t, i)) >= 0) { on.fill(true, i, i + t.length); i += t.length } }
  let out = '', open = false
  for (let i = 0; i < s.length; i++) { if (on[i] !== open) { out += on[i] ? '<mark>' : '</mark>'; open = on[i] } out += esc(s[i]) }
  return out + (open ? '</mark>' : '')
}
function snippet(e, toks) {
  if (!toks.length || !e.text) return ''
  const ph = toks.length > 1 ? e.nb.indexOf(toks.join(' ')) : -1
  let i = ph; if (i < 0) for (const t of toks) { const j = findTok(e.nb, t); if (j >= 0 && (i < 0 || j < i)) i = j }
  if (i < 0) return ''
  const a = Math.max(0, i - 50), b = Math.min(e.text.length, i + 110)
  return (a ? '…' : '') + hiText(e.text.slice(a, b), toks) + (b < e.text.length ? '…' : '')
}
function paintSearch() {
  const q = $('#sq').value, toks = snorm(q).split(' ').filter(Boolean)
  sres = SIDX ? searchIdx(q) : []; sAt = Math.min(sAt, Math.max(0, sres.length - 1))
  $('#sres').innerHTML = !SIDX ? '<li class="s-empty">Loading…</li>' : sres.length ? sres.map((e, i) =>
    `<li role="option" id="sr-${i}" aria-selected="${i === sAt}"><a href="${e.href}" data-si="${i}" tabindex="-1">
      <span class="s-kind k-${snorm(e.kind).replace(/ /g, '')}">${esc(e.kind)}</span>
      <span class="s-main"><span class="s-title">${hiText(e.title, toks)}</span><span class="s-sub">${esc(e.sub)}</span>${snippet(e, toks) ? `<span class="s-snip">${snippet(e, toks)}</span>` : ''}</span></a></li>`).join('')
    : `<li class="s-empty">Nothing for “${esc(q)}”. Try fewer words${STATIC ? '' : ', or <button type="button" class="btn sm" data-act="s-ask">ask agy</button>'}.</li>`
  $('#sq').setAttribute('aria-activedescendant', sres.length ? `sr-${sAt}` : '')
  $('#sres-count').textContent = SIDX && toks.length ? `${sres.length}${sres.length === 40 ? '+' : ''} results` : 'Topics'
}
function moveSearch(d) {
  if (!sres.length) return
  sAt = (sAt + d + sres.length) % sres.length
  $$('#sres [role=option]').forEach((li, i) => li.setAttribute('aria-selected', i === sAt))
  $('#sq').setAttribute('aria-activedescendant', `sr-${sAt}`)
  $(`#sr-${sAt}`)?.scrollIntoView({ block: 'nearest' })
}
async function openSearch() {
  const dlg = $('#search'); if (dlg.open) { $('#sq').select(); return }
  dlg.showModal(); $('#sq').select(); sAt = 0; paintSearch()
  if (!SIDX) { await Promise.all([loadNotes(), loadProgs()]); SIDX = buildIndex(); paintSearch() }
}
function goSearch(i) {
  const e = sres[i]; if (!e) return
  $('#search').close(); pendingJump = e.jump || null
  if (location.hash === e.href) render(); else location.hash = e.href
}
// after a render: jump to a solved-paper block by its label, and flash whatever we landed on
function applyJump(at) {
  let el = at
  if (pendingJump) { el = $$('.notes .ex .src').find((s) => s.textContent.replace(/\s+/g, ' ').trim() === pendingJump)?.closest('.ex'); pendingJump = null; el?.scrollIntoView() }
  if (el && el.tagName !== 'SECTION') { el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash') }
}
$('#search-btn').addEventListener('click', openSearch)
$('#sq').addEventListener('input', () => { sAt = 0; paintSearch(); $('#sres').scrollTop = 0 })
$('#sq').addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') { e.preventDefault(); moveSearch(1) }
  else if (e.key === 'ArrowUp') { e.preventDefault(); moveSearch(-1) }
  else if (e.key === 'Enter') { e.preventDefault(); goSearch(sAt) }
})
$('#sres').addEventListener('click', (e) => {
  const a = e.target.closest('a[data-si]'); if (a && !e.metaKey && !e.ctrlKey) { e.preventDefault(); goSearch(+a.dataset.si) }
  if (e.target.closest('[data-act="s-ask"]')) { e.stopPropagation(); const q = $('#sq').value; $('#search').close(); askAgy(`Explain briefly, exam-style: ${q}`) }
})
$('#search').addEventListener('click', (e) => { if (e.target.id === 'search') $('#search').close() })

// theme
function applyTheme() {
  if (S.theme === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = S.theme
  $('#theme-btn').textContent = { auto: '◐', light: '☀', dark: '☾' }[S.theme] || '◐'
  $('#theme-btn').title = `Theme: ${S.theme}`
}
// open on phone: QR for this Mac's Wi-Fi address (only shown on the Mac itself)
if (['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) $('#phone-btn').hidden = false
$('#phone-btn').addEventListener('click', async () => {
  const dlg = $('#phone'), qr = $('#phone-qr'), url = $('#phone-url'), alt = $('#phone-alt')
  qr.innerHTML = '<p class="muted">Loading…</p>'; url.textContent = ''; alt.hidden = true; $('#phone-copy').hidden = true
  dlg.showModal()
  let info
  try { info = await (await fetch('/api/lan')).json() } catch { qr.innerHTML = '<p>Couldn\'t reach the server.</p>'; return }
  if (!info.enabled) { qr.innerHTML = '<p>Phone access is turned off (the server was started with <code>LAN=0</code>). Restart it without that to use your phone.</p>'; return }
  if (!info.urls?.length) { qr.innerHTML = '<p>This Mac isn\'t on a Wi‑Fi or network right now. Connect it, then try again.</p>'; return }
  const show = (u) => { qr.innerHTML = u.svg; qr.firstElementChild.setAttribute('aria-label', 'QR code for ' + u.ip); qr.firstElementChild.setAttribute('role', 'img'); url.textContent = `http://${u.ip}:${info.port}`; $('#phone-copy').hidden = false; $('#phone-copy').onclick = () => navigator.clipboard.writeText(u.url).then(() => toast('Link copied (it includes the private key)')) }
  show(info.urls[0])
  if (info.urls.length > 1) {
    alt.hidden = false
    alt.innerHTML = 'Other networks: ' + info.urls.map((u, i) => `<button class="btn sm ghost" type="button" data-i="${i}">${u.ip} (${u.name})</button>`).join(' ')
    alt.onclick = (e) => { const b = e.target.closest('[data-i]'); if (b) show(info.urls[+b.dataset.i]) }
  }
})
$('#phone').addEventListener('click', (e) => { if (e.target === e.currentTarget) e.currentTarget.close() })
$('#theme-btn').addEventListener('click', () => { S.theme = { auto: 'light', light: 'dark', dark: 'auto' }[S.theme] || 'auto'; save(); applyTheme() })

// ───────── chat dock ─────────
// Chats sync like progress: each one lives in S.chats[id] (sent as its own patch). Which chat is open stays per device.
let threads = []
let curId = lsGet('m3.cur', null)
let busy = false, ctrl = null, warmed = new Set(), busyTh = null
const chatOut = (t) => JSON.parse(JSON.stringify(t))
function saveThreads() {
  threads = threads.slice(0, 30)
  S.chats = Object.fromEntries(threads.filter((t) => t.msgs.length).map((t) => [t.id, chatOut(t)]))   // empty "New chat"s stay local
  lsSet('m3.cur', curId); save()
}
function loadThreads() {
  const old = lsGet('m3.threads', null)                        // chats saved in this browser before sync: move them in once
  if (Array.isArray(old) && old.length) {
    S.chats = isObj(S.chats) ? S.chats : {}
    old.forEach((t, i) => { if (t?.id && t.msgs?.length && !S.chats[t.id]) S.chats[t.id] = { ...t, at: t.at || Date.now() - 1000 * (i + 1) } })
    save()
  }
  lsSet('m3.threads', null)
  syncThreads()
}
// S.chats → threads, keeping the same objects (a reply may be streaming into one of them)
function syncThreads() {
  const remote = isObj(S.chats) ? S.chats : {}, byId = new Map(threads.map((t) => [t.id, t]))
  const next = Object.values(remote).filter((r) => isObj(r) && r.id && Array.isArray(r.msgs)).map((r) => {
    const t = byId.get(r.id); if (!t) return structuredClone(r)
    if (t !== busyTh) { for (const k of Object.keys(t)) if (!(k in r)) delete t[k]; Object.assign(t, structuredClone(r)) }
    return t
  })
  for (const t of threads) if (!remote[t.id] && (!t.msgs.length || t === busyTh)) next.push(t)   // local-only: empty or answering now
  threads = next.sort((a, b) => (b.at || 0) - (a.at || 0))
}
function curThread() {
  let t = threads.find((x) => x.id === curId)
  if (!t) { t = { id: uid(), title: 'New chat', conversationId: null, msgs: [], at: Date.now() }; threads.unshift(t); curId = t.id; saveThreads() }
  return t
}
function newThread() {
  if (busy) return toast('Wait for the answer or press Stop')
  const t = { id: uid(), title: 'New chat', conversationId: null, msgs: [], at: Date.now() }
  threads.unshift(t); curId = t.id; saveThreads(); renderThreads(); renderMsgs(); warm(); $('#prompt').focus()
}
function deleteThread() {
  if (busy) return toast('Wait for the answer or press Stop')
  const i = threads.findIndex((x) => x.id === curId); if (i < 0) return
  const th = threads[i]
  if (!th.msgs.length && threads.length === 1) return toast('Nothing to delete')
  threads.splice(i, 1); warmed.delete(th.id); editing = -1
  fetch('/api/chat/stop', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ threadId: th.id }) }).catch(() => {})
  curId = threads[Math.min(i, threads.length - 1)]?.id ?? null
  saveThreads(); renderThreads(); renderMsgs()
  const filler = threads.length === 1 && !threads[0].msgs.length ? threads[0].id : null // made by curThread() when the last chat went
  toast(`Deleted “${th.title.slice(0, 40)}”.`, { label: 'Undo', fn: () => {
    if (threads.includes(th)) return
    threads = threads.filter((x) => x.id !== filler || x.msgs.length)
    threads.splice(Math.min(i, threads.length), 0, th); curId = th.id; saveThreads(); renderThreads(); renderMsgs(); toast('Chat restored')
  } })
}
// ── edit / rewind / retry / fork ──
// agy can't branch a live conversation, so a changed history starts a fresh agy conversation
// and the kept messages are sent with the next question (see historyPrefix).
let editing = -1
function resetContext(th) {
  th.conversationId = null; th.replay = th.msgs.length > 0; th.fresh = true; warmed.delete(th.id)
}
const snapshot = (th) => ({ msgs: th.msgs.map((m) => ({ ...m })), conversationId: th.conversationId, replay: th.replay, fresh: true })
function truncate(th, i, verb) {
  const snap = snapshot(th)
  th.msgs = th.msgs.slice(0, i); resetContext(th); saveThreads(); renderMsgs()
  return () => { Object.assign(th, snap); if (!th.replay) warmed.delete(th.id); saveThreads(); if (curId === th.id) renderMsgs(); toast(`${verb} undone`) }
}
function rewindTo(i) {
  if (busy) return toast('Wait for the answer or press Stop')
  const th = curThread(), text = th.msgs[i]?.text || ''
  const undo = truncate(th, i, 'Rewind')
  const ta = $('#prompt'); ta.value = text; autosize(); ta.focus()
  toast('Rewound. Your message is back in the box.', { label: 'Undo', fn: () => { undo(); ta.value = ''; autosize() } })
}
function editSave(i) {
  const v = $('#edit-ta')?.value.trim(); editing = -1
  if (!v) return renderMsgs()
  const th = curThread(); if (v === th.msgs[i].text && i === th.msgs.length - 2) return renderMsgs()
  const undo = truncate(th, i, 'Edit')
  send(v).then(() => toast('Edited and resent.', { label: 'Undo', fn: undo }))
}
function retry(i) {
  if (busy) return toast('Wait for the answer or press Stop')
  const th = curThread(); let u = i; while (u >= 0 && th.msgs[u].role !== 'user') u--
  if (u < 0) return
  const text = th.msgs[u].text; truncate(th, u, 'Retry'); send(text)
}
function forkAt(i) {
  if (busy) return toast('Wait for the answer or press Stop')
  const src = curThread(), msgs = src.msgs.slice(0, i + 1).filter((m) => !m.pending).map((m) => ({ ...m, note: undefined }))
  const t = { id: uid(), title: `⑂ ${src.title.replace(/^⑂ /, '')}`.slice(0, 60), conversationId: null, replay: msgs.length > 0, msgs, at: Date.now() }
  threads.unshift(t); curId = t.id; saveThreads(); renderThreads(); renderMsgs()
  toast(msgs.length ? `Forked with ${msgs.length} message${msgs.length > 1 ? 's' : ''}. The original chat is unchanged.` : 'Forked into an empty chat.')
  $('#prompt').focus()
}
// the kept conversation, sent once with the first question after an edit / rewind / fork
function historyPrefix(msgs) {
  const MAX = 24000, parts = []; let used = 0
  for (let k = msgs.length - 1; k >= 0; k--) {
    const m = msgs[k]; if (!m.text) continue
    let t = m.text; if (t.length > 4000) t = t.slice(0, 4000) + ' …[trimmed]'
    if (used + t.length > MAX) { parts.unshift('…[older messages omitted]'); break }
    used += t.length; parts.unshift(`${m.role === 'user' ? 'STUDENT' : 'YOU (tutor)'}: ${t}`)
  }
  return parts.length ? `[This chat was edited, rewound or forked, so you are picking it up fresh. The conversation so far is below; treat it as what was already said and continue from it. Don't repeat or summarise it.]\n\n${parts.join('\n\n')}\n\n[End of earlier conversation. The student's new message:]\n\n` : ''
}
function renderThreads() {
  curThread()
  $('#thread-sel').innerHTML = threads.map((t) => `<option value="${t.id}" ${t.id === curId ? 'selected' : ''}>${esc(t.title.slice(0, 60))}</option>`).join('')
}
$('#thread-sel').addEventListener('change', (e) => {
  if (busy) { e.target.value = curId; return toast('Wait for the answer or press Stop') }
  curId = e.target.value; editing = -1; saveThreads(); renderMsgs(); warm()
})
// drag the dock's left edge to resize it (width saved; double-click resets)
const DOCK_DEF = 460
const dockMax = () => Math.max(320, innerWidth - 360)
function setDockW(w, keep = true) {
  w = Math.round(Math.min(dockMax(), Math.max(320, w)))
  document.documentElement.style.setProperty('--dock', w + 'px'); $('#dock-grip').setAttribute('aria-valuenow', w)
  if (keep) lsSet('m3.dockW', w)
}
{
  const g = $('#dock-grip'), saved = lsGet('m3.dockW', null)
  if (saved) setDockW(saved, false)
  g.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return
    e.preventDefault(); g.setPointerCapture(e.pointerId); document.body.classList.add('dock-dragging')
    const move = (ev) => setDockW(innerWidth - ev.clientX, false)
    const up = () => { g.removeEventListener('pointermove', move); document.body.classList.remove('dock-dragging'); setDockW(parseInt(getComputedStyle(document.documentElement).getPropertyValue('--dock'))) }
    g.addEventListener('pointermove', move); g.addEventListener('pointerup', up, { once: true }); g.addEventListener('pointercancel', up, { once: true })
  })
  g.addEventListener('dblclick', () => { setDockW(DOCK_DEF); try { localStorage.removeItem('m3.dockW') } catch {} })
  g.addEventListener('keydown', (e) => {
    const cur = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--dock')), step = e.shiftKey ? 80 : 20
    if (e.key === 'ArrowLeft') { e.preventDefault(); setDockW(cur + step) } else if (e.key === 'ArrowRight') { e.preventDefault(); setDockW(cur - step) }
  })
  addEventListener('resize', () => { const cur = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--dock')); if (cur > dockMax()) setDockW(cur, false) })
}
function setFull(on) {
  $('#dock').classList.toggle('full', on)
  const b = $('[data-act=chat-full]'), t = on ? 'Exit full screen (Esc)' : 'Full screen'
  b.title = t; b.setAttribute('aria-label', t); b.setAttribute('aria-pressed', on)
}
// Inside the phone app (phone-app/), agy opens from the app's toolbar and always fills the screen.
const IN_APP = typeof window.M3App === 'object'
if (IN_APP) document.documentElement.classList.add('in-app')
window.m3Agy = (open) => toggleDock(open)
function toggleDock(open) {
  if (STATIC) return
  const d = $('#dock'), show = open ?? d.hidden
  d.hidden = !show; document.body.classList.toggle('dock-open', show)
  if (IN_APP) { setFull(show); document.documentElement.classList.toggle('agy-open', show); try { window.M3App.agy(show) } catch {} }
  if (show) { renderThreads(); renderMsgs(); warm(); if (!IN_APP) setTimeout(() => $('#prompt').focus(), 30) } else { setFull(false); micStop() }
}
function warm() {
  const t = curThread(); if (warmed.has(t.id)) return; warmed.add(t.id)
  fetch('/api/warm', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ threadId: t.id, conversationId: t.conversationId, model: $('#model-sel').value }) }).catch(() => {})
}
function msgHtml(m, i) {
  if (m.role === 'user') {
    if (editing === i) return `<div class="msg user editing" data-i="${i}"><textarea class="edit-ta" id="edit-ta" rows="3" aria-label="Edit your message">${esc(m.text)}</textarea>
      <div class="msg-acts show"><span class="hint">Enter to resend · Esc to cancel</span><button class="btn sm" type="button" data-act="m-edit-cancel">Cancel</button><button class="btn sm primary" type="button" data-act="m-edit-save" data-i="${i}">Save &amp; resend</button></div></div>`
    return `<div class="msg user" data-i="${i}"><div class="ububble">${esc(m.text)}</div>
      <div class="msg-acts"><button class="btn sm ghost" type="button" data-act="m-edit" data-i="${i}" title="Edit and resend (drops the replies after it)">Edit</button><button class="btn sm ghost" type="button" data-act="m-rewind" data-i="${i}" title="Remove this message and everything after it">Rewind</button><button class="btn sm ghost" type="button" data-act="m-fork" data-i="${i - 1}" title="New chat with only the messages before this one">Fork</button></div></div>`
  }
  const tools = m.tools?.length ? `<div class="tools"><details><summary>${m.pending ? 'working · ' : ''}${m.tools.length} step${m.tools.length > 1 ? 's' : ''}: ${esc(m.tools[m.tools.length - 1])}</summary>${m.tools.map((x) => `<div>· ${esc(x)}</div>`).join('')}</details></div>` : ''
  const body = m.text ? `<div class="md">${renderMd(m.text)}</div>` : m.pending ? '<div class="typing" aria-label="agy is thinking"><i></i><i></i><i></i></div>' : ''
  const meta = !m.pending ? `<div class="meta">${m.secs ? `${m.secs}s` : ''}${m.text ? `<button class="btn sm ghost" type="button" data-act="copy-msg" data-i="${i}">copy</button>` : ''}<button class="btn sm ghost" type="button" data-act="m-retry" data-i="${i}" title="Ask the same question again">retry</button><button class="btn sm ghost" type="button" data-act="m-fork" data-i="${i}" title="New chat that branches from this answer">fork</button></div>` : ''
  return `<div class="msg agy" data-i="${i}">${m.note ? `<div class="branch-note">${esc(m.note)}</div>` : ''}${tools}${body}${m.err ? `<div class="error">${esc(m.err)}</div>` : ''}${meta}</div>`
}
function renderMsgs() {
  const t = curThread(), box = $('#msgs')
  box.innerHTML = t.msgs.length ? t.msgs.map(msgHtml).join('') : `<div class="empty-chat"><p><b>agy</b> has your full notes, all 3 solved end-sem papers, the CT-2 papers, sir’s PDFs and the reference programs.</p>
    <p>Try: “Solve 2024-25 Q6”, “Explain Liebmann in 4 lines”, “Quiz me on Unit 3”, or paste your working to get it checked.</p></div>`
  box.scrollTop = box.scrollHeight
}
let raf = 0
function scheduleLast() {
  if (raf) return
  raf = requestAnimationFrame(() => {
    raf = 0
    const t = curThread(), i = t.msgs.length - 1, el = $(`#msgs .msg.agy[data-i="${i}"]`), box = $('#msgs')
    if (!el) return renderMsgs()
    const stick = box.scrollHeight - box.scrollTop - box.clientHeight < 80
    const open = el.querySelector('details')?.open
    el.outerHTML = msgHtml(t.msgs[i], i)
    if (open) $(`#msgs .msg.agy[data-i="${i}"] details`)?.setAttribute('open', '')
    if (stick) box.scrollTop = box.scrollHeight
  })
}
function setBusy(b) {
  busy = b; $('#send-btn').hidden = b; $('#stop-btn').hidden = !b
}
function autosize() { const ta = $('#prompt'); ta.style.height = 'auto'; ta.style.height = Math.min(200, ta.scrollHeight) + 'px' }
$('#composer').addEventListener('submit', (e) => {
  e.preventDefault(); micStop(); const ta = $('#prompt'), v = ta.value.trim(); if (!v || busy) return
  ta.value = ''; autosize(); send(v)
})
function askAgy(text) {
  if (STATIC) return
  toggleDock(true)
  if (busy) { const ta = $('#prompt'); ta.value = text; autosize(); toast('agy is still answering. Your question is in the box.'); return }
  send(text)
}
async function send(text) {
  if (busy) return
  const th = curThread(), prefix = th.replay ? historyPrefix(th.msgs) : '', fresh = !!th.fresh
  editing = -1; busyTh = th; th.at = Date.now()
  th.msgs.push({ role: 'user', text })
  if (th.title === 'New chat') th.title = text.replace(/\s+/g, ' ').slice(0, 60)
  const m = { role: 'agy', text: '', tools: [], pending: true }
  th.msgs.push(m)
  threads = [th, ...threads.filter((x) => x !== th)]
  saveThreads(); renderThreads(); renderMsgs(); setBusy(true)
  const t0 = performance.now()
  ctrl = new AbortController()
  try {
    const r = await fetch('/api/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, signal: ctrl.signal,
      body: JSON.stringify({ threadId: th.id, text: prefix + text, fresh, conversationId: th.conversationId || undefined, model: $('#model-sel').value }) })
    if (!r.ok) { const j = await r.json().catch(() => ({})); throw new Error(j.error || `HTTP ${r.status}`) }
    const rd = r.body.getReader(), dec = new TextDecoder(); let buf = ''
    const handle = (ev) => {
      if (ev.type === 'delta') { m.text += ev.text; scheduleLast() }
      else if (ev.type === 'tool') { m.tools.push(ev.detail ? `${ev.name}: ${ev.detail}` : ev.name); scheduleLast() }
      else if (ev.type === 'done') { if (ev.conversationId) th.conversationId = ev.conversationId; th.replay = false; th.fresh = false }
      else if (ev.type === 'error') m.err = ev.message
    }
    for (;;) {
      const { value, done } = await rd.read(); if (done) break
      buf += dec.decode(value, { stream: true }); let i
      while ((i = buf.indexOf('\n')) >= 0) { const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1); if (line) try { handle(JSON.parse(line)) } catch {} }
    }
    if (buf.trim()) try { handle(JSON.parse(buf)) } catch {}
  } catch (e) {
    if (e.name === 'AbortError') m.err = 'Stopped.'
    else m.err = `${e.message}. Is the server running? (start.command)`
  } finally {
    m.pending = false; m.secs = ((performance.now() - t0) / 1000).toFixed(1); ctrl = null; busyTh = null
    saveThreads(); setBusy(false); if (curId === th.id) { cancelAnimationFrame(raf); raf = 0; renderMsgs() }
  }
}
async function stopChat() {
  const th = curThread()
  await fetch('/api/chat/stop', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ threadId: th.id }) }).catch(() => {})
  ctrl?.abort(); warmed.delete(th.id)
}
// ── voice to text ──
// Two engines: on-device Whisper (server runs whisper.cpp; text appears when you stop) and
// the browser's Web Speech API (live words; Chrome sends audio to Google). Toggle remembers the choice.
const SR = window.SpeechRecognition || window.webkitSpeechRecognition
const voice = { local: false, browser: !!SR, mode: lsGet('m3.voice', 'local'), rec: null, mrec: null, busy: false, timer: 0 }
const voiceMode = () => (voice.mode === 'local' && voice.local) || !voice.browser ? 'local' : 'browser'
function paintMic(state) {
  const btn = $('#mic-btn'), more = $('#voice-menu-btn'), m = voiceMode()
  $('#mic-group').hidden = !(voice.local || voice.browser); more.hidden = !(voice.local && voice.browser)
  $('#mic-group').classList.toggle('split', !more.hidden)
  more.disabled = state !== 'idle'
  for (const it of $$('#voice-menu [data-voice]')) it.setAttribute('aria-checked', String(it.dataset.voice === m))
  btn.classList.toggle('rec', state === 'rec'); btn.classList.toggle('busy', state === 'busy')
  btn.setAttribute('aria-pressed', String(state === 'rec'))
  btn.title = state === 'rec' ? 'Listening… click to stop' : state === 'busy' ? 'Transcribing…' : `Speak your question (${m === 'local' ? 'on-device Whisper' : 'browser speech'})`
}
function insertSpoken(base, said) { const ta = $('#prompt'); ta.value = (base ? base + ' ' : '') + said; autosize(); ta.scrollTop = ta.scrollHeight }
function micStop() { try { voice.rec?.stop() } catch {} try { if (voice.mrec?.state === 'recording') voice.mrec.stop() } catch {} }
function micToggle() {
  if (voice.busy) return
  if (voice.rec || voice.mrec) return micStop()
  voiceMode() === 'local' ? localStart() : browserStart()
}
function browserStart() {
  const ta = $('#prompt'), base = ta.value.replace(/\s+$/, '')
  let finalText = ''
  const rec = voice.rec = new SR(); rec.lang = lsGet('m3.voiceLang', 'en-IN'); rec.continuous = true; rec.interimResults = true
  rec.onresult = (e) => {
    let interim = ''
    for (let k = e.resultIndex; k < e.results.length; k++) { const r = e.results[k]; if (r.isFinal) finalText += r[0].transcript; else interim += r[0].transcript }
    insertSpoken(base, (finalText + interim).replace(/\s+/g, ' ').trim())
  }
  rec.onerror = (e) => {
    const msg = { 'not-allowed': 'Microphone blocked. Allow it in the address bar, then try again.', 'service-not-allowed': 'Microphone blocked. Allow it in the address bar, then try again.',
      network: 'Browser speech needs internet. Switch to on-device.', 'no-speech': 'Didn’t hear anything. Try again.', 'audio-capture': 'No microphone found.' }[e.error]
    if (msg) toast(msg)
  }
  rec.onend = () => { voice.rec = null; paintMic('idle'); ta.focus() }
  try { rec.start() } catch { voice.rec = null; return }
  paintMic('rec')
}
async function localStart() {
  let stream
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true } }) }
  catch (e) { return toast(e.name === 'NotAllowedError' ? 'Microphone blocked. Allow it in the address bar, then try again.' : 'No microphone found.') }
  const chunks = [], t0 = performance.now(), base = $('#prompt').value.replace(/\s+$/, '')
  const mrec = voice.mrec = new MediaRecorder(stream)
  mrec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data) }
  mrec.onstop = async () => {
    clearTimeout(voice.timer); stream.getTracks().forEach((t) => t.stop()); voice.mrec = null
    if (performance.now() - t0 < 400) return paintMic('idle')
    voice.busy = true; paintMic('busy')
    try {
      const wav = await toWav16k(new Blob(chunks, { type: mrec.mimeType }))
      const r = await fetch('/api/stt', { method: 'POST', headers: { 'content-type': 'audio/wav' }, body: wav })
      const j = await r.json().catch(() => ({}))
      if (!r.ok) throw new Error(j.error || `HTTP ${r.status}`)
      if (j.text) insertSpoken(base, j.text); else toast('Didn’t catch anything. Try again.')
    } catch (e) { toast(`Voice failed: ${e.message}`) }
    finally { voice.busy = false; paintMic('idle'); $('#prompt').focus() }
  }
  mrec.start(); paintMic('rec')
  voice.timer = setTimeout(micStop, 120_000)
}
// decode whatever MediaRecorder produced (webm/opus, mp4) → 16 kHz mono 16-bit WAV for whisper.cpp
async function toWav16k(blob) {
  const ac = new AudioContext(), src = await ac.decodeAudioData(await blob.arrayBuffer()); ac.close()
  const off = new OfflineAudioContext(1, Math.max(1, Math.ceil(src.duration * 16000)), 16000), node = off.createBufferSource()
  node.buffer = src; node.connect(off.destination); node.start()
  const pcm = (await off.startRendering()).getChannelData(0), out = new DataView(new ArrayBuffer(44 + pcm.length * 2))
  const str = (o, t) => [...t].forEach((c, k) => out.setUint8(o + k, c.charCodeAt(0)))
  str(0, 'RIFF'); out.setUint32(4, 36 + pcm.length * 2, true); str(8, 'WAVEfmt '); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 1, true)
  out.setUint32(24, 16000, true); out.setUint32(28, 32000, true); out.setUint16(32, 2, true); out.setUint16(34, 16, true); str(36, 'data'); out.setUint32(40, pcm.length * 2, true)
  for (let k = 0; k < pcm.length; k++) out.setInt16(44 + k * 2, Math.max(-1, Math.min(1, pcm[k])) * 0x7fff, true)
  return new Blob([out], { type: 'audio/wav' })
}
// engine picker: ^ next to the mic opens a small menu above it
function voiceMenu(open) {
  const menu = $('#voice-menu'), b = $('#voice-menu-btn'), show = open ?? menu.hidden
  menu.hidden = !show; b.setAttribute('aria-expanded', String(show))
  if (show) (menu.querySelector('[aria-checked="true"]') || menu.querySelector('[data-voice]')).focus()
}
$('#voice-menu-btn').addEventListener('click', (e) => { e.stopPropagation(); voiceMenu() })
$('#voice-menu').addEventListener('click', (e) => {
  const it = e.target.closest('[data-voice]'); if (!it) return
  e.stopPropagation(); voice.mode = it.dataset.voice; lsSet('m3.voice', voice.mode); paintMic('idle'); voiceMenu(false); $('#mic-btn').focus()
})
$('#voice-menu').addEventListener('keydown', (e) => {
  const items = $$('#voice-menu [data-voice]'), i = items.indexOf(document.activeElement)
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); items[(i + (e.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length].focus() }
  else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); voiceMenu(false); $('#voice-menu-btn').focus() }
  else if (e.key === 'Tab') voiceMenu(false)
})
document.addEventListener('click', (e) => { if (!$('#voice-menu').hidden && !e.target.closest('#mic-group')) voiceMenu(false) })
paintMic('idle')
if (!STATIC) fetch('/api/stt').then((r) => r.json()).then((j) => { voice.local = !!j.ok; paintMic('idle') }).catch(() => {})
async function loadModels() {
  if (STATIC) return
  try {
    const { models } = await (await fetch('/api/models')).json()
    const sel = $('#model-sel'), saved = lsGet('m3.model', '')
    sel.innerHTML = '<option value="">Default model</option>' + (models || []).map((m) => `<option value="${esc(m.id)}">${esc(m.label || m.id)}</option>`).join('')
    sel.value = (models || []).some((m) => m.id === saved) ? saved : ''
  } catch {}
}
$('#model-sel').addEventListener('change', (e) => { lsSet('m3.model', e.target.value); warmed.clear() })
$('#chips').innerHTML = QUICK_PROMPTS.map(([l, q]) => `<button class="btn sm" type="button" data-act="qp" data-q="${esc(q)}">${esc(l)}</button>`).join('')

// ───────── boot ─────────
await loadState()
loadThreads()
applyTheme()
render()
startSync()
loadModels()
loadProgs().then(() => { const v = route().v; if (v === 'code' || v === 'check' || v === 'notes' || v === 'dash') render() })
loadNotes().then(() => { if (route().v === 'notes') render() })
setInterval(tickTop, 30000)
setInterval(() => { if (route().v === 'dash' || route().v === 'plan') { const a = document.activeElement; if (!a || !a.matches('input')) render() } }, 5 * 60000)
