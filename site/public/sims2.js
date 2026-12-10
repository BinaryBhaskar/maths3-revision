// Step-by-step visualisers for DE, COA and DC. Same contract as sims.js:
// build(p) → { head: [...], frames: [{ v: html, say: text, row?: [cells] }] }.
import { registerSims } from './sims.js'
import { exprSvg, parseAst, clone, V, AND, OR, XOR, XNOR, NOT, haSvg, faSvg, rippleSvg, claSvg, bcdSvg, busSvg, regSvg, transferSvg, counterSvg, ffSvg, sarSvg, dacSvg, blocks, zoomable, univSvg } from './circ.js'

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const nums = (s) => String(s ?? '').split(/[\s,]+/).filter(Boolean).map(Number).filter((n) => !Number.isNaN(n))
const int = (v, d, lo = -Infinity, hi = Infinity) => { const n = parseInt(v, 10); return Number.isNaN(n) ? d : Math.max(lo, Math.min(hi, n)) }
const bitsOf = (s) => String(s ?? '').replace(/[^01]/g, '')
const bin = (v, n) => { const m = 2 ** n; return (((v % m) + m) % m).toString(2).padStart(n, '0') }
const sgn = (s) => { const n = s.length, v = parseInt(s, 2); return s[0] === '1' ? v - 2 ** n : v }
const fmt = (x, d = 4) => (Math.round(x * 10 ** d) / 10 ** d).toString()
// a row of boxes; mark: { index: class }
const boxes = (str, mark = {}, labels = null) => `<div class="sv-arr slots${[...str].length > 14 ? ' compact' : ''}">${[...str].map((c, i) => `<div class="cell ${mark[i] || ''}"><b>${esc(c)}</b>${labels ? `<span class="ix">${esc(labels[i])}</span>` : ''}</div>`).join('')}</div>`
const formula = (lines) => `<div class="sv-formula">${lines.join('<br>')}</div>`
// a circuit drawing above the step's numbers
const circ = (svg) => `<div class="sv-circ">${zoomable(svg)}</div>`
const depth = (nd) => (nd.kids ? 1 + Math.max(...nd.kids.map(depth)) : 0)
const nLeaves = (nd) => (nd.kids ? nd.kids.reduce((a, k) => a + nLeaves(k), 0) : 1)
const setT = (nd, t) => { if (nd.kids) { nd.t = t; nd.kids.forEach((k) => setT(k, t)) } return nd }
const expr = (roots, env, k, o) => circ(exprSvg(roots.map((r) => ({ name: r.name, node: clone(r.node) })), env, k, o))
const table = (head, rows, cls = {}) => `<table class="sv-mat"><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r, i) => `<tr>${r.map((c, j) => `<td class="${cls[`${i},${j}`] || cls[i] || ''}">${c}</td>`).join('')}</tr>`).join('')}</table>`

// ───────── number systems ─────────
function numsys(p) {
  const from = int(p.from, 10), F = [], head = ['Step', 'Work', 'Result']
  const digits = '0123456789ABCDEF'
  let s = String(p.n).trim().toUpperCase().replace(/^0[XB]/, '')
  if (!s) s = '0'
  const [ip, fp = ''] = s.split('.')
  // to decimal
  let val = 0
  if (from !== 10) {
    const terms = []
    ;[...ip].forEach((c, i) => { const d = digits.indexOf(c), w = ip.length - 1 - i; if (d < 0 || d >= from) throw new Error(`"${c}" is not a base-${from} digit`); val += d * from ** w; terms.push(`${c}×${from}<sup>${w}</sup>`) })
    ;[...fp].forEach((c, i) => { const d = digits.indexOf(c); if (d < 0 || d >= from) throw new Error(`"${c}" is not a base-${from} digit`); val += d * from ** -(i + 1); terms.push(`${c}×${from}<sup>−${i + 1}</sup>`) })
    F.push({ v: formula([`(${esc(s)})<sub>${from}</sub> = ${terms.join(' + ')}`, `= <b>${fmt(val, 6)}</b> (decimal)`]), say: `Multiply each digit by its place value (powers of ${from}) and add.`, row: ['to decimal', `Σ digit × ${from}^position`, fmt(val, 6)] })
  } else { val = parseFloat(s); if (Number.isNaN(val)) throw new Error('Enter a number') }
  const I = Math.floor(val), Fr = val - I
  const conv = (b) => {
    const steps = []; let q = I
    if (q === 0) steps.push([0, 0, 0])
    while (q > 0) { steps.push([q, Math.floor(q / b), q % b]); q = Math.floor(q / b) }
    const intStr = steps.map((x) => digits[x[2]]).reverse().join('')
    const fsteps = []; let f = Fr
    for (let k = 0; k < 8 && f > 1e-12; k++) { const x = f * b, d = Math.floor(x); fsteps.push([f, x, d]); f = x - d }
    return { steps, fsteps, out: intStr + (fsteps.length ? '.' + fsteps.map((x) => digits[x[2]]).join('') : '') }
  }
  const targets = [2, 8, 16, 10].filter((b) => b !== from)
  const res = {}
  for (const b of targets) {
    if (b === 10) { res[10] = fmt(val, 6); continue }
    const c = conv(b); res[b] = c.out
    if (b === 2 || from === 10) {
      const rows = c.steps.map(([n, q, r]) => [`${n} ÷ ${b}`, q, digits[r]])
      F.push({ v: `<div class="sv-two">${table(['Divide', 'Quotient', 'Remainder'], rows)}${c.fsteps.length ? table(['Fraction × ' + b, '=', 'Digit'], c.fsteps.map(([f, x, d]) => [fmt(f, 6), fmt(x, 6), digits[d]])) : ''}</div>`,
        say: `Integer part: divide by ${b} repeatedly, read remainders bottom to top.${c.fsteps.length ? ` Fraction: multiply by ${b} repeatedly, read the integer parts top to bottom.` : ''}`, row: [`to base ${b}`, `÷${b} remainders${c.fsteps.length ? `, ×${b} for fraction` : ''}`, c.out] })
    }
  }
  if (from === 2 || (from !== 10 && res[2])) {
    const b2 = from === 2 ? s : res[2]
    const [bi, bf = ''] = b2.split('.')
    for (const [b, g] of [[8, 3], [16, 4]]) {
      if (b === from) continue
      const L = bi.padStart(Math.ceil(bi.length / g) * g, '0'), R = bf.padEnd(Math.ceil(bf.length / g) * g, '0')
      const gi = L.match(new RegExp(`.{${g}}`, 'g')) || [], gf = R ? R.match(new RegExp(`.{${g}}`, 'g')) : []
      const out = gi.map((x) => digits[parseInt(x, 2)]).join('').replace(/^0+(?=.)/, '') + (gf.length ? '.' + gf.map((x) => digits[parseInt(x, 2)]).join('') : '')
      res[b] = out
      F.push({ v: formula([`Groups of ${g}: ${gi.join(' ')}${gf.length ? ' . ' + gf.join(' ') : ''}`, `→ ${[...gi.map((x) => digits[parseInt(x, 2)])].join('  ')}${gf.length ? ' . ' + gf.map((x) => digits[parseInt(x, 2)]).join(' ') : ''}`, `= <b>(${out})<sub>${b}</sub></b>`]), say: `Binary → base ${b}: group ${g} bits from the point (pad with zeros) and replace each group.`, row: [`to base ${b}`, `group ${g} bits`, out] })
    }
  }
  F.push({ v: table(['Base', 'Value'], [[from, `<b>${esc(s)}</b>`], ...[2, 8, 10, 16].filter((b) => b !== from).map((b) => [b, esc(res[b] ?? '')])]), say: 'Result in every base.' })
  return { head, frames: F }
}

