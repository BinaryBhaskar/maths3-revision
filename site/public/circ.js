// SVG schematics for the DE simulations and the vector copies of the notes' text diagrams.
// Wires carry a value: 1 (lit, current flowing), 0 (low) or unknown (dashed, not reached yet).
// A step index k decides how far the signal has travelled: parts with time t ≤ k are known,
// parts with t === k are "now" (thick, with moving dots showing the current).
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const r1 = (n) => Math.round(n * 10) / 10
export const vc = (v) => (v === 1 || v === true ? 'v1' : v === 0 || v === false ? 'v0' : 'vx')
const tc = (v) => (v === 1 || v === true ? 'b1' : v === 0 || v === false ? 'b0' : 'bq')
const NEG = new Set(['nand', 'nor', 'xnor', 'not'])
export const EVAL = {
  and: (a) => +a.every(Boolean), or: (a) => +a.some(Boolean), xor: (a) => a.reduce((x, y) => x ^ y, 0),
  nand: (a) => 1 - a.every(Boolean), nor: (a) => 1 - a.some(Boolean), xnor: (a) => 1 - a.reduce((x, y) => x ^ y, 0),
  not: (a) => 1 - a[0], buf: (a) => +a[0],
}

export class Sch {
  constructor() { this.W = []; this.G = []; this.T = []; this.defs = new Set() }
  // orthogonal polyline through points; v = value; now = signal just arrived
  wire(pts, v, now = false, cls = '') {
    const d = 'M' + pts.map((p) => `${r1(p[0])} ${r1(p[1])}`).join('L')
    this.W.push(`<path class="w ${vc(v)}${now ? ' now' : ''}${cls ? ' ' + cls : ''}" d="${d}"/>`)
    if (now && (v === 1 || v === true)) this.W.push(`<path class="flow" d="${d}"/>`)
    return this
  }
  arrow(pts, cls = '', both = false) {
    const d = 'M' + pts.map((p) => `${r1(p[0])} ${r1(p[1])}`).join('L')
    this.W.push(`<path class="ln ${cls}" d="${d}" marker-end="url(#cx-ah)"${both ? ' marker-start="url(#cx-ah)"' : ''}/>`)
    this.defs.add('ah')
    return this
  }
  // a → b with one vertical jog at x = mx
  link(a, b, v, now, mx) { if (Math.abs(a[1] - b[1]) < 0.5) return this.wire([a, b], v, now); const m = mx ?? (a[0] + b[0]) / 2; return this.wire([a, [m, a[1]], [m, b[1]], b], v, now) }
  dot(x, y, v) { this.G.push(`<circle class="dt ${vc(v)}" cx="${r1(x)}" cy="${r1(y)}" r="3"/>`); return this }
  text(x, y, s, o = {}) { this.T.push(`<text class="t${o.cls ? ' ' + o.cls : ''}" x="${r1(x)}" y="${r1(y)}"${o.a ? ` text-anchor="${o.a}"` : ''}${o.size ? ` font-size="${o.size}"` : ''}>${o.raw ? s : esc(s)}</text>`); return this }
  val(x, y, v, a = 'start') { if (v === null || v === undefined) return this; return this.text(x, y, String(+v), { cls: 'bv ' + tc(v), a }) }
  // input / output label with its value: "A = 1"
  pinLabel(x, y, name, v, a = 'end') {
    this.T.push(`<text class="t pl" x="${r1(x)}" y="${r1(y + 4)}" text-anchor="${a}">${esc(name)}${v === null || v === undefined ? '' : `<tspan class="bv ${tc(v)}"> ${+v}</tspan>`}</text>`)
    return this
  }
  // logic gate pointing right; left edge x, centre yc, n inputs. Returns pins.
  gate(type, x, yc, n = 2, v = null, o = {}) {
    const base = type === 'not' || type === 'buf' ? 'buf' : type.replace(/^n(?=and|or)|^x?n(?=or)/, '').replace(/^xn/, 'x')
    const kind = type === 'xnor' ? 'xor' : type === 'nand' ? 'and' : type === 'nor' ? 'or' : base
    const h = kind === 'buf' ? 22 : Math.max(28, n * 14), top = yc - h / 2
    let d, extra = '', W
    if (kind === 'and') { W = 40; d = `M${x} ${top}H${x + 20}A20 ${h / 2} 0 0 1 ${x + 20} ${top + h}H${x}Z` }
    else if (kind === 'or') { W = 40; d = `M${x} ${top}Q${x + 26} ${top} ${x + 40} ${yc}Q${x + 26} ${top + h} ${x} ${top + h}Q${x + 10} ${yc} ${x} ${top}Z` }
    else if (kind === 'xor') { W = 46; const s = x + 6; d = `M${s} ${top}Q${s + 26} ${top} ${s + 40} ${yc}Q${s + 26} ${top + h} ${s} ${top + h}Q${s + 10} ${yc} ${s} ${top}Z`; extra = `<path class="gx" d="M${x} ${top}Q${x + 10} ${yc} ${x} ${top + h}"/>` }
    else { W = 24; d = `M${x} ${yc - 11}L${x + 24} ${yc}L${x} ${yc + 11}Z` }
    const neg = NEG.has(type), ox = x + W + (neg ? 7 : 0)
    const cls = `g${v === 1 ? ' on' : ''}${o.now ? ' now' : ''}${o.dim ? ' dim' : ''}`
    let svg = `${extra}<path class="${cls}" d="${d}"/>${neg ? `<circle class="${cls}" cx="${x + W + 3.5}" cy="${yc}" r="3.5"/>` : ''}`
    const px = kind === 'or' ? x + 6 : kind === 'xor' ? x + 4 : x
    const ins = Array.from({ length: n }, (_, i) => [px, top + (i + 0.5) * h / n])
    if (o.down) {
      // rotate 90° clockwise about (x, yc): (dx, dy) → (-dy, dx); place so the old left-centre sits at o.down = [cx, top]
      const [cx, ty] = o.down
      this.G.push(`<g transform="translate(${cx - (-0)} ${ty}) rotate(90) translate(${-x} ${-yc})">${svg}</g>`)
      const map = ([px2, py2]) => [cx - (py2 - yc), ty + (px2 - x)]
      const out = map([ox, yc])
      if (v !== null && v !== undefined && !o.noVal) this.text(out[0] + 7, out[1] + 12, String(+v), { cls: 'bv gv ' + tc(v) })
      return { ins: ins.map(map), out, h, W: ox - x }
    }
    this.G.push(svg)
    if (v !== null && v !== undefined && !o.noVal) this.text(ox + 4, yc - 6, String(+v), { cls: 'bv gv ' + tc(v) })
    if (o.label) this.text(x + W / 2, top - 5, o.label, { cls: 'gl', a: 'middle' })
    return { ins, out: [ox, yc], h, W: ox - x }
  }
  box(x, y, w, h, o = {}) {
    this.G.push(`<rect class="bx${o.on ? ' on' : ''}${o.now ? ' now' : ''}${o.dim ? ' dim' : ''}${o.cls ? ' ' + o.cls : ''}" x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${o.rx ?? 6}"/>`)
    const lines = o.title ? String(o.title).split('\n') : []
    lines.forEach((ln, i) => this.text(x + w / 2, y + h / 2 + 4 + (i - (lines.length - 1) / 2) * 15, ln, { cls: o.tcls || 'bt', a: 'middle' }))
    return this
  }
  // flip-flop: inputs on the left (top/bottom), clock in the middle, Q and Q' on the right
  ff(x, y, o = {}) {
    const w = 60, h = 72, ins = o.ins || ['D'], q = o.q
    this.box(x, y, w, h, { on: q === 1, now: o.now, dim: o.dim })
    const iy = ins.length === 2 ? [y + 16, y + 56] : [y + 16]
    ins.forEach((s, i) => this.text(x + 5, iy[i] + 4, s, { cls: 'pn' }))
    const cy = ins.length === 2 ? y + 36 : y + 50
    this.G.push(`<path class="ck" d="M${x} ${cy - 6}L${x + 8} ${cy}L${x} ${cy + 6}"/>`)
    if (o.neg) this.G.push(`<circle class="g" cx="${x - 4}" cy="${cy}" r="3.5"/>`)
    this.text(x + w - 5, y + 20, 'Q', { cls: 'pn', a: 'end' })
    this.text(x + w - 5, y + 60, "Q'", { cls: 'pn', a: 'end' })
    if (o.name) this.text(x + w / 2, y - 6, o.name, { cls: 'gl', a: 'middle' })
    if (q !== undefined && q !== null) this.text(x + w / 2 + 2, y + 44, String(q), { cls: 'big ' + tc(q), a: 'middle' })
    return { ins: iy.map((yy) => [x, yy]), clk: [x - (o.neg ? 8 : 0), cy], q: [x + w, y + 16], qn: [x + w, y + 56], top: [x + w / 2, y], bot: [x + w / 2, y + h], w, h }
  }
  svg(W, H, label = 'Circuit diagram', cls = '') {
    const defs = this.defs.has('ah') ? '<defs><marker id="cx-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="ah"/></marker></defs>' : ''
    return `<svg class="cx${cls ? ' ' + cls : ''}" viewBox="0 0 ${r1(W)} ${r1(H)}" style="--w:${Math.round(W * 1.9)}px" role="img" aria-label="${esc(label)}">${defs}${this.W.join('')}${this.G.join('')}${this.T.join('')}</svg>`
  }
}
const at = (t, k) => ({ known: t <= k, now: t === k })

