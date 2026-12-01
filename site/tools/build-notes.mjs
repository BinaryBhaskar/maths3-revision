// Builds public/notes.json from the HTML notes in ../parts and sir's transcribed notes.
// Maths is pre-rendered with KaTeX so the browser only inserts HTML.
// Run: npm run build-notes   (start.command runs it when the parts are newer than notes.json)
import { readFileSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import katex from 'katex'
import { Marked } from 'marked'
import markedKatex from 'marked-katex-extension'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const PARTS = join(ROOT, '..', 'parts')
const read = (f) => readFileSync(join(PARTS, f), 'utf8')

const decode = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
const tex = (s, displayMode) => katex.renderToString(decode(s.trim()), { displayMode, throwOnError: false, strict: 'ignore' })
let mathCount = 0
const math = (html) => html
  .replace(/\\\[([\s\S]+?)\\\]/g, (_, m) => { mathCount++; return tex(m, true) })
  .replace(/\\\(([\s\S]+?)\\\)/g, (_, m) => { mathCount++; return tex(m, false) })

const md = new Marked({ gfm: true })
md.use(markedKatex({ throwOnError: false, nonStandard: true }))

// ───────── split a unit file into h3 sections ─────────
function body(file, id) {
  const src = read(file)
  const a = src.indexOf(`<section class="view" id="${id}">`)
  const b = src.indexOf('</section>', a)
  if (a < 0 || b < 0) throw new Error(`section ${id} not found in ${file}`)
  return src.slice(src.indexOf('>', a) + 1, b)
}
const SECTIONS = {} // id -> { title, html }
function splitH3(html) {
  const re = /<h3 id="([^"]+)">([\s\S]*?)<\/h3>/g
  const hits = [...html.matchAll(re)]
  hits.forEach((m, i) => {
    const end = i + 1 < hits.length ? hits[i + 1].index : html.length
    const title = m[2].replace(/<span class="num">[^<]*<\/span>/, '').replace(/<[^>]+>/g, '').trim()
    SECTIONS[m[1]] = { title, html: html.slice(m.index, end).trim() }
  })
}
for (const [f, id] of [['p1_u1.html', 'u1'], ['p2_u2.html', 'u2'], ['p3_u3.html', 'u3'], ['p4_u4.html', 'u4'], ['p5_u5.html', 'u5'], ['p7_formulas.html', 'formulas']]) splitH3(body(f, id))

// past papers: whole paper + each solved block by its label
const pyqHtml = body('p6_pyq.html', 'pyq')
splitH3(pyqHtml)
function exBlocks(html) {
  const out = []
  let i = 0
  while ((i = html.indexOf('<div class="ex">', i)) >= 0) {
    let depth = 0, j = i
    const re = /<div\b|<\/div>/g
    re.lastIndex = i
    let m
    while ((m = re.exec(html))) { depth += m[0] === '</div>' ? -1 : 1; if (!depth) { j = m.index + 6; break } }
    if (j === i) throw new Error('Unclosed <div> in a solved block near: ' + html.slice(i, i + 120))
    out.push(html.slice(i, j)); i = j
  }
  return out
}
const PAPER = { 'pyq-2324': '2023-24', 'pyq-2425': '2024-25', 'pyq-2526': '2025-26' }
const pyq = {}
for (const [sid, year] of Object.entries(PAPER)) {
  pyq[year] = {}
  for (const b of exBlocks(SECTIONS[sid].html)) {
    const src = b.match(/<span class="src">([^<]*)<\/span>/)?.[1]
    if (src) pyq[year][src.replace(/\s+/g, ' ').trim()] = b
  }
}

// plan / start page (drop the stale 7-day plan and the video list: videos now live on topic pages)
let plan = body('p0_head.html', 'plan')
plan = plan.replace(/<h4>The 7-day plan<\/h4>[\s\S]*?(?=<h4>)/, '').replace(/<h4>Videos from your playlist<\/h4>[\s\S]*?(?=<h4>)/, '')
plan = plan.replace(/<div class="view-head">[\s\S]*?<\/div>\s*/, '')