// ───────── K-map ─────────
const GRAY = (n) => n === 1 ? ['0', '1'] : n === 2 ? ['00', '01', '11', '10'] : []
function kmap(p) {
  const n = int(p.vars, 4, 2, 4), V = 'ABCD'.slice(0, n).split('')
  const m = new Set(nums(p.m).filter((x) => x >= 0 && x < 2 ** n)), d = new Set(nums(p.d).filter((x) => x >= 0 && x < 2 ** n && !m.has(x)))
  const rv = n === 4 ? 2 : 1, cv = n - rv, R = GRAY(rv), Cc = GRAY(cv)
  const cellIdx = (r, c) => parseInt(R[r] + Cc[c], 2)
  const grid = (hi = new Set(), cls = 'on') => {
    let h = `<div class="sv-grid" style="--cols:${Cc.length + 1}"><span>${V.slice(0, rv).join('')}\\${V.slice(rv).join('')}</span>${Cc.map((c) => `<span>${c}</span>`).join('')}`
    R.forEach((r, i) => { h += `<span>${r}</span>`; Cc.forEach((_, j) => { const k = cellIdx(i, j); h += `<span class="${hi.has(k) ? cls : ''}" title="m${k}">${m.has(k) ? 1 : d.has(k) ? 'X' : 0}<sub style="opacity:.5;font-size:.6em"> ${k}</sub></span>` }) })
    return h + '</div>'
  }
  // all cubes: value v and dash mask dm
  const cubes = []
  for (let dm = 0; dm < 2 ** n; dm++) for (let v = 0; v < 2 ** n; v++) {
    if (v & dm) continue
    const cov = []; for (let x = 0; x < 2 ** n; x++) if ((x & ~dm) === v) cov.push(x)
    if (cov.every((x) => m.has(x) || d.has(x)) && cov.some((x) => m.has(x))) cubes.push({ v, dm, cov })
  }
  const primes = cubes.filter((a) => !cubes.some((b) => b !== a && a.cov.length < b.cov.length && a.cov.every((x) => b.cov.includes(x))))
  const term = (c) => { const t = V.map((x, i) => { const bit = 1 << (n - 1 - i); return c.dm & bit ? '' : c.v & bit ? x : x + "'" }).join(''); return t || '1' }
  const F = [{ v: grid(), say: `Fill the ${n}-variable map: 1 for minterms (${[...m].join(', ') || 'none'}), X for don't-cares (${[...d].join(', ') || 'none'}). Rows and columns follow Gray code (00, 01, 11, 10).` }]
  const head = ['Group', 'Cells', 'Term', 'Why']
  if (!m.size) { F.push({ v: grid(), say: 'No minterms: F = 0.' }); return { head, frames: F } }
  if (m.size + d.size === 2 ** n) { F.push({ v: grid(new Set([...m, ...d])), say: 'Every cell is 1 or X: F = 1.', row: ['all', 'all', '1', 'whole map'] }); return { head, frames: F } }
  // essential PIs then minimal cover by brute force
  const ess = primes.filter((pi) => pi.cov.some((x) => m.has(x) && primes.filter((q) => q.cov.includes(x)).length === 1))
  const covered = new Set(ess.flatMap((e) => e.cov.filter((x) => m.has(x))))
  const rest = primes.filter((pi) => !ess.includes(pi)), left = [...m].filter((x) => !covered.has(x))
  let best = []
  if (left.length) {
    let bestCost = Infinity
    for (let mask = 1; mask < 2 ** Math.min(rest.length, 16); mask++) {
      const pick = rest.filter((_, i) => mask & (1 << i))
      if (!left.every((x) => pick.some((q) => q.cov.includes(x)))) continue
      const cost = pick.length * 100 + pick.reduce((a, q) => a + term(q).replace(/'/g, '').length, 0)
      if (cost < bestCost) { bestCost = cost; best = pick }
    }
  }
  const chosen = [...ess, ...best]
  chosen.sort((a, b) => b.cov.length - a.cov.length)
  const all = new Set()
  chosen.forEach((c, i) => {
    c.cov.forEach((x) => all.add(x))
    const kind = ess.includes(c) ? 'essential (only group covering some 1)' : 'needed to cover the remaining 1s'
    F.push({ v: grid(new Set(c.cov)), say: `Group ${i + 1}: ${c.cov.length} cell${c.cov.length > 1 ? 's' : ''} (${c.cov.join(', ')}) → ${term(c)}. Variables that change inside the group drop out. This group is ${kind}.`, row: [i + 1, c.cov.join(','), term(c), kind] })
  })
  const expr = chosen.map(term).join(' + ')
  F.push({ v: grid(all) + formula([`<b>F = ${esc(expr)}</b>`]), say: `Minimal SOP: F = ${expr}. Don't-cares were used only where they made a group bigger.` })
  return { head, frames: F }
}

// ───────── Hamming code ─────────
function hamming(p) {
  const data = bitsOf(p.data) || '1011', odd = p.parity === 'odd', flip = int(p.flip, 0, 0)
  let r = 0; while (2 ** r < data.length + r + 1) r++
  const N = data.length + r, pos = [], code = Array(N + 1).fill('')
  let di = 0
  for (let i = 1; i <= N; i++) { if ((i & (i - 1)) === 0) pos.push(i); else code[i] = data[di++] }
  const lab = (i) => ((i & (i - 1)) === 0 ? 'P' + i : 'D') + ''
  const labels = Array.from({ length: N }, (_, k) => `${k + 1} ${lab(k + 1)}`)
  const show = (arr, mark = {}) => boxes(arr.slice(1).map((c) => c === '' ? '?' : c).join(''), mark, labels)
  const F = [{ v: show(code, Object.fromEntries(pos.map((x) => [x - 1, 'empty']))), say: `${data.length} data bits need r = ${r} parity bits (2^r ≥ m + r + 1). Parity bits sit at powers of 2: ${pos.join(', ')}. Data bits fill the rest, left to right.`, row: ['layout', `m=${data.length}, r=${r}`, `n=${N}`, ''] }]
  for (const pp of pos) {
    const covers = []; for (let i = 1; i <= N; i++) if (i & pp && i !== pp) covers.push(i)
    const ones = covers.filter((i) => code[i] === '1').length
    code[pp] = String((ones + (odd ? 1 : 0)) % 2)
    F.push({ v: show(code, Object.fromEntries([[pp - 1, 'c-key'], ...covers.map((i) => [i - 1, 'c-cmp'])])), say: `P${pp} checks positions ${covers.join(', ')} (bit ${Math.log2(pp) + 1} of the position number is 1). They hold ${ones} one${ones === 1 ? '' : 's'}, so P${pp} = ${code[pp]} for ${odd ? 'odd' : 'even'} parity.`, row: [`P${pp}`, covers.join(','), `${ones} ones`, code[pp]] })
  }
  const sent = code.slice(1).join('')
  F.push({ v: show(code, Object.fromEntries(pos.map((x) => [x - 1, 'c-done']))), say: `Codeword sent (position 1 → ${N}): ${sent}.`, row: ['codeword', '', '', sent] })
  if (flip >= 1 && flip <= N) {
    const rx = [...code]; rx[flip] = rx[flip] === '1' ? '0' : '1'
    F.push({ v: show(rx, { [flip - 1]: 'c-swap' }), say: `Suppose bit ${flip} is flipped in transit. Received: ${rx.slice(1).join('')}.`, row: ['received', `bit ${flip} flipped`, '', rx.slice(1).join('')] })
    let syn = 0; const parts = []
    for (const pp of [...pos].reverse()) {
      let ones = 0; for (let i = 1; i <= N; i++) if (i & pp && rx[i] === '1') ones++
      const c = (ones + (odd ? 1 : 0)) % 2; parts.push(`C${pp}=${c}`); if (c) syn += pp
    }
    F.push({ v: show(rx, { [syn - 1]: 'c-swap' }) + formula([`${parts.join('  ')}`, `Syndrome = <b>${syn.toString(2).padStart(r, '0')}</b> = ${syn}`]), say: `Recheck each parity group (including the parity bit). The failing checks form the syndrome ${syn.toString(2).padStart(r, '0')} = ${syn}: bit ${syn} is wrong. Flip it back to get ${sent}.`, row: ['syndrome', parts.join(' '), syn, `fix bit ${syn}`] })
  }
  return { head: ['Bit', 'Checks positions', 'Count', 'Value'], frames: F }
}

// ───────── flip-flops ─────────
const FF = {
  SR: { ins: ['S', 'R'], next: (q, [s, r]) => s && r ? null : s ? 1 : r ? 0 : q, char: [['0', '0', 'Q (no change)'], ['0', '1', '0 (reset)'], ['1', '0', '1 (set)'], ['1', '1', 'invalid']], exc: [['0→0', '0', 'X'], ['0→1', '1', '0'], ['1→0', '0', '1'], ['1→1', 'X', '0']], eq: "Q⁺ = S + R'Q  (SR = 0)" },
  JK: { ins: ['J', 'K'], next: (q, [j, k]) => j && k ? 1 - q : j ? 1 : k ? 0 : q, char: [['0', '0', 'Q (no change)'], ['0', '1', '0 (reset)'], ['1', '0', '1 (set)'], ['1', '1', "Q' (toggle)"]], exc: [['0→0', '0', 'X'], ['0→1', '1', 'X'], ['1→0', 'X', '1'], ['1→1', 'X', '0']], eq: "Q⁺ = JQ' + K'Q" },
  D: { ins: ['D'], next: (q, [d]) => d, char: [['0', '0'], ['1', '1']], exc: [['0→0', '0'], ['0→1', '1'], ['1→0', '0'], ['1→1', '1']], eq: 'Q⁺ = D' },
  T: { ins: ['T'], next: (q, [t]) => t ? 1 - q : q, char: [['0', 'Q (no change)'], ['1', "Q' (toggle)"]], exc: [['0→0', '0'], ['0→1', '1'], ['1→0', '1'], ['1→1', '0']], eq: "Q⁺ = T ⊕ Q" },
}
function flipflop(p) {
  const t = FF[String(p.type).toUpperCase()] ? String(p.type).toUpperCase() : 'JK', f = FF[t]
  const seq = String(p.seq || '').split(/[\s,]+/).filter(Boolean).map((x) => bitsOf(x).padEnd(f.ins.length, '0').slice(0, f.ins.length).split('').map(Number))
  let q = int(p.q0, 0, 0, 1)
  const F = [
    { v: circ(ffSvg(t, f.ins, null, q, null)) + table([...f.ins, 'Q⁺'], f.char) + formula([`Characteristic equation: <b>${f.eq}</b>`]), say: `${t} flip-flop characteristic table: what the next state Q⁺ is for each input on the clock edge.` },
    { v: table(['Q → Q⁺', ...f.ins], f.exc), say: `Excitation table: which inputs you must apply to get each transition. Used when designing counters.${t === 'JK' ? ' JK has the most X (don\'t care) entries, which makes circuits simpler.' : ''}` },
  ]
  seq.forEach((inp, i) => {
    const nx = f.next(q, inp)
    F.push({ v: circ(ffSvg(t, f.ins, inp, q, nx, { clk: true })) + boxes(`${q}${nx ?? '?'}`, { 0: 'c-dim', 1: nx === null ? 'c-swap' : nx !== q ? 'c-key' : 'c-done' }, ['Q', 'Q⁺']), say: `Clock ${i + 1}: ${f.ins.map((x, k) => `${x}=${inp[k]}`).join(', ')} with Q=${q} → ${nx === null ? 'invalid (S=R=1 is not allowed)' : `Q⁺=${nx}`}.`, row: [i + 1, inp.join(''), q, nx ?? 'invalid'] })
    if (nx !== null) q = nx
  })
  return { head: ['Clock', f.ins.join(''), 'Q', 'Q⁺'], frames: F }
}

// ───────── counters ─────────
function counter(p) {
  const kind = ['ripple', 'sync', 'ring', 'johnson', 'down'].includes(p.kind) ? p.kind : 'ripple', n = int(p.bits, 3, 2, 5)
  const mod = int(p.mod, 0, 0)
  const qs = Array.from({ length: n }, (_, i) => `Q${n - 1 - i}`)
  const F = [], seen = new Set()
  let st = kind === 'ring' ? 1 << (n - 1) : 0
  const why = {
    ripple: 'Q0 toggles on every clock; each next flip-flop is clocked by the previous Q going 1→0, so the change ripples through.',
    sync: `All flip-flops share the clock. T0 = 1, T1 = Q0, T2 = Q0·Q1${n > 3 ? ', …' : ''}: a bit toggles when all lower bits are 1.`,
    ring: 'Q of the last flip-flop feeds D of the first; a single 1 circulates. n flip-flops → n states.',
    johnson: "Q' of the last flip-flop feeds D of the first (twisted ring). n flip-flops → 2n states.",
    down: 'Each flip-flop is clocked by the previous Q going 0→1 (or by Q̅), so the count goes down.',
  }[kind]
  const total = kind === 'ring' ? n : kind === 'johnson' ? 2 * n : mod || 2 ** n
  const qa = (x) => Array.from({ length: n }, (_, i) => (x >> i) & 1)
  let prev = null
  for (let c = 0; c <= total; c++) {
    const s = bin(st, n)
    const changed = new Set(prev === null ? [] : qa(prev ^ st).flatMap((b, i) => (b ? [i] : [])))
    // ripple: show the change travelling from flip-flop to flip-flop
    if (prev !== null && (kind === 'ripple' || kind === 'down') && changed.size > 1 && !(mod && st === 0 && prev === mod - 1)) {
      let mid = prev
      const order = [...changed].sort((a, b) => a - b)
      order.slice(0, -1).forEach((i) => { mid ^= 1 << i; F.push({ v: circ(counterSvg(kind, qa(mid), { now: new Set([i]), clk: i === 0 })), say: `Clock ${c}: FF${i} ${kind === 'down' ? `goes ${(mid >> i) & 1 ? '0→1, so Q' + i + "' falls" : '1→0'}` : 'falls 1→0'} — that falling edge clocks FF${i + 1}. The change ripples, one flip-flop delay at a time.` }) })
    }
    const reset = mod && st === 0 && prev === mod - 1
    F.push({ v: circ(counterSvg(kind, qa(st), { now: changed, clk: c > 0 })) + boxes(s, Object.fromEntries([...s].map((b, i) => [i, b === '1' ? 'c-key' : '']))), say: c === 0 ? `${kind === 'sync' ? 'Synchronous' : kind[0].toUpperCase() + kind.slice(1)} ${n}-bit counter starts at ${s}. ${why}` : c === total ? `Clock ${c}: back to ${s} — the counter has ${total} states (MOD-${total}).${reset ? ` The count would reach ${mod} (${bin(mod, n)}), so the NAND of its 1-bits clears every flip-flop at once.` : ''}` : `Clock ${c}: state ${s}${kind === 'ring' || kind === 'johnson' ? '' : ` = ${st}`}.`, row: [c, ...s.split(''), kind === 'ring' || kind === 'johnson' ? '' : st] })
    seen.add(st); prev = st
    if (kind === 'ring') st = (st >> 1) | ((st & 1) << (n - 1))
    else if (kind === 'johnson') st = (st >> 1) | ((1 - (st & 1)) << (n - 1))
    else if (kind === 'down') st = (st - 1 + 2 ** n) % 2 ** n
    else st = (st + 1) % (mod || 2 ** n)
  }
  return { head: ['Clock', ...qs, 'Decimal'], frames: F }
}

// ───────── ADC / DAC ─────────
function adc(p) {
  const n = int(p.bits, 4, 2, 10), vref = parseFloat(p.vref) || 10, vin = parseFloat(p.vin) || 0, step = vref / 2 ** n
  if (p.kind === 'single' || p.kind === 'dual') return adcInt(p.kind, n, vref, vin)
  if (p.kind === 'sigma') return adcSigma(n, vref, vin)
  const F = [], kind = p.kind === 'counter' ? 'counter' : 'sar'
  const blk = (o) => circ(sarSvg({ kind, n, vin, ...o }))
  F.push({ v: blk({}) + formula([`Resolution (step) = V<sub>ref</sub> / 2<sup>n</sup> = ${vref} / ${2 ** n} = <b>${fmt(step)} V</b>`, `V<sub>in</sub> = ${vin} V`]), say: `${n}-bit ${kind === 'sar' ? 'successive-approximation' : 'counter (ramp)'} ADC with Vref = ${vref} V. Each code step is ${fmt(step)} V.` })
  let code = 0
  if (kind === 'sar') {
    for (let b = n - 1; b >= 0; b--) {
      const trial = code | (1 << b), vd = trial * step, keep = vd <= vin
      F.push({ v: blk({ now: true, cmp: +keep, code: bin(trial, n), vd: fmt(vd) }) + boxes(bin(trial, n), { [n - 1 - b]: keep ? 'c-done' : 'c-swap' }), say: `Try bit ${b} = 1 → code ${bin(trial, n)} → DAC gives ${fmt(vd)} V. ${keep ? `${fmt(vd)} ≤ ${vin}: keep the bit.` : `${fmt(vd)} > ${vin}: clear the bit.`}`, row: [n - b, bin(trial, n), fmt(vd), keep ? 'keep 1' : 'reset to 0'] })
      if (keep) code = trial
    }
    F.push({ v: blk({ code: bin(code, n), vd: fmt(code * step) }) + boxes(bin(code, n)) + formula([`Digital output = <b>${bin(code, n)}</b> = ${code}`, `Represents ${fmt(code * step)} V (error ${fmt(vin - code * step)} V)`]), say: `Done in n = ${n} clock cycles (SAR conversion time does not depend on Vin).` })
  } else {
    while (code < 2 ** n - 1 && (code + 1) * step <= vin) { code++; F.push({ v: blk({ now: true, cmp: 1, code: bin(code, n), vd: fmt(code * step) }) + boxes(bin(code, n)), say: `Count ${code}: DAC = ${fmt(code * step)} V ≤ Vin, keep counting.`, row: [code, bin(code, n), fmt(code * step), 'count'] }) }
    F.push({ v: blk({ cmp: 0, code: bin(code, n), vd: fmt((code + 1) * step) }) + boxes(bin(code, n)), say: `Next count would exceed Vin: stop. Output ${bin(code, n)} after ${code} clocks (worst case 2^n − 1 = ${2 ** n - 1}).` })
  }
  return { head: ['Step', 'Trial code', 'DAC V', 'Decision'], frames: F }
}
function dac(p) {
  const d = bitsOf(p.d) || '1011', n = d.length, vref = parseFloat(p.vref) || 5, kind = p.kind === 'r2r' ? 'r2r' : 'weighted'
  const F = [], D = parseInt(d, 2), bits = [...d].map(Number)
  const amps = bits.map((b, i) => (b ? `I = Vref/${2 ** i}R` : 'I = 0'))
  const dv = (upto, vout) => circ(dacSvg(kind, bits, { upto, amps: kind === 'weighted' ? amps : null, vout }))
  F.push({ v: dv(0) + boxes(d, {}, d.split('').map((_, i) => kind === 'weighted' ? `${2 ** i}R` : `b${n - 1 - i}`)), say: kind === 'weighted' ? `Binary-weighted resistor DAC: MSB gets R, next 2R, 4R, … so each bit's current is half the previous one.` : `R-2R ladder: only R and 2R resistors; each node halves the current, so bit weights are 1/2, 1/4, 1/8, …` })
  let sum = 0
  ;[...d].forEach((b, i) => {
    const w = vref / 2 ** (i + 1), c = b === '1' ? w : 0; sum += c
    F.push({ v: dv(i + 1) + boxes(d, { [i]: b === '1' ? 'c-key' : 'c-dim' }), say: `b${n - 1 - i} = ${b}: contributes ${b === '1' ? `Vref/${2 ** (i + 1)} = ${fmt(w)} V` : '0 V'}. Running total ${fmt(sum)} V.`, row: [`b${n - 1 - i}`, b, `Vref/${2 ** (i + 1)}`, fmt(c)] })
  })
  F.push({ v: dv(Infinity, fmt(sum)) + formula([`|V<sub>out</sub>| = V<sub>ref</sub> × D / 2<sup>n</sup> = ${vref} × ${D} / ${2 ** n} = <b>${fmt(sum)} V</b>`, `Resolution = ${vref}/${2 ** n} = ${fmt(vref / 2 ** n)} V; full scale = ${fmt(vref * (2 ** n - 1) / 2 ** n)} V`, 'With an inverting op-amp the output is negative (−).']), say: `Output = ${fmt(sum)} V (shown as magnitude; Vref = ${vref} V, Rf = R/2 normalisation).` })
  return { head: ['Bit', 'Value', 'Weight', 'Volts'], frames: F }
}

// ───────── COA arithmetic ─────────
function booth(p) {
  const n = int(p.bits, 4, 2, 12), M = int(p.m, 7), Qv = int(p.q, -3)
  const lim = 2 ** (n - 1); if (M < -lim || M >= lim || Qv < -lim || Qv >= lim) throw new Error(`With ${n} bits, numbers must be between ${-lim} and ${lim - 1}`)
  let A = '0'.repeat(n), Q = bin(Qv, n), q1 = '0'; const Ms = bin(M, n), Mn = bin(-M, n)
  const show = () => boxes(A + Q + q1, Object.fromEntries([...Array(2 * n + 1)].map((_, i) => [i, i < n ? 'c-key' : i < 2 * n ? '' : 'c-dim'])), [...Array(n)].map((_, i) => i ? '' : 'A').concat([...Array(n)].map((_, i) => i ? '' : 'Q'), ['Q₋₁']))
  const F = [{ v: show() + formula([`M = ${M} = ${Ms}, −M = ${Mn}`, `Q = ${Qv} = ${Q}, A = 0, Q₋₁ = 0, count = ${n}`]), say: 'Initialise: A = 0, Q = multiplier, Q₋₁ = 0, M = multiplicand.', row: ['init', A, Q, q1, `M=${Ms}`] }]
  for (let c = n; c > 0; c--) {
    const pair = Q.at(-1) + q1
    if (pair === '10') { A = bin(sgn(A) - M, n); F.push({ v: show(), say: `Q₀Q₋₁ = 10 → A = A − M = ${A}.`, row: [n - c + 1, A, Q, q1, 'A ← A − M'] }) }
    else if (pair === '01') { A = bin(sgn(A) + M, n); F.push({ v: show(), say: `Q₀Q₋₁ = 01 → A = A + M = ${A}.`, row: [n - c + 1, A, Q, q1, 'A ← A + M'] }) }
    const all = A + Q + q1, sh = A[0] + all.slice(0, -1)
    A = sh.slice(0, n); Q = sh.slice(n, 2 * n); q1 = sh[2 * n]
    F.push({ v: show(), say: `${pair === '00' || pair === '11' ? `Q₀Q₋₁ = ${pair} → no add. ` : ''}Arithmetic shift right A,Q,Q₋₁ (copy the sign bit of A). Count = ${c - 1}.`, row: [n - c + 1, A, Q, q1, 'ASR'] })
  }
  const res = sgn(A + Q)
  F.push({ v: show() + formula([`Result = A Q = <b>${A} ${Q}</b> = ${res}`, `Check: ${M} × ${Qv} = ${M * Qv}`]), say: `Product in 2n = ${2 * n} bits: ${A}${Q} = ${res}.` })
  return { head: ['Cycle', 'A', 'Q', 'Q₋₁', 'Operation'], frames: F }
}
function divide(p) {
  const n = int(p.bits, 4, 2, 12), Dv = int(p.q, 11, 0, 2 ** n - 1), Mv = int(p.m, 3, 1, 2 ** n - 1), nr = p.kind === 'nonrestoring'
  let A = 0, Q = Dv; const w = n + 1, Ms = bin(Mv, w)
  const show = (mk = {}) => boxes(bin(A, w) + bin(Q, n), mk, [...Array(w)].map((_, i) => i ? '' : 'A').concat([...Array(n)].map((_, i) => i ? '' : 'Q')))
  const F = [{ v: show() + formula([`Dividend Q = ${Dv} = ${bin(Dv, n)}, divisor M = ${Mv} = ${Ms}, −M = ${bin(-Mv, w)}`, `A = 0 (${w} bits), count = ${n}`]), say: `${nr ? 'Non-restoring' : 'Restoring'} division of ${Dv} by ${Mv}.`, row: ['init', bin(A, w), bin(Q, n), ''] }]
  for (let c = 1; c <= n; c++) {
    const msb = (Q >> (n - 1)) & 1
    const prevNeg = A < 0
    A = A * 2 + msb; Q = (Q << 1) & (2 ** n - 1)
    let op
    if (nr && prevNeg) { A += Mv; op = 'A<0: shift left, A ← A + M' } else { A -= Mv; op = `${nr ? 'A≥0: ' : ''}shift left, A ← A − M` }
    F.push({ v: show(), say: `Cycle ${c}: ${op} → A = ${bin(A, w)} (${A}).`, row: [c, bin(A, w), bin(Q, n), op] })
    if (A >= 0) { Q |= 1; F.push({ v: show({ [w + n - 1]: 'c-done' }), say: `A ≥ 0 → Q₀ = 1.`, row: [c, bin(A, w), bin(Q, n), 'Q₀ = 1'] }) }
    else if (!nr) { A += Mv; F.push({ v: show({ [w + n - 1]: 'c-swap' }), say: 'A < 0 → Q₀ = 0 and restore A ← A + M.', row: [c, bin(A, w), bin(Q, n), 'Q₀ = 0, restore'] }) }
    else F.push({ v: show({ [w + n - 1]: 'c-swap' }), say: 'A < 0 → Q₀ = 0 (no restore; next cycle adds M).', row: [c, bin(A, w), bin(Q, n), 'Q₀ = 0'] })
  }
  if (nr && A < 0) { A += Mv; F.push({ v: show(), say: 'Final step: A is negative, so A ← A + M to get the true remainder.', row: ['end', bin(A, w), bin(Q, n), 'A ← A + M'] }) }
  F.push({ v: show() + formula([`Quotient Q = <b>${bin(Q, n)}</b> = ${Q}`, `Remainder A = <b>${bin(A, w)}</b> = ${A}`, `Check: ${Dv} = ${Mv} × ${Q} + ${A}`]), say: `Quotient ${Q}, remainder ${A}.` })
  return { head: ['Cycle', 'A', 'Q', 'Operation'], frames: F }
}
function ieee754(p) {
  const x = parseFloat(p.x), dbl = String(p.prec) === '64'
  if (Number.isNaN(x)) throw new Error('Enter a number')
  const eb = dbl ? 11 : 8, mb = dbl ? 52 : 23, bias = dbl ? 1023 : 127
  const buf = new DataView(new ArrayBuffer(8))
  let bits
  if (dbl) { buf.setFloat64(0, x); bits = [...Array(8)].map((_, i) => buf.getUint8(i).toString(2).padStart(8, '0')).join('') }
  else { buf.setFloat32(0, x); bits = [...Array(4)].map((_, i) => buf.getUint8(i).toString(2).padStart(8, '0')).join('') }
  const s = bits[0], E = bits.slice(1, 1 + eb), Mt = bits.slice(1 + eb), ev = parseInt(E, 2), e = ev - bias
  const ax = Math.abs(x), ip = Math.floor(ax)
  let fr = ax - ip, fb = ''; for (let k = 0; k < 16 && fr > 0; k++) { fr *= 2; fb += fr >= 1 ? '1' : '0'; if (fr >= 1) fr -= 1 }
  const ib = ip.toString(2)
  const F = []
  F.push({ v: formula([`x = ${x}`, `Sign bit S = <b>${s}</b> (${s === '1' ? 'negative' : 'positive'})`]), say: 'Step 1: sign bit — 0 for positive, 1 for negative.', row: ['sign', s] })
  F.push({ v: formula([`${ip} = ${ib}<sub>2</sub>`, `0.${String(ax).split('.')[1] || '0'} = 0.${fb || '0'}<sub>2</sub>`, `|x| = <b>${ib}.${fb || '0'}</b><sub>2</sub>`]), say: 'Step 2: convert the magnitude to binary (integer part by ÷2, fraction by ×2).', row: ['binary', `${ib}.${fb || '0'}`] })
  F.push({ v: formula([`= 1.${Mt.replace(/0+$/, '') || '0'} × 2<sup>${e}</sup>`]), say: `Step 3: normalise to 1.xxx × 2^e — the point moves ${Math.abs(e)} place${Math.abs(e) === 1 ? '' : 's'} ${e >= 0 ? 'left' : 'right'}, so e = ${e}.`, row: ['normalise', `e = ${e}`] })
  F.push({ v: formula([`Biased exponent = e + ${bias} = ${e} + ${bias} = ${ev} = <b>${E}</b>`]), say: `Step 4: add the bias (${bias} for ${dbl ? 'double' : 'single'} precision) and write it in ${eb} bits.`, row: ['exponent', E] })
  F.push({ v: formula([`Mantissa (${mb} bits, drop the hidden 1) = <b>${Mt}</b>`]), say: 'Step 5: the bits after the point form the mantissa; pad with zeros on the right.', row: ['mantissa', Mt] })
  const hex = parseInt(bits.slice(0, 32), 2).toString(16).toUpperCase().padStart(8, '0') + (dbl ? parseInt(bits.slice(32), 2).toString(16).toUpperCase().padStart(8, '0') : '')
  F.push({ v: boxes(bits.length > 32 ? s + E + Mt.slice(0, 20) + '…' : bits, Object.fromEntries([...Array(Math.min(bits.length, 32))].map((_, i) => [i, i === 0 ? 'c-swap' : i <= eb ? 'c-key' : 'c-done']))) + formula([`S | E | M = ${s} | ${E} | ${dbl ? Mt.slice(0, 20) + '…' : Mt}`, `Hex = <b>${hex.match(/.{4}/g).join(' ')}</b>`]), say: `Final ${dbl ? 64 : 32}-bit pattern: 1 sign + ${eb} exponent + ${mb} mantissa bits.`, row: ['result', hex] })
  return { head: ['Step', 'Value'], frames: F }
}

// ───────── cache mapping ─────────
function cache(p) {
  const lines = int(p.lines, 4, 1, 32), map = ['direct', 'set', 'assoc'].includes(p.map) ? p.map : 'direct'
  const ways = map === 'direct' ? 1 : map === 'assoc' ? lines : Math.max(1, Math.min(lines, int(p.ways, 2, 1))), sets = Math.max(1, Math.floor(lines / ways))
  const refs = nums(p.refs).map(Math.trunc), fifo = String(p.repl).toLowerCase() === 'fifo'
  const S = Array.from({ length: sets }, () => [])   // each: [{b, t}]
  let hits = 0, t = 0
  const view = (hi = {}) => `<div class="sv-grid" style="--cols:${ways + 1}"><span>${map === 'direct' ? 'Line' : 'Set'}</span>${[...Array(ways)].map((_, w) => `<span>${map === 'direct' ? 'Block' : 'Way ' + w}</span>`).join('')}${S.map((s, i) => `<span>${i}</span>${[...Array(ways)].map((_, w) => `<span class="${hi[`${i},${w}`] || ''}">${s[w] ? 'B' + s[w].b : '—'}</span>`).join('')}`).join('')}</div>`
  const F = [{ v: view(), say: `${map === 'direct' ? 'Direct-mapped' : map === 'assoc' ? 'Fully associative' : `${ways}-way set-associative`} cache with ${lines} lines (${sets} set${sets > 1 ? 's' : ''}). Block b goes to ${map === 'assoc' ? 'any line' : `${map === 'direct' ? 'line' : 'set'} b mod ${sets}`}. Replacement: ${map === 'direct' ? 'none needed' : fifo ? 'FIFO' : 'LRU'}.` }]
  for (const b of refs) {
    t++; const si = ((b % sets) + sets) % sets, s = S[si], w = s.findIndex((x) => x.b === b)
    if (w >= 0) { hits++; if (!fifo) s[w].t = t; F.push({ v: view({ [`${si},${w}`]: 'on' }), say: `Block ${b} → ${map === 'assoc' ? 'search all lines' : `${map === 'direct' ? 'line' : 'set'} ${si}`}: HIT.`, row: [b, si, 'Hit', '—', `${hits}/${t}`] }); continue }
    let slot = s.length < ways ? s.length : 0, ev = '—'
    if (s.length >= ways) { let mn = Infinity; s.forEach((x, k) => { if (x.t < mn) { mn = x.t; slot = k } }); ev = 'B' + s[slot].b }
    s[slot] = { b, t }
    F.push({ v: view({ [`${si},${slot}`]: 'new' === 'new' ? 'on' : '' }), say: `Block ${b} → ${map === 'assoc' ? 'any line' : `${map === 'direct' ? 'line' : 'set'} ${si}`}: MISS. ${ev !== '—' ? `Replace ${ev}${map === 'direct' ? ' (conflict)' : fifo ? ' (oldest loaded)' : ' (least recently used)'}.` : 'Load into an empty line.'}`, row: [b, si, 'Miss', ev, `${hits}/${t}`] })
  }
  F.push({ v: view() + formula([`Hits = ${hits}, misses = ${t - hits}`, `Hit ratio = ${hits}/${t} = <b>${t ? fmt(hits / t, 3) : 0}</b>`]), say: `Hit ratio ${hits}/${t}.` })
  return { head: ['Block', map === 'direct' ? 'Line' : 'Set', 'Result', 'Evicted', 'Hits'], frames: F }
}

// ───────── pipeline ─────────
function pipeline(p) {
  const k = int(p.stages, 4, 2, 8), n = int(p.n, 5, 1, 12), tp = parseFloat(p.tp) || 0
  const names = k === 4 ? ['IF', 'ID', 'EX', 'WB'] : k === 5 ? ['IF', 'ID', 'EX', 'MEM', 'WB'] : k === 3 ? ['IF', 'ID', 'EX'] : [...Array(k)].map((_, i) => 'S' + (i + 1))
  const T = k + n - 1
  const view = (upto) => { let h = `<div class="sv-grid" style="--cols:${T + 1}"><span></span>${[...Array(T)].map((_, c) => `<span>${c + 1}</span>`).join('')}`
    for (let i = 0; i < n; i++) { h += `<span>I${i + 1}</span>`; for (let c = 0; c < T; c++) { const st = c - i; h += `<span class="${c + 1 === upto && st >= 0 && st < k ? 'on' : ''}">${c < upto && st >= 0 && st < k ? names[st] : ''}</span>` } }
    return h + '</div>' }
  const F = []
  for (let c = 1; c <= T; c++) {
    const active = [...Array(n)].map((_, i) => [i, c - 1 - i]).filter(([, s]) => s >= 0 && s < k)
    F.push({ v: view(c), say: `Cycle ${c}: ${active.map(([i, s]) => `I${i + 1} in ${names[s]}`).join(', ')}.${c === k ? ` The pipe is full; from now one instruction finishes every cycle.` : ''}`, row: [c, active.map(([i, s]) => `I${i + 1}:${names[s]}`).join(' ')] })
  }
  F.push({ v: view(T) + formula([`Pipelined: (k + n − 1) = ${k} + ${n} − 1 = <b>${T} cycles</b>`, `Non-pipelined: n × k = ${n * k} cycles`, `Speed-up S = nk / (k + n − 1) = ${n * k}/${T} = <b>${fmt(n * k / T, 3)}</b> (→ k = ${k} as n → ∞)`, `Efficiency = S/k = ${fmt(n * k / T / k, 3)}${tp ? `; time = ${T} × ${tp} = ${fmt(T * tp)}` : ''}`]), say: `${n} instructions finish in ${T} cycles instead of ${n * k}.` })
  return { head: ['Cycle', 'Stages busy'], frames: F }
}

// ───────── DC: line coding, CRC, capacity ─────────
const LC_NAMES = { unipolar: 'Unipolar NRZ', urz: 'Unipolar RZ', polar: 'Polar NRZ (1 = +V)', nrzl: 'Polar NRZ-L (0 = +V)', nrzi: 'NRZ-I', rz: 'Polar RZ', ami: 'Bipolar NRZ (AMI)', brz: 'Bipolar RZ', manchester2: 'Manchester (1 = high→low)', manchester: 'Manchester (0 = high→low)', dmanchester: 'Differential Manchester', pseudo: 'Pseudoternary' }
const LC_RULES = { unipolar: '1 = +V for the whole bit, 0 = no pulse (on-off keying).', urz: '1 = +V for the first half, then back to 0; 0 = no pulse.', polar: '1 = +V, 0 = −V for the whole bit.', nrzl: '0 = +V, 1 = −V (level shows the bit).', nrzi: '1 = invert the level at the start of the bit, 0 = no change.', rz: '1 = +V then 0, 0 = −V then 0 (returns to zero mid-bit).', ami: '0 = zero, 1 = alternating +V and −V for the whole bit.', brz: '0 = zero, 1 = alternating +V and −V for half the bit, then 0.', manchester2: '1 = high→low, 0 = low→high (always a mid-bit transition).', manchester: '0 = +V→−V, 1 = −V→+V (always a mid-bit transition).', dmanchester: 'Always a mid-bit transition; 0 = extra transition at the start, 1 = none.', pseudo: '1 = zero, 0 = alternating +V and −V.' }
function linecode(p) {
  const bits = bitsOf(p.bits) || '01001110', code = Object.hasOwn(LC_NAMES, p.code) ? p.code : 'nrzl'
  const names = LC_NAMES, rules = LC_RULES
  // levels: 2 half-bit levels per bit
  const L = []; let lvl = 1, alt = 1
  for (const b of bits) {
    if (code === 'nrzl') L.push(b === '0' ? [1, 1] : [-1, -1])
    else if (code === 'unipolar') L.push(b === '1' ? [1, 1] : [0, 0])
    else if (code === 'urz') L.push(b === '1' ? [1, 0] : [0, 0])
    else if (code === 'polar') L.push(b === '1' ? [1, 1] : [-1, -1])
    else if (code === 'manchester2') L.push(b === '1' ? [1, -1] : [-1, 1])
    else if (code === 'brz') { if (b === '1') { L.push([alt, 0]); alt = -alt } else L.push([0, 0]) }
    else if (code === 'nrzi') { if (b === '1') lvl = -lvl; L.push([lvl, lvl]) }
    else if (code === 'rz') L.push(b === '1' ? [1, 0] : [-1, 0])
    else if (code === 'manchester') L.push(b === '0' ? [1, -1] : [-1, 1])
    else if (code === 'dmanchester') { if (b === '0') lvl = -lvl; L.push([lvl, -lvl]); lvl = -lvl }
    else if (code === 'ami') { if (b === '1') { L.push([alt, alt]); alt = -alt } else L.push([0, 0]) }
    else { if (b === '0') { L.push([alt, alt]); alt = -alt } else L.push([0, 0]) }
  }
  const W = 400, H = 150, bw = (W - 40) / bits.length, y = (v) => 75 - v * 45
  const svg = (upto) => {
    let path = '', prev = null
    for (let i = 0; i < upto; i++) for (let h = 0; h < 2; h++) { const x0 = 30 + i * bw + h * bw / 2, x1 = x0 + bw / 2, v = L[i][h]; path += prev === null ? `M${x0},${y(v)}` : `L${x0},${y(v)}`; path += `L${x1},${y(v)}`; prev = v }
    return `<svg class="sv-graph" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(names[code])} waveform">
      <line class="eg" x1="30" y1="75" x2="${W - 10}" y2="75" stroke-dasharray="3 3"/>
      <text class="ew" x="4" y="${y(1) + 4}">+V</text><text class="ew" x="10" y="79">0</text><text class="ew" x="4" y="${y(-1) + 4}">−V</text>
      ${[...bits].map((b, i) => `<line class="eg" x1="${30 + i * bw}" y1="15" x2="${30 + i * bw}" y2="140" stroke-dasharray="2 4" opacity=".5"/><text class="ew" x="${30 + i * bw + bw / 2 - 4}" y="12" style="font-weight:${i === upto - 1 ? 700 : 400}">${b}</text>`).join('')}
      <path d="${path}" fill="none" stroke="var(--accent)" stroke-width="3"/></svg>`
  }
  const lv = (v) => (v > 0 ? '+V' : v < 0 ? '−V' : '0')
  const F = [{ v: svg(0), say: `${names[code]}: ${rules[code]}` }]
  for (let i = 1; i <= bits.length; i++) F.push({ v: svg(i), say: `Bit ${i} = ${bits[i - 1]} → ${L[i - 1][0] === L[i - 1][1] ? lv(L[i - 1][0]) + ' for the whole bit' : `${lv(L[i - 1][0])} then ${lv(L[i - 1][1])}`}.`, row: [i, bits[i - 1], `${lv(L[i - 1][0])} → ${lv(L[i - 1][1])}`] })
  return { head: ['Bit #', 'Bit', 'Signal'], frames: F }
}
function crc(p) {
  const data = bitsOf(p.data) || '100100', gen = (bitsOf(p.gen) || '1101').replace(/^0+/, '') || '1', r = gen.length - 1
  const F = [], padded = data + '0'.repeat(r)
  F.push({ v: formula([`Data = ${data}, generator = ${gen} (degree r = ${r})`, `Append ${r} zeros → <b>${padded}</b>`]), say: `Append r = ${r} zeros (one less than the generator length), then divide by the generator using XOR (mod-2).`, row: ['start', padded, '', ''] })
  const a = padded.split('')
  for (let i = 0; i + r < a.length; i++) {
    if (a[i] === '0') { F.push({ v: boxes(a.join(''), Object.fromEntries([...Array(gen.length)].map((_, k) => [i + k, 'c-dim']))), say: `Leading bit at position ${i + 1} is 0: XOR with 0000… (just bring the next bit down).`, row: [i + 1, a.slice(i, i + gen.length).join(''), '0'.repeat(gen.length), 'skip'] }); continue }
    const before = a.slice(i, i + gen.length).join('')
    for (let k = 0; k < gen.length; k++) a[i + k] = a[i + k] === gen[k] ? '0' : '1'
    F.push({ v: boxes(a.join(''), Object.fromEntries([...Array(gen.length)].map((_, k) => [i + k, 'c-key']))), say: `Leading 1 at position ${i + 1}: ${before} XOR ${gen} = ${a.slice(i, i + gen.length).join('')}.`, row: [i + 1, before, gen, a.slice(i, i + gen.length).join('')] })
  }
  const rem = a.slice(-r).join(''), cw = data + rem
  F.push({ v: boxes(cw, Object.fromEntries([...Array(r)].map((_, k) => [data.length + k, 'c-done']))) + formula([`Remainder (CRC) = <b>${rem}</b>`, `Transmitted codeword = data + CRC = <b>${cw}</b>`]), say: `The last ${r} bits are the remainder ${rem}. Send ${cw}; the receiver divides it by ${gen} and gets remainder 0 if there is no error.`, row: ['result', '', '', rem] })
  return { head: ['Step', 'Bits', 'XOR with', 'Result'], frames: F }
}
function capacity(p) {
  const B = parseFloat(p.B) || 3000, snr = parseFloat(p.snr) || 0, L = int(p.L, 2, 2)
  const ny = 2 * B * Math.log2(L)
  const F = [{ v: formula([`Nyquist (noiseless): C = 2B log₂L = 2 × ${B} × log₂${L}`, `= 2 × ${B} × ${fmt(Math.log2(L), 4)} = <b>${fmt(ny, 2)} bps</b>`]), say: `Noiseless channel: Nyquist bit rate depends on bandwidth B = ${B} Hz and L = ${L} signal levels.`, row: ['Nyquist', `2·${B}·log₂${L}`, fmt(ny, 2)] }]
  if (snr > 0) {
    const sh = B * Math.log2(1 + snr), db = 10 * Math.log10(snr)
    F.push({ v: formula([`SNR = ${snr} (= 10 log₁₀ ${snr} = ${fmt(db, 2)} dB)`, `Shannon: C = B log₂(1 + SNR) = ${B} × log₂(${1 + snr})`, `= ${B} × ${fmt(Math.log2(1 + snr), 4)} = <b>${fmt(sh, 2)} bps</b>`]), say: 'Noisy channel: Shannon capacity is the upper limit for any coding.', row: ['Shannon', `${B}·log₂(1+${snr})`, fmt(sh, 2)] })
    const need = Math.ceil(2 ** (sh / (2 * B)))
    F.push({ v: formula([`Use C<sub>Shannon</sub> as the ceiling, then Nyquist for levels:`, `L = 2<sup>C/2B</sup> = 2<sup>${fmt(sh / (2 * B), 3)}</sup> ≈ ${fmt(2 ** (sh / (2 * B)), 2)} → practical L ≤ ${2 ** Math.floor(Math.log2(Math.max(2, 2 ** (sh / (2 * B)))))}`]), say: 'Shannon gives the upper limit; Nyquist then tells how many signal levels are needed.', row: ['Levels', `2^(C/2B)`, need] })
  } else F.push({ v: formula(['SNR not given (0) → noiseless channel: only Nyquist applies.']), say: 'For a noisy channel, enter SNR (as a ratio, not dB).' })
  return { head: ['Formula', 'Work', 'Result'], frames: F }
}

// ───────── DE: Boolean expressions ─────────
function parseBool(src) {
  const s = String(src || '').replace(/\s+/g, '').replace(/[’`′]/g, "'").replace(/[·*.&∧]/g, '').replace(/⊕/g, '^').replace(/[|∨]/g, '+')
  if (!s) throw new Error('Enter an expression, e.g. xy + x\'z')
  let i = 0; const vars = new Set()
  const or = () => { let a = xor(); while (s[i] === '+') { i++; const b = xor(), x = a; a = (e) => x(e) | b(e) } return a }
  const xor = () => { let a = and(); while (s[i] === '^') { i++; const b = and(), x = a; a = (e) => x(e) ^ b(e) } return a }
  const and = () => { let a = un(); while (i < s.length && /[A-Za-z01(]/.test(s[i])) { const b = un(), x = a; a = (e) => x(e) & b(e) } return a }
  const un = () => {
    let a; const c = s[i]
    if (c === '(') { i++; a = or(); if (s[i] !== ')') throw new Error('Missing )'); i++ }
    else if (/[A-Za-z]/.test(c || '')) { i++; vars.add(c); a = (e) => e[c] }
    else if (c === '0' || c === '1') { i++; const v = +c; a = () => v }
    else throw new Error(`Unexpected "${c ?? 'end'}" in ${s}`)
    while (s[i] === "'") { i++; const x = a; a = (e) => 1 - x(e) }
    return a
  }
  const f = or(); if (i < s.length) throw new Error(`Unexpected "${s[i]}" in ${s}`)
  return { f, vars, s }
}
const pretty = (s) => esc(s).replace(/\^/g, '⊕')
function logic(p) {
  const A = parseBool(p.e), B = String(p.e2 || '').trim() ? parseBool(p.e2) : null
  const vars = [...new Set([...A.vars, ...(B ? B.vars : [])])].sort()
  if (vars.length > 5) throw new Error('Use at most 5 variables')
  const n = vars.length, F = [], mins = [], diff = [], rows = []
  const roots = [{ name: 'F', node: parseAst(A.s) }, ...(B ? [{ name: 'G', node: parseAst(B.s) }] : [])]
  const draw = roots.reduce((a, r) => a + nLeaves(r.node), 0) <= 24, L = Math.max(...roots.map((r) => depth(r.node)))
  const gc = (env, k = Infinity) => (draw ? expr(roots, env, k, { label: 'Gate circuit for the expression' }) : '')
  F.push({ v: gc(null) + formula([`F = ${pretty(A.s)}`, ...(B ? [`G = ${pretty(B.s)} (simplified answer to check)`] : []), `Variables: ${vars.join(', ') || 'none'} → ${2 ** n} rows`]), say: `Build the truth table: try every combination of ${vars.join(', ')} in binary order.${B ? ' If F and G agree on every row, the simplification is correct.' : ''}` })
  for (let m = 0; m < 2 ** n; m++) {
    const e = Object.fromEntries(vars.map((v, k) => [v, (m >> (n - 1 - k)) & 1])), fa = A.f(e), fb = B ? B.f(e) : null
    if (m === 0 && draw && L > 0) for (let k = 0; k <= L; k++) F.push({ v: gc(e, k), say: k === 0 ? `Watch one row travel through the gates. Inputs ${vars.map((v) => `${v}=${e[v]}`).join(', ')}: green wires carry 1, grey wires 0, dashed wires are not settled yet.` : `Gate level ${k}: ${k === 1 ? 'the first gates (NOTs and those fed only by inputs)' : 'gates fed by the level before'} settle${k === L ? ', and the output is known' : ''}.` })
    if (fa) mins.push(m); if (B && fa !== fb) diff.push(m)
    rows.push([m, ...vars.map((v) => e[v]), fa, ...(B ? [fb] : [])])
    const cls = {}; rows.forEach((r, k) => { if (k === m) cls[k] = 'c-key'; else if (B && r.at(-1) !== r.at(-2)) cls[k] = 'c-swap' })
    F.push({ v: gc(e) + table(['m', ...vars, 'F', ...(B ? ['G'] : [])], rows, cls), say: `Row m${m}: ${vars.map((v) => `${v}=${e[v]}`).join(', ')} → F = ${fa}${B ? `, G = ${fb}${fa === fb ? ' (same)' : ' (different!)'}` : ''}.`, row: [`m${m}`, vars.map((v) => e[v]).join(''), fa, ...(B ? [fb] : [])] })
  }
  const maxs = [...Array(2 ** n).keys()].filter((m) => !mins.includes(m))
  const term = (m) => vars.map((v, k) => ((m >> (n - 1 - k)) & 1 ? v : v + "'")).join('')
  F.push({ v: formula([`F = Σm(${mins.join(', ') || '—'})`, `F = ΠM(${maxs.join(', ') || '—'})`, mins.length && mins.length <= 8 ? `Canonical SOP: ${mins.map(term).join(' + ')}` : '', B ? (diff.length ? `<b>F ≠ G</b>: they differ on m${diff.join(', m')}` : '<b>F = G on every row: the simplification is correct</b>') : ''].filter(Boolean)), say: `Minterms are the rows where F = 1; maxterms are the rows where F = 0.${B ? (diff.length ? ' The two expressions are not equal; recheck the step that changed those rows.' : ' Both columns match, so the two expressions are equal.') : ''}` })
  return { head: ['Row', vars.join('') || '—', 'F', ...(B ? ['G'] : [])], frames: F }
}

// ───────── DE: adders ─────────
function adder(p) {
  const kind = ['half', 'full', 'fullsub', 'ripple', 'cla', 'bcd', 'sub'].includes(p.kind) ? p.kind : 'full'
  const F = [], b1 = (x) => +(bitsOf(x).slice(-1) || 0)
  if (kind === 'half' || kind === 'full' || kind === 'fullsub') {
    const a = b1(p.a), b = b1(p.b), c = kind === 'half' ? 0 : b1(p.cin)
    const rows = []; for (let m = 0; m < (kind === 'half' ? 4 : 8); m++) { const [x, y, z] = kind === 'half' ? [m >> 1, m & 1, 0] : [m >> 2, (m >> 1) & 1, m & 1]; rows.push(kind === 'half' ? [x, y, x ^ y, x & y] : kind === 'full' ? [x, y, z, x ^ y ^ z, (x & y) | ((x ^ y) & z)] : [x, y, z, x ^ y ^ z, ((1 - x) & y) | ((1 - x) & z) | (y & z)]) }
    const sel = kind === 'half' ? a * 2 + b : a * 4 + b * 2 + c
    const head = kind === 'half' ? ['A', 'B', 'S', 'C'] : kind === 'full' ? ['A', 'B', 'Cin', 'S', 'Cout'] : ['A', 'B', 'Bin', 'D', 'Bout']
    const FS = [{ name: 'D', node: XOR(V('A'), V('B'), V('Bin')) }, { name: 'Bout', node: OR(AND(NOT(V('A')), V('B')), AND(NOT(V('A')), V('Bin')), AND(V('B'), V('Bin'))) }]
    const env = { A: a, B: b, Bin: c }
    F.push({ v: circ(kind === 'half' ? haSvg(a, b, 0) : kind === 'full' ? faSvg(a, b, c, 0) : '') + (kind === 'fullsub' ? expr(FS, env, 0, { label: 'Full subtractor gates' }) : '') + table(head, rows), say: kind === 'half' ? 'Half adder adds two bits: S = A⊕B, C = AB.' : kind === 'full' ? 'Full adder adds three bits (A, B and the carry in). It is two half adders and an OR gate.' : 'Full subtractor computes A − B − Bin: D = A⊕B⊕Bin, Bout = A\'B + A\'Bin + B·Bin.' })
    if (kind === 'half') F.push({ v: circ(haSvg(a, b, 1)) + formula([`S = A⊕B = ${a}⊕${b} = <b>${a ^ b}</b>`, `C = A·B = ${a}·${b} = <b>${a & b}</b>`]), say: `A=${a}, B=${b}: sum ${a ^ b}, carry ${a & b}.`, row: ['HA', `${a}${b}`, a ^ b, a & b] })
    else if (kind === 'full') {
      const P = a ^ b
      F.push({ v: circ(faSvg(a, b, c, 1)) + formula([`First half adder: A⊕B = ${a}⊕${b} = <b>${P}</b>, carry AB = ${a & b}`]), say: 'First half adder adds A and B.', row: ['HA 1', `${a}${b}`, P, a & b] })
      F.push({ v: circ(faSvg(a, b, c, 2)) + formula([`Second half adder: S = (A⊕B)⊕Cin = ${P}⊕${c} = <b>${P ^ c}</b>, carry (A⊕B)·Cin = ${P & c}`]), say: 'Second half adder adds the carry in.', row: ['HA 2', `${P}${c}`, P ^ c, P & c] })
      F.push({ v: circ(faSvg(a, b, c, 3)) + table(head, rows, { [sel]: 'c-key' }) + formula([`Cout = (A⊕B)Cin + AB = ${P & c} + ${a & b} = <b>${(P & c) | (a & b)}</b>`]), say: `The OR gate combines the two carries. Result: S = ${P ^ c}, Cout = ${(P & c) | (a & b)}.`, row: ['OR', '', P ^ c, (P & c) | (a & b)] })
    } else {
      const d = a ^ b ^ c, bo = ((1 - a) & b) | ((1 - a) & c) | (b & c)
      F.push({ v: expr(FS, env, 1, { label: 'Full subtractor gates' }), say: `Level 1: the XOR makes D = A⊕B⊕Bin = ${d} straight away, and the NOT gate makes A' = ${1 - a}.` })
      F.push({ v: expr(FS, env, 2, { label: 'Full subtractor gates' }), say: `Level 2: the AND gates make A'B = ${(1 - a) & b}, A'Bin = ${(1 - a) & c}, B·Bin = ${b & c}.` })
      F.push({ v: expr(FS, env, 3, { label: 'Full subtractor gates' }) + table(head, rows, { [sel]: 'c-key' }) + formula([`D = A⊕B⊕Bin = ${a}⊕${b}⊕${c} = <b>${d}</b>`, `Bout = A'B + A'Bin + B·Bin = <b>${bo}</b>`]), say: `${a} − ${b} − ${c}: difference ${d}, borrow ${bo}.`, row: ['FS', `${a}${b}${c}`, d, bo] })
    }
    return { head: ['Stage', 'Inputs', kind === 'fullsub' ? 'D' : 'S', kind === 'fullsub' ? 'Bout' : 'C'], frames: F }
  }
  if (kind === 'bcd') {
    const a = int(p.a, 7, 0, 9), b = int(p.b, 8, 0, 9), c = b1(p.cin), s = a + b + c
    const Z = s & 15, K = s >> 4, z = (k) => (Z >> k) & 1
    F.push({ v: circ(bcdSvg(a, b, c, 1)) + formula([`${a} + ${b}${c ? ' + 1' : ''}: BCD ${bin(a, 4)} + ${bin(b, 4)}${c ? ' + 1' : ''}`, `Binary sum K Z8 Z4 Z2 Z1 = <b>${K} ${bin(Z, 4)}</b> (= ${s})`]), say: 'Step 1: add the two BCD digits with an ordinary 4-bit binary adder.', row: ['binary add', `${bin(a, 4)} + ${bin(b, 4)}`, `${K} ${bin(Z, 4)}`] })
    const C = K | (z(3) & z(2)) | (z(3) & z(1))
    F.push({ v: circ(bcdSvg(a, b, c, 2)) + formula([`C = K + Z8·Z4 + Z8·Z2 = ${K} + ${z(3)}·${z(2)} + ${z(3)}·${z(1)} = <b>${C}</b>`]), say: C ? 'C = 1: the sum is more than 9, so it is not a valid BCD digit. Add 0110 (6) to correct it.' : 'C = 0: the sum is 9 or less, so it is already a valid BCD digit.', row: ['check', 'K + Z8Z4 + Z8Z2', C] })
    const out = C ? (Z + 6) & 15 : Z
    F.push({ v: circ(bcdSvg(a, b, c, 3)) + boxes(`${C}${bin(out, 4)}`, { 0: 'c-key' }, ['carry', '8', '4', '2', '1']) + formula([C ? `${bin(Z, 4)} + 0110 = ${bin(Z + 6, 5)} → keep the low 4 bits` : 'No correction needed', `Result: carry ${C}, digit ${bin(out, 4)} = <b>${C ? 1 : ''}${out}</b> (decimal ${s})`]), say: `Answer ${s} in BCD: ${C ? '0001 ' : ''}${bin(out, 4)}.`, row: ['correct', C ? '+0110' : 'none', `${C} ${bin(out, 4)}`] })
    return { head: ['Step', 'Work', 'Result'], frames: F }
  }
  // multi-bit: ripple, cla, sub
  let A = bitsOf(p.a) || '1011', B = bitsOf(p.b) || '0110'; const n = Math.min(8, Math.max(A.length, B.length)); A = A.padStart(n, '0').slice(-n); B = B.padStart(n, '0').slice(-n)
  const sub = kind === 'sub', Bx = sub ? [...B].map((x) => (x === '1' ? '0' : '1')).join('') : B
  let c = sub ? 1 : b1(p.cin); const S = Array(n).fill('·'), Cs = [c]
  const rc = [c]; for (let i = 0; i < n; i++) { const a = +A[n - 1 - i], b = +Bx[n - 1 - i]; rc.push((a & b) | ((a ^ b) & rc[i])) }
  const rip = (k) => circ(rippleSvg(A, B, Bx, rc, k, sub)), cla = (k) => circ(claSvg(A, Bx, rc[0], k))
  if (sub) F.push({ v: (kind === 'cla' ? cla(0) : rip(0)) + formula([`A − B = A + B' + 1 (2's complement)`, `B = ${B} → B' = ${Bx} (XOR gates with M = 1), C0 = 1`]), say: 'For subtraction, M = 1 complements B through the XOR gates and sets the first carry to 1.' })
  if (kind === 'cla') {
    const a = (i) => +A[n - 1 - i], b = (i) => +Bx[n - 1 - i]
    const P = [...Array(n).keys()].map((i) => a(i) ^ b(i)), G = [...Array(n).keys()].map((i) => a(i) & b(i))
    F.push({ v: cla(1) + table(['i', ...[...Array(n).keys()].reverse()], [['A', ...[...A]], ['B', ...[...Bx]], ['P = A⊕B', ...P.slice().reverse()], ['G = AB', ...G.slice().reverse()]]), say: 'Carry look-ahead: work out every Propagate and Generate bit at once.' })
    for (let i = 0; i < n; i++) {
      const nx = G[i] | (P[i] & Cs[i]); Cs.push(nx)
      F.push({ v: cla(2 + i) + formula([`C${i + 1} = G${i} + P${i}·C${i} = ${G[i]} + ${P[i]}·${Cs[i]} = <b>${nx}</b>`, i < 3 ? ['', 'expanded: G1 + P1G0 + P1P0C0', 'expanded: G2 + P2G1 + P2P1G0 + P2P1P0C0'][i] || '' : '']), say: `C${i + 1} depends only on P, G and C0 (after expanding), so all carries come out together, not one after another.`, row: [`C${i + 1}`, `G${i}=${G[i]}, P${i}=${P[i]}`, nx] })
    }
    for (let i = 0; i < n; i++) S[n - 1 - i] = String(P[i] ^ Cs[i])
    F.push({ v: cla(n + 2) + boxes(Cs[n] + S.join(''), { 0: 'c-key' }, ['Cout', ...[...Array(n).keys()].reverse().map((i) => 'S' + i)]) + formula([`S<sub>i</sub> = P<sub>i</sub> ⊕ C<sub>i</sub> → <b>${Cs[n]} ${S.join('')}</b> = ${parseInt(Cs[n] + S.join(''), 2)}`]), say: `Sum ${A} + ${Bx}${sub ? ' + 1' : ''} = ${Cs[n]}${S.join('')}.`, row: ['S', 'P⊕C', `${Cs[n]} ${S.join('')}`] })
    return { head: ['Carry', 'Uses', 'Value'], frames: F }
  }
  if (!sub) F.push({ v: rip(0), say: `${n}-bit ripple-carry adder: ${n} full adders in a chain. A = ${A} and B = ${B} arrive at every stage at once, but each stage must wait for the carry from the stage to its right.` })
  for (let i = 0; i < n; i++) {
    const a = +A[n - 1 - i], b = +Bx[n - 1 - i], s = a ^ b ^ c, co = (a & b) | ((a ^ b) & c)
    S[n - 1 - i] = String(s)
    F.push({ v: rip(i + 1) + boxes(S.join(''), { [n - 1 - i]: 'c-key' }, [...Array(n).keys()].reverse().map((k) => 'S' + k)) + formula([`FA${i}: ${a} + ${b} + C${i}=${c} → S${i} = <b>${s}</b>, C${i + 1} = <b>${co}</b>`]), say: `Full adder ${i} waits for carry C${i} from the stage before it${i ? '' : ' (C0 is the carry in)'}. This waiting is why the ripple adder is slow.`, row: [`FA${i}`, `${a} ${b} ${c}`, s, co] })
    c = co
  }
  const res = S.join('')
  F.push({ v: rip(Infinity) + boxes(c + res, { 0: 'c-key' }, ['Cout', ...[...Array(n).keys()].reverse().map((k) => 'S' + k)]) + formula(sub ? [`A − B = <b>${res}</b>${c ? ' (end carry 1 is dropped: result is positive)' : ' (no end carry: result is negative, in 2\'s complement)'}`, `${parseInt(A, 2)} − ${parseInt(B, 2)} = ${parseInt(A, 2) - parseInt(B, 2)}`] : [`${A} + ${B} = <b>${c}${res}</b>`, `${parseInt(A, 2)} + ${parseInt(B, 2)} = ${parseInt(c + res, 2)}`]), say: `Done after ${n} full-adder delays.` })
  return { head: ['Stage', 'A B Cin', 'S', 'Cout'], frames: F }
}

// ───────── DE: MUX, DEMUX, decoder, encoder, comparator, code converter ─────────
function comb(p) {
  const kind = ['mux', 'demux', 'decoder', 'encoder', 'comparator', 'xs3'].includes(p.kind) ? p.kind : 'mux', F = []
  if (kind === 'mux') {
    const I = (bitsOf(p.x) || '0110').padEnd(4, '0').slice(0, 4), s = (bitsOf(p.s) || '10').padStart(2, '0').slice(-2), k = parseInt(s, 2)
    const terms = ["S1'S0'I0", "S1'S0·I1", "S1·S0'I2", 'S1·S0·I3']
    const s1 = +s[0], s0 = +s[1]
    const mb = [{ name: 'S1', v: s1 }, { name: "S1'", v: 1 - s1, inv: 0 }, { name: 'S0', v: s0 }, { name: "S0'", v: 1 - s0, inv: 2 }, ...[...I].map((x, j) => ({ name: 'I' + j, v: +x }))]
    const mg = [0, 1, 2, 3].map((j) => ({ ins: [j & 2 ? 0 : 1, j & 1 ? 2 : 3, 4 + j], name: 'AND ' + j, v: +(j === k && I[j] === '1'), t: j + 2 }))
    const mux = (kk) => circ(busSvg(mb, mg, kk, { join: { name: 'Y', v: +I[k], t: 6 }, label: '4-to-1 multiplexer gates' }))
    F.push({ v: mux(1) + boxes(I, {}, ['I0', 'I1', 'I2', 'I3']) + formula(['Y = ' + terms.join(' + ')]), say: '4×1 MUX: four data inputs, two select lines, one output. Like picking a TV channel: the select lines choose which input reaches the output.' })
    for (let j = 0; j < 4; j++) { const on = j === k; F.push({ v: mux(j + 2) + boxes(I, { [j]: on ? 'c-key' : 'c-dim' }, ['I0', 'I1', 'I2', 'I3']) + formula([`AND gate ${j}: ${terms[j]} = ${on ? `1·I${j} = <b>${I[j]}</b>` : '0 (select lines do not match)'}`]), say: `S1S0 = ${s}: gate ${j} is ${on ? 'enabled and passes I' + j : 'disabled'}.`, row: [`gate ${j}`, bin(j, 2), on ? I[j] : 0] }) }
    F.push({ v: mux(6) + formula([`S1S0 = ${s} = ${k} → <b>Y = I${k} = ${I[k]}</b>`]), say: `Output Y = I${k} = ${I[k]}.` })
    return { head: ['AND gate', 'Selects', 'Output'], frames: F }
  }
  if (kind === 'demux' || kind === 'decoder') {
    const sel = (bitsOf(kind === 'demux' ? p.s : p.x) || '101').padStart(3, '0').slice(-3), k = parseInt(sel, 2)
    const d = /1/.test(bitsOf(kind === 'demux' ? p.x : p.s) || '1') ? 1 : 0
    const lab = [...Array(8).keys()].map((i) => (kind === 'demux' ? 'Y' : 'D') + i)
    const sn = kind === 'demux' ? ['S2', 'S1', 'S0'] : ['A', 'B', 'C']
    const db = sn.flatMap((nm, j) => [{ name: nm, v: +sel[j] }, { name: nm + "'", v: 1 - +sel[j], inv: 2 * j }]).concat([{ name: kind === 'demux' ? 'D' : 'E', v: d }])
    const dg = [...Array(8).keys()].map((i) => ({ ins: [0, 1, 2].map((j) => 2 * j + ((i >> (2 - j)) & 1 ? 0 : 1)).concat([6]), name: lab[i], v: i === k ? d : 0, t: i + 2 }))
    const dec = (kk) => circ(busSvg(db, dg, kk, { label: kind === 'demux' ? '1-to-8 demultiplexer gates' : '3-to-8 decoder gates' }))
    F.push({ v: dec(1) + formula(kind === 'demux' ? [`1×8 DEMUX: data D = ${d}, select S2S1S0 = ${sel}`, 'Yi = D · (minterm i of S2S1S0)'] : [`3×8 decoder: input ABC = ${sel}, enable E = ${d}`, "Di = E · mᵢ, e.g. D0 = E·A'B'C', D5 = E·AB'C"]), say: kind === 'demux' ? 'DEMUX: one input sent to one of 8 outputs. It is a decoder whose enable carries the data.' : 'Decoder: small information to big information. n inputs make exactly one of 2ⁿ outputs 1.' })
    const out = [...Array(8).keys()].map((i) => (i === k ? d : 0)).join('')
    for (let i = 0; i < 8; i++) F.push({ v: dec(i + 2) + boxes(out.slice(0, i + 1).padEnd(8, '·'), { [i]: i === k ? 'c-key' : 'c-dim' }, lab), say: `${lab[i]} = ${kind === 'demux' ? 'D' : 'E'} · m${i} (${bin(i, 3)}): ${i === k ? `matches ${sel}, so ${lab[i]} = ${d}` : 'no match, 0'}.`, row: [lab[i], bin(i, 3), out[i]] })
    F.push({ v: dec(Infinity) + boxes(out, { [k]: 'c-key' }, lab), say: d ? `Only ${lab[k]} is 1.` : kind === 'decoder' ? 'Enable is 0, so every output is 0.' : 'Data is 0, so every output is 0.' })
    return { head: ['Output', 'Minterm', 'Value'], frames: F }
  }
  if (kind === 'encoder') {
    const k = int(p.x, 5, 0, 7), D = [...Array(8).keys()].map((i) => (i === k ? '1' : '0')).join('')
    const eb = [...D].map((x, i) => ({ name: 'D' + i, v: +x }))
    const eg = [[4, 5, 6, 7], [2, 3, 6, 7], [1, 3, 5, 7]].map((L, j) => ({ type: 'or', ins: L, name: 'Y' + (2 - j), v: +L.includes(k), t: j + 2 }))
    const enc = (kk) => circ(busSvg(eb, eg, kk, { pitch: 80, label: '8-to-3 encoder OR gates' }))
    F.push({ v: enc(0) + boxes(D, { [k]: 'c-key' }, [...Array(8).keys()].map((i) => 'D' + i)), say: `8×3 encoder (the reverse of a decoder): only D${k} is 1. Output is its number in binary.` })
    const eq = [['Y2', [4, 5, 6, 7]], ['Y1', [2, 3, 6, 7]], ['Y0', [1, 3, 5, 7]]]
    for (const [j, [y, L]] of eq.entries()) { const v = +L.includes(k); F.push({ v: enc(j + 2) + formula([`${y} = ${L.map((i) => 'D' + i).join(' + ')} = <b>${v}</b>`]), say: `${y} is 1 when the active input's number has that bit set.`, row: [y, L.map((i) => 'D' + i).join('+'), v] }) }
    F.push({ v: enc(Infinity) + boxes(bin(k, 3), {}, ['Y2', 'Y1', 'Y0']), say: `Output ${bin(k, 3)} = ${k}.` })
    return { head: ['Output', 'OR of', 'Value'], frames: F }
  }
  if (kind === 'comparator') {
    const A = (bitsOf(p.x) || '1011').padStart(4, '0').slice(-4), B = (bitsOf(p.s) || '1001').padStart(4, '0').slice(-4)
    const x = [...A].map((a, i) => +(a === B[i]))
    const cenv = Object.fromEntries([...A].flatMap((a, i) => [['A' + (3 - i), +a], ['B' + (3 - i), +B[i]], ['x' + (3 - i), x[i]]]))
    const XR = [3, 2, 1, 0].map((i, j) => ({ name: 'x' + i, node: setT(XNOR(V('A' + i), V('B' + i)), j + 1) }))
    const X = (i) => V('x' + i), Av = (i) => V('A' + i), Bn = (i) => NOT(V('B' + i))
    const OUT = [{ name: 'A=B', node: AND(X(3), X(2), X(1), X(0)) }, { name: 'A>B', node: OR(AND(Av(3), Bn(3)), AND(X(3), Av(2), Bn(2)), AND(X(3), X(2), Av(1), Bn(1)), AND(X(3), X(2), X(1), Av(0), Bn(0))) }]
    F.push({ v: expr(XR, cenv, 0, { label: 'XNOR gates give the equality bits' }) + table(['', 'bit 3', 'bit 2', 'bit 1', 'bit 0'], [['A', ...A], ['B', ...B]]), say: '4-bit magnitude comparator: compare from the MSB down. The first bit that differs decides.' })
    x.forEach((v, i) => F.push({ v: expr(XR, cenv, i + 1, { label: 'XNOR gates give the equality bits' }) + table(['', 'bit 3', 'bit 2', 'bit 1', 'bit 0'], [['A', ...A], ['B', ...B], ['x', ...x.slice(0, i + 1), ...Array(3 - i).fill('')]], { [`2,${i + 1}`]: v ? 'c-done' : 'c-swap' }), say: `x${3 - i} = A${3 - i}B${3 - i} + A${3 - i}'B${3 - i}' = ${v} (${v ? 'equal bits' : 'bits differ'}).`, row: [`x${3 - i}`, `${A[i]} vs ${B[i]}`, v] }))
    const eq = x.every(Boolean), gt = parseInt(A, 2) > parseInt(B, 2)
    F.push({ v: expr(OUT, cenv, Infinity, { label: 'Comparator output gates', pitch: 18 }) + formula([`(A=B) = x3x2x1x0 = <b>${+eq}</b>`, `(A>B) = A3B3' + x3A2B2' + x3x2A1B1' + x3x2x1A0B0' = <b>${+(!eq && gt)}</b>`, `(A<B) = A3'B3 + x3A2'B2 + x3x2A1'B1 + x3x2x1A0'B0 = <b>${+(!eq && !gt)}</b>`]), say: `${parseInt(A, 2)} ${eq ? '=' : gt ? '>' : '<'} ${parseInt(B, 2)}. The drawing shows A=B and A>B; A<B is the same circuit with A and B swapped.` })
    return { head: ['xᵢ', 'Bits', 'Equal?'], frames: F }
  }
  const D = int(parseInt(bitsOf(p.x) || '0101', 2), 5, 0, 15), [a, b, c, d] = [...bin(D, 4)].map(Number)
  F.push({ v: boxes(bin(D, 4), {}, ['A', 'B', 'C', 'D']), say: D > 9 ? `${bin(D, 4)} is not a BCD digit (10–15 are don't-cares in this converter).` : `BCD → Excess-3 adds 3: ${D} + 3 = ${D + 3}. The K-map equations do this with gates.` })
  const XE = { A: a, B: b, C: c, D: d }
  const XS = ['A+BC+BD', "B'C+B'D+BC'D'", "CD+C'D'", "D'"].map((e, j) => ({ name: 'wxyz'[j], node: setT(parseAst(e), j + 1) }))
  const xs = (kk) => expr(XS, XE, kk, { label: 'BCD to Excess-3 converter gates', pitch: 19 })
  F[0].v = xs(0) + F[0].v
  const eqs = [['w', 'A + BC + BD', a | (b & c) | (b & d)], ['x', "B'C + B'D + BC'D'", ((1 - b) & c) | ((1 - b) & d) | (b & (1 - c) & (1 - d))], ['y', "CD + C'D'", (c & d) | ((1 - c) & (1 - d))], ['z', "D'", 1 - d]]
  for (const [j, [o, e, v]] of eqs.entries()) F.push({ v: xs(j + 1) + formula([`${o} = ${e} = <b>${v}</b>`]), say: `Output ${o} from its K-map.`, row: [o, e, v] })
  const out = eqs.map((e) => e[2]).join('')
  F.push({ v: xs(Infinity) + boxes(out, {}, ['w', 'x', 'y', 'z']), say: `Excess-3 code ${out}${D <= 9 ? ` = ${D} + 3 = ${D + 3}` : ''}.` })
  return { head: ['Output', 'Equation', 'Value'], frames: F }
}

// ───────── DE: shift registers ─────────
function shiftreg(p) {
  const kind = ['siso', 'sipo', 'piso', 'pipo', 'transfer'].includes(p.kind) ? p.kind : 'siso'
  const data = (bitsOf(p.data) || '1011').slice(0, 8), n = data.length, F = [], lab = [...Array(n).keys()].map((i) => 'Q' + (n - 1 - i))
  let R = '0'.repeat(n)
  const names = { siso: 'Serial in, serial out', sipo: 'Serial in, parallel out', piso: 'Parallel in, serial out', pipo: 'Parallel in, parallel out', transfer: 'Serial transfer A → B' }
  const all = (v) => Array(n).fill(v)
  const reg = (bits, o = {}) => circ(regSvg([...bits].map(Number), { labels: lab, sin: kind === 'piso' ? 0 : undefined, sinName: kind === 'piso' ? 'Serial in (0)' : undefined, pout: kind === 'sipo' || kind === 'pipo', sout: kind === 'sipo' || kind === 'pipo' ? false : undefined, ...o, label: names[kind] + ' shift register' }))
  if (kind === 'transfer') {
    let A = data, B = '0'.repeat(n)
    F.push({ v: circ(transferSvg(A, B, false)) + formula(['Register A'] ) + boxes(A, {}, lab) + formula(['Register B']) + boxes(B, {}, lab), say: `Shift control = 1 for ${n} clock pulses (clock AND shift). A's serial output goes into B and back into A, so A keeps its data.` })
    for (let k = 1; k <= n; k++) {
      const out = A[n - 1]; A = out + A.slice(0, -1); B = out + B.slice(0, -1)
      F.push({ v: circ(transferSvg(A, B, true)) + formula(['Register A']) + boxes(A, { 0: 'c-key' }, lab) + formula(['Register B']) + boxes(B, { 0: 'c-key' }, lab), say: `Clock ${k}: bit ${out} leaves A, enters B and re-enters A.`, row: [k, out, A, B] })
    }
    F.push({ v: formula([`After ${n} clocks: A = ${A}, B = <b>${B}</b>`]), say: 'Shift goes back to 0: the clock no longer reaches the registers, and B holds a copy of A.' })
    return { head: ['Clock', 'Bit moved', 'A', 'B'], frames: F }
  }
  F.push({ v: reg(R, { sin: kind === 'pipo' ? false : kind === 'piso' ? 0 : +data[n - 1], pin: kind === 'pipo' || kind === 'piso' ? data : null, sout: kind === 'pipo' || kind === 'sipo' ? false : undefined }) + boxes(R, {}, lab), say: `${names[kind]} register, ${n} D flip-flops, input ${data}.` })
  if (kind === 'pipo') { F.push({ v: reg(data, { sin: false, pin: data, clk: true, changed: all(true) }) + boxes(data, Object.fromEntries([...data].map((_, i) => [i, 'c-key'])), lab), say: 'One clock: every bit loads at once and is read at once. The fastest register: one cycle.', row: [1, data, data, data] }); return { head: ['Clock', 'In', 'Register', 'Out'], frames: F } }
  let out = ''
  if (kind === 'piso') { R = data; F.push({ v: reg(R, { pin: data, clk: true, changed: all(true) }) + boxes(R, Object.fromEntries([...R].map((_, i) => [i, 'c-key'])), lab), say: 'Load: all bits enter in parallel on one clock.', row: ['load', data, R, '—'] }) }
  const clocks = kind === 'sipo' ? n : kind === 'piso' ? n : 2 * n - 1
  for (let k = 1; k <= clocks; k++) {
    const inBit = kind === 'piso' ? '0' : data[n - k] ?? '0', o = R[n - 1]
    R = inBit + R.slice(0, -1); if (kind !== 'sipo') out = o + out
    F.push({ v: reg(R, { sin: kind === 'piso' ? 0 : +inBit, clk: true, changed: all(true), soutNow: true }) + boxes(R, { 0: 'c-key' }, lab) + (kind !== 'sipo' ? formula([`Serial out so far: <b>${out}</b>`]) : ''), say: `Clock ${k}: ${kind === 'piso' ? '' : `bit ${inBit} enters Q${n - 1}; `}everything shifts one place right${kind !== 'sipo' ? `, ${o} comes out` : ''}.`, row: [k, kind === 'piso' ? '—' : inBit, R, kind === 'sipo' ? '—' : o] })
  }
  F.push({ v: boxes(kind === 'sipo' ? R : out.padStart(n, '·').slice(-n), {}, lab), say: kind === 'sipo' ? `After ${n} clocks all ${n} bits are read together from Q outputs: ${R}.` : kind === 'piso' ? `All bits out serially after ${n} clocks.` : `SISO needs ${n} clocks to load and ${n - 1} more to read out: ${2 * n - 1} in total. The slowest type.` })
  return { head: ['Clock', 'In', 'Register', 'Out'], frames: F }
}

// ───────── DE: integrating and sigma-delta ADCs ─────────
function adcPlot(pts, opts = {}) {
  const W = 400, H = 160, xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1])
  const xm = opts.xmax || Math.max(1, ...xs), ym = opts.ymax || Math.max(1e-9, ...ys)
  const X = (x) => 34 + (x / xm) * (W - 46), Y = (y) => H - 22 - (y / ym) * (H - 40)
  const path = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join('')
  return `<svg class="sv-graph" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.label || 'Integrator output')}">
    <line class="eg" x1="34" y1="${H - 22}" x2="${W - 8}" y2="${H - 22}"/><line class="eg" x1="34" y1="10" x2="34" y2="${H - 22}"/>
    ${(opts.hlines || []).map(([y, t]) => `<line class="eg" x1="34" y1="${Y(y)}" x2="${W - 8}" y2="${Y(y)}" stroke-dasharray="4 4"/><text class="ew" x="${W - 8 - t.length * 7}" y="${Y(y) - 4}">${esc(t)}</text>`).join('')}
    ${(opts.vlines || []).map(([x, t]) => `<line class="eg" x1="${X(x)}" y1="10" x2="${X(x)}" y2="${H - 22}" stroke-dasharray="3 4"/><text class="ew" x="${X(x) + 3}" y="${H - 8}">${esc(t)}</text>`).join('')}
    <text class="ew" x="2" y="16">${esc(opts.yl || 'V')}</text><text class="ew" x="${W - 40}" y="${H - 6}">${esc(opts.xl || 't')}</text>
    ${pts.length > 1 ? `<path d="${path}" fill="none" stroke="var(--accent)" stroke-width="3"/>` : ''}</svg>`
}
// block diagrams of the integrating and sigma-delta ADCs; on = blocks working in this step
const singleBlk = (on = [], vin = '') => circ(blocks(540, 170, {
  vin: { x: 4, y: 20, w: 70, h: 24, t: `Vin ${vin}`, shape: 'text', tc: 'pl' },
  cmp: { x: 96, y: 14, w: 56, h: 64, t: 'Comp', shape: 'tri', on: on.includes('cmp') },
  ramp: { x: 8, y: 108, w: 130, h: 46, t: 'Ramp generator\n(integrator)', on: on.includes('ramp') },
  ctl: { x: 196, y: 24, w: 96, h: 44, t: 'Control\nlogic', on: on.includes('ctl') },
  cnt: { x: 332, y: 24, w: 96, h: 44, t: 'Counter', on: on.includes('cnt') },
  clk: { x: 332, y: 120, w: 96, h: 24, t: 'Clock', shape: 'text', tc: 'gl' },
  out: { x: 452, y: 34, w: 84, h: 24, t: 'Digital out', shape: 'text', tc: 'gl' },
}, [{ from: 'vin:r', to: 'cmp:l.25' }, { from: 'ramp:t', to: 'cmp:l.75', v: true }, { from: 'cmp:r', to: 'ctl:l' }, { from: 'ctl:r', to: 'cnt:l' }, { from: 'clk:t', to: 'cnt:b' }, { from: 'cnt:r', to: 'out:l' }, { from: 'ctl:b', to: 'ramp:r', via: [[244, 131]], label: 'start / reset', lp: [200, 124] }], { label: 'Single-slope ADC block diagram' }))
const dualBlk = (on = [], sw = 'Vin') => circ(blocks(560, 200, {
  vin: { x: 4, y: 28, w: 60, h: 24, t: 'Vin', shape: 'text', tc: 'pl' },
  vref: { x: 4, y: 72, w: 60, h: 24, t: '−Vref', shape: 'text', tc: 'pl' },
  sw: { x: 86, y: 30, w: 76, h: 64, t: `Switch\nS → ${sw}`, on: on.includes('sw') },
  integ: { x: 196, y: 36, w: 96, h: 52, t: 'Integrator\n(R, C)', on: on.includes('integ') },
  cmp: { x: 322, y: 30, w: 52, h: 64, t: 'Comp', shape: 'tri', on: on.includes('cmp') },
  ctl: { x: 410, y: 40, w: 100, h: 44, t: 'Control\nlogic', on: on.includes('ctl') },
  cnt: { x: 410, y: 130, w: 100, h: 44, t: 'Counter', on: on.includes('cnt') },
  clk: { x: 300, y: 140, w: 70, h: 24, t: 'Clock', shape: 'text', tc: 'gl' },
}, [{ from: 'vin:r', to: 'sw:l.25' }, { from: 'vref:r', to: 'sw:l.75' }, { from: 'sw:r', to: 'integ:l' }, { from: 'integ:r', to: 'cmp:l' }, { from: 'cmp:r', to: 'ctl:l' }, { from: 'ctl:b', to: 'cnt:t' }, { from: 'clk:r', to: 'cnt:l' }, { from: 'ctl:t', to: 'sw:t', via: [[460, 12], [124, 12]], label: 'selects Vin or −Vref', lp: [292, 8] }, { from: 'cnt:r', to: [552, 152] }], { label: 'Dual-slope ADC block diagram' }))
const sigmaBlk = (v = {}) => circ(blocks(560, 190, {
  x1: { x: 2, y: 30, w: 56, h: 24, t: `X1 ${v.x1 ?? ''}`, shape: 'text', tc: 'pl' },
  sum: { x: 72, y: 20, w: 44, h: 44, t: 'Σ', shape: 'circle', on: v.on },
  integ: { x: 160, y: 20, w: 100, h: 44, t: 'Integrator ∫', on: v.on },
  cmp: { x: 300, y: 10, w: 52, h: 64, t: 'Comp', shape: 'tri', on: v.on },
  filt: { x: 420, y: 20, w: 130, h: 44, t: 'Digital filter\n→ n-bit word' },
  dac: { x: 170, y: 120, w: 110, h: 44, t: '1-bit DAC (±1)', on: v.on },
}, [{ from: 'x1:r', to: 'sum:l', label: '+', lp: [64, 36] }, { from: 'sum:r', to: 'integ:l', label: `X2 ${v.x2 ?? ''}` }, { from: 'integ:r', to: 'cmp:l', label: `X3 ${v.x3 ?? ''}` }, { from: 'cmp:r', to: 'filt:l', label: `X4 ${v.x4 ?? ''}` },
  { from: [386, 42], to: 'dac:r', via: [[386, 142]] }, { from: 'dac:l', to: 'sum:b', via: [[94, 142]], label: `X5 ${v.x5 ?? ''}  (−)`, lp: [130, 134] }], { label: 'Sigma-delta ADC block diagram' }))
