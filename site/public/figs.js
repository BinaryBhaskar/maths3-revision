// Vector copies of the text diagrams in the notes. A fence written as ```text fig=NAME renders the
// notes' ASCII on the left and FIGS[NAME]() on the right (see md.js).
import { Sch, univSvg, blocks, exprSvg, faSvg, haSvg, rippleSvg, claSvg, bcdSvg, busSvg, regSvg, ffSvg, transferSvg, counterSvg, dacSvg, sarSvg, V, NAND, AND, OR, NOT } from './circ.js'

const carries = (A, B, c = 0) => { const n = A.length, rc = [c]; for (let i = 0; i < n; i++) { const a = +A[n - 1 - i], b = +B[n - 1 - i]; rc.push((a & b) | ((a ^ b) & rc[i])) } return rc }
const decBus = (demux) => {
  const sel = '101', k = 5, sn = demux ? ['S2', 'S1', 'S0'] : ['A', 'B', 'C'], lab = [...Array(8).keys()].map((i) => (demux ? 'Y' : 'D') + i)
  const db = sn.flatMap((nm, j) => [{ name: nm, v: +sel[j] }, { name: nm + "'", v: 1 - +sel[j], inv: 2 * j }]).concat([{ name: demux ? 'D' : 'E', v: 1 }])
  const dg = [...Array(8).keys()].map((i) => ({ ins: [0, 1, 2].map((j) => 2 * j + ((i >> (2 - j)) & 1 ? 0 : 1)).concat([6]), name: lab[i], v: +(i === k), t: i + 2 }))
  return busSvg(db, dg, Infinity, { label: demux ? '1-to-8 demultiplexer gates, data D = 1 sent to Y5 (S2S1S0 = 101)' : '3-to-8 decoder with enable E, input ABC = 101 turns on D5' })
}


const tw = (s) => Math.max(...String(s).split('\n').map((l) => l.length)) * 7.4 + 22
// a row of boxes joined by arrows; items are strings or node objects ({ t, e: label on the arrow into it, ... })
function chain(items, o = {}) {
  const gap = o.gap ?? 36, y = o.y ?? 24, p = o.p ?? 'n', nodes = {}, edges = []
  const its = items.map((L) => (typeof L === 'string' ? { t: L } : L))
  const h = o.h ?? Math.max(40, ...its.map((it) => String(it.t).split('\n').length * 15 + 14))
  let x = o.x ?? 6
  its.forEach((it, i) => {
    const w = it.w ?? tw(it.t)
    nodes[p + i] = { x, y, w, h, ...it }
    if (i) edges.push({ from: `${p}${i - 1}:r`, to: `${p}${i}:l`, label: it.e, both: it.both })
    x += w + gap
  })
  return { nodes, edges, W: x - gap + 6, H: y + h + 12, h }
}
const line = (S, pts, cls = '') => S.W.push(`<path class="ln${cls ? ' ' + cls : ''}" d="M${pts.map((p) => p.join(' ')).join('L')}"/>`)
const node = (S, x, y, t, r = 11, cls = '') => { S.G.push(`<circle class="bx${cls ? ' ' + cls : ''}" cx="${x}" cy="${y}" r="${r}"/>`); if (t) S.text(x, y + 4, t, { cls: 'bt', a: 'middle' }) }


// K-map drawn from its own text: a "CD" line, an "AB \   00  01  11  10" header, then rows "00 |   0   1   1   X"
function kmapFrom(text) {
  const L = String(text || '').split('\n').map((l) => l.trim()).filter(Boolean)
  const hi = L.findIndex((l) => /\\/.test(l)); if (hi < 1) return ''
  const colV = L[hi - 1], rowV = L[hi].split('\\')[0].trim(), cols = L[hi].split('\\')[1].trim().split(/\s+/)
  const rows = L.slice(hi + 1).filter((l) => l.includes('|')).map((l) => { const [r, c] = l.split('|'); return [r.trim(), c.trim().split(/\s+/)] })
  const S = new Sch(), x0 = 74, y0 = 50, w = 48, h = 36
  S.text(x0 - 14, y0 - 24, colV, { cls: 'gl' }).text(x0 - 40, y0 - 2, rowV, { cls: 'gl', a: 'middle' })
  S.W.push(`<path class="ln" d="M${x0 - 46} ${y0 - 32}L${x0} ${y0}"/>`)
  cols.forEach((c, j) => S.text(x0 + j * w + w / 2, y0 - 8, c, { cls: 'gl', a: 'middle' }))
  rows.forEach(([r, cells], i) => {
    S.text(x0 - 10, y0 + i * h + h / 2 + 4, r, { cls: 'gl', a: 'end' })
    cells.forEach((v, j) => S.box(x0 + j * w, y0 + i * h, w, h, { rx: 0, on: v === '1', title: v, tcls: v === '1' ? 'bt' : 'gl' }))
  })
  S.text(x0 + cols.length * w / 2, y0 + rows.length * h + 20, 'green = 1, X = don’t care', { cls: 'gl', a: 'middle' })
  return S.svg(x0 + cols.length * w + 24, y0 + rows.length * h + 30, `K-map, ${rowV} by ${colV}`)
}


// Universal-gate circuit drawn from its gate list, e.g. "G3 = NAND(G1, G2) = A + B".
// Columns follow depth; A and B come in on rails at the left.
const univFrom = (text) => univSvg(text)