// ───────── expression → gate tree ─────────
export const V = (name) => ({ op: 'var', name })
const mk = (op) => (...kids) => ({ op, kids })
export const AND = mk('and'), OR = mk('or'), XOR = mk('xor'), NAND = mk('nand'), NOR = mk('nor'), XNOR = mk('xnor')
export const NOT = (x) => ({ op: 'not', kids: [x] })
export function evalNode(nd, env) {
  if (nd.op === 'var') return +env[nd.name]
  if (nd.op === 'const') return nd.v
  return EVAL[nd.op](nd.kids.map((k) => evalNode(k, env)))
}
// same grammar as the logic sim: + OR, ^ XOR, juxtaposition AND, ' NOT, single-letter variables
export function parseAst(src) {
  const s = String(src || '').replace(/\s+/g, '').replace(/[’`′]/g, "'").replace(/[·*.&∧]/g, '').replace(/⊕/g, '^').replace(/[|∨]/g, '+')
  let i = 0
  const chain = (op, sub, sep) => { const xs = [sub()]; while (sep()) xs.push(sub()); return xs.length === 1 ? xs[0] : { op, kids: xs.flatMap((x) => (x.op === op && !x.par ? x.kids : [x])) } }
  const or = () => chain('or', xor, () => (s[i] === '+' ? (i++, true) : false))
  const xor = () => chain('xor', and, () => (s[i] === '^' ? (i++, true) : false))
  const and = () => chain('and', un, () => i < s.length && /[A-Za-z01(]/.test(s[i]))
  const un = () => {
    let a; const c = s[i]
    if (c === '(') { i++; a = or(); i++; a = { ...a, par: true } }
    else if (/[A-Za-z]/.test(c || '')) { i++; a = V(c) }
    else { i++; a = { op: 'const', v: +c } }
    while (s[i] === "'") { i++; a = NOT(a) }
    return a
  }
  return or()
}
const leaves = (nd) => (nd.kids ? nd.kids.flatMap(leaves) : [nd])
// roots: [{ name, node }]; env: variable values (or null for a blank figure); k: step (gate level reached)
export function exprSvg(roots, env, k = Infinity, o = {}) {
  const S = new Sch(), P = o.pitch || 22, colW = 92, X0 = 46
  let row = 0, maxL = 0
  const place = (nd) => {
    if (!nd.kids) { nd.y = 22 + row * P; row++; nd.L = 0; return }
    nd.kids.forEach(place)
    nd.L = 1 + Math.max(...nd.kids.map((c) => c.L)); maxL = Math.max(maxL, nd.L)
    nd.y = nd.kids.reduce((a, c) => a + c.y, 0) / nd.kids.length
  }
  roots.forEach((r) => { place(r.node); row += 0.7 })
  const val = (nd) => (env ? (nd.v ??= evalNode(nd, env)) : null)
  const gx = (L) => X0 + 30 + (L - 1) * colW
  const Xend = gx(maxL || 1) + (maxL ? 58 : 0) + 20
  const draw = (nd) => {
    const t = nd.t ?? nd.L, st = at(t, k)
    if (!nd.kids) {
      const v = val(nd)
      if (!nd.done) { S.pinLabel(X0 - 8, nd.y, nd.op === 'const' ? String(nd.v) : nd.name, st.known ? v : null); nd.done = 1 }
      return { out: [X0, nd.y], v: st.known ? v : null, now: st.now }
    }
    const kids = nd.kids.map(draw)
    const g = S.gate(nd.op, gx(nd.L), nd.y, nd.kids.length, st.known ? val(nd) : null, { now: st.now && k !== Infinity })
    kids.forEach((c, i) => { const n = kids.length, rank = Math.min(i, n - 1 - i); S.link(c.out, g.ins[i], c.v, c.now && k !== Infinity, g.ins[i][0] - 10 - 7 * rank) })
    return { out: g.out, v: st.known ? val(nd) : null, now: st.now }
  }
  roots.forEach((r) => {
    const o2 = draw(r.node)
    const end = r.node.kids ? o2.out : [X0, r.node.y]
    S.wire([end, [Xend, end[1]]], o2.v, o2.now && k !== Infinity)
    S.pinLabel(Xend + 6, end[1], r.name, o2.v, 'start')
  })
  return S.svg(Xend + 70, 22 + row * P - P * 0.3, o.label || 'Gate circuit', o.cls)
}
// NAND/NOR-only circuit from lines like "G3 = NAND(G1, G2) = A + B"; env gives input values,
// k the step (gate column k+1 settles at step k+1). Returns the svg; gs (with .v) via o.out.
export function univSvg(text, env = null, k = Infinity, o2 = {}) {
  const P = (x) => x.replace(/'/g, '′')
  const gs = []
  for (const line of text.split('\n')) {
    const m = line.match(/^\s*(G\d+)\s*=\s*(NAND|NOR)\(\s*(\w+)\s*,\s*(\w+)\s*\)\s*(?:=\s*(.*))?$/)
    if (m) gs.push({ id: m[1], type: m[2].toLowerCase(), src: [m[3], m[4]], expr: P((m[5] || '').split('=').pop().trim()) })
  }
  if (!gs.length) return ''
  const by = Object.fromEntries(gs.map((g) => [g.id, g]))
  const col = (g) => g.col ??= Math.max(0, ...g.src.map((x) => (by[x] ? col(by[x]) + 1 : 0)))
  gs.forEach(col)
  const nc = Math.max(...gs.map((g) => g.col)) + 1, cols = Array.from({ length: nc }, (_, c) => gs.filter((g) => g.col === c))
  const rows = Math.max(...cols.map((c) => c.length)), H = rows * 78 + (rows > 1 ? 30 : 50), X0 = 110
  const DX = Math.max(150, 96 + Math.max(...gs.slice(0, -1).map((g) => g.expr.length)) * 6.6)
  const S = new Sch(), pins = {}, live = env && k !== Infinity
  const vOf = (x) => (by[x] ? by[x].v : env ? env[x] : null)
  if (env) gs.forEach((g) => { g.v = EVAL[g.type](g.src.map(vOf)) })
  const kn = (g) => (env && g.col + 1 <= k ? g.v : null), inV = (x) => (by[x] ? kn(by[x]) : env ? env[x] : null)
  const nowG = (g) => live && g.col + 1 === k, nowIn = (x) => (by[x] ? nowG(by[x]) : live && k === 0)
  if (o2.out) o2.out.gs = gs
  cols.forEach((c, ci) => c.forEach((g, j) => { g.x = X0 + ci * DX; g.y = H / 2 + (j - (c.length - 1) / 2) * 78; pins[g.id] = S.gate(g.type, g.x, g.y, 2, kn(g), { now: nowG(g) }) }))
  const ins = [...new Set(gs.flatMap((g) => g.src.filter((x) => !by[x])))].sort()
  const taps = Object.fromEntries(ins.map((n) => [n, []]))
  gs.forEach((g) => g.src.forEach((x, k) => { if (taps[x]) taps[x].push(pins[g.id].ins[k]) }))
  ins.forEach((n, i) => {
    const rx = 58 + i * 16, ys = taps[n].map((p) => p[1]), py = i === 0 ? Math.min(...ys) - (ins.length > 1 ? 14 : 0) : Math.max(...ys) + 14
    S.pinLabel(26, py, n, inV(n)).wire([[32, py], [rx, py]], inV(n), nowIn(n))
    const lo = Math.min(py, ...ys), hi = Math.max(py, ...ys)
    if (hi > lo) S.wire([[rx, lo], [rx, hi]], inV(n), nowIn(n))
    taps[n].forEach((p) => S.wire([[rx, p[1]], p], inV(n), nowIn(n)).dot(rx, p[1], inV(n)))
  })
  const last = gs[gs.length - 1]
  gs.forEach((g) => {
    const users = gs.flatMap((u) => u.src.map((x, k) => (x === g.id ? pins[u.id].ins[k] : null)).filter(Boolean))
    if (!users.length) return
    const o = pins[g.id].out, mx = Math.min(...users.map((p) => p[0])) - 18
    users.forEach((p) => S.link(o, p, kn(g), nowG(g), mx))
    if (users.length > 1 || Math.abs(users[0][1] - o[1]) > 0.5) S.dot(mx, o[1], kn(g))
    if (g.expr) S.text((o[0] + mx) / 2 + 4, o[1] - 7, g.expr, { cls: 'gl', a: 'middle' })
  })
  const o = pins[last.id].out
  S.wire([o, [o[0] + 30, o[1]]], kn(last), nowG(last)).pinLabel(o[0] + 36, o[1], last.expr, kn(last), 'start')
  const W = o[0] + 46 + last.expr.length * 8.4 + (env ? 18 : 0)
  return S.svg(W, H, `${last.expr} from ${gs.length} ${last.type.toUpperCase()} gate${gs.length > 1 ? 's' : ''}`, o2.cls ?? 'fig')
}

// fresh copies so cached values / layout from one frame do not leak into the next
export const clone = (nd) => (nd.kids ? { ...nd, kids: nd.kids.map(clone) } : { ...nd })

// ───────── half / full adder ─────────
export function haSvg(a, b, k = Infinity) {
  const S = new Sch(), i = at(0, k), g = at(1, k), A = i.known ? a : null, B = i.known ? b : null
  S.pinLabel(36, 40, 'A', A).pinLabel(36, 64, 'B', B)
  const x1 = S.gate('xor', 110, 52, 2, g.known ? a ^ b : null, { now: g.now, label: 'XOR' }), x2 = S.gate('and', 110, 124, 2, g.known ? a & b : null, { now: g.now, label: 'AND' })
  S.link([42, 40], x1.ins[0], A, i.now, 96).link([42, 64], x1.ins[1], B, i.now, 96)
  S.wire([[62, 40], [62, x2.ins[0][1]], x2.ins[0]], A, i.now).dot(62, 40, A)
  S.wire([[78, 64], [78, x2.ins[1][1]], x2.ins[1]], B, i.now).dot(78, 64, B)
  S.wire([x1.out, [220, 52]], g.known ? a ^ b : null, g.now).pinLabel(226, 52, 'S', g.known ? a ^ b : null, 'start')
  S.wire([x2.out, [220, 124]], g.known ? a & b : null, g.now).pinLabel(226, 124, 'C', g.known ? a & b : null, 'start')
  return S.svg(270, 150, 'Half adder: XOR gives the sum, AND gives the carry')
}
export function faSvg(a, b, c, k = Infinity) {
  const S = new Sch(), i = at(0, k), h1 = at(1, k), h2 = at(2, k), o = at(3, k)
  const A = i.known ? a : null, B = i.known ? b : null, Cn = i.known ? c : null, p = a ^ b
  const P = h1.known ? p : null, G1 = h1.known ? a & b : null, Sm = h2.known ? p ^ c : null, G2 = h2.known ? p & c : null, Co = o.known ? (a & b) | (p & c) : null
  S.pinLabel(36, 40, 'A', A).pinLabel(36, 64, 'B', B).pinLabel(36, 150, 'Cin', Cn)
  const x1 = S.gate('xor', 110, 52, 2, P, { now: h1.now, label: 'HA 1' }), a1 = S.gate('and', 110, 200, 2, G1, { now: h1.now })
  const x2 = S.gate('xor', 220, 70, 2, Sm, { now: h2.now, label: 'HA 2' }), a2 = S.gate('and', 220, 150, 2, G2, { now: h2.now })
  const og = S.gate('or', 310, 165, 2, Co, { now: o.now, label: 'OR' })
  S.link([42, 40], x1.ins[0], A, i.now, 98).link([42, 64], x1.ins[1], B, i.now, 98)
  S.wire([[62, 40], [62, a1.ins[0][1]], a1.ins[0]], A, i.now).dot(62, 40, A)
  S.wire([[78, 64], [78, a1.ins[1][1]], a1.ins[1]], B, i.now).dot(78, 64, B)
  S.link(x1.out, x2.ins[0], P, h1.now, 200)
  S.wire([[176, 52], [176, a2.ins[0][1]], a2.ins[0]], P, h1.now).dot(176, 52, P)
  S.link([42, 150], a2.ins[1], Cn, i.now, 206)
  S.wire([[192, 150], [192, x2.ins[1][1]], x2.ins[1]], Cn, i.now).dot(192, 150, Cn)
  S.link(a2.out, og.ins[0], G2, h2.now, 292).link(a1.out, og.ins[1], G1, h1.now, 298)
  S.wire([x2.out, [380, 70]], Sm, h2.now).pinLabel(386, 70, 'S', Sm, 'start')
  S.wire([og.out, [380, 165]], Co, o.now).pinLabel(386, 165, 'Cout', Co, 'start')
  S.text(166, 66, 'A⊕B', { cls: 'gl' })
  return S.svg(440, 225, 'Full adder built from two half adders and an OR gate')
}

// ───────── ripple-carry adder / adder-subtractor ─────────
// A, B: bit strings MSB first; Bx = B after the XOR gates; cs[i] = carry into bit i; k: stage reached (0 = inputs only)
export function rippleSvg(A, B, Bx, cs, k = Infinity, sub = false) {
  const n = A.length, S = new Sch(), pitch = 112, y = sub ? 104 : 74, w = 64, h = 56, X = (i) => 52 + (n - 1 - i) * pitch
  if (sub) { S.wire([[X(n - 1) - 6, 34], [X(0) + w + 42, 34]], 1, k === 0).pinLabel(X(0) + w + 48, 34, 'M', 1, 'start') }
  for (let i = 0; i < n; i++) {
    const x = X(i), a = +A[n - 1 - i], b = +B[n - 1 - i], bx = +Bx[n - 1 - i], st = at(i + 1, k)
    const s = a ^ bx ^ cs[i], co = cs[i + 1]
    S.box(x, y, w, h, { title: `FA${i}`, now: st.now, on: st.known && !st.now })
    S.pinLabel(x + 16, 16, `A${i}`, a, 'middle')
    S.wire([[x + 16, 22], [x + 16, y]], a, k === 0)
    if (sub) {
      S.pinLabel(x + 52, 16, `B${i}`, b, 'middle')
      const g = S.gate('xor', 0, 0, 2, bx, { down: [x + 46, 48], now: k === 0 })
      S.wire([[x + 52, 22], [g.ins[0][0], 22], g.ins[0]], b, k === 0)
      S.wire([[g.ins[1][0], 34], g.ins[1]], 1, k === 0).dot(g.ins[1][0], 34, 1)
      S.wire([g.out, [x + 46, y]], bx, k === 0)
    } else {
      S.pinLabel(x + 48, 16, `B${i}`, b, 'middle')
      S.wire([[x + 48, 22], [x + 48, y]], b, k === 0)
    }
    const cin = [x + w, y + h / 2], cinV = i === 0 ? cs[0] : at(i, k).known ? cs[i] : null
    if (i === 0) { S.wire([[x + w + 40, y + h / 2], cin], cs[0], k === 0); S.pinLabel(x + w + 46, y + h / 2, 'C0', cs[0], 'start') }
    void cinV
    const coV = st.known ? co : null, sV = st.known ? s : null
    if (i < n - 1) S.wire([[x, y + h / 2], [X(i + 1) + w, y + h / 2]], coV, st.now)
    else { S.wire([[x, y + h / 2], [x - 34, y + h / 2]], coV, st.now); S.pinLabel(x - 38, y + h / 2, 'Cout', coV) }
    if (i < n - 1) S.text(x - (pitch - w) / 2, y + h / 2 - 7, `C${i + 1}`, { cls: 'gl', a: 'middle' })
    S.wire([[x + w / 2, y + h], [x + w / 2, y + h + 30]], sV, st.now)
    S.pinLabel(x + w / 2, y + h + 46, `S${i}`, sV, 'middle')
  }
  return S.svg(X(0) + w + 96, y + h + 56, sub ? "4-bit 2's-complement adder-subtractor: XOR gates complement B when M = 1" : 'Ripple-carry adder: the carry passes from one full adder to the next')
}

// ───────── carry look-ahead adder ─────────
export function claSvg(A, Bx, c0, k = Infinity) {
  const n = A.length, S = new Sch(), a = (i) => +A[n - 1 - i], b = (i) => +Bx[n - 1 - i]
  const P = [], G = [], C = [c0]
  for (let i = 0; i < n; i++) { P.push(a(i) ^ b(i)); G.push(a(i) & b(i)); C.push(G[i] | (P[i] & C[i])) }
  const pg = at(1, k), RH = 84, yb = (i) => 30 + i * RH, bx = 220, bw = 110, top = 14, bot = yb(n - 1) + 66
  const ki = at(0, k)
  for (let i = 0; i < n; i++) {
    const y = yb(i), av = ki.known ? a(i) : null, bv = ki.known ? b(i) : null
    S.pinLabel(36, y, `A${i}`, av).pinLabel(36, y + 22, `B${i}`, bv)
    const xg = S.gate('xor', 110, y + 11, 2, pg.known ? P[i] : null, { now: pg.now }), ag = S.gate('and', 110, y + 52, 2, pg.known ? G[i] : null, { now: pg.now })
    S.link([42, y], xg.ins[0], av, ki.now, 100).link([42, y + 22], xg.ins[1], bv, ki.now, 100)
    S.wire([[62, y], [62, ag.ins[0][1]], ag.ins[0]], av, ki.now).dot(62, y, av)
    S.wire([[78, y + 22], [78, ag.ins[1][1]], ag.ins[1]], bv, ki.now).dot(78, y + 22, bv)
    S.wire([xg.out, [bx, y + 11]], pg.known ? P[i] : null, pg.now); S.text(bx - 6, y + 7, `P${i}`, { cls: 'gl', a: 'end' })
    S.wire([ag.out, [bx, y + 52]], pg.known ? G[i] : null, pg.now); S.text(bx - 6, y + 48, `G${i}`, { cls: 'gl', a: 'end' })
    // carry out of the look-ahead block, then the sum XOR with net labels
    const cs = at(2 + i, k), cv = cs.known ? C[i + 1] : null, y2 = y + 32
    S.wire([[bx + bw, y2], [bx + bw + 46, y2]], cv, cs.now); S.pinLabel(bx + bw + 50, y2, `C${i + 1}`, cv, 'start')
    const sm = at(n + 2, k), sy = y + 30, sx = bx + bw + 130
    const sg = S.gate('xor', sx, sy, 2, sm.known ? P[i] ^ C[i] : null, { now: sm.now })
    const pv = pg.known ? P[i] : null, cIn = i === 0 ? (ki.known ? c0 : null) : at(1 + i, k).known ? C[i] : null
    S.pinLabel(sx - 18, sg.ins[0][1], `P${i}`, pv).wire([[sx - 14, sg.ins[0][1]], sg.ins[0]], pv, sm.now)
    S.pinLabel(sx - 18, sg.ins[1][1], `C${i}`, cIn).wire([[sx - 14, sg.ins[1][1]], sg.ins[1]], cIn, sm.now)
    const so = sm.known ? P[i] ^ C[i] : null
    S.wire([sg.out, [sx + 76, sy]], so, sm.now).pinLabel(sx + 80, sy, `S${i}`, so, 'start')
  }
  const busy = k >= 2 && k <= n + 1
  S.box(bx, top, bw, bot - top, { title: 'Carry\nlook-ahead\nlogic', now: busy })
  S.wire([[bx + bw / 2, bot + 26], [bx + bw / 2, bot]], ki.known ? c0 : null, ki.now).pinLabel(bx + bw / 2, bot + 40, 'C0', ki.known ? c0 : null, 'middle')
  return S.svg(bx + bw + 250, bot + 48, 'Carry look-ahead adder: P and G for every bit, then all carries at once')
}

// ───────── BCD adder ─────────
export function bcdSvg(a, b, c, k = Infinity) {
  const S = new Sch(), s = a + b + c, Z = s & 15, K = s >> 4, z = (i) => (Z >> i) & 1, C = K | (z(3) & z(2)) | (z(3) & z(1)), out = C ? (Z + 6) & 15 : Z
  const b4 = (x) => x.toString(2).padStart(4, '0'), s1 = at(1, k), s2 = at(2, k), s3 = at(3, k)
  // top adder
  S.box(150, 46, 220, 56, { title: '4-bit binary adder', now: s1.now })
  S.wire([[205, 24], [205, 46]], 1, k === 0, 'bus').text(205, 16, `A = ${b4(a)}`, { cls: 'pl', a: 'middle' })
  S.wire([[315, 24], [315, 46]], 1, k === 0, 'bus').text(315, 16, `B = ${b4(b)}`, { cls: 'pl', a: 'middle' })
  S.wire([[410, 74], [370, 74]], c, k === 0).pinLabel(414, 74, 'Cin', c, 'start')
  S.wire([[150, 74], [118, 74]], s1.known ? K : null, s1.now).pinLabel(114, 74, 'K', s1.known ? K : null)
  ;['Z8', 'Z4', 'Z2', 'Z1'].forEach((nm, j) => { const x = 180 + j * 50, v = s1.known ? z(3 - j) : null; S.wire([[x, 102], [x, 248]], v, s1.now); S.text(x + 4, 120, nm, { cls: 'gl' }); S.val(x + 4, 134, v) })
  // correction detector C = K + Z8Z4 + Z8Z2
  const zv = (i) => (s1.known ? z(i) : null)
  const g1 = S.gate('and', 60, 150, 2, s2.known ? z(3) & z(2) : null, { now: s2.now }), g2 = S.gate('and', 60, 196, 2, s2.known ? z(3) & z(1) : null, { now: s2.now })
  ;[[g1, 'Z8', 3, 0], [g1, 'Z4', 2, 1], [g2, 'Z8', 3, 0], [g2, 'Z2', 1, 1]].forEach(([g, nm, bi, pi]) => { S.pinLabel(30, g.ins[pi][1], nm, zv(bi)); S.wire([[34, g.ins[pi][1]], g.ins[pi]], zv(bi), s2.now) })
  const og = S.gate('or', 120, 176, 3, s2.known ? C : null, { now: s2.now, label: 'C = K + Z8Z4 + Z8Z2' })
  S.pinLabel(100, 132, 'K', s1.known ? K : null).wire([[104, 132], [112, 132], [112, og.ins[0][1]], og.ins[0]], s1.known ? K : null, s2.now)
  S.link(g1.out, og.ins[1], s2.known ? z(3) & z(2) : null, s2.now, 112).link(g2.out, og.ins[2], s2.known ? z(3) & z(1) : null, s2.now, 112)
  const Cv = s2.known ? C : null
  S.wire([og.out, [166, 176], [166, 296], [120, 296]], Cv, s2.now).dot(166, 176, Cv).pinLabel(116, 296, 'Carry out', Cv)
  // bottom adder adds 0CC0
  S.wire([[166, 176], [440, 176], [440, 276], [370, 276]], Cv, s2.now)
  S.text(446, 230, s2.known ? `0${C}${C}0` : '0CC0', { cls: 'pl' })
  S.box(150, 248, 220, 56, { title: s2.known ? `adds ${C ? '0110 (correction)' : '0000'}` : '4-bit adder: + 0CC0', now: s3.now })
  ;['S8', 'S4', 'S2', 'S1'].forEach((nm, j) => { const x = 180 + j * 50, v = s3.known ? (out >> (3 - j)) & 1 : null; S.wire([[x, 304], [x, 334]], v, s3.now); S.pinLabel(x, 350, nm, v, 'middle') })
  return S.svg(500, 362, 'BCD adder: binary add, detect a sum over 9, add 0110 to correct')
}

// ───────── bus matrix: decoder, demux, encoder ─────────
// buses: [{ name, v, inv?: index of the bus it is the complement of }]; gates: [{ type, ins: [bus indexes], name, v, t }]
export function busSvg(buses, gates, k = Infinity, o = {}) {
  const S = new Sch(), bx = (j) => 40 + j * 26, top = 50, gx = bx(buses.length - 1) + 50, gp = o.pitch || Math.max(46, Math.max(...gates.map((g) => g.ins.length)) * 14 + 14)
  const Y = (i) => top + 34 + i * gp, bottom = Y(gates.length - 1) + 22, outs = []
  buses.forEach((b, j) => {
    const v = at(b.inv !== undefined ? 1 : 0, k), val = v.known ? b.v : null
    if (b.inv !== undefined) {
      const src = buses[b.inv], sv = at(0, k).known ? src.v : null
      const g = S.gate('not', 0, 0, 1, val, { down: [bx(j), 22], now: v.now })
      S.wire([[bx(b.inv), 14], [bx(j), 14], g.ins[0]], sv, k === 0).dot(bx(b.inv), 14, sv)
      S.wire([g.out, [bx(j), bottom]], val, v.now)
      S.text(bx(j) + 4, top + 12, b.name, { cls: 'gl' })
    } else {
      S.wire([[bx(j), 8], [bx(j), bottom]], val, k === 0)
      S.pinLabel(bx(j), 4, '', null).text(bx(j) - 4, top + 12, b.name, { cls: 'gl', a: 'end' })
      S.val(bx(j) - 4, top + 26, val, 'end')
    }
  })
  gates.forEach((g, i) => {
    const st = at(g.t ?? 2, k), v = st.known ? g.v : null
    const G = S.gate(g.type || 'and', gx, Y(i), g.ins.length, v, { now: st.now })
    g.ins.forEach((bj, p) => { const bv = at(buses[bj].inv !== undefined ? 1 : 0, k).known ? buses[bj].v : null; S.wire([[bx(bj), G.ins[p][1]], G.ins[p]], bv, st.now).dot(bx(bj), G.ins[p][1], bv) })
    if (o.join) { outs.push([G.out, v, st.now]); S.text(G.out[0] + 6, Y(i) - 5, g.name, { cls: 'gl' }) }
    else S.wire([G.out, [gx + 80, Y(i)]], v, st.now).pinLabel(gx + 84, Y(i), g.name, v, 'start')
  })
  if (o.join) {
    const J = o.join, js = at(J.t, k), jv = js.known ? J.v : null, ox = gx + 130
    const og = S.gate('or', ox, (Y(0) + Y(gates.length - 1)) / 2, gates.length, jv, { now: js.now })
    outs.forEach(([p, v, nw], i) => S.link(p, og.ins[i], v, nw, ox - 16 - 6 * Math.min(i, outs.length - 1 - i)))
    S.wire([og.out, [ox + 80, og.out[1]]], jv, js.now).pinLabel(ox + 84, og.out[1], J.name, jv, 'start')
    return S.svg(ox + 130, bottom + 10, o.label || 'Gate circuit')
  }
  return S.svg(gx + 130, bottom + 10, o.label || 'Gate circuit')
}

// ───────── shift registers ─────────
// bits: register contents, index 0 = leftmost flip-flop; sin: serial input value (or null); clk: just clocked
export function regSvg(bits, o = {}) {
  const n = bits.length, S = new Sch(), pitch = 96, y = o.y ?? 60, X = (j) => 120 + j * pitch, now = !!o.clk
  const labels = o.labels || bits.map((_, j) => `Q${n - 1 - j}`)
  const F = bits.map((b, j) => S.ff(X(j), y, { q: b === null ? null : +b, name: labels[j], now: now && o.changed?.[j] }))
  if (o.sin !== false) { S.wire([[80, F[0].ins[0][1]], F[0].ins[0]], o.sin ?? null, now); S.pinLabel(76, F[0].ins[0][1], o.sinName || 'Serial in', o.sin ?? null) }
  for (let j = 0; j + 1 < n; j++) S.wire([F[j].q, F[j + 1].ins[0]], bits[j] === null ? null : +bits[j], now)
  const last = F[n - 1]
  if (o.sout !== false) { S.wire([last.q, [last.q[0] + 40, last.q[1]]], +bits[n - 1], now && o.soutNow); S.pinLabel(last.q[0] + 44, last.q[1], 'Serial out', +bits[n - 1], 'start') }
  const cy = y + 100
  S.wire([[80, cy], [X(n - 1) - 14, cy]], now ? 1 : 0, now).pinLabel(76, cy, 'CLK', null)
  F.forEach((f) => S.wire([[f.clk[0] - 14, cy], [f.clk[0] - 14, f.clk[1]], f.clk], now ? 1 : 0, now).dot(f.clk[0] - 14, cy, now ? 1 : 0))
  if (o.pin) F.forEach((f, j) => { const v = +o.pin[j]; S.wire([[f.top[0], y - 26], f.top], v, now).pinLabel(f.top[0], y - 32, `D${n - 1 - j}`, v, 'middle') })
  if (o.pout) F.forEach((f, j) => { const v = +bits[j]; S.wire([f.bot, [f.bot[0], cy + 22]], v, now); S.pinLabel(f.bot[0], cy + 36, labels[j], v, 'middle') })
  return S.svg(X(n - 1) + 160, cy + (o.pout ? 46 : 16), o.label || 'Shift register of D flip-flops')
}
export function transferSvg(A, B, clk) {
  const n = A.length, S = new Sch(), pitch = 96, X = (j) => 140 + j * pitch, ya = 54, yb = 200
  const FA = [...A].map((b, j) => S.ff(X(j), ya, { q: +b, name: `A${n - 1 - j}`, now: clk })), FB = [...B].map((b, j) => S.ff(X(j), yb, { q: +b, name: `B${n - 1 - j}`, now: clk }))
  for (let j = 0; j + 1 < n; j++) { S.wire([FA[j].q, FA[j + 1].ins[0]], +A[j], clk); S.wire([FB[j].q, FB[j + 1].ins[0]], +B[j], clk) }
  const o = +A[n - 1], xe = FA[n - 1].q[0] + 22
  S.wire([FA[n - 1].q, [xe, FA[n - 1].q[1]], [xe, 166], [110, 166], [110, FB[0].ins[0][1]], FB[0].ins[0]], o, clk).text(xe + 4, 140, 'SO of A → SI of B', { cls: 'gl' })
  S.wire([[xe, FA[n - 1].q[1]], [xe, 18], [110, 18], [110, FA[0].ins[0][1]], FA[0].ins[0]], o, clk).dot(xe, FA[n - 1].q[1], o).text(116, 14, 'recirculate (A keeps its data)', { cls: 'gl' })
  S.wire([FB[n - 1].q, [FB[n - 1].q[0] + 30, FB[n - 1].q[1]]], +B[n - 1], false)
  for (const [F, y] of [[FA, ya], [FB, yb]]) { const cy = y + 92; S.wire([[116, cy], [X(n - 1) - 14, cy]], clk ? 1 : 0, clk); F.forEach((f) => S.wire([[f.clk[0] - 14, cy], [f.clk[0] - 14, f.clk[1]], f.clk], clk ? 1 : 0, clk).dot(f.clk[0] - 14, cy, clk ? 1 : 0)); S.pinLabel(112, cy, 'CLK·Shift', clk ? 1 : 0) }
  return S.svg(X(n - 1) + 200, yb + 108, 'Serial transfer from register A to register B')
}

// ───────── counters ─────────
// q[i] = Q of flip-flop i (LSB = 0). now: set of flip-flops that just changed. clkv: the clock pulse is active
export function counterSvg(kind, q, o = {}) {
  const n = q.length, S = new Sch(), now = o.now || new Set(), clk = !!o.clk
  if (kind === 'ring' || kind === 'johnson') {
    // flip-flops drawn Q(n-1) … Q0 left to right; data shifts right; last Q (or Q') feeds D of the first
    const pitch = 100, y = 64, X = (j) => 110 + j * pitch, idx = (j) => n - 1 - j
    const F = Array.from({ length: n }, (_, j) => S.ff(X(j), y, { q: q[idx(j)], name: `Q${idx(j)}`, now: now.has(idx(j)) }))
    for (let j = 0; j + 1 < n; j++) S.wire([F[j].q, F[j + 1].ins[0]], q[idx(j)], clk)
    const L = F[n - 1], fb = kind === 'ring' ? q[0] : 1 - q[0], src = kind === 'ring' ? L.q : L.qn, xe = L.q[0] + 24
    S.wire([src, [xe, src[1]], [xe, 22], [74, 22], [74, F[0].ins[0][1]], F[0].ins[0]], fb, clk)
    S.text(82, 16, kind === 'ring' ? 'Q0 → D of the first flip-flop' : "Q0' → D of the first flip-flop (twisted)", { cls: 'gl' })
    const cy = y + 100
    S.wire([[60, cy], [X(n - 1) - 14, cy]], clk ? 1 : 0, clk).pinLabel(56, cy, 'CLK', null)
    F.forEach((f) => S.wire([[f.clk[0] - 14, cy], [f.clk[0] - 14, f.clk[1]], f.clk], clk ? 1 : 0, clk).dot(f.clk[0] - 14, cy, clk ? 1 : 0))
    return S.svg(X(n - 1) + 120, cy + 16, `${kind === 'ring' ? 'Ring' : 'Johnson'} counter`)
  }
  const sync = kind === 'sync', pitch = sync ? 170 : 120, y = 70, X = (i) => (sync ? 160 : 100) + i * pitch
  const F = q.map((v, i) => S.ff(X(i), y, { ins: sync ? ['T'] : ['J', 'K'], q: v, name: `FF${i}`, now: now.has(i), neg: !sync }))
  const cy = y + 112
  if (sync) {
    S.wire([[60, cy], [X(n - 1) - 14, cy]], clk ? 1 : 0, clk).pinLabel(56, cy, 'CLK', null)
    F.forEach((f) => S.wire([[f.clk[0] - 14, cy], [f.clk[0] - 14, f.clk[1]], f.clk], clk ? 1 : 0, clk).dot(f.clk[0] - 14, cy, clk ? 1 : 0))
    F.forEach((f, i) => {
      S.wire([f.q, [f.q[0] + 14, f.q[1]], [f.q[0] + 14, 30]], q[i], now.has(i)).pinLabel(f.q[0] + 14, 22, `Q${i}`, q[i], 'middle')
      const tv = q.slice(0, i).every(Boolean) ? 1 : 0
      if (i === 0) { S.wire([[f.ins[0][0] - 30, f.ins[0][1]], f.ins[0]], 1, false).text(f.ins[0][0] - 34, f.ins[0][1] + 4, '1', { cls: 'bv b1', a: 'end' }); return }
      if (i === 1) { S.wire([[f.ins[0][0] - 30, f.ins[0][1]], f.ins[0]], tv, false); S.pinLabel(f.ins[0][0] - 34, f.ins[0][1], 'Q0', q[0]); return }
      const g = S.gate('and', f.ins[0][0] - 52, f.ins[0][1], i, tv, {})
      g.ins.forEach((p, m) => { S.wire([[p[0] - 8, p[1]], p], q[m], false); S.pinLabel(p[0] - 10, p[1], `Q${m}`, q[m]) })
      S.wire([g.out, f.ins[0]], tv, false)
    })
  } else {
    S.wire([[50, F[0].clk[1]], F[0].clk], clk ? 1 : 0, clk && now.has(0)).pinLabel(46, F[0].clk[1], 'CLK', null)
    F.forEach((f, i) => {
      for (const p of f.ins) { S.wire([[p[0] - 14, p[1]], p], 1, false); S.text(p[0] - 17, p[1] + 4, '1', { cls: 'bv b1', a: 'end' }) }
      const down = kind === 'down', src = down ? f.qn : f.q, sv = down ? 1 - q[i] : q[i]
      S.wire([f.q, [f.q[0] + 10, f.q[1]], [f.q[0] + 10, 30]], q[i], now.has(i)).pinLabel(f.q[0] + 10, 22, `Q${i}`, q[i], 'middle')
      if (i + 1 < n) { const nx = F[i + 1].clk; S.wire([src, [src[0] + 24, src[1]], [src[0] + 24, nx[1]], nx], sv, now.has(i + 1)) }
    })
  }
  S.text(20, cy + 30, sync ? 'Synchronous: one clock; T inputs come from AND gates' : kind === 'down' ? "Down counter: each Q' clocks the next flip-flop" : 'Ripple: each Q clocks the next flip-flop (falling edge)', { cls: 'gl' })
  return S.svg(X(n - 1) + 110, cy + 40, 'Counter circuit')
}

// ───────── single flip-flop ─────────
export function ffSvg(type, names, ins, q, nq, o = {}) {
  const S = new Sch(), x = 140, y = 40, clk = !!o.clk
  const f = S.ff(x, y, { ins: names.length === 2 ? names : [names[0]], q: nq ?? q, name: `${type} flip-flop`, now: clk })
  names.forEach((nm, i) => { const v = ins ? ins[i] : null; S.wire([[x - 50, f.ins[i][1]], f.ins[i]], v, clk); S.pinLabel(x - 54, f.ins[i][1], nm, v) })
  S.wire([[x - 50, f.clk[1]], f.clk], clk ? 1 : 0, clk).pinLabel(x - 54, f.clk[1], clk ? 'CLK ↑' : 'CLK', null)
  const qq = nq ?? q
  S.wire([f.q, [x + 120, f.q[1]]], qq, clk).pinLabel(x + 124, f.q[1], 'Q', qq, 'start')
  S.wire([f.qn, [x + 120, f.qn[1]]], qq === null || qq === undefined ? null : 1 - qq, clk).pinLabel(x + 124, f.qn[1], "Q'", qq === null || qq === undefined ? null : 1 - qq, 'start')
  if (o.note) S.text(x + 30, y + 100, o.note, { cls: 'gl', a: 'middle' })
  return S.svg(330, 150, `${type} flip-flop`)
}

// ───────── ADC / DAC block diagrams ─────────
export function sarSvg(o = {}) {
  const S = new Sch(), kind = o.kind === 'counter' ? 'Counter' : 'SAR logic', cmp = o.cmp ?? null, now = !!o.now
  S.arrow([[16, 46], [108, 46]]).text(14, 38, `Vin${o.vin !== undefined ? ` = ${o.vin} V` : ''}`, { cls: 'pl' })
  S.G.push('<path class="g" d="M110 28L160 56L110 84Z"/>'); S.text(116, 50, '+', { cls: 'pn' }).text(116, 74, '−', { cls: 'pn' }).text(135, 100, 'comparator', { cls: 'gl', a: 'middle' })
  S.wire([[160, 56], [212, 56]], cmp, now).val(186, 50, cmp, 'middle')
  S.box(212, 30, 110, 52, { title: kind, now })
  S.text(267, 98, o.code !== undefined ? `code ${o.code}` : '', { cls: 'pl', a: 'middle' })
  S.arrow([[322, 56], [420, 56]]).text(330, 48, 'Digital out', { cls: 'gl' })
  S.arrow([[267, 82], [267, 140], [200, 140]])
  S.box(120, 118, 80, 44, { title: `${o.n || 'n'}-bit DAC`, now })
  S.arrow([[120, 140], [80, 140], [80, 68], [108, 68]]).text(76, 120, o.vd !== undefined ? `${o.vd} V` : 'V DAC', { cls: 'pl', a: 'end' })
  return S.svg(430, 176, `${kind} ADC block diagram`, o.fig ? 'fig' : '')
}
// weighted resistor or R-2R DAC; bits MSB first; upto: number of bits switched in so far (Infinity = all)
export function dacSvg(kind, bits, o = {}) {
  const S = new Sch(), n = bits.length, upto = o.upto ?? Infinity, Rz = (x1, y1, x2) => S.G.push(`<path class="rz" d="M${x1} ${y1}h6l4 -7l7 14l7 -14l7 14l7 -14l4 7h${Math.max(0, x2 - x1 - 48)}"/>`)
  const amp = (x, y) => { S.G.push(`<path class="g" d="M${x} ${y - 30}L${x + 56} ${y}L${x} ${y + 30}Z"/>`); S.text(x + 6, y - 10, '−', { cls: 'pn' }).text(x + 6, y + 20, '+', { cls: 'pn' }); return { inv: [x, y - 14], pos: [x, y + 16], out: [x + 56, y] } }
  if (kind !== 'r2r') {
    const top = 34, RY = (i) => top + i * 40, xs = 120, node = 260
    for (let i = 0; i < n; i++) {
      const b = bits[i] === null ? null : +bits[i], on = i < upto, y = RY(i), v = on ? b : null
      S.pinLabel(36, y, `b${n - 1 - i}`, b)
      S.G.push(`<path class="sw${v === 1 ? ' on' : ''}" d="M44 ${y}L60 ${y}L${v === 1 ? 76 : 76} ${v === 1 ? y : y + 10}"/>`)
      S.text(84, y - 8, v === 1 ? 'Vref' : v === 0 ? 'GND' : '', { cls: 'gl' })
      S.wire([[80, y], [xs, y]], v, on && i === upto - 1)
      Rz(xs, y, xs + 70); S.text(xs + 30, y - 12, `${2 ** i}R`, { cls: 'gl', a: 'middle' })
      S.wire([[xs + 70, y], [node, y]], v, on && i === upto - 1); S.dot(node, y, v)
      if (o.amps) S.text(xs + 110, y - 6, on ? o.amps[i] : '', { cls: 'pl', a: 'middle' })
    }
    const A = amp(320, RY(n - 1) / 2 + top / 2 + 20)
    S.wire([[node, RY(0)], [node, RY(n - 1)]], 1, false).wire([[node, A.inv[1]], A.inv], 1, false)
    S.wire([A.pos, [300, A.pos[1]], [300, A.pos[1] + 30]], 0, false).text(300, A.pos[1] + 44, 'GND', { cls: 'gl', a: 'middle' })
    const fy = RY(0) - 22; S.wire([[node, A.inv[1]], [node, fy], [340, fy]], 1, false); Rz(340, fy, 410); S.text(372, fy - 12, 'Rf', { cls: 'gl', a: 'middle' })
    S.wire([[410, fy], [420, fy], [420, A.out[1]]], 1, false)
    S.wire([A.out, [460, A.out[1]]], 1, false).text(466, A.out[1] + 4, o.vout !== undefined ? `Vout = −${o.vout} V` : 'Vout', { cls: 'pl' })
    return S.svg(560, Math.max(RY(n - 1) + 40, A.pos[1] + 54), 'Binary-weighted resistor DAC', o.fig ? 'fig' : '')
  }
  // R-2R: rail nodes from MSB (right, next to the op-amp) to LSB (left, 2R to ground)
  const ry = 50, X = (i) => 80 + (n - 1 - i) * 90 + 50
  for (let i = 0; i < n; i++) {
    const b = bits[i] === null ? null : +bits[i], on = i < upto, v = on ? b : null, x = X(i)
    S.dot(x, ry, null)
    S.G.push(`<path class="rz" d="M${x} ${ry}v6l-7 4l14 7l-14 7l14 7l-14 7l7 4v${30}"/>`); S.text(x + 10, ry + 30, '2R', { cls: 'gl' })
    S.wire([[x, ry + 82], [x, ry + 96]], v, on && i === upto - 1)
    S.pinLabel(x, ry + 112, `b${n - 1 - i}`, b, 'middle')
    if (i + 1 < n) { Rz(X(i + 1), ry, x); S.text((X(i + 1) + x) / 2, ry - 12, 'R', { cls: 'gl', a: 'middle' }) }
  }
  const xl = X(n - 1) - 70; S.G.push(`<path class="rz" d="M${X(n - 1)} ${ry}h-6l-4 -7l-7 14l-7 -14l-7 14l-7 -14l-4 7h-${Math.max(0, X(n - 1) - xl - 42)}"/>`)
  S.text((xl + X(n - 1)) / 2, ry - 12, '2R', { cls: 'gl', a: 'middle' }).wire([[xl, ry], [xl, ry + 30]], 0, false).text(xl, ry + 44, 'GND', { cls: 'gl', a: 'middle' })
  const A = amp(X(0) + 70, ry + 14)
  S.wire([[X(0), ry], A.inv], 1, false)
  S.wire([A.pos, [X(0) + 56, A.pos[1]], [X(0) + 56, A.pos[1] + 26]], 0, false)
  S.wire([A.out, [A.out[0] + 40, A.out[1]]], 1, false).text(A.out[0] + 44, A.out[1] + 4, o.vout !== undefined ? `Vout = −${o.vout} V` : 'Vout', { cls: 'pl' })
  S.text(X(n - 1) - 60, ry + 140, 'Each bit switches its 2R leg to Vref (1) or ground (0); every node halves the current.', { cls: 'gl' })
  return S.svg(A.out[0] + 160, ry + 150, 'R-2R ladder DAC', o.fig ? 'fig' : '')
}

// ───────── block diagrams (notes figures, ADC phases) ─────────
// nodes: { id: { x, y, w, h, t: 'text\nlines', shape: 'box'|'round'|'diamond'|'pill'|'text', on } }
// edges: [{ from: 'id:side', to: 'id:side' | via: [[x,y]...], label, both, dash }]; sides: l r t b (optionally l.25 for 25 % along)
export function blocks(W, H, nodes, edges = [], o = {}) {
  const S = new Sch()
  const pin = (spec) => {
    if (Array.isArray(spec)) return spec
    const [id, sd = 'c'] = spec.split(':'), N = nodes[id], f = parseFloat(sd.slice(1)) || 0.5, s = sd[0]
    return s === 'l' ? [N.x, N.y + N.h * f] : s === 'r' ? [N.x + N.w, N.y + N.h * f] : s === 't' ? [N.x + N.w * f, N.y] : s === 'b' ? [N.x + N.w * f, N.y + N.h] : [N.x + N.w / 2, N.y + N.h / 2]
  }
  for (const e of edges) {
    const side = (sp) => (Array.isArray(sp) ? '' : (sp.split(':')[1] || 'c')[0]), sb = side(e.to), sa = side(e.from)
    const a = pin(e.from), b = pin(e.to), mx = (a[0] + b[0]) / 2
    const mid = e.via || (a[0] === b[0] || a[1] === b[1] ? [] : e.v ? [[a[0], b[1]]] : (sb === 'l' || sb === 'r') && (sa === 'l' || sa === 'r') ? [[mx, a[1]], [mx, b[1]]] : sb === 'l' || sb === 'r' ? [[a[0], b[1]]] : [[b[0], a[1]]])
    const pts = [a, ...mid, b]
    if (e.noarrow) S.W.push(`<path class="ln${e.dash ? ' dash' : ''}${e.cls ? ' ' + e.cls : ''}" d="M${pts.map((p) => p.join(' ')).join('L')}"/>`)
    else S.arrow(pts, (e.dash ? 'dash' : '') + (e.cls ? ' ' + e.cls : ''), e.both)
    if (e.label) { const m = e.lp || [(pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2 - 6]; S.text(m[0], m[1], e.label, { cls: 'gl el', a: 'middle' }) }
  }
  const under = []
  for (const [, N] of Object.entries(nodes)) {
    const cls = `bx${N.on ? ' now' : ''}${N.cls ? ' ' + N.cls : ''}`
    if (N.shape === 'diamond') S.G.push(`<path class="${cls}" d="M${N.x + N.w / 2} ${N.y}L${N.x + N.w} ${N.y + N.h / 2}L${N.x + N.w / 2} ${N.y + N.h}L${N.x} ${N.y + N.h / 2}Z"/>`)
    else if (N.shape === 'tri') S.G.push(`<path class="${cls}" d="M${N.x} ${N.y}L${N.x + N.w} ${N.y + N.h / 2}L${N.x} ${N.y + N.h}Z"/>`)
    else if (N.shape === 'circle') S.G.push(`<circle class="${cls}" cx="${N.x + N.w / 2}" cy="${N.y + N.h / 2}" r="${N.w / 2}"/>`)
    else if (N.shape !== 'text') (N.t === '' ? under.push.bind(under) : S.G.push.bind(S.G))(`<rect class="${cls}" x="${N.x}" y="${N.y}" width="${N.w}" height="${N.h}" rx="${N.shape === 'round' || N.shape === 'pill' ? Math.min(N.h / 2, N.shape === 'pill' ? 99 : 12) : 5}"/>`)
    const lines = String(N.t ?? '').split('\n'), cx = N.shape === 'tri' ? N.x + N.w * 0.36 : N.x + N.w / 2
    lines.forEach((ln, i) => S.text(cx, N.y + N.h / 2 + 4 + (i - (lines.length - 1) / 2) * 15, ln, { cls: N.tc || 'bt', a: 'middle' }))
  }
  S.W.unshift(...under)
  return S.svg(W, H, o.label || 'Diagram', 'fig' + (o.cls ? ' ' + o.cls : ''))
}

// zoom controls around a schematic; the level lives on the sim (or figure) so it survives frame changes
export const zoomable = (svg) => svg ? `<div class="cxz"><div class="cz" role="group" aria-label="Zoom diagram"><button type="button" data-cz="-1" aria-label="Zoom out">−</button><button type="button" data-cz="0" aria-label="Reset zoom">Fit</button><button type="button" data-cz="1" aria-label="Zoom in">+</button></div><div class="cz-sc">${svg}</div></div>` : ''
if (typeof document !== 'undefined' && !globalThis.__czOn) {
  globalThis.__czOn = 1
  document.addEventListener('click', (e) => {
    const b = e.target.closest?.('[data-cz]'); if (!b) return
    const host = b.closest('[data-sim], .fig-svg') || b.closest('.cxz')
    const z = parseFloat(host.style.getPropertyValue('--z')) || 1, d = +b.dataset.cz
    const nz = d === 0 ? 1 : Math.min(4, Math.max(0.5, Math.round((z * (d > 0 ? 1.25 : 0.8)) * 100) / 100))
    host.style.setProperty('--z', nz)
  })
}