// sir's transcribed notes
const hw = readFileSync(join(ROOT, 'agy', 'sources', 'handwritten_transcribed.md'), 'utf8')
const hwPart = (h) => { const a = hw.indexOf(h); const b = hw.indexOf('\n## ', a + 3); return hw.slice(hw.indexOf('\n', a) + 1, b < 0 ? undefined : b) }
const sirInverse = md.parse(hwPart('## Inverse operator of Δ').replace(" If the student follows sir's sheet, point this out.", ''))
const sirU5 = md.parse(hwPart('## Unit 5 extra practice'))

// ───────── pages ─────────
const sec = (...ids) => ids.map((id) => { if (!SECTIONS[id]) throw new Error(`missing section ${id}`); return SECTIONS[id].html }).join('\n')
const sirBlock = (id, title, html) => `<h3 id="${id}"><span class="num">★</span>${title}</h3>\n<div class="sir">${html}</div>`

const yt = (id, title) => ({ id, title })
const TOPIC_PAGES = {
  't-err': { s: ['u1-types', 'u1-measure', 'u1-sig', 'u1-gen', 'u1-fwd'], v: [yt('u4NBjIv5aQQ', 'Significant digits & relative approximate error')] },
  't-ls': { s: ['u1-ls', 'u1-mpv'], v: [yt('Gz9pf5LHaUg', 'Least squares: fitting a straight line')], code: ['fit_line', 'fit_parabola', 'fit_exp'] },
  't-mpv': { s: ['u1-mom'], v: [yt('PPV5INXzmKk', 'Curve fitting by the method of moments')] },
  't-bisrf': { s: ['u2-loc', 'u2-bis', 'u2-rf', 'u2-sec'], v: [yt('gyA68tD7oO4', 'Bisection (your playlist)'), yt('X19CiBx9gRM', 'Regula falsi (your playlist)')], code: ['bisection', 'regula_falsi', 'secant'] },
  't-nr': { s: ['u2-nr', 'u2-nrs', 'u2-it', 'u2-ord'], v: [yt('lr3DklGF4oI', 'Newton-Raphson method'), yt('c_Esgec6szc', 'Bakhshali square roots (your playlist)')], code: ['newton_raphson', 'iteration'] },
  't-gj': { s: ['u2-ge', 'u2-gj'], v: [yt('1_LoKI-qh5U', 'Gauss elimination (your playlist)'), yt('U1Ll88RfsTE', 'Gauss-Jordan method')], code: ['gauss_elimination', 'gauss_jordan'] },
  't-jgs': { s: ['u2-jgs'], v: [yt('UKYpwlkEGzI', 'Jacobi (your playlist)'), yt('3_wt_EQG1WY', 'Gauss-Seidel (your playlist)')], code: ['jacobi', 'gauss_seidel'] },
  't-ops': { s: ['u3-ops', 'u3-rel', 'u3-fact', 'u3-zero'], sir: ['u3-sir-inv', 'Sir’s notes: the inverse operator Δ⁻¹', sirInverse], v: [yt('lZx-orTasMs', 'Shift, forward & backward difference operators')], code: ['diff_table'] },
  't-newton': { s: ['u3-miss', 'u3-newton'], v: [yt('JISSNvfXxA8', 'Newton forward & backward interpolation')], code: ['newton_forward', 'newton_backward'] },
  't-lag': { s: ['u3-lag', 'u3-inv', 'u3-dd'], v: [yt('OKvbhSOe7IQ', 'Lagrange & Newton divided differences')], code: ['lagrange', 'divided_diff'] },
  't-diff': { s: ['u4-diff', 'u4-max'], v: [yt('kBTC_giSf_4', 'Maxima/minima of a tabulated function')] },
  't-int': { s: ['u4-int', 'u4-err', 'u4-rom', 'u4-dbl'], v: [yt('H2sMA3Uar7w', 'Trapezoidal, Simpson 1/3 and 3/8 rules')] },
  't-de': { s: ['u4-de', 'u4-form', 'u4-sim'], v: [yt('Bc1FZL4VJqY', 'Linear difference equations: the CF')] },
  't-ode': { s: ['u5-tay', 'u5-eul', 'u5-meul', 'u5-rk', 'u5-rks'], sir: ['u5-sir-extra', 'Sir’s Unit 5 extra practice', sirU5], v: [yt('Iy8xmUfDk80', 'Euler (your playlist)'), yt('ZP9kZQJnY40', 'Taylor series method'), yt('NJ7Cr-7oAcQ', 'Runge-Kutta 4th order')] },
  't-lap': { s: ['u5-cls', 'u5-lap', 'u5-poi'], v: [yt('w2k8YYsuk0U', 'Standard five-point formula'), yt('U7oWqW_FKBc', 'Laplace by Liebmann iteration')] },
}
const UNIT_OF = (t) => +t.match(/^u(\d)/)?.[1]
const pages = {}
pages.start = { title: 'How to use these notes', group: 'start', html: plan }
for (const [id, p] of Object.entries(TOPIC_PAGES)) {
  pages[id] = { group: `u${UNIT_OF(p.s[0])}`, sections: [...p.s, ...(p.sir ? [p.sir[0]] : [])], videos: p.v, code: p.code || [],
    html: sec(...p.s) + (p.sir ? '\n' + sirBlock(...p.sir) : '') }
}
for (const u of [1, 2, 3, 4, 5]) pages[`u${u}-2m`] = { title: '2-mark answers', group: `u${u}`, sections: [`u${u}-2m`], html: sec(`u${u}-2m`) }
for (const [sid, year] of Object.entries(PAPER)) pages[sid] = { title: `${year} paper, solved`, group: 'pyq', sections: [sid], html: SECTIONS[sid].html }
pages.formulas = { title: 'Formula sheet', group: 'ref', sections: ['f-u1', 'f-u2', 'f-u3', 'f-u4', 'f-u5'], html: sec('f-u1', 'f-u2', 'f-u3', 'f-u4', 'f-u5') }

