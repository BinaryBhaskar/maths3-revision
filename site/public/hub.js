// Sem-3 hub: exam timeline + one page per subject (Learn · Visualize · PYQs · Revise), built from the Markdown
// files in /content/<subject>/. Progress lives in the same state as the Maths page (key "hub"), so it syncs
// through the local server like everything else; the hosted copy keeps it in this browser only.
import { esc, hl, renderMd, mdc } from './md.js'
import { SIMS, simParams } from './sims.js'
import './sims2.js'

const STATIC = !!window.M3_STATIC
if (STATIC) document.documentElement.classList.add('static')
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)]
const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v) } catch { return d } }
const lsSet = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)) } catch {} }

// ───────── subjects ─────────
const SUBJ = [
  { id: 'maths', name: 'Maths', full: 'Engineering Mathematics-III', date: '2026-12-03', href: '/maths.html' },
  { id: 'dsa', name: 'DSA', full: 'Data Structures & Algorithms', date: '2026-12-08', files: ['notes-u1-3.md', 'notes-u4-5.md'],
    sims: ['sort', 'search', 'address', 'expr', 'stack', 'queue', 'list', 'bst', 'traverse', 'avl', 'heap', 'graph'] },
  { id: 'de', name: 'DE', full: 'Digital Electronics', date: '2026-12-11', sims: ['logic', 'kmap', 'adder', 'comb', 'flipflop', 'shiftreg', 'counter', 'adc', 'dac', 'numsys', 'hamming'] },
  { id: 'oop', name: 'OOP', full: 'Object-Oriented Programming with C++', date: '2026-12-16', sims: [] },
  { id: 'coa', name: 'COA', full: 'Computer Organization & Architecture', date: '2026-12-21', sims: ['booth', 'divide', 'ieee754', 'cache', 'pipeline'] },
  { id: 'dc', name: 'DC', full: 'Data Communication', date: '2026-12-24', sims: ['linecode', 'crc', 'hamming', 'capacity'] },
]
const EXAM_TIME = '10:00'
const examAt = (s) => new Date(`${s.date}T${EXAM_TIME}:00+05:30`)
const LV = ['New', 'Read', 'Can explain', 'Exam-ready']
const LV_LONG = ['Not started', 'Read it once', 'Can explain it', 'Can write it in the exam']
const fmtDate = (s, o = { weekday: 'short', day: 'numeric', month: 'short' }) => examAt(s).toLocaleDateString('en-IN', { ...o, timeZone: 'Asia/Kolkata' })
function until(t) {
  const ms = t - Date.now(); if (ms <= 0) return ''
  const d = Math.floor(ms / 864e5), h = Math.floor((ms % 864e5) / 36e5), m = Math.floor((ms % 36e5) / 6e4)
  return d ? `${d}d ${h}h` : h ? `${h}h ${m}m` : `${m}m`
}
const nextExam = () => SUBJ.find((s) => examAt(s) > Date.now() - 3 * 36e5)

// ───────── state + sync (same protocol as app.js) ─────────
const DEFAULT = { theme: 'light', savedAt: 0 }
let S = structuredClone(DEFAULT)
const NOSYNC = new Set(['theme', 'savedAt'])
const CLIENT = Math.random().toString(36).slice(2)
let base = {}
const isObj = (x) => x && typeof x === 'object' && !Array.isArray(x)
function diff(a, b, path = [], out = { set: [], del: [] }) {
  for (const k of Object.keys(b)) {
    if (!path.length && NOSYNC.has(k)) continue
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
  const mine = diff(base, S)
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
  base = structuredClone(S)
  const pending = lsGet('m3.pending', null)
  try { await pull(); if (pending && (pending.set?.length || pending.del?.length)) { patch(S, pending); flush() } } catch { base = structuredClone(S) }
}
let saveTimer, sending = false
function save() { lsSet('m3.state', S); if (STATIC) return; clearTimeout(saveTimer); saveTimer = setTimeout(flush, 250) }
async function flush() {
  clearTimeout(saveTimer)
  if (sending) { saveTimer = setTimeout(flush, 250); return }
  const d = diff(base, S)
  if (!d.set.length && !d.del.length) { lsSet('m3.pending', null); return }
  lsSet('m3.pending', d); sending = true
  try {
    const r = await fetch('/api/state/sync', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ client: CLIENT, ...d }) })
    if (!r.ok) throw new Error('sync ' + r.status)
    patch(base, d)
    if (!diff(base, S).set.length && !diff(base, S).del.length) lsSet('m3.pending', null)
  } catch { saveTimer = setTimeout(flush, 4000) } finally { sending = false }
}
async function syncNow() { try { if (await pull()) { paintLevels(); if (!route().subj) render() } } catch {} }
function startSync() {
  if (STATIC) return
  const es = new EventSource('/api/state/events')
  es.onmessage = (e) => { const m = JSON.parse(e.data); if (m.client !== CLIENT) { syncNow(); if (!m.client) flush() } }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { syncNow(); flush() } })
  addEventListener('online', () => { syncNow(); flush() })
}
const lv = (sid, tid) => S.hub?.lv?.[sid]?.[tid] ?? 0
function setLv(sid, tid, l) {
  S.hub ??= {}; S.hub.lv ??= {}; S.hub.lv[sid] ??= {}
  if (l) S.hub.lv[sid][tid] = l; else delete S.hub.lv[sid][tid]
  save(); paintLevels()
}
let toastTimer
function toast(msg) {
  let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t) }
  t.textContent = msg; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true }, 2200)
}

