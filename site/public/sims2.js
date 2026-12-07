// Step-by-step visualisers for DE, COA and DC. Same contract as sims.js:
// build(p) → { head: [...], frames: [{ v: html, say: text, row?: [cells] }] }.
import { registerSims } from './sims.js'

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
    { v: table([...f.ins, 'Q⁺'], f.char) + formula([`Characteristic equation: <b>${f.eq}</b>`]), say: `${t} flip-flop characteristic table: what the next state Q⁺ is for each input on the clock edge.` },
    { v: table(['Q → Q⁺', ...f.ins], f.exc), say: `Excitation table: which inputs you must apply to get each transition. Used when designing counters.${t === 'JK' ? ' JK has the most X (don\'t care) entries, which makes circuits simpler.' : ''}` },
  ]
  seq.forEach((inp, i) => {
    const nx = f.next(q, inp)
    F.push({ v: boxes(`${q}${nx ?? '?'}`, { 0: 'c-dim', 1: nx === null ? 'c-swap' : nx !== q ? 'c-key' : 'c-done' }, ['Q', 'Q⁺']), say: `Clock ${i + 1}: ${f.ins.map((x, k) => `${x}=${inp[k]}`).join(', ')} with Q=${q} → ${nx === null ? 'invalid (S=R=1 is not allowed)' : `Q⁺=${nx}`}.`, row: [i + 1, inp.join(''), q, nx ?? 'invalid'] })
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
  for (let c = 0; c <= total; c++) {
    const s = bin(st, n)
    F.push({ v: boxes(s, Object.fromEntries([...s].map((b, i) => [i, b === '1' ? 'c-key' : '']))), say: c === 0 ? `${kind === 'sync' ? 'Synchronous' : kind[0].toUpperCase() + kind.slice(1)} ${n}-bit counter starts at ${s}. ${why}` : c === total ? `Clock ${c}: back to ${s} — the counter has ${total} states (MOD-${total}).` : `Clock ${c}: state ${s}${kind === 'ring' || kind === 'johnson' ? '' : ` = ${st}`}.`, row: [c, ...s.split(''), kind === 'ring' || kind === 'johnson' ? '' : st] })
    seen.add(st)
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
  const F = [], kind = p.kind === 'counter' ? 'counter' : 'sar'
  F.push({ v: formula([`Resolution (step) = V<sub>ref</sub> / 2<sup>n</sup> = ${vref} / ${2 ** n} = <b>${fmt(step)} V</b>`, `V<sub>in</sub> = ${vin} V`]), say: `${n}-bit ${kind === 'sar' ? 'successive-approximation' : 'counter (ramp)'} ADC with Vref = ${vref} V. Each code step is ${fmt(step)} V.` })
  let code = 0
  if (kind === 'sar') {
    for (let b = n - 1; b >= 0; b--) {
      const trial = code | (1 << b), vd = trial * step, keep = vd <= vin
      F.push({ v: boxes(bin(trial, n), { [n - 1 - b]: keep ? 'c-done' : 'c-swap' }), say: `Try bit ${b} = 1 → code ${bin(trial, n)} → DAC gives ${fmt(vd)} V. ${keep ? `${fmt(vd)} ≤ ${vin}: keep the bit.` : `${fmt(vd)} > ${vin}: clear the bit.`}`, row: [n - b, bin(trial, n), fmt(vd), keep ? 'keep 1' : 'reset to 0'] })
      if (keep) code = trial
    }
    F.push({ v: boxes(bin(code, n)) + formula([`Digital output = <b>${bin(code, n)}</b> = ${code}`, `Represents ${fmt(code * step)} V (error ${fmt(vin - code * step)} V)`]), say: `Done in n = ${n} clock cycles (SAR conversion time does not depend on Vin).` })
  } else {
    while (code < 2 ** n - 1 && (code + 1) * step <= vin) { code++; F.push({ v: boxes(bin(code, n)), say: `Count ${code}: DAC = ${fmt(code * step)} V ≤ Vin, keep counting.`, row: [code, bin(code, n), fmt(code * step), 'count'] }) }
    F.push({ v: boxes(bin(code, n)), say: `Next count would exceed Vin: stop. Output ${bin(code, n)} after ${code} clocks (worst case 2^n − 1 = ${2 ** n - 1}).` })
  }
  return { head: ['Step', 'Trial code', 'DAC V', 'Decision'], frames: F }
}
function dac(p) {
  const d = bitsOf(p.d) || '1011', n = d.length, vref = parseFloat(p.vref) || 5, kind = p.kind === 'r2r' ? 'r2r' : 'weighted'
  const F = [], D = parseInt(d, 2)
  F.push({ v: boxes(d, {}, d.split('').map((_, i) => kind === 'weighted' ? `${2 ** i}R` : `b${n - 1 - i}`)), say: kind === 'weighted' ? `Binary-weighted resistor DAC: MSB gets R, next 2R, 4R, … so each bit's current is half the previous one.` : `R-2R ladder: only R and 2R resistors; each node halves the current, so bit weights are 1/2, 1/4, 1/8, …` })
  let sum = 0
  ;[...d].forEach((b, i) => {
    const w = vref / 2 ** (i + 1), c = b === '1' ? w : 0; sum += c
    F.push({ v: boxes(d, { [i]: b === '1' ? 'c-key' : 'c-dim' }), say: `b${n - 1 - i} = ${b}: contributes ${b === '1' ? `Vref/${2 ** (i + 1)} = ${fmt(w)} V` : '0 V'}. Running total ${fmt(sum)} V.`, row: [`b${n - 1 - i}`, b, `Vref/${2 ** (i + 1)}`, fmt(c)] })
  })
  F.push({ v: formula([`|V<sub>out</sub>| = V<sub>ref</sub> × D / 2<sup>n</sup> = ${vref} × ${D} / ${2 ** n} = <b>${fmt(sum)} V</b>`, `Resolution = ${vref}/${2 ** n} = ${fmt(vref / 2 ** n)} V; full scale = ${fmt(vref * (2 ** n - 1) / 2 ** n)} V`, 'With an inverting op-amp the output is negative (−).']), say: `Output = ${fmt(sum)} V (shown as magnitude; Vref = ${vref} V, Rf = R/2 normalisation).` })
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

registerSims({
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
  adc: { title: 'ADC', inputs: [{ k: 'kind', label: 'Type', def: 'sar', opts: ['sar', 'counter'] }, { k: 'vin', label: 'Vin (V)', def: '5.3' }, { k: 'vref', label: 'Vref (V)', def: '10' }, { k: 'bits', label: 'Bits', def: '4' }], build: adc },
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