// every section must land on a page
const used = new Set(Object.values(pages).flatMap((p) => p.sections || []))
const orphans = Object.keys(SECTIONS).filter((s) => !used.has(s))
if (orphans.length) console.warn('sections not on any page:', orphans.join(', '))

// ───────── clean + render ─────────
const anchors = { plan: 'start', u1: 't-err', u2: 't-bisrf', u3: 't-ops', u4: 't-diff', u5: 't-ode', pyq: 'pyq-2324' }
for (const [pid, p] of Object.entries(pages)) for (const s of p.sections || []) anchors[s] = pid
const known = new Set([...Object.keys(SECTIONS), ...Object.keys(anchors)])
const clean = (h) => math(h
  .replace(/\s*<a class="video"[^>]*>[\s\S]*?<\/a>/g, '')
  .replace(/<p>\s*<\/p>/g, '')
  .replace(/href="#([\w-]+)"/g, (m, id) => known.has(id) ? `href="#notes/${id}"` : m))
for (const p of Object.values(pages)) p.html = clean(p.html)
for (const y in pyq) for (const k in pyq[y]) pyq[y][k] = clean(pyq[y][k])

const out = { built: new Date().toISOString(), pages, anchors, pyq }
writeFileSync(join(ROOT, 'public', 'notes.json'), JSON.stringify(out))
console.log(`notes.json: ${Object.keys(pages).length} pages, ${Object.values(pyq).reduce((a, y) => a + Object.keys(y).length, 0)} solved PYQ blocks, ${mathCount} formulas`)