// ───────── content parsing ─────────
// Do next skips the Extra unit and topics marked not taught in class
const taught = (C, t) => t.prio?.rank !== -1 && !C.units.some((u) => u.extra && u.topics.includes(t))
const uLab = (u) => (u.extra ? 'Extra' : `Unit ${u.n}`), uShort = (u) => (u.extra ? 'Extra' : `U${u.n}`)
const isFence = (l) => /^ {0,3}(```|~~~)/.test(l)
function parseRef(s) {
  s = (s || '').trim(); if (!s) return null
  const qi = s.indexOf('?'), name = (qi < 0 ? s : s.slice(0, qi)).trim(), q = {}
  for (const kv of (qi < 0 ? '' : s.slice(qi + 1)).split('&')) {
    if (!kv) continue
    const i = kv.indexOf('='), k = i < 0 ? kv : kv.slice(0, i), v = i < 0 ? '' : kv.slice(i + 1)
    try { q[k.trim()] = decodeURIComponent(v) } catch { q[k.trim()] = v }
  }
  return SIMS[name] ? { name, q } : null
}
const refStr = (r) => r.name + '?' + Object.entries(r.q).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&')
function splitCode(raw) {
  const cpp = raw.match(/```(?:cpp|c\+\+)[^\n]*\n([\s\S]*?)\n?```/), sin = raw.match(/```stdin[^\n]*\n([\s\S]*?)\n?```/)
  let rest = raw; if (cpp) rest = rest.replace(cpp[0], ''); if (sin) rest = rest.replace(sin[0], '')
  return { src: cpp ? cpp[1] : '', stdin: sin ? sin[1] : '', note: rest.trim() }
}
function parseNotes(txt) {
  const units = [], topics = []; let u = null, t = null, sec = 'body', fence = false, intro = ''
  for (const line of txt.split('\n')) {
    const f = isFence(line)
    if (!fence && !f) {
      let m
      if ((m = line.match(/^# Unit\s*(\d+)\s*[|:–—-]\s*(.+)$/i))) { u = { n: +m[1], title: m[2].trim(), topics: [] }; units.push(u); t = null; continue }
      if ((m = line.match(/^# Extra\s*[|:–—-]\s*(.+)$/i))) { u = { n: 'Extra', extra: true, title: m[1].trim(), topics: [] }; units.push(u); t = null; continue }
      if ((m = line.match(/^## (t-[\w-]+)\s*\|\s*([^|]+?)\s*(?:\|\s*sims:\s*(.*))?$/))) {
        if (!u) { u = { n: 0, title: 'Topics', topics: [] }; units.push(u) }
        t = { id: m[1], title: m[2].trim(), sims: (m[3] || '').split(';').map(parseRef).filter(Boolean), body: '', hinglish: '', exam: '', code: [], videos: '', unit: u }
        u.topics.push(t); topics.push(t); sec = 'body'; continue
      }
      if (t && (m = line.match(/^### (Hinglish|Exam answer|Code|Videos)\b\s*(?:\|\s*(.*))?$/i))) {
        const k = m[1].toLowerCase()
        if (k === 'code') { t.code.push({ title: (m[2] || 'Program').trim(), raw: '' }); sec = 'code' } else sec = k === 'hinglish' ? 'hinglish' : k === 'videos' ? 'videos' : 'exam'
        continue
      }
    }
    if (f) fence = !fence
    if (!t) { if (!u) intro += line + '\n'; continue }
    if (sec === 'code') t.code.at(-1).raw += line + '\n'; else t[sec] += line + '\n'
  }
  for (const x of topics) {
    x.code = x.code.map((c) => ({ title: c.title, ...splitCode(c.raw) })).filter((c) => c.src)
    const pr = x.body.match(/^> \*\*Priority:\*\*(.*)$/m)?.[1] || ''
    x.prio = pr ? { rank: /top priority/i.test(pr) ? 3 : /high priority/i.test(pr) ? 2 : /not taught/i.test(pr) ? -1 : /low priority/i.test(pr) ? 0 : 1, marks: +(pr.match(/(\d+) marks/)?.[1] || 0) } : null
    x.videos = x.videos.split('\n').map((l) => l.match(/^\s*-\s*([\w-]{11})\s*\|\s*([^|]+?)\s*(?:\|\s*(.+?))?\s*$/)).filter(Boolean).map((m) => ({ id: m[1], title: m[2], ch: m[3] || '' }))
  }
  return { intro: intro.replace(/^#[^\n]*\n/, '').trim(), units: units.filter((x) => x.topics.length), topics, byId: Object.fromEntries(topics.map((x) => [x.id, x])) }
}
function parsePyqs(txt) {
  const list = []; let q = null, sec = null, fence = false, freq = null
  for (const line of txt.split('\n')) {
    const f = isFence(line)
    if (!fence && !f) {
      let m
      if (/^# Frequency/i.test(line)) { freq = ''; q = null; continue }
      if (freq === null && (m = line.match(/^## (.+)$/)) && m[1].includes('|')) {
        const p = m[1].split('|').map((s) => s.trim())
        const get = (k) => { const x = p.find((y) => y.toLowerCase().startsWith(k)); return x ? x.slice(k.length).trim() : '' }
        q = { id: p[0].replace(/[^\w-]/g, ''), paper: p[1] || '', unit: +(p[2] || '').replace(/\D/g, '') || 0, marks: (p[3] || '').replace(/marks?/i, '').trim(),
          topics: get('topics:').split(/[\s,]+/).filter(Boolean), sim: parseRef(get('sim:')), Q: '', A: '' }
        list.push(q); sec = null; continue
      }
      if (q && /^### Q\b/i.test(line)) { sec = 'Q'; continue }
      if (q && /^### A\b/i.test(line)) { sec = 'A'; continue }
      if (freq === null && /^# /.test(line)) continue
    }
    if (f) fence = !fence
    if (freq !== null) freq += line + '\n'
    else if (q && sec) q[sec] += line + '\n'
  }
  return { list, freq }
}
function parseRevise(txt) {
  const R = { cards: [], cheat: '', quiz: [], diffs: [] }; let sec = null, fence = false, cur = null
  for (const line of txt.split('\n')) {
    const f = isFence(line)
    if (!fence && !f) {
      let m
      if ((m = line.match(/^# (Cards|Cheat|Quiz|Diffs)\b/i))) { sec = m[1].toLowerCase(); cur = null; continue }
      if (sec === 'cards') { if ((m = line.match(/^\s*[-*]\s+(.+?)\s+::\s+(.+)$/))) R.cards.push({ q: m[1], a: m[2] }); continue }
      if (sec === 'quiz') {
        if ((m = line.match(/^## (.+)$/))) { cur = { q: m[1], opts: [], why: '', extra: '' }; R.quiz.push(cur); continue }
        if (cur && (m = line.match(/^\s*[-*]\s+\[( |x|X)\]\s+(.*)$/))) { cur.opts.push({ t: m[2], ok: m[1] !== ' ' }); continue }
        if (cur && (m = line.match(/^>\s?(.*)$/))) { cur.why += (cur.why ? ' ' : '') + m[1]; continue }
      }
      if (sec === 'diffs' && (m = line.match(/^## (.+)$/))) { cur = { t: m[1], body: '' }; R.diffs.push(cur); continue }
    }
    if (f) fence = !fence
    if (sec === 'cheat') R.cheat += line + '\n'
    else if (sec === 'diffs' && cur) cur.body += line + '\n'
    else if (sec === 'quiz' && cur && !cur.opts.length) cur.extra += line + '\n'
  }
  R.quiz = R.quiz.filter((x) => x.opts.length > 1)
  return R
}
const CACHE = {}
const getText = async (p) => { try { const r = await fetch(p, { cache: 'no-cache' }); return r.ok && !/text\/html/.test(r.headers.get('content-type') || '') ? await r.text() : null } catch { return null } }
function loadSubj(id) {
  return CACHE[id] ??= (async () => {
    const s = SUBJ.find((x) => x.id === id)
    const notes = (await Promise.all((s.files || ['notes.md']).map((f) => getText(`/content/${id}/${f}`)))).filter(Boolean)
    const [pyq, rev] = await Promise.all([getText(`/content/${id}/pyqs.md`), getText(`/content/${id}/revise.md`)])
    const N = parseNotes(notes.join('\n'))
    const P = pyq ? parsePyqs(pyq) : null
    const asked = {}
    for (const q of P?.list || []) for (const t of q.topics) (asked[t] ??= []).push(q)
    const ends = [...new Set((P?.list || []).map((q) => q.paper).filter((x) => /^end-sem/i.test(x)))]
    const groups = {}
    for (const t in asked) groups[t] = qGroup(asked[t])
    return { ...N, pyqs: P, rev: rev ? parseRevise(rev) : null, asked, groups, ends }
  })()
}
const ready = (sid, C) => C.topics.length ? C.topics.reduce((a, t) => a + lv(sid, t.id), 0) / (3 * C.topics.length) : 0
const segbar = (sid, C) => `<div class="segbar" data-segbar="${sid}" role="img" aria-label="${Math.round(ready(sid, C) * 100)}% ready">${C.topics.map((t) => `<i class="l${lv(sid, t.id)}" data-dot="${sid}/${t.id}" title="${esc(t.title)}: ${LV_LONG[lv(sid, t.id)]}"></i>`).join('')}</div>`

// ───────── routing ─────────
function route() {
  const h = location.hash.slice(1), qi = h.indexOf('?')
  const parts = (qi < 0 ? h : h.slice(0, qi)).split('/').filter(Boolean).map(decodeURIComponent)
  return { subj: parts[0] || '', a: parts[1] || '', b: parts[2] || '', qs: qi < 0 ? '' : h.slice(qi + 1) }
}
let lastPath = ''
let topicTab = lsGet('s3.topicTab', '')
const topicHas = (C, t, k) => !k || (k === 'viz' && t.sims.length) || (k === 'code' && t.code.length) || (k === 'watch' && t.videos.length) || (k === 'pyq' && (C.asked[t.id] || []).length)
const topicHref = (s, C, t) => { const k = topicHas(C, t, topicTab) ? topicTab : ''; return `#${s.id}/${t.id}${k ? '/' + k : ''}` }
let sideOff = !!lsGet('s3.sideOff', 0)
document.body.classList.toggle('side-collapsed', sideOff)
const isDrawer = () => { const s = $('#side'); return s && getComputedStyle(s).position === 'fixed' }
function paintSideBtn() {
  const b = $('.side-btn'); if (!b) return
  const open = isDrawer() ? document.body.classList.contains('side-open') : !sideOff
  b.setAttribute('aria-expanded', String(open))
  b.title = open ? 'Hide topics sidebar' : 'Show topics sidebar'
}
function toggleSide(show) {
  if (isDrawer()) { document.body.classList.toggle('side-open', show ?? !document.body.classList.contains('side-open')) }
  else { sideOff = show === undefined ? !sideOff : !show; document.body.classList.toggle('side-collapsed', sideOff); lsSet('s3.sideOff', sideOff ? 1 : 0) }
  paintSideBtn()
}
async function render() {
  const r = route(), v = $('#view')
  stopAllSims(); paintTabs(r)
  const s = SUBJ.find((x) => x.id === r.subj && !x.href)
  document.body.dataset.subj = s ? s.id : ''
  document.body.classList.remove('side-open')
  const path = `${r.subj}/${r.a}/${r.b}`
  if (!s) { document.title = 'Sem 3 Sprint'; await renderHome(v) }
  else {
    const C = await loadSubj(s.id)
    const tab = !r.a || r.a === 'map' ? 'dash' : ['viz', 'code', 'pyq', 'map', 'check', 'revise'].includes(r.a) ? r.a : 'learn'
    const t = C.byId[r.a]
    if (t && ['viz', 'code', 'watch', 'pyq'].includes(r.b)) { topicTab = r.b; lsSet('s3.topicTab', topicTab) }
    document.title = t ? `${t.title} · ${s.name} · Sem 3` : `${s.name} · Sem 3`
    v.innerHTML = `<div class="subj">${sideHtml(s, C, r)}<div class="pane">
      <div class="pane-top"><button class="btn sm side-btn" type="button" data-act="side" aria-controls="side" aria-expanded="${!sideOff}">☰ Topics</button>
        <nav class="stabs" aria-label="${esc(s.name)} sections">${[['dash', 'Dashboard', `#${s.id}`], ['learn', 'Topics', `#${s.id}/learn`], ['check', 'Checklist', `#${s.id}/check`], ['pyq', 'PYQs', `#${s.id}/pyq`], ['revise', 'Revise', `#${s.id}/revise`], ...(r.a === 'viz' ? [['viz', 'Visualize', `#${s.id}/viz`]] : []), ...(r.a === 'code' ? [['code', 'All code', `#${s.id}/code`]] : [])]
          .map(([k, l, h]) => `<a href="${h}" ${k === tab ? 'aria-current="page"' : ''}>${l}</a>`).join('')}</nav></div>
      <div class="pane-body">${tab === 'viz' ? vizHtml(s, C, r) : tab === 'code' ? codeTabHtml(s, C, r) : tab === 'map' ? mapHtml(s, C) : tab === 'check' ? checkHtml(s, C) : tab === 'pyq' ? pyqHtml(s, C, r) : tab === 'revise' ? reviseHtml(s, C, r) : tab === 'dash' ? dashHtml(s, C) : t ? topicHtml(s, C, t, r.b) : overviewHtml(s, C)}</div>
    </div></div><div class="side-bg" data-act="side-close"></div>`
    mountSims(v); mountEditors(v); paintSideBtn()
    if (tab === 'pyq') applyPyqFilter()
  }
  if (path !== lastPath) {
    const target = r.a === 'pyq' && r.b ? document.getElementById('q-' + r.b) : r.a === 'code' && r.b ? document.getElementById('code-' + r.b) : r.a === 'map' ? document.getElementById('lines') : null
    if (target) { target.scrollIntoView({ block: 'start' }); const d = $('details', target); if (d) d.open = true } else scrollTo(0, 0)
    $('.side a[aria-current]')?.scrollIntoView({ block: 'nearest' })
  }
  lastPath = path
  paintCtx()
}
addEventListener('hashchange', render)

function paintTabs(r) {
  $('#tabs').innerHTML = SUBJ.map((s) => {
    const done = examAt(s) < Date.now() - 3 * 36e5
    return `<a href="${s.href || '#' + s.id}" ${r.subj === s.id ? 'aria-current="page"' : ''} title="${esc(s.full)} · ${fmtDate(s)}">${esc(s.name)}${done ? ' ✓' : ''}</a>`
  }).join('')
}
function paintCount() {
  const n = nextExam(); $('#top-count').textContent = n ? `${n.name} in ${until(examAt(n)) || 'progress'}` : ''
}
function paintLevels() {
  for (const el of $$('[data-dot]')) { const [sid, tid] = el.dataset.dot.split('/'); const l = lv(sid, tid); el.className = el.className.replace(/\bl[0-3]\b/, 'l' + l); el.title = el.title.replace(/: [^:]*$/, ': ' + LV_LONG[l]) }
  for (const g of $$('[data-lvseg]')) { const [sid, tid] = g.dataset.lvseg.split('/'); const l = lv(sid, tid); for (const b of $$('button', g)) b.setAttribute('aria-pressed', String(+b.dataset.l === l)) }
  for (const el of $$('[data-ready]')) { const C = CACHE_SYNC[el.dataset.ready]; if (C) el.textContent = Math.round(ready(el.dataset.ready, C) * 100) + '%' }
}
const CACHE_SYNC = {}   // parsed content once loaded (for repainting without awaiting)

// ───────── home ─────────
async function renderHome(v) {
  const list = SUBJ.filter((s) => !s.href)
  const all = Object.fromEntries(await Promise.all(list.map(async (s) => [s.id, CACHE_SYNC[s.id] = await loadSubj(s.id)])))
  const nx = nextExam(), now = Date.now()
  const nC = nx && all[nx.id]
  const resume = (s, C) => { const t = C.topics.find((x) => lv(s.id, x.id) < 2) || C.topics[0]; return t ? `#${s.id}/${t.id}` : `#${s.id}` }
  v.innerHTML = `<section class="home">
    <div class="hero-s3 card" data-s="${nx ? nx.id : ''}">
      ${nx ? `<div><div class="eyebrow">Next exam</div>
        <h1 class="nx-name">${esc(nx.full)}</h1>
        <p class="nx-when">${fmtDate(nx, { weekday: 'long', day: 'numeric', month: 'long' })} · ${EXAM_TIME}</p></div>
        <div class="nx-count"><b>${until(examAt(nx)) || 'Today'}</b><span class="muted small">to go</span></div>
        ${nC ? `<div class="nx-ready"><div class="row spread small"><span>Your readiness</span><b data-ready="${nx.id}">${Math.round(ready(nx.id, nC) * 100)}%</b></div>${segbar(nx.id, nC)}
          <div class="row"><a class="btn primary" href="${resume(nx, nC)}">Continue ${esc(nx.name)} →</a><a class="btn" href="#${nx.id}/pyq">Past papers</a><a class="btn" href="#${nx.id}/revise">Quick revise</a></div></div>` : ''}`
      : '<h1>All exams done 🎉</h1>'}
    </div>
    <ol class="tl" aria-label="Exam timeline">${SUBJ.map((s, i) => {
      const t = examAt(s), done = t < now - 3 * 36e5, isNext = s === nx
      const gap = i ? Math.round((t - examAt(SUBJ[i - 1])) / 864e5) : 0
      return `<li class="${done ? 'done' : ''} ${isNext ? 'next' : ''}" data-s="${s.id}">${i ? `<span class="gap small muted">${gap} day${gap === 1 ? '' : 's'}</span>` : ''}
        <a href="${s.href || '#' + s.id}"><span class="tl-date">${fmtDate(s)}</span><b>${esc(s.name)}</b><span class="tl-st small">${done ? 'Done ✓' : isNext ? 'Next' : until(t)}</span></a></li>`
    }).join('')}</ol>
    <div class="subj-grid">${SUBJ.map((s) => {
      if (s.href) return `<a class="scard card done" data-s="${s.id}" href="${s.href}"><div class="row spread"><b class="sc-name">${esc(s.name)}</b><span class="chip">Done ✓</span></div><p class="muted small">${esc(s.full)}</p><p class="small">Exam over. The Maths sprint page is still here.</p></a>`
      const C = all[s.id], n = C.topics.length
      return `<article class="scard card" data-s="${s.id}">
        <div class="row spread"><a class="sc-name" href="#${s.id}">${esc(s.name)}</a><span class="chip">${fmtDate(s)}</span></div>
        <p class="muted small">${esc(s.full)}</p>
        ${n ? `<div class="row spread small"><span>${n} topics · ${C.pyqs?.list.length || 0} past questions</span><b data-ready="${s.id}">${Math.round(ready(s.id, C) * 100)}%</b></div>${segbar(s.id, C)}`
          : '<p class="small muted">Notes are being written.</p>'}
        <div class="row"><a class="btn sm" href="${n ? resume(s, C) : '#' + s.id}">Learn</a>${s.sims.some((x) => SIMS[x]) ? `<a class="btn sm" href="#${s.id}/viz">Visualize</a>` : ''}${C.pyqs ? `<a class="btn sm" href="#${s.id}/pyq">PYQs</a>` : ''}${C.rev ? `<a class="btn sm" href="#${s.id}/revise">Revise</a>` : ''}</div>
      </article>`
    }).join('')}</div>
    <p class="legend small muted">Bars: one segment per topic, coloured by how well you know it —
      ${LV_LONG.map((l, i) => `<span><i class="sw l${i}"></i>${l}</span>`).join(' ')}.
      ${STATIC ? 'Your progress is saved in this browser only.' : 'Progress syncs with your phone through this Mac.'}</p>
  </section>`
}

// ───────── subject: sidebar + overview + topic ─────────
function sideHtml(s, C, r) {
  return `<aside class="side" id="side" aria-label="${esc(s.name)} topics">
    <div class="side-h"><a href="#${s.id}"><b>${esc(s.name)}</b></a><span class="small muted">${fmtDate(s)} · ${until(examAt(s)) || 'done'}</span>
      <button class="btn icon-btn ghost side-x" type="button" data-act="side-close" title="Hide topics" aria-label="Hide topics">✕</button></div>
    ${C.units.map((u) => { const links = u.topics.map((t) => `<a href="${topicHref(s, C, t)}" ${r.a === t.id ? 'aria-current="page"' : ''}><i class="dot l${lv(s.id, t.id)}" data-dot="${s.id}/${t.id}" title="${esc(t.title)}: ${LV_LONG[lv(s.id, t.id)]}"></i><span>${esc(t.title)}</span>${C.asked[t.id] ? `<small title="Asked in past papers">${C.asked[t.id].length}×</small>` : ''}</a>`).join('')
      return u.extra ? `<details class="side-u extra" ${u.topics.some((t) => t.id === r.a) ? 'open' : ''}><summary><span class="eyebrow">Extra</span><span class="side-ut">${esc(u.title)}</span></summary>${links}</details>`
        : `<div class="side-u"><div class="eyebrow">${uLab(u)}</div><div class="side-ut">${esc(u.title)}</div>${links}</div>` }).join('')
      || '<p class="small muted">Notes are being written.</p>'}
  </aside>`
}
function overviewHtml(s, C) {
  if (!C.topics.length) return `<h1>${esc(s.full)}</h1><p class="callout">Notes for ${esc(s.name)} are being written. ${C.pyqs ? `Meanwhile, the <a href="#${s.id}/pyq">past papers</a> are ready.` : ''}</p>`
  const top = Object.entries(C.asked).sort((a, b) => b[1].length - a[1].length).slice(0, 6)
  return `<header class="ov-h"><div class="eyebrow">${fmtDate(s, { weekday: 'long', day: 'numeric', month: 'long' })} · ${until(examAt(s)) || 'done'} to go</div>
      <h1>${esc(s.full)}</h1>
      <div class="row spread small"><span>${C.topics.length} topics in ${C.units.filter((u) => !u.extra).length} units</span><span>Ready <b data-ready="${s.id}">${Math.round(ready(s.id, C) * 100)}%</b></span></div>${segbar(s.id, C)}</header>
    ${C.intro ? `<div class="md small muted">${mdc(C.intro)}</div>` : ''}
    <div class="row ov-more">${s.sims.some((x) => SIMS[x]) || C.topics.some((t) => t.sims.length) ? `<a class="btn sm" href="#${s.id}/viz">All visualisers</a>` : ''}${C.topics.some((t) => t.code.length) ? `<a class="btn sm" href="#${s.id}/code">All ${C.topics.reduce((a, t) => a + t.code.length, 0)} programs</a>` : ''}</div>
    ${top.length ? `<section class="card flat"><h3>Asked most in past papers</h3><ol class="most">${top.map(([id, qs]) => `<li><a href="${C.byId[id] ? topicHref(s, C, C.byId[id]) : `#${s.id}/${id}`}">${esc(C.byId[id]?.title || id)}</a> <span class="chip">${qs.length}×</span></li>`).join('')}</ol></section>` : ''}
    <div class="units">${C.units.map((u) => `${u.extra ? `<details class="card flat unit extra"><summary><span class="eyebrow">Extra</span><h3>${esc(u.title)}</h3></summary>` : `<section class="card flat unit"><div class="eyebrow">${uLab(u)}</div><h3>${esc(u.title)}</h3>`}
      <ul>${u.topics.map((t) => `<li><a href="${topicHref(s, C, t)}"><i class="dot l${lv(s.id, t.id)}" data-dot="${s.id}/${t.id}" title="${esc(t.title)}: ${LV_LONG[lv(s.id, t.id)]}"></i>${esc(t.title)}</a>
        ${t.sims.length ? '<span class="chip" title="Has a step-by-step visualiser">▶ sim</span>' : ''}${t.code.length ? `<span class="chip" title="Runnable programs">${t.code.length} code</span>` : ''}${C.asked[t.id] ? `<span class="chip">${C.asked[t.id].length}× asked</span>` : ''}</li>`).join('')}</ul>${u.extra ? '</details>' : '</section>'}`).join('')}</div>`
}
const playing = new Set()
const ytEmbed = (id, autoplay) => `<iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0${autoplay ? '&autoplay=1' : ''}" title="YouTube video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
const ytCard = (v) => `<figure class="yt-card"><div class="yt-frame">${playing.has(v.id) ? ytEmbed(v.id, false)
  : `<button type="button" data-act="yt" data-id="${esc(v.id)}" style="background-image:url(https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg)" aria-label="Play video: ${esc(v.title)}"></button>`}</div>
  <figcaption><span>${esc(v.title)}${v.ch ? ` <span class="muted">· ${esc(v.ch)}</span>` : ''}</span><a href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener">YouTube ↗</a></figcaption></figure>`
function topicHtml(s, C, t, sub) {
  const i = C.topics.indexOf(t), prev = C.topics[i - 1], next = C.topics[i + 1]
  const asked = C.asked[t.id] || []
  const subs = [['', 'Learn', 1], ['viz', 'Visualize', t.sims.length], ['code', 'Code', t.code.length], ['watch', 'Watch', t.videos.length], ['pyq', 'Past questions', (C.groups[t.id] || []).length]].filter((x) => x[2])
  const cur = subs.some(([k]) => k === sub) ? sub : ''
  const body = cur === 'viz' ? `<section class="t-sims">${t.sims.length > 1 ? `<div class="row sim-pick" role="tablist">${t.sims.map((r, k) => `<button class="btn sm" type="button" role="tab" data-act="sim-pick" data-k="${k}" aria-selected="${!k}">${esc(simLabel(r))}</button>`).join('')}</div>` : ''}
      <div class="sim-slot" data-refs="${esc(JSON.stringify(t.sims.map(refStr)))}">${simHtml(t.sims[0])}</div></section>`
    : cur === 'code' ? `<section class="t-code"><p class="muted small">${t.code.length} program${t.code.length > 1 ? 's' : ''} you can edit and run.</p>${t.code.map((c, k) => codeHtml(`${s.id}/${t.id}/${k}`, c)).join('')}</section>`
    : cur === 'watch' ? `<section class="t-videos"><div class="yt-grid">${t.videos.map(ytCard).join('')}</div></section>`
    : cur === 'pyq' ? `<section class="t-pyq"><p class="muted small">Asked ${asked.length}× in past papers${(C.groups[t.id] || []).length < asked.length ? (C.groups[t.id].length === 1 ? ', the same question each time' : `, ${C.groups[t.id].length} different questions`) : ''}. Open one for its model answer.</p><ul class="ck-list">${(C.groups[t.id] || []).map((g) => gItem(s, C, g, t, 220)).join('')}</ul></section>`
    : `<div class="md notes-body">${mdc(t.body)}</div>
    ${t.exam.trim() ? `<section class="exam-ans"><h2>Exam answer</h2><div class="callout exam md">${mdc(t.exam)}</div></section>` : ''}
    ${t.hinglish.trim() ? `<details class="hinglish"><summary>Hinglish tip</summary><div class="md">${mdc(t.hinglish)}</div></details>` : ''}`
  return `<article class="topic">
    <header class="t-h"><div class="eyebrow"><a href="#${s.id}/learn">Topics</a> · ${uLab(t.unit)} · ${esc(t.unit.title)}</div><h1>${esc(t.title)}</h1>
      <div class="row t-lv"><span class="small muted">How well do you know it?</span>
        <div class="seg lv" role="group" aria-label="How well you know this topic" data-lvseg="${s.id}/${t.id}">${LV.map((l, k) => `<button type="button" data-act="lv" data-l="${k}" aria-pressed="${lv(s.id, t.id) === k}" title="${LV_LONG[k]}">${l}</button>`).join('')}</div>
        <button class="btn sm ghost" type="button" data-act="ask-topic">Ask AI about this</button></div></header>
    ${subs.length > 1 ? `<nav class="t-tabs" aria-label="This topic">${subs.map(([k, l, n]) => `<a href="#${s.id}/${t.id}${k ? '/' + k : ''}" data-act="t-tab" data-sub="${k}" ${k === cur ? 'aria-current="page"' : ''}>${l}${k && k !== 'viz' ? ` <span>${n}</span>` : ''}</a>`).join('')}</nav>` : ''}
    ${body}
    <nav class="t-nav">${prev ? `<a class="btn" href="${topicHref(s, C, prev)}">← ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="btn" href="${topicHref(s, C, next)}">${esc(next.title)} →</a>` : `<a class="btn" href="#${s.id}/pyq">Past papers →</a>`}</nav>
  </article>`
}
const plain = (m) => m.replace(/```[\s\S]*?```/g, ' ').replace(/[#*_`>|$\\]/g, '').replace(/\s+/g, ' ').trim()


// ───────── code tab ─────────
function codeTabHtml(s, C, r) {
  const ts = C.topics.filter((t) => t.code.length), n = ts.reduce((a, t) => a + t.code.length, 0)
  if (!n) return `<h1>Code</h1><p class="callout">No programs for ${esc(s.name)}.</p>`
  return `<h1>Code</h1><p class="muted">${n} programs you can edit and run, grouped by topic.</p>
    <nav class="code-jump row" aria-label="Jump to a topic">${ts.map((t) => `<a class="btn sm" href="#${s.id}/code/${t.id}" ${r.b === t.id ? 'aria-current="page"' : ''}>${esc(t.title.replace(/`/g, ''))} <span class="muted">${t.code.length}</span></a>`).join('')}</nav>
    ${C.units.map((u) => { const us = u.topics.filter((t) => t.code.length); return us.length ? `<div class="eyebrow code-unit">${uLab(u)} · ${esc(u.title)}</div>
      ${us.map((t) => `<section class="code-topic" id="code-${t.id}"><h2><a href="#${s.id}/${t.id}">${esc(t.title)}</a></h2>${t.code.map((c, k) => codeHtml(`${s.id}/${t.id}/${k}`, c)).join('')}</section>`).join('')}` : '' }).join('')}`
}

// ───────── marks map + checklist ─────────
// Weight of a topic = marks it drew per past paper on average (a question's marks split across its tagged topics).
const LV_F = [0, 0.35, 0.7, 1]
function weights(C) {
  const A = C.pyqs?.list || [], E = A.filter((q) => /end/i.test(q.paper)), L = E.length ? E : A   // end-sem papers when there are any
  const papers = new Set(L.map((q) => q.paper)).size || 1, w = {}
  for (const q of L) { const m = parseFloat(q.marks) || 0, ts = q.topics.filter((t) => C.byId[t]); for (const t of ts) w[t] = (w[t] || 0) + m / ts.length / papers }
  return { w, papers }
}
const done = (sid, k) => !!S.hub?.done?.[sid]?.[k]
// Repeated past questions (same wording, small differences like a trailing "[2+2+4]") become one item.
const qList = (q) => (plain(q.Q).toLowerCase().replace(/\[[^\]]*\]|\([^)]*marks?\)|^\(or\)/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter((w) => w.length > 1).map((w) => w.length > 3 ? w.replace(/e?s$/, '') : w))
const qWords = (q) => { const l = qList(q), s = new Set(l); s.len = l.length; return s }
// Same words, or one wording contains the other plus a word, or (long questions) 85% overlap. "Ripple counter" vs "Synchronous counter" stays apart.
const qSame = (a, b) => { let n = 0; for (const w of a) if (b.has(w)) n++; const m = Math.max(a.size, b.size, 1), lo = Math.min(a.size, b.size); return n === lo && m - lo <= 1 && Math.abs(a.len - b.len) <= 1 && lo >= 4 || (m >= 12 && n / m >= 0.85) }
function qGroup(qs) {
  const G = []
  for (const q of qs) { const w = qWords(q), g = G.find((g) => g.qs.every((x) => x.paper !== q.paper) && qSame(g.w, w)); if (g) g.qs.push(q); else G.push({ w, qs: [q] }) }
  return G.map((g) => g.qs)
}
const gKeys = (g) => g.map((q) => 'q:' + q.id)
const gDone = (sid, g) => g.every((q) => done(sid, 'q:' + q.id))
const shortPaper = (x) => x.replace(/^End-sem\s*/i, '')
function gLabel(C, g) {
  const m = g[0].marks ? ` · ${g[0].marks}m` : ''
  if (g.length === 1) return g[0].paper + m
  const ends = g.filter((q) => /^end-sem/i.test(q.paper)).length
  const all = C.ends.length > 1 && ends === C.ends.length && g.length === ends
  return `${all ? `Asked in all ${ends} end-sems` : `Asked ${g.length}×`}: ${g.map((q) => shortPaper(q.paper)).join(', ')}${m}`
}
function gItem(s, C, g, t, n) {
  const q = g[0], d = gDone(s.id, g), txt = plain(q.Q)
  return `<li class="${d ? 'done' : ''}${g.length > 1 ? ' rep' : ''}"><label><input type="checkbox" data-act="tick" data-k="${esc(gKeys(g).join(' '))}" data-t="${t.id}" ${d ? 'checked' : ''}><span><code>${esc(gLabel(C, g))}</code> ${esc(txt.slice(0, n))}${txt.length > n ? '…' : ''}</span></label><a class="btn sm" href="#${s.id}/pyq/${esc(q.id)}">Answer</a></li>`
}
function setDone(sid, k, v) { S.hub ??= {}; S.hub.done ??= {}; S.hub.done[sid] ??= {}; if (v) S.hub.done[sid][k] = 1; else delete S.hub.done[sid][k]; save() }
const f1 = (x) => (Math.round(x * 10) / 10).toFixed(1)
function linesHtml(s, C, w) {
  const short = (x) => { x = x.replace(/`/g, ''); if (x.length <= 26) return x; x = x.replace(/\s*[(:&,].*$/, ''); return x.length <= 26 ? x : x.slice(0, 26).replace(/\s+\S*$/, '') + '…' }
  return `<section class="card flat mm-lines"><div class="row spread"><h3>Topic lines</h3><span class="legend small muted">${LV_LONG.map((l, i) => `<span><i class="sw l${i}"></i>${l}</span>`).join(' ')}</span></div><p class="small muted">Each station is a topic; the number under it is the marks it carries per paper. Click a station to change how well you know it.</p>${C.units.map((u) => {
      const uw = u.topics.reduce((a, t) => a + (w[t.id] || 0), 0), ug = u.topics.reduce((a, t) => a + (w[t.id] || 0) * LV_F[lv(s.id, t.id)], 0)
      return `<div class="mm-line"><div class="mm-u"><b>${uLab(u)}</b><span class="small muted">${esc(u.title)}</span></div>
        <ol class="mm-st">${u.topics.map((t) => { const l = lv(s.id, t.id); return `<li><button type="button" class="st l${l}" data-act="lv-cycle" data-t="${t.id}" title="${esc(t.title)}: ${LV_LONG[l]} (click to change)" aria-label="${esc(t.title)}: ${LV_LONG[l]}">${l === 3 ? '✓' : ''}</button><a href="#${s.id}/${t.id}">${esc(short(t.title))}</a><small>${f1(w[t.id] || 0)}</small></li>` }).join('')}</ol>
        <span class="mm-uw small">${f1(ug)} / ${f1(uw)}</span></div>`
    }).join('')}</section>`
}
function mapHtml(s, C) {
  if (!C.topics.length) return `<h1>Marks map</h1><p class="callout">Notes for ${esc(s.name)} are being written.</p>`
  const { w, papers, tot, got, exp } = expected(s, C)
  const next = C.topics.filter((t) => taught(C, t)).map((t) => ({ t, gain: (w[t.id] || 0) * (1 - LV_F[lv(s.id, t.id)]) })).filter((x) => x.gain > 0.05).sort((a, b) => b.gain - a.gain).slice(0, 6)
  const short = (x) => { x = x.replace(/`/g, ''); if (x.length <= 26) return x; x = x.replace(/\s*[(:&,].*$/, ''); return x.length <= 26 ? x : x.slice(0, 26).replace(/\s+\S*$/, '') + '…' }
  return `<div class="row spread"><h1>Marks map</h1><span class="legend small muted">${LV_LONG.map((l, i) => `<span><i class="sw l${i}"></i>${l}</span>`).join(' ')}</span></div>
    <section class="card flat mm-sum"><div><div class="eyebrow">Expected end-sem marks</div><b class="mm-big">${Math.round(exp)}</b><span class="muted"> / ${PAPER} · pass 24</span></div>
      <div class="mm-bar" role="img" aria-label="${Math.round(exp / PAPER * 100)}% of the paper"><i style="width:${exp / PAPER * 100}%"></i></div>
      <p class="small">You can answer about <b>${f1(got)}</b> of the ~${f1(tot)} marks of questions a paper sets on these topics; with the choice of questions, that counts up to ${PAPER}.</p>
      <p class="small muted">From ${papers} past ${/end/i.test(C.pyqs?.list.find((q) => /end/i.test(q.paper))?.paper || '') ? 'end-sem ' : ''}paper${papers > 1 ? 's' : ''}: each question's marks are split between the topics it tests, then averaged per paper. A topic counts fully at “${LV_LONG[3]}”, 70% at “${LV_LONG[2]}” and 35% at “${LV_LONG[1]}”. Station numbers are the marks a topic carries per paper. Click a station to change how well you know it.</p></section>
    ${next.length ? `<section class="card flat"><h3>Do next: most marks still open</h3><ol class="mm-next">${next.map(({ t, gain }) => `<li><a href="#${s.id}/${t.id}">${esc(t.title)}</a> <span class="chip">+${f1(gain)} marks</span> <span class="small muted">${(C.asked[t.id] || []).length}× asked · now “${LV_LONG[lv(s.id, t.id)]}”</span></li>`).join('')}</ol></section>` : ''}
    ${linesHtml(s, C, w)}`
}
const PAPER = 60   // end-sem papers are out of 60, with a choice of questions
function expected(s, C) {
  const { w, papers } = weights(C)
  const tot = Object.values(w).reduce((a, b) => a + b, 0), got = C.topics.reduce((a, t) => a + (w[t.id] || 0) * LV_F[lv(s.id, t.id)], 0)
  // with a choice you answer what you know: covered question-marks count up to the 60; if the tagged topics hold under 60, scale up
  const exp = tot >= PAPER ? Math.min(PAPER, got) : tot ? PAPER * got / tot : 0
  return { w, papers, tot, got, exp }
}
function dashHtml(s, C) {
  if (!C.topics.length) return overviewHtml(s, C)
  const { w, tot, got, exp } = expected(s, C), pct = Math.max(0.01, exp / PAPER * 100)
  const cnt = [0, 1, 2, 3].map((k) => C.topics.filter((t) => lv(s.id, t.id) === k).length)
  const next = C.topics.filter((t) => taught(C, t)).map((t) => ({ t, gain: (w[t.id] || 0) * (1 - LV_F[lv(s.id, t.id)]) })).filter((x) => x.gain > 0.05).sort((a, b) => b.gain - a.gain).slice(0, 5)
  const keys = [...new Set(C.topics.flatMap((t) => [...(C.groups[t.id] || []).map((g) => gKeys(g).join(' ')), ...t.code.map((_, k) => `p:${t.id}/${k}`)]))]
  const qk = keys.filter((k) => k[0] === 'q'), pk = keys.filter((k) => k[0] === 'p'), dn = (a) => a.filter((k) => k.split(' ').every((x) => done(s.id, x))).length
  const resume = (C.topics.find((x) => lv(s.id, x.id) < 2) || C.topics[0]).id
  const left = until(examAt(s))
  return `<div class="dash-hero">
    <section class="card flat dash-exam">
      <div class="eyebrow">${esc(s.name)} end-sem · ${fmtDate(s, { weekday: 'long', day: 'numeric', month: 'long' })} · ${EXAM_TIME}</div>
      <div class="dash-count"><b>${left || 'Done'}</b><span class="muted">${left ? 'to go' : ''}</span></div>
      <div class="row spread small"><span>Readiness</span><b data-ready="${s.id}">${Math.round(ready(s.id, C) * 100)}%</b></div>${segbar(s.id, C)}
      <div class="dash-lv small">${LV_LONG.map((l, k) => `<span><i class="sw l${k}"></i>${l} <b>${cnt[k]}</b></span>`).join('')}</div>
      <div class="row"><a class="btn primary" href="#${s.id}/${resume}">Continue: ${esc(C.byId[resume].title.replace(/`/g, ''))} →</a><a class="btn" href="#${s.id}/revise">Quick revise</a></div>
    </section>
    <section class="card flat dash-marks">
      <div class="eyebrow">Expected end-sem marks (from your readiness)</div>
      <div class="gauge">
        <svg viewBox="0 0 220 128" role="img" aria-label="Expected ${f1(exp)} of ${PAPER}">
          <path d="M20 112 A90 90 0 0 1 200 112" fill="none" stroke="var(--rule)" stroke-width="18" stroke-linecap="round"/>
          <path d="M20 112 A90 90 0 0 1 200 112" fill="none" stroke="var(--accent)" stroke-width="18" stroke-linecap="round" pathLength="100" stroke-dasharray="${pct} 100"/>
          <text x="110" y="96" text-anchor="middle" font-size="40" font-family="var(--display)" font-weight="800" fill="var(--ink)">${Math.round(exp)}</text>
          <text x="110" y="120" text-anchor="middle" font-size="13" fill="var(--muted)" font-family="var(--display)">of ${PAPER} · pass 24</text>
        </svg>
        <div class="small stack-s">
          <div>Questions you could answer: <b>${f1(got)}</b> of ~${f1(tot)} marks a paper asks on these topics</div>
          <div class="muted">A rough guess: with the choice of questions you answer what you know, up to ${PAPER}. Change a topic's level on its page, in the <a href="#${s.id}/check">Checklist</a> or on the topic lines below.</div>
        </div>
      </div>
      <div class="ubars">${C.units.map((u) => {
        const uw = u.topics.reduce((a, t) => a + (w[t.id] || 0), 0), ug = u.topics.reduce((a, t) => a + (w[t.id] || 0) * LV_F[lv(s.id, t.id)], 0)
        const v = uw ? ug / uw : u.topics.reduce((a, t) => a + LV_F[lv(s.id, t.id)], 0) / (u.topics.length || 1)
        return `<span title="${esc(u.title)}">${uShort(u)}</span><div class="mm-bar"><i style="width:${v * 100}%"></i></div><span class="small muted">${Math.round(v * 100)}%</span>`
      }).join('')}</div>
    </section>
  </div>
  <div class="dash-2">
    <section class="card flat"><h3>Do next: most marks still open</h3>
      ${next.length ? `<div class="dash-next">${next.map(({ t, gain }) => `<div class="row spread"><div><a href="#${s.id}/${t.id}"><b>${esc(t.title.replace(/`/g, ''))}</b></a><div class="small muted">+${f1(gain)} marks · ${(C.asked[t.id] || []).length}× asked · now “${LV_LONG[lv(s.id, t.id)]}”</div></div>
        <div class="row"><a class="btn sm" href="#${s.id}/${t.id}">Notes</a>${t.code.length ? `<a class="btn sm" href="#${s.id}/${t.id}/code">Code</a>` : ''}</div></div>`).join('')}</div>` : '<p>Every topic is exam-ready. Do a past paper under time.</p>'}
    </section>
    <section class="card flat"><h3>Practice</h3>
      <div class="ubars">
        <span>PYQs</span><div class="mm-bar"><i style="width:${qk.length ? dn(qk) / qk.length * 100 : 0}%"></i></div><span class="small muted">${dn(qk)}/${qk.length}</span>
        ${pk.length ? `<span>Code</span><div class="mm-bar"><i style="width:${dn(pk) / pk.length * 100}%"></i></div><span class="small muted">${dn(pk)}/${pk.length}</span>` : ''}
      </div>
      <p class="small muted">Tick past questions and programs as you do them.</p>
      <div class="row"><a class="btn sm" href="#${s.id}/check">Checklist</a><a class="btn sm" href="#${s.id}/pyq">Past papers</a>${pk.length ? `<a class="btn sm" href="#${s.id}/code">Code</a>` : ''}<a class="btn sm" href="#${s.id}/learn">All topics</a></div>
    </section>
  </div>
  <section class="card flat mm-lines" id="lines">${linesHtml(s, C, w).replace(/^<section[^>]*>|<\/section>$/g, '')}</section>`
}
function checkHtml(s, C) {
  if (!C.topics.length) return `<h1>Checklist</h1><p class="callout">Notes for ${esc(s.name)} are being written.</p>`
  const all = C.topics.flatMap((t) => [...(C.groups[t.id] || []).map((g) => gKeys(g).join(' ')), ...t.code.map((_, k) => `p:${t.id}/${k}`)])
  const nd = new Set(all).size, dn = [...new Set(all)].filter((k) => k.split(' ').every((x) => done(s.id, x))).length
  return `<div class="row spread"><h1>Checklist</h1><span class="small muted">${dn} / ${nd} ticked · ticking a past question moves its topic up to “${LV_LONG[2]}”</span></div>
    ${C.units.map((u) => `${u.extra ? '<details class="ck-extra"><summary>' : ''}<h2 class="ck-u"><span class="chip">${uShort(u)}</span> ${esc(u.title)}</h2>${u.extra ? '</summary>' : ''}<div class="ck-grid">${u.topics.map((t) => {
      const qs = C.groups[t.id] || [], qd = qs.filter((g) => gDone(s.id, g)).length, pd = t.code.filter((_, k) => done(s.id, `p:${t.id}/${k}`)).length
      return `<article class="card flat ck"><h3><a href="#${s.id}/${t.id}">${esc(t.title)}</a></h3>
        <div class="seg lv" role="group" aria-label="How well you know this topic" data-lvseg="${s.id}/${t.id}">${LV.map((l, k) => `<button type="button" data-act="lv" data-l="${k}" aria-pressed="${lv(s.id, t.id) === k}" title="${LV_LONG[k]}">${l}</button>`).join('')}</div>
        <p class="small muted">${qs.length ? `${qd}/${qs.length} past questions` : 'Not asked in the past papers yet'}${t.code.length ? ` · ${pd}/${t.code.length} programs` : ''}</p>
        ${qs.length || t.code.length ? `<ul class="ck-list">${qs.map((g) => gItem(s, C, g, t, 110)).join('')}
          ${t.code.map((c, k) => `<li class="${done(s.id, `p:${t.id}/${k}`) ? 'done' : ''}"><label><input type="checkbox" data-act="tick" data-k="p:${t.id}/${k}" ${done(s.id, `p:${t.id}/${k}`) ? 'checked' : ''}><span><code>program</code> ${esc(c.title)}</span></label><a class="btn sm" href="#${s.id}/${t.id}/code">Code</a></li>`).join('')}</ul>` : ''}
      </article>`
    }).join('')}</div>${u.extra ? '</details>' : ''}`).join('')}`
}

// ───────── sim player ─────────
const players = new Map(); let pidN = 0
const few = (s, n = 3) => { const a = String(s || '').split(',').map((x) => x.trim()).filter(Boolean); return a.slice(0, n).join(', ') + (a.length > n ? ', …' : '') }
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1)
const SIM_NAMES = {
  universal: (p) => `${p.gate} from ${p.fam} gates only (A=${p.a}${p.gate === 'NOT' ? '' : `, B=${p.b}`})`,
  address: (p) => `Address of A[${p.J},${p.K}] in a ${p.M}×${p.N} array (base ${p.base})`,
  sort: (p) => `${cap(p.algo)} sort: ${few(p.data)}`,
  search: (p) => `${cap(p.algo)} search for ${p.item}`,
  expr: (p) => ({ postfix: 'Infix to postfix', prefix: 'Infix to prefix', eval: 'Evaluate postfix' }[p.mode] || 'Expression') + `: ${p.e}`,
  list: (p) => `${cap(p.kind)} linked list: insert & delete`,
  queue: (p) => `${cap(p.kind === 'deque' ? 'deque' : p.kind + ' queue')}`,
  traverse: (p) => { const a = String(p.level).split(',').map((x) => x.trim()).filter((x) => x && x !== 'null'); return `Tree traversals: ${a.length} nodes (${few(a.join(','), 7)})` },
  bst: (p) => `Binary search tree: insert ${few(p.data)}`,
  avl: (p) => `AVL tree: insert ${few(p.data, 4)}`,
  heap: (p) => `${cap(p.kind)}-heap & heap sort: ${few(p.data)}`,
  graph: (p) => {
    const E = String(p.edges).split(',').map((x) => x.trim()).filter(Boolean), vs = [...new Set(E.flatMap((e) => e.split(':')[0].split('-')))].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    const nm = { repr: 'Adjacency matrix & list', bfs: 'BFS', dfs: 'DFS', dijkstra: "Dijkstra's shortest paths", prim: "Prim's spanning tree", kruskal: "Kruskal's spanning tree", warshall: "Warshall's path matrix" }[p.algo] || 'Graph'
    const from = ['bfs', 'dfs', 'dijkstra', 'prim'].includes(p.algo) ? ` from ${p.start}` : ''
    return `${nm}${from}: ${p.directed === '1' ? 'directed, ' : ''}vertices ${vs[0]}–${vs[vs.length - 1]}, ${E.length} edges`
  },
  numsys: (p) => `Convert ${p.n} (base ${p.from}) to other bases`,
  kmap: (p) => `K-map, ${p.vars} variables: Σm(${p.m})${p.d ? ` + d(${p.d})` : ''}`,
  flipflop: (p) => `${p.type} flip-flop`,
  counter: (p) => ({ ripple: 'Ripple (asynchronous) counter', sync: 'Synchronous counter', down: 'Down counter', ring: 'Ring counter', johnson: 'Johnson counter' }[p.kind] || 'Counter') + `, ${p.bits}-bit`,
  logic: (p) => `Truth table: F = ${p.e}${p.e2 ? `, check = ${p.e2}` : ''}`,
  adder: (p) => ({ half: 'Half adder', full: 'Full adder', fullsub: 'Full subtractor', ripple: '4-bit ripple-carry adder', cla: 'Carry look-ahead adder', bcd: 'BCD adder', sub: "2's-complement adder-subtractor" }[p.kind] || 'Adder') + (p.kind === 'bcd' ? `: ${p.a} + ${p.b}` : ['ripple', 'cla', 'sub'].includes(p.kind) ? `: ${p.a} ${p.kind === 'sub' ? '−' : '+'} ${p.b}` : ''),
  comb: (p) => ({ mux: `4×1 multiplexer: select ${p.s}`, demux: `1×8 demultiplexer: select ${p.s}`, decoder: `3×8 decoder: input ${p.x}`, encoder: `8×3 encoder: D${p.x} active`, comparator: `4-bit comparator: ${p.x} vs ${p.s}`, xs3: `BCD → Excess-3: ${p.x}` }[p.kind] || 'Combinational circuit'),
  shiftreg: (p) => ({ siso: 'SISO', sipo: 'SIPO', piso: 'PISO', pipo: 'PIPO', transfer: 'Serial transfer' }[p.kind] || '') + ` shift register: ${p.data}`,
  adc: (p) => ({ sar: 'Successive-approximation ADC', counter: 'Counter-type ADC', single: 'Single-slope ADC', dual: 'Dual-slope ADC', sigma: 'Sigma-delta ADC' }[p.kind] || 'ADC') + `: ${p.vin} V in, ${p.bits} bits`,
  dac: (p) => ({ weighted: 'Weighted-resistor DAC', r2r: 'R-2R ladder DAC' }[p.kind] || 'DAC') + `: input ${p.d}`,
  booth: (p) => `Booth's multiplication: ${p.m} × ${p.q}`,
  divide: (p) => `${p.kind === 'nonrestoring' ? 'Non-restoring' : 'Restoring'} division: ${p.q} ÷ ${p.m}`,
  ieee754: (p) => `IEEE 754: ${p.x} in ${p.prec}-bit ${p.prec === '64' ? 'double' : 'single'} precision`,
  cache: (p) => ({ direct: 'Direct mapping', assoc: 'Associative mapping', set: `${p.ways}-way set-associative mapping` }[p.map] || 'Cache mapping') + `: blocks ${few(p.refs, 4)}`,
  pipeline: (p) => `Pipeline: ${p.stages} stages, ${p.n} instructions`,
  linecode: (p) => `Line coding: ${SIMS.linecode.names?.[p.code] || p.code}`,
  crc: (p) => `CRC: data ${p.data}, generator ${p.gen}`,
  capacity: (p) => +p.snr ? `Shannon capacity: B = ${p.B} Hz, SNR = ${p.snr}` : `Nyquist bit rate: B = ${p.B} Hz, L = ${p.L} levels`,
}
function simLabel(r) {
  const T = SIMS[r.name].title
  if (r.q.label) return `${T}: ${r.q.label}`
  try { return SIM_NAMES[r.name]?.(simParams(r.name, r.q)) || T } catch { return T }
}
function simHtml(ref) {
  const id = 'sim' + (++pidN)
  players.set(id, { name: ref.name, p: simParams(ref.name, ref.q), def: simParams(ref.name, ref.q), i: 0, speed: 1, timer: 0 })
  return `<div class="sim card flat" id="${id}" data-sim tabindex="-1"></div>`
}
function mountSims(root) { const on = $('.viz-list li.on', root); if (on) { const L = on.closest('.viz-list'); L.scrollTop = on.offsetTop - L.offsetTop - L.clientHeight / 2 + on.offsetHeight / 2 }; for (const el of $$('[data-sim]', root)) if (!el.dataset.ready && players.has(el.id)) { el.dataset.ready = 1; buildSim(el.id) } }
function stopAllSims() { for (const [id, P] of players) { clearInterval(P.timer); if (!document.getElementById(id)) players.delete(id) } }
function buildSim(id) {
  const P = players.get(id), el = document.getElementById(id); if (!P || !el) return
  try { P.out = SIMS[P.name].build(P.p) } catch (e) { P.out = { head: [], frames: [{ v: `<p class="bad">That input didn't work: ${esc(e.message)}</p>`, say: 'Check the input format and try again.' }] } }
  if (!P.out?.frames?.length) P.out = { head: [], frames: [{ v: '', say: 'Nothing to show for this input.' }] }
  P.i = 0; clearInterval(P.timer); P.timer = 0
  const n = P.out.frames.length, hasRows = P.out.frames.some((f) => f.row) && P.out.head?.length
  const inputs = SIMS[P.name].inputs, presets = SIMS[P.name].presets || []
  const norm = (s) => String(s ?? '').replace(/\s*,\s*/g, ',').trim()
  const presetsHtml = presets.length ? `<div class="row sim-presets">${presets.map((pr, k) => {
    const on = Object.entries(pr.q).every(([k2, v]) => norm(P.p[k2]) === norm(v))
    return `<button class="btn sm" type="button" data-act="sim-preset" data-k="${k}" aria-pressed="${on}">${esc(pr.label)}</button>`
  }).join('')}</div>` : ''
  const hasPick = !!el.closest('.t-sims')?.querySelector('.sim-pick')
  el.innerHTML = `<div class="sim-h"><b>${esc(SIMS[P.name].title)}</b>${P.p.algo || P.p.mode || P.p.kind ? `<span class="chip">${esc(P.p.algo || P.p.mode || P.p.kind)}</span>` : ''}</div>
    ${!hasPick ? presetsHtml : ''}
    <div class="sim-stage"></div>
    <p class="sim-say" aria-live="polite"></p>
    <div class="sim-ctl">
      <button class="btn sm" type="button" data-act="sim-first" title="First step (Home)" aria-label="First step">⏮</button>
      <button class="btn sm" type="button" data-act="sim-prev" title="Back (←)" aria-label="Previous step">◀</button>
      <button class="btn sm primary sim-play" type="button" data-act="sim-play" title="Play / pause (Space)">▶ Play</button>
      <button class="btn sm" type="button" data-act="sim-next" title="Next (→)" aria-label="Next step">▶</button>
      <button class="btn sm" type="button" data-act="sim-last" title="Last step (End)" aria-label="Last step">⏭</button>
      <input type="range" min="0" max="${n - 1}" value="0" data-act="sim-seek" aria-label="Step">
      <span class="sim-n small"></span>
      <select data-act="sim-speed" aria-label="Speed">${[0.5, 1, 2, 4].map((x) => `<option value="${x}" ${x === P.speed ? 'selected' : ''}>${x}×</option>`).join('')}</select>
    </div>
    ${hasRows ? `<div class="sim-tab-wrap"><table class="sim-tab"><thead><tr>${P.out.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody></tbody></table></div>` : ''}
    <details class="sim-in"><summary>Try your own input</summary>
      ${hasPick && presetsHtml ? presetsHtml : ''}
      <form data-form="sim">${inputs.map((x) => `<label><span>${esc(x.label)}</span>${x.opts ? `<select name="${esc(x.k)}">${x.opts.map((o) => `<option ${String(P.p[x.k]) === String(o) ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`
        : `<textarea name="${esc(x.k)}" rows="${Math.max(1, Math.ceil(String(P.p[x.k]).length / 34))}" autocomplete="off" spellcheck="false" data-enter="submit">${esc(P.p[x.k])}</textarea>`}</label>`).join('')}
        <div class="row"><button class="btn primary sm" type="submit">Run</button><button class="btn sm ghost" type="button" data-act="sim-reset">Back to the example</button></div></form></details>`
  paintSim(id)
}
function paintSim(id) {
  const P = players.get(id), el = document.getElementById(id); if (!P || !el) return
  const F = P.out.frames, f = F[P.i]
  $('.sim-stage', el).innerHTML = f.v || ''
  $('.sim-say', el).textContent = f.say || ''
  $('[data-act=sim-seek]', el).value = P.i
  $('.sim-n', el).textContent = `${P.i + 1} / ${F.length}`
  $('.sim-play', el).textContent = P.timer ? '⏸ Pause' : P.i >= F.length - 1 ? '↺ Replay' : '▶ Play'
  const tb = $('.sim-tab tbody', el)
  if (tb) {
    const rows = F.slice(0, P.i + 1).filter((x) => x.row)
    tb.innerHTML = rows.map((x, k) => `<tr class="${k === rows.length - 1 && f.row ? 'now' : ''}">${x.row.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')
  }
}
function simStep(id, to) {
  const P = players.get(id); if (!P) return
  P.i = Math.max(0, Math.min(P.out.frames.length - 1, to)); paintSim(id)
}
function simPlay(id, force) {
  const P = players.get(id); if (!P) return
  if (P.timer && force !== true) { clearInterval(P.timer); P.timer = 0; paintSim(id); return }
  clearInterval(P.timer)
  if (P.i >= P.out.frames.length - 1) P.i = 0
  P.timer = setInterval(() => {
    if (!document.getElementById(id)) { clearInterval(P.timer); return }
    if (P.i >= P.out.frames.length - 1) { clearInterval(P.timer); P.timer = 0; paintSim(id); return }
    P.i++; paintSim(id)
  }, 1300 / P.speed)
  paintSim(id)
}

// ───────── visualize tab ─────────
function vizHtml(s, C, r) {
  const free = s.sims.filter((x) => SIMS[x])
  const fromTopics = C.topics.flatMap((t) => t.sims.map((ref) => ({ t, ref })))
  if (!free.length && !fromTopics.length) return `<h1>Visualize</h1><p class="callout">No step-by-step visualisers for ${esc(s.name)} yet${s.id === 'oop' ? ' — OOP is about writing programs, so use the runnable programs in each topic instead' : ''}.</p>`
  const first = C.topics.filter((t) => t.prio?.rank >= 2 && t.sims.length).sort((a, b) => b.prio.rank - a.prio.rank || b.prio.marks - a.prio.marks)
  let cur = r.b && SIMS[r.b] ? { name: r.b, q: Object.fromEntries(new URLSearchParams(r.qs)) } : first[0]?.sims[0] || fromTopics[0]?.ref || { name: free[0], q: {} }
  const li = ({ t, ref }, note) => { const rs = refStr(ref); return `<li ${rs === curStr ? 'class="on"' : ''}><a class="vx" href="#${s.id}/viz/${rs}" ${rs === curStr ? 'aria-current="page"' : ''}>${esc(simLabel(ref))}</a><a class="tp" href="#${s.id}/${esc(t.id)}" title="Open this topic">${esc(t.title)}${note ? ` · ${note}` : ''} →</a></li>` }
  const curStr = refStr(cur)
  const curT = fromTopics.find((x) => refStr(x.ref) === curStr)?.t
  return `<h1>Visualize</h1>
    <div class="viz">
      <nav class="viz-list" aria-label="Visualisers">
        ${first.length ? `<div class="eyebrow">Do these first: taught in class and most asked</div><ul class="viz-first">${first.map((t) => `<li class="viz-topic"><a href="#${s.id}/${esc(t.id)}">${esc(t.title)}</a> <span class="chip">${t.prio.rank === 3 ? 'Top' : 'High'} · ${t.prio.marks} marks</span></li>${t.sims.map((ref) => li({ t, ref }, '')).join('')}`).join('')}</ul>` : ''}
        ${free.length ? `<div class="eyebrow">Free play</div><div class="row">${free.map((x) => `<a class="btn sm" href="#${s.id}/viz/${x}" ${cur.name === x && !Object.keys(cur.q).length ? 'aria-current="page"' : ''}>${esc(SIMS[x].title)}</a>`).join('')}</div>` : ''}
        ${C.units.map((u) => { const items = u.topics.flatMap((t) => t.sims.map((ref) => ({ t, ref }))); return items.length ? `<div class="eyebrow">${uLab(u)} examples</div><ul>${items.map((x) => li(x, x.t.prio?.rank === -1 ? 'not taught' : '')).join('')}</ul>` : '' }).join('')}
      </nav>
      <div class="viz-main">${curT ? `<p class="viz-from">Example from the topic <a href="#${s.id}/${esc(curT.id)}">${esc(curT.title)}</a></p>` : ''}${simHtml(cur)}</div>
    </div>`
}

// ───────── PYQs ─────────
let pyqF = { u: 0, t: '', q: '' }
function pyqHtml(s, C, r) {
  if (!C.pyqs?.list.length) return `<h1>Past papers</h1><p class="callout">Past-paper questions for ${esc(s.name)} are being written.</p>`
  const L = C.pyqs.list
  if (pyqF.sid !== s.id) pyqF = { sid: s.id, u: 0, t: '', q: '' }
  const tq = new URLSearchParams(r.qs).get('t'); if (tq) pyqF.t = tq
  const papers = [...new Set(L.map((q) => q.paper))]
  const allT = Object.entries(C.asked).sort((a, b) => b[1].length - a[1].length)
  const top = allT.slice(0, 10)
  const max = top[0]?.[1].length || 1
  const units = [...new Set(L.map((q) => q.unit))].filter(Boolean).sort()
  return `<h1>Past papers</h1>
    <p class="muted">${L.length} questions from ${papers.length} papers, each with a full model answer.</p>
    <div class="grid g2">
      <section class="card flat"><h3>Most asked topics</h3><ol class="freq">${top.map(([id, qs]) => `<li><button type="button" data-act="pyq-topic" data-t="${esc(id)}"><span>${esc(C.byId[id]?.title || id)}</span><i style="--w:${Math.round((qs.length / max) * 100)}%"></i><b>${qs.length}</b></button></li>`).join('')}</ol></section>
      <section class="card flat"><h3>Papers</h3><ul class="papers">${papers.map((p) => `<li>${esc(p)} <span class="chip">${L.filter((q) => q.paper === p).length} Q</span></li>`).join('')}</ul></section>
    </div>
    <details class="freq-all"><summary>All ${allT.length} topics asked, with the papers they came in</summary>
      <div class="freq-wrap"><table class="freq-tbl"><thead><tr><th>Topic</th><th>Times asked</th><th>Papers</th></tr></thead><tbody>${allT.map(([id, qs]) => `<tr><td><a href="#${s.id}/${esc(id)}/pyq">${esc(C.byId[id]?.title || id)}</a></td><td>${qs.length}</td><td>${[...new Set(qs.map((q) => q.paper))].map(esc).join(', ')}</td></tr>`).join('')}</tbody></table></div></details>
    <div class="pyq-filter row">
      <div class="seg" role="group" aria-label="Unit">${[0, ...units].map((u) => `<button type="button" data-act="pyq-unit" data-u="${u}" aria-pressed="${pyqF.u === u}">${u ? 'U' + u : 'All'}</button>`).join('')}</div>
      <input type="search" class="pyq-q" placeholder="Search questions…" value="${esc(pyqF.q)}" aria-label="Search questions">
      <span class="pyq-tf"></span>
      <button class="btn sm ghost" type="button" data-act="pyq-open">Open all answers</button>
      <span class="pyq-count small muted"></span>
    </div>
    <div class="pyq-list">${L.map((q) => `<article class="pyq card flat" id="q-${esc(q.id)}" data-u="${q.unit}" data-t="${esc(q.topics.join(' '))}" data-x="${esc((q.paper + ' ' + plain(q.Q)).toLowerCase())}">
      <div class="row pyq-h"><span class="chip">${esc(q.paper)}</span>${q.unit ? `<span class="chip">Unit ${q.unit}</span>` : ''}${q.marks ? `<span class="chip">${esc(q.marks)} marks</span>` : ''}
        ${q.topics.map((t) => C.byId[t] ? `<a class="small" href="#${s.id}/${t}">${esc(C.byId[t].title)}</a>` : '').join(' ')}<a class="pyq-link small muted" href="#${s.id}/pyq/${esc(q.id)}" title="Link to this question">#</a></div>
      <div class="md pyq-q-body">${mdc(q.Q)}</div>
      <details class="pyq-a"><summary>Model answer</summary><div class="md">${mdc(q.A)}</div></details>
      ${q.sim ? `<div class="row"><button class="btn sm" type="button" data-act="pyq-sim" data-ref="${esc(refStr(q.sim))}">▶ Visualize this question</button></div><div class="pyq-sim"></div>` : ''}
    </article>`).join('')}</div>`
}
function applyPyqFilter() {
  const q = pyqF.q.trim().toLowerCase(); let n = 0
  for (const a of $$('.pyq')) {
    const ok = (!pyqF.u || +a.dataset.u === pyqF.u) && (!pyqF.t || a.dataset.t.split(' ').includes(pyqF.t)) && (!q || a.dataset.x.includes(q))
    a.hidden = !ok; if (ok) n++
  }
  const c = $('.pyq-count'); if (c) c.textContent = `${n} shown`
  const tf = $('.pyq-tf'); if (tf) { const C = CACHE_SYNC[route().subj]; tf.innerHTML = pyqF.t ? `<span class="chip">${esc(C?.byId[pyqF.t]?.title || pyqF.t)} <button type="button" class="x" data-act="pyq-topic" data-t="" aria-label="Clear topic filter">✕</button></span>` : '' }
  for (const b of $$('[data-act=pyq-unit]')) b.setAttribute('aria-pressed', String(+b.dataset.u === pyqF.u))
}

// ───────── revise ─────────
const known = lsGet('s3.known', {}), quizA = lsGet('s3.quiz', {})
const cardSt = {}
function hash(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0 }
function reviseHtml(s, C, r) {
  const R = C.rev
  if (!R) return `<h1>Revise</h1><p class="callout">Revision cards for ${esc(s.name)} are being written.</p>`
  const tabs = [['cards', `Flashcards (${R.cards.length})`], ['cheat', 'Cheat sheet'], ['quiz', `Quiz (${R.quiz.length})`], ['diffs', `Differences (${R.diffs.length})`]]
  const tab = tabs.some(([k]) => k === r.b) ? r.b : 'cards'
  let body = ''
  if (tab === 'cards') body = cardsHtml(s, R)
  else if (tab === 'cheat') body = `<div class="card flat md cheat">${mdc(R.cheat)}</div>`
  else if (tab === 'quiz') body = quizHtml(s, R)
  else body = R.diffs.map((d) => `<section class="card flat diff"><h3>${esc(d.t)}</h3><div class="md">${mdc(d.body)}</div></section>`).join('')
  return `<h1>Revise</h1><nav class="rtabs row" aria-label="Revision modes">${tabs.map(([k, l]) => `<a class="btn sm" href="#${s.id}/revise/${k}" ${k === tab ? 'aria-current="page"' : ''}>${l}</a>`).join('')}</nav><div class="rbody">${body}</div>`
}
function cardsHtml(s, R) {
  const K = known[s.id] ??= {}
  const st = cardSt[s.id] ??= { i: 0, show: false, skip: true, order: R.cards.map((_, i) => i) }
  const pool = st.order.filter((i) => !st.skip || !K[hash(R.cards[i].q)])
  const nk = R.cards.filter((c) => K[hash(c.q)]).length
  if (!pool.length) return `<div class="fc-done card flat"><h3>All ${R.cards.length} cards known 🎉</h3><button class="btn" type="button" data-act="fc-resetk">Start again</button></div>`
  st.i = Math.min(st.i, pool.length - 1)
  const c = R.cards[pool[st.i]]
  return `<div class="fc-top row spread small"><span>Card ${st.i + 1} of ${pool.length}${st.skip ? ' left' : ''} · ${nk} known</span>
      <span class="row"><label class="row"><input type="checkbox" data-act="fc-skip" ${st.skip ? 'checked' : ''}> Hide known</label><button class="btn sm ghost" type="button" data-act="fc-shuffle">Shuffle</button></span></div>
    <button class="fc card ${st.show ? 'show' : ''}" type="button" data-act="fc-flip" aria-label="Flip card">
      <div class="fc-q md">${mdc(c.q)}</div>${st.show ? `<div class="fc-a md">${mdc(c.a)}</div>` : '<div class="fc-hint small muted">Tap or press Space to see the answer</div>'}</button>
    <div class="row fc-btns"><button class="btn" type="button" data-act="fc-prev">← Back</button><button class="btn" type="button" data-act="fc-again">Not yet</button><button class="btn primary" type="button" data-act="fc-know">I knew it ✓</button></div>
    <details class="small"><summary>All cards as a list</summary><dl class="fc-all">${R.cards.map((x) => `<dt class="md">${mdc(x.q)}</dt><dd class="md">${mdc(x.a)}</dd>`).join('')}</dl></details>`
}
function quizHtml(s, R) {
  const A = quizA[s.id] ??= {}
  const done = R.quiz.filter((q) => A[hash(q.q)] !== undefined), right = done.filter((q) => q.opts[A[hash(q.q)]]?.ok).length
  return `<div class="row spread quiz-top"><span>${done.length ? `<b>${right}</b> / ${done.length} right` : 'Pick an answer for each question.'} · ${R.quiz.length} questions</span><button class="btn sm ghost" type="button" data-act="quiz-reset">Reset</button></div>
    <ol class="quiz">${R.quiz.map((q) => {
      const h = hash(q.q), a = A[h], order = q.opts.map((_, i) => i).sort((x, y) => hash(h + ':' + x) - hash(h + ':' + y))
      return `<li class="card flat qz" data-h="${h}"><div class="md qz-q">${mdc(q.q + (q.extra.trim() ? '\n\n' + q.extra : ''))}</div>
        <div class="qz-opts">${order.map((i) => { const o = q.opts[i]; const cls = a === undefined ? '' : o.ok ? 'ok' : a === i ? 'bad' : ''; return `<button type="button" class="qz-o ${cls}" data-act="quiz" data-i="${i}" ${a !== undefined ? 'disabled' : ''}><span class="md">${mdc(o.t)}</span></button>` }).join('')}</div>
        ${a !== undefined && q.why ? `<div class="qz-why small md">${q.opts[a]?.ok ? '✓ ' : '✗ '}${mdc(q.why)}</div>` : ''}</li>`
    }).join('')}</ol>`
}

// ───────── C++ editor + runner ─────────
const codeEdits = lsGet('s3.code', {})
function codeHtml(key, c) {
  const src = codeEdits[key] ?? c.src, lines = src.split('\n').length
  return `<div class="runner card flat" data-code="${esc(key)}">
    <div class="row spread"><b>${esc(c.title)}</b><span class="row">
      <button class="btn primary sm" type="button" data-act="run">▶ Run</button>
      <button class="btn sm ghost" type="button" data-act="code-copy">Copy</button>
      <button class="btn sm ghost" type="button" data-act="code-reset" ${codeEdits[key] == null ? 'hidden' : ''}>Undo my edits</button></span></div>
    ${c.note ? `<div class="md small">${mdc(c.note)}</div>` : ''}
    <div class="code-ed"><pre class="code-hl" aria-hidden="true"><code>${hl(src, 'cpp')}\n</code></pre><textarea class="editor" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="C++ program (editable)" style="height:${Math.min(640, lines * 21 + 34)}px">${esc(src)}</textarea></div>
    <label class="stdin-l small muted">Input given to the program (stdin)<textarea class="stdin" rows="${Math.min(6, Math.max(2, c.stdin.split('\n').length))}" spellcheck="false">${esc(c.stdin)}</textarea></label>
    <pre class="out" hidden></pre>
    ${STATIC ? '<p class="small muted run-note">Runs on godbolt.org (Compiler Explorer, GCC 13): your code and input are sent there.</p>' : ''}
  </div>`
}
function mountEditors(root) {
  for (const ta of $$('.runner .editor', root)) {
    const pre = ta.previousElementSibling
    const paint = () => { pre.firstChild.innerHTML = hl(ta.value, 'cpp') + '\n'; pre.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft }
    ta.addEventListener('input', () => {
      paint(); const box = ta.closest('.runner'), key = box.dataset.code
      codeEdits[key] = ta.value; lsSet('s3.code', codeEdits); $('[data-act=code-reset]', box).hidden = false
    })
    ta.addEventListener('scroll', () => { pre.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft })
    ta.addEventListener('keydown', (e) => {
      if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); document.execCommand('insertText', false, '    ') }
      if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); runCode(ta.closest('.runner')) }
    })
  }
}
const ansi = (s) => String(s || '').replace(/\x1b\[[0-9;]*[A-Za-z]/g, '')
async function runCode(box) {
  const code = $('.editor', box).value, stdin = $('.stdin', box).value, out = $('.out', box), btn = $('[data-act=run]', box)
  out.hidden = false; out.innerHTML = '<span class="muted">Compiling and running…</span>'; btn.disabled = true
  try {
    if (STATIC) {
      const r = await fetch('https://godbolt.org/api/compiler/g132/compile', {
        method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({ source: code, options: { userArguments: '-O1 -std=c++17', executeParameters: { args: [], stdin }, compilerOptions: { executorRequest: true }, filters: { execute: true }, tools: [], libraries: [] }, lang: 'c++', allowStoreCodeDebug: false }),
      })
      if (!r.ok) throw new Error(`godbolt.org answered ${r.status}`)
      const j = await r.json(), txt = (a) => ansi((a || []).map((x) => x.text).join('\n'))
      const b = j.buildResult || {}
      if (j.didExecute === false || (b.code && b.code !== 0)) out.innerHTML = `<span class="err">Compile error:\n${esc(txt(b.stderr) || txt(j.stderr) || 'unknown').replaceAll('<source>', 'main.cpp')}</span>`
      else out.innerHTML = esc(txt(j.stdout)) + (txt(j.stderr) ? `\n<span class="err">${esc(txt(j.stderr))}</span>` : '') + (j.timedOut ? '\n<span class="err">Stopped: took too long.</span>' : '') + (j.code ? `\n<span class="err">Exit code ${j.code}</span>` : '') || '<span class="muted">(no output)</span>'
    } else {
      const r = await fetch('/api/run', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ lang: 'cpp', code, stdin }) })
      const j = await r.json()
      if (j.error && !('out' in j)) throw new Error(j.error)
      const body = j.events?.length ? j.events.map((e) => ('i' in e ? `<span class="in">${esc(e.i)}</span>\n` : esc(e.o))).join('') : esc(j.out || '')
      out.innerHTML = (body || (j.ok ? '<span class="muted">(no output)</span>' : '')) + (j.err ? `\n<span class="err">${esc(j.err)}</span>` : '')
    }
  } catch (e) { out.innerHTML = `<span class="err">Couldn't run the program: ${esc(e.message)}</span>` } finally { btn.disabled = false }
}

// ───────── AI tutor dock (agy locally, Pollinations on the hosted copy) ─────────
let chats = lsGet('s3.chats', { threads: [], cur: null }), busy = false, ctrl = null
const uid = () => Math.random().toString(36).slice(2, 10)
const saveChats = () => { chats.threads = chats.threads.slice(0, 30); lsSet('s3.chats', chats) }
function curThread() {
  let t = chats.threads.find((x) => x.id === chats.cur)
  if (!t) { t = { id: uid(), title: 'New chat', msgs: [], at: Date.now() }; chats.threads.unshift(t); chats.cur = t.id; saveChats() }
  return t
}
function ctxNow() {
  const r = route(), s = SUBJ.find((x) => x.id === r.subj && !x.href), C = s && CACHE_SYNC[s.id]
  return { s, t: C?.byId[r.a] || null, C }
}
function paintCtx() {
  const { s, t } = ctxNow()
  $('#dock-ctx').innerHTML = (s ? `Context: <b>${esc(s.name)}</b>${t ? ` › ${esc(t.title)}` : ''}` : 'Context: whole semester')
    + (STATIC ? ' · Questions go to <a href="https://pollinations.ai" target="_blank" rel="noopener">pollinations.ai</a> (free, no account). Don\'t type personal details.' : ' · agy on this Mac')
  const chips = t ? ['Explain this simply', 'Write the 8-mark exam answer', 'Quiz me: 5 questions', 'Common mistakes in this topic', 'Trace an example step by step']
    : s ? ['What should I study first?', 'Most important topics', 'Quiz me on Unit 1'] : ['Make me a study plan for the next exam']
  $('#chips').innerHTML = chips.map((c) => `<button class="btn sm" type="button" data-act="chip">${esc(c)}</button>`).join('')
}
function systemText() {
  const { s, t, C } = ctxNow()
  const nx = nextExam()
  let x = 'You are a patient, exam-focused tutor for a B.Tech IT 3rd-semester student in India (university end-semester exams). '
    + 'Answer in clear, simple English; if the student writes in Hinglish, you may reply in Hinglish. Use Markdown, tables and KaTeX ($...$) where helpful. '
    + 'For code use C++ only (iostream, using namespace std, cin/cout), the way it is taught in class. Keep answers focused on what earns marks: definitions, steps, diagrams (ASCII), examples, complexity. '
  if (s) x += `\nSubject: ${s.full} (exam ${fmtDate(s, { weekday: 'long', day: 'numeric', month: 'long' })}). Units: ${C?.units.map((u) => `Unit ${u.n}: ${u.title}`).join('; ') || ''}.`
  else if (nx) x += `\nNext exam: ${nx.full} on ${fmtDate(nx)}.`
  if (t) x += `\n\nThe student is reading the topic "${t.title}". Their notes:\n"""\n${(t.body + '\n\nExam answer:\n' + t.exam).slice(0, 7000)}\n"""`
  return x
}
function toggleDock(open) {
  const d = $('#dock'), on = open ?? d.hidden
  d.hidden = !on; document.body.classList.toggle('dock-open', on)
  if (on) { paintCtx(); renderThreads(); renderMsgs(); $('#prompt').focus() }
}
function renderThreads() {
  curThread()
  $('#thread-sel').innerHTML = chats.threads.map((t) => `<option value="${t.id}" ${t.id === chats.cur ? 'selected' : ''}>${esc(t.title)}</option>`).join('')
}
let raf = 0
function renderMsgs() {
  const t = curThread(), box = $('#msgs')
  box.innerHTML = t.msgs.length ? t.msgs.map((m) => m.role === 'user' ? `<div class="msg user">${esc(m.text)}</div>`
    : `<div class="msg agy">${m.text ? `<div class="md">${renderMd(m.text)}</div>` : m.pending ? '<div class="typing"><i></i><i></i><i></i></div>' : ''}${m.err ? `<div class="error">${esc(m.err)}</div>` : ''}</div>`).join('')
    : `<p class="empty-chat">Ask about the topic you're reading — I see its notes. ${STATIC ? 'Free AI by pollinations.ai; answers can be wrong, so check them against the notes.' : 'This uses agy on your Mac.'}</p>`
  box.scrollTop = box.scrollHeight
}
const schedule = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; renderMsgs() }) }
function setBusy(b) { busy = b; $('#send-btn').hidden = b; $('#stop-btn').hidden = !b }
async function send(text) {
  if (busy || !text.trim()) return
  const th = curThread(), { s, t } = ctxNow()
  const ctxKey = `${s?.id || ''}/${t?.id || ''}`
  const prior = th.msgs.filter((m) => m.text && !m.err).map((m) => ({ role: m.role === 'user' ? 'user' : 'assistant', content: m.text })).slice(-12)
  th.msgs.push({ role: 'user', text }); th.at = Date.now()
  if (th.title === 'New chat') th.title = text.replace(/\s+/g, ' ').slice(0, 60)
  const m = { role: 'ai', text: '', pending: true }; th.msgs.push(m)
  chats.threads = [th, ...chats.threads.filter((x) => x !== th)]
  saveChats(); renderThreads(); renderMsgs(); setBusy(true)
  ctrl = new AbortController()
  try {
    const r = STATIC
      ? await fetch('https://text.pollinations.ai/openai', { method: 'POST', signal: ctrl.signal, headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ model: 'openai', stream: true, private: true, referrer: 'revision.amurot.com', messages: [{ role: 'system', content: systemText() }, ...prior, { role: 'user', content: text }] }) })
      : await fetch('/api/chat', { method: 'POST', signal: ctrl.signal, headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ threadId: th.id, text: th.ctx !== ctxKey ? `${systemText()}\n\n---\nStudent's question: ${text}` : text, fresh: !th.started, conversationId: th.conversationId || undefined, model: '' }) })
    if (!r.ok) { const j = await r.text().catch(() => ''); throw new Error((j.match(/"error"\s*:\s*"([^"]+)/)?.[1] || `HTTP ${r.status}`)) }
    th.ctx = ctxKey; th.started = true
    const rd = r.body.getReader(), dec = new TextDecoder(); let buf = ''
    const line = (l) => {
      if (STATIC) {
        if (!l.startsWith('data:')) return; const d = l.slice(5).trim(); if (d === '[DONE]') return
        try { const j = JSON.parse(d); const c = j.choices?.[0]?.delta?.content; if (c) { m.text += c; schedule() } } catch {}
      } else {
        let ev; try { ev = JSON.parse(l) } catch { return }
        if (ev.type === 'delta') { m.text += ev.text; schedule() } else if (ev.type === 'done') { if (ev.conversationId) th.conversationId = ev.conversationId } else if (ev.type === 'error') m.err = ev.message
      }
    }
    for (;;) {
      const { value, done } = await rd.read(); if (done) break
      buf += dec.decode(value, { stream: true }); let i
      while ((i = buf.indexOf('\n')) >= 0) { const l = buf.slice(0, i).trim(); buf = buf.slice(i + 1); if (l) line(l) }
    }
    if (buf.trim()) line(buf.trim())
    if (!m.text && !m.err) m.err = 'No answer came back. Try again.'
  } catch (e) {
    m.err = e.name === 'AbortError' ? 'Stopped.' : `${e.message}.${STATIC ? ' The free AI may be busy; try again in a minute.' : ' Is the local server running?'}`
  } finally {
    m.pending = false; ctrl = null; saveChats(); setBusy(false); cancelAnimationFrame(raf); raf = 0; renderMsgs()
  }
}
function ask(text) { toggleDock(true); if (busy) { $('#prompt').value = text; return } send(text) }

