import { FIGS } from './figs.js'
import { zoomable } from './circ.js'
// Markdown + KaTeX + C/C++/Python/Kotlin colouring, shared by the Sem-3 hub (copied from app.js).
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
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
const figCache = new Map()
const figSvg = (name, text) => { const key = name + '\n' + text; if (!figCache.has(key)) { let v = ''; try { v = FIGS[name]?.(text) || '' } catch (e) { console.warn('fig', name, e) } figCache.set(key, v) } return figCache.get(key) }
md.use({ renderer: { code({ text, lang }) {
  const l = (lang || '').split(/\s/)[0], pre = `<pre><code class="hl${l ? ' language-' + esc(l) : ''}">${hl(text, l)}</code></pre>`
  const fig = /\bfig=([\w-]+)/.exec(lang || '')?.[1], svg = fig && figSvg(fig, text)
  if (l === 'notes') {
    // ```notes img=de/img/x.webp fig=NAME: a cutout of the handwritten class notes (body = caption), with the drawing beside it when fig is given
    const im = /\bimg=([\w./-]+)/.exec(lang || '')?.[1], cap = text.trim() ? `<figcaption class="fig-note">${md.parseInline(text.trim())}</figcaption>` : ''
    const pic = im ? `<img class="fig-img" src="/content/${esc(im)}" alt="Handwritten class notes${text.trim() ? ': ' + esc(text.trim().replace(/[*_`]/g, '')) : ''}" loading="lazy">` : ''
    if (svg) return `<div class="fig-pair"><div class="fig-src"><div class="fig-cap">From the notes</div>${pic}${cap}</div><figure class="fig-svg"><div class="fig-cap">Drawn</div>${zoomable(svg)}</figure></div>\n`
    return `<figure class="fig-solo"><div class="fig-cap">From the notes</div>${pic}${cap}</figure>\n`
  }
  if (!svg) return pre + '\n'
  const img = /\bimg=([\w./-]+)/.exec(lang || '')?.[1]
  const src = img ? `<img class="fig-img" src="/content/${esc(img)}" alt="Handwritten class notes" loading="lazy">${pre}` : pre
  return `<div class="fig-pair"><div class="fig-src"><div class="fig-cap">From the notes</div>${src}</div><figure class="fig-svg"><div class="fig-cap">Drawn</div>${zoomable(svg)}</figure></div>\n`
} } })
const renderMd = (s) => { try { return md.parse(mdPre(s || '')) } catch (e) { return `<pre>${esc(s)}</pre>` } }
const mdCache = new Map()
const mdc = (s) => { if (!mdCache.has(s)) mdCache.set(s, renderMd(s)); return mdCache.get(s) }
export { hl, renderMd, mdc }