function adcInt(kind, n, vref, vin) {
  const F = [], N = 2 ** n, step = vref / N
  if (kind === 'single') {
    const code = Math.min(N - 1, Math.floor(vin / step + 1e-9)), every = Math.max(1, Math.ceil(code / 10))
    F.push({ v: singleBlk([], `= ${vin} V`) + adcPlot([[0, 0]], { xmax: N, ymax: vref, hlines: [[vin, `Vin ${vin} V`]], yl: 'ramp' }), say: `Single-slope ADC: an integrator makes a ramp that rises ${fmt(step)} V per clock; a comparator stops the counter when the ramp reaches Vin.` })
    for (let k = every; k <= code; k += every) F.push({ v: singleBlk(['ramp', 'cnt'], `= ${vin} V`) + adcPlot([[0, 0], [k, k * step]], { xmax: N, ymax: vref, hlines: [[vin, `Vin ${vin} V`]], yl: 'ramp' }), say: `Count ${k}: ramp = ${fmt(k * step)} V, still below Vin.`, row: [k, bin(k, n), fmt(k * step), 'count'] })
    F.push({ v: singleBlk(['cmp', 'ctl'], `= ${vin} V`) + adcPlot([[0, 0], [code + 1, (code + 1) * step]], { xmax: N, ymax: vref, hlines: [[vin, `Vin ${vin} V`]], vlines: [[code + 1, 'stop']], yl: 'ramp' }) + formula([`Output = <b>${bin(code, n)}</b> = ${code}`, 'Count ∝ time T ∝ Vin, but the ramp slope is 1/RC: if R or C drifts, the answer drifts (the main drawback).']), say: `Ramp crosses Vin: comparator flips and the counter stops at ${code}.`, row: ['stop', bin(code, n), fmt((code + 1) * step), 'ramp > Vin'] })
    return { head: ['Count', 'Code', 'Ramp V', 'Decision'], frames: F }
  }
  const T1 = N, T2 = Math.min(N, vin / vref * T1), pk = vin * T1 / N, code = Math.min(N - 1, Math.round(T2))
  const pts1 = [[0, 0], [T1, pk]]
  F.push({ v: dualBlk(['sw', 'integ', 'cnt']) + adcPlot([[0, 0]], { xmax: T1 + N, ymax: vref, yl: '|Vo|' }), say: `Dual-slope ADC. Phase 1: integrate Vin for a fixed ${T1} clocks (the counter runs from 0 to its full count).` })
  F.push({ v: dualBlk(['ctl', 'cnt']) + adcPlot(pts1, { xmax: T1 + N, ymax: vref, vlines: [[T1, 'T1']], yl: '|Vo|' }) + formula([`Peak = Vin·T1/RC ∝ ${vin} × ${T1}`]), say: 'At the end of T1 the integrator output is proportional to Vin. The counter resets to 0.', row: ['phase 1', `${T1} clocks`, `∝ ${vin}·T1`] })
  F.push({ v: dualBlk(['sw', 'integ', 'cmp', 'cnt'], '−Vref') + adcPlot([...pts1, [T1 + T2, 0]], { xmax: T1 + N, ymax: vref, vlines: [[T1, 'T1'], [T1 + T2, 'T2 end']], yl: '|Vo|' }) + formula([`Phase 2: integrate −Vref until the output is back to 0`, `T2 = T1 · Vin / Vref = ${T1} × ${vin} / ${vref} = <b>${fmt(T2, 2)} clocks</b>`]), say: 'Phase 2: switch to −Vref. The slope is fixed by Vref, so the time back to zero measures Vin.', row: ['phase 2', `${fmt(T2, 2)} clocks`, 'back to 0'] })
  F.push({ v: dualBlk(['cnt'], '−Vref') + formula([`Digital output = count in T2 = <b>${bin(code, n)}</b> = ${code}`, 'RC appears in both slopes and cancels: the most accurate type, but slow (two full integration periods). Used in digital multimeters.']), say: `Result ${code} (${bin(code, n)}).` })
  return { head: ['Phase', 'Time', 'Integrator'], frames: F }
}
function adcSigma(n, vref, vin) {
  const x1 = Math.max(-1, Math.min(1, 2 * vin / vref - 1)), N = Math.min(32, Math.max(8, 2 ** n)), F = []
  let x3 = 0, x5 = 0, ones = 0, stream = ''
  F.push({ v: sigmaBlk({ x1: fmt(x1, 2) }) + formula([`Input scaled to −1…+1: X1 = 2·Vin/Vref − 1 = <b>${fmt(x1, 3)}</b>`, 'Loop: X2 = X1 − X5 → integrator X3 += X2 → comparator X4 = (X3 > 0) → 1-bit DAC X5 = ±1']), say: 'Sigma-delta ADC: a difference amplifier, an integrator, a 1-bit comparator and a 1-bit DAC in a loop, run very fast.' })
  for (let k = 1; k <= N; k++) {
    const x2 = x1 - x5; x3 += x2; const x4 = x3 > 0 ? 1 : 0; x5 = x4 ? 1 : -1; ones += x4; stream += x4
    F.push({ v: sigmaBlk({ on: true, x1: fmt(x1, 2), x2: fmt(x2, 2), x3: fmt(x3, 2), x4, x5: x5 > 0 ? '+1' : '−1' }) + boxes(stream.slice(-16).padStart(Math.min(16, N), '·'), { [Math.min(16, N) - 1]: 'c-key' }) + formula([`X2 = ${fmt(x1, 3)} − (${fmt(x1 - x2, 0)}) = ${fmt(x2, 3)}, X3 = ${fmt(x3, 3)} → X4 = <b>${x4}</b>, X5 = ${x5 > 0 ? '+1' : '−1'}`]), say: `Clock ${k}: integrator ${x3 > 0 ? 'above' : 'at or below'} 0, so the output bit is ${x4}. Ones so far: ${ones}/${k}.`, row: [k, fmt(x2, 3), fmt(x3, 3), x4, x5 > 0 ? '+1' : '−1'] })
  }
  const d = ones / N
  F.push({ v: formula([`Bit stream: ${stream}`, `Density of 1s = ${ones}/${N} = ${fmt(d, 3)}`, `Vin ≈ density × Vref = <b>${fmt(d * vref, 3)} V</b> (actual ${vin} V)`, 'A digital filter (decimator) averages the stream into an N-bit word; longer streams give finer resolution.']), say: 'The fraction of 1s follows the input. Averaging it gives the digital value.' })
  return { head: ['Clock', 'X2', 'X3', 'X4', 'X5'], frames: F }
}