// ───────── events ─────────
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]'); if (!el) return
  const act = el.dataset.act, sim = el.closest('[data-sim]'), r = route()
  const C = CACHE_SYNC[r.subj] || null
  switch (act) {
    case 'side': toggleSide(); break
    case 'side-close': toggleSide(false); break
    case 't-tab': topicTab = el.dataset.sub || ''; lsSet('s3.topicTab', topicTab); break
    case 'yt': playing.add(el.dataset.id); el.outerHTML = ytEmbed(el.dataset.id, true); break
    case 'lv': { const [sid, tid] = el.closest('[data-lvseg]').dataset.lvseg.split('/'); setLv(sid, tid, +el.dataset.l); if (r.a === 'map' || !r.a) render(); break }
    case 'lv-cycle': setLv(r.subj, el.dataset.t, (lv(r.subj, el.dataset.t) + 1) % 4); render(); break
    case 'tick': {
      for (const k of el.dataset.k.split(' ')) setDone(r.subj, k, el.checked)
      if (el.checked && el.dataset.t && lv(r.subj, el.dataset.t) < 2) setLv(r.subj, el.dataset.t, 2)
      render(); break
    }
    case 'ask-topic': ask('Explain this topic simply, then tell me exactly what to write for an 8-mark answer.'); break
    case 'sim-first': simStep(sim.id, 0); break
    case 'sim-prev': simStep(sim.id, players.get(sim.id).i - 1); break
    case 'sim-next': simStep(sim.id, players.get(sim.id).i + 1); break
    case 'sim-last': simStep(sim.id, Infinity); break
    case 'sim-play': simPlay(sim.id); break
    case 'sim-reset': { const P = players.get(sim.id); P.p = { ...P.def }; buildSim(sim.id); break }
    case 'sim-preset': {
      const P = players.get(sim.id), pr = SIMS[P.name].presets?.[+el.dataset.k]
      if (pr) {
        P.p = simParams(P.name, pr.q); buildSim(sim.id)
        if (r.a === 'viz') history.replaceState(null, '', `#${r.subj}/viz/${refStr({ name: P.name, q: P.p })}`)
      }
      break
    }
    case 'sim-pick': {
      const slot = el.closest('section').querySelector('.sim-slot'), refs = JSON.parse(slot.dataset.refs)
      stopAllSims(); slot.innerHTML = simHtml(parseRef(refs[+el.dataset.k])); mountSims(slot)
      for (const b of $$('[data-act=sim-pick]', el.parentElement)) b.setAttribute('aria-selected', String(b === el)); break
    }
    case 'pyq-sim': {
      const slot = el.closest('.pyq').querySelector('.pyq-sim')
      if (slot.innerHTML) { slot.innerHTML = ''; el.textContent = '▶ Visualize this question' } else { slot.innerHTML = simHtml(parseRef(el.dataset.ref)); mountSims(slot); el.textContent = 'Hide visualiser' }
      break
    }
    case 'pyq-unit': pyqF.u = +el.dataset.u; applyPyqFilter(); break
    case 'pyq-topic': pyqF.t = el.dataset.t; applyPyqFilter(); if (pyqF.t) $('.pyq-filter')?.scrollIntoView({ block: 'start', behavior: 'smooth' }); break
    case 'pyq-open': { const ds = $$('.pyq:not([hidden]) .pyq-a'), open = !ds.every((d) => d.open); ds.forEach((d) => { d.open = open }); el.textContent = open ? 'Close all answers' : 'Open all answers'; break }
    case 'fc-flip': case 'fc-again': case 'fc-know': case 'fc-prev': case 'fc-shuffle': case 'fc-resetk': {
      const st = cardSt[r.subj], R = C.rev, K = known[r.subj]
      const pool = st.order.filter((i) => !st.skip || !K[hash(R.cards[i].q)])
      if (act === 'fc-flip') st.show = !st.show
      else if (act === 'fc-prev') { st.i = Math.max(0, st.i - 1); st.show = false }
      else if (act === 'fc-again') { st.i = (st.i + 1) % pool.length; st.show = false }
      else if (act === 'fc-know') { K[hash(R.cards[pool[st.i]].q)] = 1; lsSet('s3.known', known); if (!st.skip) st.i = (st.i + 1) % pool.length; st.show = false }
      else if (act === 'fc-shuffle') { st.order.sort(() => Math.random() - 0.5); st.i = 0; st.show = false }
      else { known[r.subj] = {}; lsSet('s3.known', known); st.i = 0 }
      $('.rbody').innerHTML = cardsHtml({ id: r.subj }, R); break
    }
    case 'quiz': { const li = el.closest('.qz'); (quizA[r.subj] ??= {})[li.dataset.h] = +el.dataset.i; lsSet('s3.quiz', quizA); const y = scrollY; $('.rbody').innerHTML = quizHtml({ id: r.subj }, C.rev); scrollTo(0, y); break }
    case 'quiz-reset': quizA[r.subj] = {}; lsSet('s3.quiz', quizA); $('.rbody').innerHTML = quizHtml({ id: r.subj }, C.rev); break
    case 'run': runCode(el.closest('.runner')); break
    case 'code-copy': navigator.clipboard.writeText($('.editor', el.closest('.runner')).value).then(() => toast('Program copied')); break
    case 'code-reset': {
      const box = el.closest('.runner'), key = box.dataset.code, [sid, tid, k] = key.split('/')
      delete codeEdits[key]; lsSet('s3.code', codeEdits)
      const c = CACHE_SYNC[sid].byId[tid].code[+k]; box.outerHTML = codeHtml(key, c); mountEditors($('#view')); break
    }
    case 'chat-toggle': toggleDock(); break
    case 'chat-close': toggleDock(false); break
    case 'chat-new': { const t = { id: uid(), title: 'New chat', msgs: [], at: Date.now() }; chats.threads.unshift(t); chats.cur = t.id; saveChats(); renderThreads(); renderMsgs(); $('#prompt').focus(); break }
    case 'chat-del': { if (busy) return; const t = curThread(); if (!STATIC) fetch('/api/chat/stop', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ threadId: t.id }) }).catch(() => {}); chats.threads = chats.threads.filter((x) => x !== t); chats.cur = chats.threads[0]?.id || null; saveChats(); renderThreads(); renderMsgs(); break }
    case 'chat-full': { const d = $('#dock'), on = d.classList.toggle('full'); el.setAttribute('aria-pressed', String(on)); break }
    case 'chat-stop': ctrl?.abort(); if (!STATIC) fetch('/api/chat/stop', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ threadId: curThread().id }) }).catch(() => {}); curThread().started = false; break
    case 'chip': ask(el.textContent); break
  }
})
document.addEventListener('input', (e) => {
  const el = e.target
  if (el.matches('[data-act=sim-seek]')) simStep(el.closest('[data-sim]').id, +el.value)
  else if (el.matches('.pyq-q')) { pyqF.q = el.value; applyPyqFilter() }
})
document.addEventListener('change', (e) => {
  const el = e.target
  if (el.matches('[data-act=sim-speed]')) { const id = el.closest('[data-sim]').id, P = players.get(id); P.speed = +el.value; if (P.timer) simPlay(id, true) }
  else if (el.matches('[data-act=fc-skip]')) { const r = route(); cardSt[r.subj].skip = el.checked; cardSt[r.subj].i = 0; $('.rbody').innerHTML = cardsHtml({ id: r.subj }, CACHE_SYNC[r.subj].rev) }
  else if (el.id === 'thread-sel') { chats.cur = el.value; saveChats(); renderMsgs() }
})
document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && e.target.dataset?.enter === 'submit') { e.preventDefault(); e.target.form?.requestSubmit() } })
document.addEventListener('submit', (e) => {
  const f = e.target
  if (f.dataset.form === 'sim') {
    e.preventDefault(); const id = f.closest('[data-sim]').id, P = players.get(id)
    P.p = { ...P.p, ...Object.fromEntries(new FormData(f)) }; buildSim(id); simPlay(id, true)
    const r = route()
    if (r.a === 'viz') history.replaceState(null, '', `#${r.subj}/viz/${refStr({ name: P.name, q: P.p })}`)
  } else if (f.id === 'composer') { e.preventDefault(); const ta = $('#prompt'), t = ta.value; ta.value = ''; ta.style.height = ''; send(t) }
})
$('#prompt').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); $('#composer').requestSubmit() } })
$('#prompt').addEventListener('input', (e) => { const ta = e.target; ta.style.height = ''; ta.style.height = Math.min(200, ta.scrollHeight) + 'px' })
document.addEventListener('keydown', (e) => {
  const tgt = e.target, typing = tgt.matches?.('input, textarea, select, [contenteditable]')
  if (e.key === 'Escape') { if (document.body.classList.contains('side-open')) { document.body.classList.remove('side-open'); paintSideBtn() } else if (!$('#dock').hidden && tgt.closest?.('#dock')) toggleDock(false) }
  if (typing || e.metaKey || e.ctrlKey || e.altKey) return
  if (e.key === 'C' && e.shiftKey) { e.preventDefault(); toggleDock(); return }
  const sim = tgt.closest?.('[data-sim]') || (players.size === 1 ? document.getElementById([...players.keys()][0]) : null)
  if (sim && players.has(sim.id) && !tgt.closest?.('#dock')) {
    const P = players.get(sim.id)
    if (e.key === 'ArrowRight') { e.preventDefault(); simStep(sim.id, P.i + 1); return }
    if (e.key === 'ArrowLeft') { e.preventDefault(); simStep(sim.id, P.i - 1); return }
    if (e.key === 'Home') { e.preventDefault(); simStep(sim.id, 0); return }
    if (e.key === 'End') { e.preventDefault(); simStep(sim.id, Infinity); return }
    if (e.key === ' ' && (tgt.closest?.('[data-sim]') || route().a === 'viz')) { e.preventDefault(); simPlay(sim.id); return }
  }
  if (e.key === ' ' && $('.fc') && route().a === 'revise') { e.preventDefault(); $('.fc').click() }
})

// theme
function applyTheme() {
  if (S.theme === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = S.theme || 'light'
  $('#theme-btn').textContent = { auto: '◐', light: '☀', dark: '☾' }[S.theme] || '☀'
  $('#theme-btn').title = `Theme: ${S.theme}`
}
$('#theme-btn').addEventListener('click', () => { S.theme = { auto: 'light', light: 'dark', dark: 'auto' }[S.theme] || 'auto'; save(); applyTheme() })

await loadState()
applyTheme()
for (const s of SUBJ) if (!s.href) loadSubj(s.id).then((C) => { CACHE_SYNC[s.id] = C })
await Promise.all(SUBJ.filter((s) => !s.href).map((s) => loadSubj(s.id).then((C) => { CACHE_SYNC[s.id] = C })))
addEventListener('resize', paintSideBtn)
render(); paintCount(); setInterval(paintCount, 30000)
startSync()