export const FIGS = {
  univ: univFrom,
  // ───── Digital electronics ─────
  'de-nandnand': () => exprSvg([{ name: 'F = AB + CD', node: NAND(NAND(V('A'), V('B')), NAND(V('C'), V('D'))) }], { A: 1, B: 1, C: 0, D: 1 }, Infinity, { label: 'NAND-NAND circuit for F = AB + CD, shown with A=1 B=1 C=0 D=1', pitch: 26 }),
  'de-tristate': () => {
    const S = new Sch()
    S.pinLabel(40, 70, 'IN', null)
    const g = S.gate('buf', 120, 70, 1, null, { label: '' })
    S.wire([[46, 70], g.ins[0]], 1).wire([g.out, [250, 70]], 1).pinLabel(256, 70, 'OUT', null, 'start')
    S.wire([[132, 22], [132, 64]], 1).text(132, 16, 'EN (enable)', { cls: 'pl', a: 'middle' })
    S.text(150, 112, 'EN = 1 → OUT = IN', { cls: 'gl', a: 'middle' }).text(150, 128, 'EN = 0 → OUT = Hi-Z (disconnected)', { cls: 'gl', a: 'middle' })
    return S.svg(320, 140, 'Tri-state buffer')
  },
  'de-kmap': () => {
    const S = new Sch(), g = ['00', '01', '11', '10'], M = ['001X', '1111', '1100', '0X0X'], x0 = 74, y0 = 46, w = 46, h = 34
    S.text(x0 + 2 * w, 16, 'CD', { cls: 'pl', a: 'middle' }).text(30, y0 - 10, 'AB', { cls: 'pl', a: 'middle' })
    g.forEach((c, j) => S.text(x0 + j * w + w / 2, y0 - 8, c, { cls: 'gl', a: 'middle' }))
    g.forEach((r, i) => {
      S.text(x0 - 10, y0 + i * h + h / 2 + 4, r, { cls: 'gl', a: 'end' })
      ;[...M[i]].forEach((v, j) => S.box(x0 + j * w, y0 + i * h, w, h, { rx: 0, on: v === '1', title: v, tcls: v === 'X' ? 'gl' : 'bt' }))
    })
    S.text(x0 + 2 * w, y0 + 4 * h + 20, 'green = 1, X = don’t care (use only if it helps a group)', { cls: 'gl', a: 'middle' })
    return S.svg(x0 + 4 * w + 40, y0 + 4 * h + 30, 'Four-variable K-map with don’t-cares')
  },
  'de-fa2ha': () => faSvg(1, 1, 1),
  'de-transfer': () => transferSvg('1011', '0000', false),
  'de-sync': () => counterSvg('sync', [1, 1, 0, 0]),
  'de-ripple': () => counterSvg('ripple', [1, 0, 1]),
  'de-dacw': () => dacSvg('weighted', '1010'),
  'de-sar': () => sarSvg({ fig: true }),
  'de-memory': () => {
    const S = new Sch(), ax = 200, top = 10, H = 46, k = 120 / (4 * H)
    const L = [['CPU registers', 'fastest, costliest, bytes'], ['Cache (SRAM)', 'ns, expensive, KB–MB'], ['Main RAM (DRAM)', 'tens of ns, moderate, GB'], ['Secondary disk', 'ms, cheapest per bit, TB']]
    L.forEach(([a, b], i) => {
      const y1 = top + i * H, y2 = y1 + H, w1 = (y1 - top) * k, w2 = (y2 - top) * k
      S.G.push(`<path class="bx${i === 0 ? ' now' : ''}" d="M${ax - w1} ${y1}L${ax + w1} ${y1}L${ax + w2} ${y2}L${ax - w2} ${y2}Z"/>`)
      S.text(ax + w2 + 18, y1 + H / 2, a, { cls: 'bt' }).text(ax + w2 + 18, y1 + H / 2 + 15, b, { cls: 'gl' })
    })
    S.arrow([[14, top + 4 * H], [14, top + 6]]).text(22, top + 14, 'faster,', { cls: 'gl' }).text(22, top + 28, 'costlier', { cls: 'gl' }).text(22, top + 4 * H - 18, 'bigger,', { cls: 'gl' }).text(22, top + 4 * H - 4, 'cheaper', { cls: 'gl' })
    return S.svg(540, top + 4 * H + 12, 'Memory hierarchy pyramid')
  },
  'de-pla': () => { const c = chain([{ t: 'Inputs', shape: 'text', tc: 'pl' }, 'Programmable\nAND array', { t: 'Programmable\nOR array', e: 'products' }, { t: 'Outputs', shape: 'text', tc: 'pl' }], { gap: 70, y: 24 }); return blocks(c.W, c.H, c.nodes, c.edges, { label: 'PLA: a programmable AND array feeds a programmable OR array' }) },

  // ───── DE past-paper answers ─────
  kmap: kmapFrom,
  'de-ac-bc': () => exprSvg([{ name: 'f', node: OR(AND(NOT(V('A')), V('C')), AND(V('B'), NOT(V('C')))) }], null, Infinity, { label: "f = A'C + BC' with NOT, AND and OR gates", cls: 'fig', pitch: 28 }),
  'de-c1': () => exprSvg([{ name: 'C1', node: OR(V('G0'), AND(V('P0'), V('C0'))) }], null, Infinity, { label: 'Carry C1 = G0 + P0 C0', cls: 'fig', pitch: 28 }),
  'de-sync3': () => counterSvg('sync', [0, 0, 0]),
  'de-nand-abc': () => {
    const S = new Sch()
    const n1 = S.gate('nand', 110, 60, 2, null, { label: 'NAND1' }), n2 = S.gate('nand', 110, 160, 2, null, { label: 'NAND2' }), n3 = S.gate('nand', 280, 110, 2, null, { label: 'NAND3' })
    S.pinLabel(30, 36, 'A', null).wire([[36, 36], [80, 36], [80, n1.ins[0][1]], n1.ins[0]])
    S.pinLabel(30, 84, 'B', null).wire([[36, 84], [80, 84], [80, n1.ins[1][1]], n1.ins[1]])
    S.pinLabel(30, 160, 'C', null).wire([[36, 160], [80, 160]]).dot(80, 160)
    S.wire([[80, 160], [80, n2.ins[0][1]], n2.ins[0]]).wire([[80, 160], [80, n2.ins[1][1]], n2.ins[1]])
    S.text(60, 196, 'both inputs tied to C', { cls: 'gl' })
    S.link(n1.out, n3.ins[0], null, false, 240).link(n2.out, n3.ins[1], null, false, 240)
    S.text(200, n1.out[1] - 7, '(AB)′', { cls: 'gl', a: 'middle' }).text(200, n2.out[1] - 7, 'C′', { cls: 'gl', a: 'middle' })
    S.wire([n3.out, [360, 110]]).pinLabel(366, 110, 'F = AB + C', null, 'start')
    S.text(330, 150, '((AB)′ · C′)′ = AB + C', { cls: 'gl', a: 'middle' })
    return S.svg(470, 206, 'F = AB + C with three NAND gates', 'fig')
  },
  'de-rca': () => {
    const nodes = {}, edges = [], X = (k) => 70 + (3 - k) * 130
    for (let k = 3; k >= 0; k--) {
      nodes['f' + k] = { x: X(k), y: 60, w: 70, h: 50, t: 'FA' + k }
      nodes['a' + k] = { x: X(k) - 6, y: 6, w: 82, h: 20, t: `A${k}   B${k}`, shape: 'text', tc: 'pl' }
      nodes['s' + k] = { x: X(k), y: 140, w: 70, h: 18, t: 'S' + k, shape: 'text', tc: 'pl' }
      edges.push({ from: [X(k) + 22, 26], to: [X(k) + 22, 60] }, { from: [X(k) + 48, 26], to: [X(k) + 48, 60] }, { from: `f${k}:b`, to: [X(k) + 35, 138] })
      if (k < 3) edges.push({ from: `f${k}:l`, to: `f${k + 1}:r`, label: 'C' + (k + 1) })
    }
    nodes.c0 = { x: X(0) + 110, y: 76, w: 40, h: 18, t: 'C0', shape: 'text', tc: 'pl' }
    nodes.c4 = { x: 4, y: 76, w: 40, h: 18, t: 'C4', shape: 'text', tc: 'pl' }
    edges.push({ from: [X(0) + 112, 85], to: 'f0:r' }, { from: 'f3:l', to: [44, 85] })
    return blocks(X(0) + 160, 166, nodes, edges, { label: '4-bit ripple-carry adder: each carry feeds the next full adder' })
  },
  'de-updown': () => {
    const nodes = {
      clk: { x: 4, y: 40, w: 40, h: 20, t: 'CLK', shape: 'text', tc: 'pl' },
      f0: { x: 54, y: 26, w: 56, h: 48, t: 'FF0\nQ0' },
      m0: { x: 140, y: 20, w: 100, h: 60, t: 'AND-OR\npicks Q0\nor Q0′' },
      f1: { x: 270, y: 26, w: 56, h: 48, t: 'FF1\nQ1' },
      m1: { x: 356, y: 20, w: 100, h: 60, t: 'AND-OR\npicks Q1\nor Q1′' },
      f2: { x: 486, y: 26, w: 56, h: 48, t: 'FF2\nQ2' },
      mm: { x: 4, y: 110, w: 40, h: 20, t: 'M', shape: 'text', tc: 'pl' },
      nt: { x: 140, y: 140, w: 316, h: 34, t: 'M = 1: Q clocks the next flip-flop (count up)\nM = 0: Q′ clocks it (count down)', shape: 'text', tc: 'gl' },
    }
    const edges = [{ from: [44, 50], to: 'f0:l' }, { from: 'f0:r', to: 'm0:l' }, { from: 'm0:r', to: 'f1:l' }, { from: 'f1:r', to: 'm1:l' }, { from: 'm1:r', to: 'f2:l' },
      { from: [44, 120], to: 'm0:b', via: [[190, 120]] }, { from: [190, 120], to: 'm1:b', via: [[406, 120]] }]
    return blocks(548, 180, nodes, edges, { label: '3-bit asynchronous up/down counter: mode M picks Q or Q′ to clock the next flip-flop' })
  },
  'de-dualslope': () => {
    const nodes = {
      vin: { x: 6, y: 20, w: 50, h: 20, t: 'Vin', shape: 'text', tc: 'pl' },
      vr: { x: 6, y: 80, w: 50, h: 20, t: '−Vref', shape: 'text', tc: 'pl' },
      sw: { x: 70, y: 36, w: 64, h: 48, t: 'Switch' },
      int: { x: 168, y: 36, w: 96, h: 48, t: 'Integrator\n(R, C)' },
      cmp: { x: 298, y: 36, w: 100, h: 48, t: 'Comparator' },
      ctl: { x: 432, y: 36, w: 88, h: 48, t: 'Control\nlogic' },
      cnt: { x: 432, y: 130, w: 88, h: 44, t: 'Counter' },
      clk: { x: 300, y: 142, w: 60, h: 20, t: 'CLK', shape: 'text', tc: 'pl' },
      out: { x: 550, y: 142, w: 70, h: 20, t: 'Digital\nout', shape: 'text', tc: 'pl' },
    }
    const edges = [{ from: [56, 30], to: 'sw:l.3' }, { from: [56, 90], to: 'sw:l.7' }, { from: 'sw:r', to: 'int:l' }, { from: 'int:r', to: 'cmp:l' }, { from: 'cmp:r', to: 'ctl:l' },
      { from: 'ctl:b', to: 'cnt:t' }, { from: [360, 152], to: 'cnt:l' }, { from: 'cnt:r', to: [550, 152] }, { from: 'ctl:t', to: 'sw:t', via: [[476, 14], [102, 14]], label: 'selects Vin, then −Vref', lp: [290, 10] }]
    return blocks(626, 184, nodes, edges, { label: 'Dual-slope ADC block diagram' })
  },
  'de-fpga': () => {
    const nodes = {}, edges = [], c = 92, x0 = 16, y0 = 16
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      const edge = i === 0 || j === 0 || i === 3 || j === 3
      nodes[`n${i}${j}`] = { x: x0 + j * c, y: y0 + i * 62, w: 64, h: 36, t: edge ? 'IOB' : 'CLB', cls: edge ? '' : 'on' }
    }
    edges.push({ from: 'n11:r', to: 'n12:l', both: true, noarrow: true, cls: 'thick' }, { from: 'n21:r', to: 'n22:l', noarrow: true, cls: 'thick' },
      { from: 'n11:b', to: 'n21:t', noarrow: true, cls: 'thick' }, { from: 'n12:b', to: 'n22:t', noarrow: true, cls: 'thick' })
    nodes.lg = { x: x0 + 4 * c, y: 70, w: 160, h: 120, t: 'IOB = input/output block\nCLB = logic block\n(LUT + flip-flop)\nthick lines = routing\nchannels, programmed\nby SRAM bits', shape: 'text', tc: 'gl' }
    return blocks(x0 + 4 * c + 170, y0 + 4 * 62, nodes, edges, { label: 'FPGA layout: logic blocks in a grid, I/O blocks round the edge, routing between them' })
  },
  'de-ha': () => haSvg(1, 1),
  'de-padd': () => { const A = '1011', B = '0110'; return rippleSvg(A, B, B, carries(A, B), Infinity) },
  'de-cla': () => { const A = '1011', B = '0110'; return claSvg(A, B, 0) },
  'de-bcd': () => bcdSvg(7, 5, 0),
  'de-mux': () => {
    const I = '0110', s1 = 1, s0 = 0, k = 2
    const mb = [{ name: 'S1', v: s1 }, { name: "S1'", v: 1 - s1, inv: 0 }, { name: 'S0', v: s0 }, { name: "S0'", v: 1 - s0, inv: 2 }, ...[...I].map((x, j) => ({ name: 'I' + j, v: +x }))]
    const mg = [0, 1, 2, 3].map((j) => ({ ins: [j & 2 ? 0 : 1, j & 1 ? 2 : 3, 4 + j], name: 'AND ' + j, v: +(j === k && I[j] === '1'), t: j + 2 }))
    return busSvg(mb, mg, Infinity, { join: { name: 'Y', v: +I[k], t: 6 }, label: '4-to-1 multiplexer: S1S0 = 10 passes I2 to Y' })
  },
  'de-dec': () => decBus(false),
  'de-demux': () => decBus(true),
  'de-enc': () => {
    const k = 5, eb = [...Array(8).keys()].map((i) => ({ name: 'D' + i, v: +(i === k) }))
    const eg = [[4, 5, 6, 7], [2, 3, 6, 7], [1, 3, 5, 7]].map((L, j) => ({ type: 'or', ins: L, name: 'Y' + (2 - j), v: +L.includes(k), t: j + 2 }))
    return busSvg(eb, eg, Infinity, { pitch: 80, label: '8-to-3 encoder: D5 = 1 gives Y2Y1Y0 = 101' })
  },
  'de-ff-sr': () => ffSvg('SR', ['S', 'R'], [1, 0], 0, 1, { note: 'S=1, R=0 sets Q to 1' }),
  'de-ff-jk': () => ffSvg('JK', ['J', 'K'], [1, 1], 0, 1, { clk: true, note: 'J=K=1: Q toggles on the clock' }),
  'de-ff-d': () => ffSvg('D', ['D'], [1], 0, 1, { clk: true, note: 'Q takes D on the clock edge' }),
  'de-ff-t': () => ffSvg('T', ['T'], [1], 1, 0, { clk: true, note: 'T=1: Q toggles' }),
  'de-ms': () => {
    const nodes = {
      s: { x: 4, y: 24, w: 30, h: 20, t: 'S', shape: 'text', tc: 'pl' }, r: { x: 4, y: 84, w: 30, h: 20, t: 'R', shape: 'text', tc: 'pl' },
      m: { x: 60, y: 14, w: 110, h: 100, t: 'Master\nSR flip-flop\n(CLK = 1)' },
      sl: { x: 250, y: 14, w: 110, h: 100, t: 'Slave\nSR flip-flop\n(CLK′ = 1)' },
      q: { x: 384, y: 24, w: 30, h: 20, t: 'Q', shape: 'text', tc: 'pl' }, qn: { x: 384, y: 84, w: 30, h: 20, t: "Q'", shape: 'text', tc: 'pl' },
      clk: { x: 4, y: 140, w: 40, h: 20, t: 'CLK', shape: 'text', tc: 'pl' }, inv: { x: 180, y: 136, w: 50, h: 28, t: 'NOT' },
    }
    const edges = [{ from: [34, 34], to: 'm:l.2' }, { from: [34, 94], to: 'm:l.8' }, { from: 'm:r.2', to: 'sl:l.2', label: 'Y' }, { from: 'm:r.8', to: 'sl:l.8', label: "Y'" },
      { from: 'sl:r.2', to: [384, 34] }, { from: 'sl:r.8', to: [384, 94] }, { from: [44, 150], to: 'm:b', via: [[115, 150]] }, { from: [115, 150], to: 'inv:l' }, { from: 'inv:r', to: 'sl:b', via: [[305, 150]] }]
    return blocks(420, 172, nodes, edges, { label: 'Master-slave flip-flop: the master follows the inputs while CLK = 1, the slave copies the master when CLK goes to 0' })
  },
  'de-reg': () => regSvg([1, 0, 1, 1], { pout: true, label: '4-bit register: four D flip-flops on one clock' }),
  'de-shift': () => regSvg([1, 0, 1, 1], { sin: 1, label: 'Shift register: each clock moves every bit one flip-flop along' }),
  'de-single': () => blocks(540, 170, {
    vin: { x: 4, y: 20, w: 70, h: 24, t: 'Vin', shape: 'text', tc: 'pl' },
    cmp: { x: 96, y: 14, w: 56, h: 64, t: 'Comp', shape: 'tri' },
    ramp: { x: 8, y: 108, w: 130, h: 46, t: 'Ramp generator\n(integrator)' },
    ctl: { x: 196, y: 24, w: 96, h: 44, t: 'Control\nlogic' },
    cnt: { x: 332, y: 24, w: 96, h: 44, t: 'Counter' },
    clk: { x: 332, y: 120, w: 96, h: 24, t: 'Clock', shape: 'text', tc: 'gl' },
    out: { x: 452, y: 34, w: 84, h: 24, t: 'Digital out', shape: 'text', tc: 'gl' },
  }, [{ from: 'vin:r', to: 'cmp:l.25' }, { from: 'ramp:t', to: 'cmp:l.75' }, { from: 'cmp:r', to: 'ctl:l' }, { from: 'ctl:r', to: 'cnt:l' }, { from: 'clk:t', to: 'cnt:b' }, { from: 'cnt:r', to: 'out:l' }], { label: 'Single-slope ADC: the counter runs until the ramp passes Vin' }),
  'de-sigma': () => blocks(560, 190, {
    x1: { x: 2, y: 30, w: 56, h: 24, t: 'X1', shape: 'text', tc: 'pl' },
    sum: { x: 72, y: 20, w: 44, h: 44, t: 'Σ', shape: 'circle' },
    integ: { x: 160, y: 20, w: 100, h: 44, t: 'Integrator ∫' },
    cmp: { x: 300, y: 10, w: 52, h: 64, t: 'Comp', shape: 'tri' },
    filt: { x: 420, y: 20, w: 130, h: 44, t: 'Digital filter\n→ n-bit word' },
    dac: { x: 170, y: 120, w: 110, h: 44, t: '1-bit DAC (±1)' },
  }, [{ from: 'x1:r', to: 'sum:l', label: '+', lp: [64, 36] }, { from: 'sum:r', to: 'integ:l', label: 'X2' }, { from: 'integ:r', to: 'cmp:l', label: 'X3' }, { from: 'cmp:r', to: 'filt:l', label: 'X4' },
    { from: [386, 42], to: 'dac:r', via: [[386, 142]] }, { from: 'dac:l', to: 'sum:b', via: [[94, 142]], label: 'X5  (−)', lp: [130, 134] }], { label: 'Sigma-delta ADC: X2 = X1 − X5, X3 integrates X2, X4 = sign of X3, X5 feeds back' }),
  'de-adc-chain': () => { const c = chain([{ t: 'Analog Vin', shape: 'text', tc: 'pl' }, 'Sample &\nhold', 'Quantizer', 'Encoder', { t: 'Digital out', shape: 'text', tc: 'pl' }], { gap: 40, y: 16 }); return blocks(c.W, c.H, c.nodes, c.edges, { label: 'ADC stages: sample and hold, quantize, encode' }) },

  // ───── COA ─────
  'coa-vonneumann': () => blocks(560, 250, {
    in: { x: 6, y: 40, w: 90, h: 52, t: 'Input\nunit' },
    cpu: { x: 140, y: 10, w: 280, h: 112, t: '' },
    cpuL: { x: 140, y: 14, w: 280, h: 16, t: 'CPU', shape: 'text', tc: 'pl' },
    cu: { x: 156, y: 36, w: 110, h: 34, t: 'Control unit', cls: 'on' },
    alu: { x: 300, y: 36, w: 104, h: 34, t: 'ALU', cls: 'on' },
    reg: { x: 210, y: 80, w: 140, h: 30, t: 'Registers' },
    out: { x: 464, y: 40, w: 90, h: 52, t: 'Output\nunit' },
    mem: { x: 200, y: 180, w: 160, h: 50, t: 'Memory unit' },
  }, [{ from: 'in:r', to: 'cpu:l.4' }, { from: 'cpu:r.4', to: 'out:l' }, { from: 'cu:r', to: 'alu:l', both: true }, { from: 'cpu:b', to: 'mem:t', both: true, label: 'instructions + data', lp: [350, 156] }], { label: 'Von Neumann architecture' }),
  'coa-addsub': () => blocks(470, 346, {
    s: { x: 140, y: 6, w: 190, h: 34, t: 'Start: operands A, B', shape: 'pill' },
    add: { x: 20, y: 90, w: 170, h: 38, t: 'AC ← A + B' },
    sub: { x: 260, y: 90, w: 190, h: 38, t: "AC ← A + B' + 1" },
    ov: { x: 90, y: 200, w: 290, h: 44, t: 'Check overflow:\nV = Cn ⊕ Cn−1', cls: 'on' },
    e: { x: 190, y: 300, w: 90, h: 34, t: 'End', shape: 'pill' },
  }, [{ from: 's:b', to: 'add:t', via: [[235, 62], [105, 62]], label: 'Add (M = 0)', lp: [104, 56] }, { from: 's:b', to: 'sub:t', via: [[235, 62], [355, 62]], label: 'Subtract (M = 1)', lp: [372, 56] }, { from: 'add:b', to: 'ov:t.3', via: [[105, 164], [177, 164]] }, { from: 'sub:b', to: 'ov:t.7', via: [[355, 164], [293, 164]] }, { from: 'ov:b', to: 'e:t' }], { label: "Add/subtract flowchart in 2's complement" }),
  'coa-restoring': () => blocks(520, 560, {
    i: { x: 100, y: 6, w: 320, h: 36, t: 'Init: A = 0, Q = dividend, M = divisor, n', shape: 'pill' },
    sh: { x: 170, y: 70, w: 180, h: 34, t: 'Shift left A, Q' },
    sb: { x: 170, y: 130, w: 180, h: 34, t: 'A ← A − M' },
    d: { x: 190, y: 186, w: 140, h: 64, t: 'A < 0 ?', shape: 'diamond', cls: 'on' },
    y: { x: 8, y: 280, w: 190, h: 44, t: 'Q0 ← 0\nA ← A + M (restore)' },
    no: { x: 340, y: 284, w: 120, h: 36, t: 'Q0 ← 1' },
    c: { x: 160, y: 360, w: 200, h: 34, t: 'Count ← Count − 1' },
    d2: { x: 190, y: 416, w: 140, h: 60, t: 'Count > 0 ?', shape: 'diamond' },
    r: { x: 110, y: 506, w: 300, h: 36, t: 'Quotient = Q, Remainder = A', shape: 'pill' },
  }, [{ from: 'i:b', to: 'sh:t' }, { from: 'sh:b', to: 'sb:t' }, { from: 'sb:b', to: 'd:t' }, { from: 'd:l', to: 'y:t', via: [[103, 218]], label: 'yes', lp: [140, 212] }, { from: 'd:r', to: 'no:t', via: [[400, 218]], label: 'no', lp: [370, 212] },
    { from: 'y:b', to: 'c:l', via: [[103, 377]] }, { from: 'no:b', to: 'c:r', via: [[400, 377]] }, { from: 'c:b', to: 'd2:t' }, { from: 'd2:r', to: 'sh:r', via: [[480, 446], [480, 87]], label: 'yes: next bit', lp: [440, 438] }, { from: 'd2:b', to: 'r:t', label: 'no', lp: [276, 494] }], { label: 'Restoring division flowchart' }),
  'coa-dma': () => blocks(600, 190, {
    cpu: { x: 6, y: 20, w: 90, h: 44, t: 'CPU' },
    dma: { x: 270, y: 20, w: 160, h: 44, t: 'DMA controller', cls: 'on' },
    io: { x: 504, y: 20, w: 90, h: 44, t: 'I/O device' },
    mem: { x: 460, y: 120, w: 134, h: 44, t: 'Main memory' },
  }, [{ from: 'cpu:r', to: 'dma:l', both: true, label: 'HOLD → / ← HLDA', lp: [183, 34] }, { from: 'dma:r', to: 'io:l', both: true },
    { from: 'cpu:b', to: 'mem:l', via: [[51, 142]], noarrow: false, label: 'system bus: address / data / control', lp: [250, 134] }, { from: 'dma:b', to: [350, 142], noarrow: true }], { label: 'DMA: the controller takes the bus from the CPU' }),
  'coa-pipeline': () => {
    const S = new Sch(), cw = 62, x0 = 60, y0 = 34, h = 30, st = ['IF', 'ID', 'EX', 'WB']
    for (let c = 0; c < 6; c++) S.text(x0 + c * cw + cw / 2, 20, String(c + 1), { cls: 'gl', a: 'middle' })
    S.text(8, 20, 'clock', { cls: 'gl' })
    for (let r = 0; r < 3; r++) {
      S.text(8, y0 + r * (h + 10) + h / 2 + 4, 'I' + (r + 1), { cls: 'pl' })
      st.forEach((s, j) => S.box(x0 + (r + j) * cw + 3, y0 + r * (h + 10), cw - 6, h, { title: s, on: s === 'EX', now: (r + j) === 3 }))
    }
    S.text(x0 + 3 * cw + cw / 2, y0 + 3 * (h + 10) + 12, 'cycle 4: three instructions in flight', { cls: 'gl', a: 'middle' })
    return S.svg(x0 + 6 * cw + 10, y0 + 3 * (h + 10) + 22, 'Four-stage instruction pipeline')
  },

  // ───── Data communication ─────
  'dc-comm': () => { const c = chain(['Sender', { t: 'Medium', e: 'message (protocol)' }, 'Receiver'], { gap: 170, y: 28 }); return blocks(c.W, c.H, c.nodes, c.edges, { label: 'Components of data communication' }) },
  'dc-phone': () => { const c = chain(['Telephone', { t: 'End office', e: 'local loop' }, { t: 'Tandem\noffice', e: 'trunk' }, { t: 'Regional\noffice', e: 'trunk' }], { gap: 100, y: 28 }); return blocks(c.W, c.H, c.nodes, c.edges, { label: 'Telephone network hierarchy' }) },
  'dc-topology': () => {
    const S = new Sch(), P = 150, cy = 80, title = (i, t) => S.text(i * P + 70, 18, t, { cls: 'pl', a: 'middle' })
    const sq = (i) => [[i * P + 35, cy - 30], [i * P + 105, cy - 30], [i * P + 105, cy + 30], [i * P + 35, cy + 30]]
    title(0, 'Mesh'); const m = sq(0); for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++) line(S, [m[a], m[b]]); m.forEach(([x, y]) => node(S, x, y))
    title(1, 'Star'); const s = sq(1), hc = [P + 70, cy]; s.forEach((p) => line(S, [hc, p])); S.box(hc[0] - 20, cy - 13, 40, 26, { title: 'Hub', cls: 'on' }); s.forEach(([x, y]) => node(S, x, y))
    title(2, 'Bus'); line(S, [[2 * P + 10, cy], [2 * P + 130, cy]], 'thick'); [0, 1, 2, 3].forEach((j) => { const x = 2 * P + 25 + j * 30, y = j % 2 ? cy + 34 : cy - 34; line(S, [[x, cy], [x, y]]); node(S, x, y) }); S.text(2 * P + 70, cy + 64, 'one shared cable', { cls: 'gl', a: 'middle' })
    title(3, 'Ring'); const r = sq(3); for (let a = 0; a < 4; a++) { const p = r[a], q = r[(a + 1) % 4]; S.arrow([[p[0] + (q[0] - p[0]) * 0.2, p[1] + (q[1] - p[1]) * 0.2], [p[0] + (q[0] - p[0]) * 0.8, p[1] + (q[1] - p[1]) * 0.8]]) } r.forEach(([x, y]) => node(S, x, y))
    title(4, 'Tree'); const rt = [4 * P + 70, cy - 36], hb = [[4 * P + 40, cy], [4 * P + 100, cy]]; hb.forEach((h) => { line(S, [rt, h]); [-16, 16].forEach((d) => { line(S, [h, [h[0] + d, cy + 38]]); node(S, h[0] + d, cy + 38, '', 8) }) }); node(S, rt[0], rt[1], '', 11, 'on'); hb.forEach(([x, y]) => node(S, x, y, '', 10, 'now'))
    return S.svg(5 * P, 150, 'Network topologies: mesh, star, bus, ring, tree')
  },
  'dc-mux': () => blocks(560, 150, {
    s1: { x: 4, y: 10, w: 80, h: 24, t: 'Signal 1', shape: 'text', tc: 'pl' }, s2: { x: 4, y: 58, w: 80, h: 24, t: 'Signal 2', shape: 'text', tc: 'pl' }, s3: { x: 4, y: 106, w: 80, h: 24, t: 'Signal 3', shape: 'text', tc: 'pl' },
    mux: { x: 120, y: 30, w: 80, h: 64, t: 'MUX', cls: 'on' }, dmx: { x: 360, y: 30, w: 80, h: 64, t: 'DEMUX', cls: 'on' },
    o1: { x: 476, y: 10, w: 80, h: 24, t: 'Signal 1', shape: 'text', tc: 'pl' }, o2: { x: 476, y: 58, w: 80, h: 24, t: 'Signal 2', shape: 'text', tc: 'pl' }, o3: { x: 476, y: 106, w: 80, h: 24, t: 'Signal 3', shape: 'text', tc: 'pl' },
  }, [{ from: 's1:r', to: 'mux:l.2' }, { from: 's2:r', to: 'mux:l' }, { from: 's3:r', to: 'mux:l.8' }, { from: 'mux:r', to: 'dmx:l', label: 'one shared link', cls: 'on' }, { from: 'dmx:r.2', to: 'o1:l' }, { from: 'dmx:r', to: 'o2:l' }, { from: 'dmx:r.8', to: 'o3:l' }], { label: 'Multiplexing several signals over one link' }),
  'dc-pcm': () => {
    const a = chain([{ t: 'Analog in', shape: 'text', tc: 'pl' }, 'LPF', 'Sampler', 'Quantizer', 'Encoder'], { gap: 34, y: 10, p: 'a' })
    const b = chain(['Regenerative\nrepeaters', 'Decoder', 'Reconstruction\nfilter', { t: 'Analog out', shape: 'text', tc: 'pl' }], { gap: 34, y: 110, p: 'b' })
    const last = a.nodes.a4, f = b.nodes.b0
    return blocks(Math.max(a.W, b.W), b.H, { ...a.nodes, ...b.nodes }, [...a.edges, ...b.edges, { from: 'a4:b', to: 'b0:t', via: [[last.x + last.w / 2, 84], [f.x + f.w / 2, 84]], label: '~~ channel ~~', lp: [(last.x + f.x) / 2 + 60, 78] }], { label: 'PCM system: sample, quantise, encode, transmit, decode' })
  },
  'dc-arq': () => {
    const S = new Sch(), sx = 76, rx = 236, mid = (sx + rx) / 2
    S.text(mid, 14, 'Stop-and-Wait', { cls: 'pl', a: 'middle' }).text(sx, 34, 'Sender', { cls: 'gl', a: 'middle' }).text(rx, 34, 'Receiver', { cls: 'gl', a: 'middle' })
    line(S, [[sx, 42], [sx, 250]]); line(S, [[rx, 42], [rx, 250]])
    S.arrow([[sx, 50], [rx, 70]]).text(mid, 54, 'F0', { cls: 'bt', a: 'middle' })
    S.arrow([[rx, 78], [sx, 98]]).text(mid, 82, 'ACK 1', { cls: 'gl', a: 'middle' })
    S.arrow([[sx, 112], [150, 124]], 'on').text(156, 128, '✕ lost', { cls: 'pl' }).text(100, 110, 'F1', { cls: 'bt', a: 'middle' })
    line(S, [[sx - 10, 112], [sx - 10, 172]], 'dash'); S.text(sx - 14, 146, 'timeout', { cls: 'gl', a: 'end' })
    S.arrow([[sx, 176], [rx, 196]]).text(mid, 180, 'F1 again', { cls: 'bt', a: 'middle' })
    S.arrow([[rx, 204], [sx, 224]]).text(mid, 208, 'ACK 0', { cls: 'gl', a: 'middle' })
    const gx = 320, bw = 40, cx = gx + 40 + 2 * (bw + 6)
    S.text(cx, 14, 'Go-Back-N (window 4)', { cls: 'pl', a: 'middle' }).text(gx, 54, 'sent', { cls: 'gl' })
    ;['F0', 'F1', 'F2', 'F3'].forEach((f, i) => S.box(gx + 40 + i * (bw + 6), 38, bw, 28, { title: f, cls: f === 'F2' ? 'bad' : '', on: i < 2 }))
    S.text(cx, 84, 'F2 lost, so F3 is dropped too', { cls: 'gl', a: 'middle' })
    S.text(gx, 124, 'resend', { cls: 'gl' }); ;['F2', 'F3'].forEach((f, i) => S.box(gx + 40 + (i + 2) * (bw + 6), 108, bw, 28, { title: f, now: true }))
    S.text(cx, 158, 'go back to the lost frame', { cls: 'gl', a: 'middle' }).text(cx, 174, 'and resend everything after it', { cls: 'gl', a: 'middle' })
    return S.svg(560, 256, 'Stop-and-wait and Go-Back-N error control')
  },

  // ───── OOP ─────
  'oop-popoop': () => blocks(560, 222, {
    p: { x: 6, y: 6, w: 250, h: 208, t: '' }, pt: { x: 6, y: 10, w: 250, h: 18, t: 'POP (C style)', shape: 'text', tc: 'pl' },
    g: { x: 56, y: 40, w: 150, h: 36, t: 'Global data', cls: 'bad' },
    f1: { x: 26, y: 130, w: 90, h: 36, t: 'Fn1()' }, f2: { x: 146, y: 130, w: 90, h: 36, t: 'Fn2()' },
    o: { x: 300, y: 6, w: 254, h: 208, t: '' }, ot: { x: 300, y: 10, w: 254, h: 18, t: 'OOP (C++ style)', shape: 'text', tc: 'pl' },
    obj: { x: 320, y: 40, w: 214, h: 136, t: '', cls: 'on' }, objt: { x: 320, y: 46, w: 214, h: 16, t: 'object', shape: 'text', tc: 'gl' },
    d: { x: 340, y: 70, w: 174, h: 36, t: 'Data (private)' }, m: { x: 340, y: 128, w: 174, h: 36, t: 'Methods (public)' },
    nt: { x: 300, y: 182, w: 254, h: 18, t: 'only the methods touch the data', shape: 'text', tc: 'gl' }, gt: { x: 6, y: 182, w: 250, h: 18, t: 'any function can change the data', shape: 'text', tc: 'gl' },
  }, [{ from: 'g:b.3', to: 'f1:t' }, { from: 'g:b.7', to: 'f2:t' }, { from: 'm:t', to: 'd:b' }], { label: 'Procedure-oriented versus object-oriented programs' }),
  'oop-static': () => blocks(560, 160, {
    s1: { x: 6, y: 10, w: 120, h: 34, t: 's1 [roll=1]' }, s2: { x: 6, y: 62, w: 120, h: 34, t: 's2 [roll=2]' }, s3: { x: 6, y: 114, w: 120, h: 34, t: 's3 [roll=3]' },
    c: { x: 270, y: 52, w: 280, h: 50, t: 'shared static member\nStudent::count = 3', cls: 'on' },
  }, [{ from: 's1:r', to: 'c:l.3', via: [[200, 27], [200, 67]] }, { from: 's2:r', to: 'c:l' }, { from: 's3:r', to: 'c:l.7', via: [[200, 131], [200, 87]] }], { label: 'One static member shared by every object' }),
  'oop-list': () => {
    const S = new Sch(), nw = 70, gap = 50
    ;[1, 2, 3].forEach((id, i) => {
      const x = 10 + i * (2 * nw + gap)
      S.box(x, 30, nw, 40, { title: 'id=' + id, rx: 0, on: true }).box(x + nw, 30, nw, 40, { title: i === 2 ? 'NULL' : 'next', rx: 0 })
      if (i < 2) { S.dot(x + nw * 1.5, 50, 1); S.arrow([[x + nw * 1.5, 50], [x + 2 * nw + gap, 50]]) }
    })
    S.text(10, 20, 'head', { cls: 'gl' })
    return S.svg(3 * 2 * nw + 2 * gap + 20, 84, 'Singly linked list of three nodes')
  },
  'oop-ctor': () => {
    const a = chain([{ t: 'Construct', shape: 'text', tc: 'pl', w: 90 }, { t: 'obj1', cls: 'on' }, { t: 'obj2', cls: 'on' }, { t: 'obj3', cls: 'on' }], { y: 8, p: 'a' })
    const b = chain([{ t: 'Destroy', shape: 'text', tc: 'pl', w: 90 }, { t: 'obj3', cls: 'bad' }, { t: 'obj2', cls: 'bad' }, { t: 'obj1', cls: 'bad' }], { y: 70, p: 'b' })
    const n = { ...a.nodes, ...b.nodes }
    return blocks(a.W + 150, b.H + 14, n, [...a.edges.slice(1), ...b.edges.slice(1)], { label: 'Objects are destroyed in reverse order of construction' }).replace('</svg>', `<text class="t gl" x="${a.W - 2}" y="${b.H + 6}" text-anchor="end">reverse (LIFO) order</text></svg>`)
  },
  'oop-inherit': () => {
    const S = new Sch(), P = 130, bw = 34, bh = 26, n = (x, y, t) => { S.box(x - bw / 2, y - bh / 2, bw, bh, { title: t }); return [x, y] }
    const ar = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), k = 17 / L; S.arrow([[a[0] + dx * k, a[1] + dy * k], [b[0] - dx * k * 0.95, b[1] - dy * k * 0.95]]) }
    const T = (i, t) => S.text(i * P + 65, 16, t, { cls: 'pl', a: 'middle' })
    T(0, '1. Single'); ar(n(65, 50, 'A'), n(65, 120, 'B'))
    T(1, '2. Multilevel'); { const a = n(P + 65, 44, 'A'), b = n(P + 65, 100, 'B'), c = n(P + 65, 156, 'C'); ar(a, b); ar(b, c) }
    T(2, '3. Multiple'); { const a = n(2 * P + 35, 50, 'A'), b = n(2 * P + 95, 50, 'B'), c = n(2 * P + 65, 120, 'C'); ar(a, c); ar(b, c) }
    T(3, '4. Hierarchical'); { const a = n(3 * P + 65, 50, 'A'), b = n(3 * P + 35, 120, 'B'), c = n(3 * P + 95, 120, 'C'); ar(a, b); ar(a, c) }
    T(4, '5. Hybrid'); { const a = n(4 * P + 35, 44, 'A'), b = n(4 * P + 35, 100, 'B'), c = n(4 * P + 95, 100, 'C'), d = n(4 * P + 65, 156, 'D'); ar(a, b); ar(b, d); ar(c, d) }
    S.text(5 * P / 2, 192, 'arrow points from base class to derived class', { cls: 'gl', a: 'middle' })
    return S.svg(5 * P, 200, 'The five kinds of inheritance')
  },
  'oop-diamond': () => blocks(360, 230, {
    a: { x: 130, y: 10, w: 100, h: 36, t: 'A', cls: 'on' }, b: { x: 30, y: 96, w: 100, h: 36, t: 'B' }, c: { x: 230, y: 96, w: 100, h: 36, t: 'C' }, d: { x: 130, y: 182, w: 100, h: 36, t: 'D' },
  }, [{ from: 'a:b.3', to: 'b:t', label: 'virtual', lp: [44, 76] }, { from: 'a:b.7', to: 'c:t', label: 'virtual', lp: [316, 76] }, { from: 'b:b', to: 'd:l', via: [[80, 200]] }, { from: 'c:b', to: 'd:r', via: [[280, 200]] }], { label: 'Diamond problem solved with a virtual base: D holds one copy of A' }),
  'oop-catch': () => {
    const nodes = { t: { x: 10, y: 6, w: 170, h: 34, t: 'try { throw val; }', cls: 'now' } }, edges = []
    const L = ['catch(int) ?', 'catch(char*) ?', 'catch(...)']
    L.forEach((s, i) => {
      nodes['c' + i] = { x: 10, y: 66 + i * 64, w: 170, h: 34, t: s }
      nodes['h' + i] = { x: 250, y: 66 + i * 64, w: 150, h: 34, t: i === 2 ? 'catches anything' : 'run that handler', cls: 'on' }
      edges.push({ from: (i ? 'c' + (i - 1) : 't') + ':b', to: 'c' + i + ':t', label: i ? 'no match' : '', lp: [130, 60 + i * 64] }, { from: 'c' + i + ':r', to: 'h' + i + ':l', label: 'match' })
    })
    nodes.x = { x: 10, y: 258, w: 170, h: 34, t: 'std::terminate()', cls: 'bad' }
    edges.push({ from: 'c2:b', to: 'x:t', label: 'no catch(...) at all', lp: [196, 244], dash: true })
    return blocks(410, 300, nodes, edges, { label: 'How a thrown value finds its catch block' })
  },
}