// ───────── DE: every gate from NAND only / NOR only ─────────
const UNIV = {
  NAND: {
    NOT: ["G1 = NAND(A, A) = A'"],
    AND: ["G1 = NAND(A, B) = (AB)'", 'G2 = NAND(G1, G1) = AB'],
    OR: ["G1 = NAND(A, A) = A'", "G2 = NAND(B, B) = B'", "G3 = NAND(G1, G2) = (A'·B')' = A + B"],
    NOR: ["G1 = NAND(A, A) = A'", "G2 = NAND(B, B) = B'", 'G3 = NAND(G1, G2) = A + B', "G4 = NAND(G3, G3) = (A + B)'"],
    XOR: ["G1 = NAND(A, B) = (AB)'", "G2 = NAND(A, G1) = (A·(AB)')'", "G3 = NAND(G1, B) = (B·(AB)')'", 'G4 = NAND(G2, G3) = A ⊕ B'],
    XNOR: ["G1 = NAND(A, B) = (AB)'", 'G2 = NAND(A, G1)', 'G3 = NAND(G1, B)', 'G4 = NAND(G2, G3) = A ⊕ B', "G5 = NAND(G4, G4) = (A ⊕ B)'"],
  },
  NOR: {
    NOT: ["G1 = NOR(A, A) = A'"],
    OR: ["G1 = NOR(A, B) = (A + B)'", 'G2 = NOR(G1, G1) = A + B'],
    AND: ["G1 = NOR(A, A) = A'", "G2 = NOR(B, B) = B'", "G3 = NOR(G1, G2) = (A' + B')' = AB"],
    NAND: ["G1 = NOR(A, A) = A'", "G2 = NOR(B, B) = B'", 'G3 = NOR(G1, G2) = AB', "G4 = NOR(G3, G3) = (AB)'"],
    XNOR: ["G1 = NOR(A, B) = (A + B)'", "G2 = NOR(A, G1) = (A + (A + B)')'", "G3 = NOR(G1, B) = (B + (A + B)')'", "G4 = NOR(G2, G3) = (A ⊕ B)'"],
    XOR: ["G1 = NOR(A, B) = (A + B)'", 'G2 = NOR(A, G1)', 'G3 = NOR(G1, B)', "G4 = NOR(G2, G3) = (A ⊕ B)'", 'G5 = NOR(G4, G4) = A ⊕ B'],
  },
}
const TARGET = { NOT: (a) => 1 - a, AND: (a, b) => a & b, OR: (a, b) => a | b, NAND: (a, b) => 1 - (a & b), NOR: (a, b) => 1 - (a | b), XOR: (a, b) => a ^ b, XNOR: (a, b) => 1 - (a ^ b) }
function universal(p) {
  const fam = p.fam === 'NOR' ? 'NOR' : 'NAND', L = UNIV[fam]
  const g0 = String(p.gate || '').toUpperCase(), gate = L[g0] || g0 === fam ? g0 : 'XOR'
  const text = (L[gate] || [`G1 = ${fam}(A, B) = ${fam === 'NAND' ? "(AB)'" : "(A + B)'"}`]).join('\n'), one = gate === 'NOT'
  const a = +(bitsOf(p.a).slice(-1) || 0), b = one ? null : +(bitsOf(p.b).slice(-1) || 0)
  const env = one ? { A: a } : { A: a, B: b }, info = {}
  univSvg(text, env, Infinity, { out: info })
  const gs = info.gs, depth = Math.max(...gs.map((g) => g.col)) + 1
  const draw = (k) => circ(univSvg(text, env, k, { cls: '' }))
  const op = fam === 'NAND' ? (x, y) => `(${x}·${y})'` : (x, y) => `(${x} + ${y})'`
  const F = [{ v: draw(0) + formula([`${gate} from ${fam} only: ${gs.length} gate${gs.length > 1 ? 's' : ''}`, `Inputs: A = ${a}${one ? '' : `, B = ${b}`}`]),
    say: `Build ${gate} out of ${fam} gates only. ${one ? 'Tie both inputs of one gate to A.' : `Inputs A = ${a}, B = ${b}.`} Green wires carry 1, grey wires 0, dashed wires are not settled yet.` }]
  for (let c = 0; c < depth; c++) {
    const here = gs.filter((g) => g.col === c)
    const val = (x) => (env[x] !== undefined ? env[x] : gs.find((g) => g.id === x).v)
    F.push({ v: draw(c + 1) + formula(here.map((g) => `${g.id} = ${fam}(${g.src.join(', ')}) = ${op(val(g.src[0]), val(g.src[1]))} = <b>${g.v}</b>${g.expr ? ` &nbsp;(${esc(g.expr)})` : ''}`)),
      say: `Step ${c + 1}: ${here.map((g) => `${g.id} gets ${g.src.join(' and ')} → ${g.v}`).join('; ')}.`, row: [`step ${c + 1}`, here.map((g) => g.id).join(', '), here.map((g) => g.v).join(', ')] })
  }
  const out = gs.at(-1).v, want = TARGET[gate](a, b)
  const rows = one ? [0, 1].map((x) => [x, TARGET.NOT(x)]) : [0, 1, 2, 3].map((m) => [m >> 1, m & 1, TARGET[gate](m >> 1, m & 1)])
  const cls = { [one ? a : a * 2 + b]: 'c-key' }
  F.push({ v: draw(Infinity) + table(one ? ['A', gate] : ['A', 'B', gate], rows, cls) + formula([`Output = <b>${out}</b>, and ${gate}(${one ? a : `${a}, ${b}`}) = ${want} ${out === want ? '✓' : '✗'}`]),
    say: `The last ${fam} gives ${out}, which matches the ${gate} truth table row. Try other inputs or another gate.` })
  return { head: ['Step', 'Gates', 'Out'], frames: F }
}

registerSims({
  universal: { title: 'Every gate from NAND / NOR', inputs: [{ k: 'fam', label: 'Using only', def: 'NAND', opts: ['NAND', 'NOR'] }, { k: 'gate', label: 'Build', def: 'XOR', opts: ['NOT', 'AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'] }, { k: 'a', label: 'A', def: '1', opts: ['0', '1'] }, { k: 'b', label: 'B', def: '0', opts: ['0', '1'] }],
    presets: [{ label: 'XOR from 4 NAND', q: { fam: 'NAND', gate: 'XOR', a: '1', b: '0' } }, { label: 'AND from 3 NOR', q: { fam: 'NOR', gate: 'AND', a: '1', b: '1' } }, { label: 'XNOR from 4 NOR', q: { fam: 'NOR', gate: 'XNOR', a: '0', b: '0' } }],
    build: universal },
  logic: { title: 'Boolean expression & truth table', inputs: [{ k: 'e', label: 'Expression F', def: "xy + x'y + xyz + xy'z" }, { k: 'e2', label: 'Simplified G (optional)', def: 'y + xz' }], build: logic },
  adder: { title: 'Adders & subtractors', inputs: [{ k: 'kind', label: 'Circuit', def: 'ripple', opts: ['half', 'full', 'fullsub', 'ripple', 'cla', 'bcd', 'sub'] }, { k: 'a', label: 'A', def: '1011' }, { k: 'b', label: 'B', def: '0110' }, { k: 'cin', label: 'Carry / borrow in', def: '0' }], build: adder },
  comb: { title: 'MUX, decoder & comparator', inputs: [{ k: 'kind', label: 'Circuit', def: 'mux', opts: ['mux', 'demux', 'decoder', 'encoder', 'comparator', 'xs3'] }, { k: 'x', label: 'Input (data / A / BCD)', def: '0110' }, { k: 's', label: 'Select / enable / B', def: '10' }], build: comb },
  shiftreg: { title: 'Shift register', inputs: [{ k: 'kind', label: 'Type', def: 'siso', opts: ['siso', 'sipo', 'piso', 'pipo', 'transfer'] }, { k: 'data', label: 'Data bits', def: '1011' }], build: shiftreg },
  numsys: { title: 'Number system conversion', inputs: [{ k: 'n', label: 'Number', def: '45.625' }, { k: 'from', label: 'From base', def: '10', opts: ['2', '8', '10', '16'] }], build: numsys },
  kmap: { title: 'K-map minimisation', inputs: [{ k: 'vars', label: 'Variables', def: '4', opts: ['2', '3', '4'] }, { k: 'm', label: 'Minterms Σm', def: '1,3,7,11,15' }, { k: 'd', label: "Don't cares Σd", def: '0,2,5' }], build: kmap },
  hamming: { title: 'Hamming code', inputs: [{ k: 'data', label: 'Data bits', def: '1011' }, { k: 'parity', label: 'Parity', def: 'even', opts: ['even', 'odd'] }, { k: 'flip', label: 'Flip bit (0 = no error)', def: '0' }],
    presets: [
      { label: 'No error (flip=0)', q: { data: '1011', parity: 'even', flip: '0' } },
      { label: '1-bit error (bit 6)', q: { data: '1011', parity: 'even', flip: '6' } },
      { label: 'Odd parity + error (bit 3)', q: { data: '1011', parity: 'odd', flip: '3' } },
    ],
    build: hamming },
  flipflop: { title: 'Flip-flop', inputs: [{ k: 'type', label: 'Type', def: 'JK', opts: ['SR', 'JK', 'D', 'T'] }, { k: 'seq', label: 'Inputs per clock', def: '10, 00, 01, 11, 11' }, { k: 'q0', label: 'Initial Q', def: '0', opts: ['0', '1'] }], build: flipflop },
  counter: { title: 'Counter', inputs: [{ k: 'kind', label: 'Type', def: 'ripple', opts: ['ripple', 'sync', 'down', 'ring', 'johnson'] }, { k: 'bits', label: 'Flip-flops', def: '3' }, { k: 'mod', label: 'MOD (0 = 2ⁿ)', def: '0' }], build: counter },
  adc: { title: 'ADC', inputs: [{ k: 'kind', label: 'Type', def: 'sar', opts: ['sar', 'counter', 'single', 'dual', 'sigma'] }, { k: 'vin', label: 'Vin (V)', def: '5.3' }, { k: 'vref', label: 'Vref (V)', def: '10' }, { k: 'bits', label: 'Bits', def: '4' }], build: adc },
  dac: { title: 'DAC', inputs: [{ k: 'kind', label: 'Type', def: 'weighted', opts: ['weighted', 'r2r'] }, { k: 'd', label: 'Digital input', def: '1011' }, { k: 'vref', label: 'Vref (V)', def: '5' }], build: dac },
  booth: { title: "Booth's multiplication", inputs: [{ k: 'm', label: 'Multiplicand M', def: '7' }, { k: 'q', label: 'Multiplier Q', def: '-3' }, { k: 'bits', label: 'Bits', def: '4' }], build: booth },
  divide: { title: 'Binary division', inputs: [{ k: 'kind', label: 'Method', def: 'restoring', opts: ['restoring', 'nonrestoring'] }, { k: 'q', label: 'Dividend', def: '11' }, { k: 'm', label: 'Divisor', def: '3' }, { k: 'bits', label: 'Bits', def: '4' }],
    presets: [
      { label: 'Restoring (11 ÷ 3)', q: { kind: 'restoring', q: '11', m: '3', bits: '4' } },
      { label: 'Non-restoring (11 ÷ 3)', q: { kind: 'nonrestoring', q: '11', m: '3', bits: '4' } },
    ],
    build: divide },
  ieee754: { title: 'IEEE 754 floating point', inputs: [{ k: 'x', label: 'Number', def: '-12.375' }, { k: 'prec', label: 'Precision', def: '32', opts: ['32', '64'] }], build: ieee754 },
  cache: { title: 'Cache mapping', inputs: [{ k: 'map', label: 'Mapping', def: 'direct', opts: ['direct', 'set', 'assoc'] }, { k: 'lines', label: 'Cache lines', def: '4' }, { k: 'ways', label: 'Ways (set-assoc.)', def: '2' }, { k: 'refs', label: 'Block references', def: '0, 4, 8, 0, 4, 1, 5, 0' }, { k: 'repl', label: 'Replacement', def: 'LRU', opts: ['LRU', 'FIFO'] }],
    presets: [
      { label: 'Direct-mapped', q: { map: 'direct', lines: '4', ways: '2', refs: '0, 4, 8, 0, 4, 1, 5, 0', repl: 'LRU' } },
      { label: '2-way set (LRU)', q: { map: 'set', lines: '4', ways: '2', refs: '0, 4, 8, 0, 4, 1, 5, 0', repl: 'LRU' } },
      { label: '2-way set (FIFO)', q: { map: 'set', lines: '4', ways: '2', refs: '0, 4, 8, 0, 4, 1, 5, 0', repl: 'FIFO' } },
      { label: 'Fully associative', q: { map: 'assoc', lines: '4', ways: '2', refs: '0, 4, 8, 0, 4, 1, 5, 0', repl: 'LRU' } },
    ],
    build: cache },
  pipeline: { title: 'Instruction pipeline', inputs: [{ k: 'stages', label: 'Stages k', def: '4' }, { k: 'n', label: 'Instructions n', def: '5' }, { k: 'tp', label: 'Cycle time (optional)', def: '' }], build: pipeline },
  linecode: { title: 'Line coding', names: LC_NAMES, inputs: [{ k: 'code', label: 'Scheme', def: 'nrzl', opts: Object.keys(LC_NAMES) }, { k: 'bits', label: 'Bits', def: '01001110' }], build: linecode },
  crc: { title: 'CRC (mod-2 division)', inputs: [{ k: 'data', label: 'Data', def: '100100' }, { k: 'gen', label: 'Generator', def: '1101' }], build: crc },
  capacity: { title: 'Channel capacity', inputs: [{ k: 'B', label: 'Bandwidth B (Hz)', def: '3000' }, { k: 'snr', label: 'SNR (ratio, 0 = noiseless)', def: '3162' }, { k: 'L', label: 'Signal levels L', def: '4' }],
    presets: [
      { label: 'Noiseless (Nyquist)', q: { B: '3000', snr: '0', L: '4' } },
      { label: 'Noisy (Shannon + Nyquist)', q: { B: '3000', snr: '3162', L: '4' } },
    ],
    build: capacity },
})
