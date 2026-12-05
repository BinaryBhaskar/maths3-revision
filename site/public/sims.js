// Step-by-step simulators. Each sim: { title, inputs: [{ k, label, def, opts? }], build(p) → { head?, frames } }
// A frame is { v: html for the stage, say: narration, row?: table row (cells) appended at this step }.
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const nums = (s) => String(s ?? '').split(/[\s,]+/).filter(Boolean).map(Number).filter((n) => !Number.isNaN(n))
const toks = (s) => String(s ?? '').split(/[\s,]+/).filter(Boolean)

// ───────── array cells ─────────
function cells(a, mark = {}, ptr = {}, { base = 0, bars = true } = {}) {
  const max = Math.max(1, ...a.map((x) => Math.abs(+x) || 0))
  return `<div class="sv-arr${bars ? '' : ' nobars'}">${a.map((x, i) => `<div class="cell ${mark[i] || ''}">
    ${bars ? `<i class="bar" style="--p:${((Math.abs(+x) || 0) / max).toFixed(4)}"></i>` : ''}<b>${esc(x)}</b><span class="ix">${i + base}</span><span class="pt">${esc(ptr[i] || '')}</span></div>`).join('')}</div>`
}
const rng = (a, b) => Array.from({ length: Math.max(0, b - a) }, (_, i) => a + i)
const doneFrom = (m, from, n) => { for (const k of rng(from, n)) m[k] = 'c-done'; return m }

// ───────── sorting ─────────
function bubble(a0) {
  const a = [...a0], n = a.length, F = []; let C = 0, W = 0
  F.push({ v: cells(a), say: `Start. Bubble sort makes n−1 = ${n - 1} passes; each pass compares neighbours and pushes the largest remaining value to the end.` })
  for (let p = 1; p < n; p++) {
    let pc = 0, ps = 0
    for (let j = 0; j < n - p; j++) {
      C++; pc++
      const m = doneFrom({ [j]: 'c-cmp', [j + 1]: 'c-cmp' }, n - p + 1, n)
      if (a[j] > a[j + 1]) {
        F.push({ v: cells(a, m), say: `Pass ${p}: a[${j}]=${a[j]} > a[${j + 1}]=${a[j + 1]} → swap.` });
        [a[j], a[j + 1]] = [a[j + 1], a[j]]; W++; ps++
        F.push({ v: cells(a, { ...m, [j]: 'c-swap', [j + 1]: 'c-swap' }), say: `Swapped → ${a.join(', ')}` })
      } else F.push({ v: cells(a, m), say: `Pass ${p}: ${a[j]} ≤ ${a[j + 1]} → no swap.` })
    }
    F.push({ v: cells(a, doneFrom({}, n - p, n)), say: `End of pass ${p}: ${a[n - p]} is in its final place.${ps === 0 ? ' No swaps in this pass, so the array is already sorted (an optimised bubble sort would stop here).' : ''}`, row: [`Pass ${p}`, a.join('  '), pc, ps] })
  }
  F.push({ v: cells(a, doneFrom({}, 0, n)), say: `Sorted. Comparisons = n(n−1)/2 = ${C}, swaps = ${W}. Time O(n²), best case O(n) with a swap flag.` })
  return { head: ['Pass', 'Array after the pass', 'Comparisons', 'Swaps'], frames: F }
}
function selection(a0) {
  const a = [...a0], n = a.length, F = []; let C = 0, W = 0
  F.push({ v: cells(a), say: `Start. In pass k, find the smallest element of a[k..${n - 1}] and swap it into position k.` })
  for (let k = 0; k < n - 1; k++) {
    let mi = k, pc = 0
    for (let j = k + 1; j < n; j++) {
      C++; pc++
      const m = { ...doneFrom({}, 0, k), [mi]: 'c-key', [j]: 'c-cmp' }
      F.push({ v: cells(a, m, { [mi]: 'min', [j]: 'j' }), say: `Pass ${k + 1}: compare a[${j}]=${a[j]} with current min ${a[mi]}${a[j] < a[mi] ? ' → new minimum.' : '.'}` })
      if (a[j] < a[mi]) mi = j
    }
    const sw = mi !== k
    if (sw) { [a[k], a[mi]] = [a[mi], a[k]]; W++ }
    F.push({ v: cells(a, { ...doneFrom({}, 0, k), [k]: 'c-swap', ...(sw ? { [mi]: 'c-swap' } : {}) }), say: sw ? `Swap the minimum into a[${k}] → ${a.join(', ')}` : `Minimum is already at a[${k}], no swap.`, row: [`Pass ${k + 1}`, a.join('  '), `min = ${a[k]}`, pc] })
  }
  F.push({ v: cells(a, doneFrom({}, 0, n)), say: `Sorted. Comparisons = n(n−1)/2 = ${C}, swaps = ${W} (at most n−1). Time O(n²) in every case.` })
  return { head: ['Pass', 'Array after the pass', 'Selected', 'Comparisons'], frames: F }
}
function insertion(a0) {
  const a = [...a0], n = a.length, F = []; let C = 0, S = 0
  F.push({ v: cells(a, { 0: 'c-done' }), say: 'Start. a[0] alone is a sorted part. Each pass takes the next element (temp) and inserts it into the sorted part on its left.' })
  for (let k = 1; k < n; k++) {
    const t = a[k]; let j = k - 1, pc = 0
    F.push({ v: cells(a, { ...doneFrom({}, 0, k), [k]: 'c-key' }, { [k]: 'temp' }), say: `Pass ${k}: temp = a[${k}] = ${t}.` })
    while (j >= 0) {
      C++; pc++
      if (a[j] > t) { a[j + 1] = a[j]; S++; F.push({ v: cells(a, { ...doneFrom({}, 0, k + 1), [j]: 'c-cmp', [j + 1]: 'c-swap' }, { [j]: 'j' }), say: `${a[j]} > ${t} → shift ${a[j]} one place right.` }); j-- }
      else { F.push({ v: cells(a, { ...doneFrom({}, 0, k + 1), [j]: 'c-cmp' }, { [j]: 'j' }), say: `${a[j]} ≤ ${t} → stop.` }); break }
    }
    a[j + 1] = t
    F.push({ v: cells(a, { ...doneFrom({}, 0, k + 1), [j + 1]: 'c-key' }), say: `Put temp ${t} at a[${j + 1}] → ${a.join(', ')}`, row: [`Pass ${k}`, `temp = ${t}`, a.join('  '), pc] })
  }
  F.push({ v: cells(a, doneFrom({}, 0, n)), say: `Sorted. Comparisons = ${C}, shifts = ${S}. Worst O(n²), best O(n) (already sorted).` })
  return { head: ['Pass', 'Key', 'Array after the pass', 'Comparisons'], frames: F }
}
function quick(a0) {
  const a = [...a0], n = a.length, F = [], fixed = new Set()
  F.push({ v: cells(a), say: "Start. Teacher's method: pivot = a[low]; i moves right while a[i] ≤ pivot, j moves left while a[j] > pivot; if i < j swap; when they cross, swap a[low] with a[j]." })
  const fx = (m = {}) => { for (const k of fixed) m[k] = m[k] || 'c-done'; return m }
  const dim = (lo, hi, m) => { for (const k of rng(0, n)) if ((k < lo || k > hi) && !m[k]) m[k] = 'c-dim'; return m }
  function part(lo, hi) {
    const pivot = a[lo]; let i = lo, j = hi
    F.push({ v: cells(a, dim(lo, hi, fx({ [lo]: 'c-pivot' })), { [lo]: 'pivot' }), say: `Partition a[${lo}..${hi}] = [${a.slice(lo, hi + 1).join(', ')}], pivot = ${pivot}.` })
    while (i < j) {
      while (a[i] <= pivot && i < hi) i++
      while (a[j] > pivot) j--
      F.push({ v: cells(a, dim(lo, hi, fx({ [lo]: 'c-pivot', [i]: 'c-cmp', [j]: 'c-cmp' })), { [lo]: 'pivot', [i]: i === j ? 'i,j' : 'i', [j]: i === j ? 'i,j' : 'j' }), say: `i stops at a[${i}]=${a[i]} (${a[i] > pivot ? `> ${pivot}` : 'end'}), j stops at a[${j}]=${a[j]} (≤ ${pivot}). ${i < j ? 'i < j → swap them.' : 'i ≥ j → pointers crossed.'}` })
      if (i < j) { [a[i], a[j]] = [a[j], a[i]]; F.push({ v: cells(a, dim(lo, hi, fx({ [lo]: 'c-pivot', [i]: 'c-swap', [j]: 'c-swap' })), { [lo]: 'pivot' }), say: `Swapped → ${a.slice(lo, hi + 1).join(', ')}` }) }
    }
    [a[lo], a[j]] = [a[j], a[lo]]; fixed.add(j)
    F.push({ v: cells(a, dim(lo, hi, fx({ [j]: 'c-pivot' })), { [j]: 'pivot' }), say: `Swap pivot into a[${j}]. Left part ≤ ${pivot} ≤ right part. ${pivot} is now in its final place.`, row: [`a[${lo}..${hi}]`, pivot, a.slice(lo, hi + 1).map((x, k) => (lo + k === j ? `(${x})` : x)).join('  '), j] })
    return j
  }
  function qs(lo, hi) { if (lo < hi) { const p = part(lo, hi); qs(lo, p - 1); qs(p + 1, hi) } else if (lo === hi) fixed.add(lo) }
  qs(0, n - 1)
  F.push({ v: cells(a, doneFrom({}, 0, n)), say: 'Sorted. Average O(n log n); worst O(n²) when the array is already sorted (pivot is always the smallest).' })
  return { head: ['Sub-array', 'Pivot', 'After partition (pivot in brackets)', 'Pivot position'], frames: F }
}
function merge(a0) {
  const a = [...a0], n = a.length, F = []
  F.push({ v: cells(a), say: 'Start. Divide the array into halves until each part has one element, then merge sorted parts back together.' })
  const hlr = (lo, hi, cls) => Object.fromEntries(rng(0, n).map((k) => [k, k >= lo && k <= hi ? cls : 'c-dim']))
  function ms(lo, hi, d) {
    if (lo >= hi) return
    const mid = (lo + hi) >> 1
    F.push({ v: cells(a, hlr(lo, hi, 'c-cmp')), say: `${'  '.repeat(d)}Divide [${a.slice(lo, hi + 1).join(', ')}] into [${a.slice(lo, mid + 1).join(', ')}] and [${a.slice(mid + 1, hi + 1).join(', ')}].` })
    ms(lo, mid, d + 1); ms(mid + 1, hi, d + 1)
    const L = a.slice(lo, mid + 1), R = a.slice(mid + 1, hi + 1), out = []
    let i = 0, j = 0
    while (i < L.length && j < R.length) out.push(L[i] <= R[j] ? L[i++] : R[j++])
    out.push(...L.slice(i), ...R.slice(j))
    a.splice(lo, out.length, ...out)
    F.push({ v: cells(a, hlr(lo, hi, 'c-swap')), say: `Merge [${L.join(', ')}] + [${R.join(', ')}] → [${out.join(', ')}] (take the smaller front element each time).`, row: [`[${L.join(' ')}] + [${R.join(' ')}]`, `[${out.join(' ')}]`] })
  }
  ms(0, n - 1, 0)
  F.push({ v: cells(a, doneFrom({}, 0, n)), say: 'Sorted. Merge sort is O(n log n) in every case and needs O(n) extra space; it is stable.' })
  return { head: ['Merge', 'Result'], frames: F }
}
const SORTS = { bubble, selection, insertion, quick, merge }

// ───────── searching ─────────
function linear(a, item) {
  const F = [{ v: cells(a, {}, {}, { base: 1 }), say: `Linear search for ITEM = ${item}: compare with each element from the first one.` }]
  for (let k = 0; k < a.length; k++) {
    const hit = a[k] === item
    F.push({ v: cells(a, { [k]: hit ? 'c-done' : 'c-cmp' }, { [k]: hit ? 'FOUND' : 'K' }, { base: 1 }), say: `DATA[${k + 1}] = ${a[k]} ${hit ? `= ITEM → found at position ${k + 1}.` : '≠ ITEM, move on.'}`, row: [k + 1, a[k], hit ? 'Found' : '≠'] })
    if (hit) return { head: ['K', 'DATA[K]', 'Result'], frames: F }
  }
  F.push({ v: cells(a, {}, {}, { base: 1 }), say: `Reached the end: ITEM ${item} is not in the list (not found). Comparisons = ${a.length}.` })
  return { head: ['K', 'DATA[K]', 'Result'], frames: F }
}
function binary(a0, item, base = 1) {
  const F = []
  const sorted = a0.every((x, i) => i === 0 || a0[i - 1] <= x)
  const a = sorted ? a0 : [...a0].sort((x, y) => x - y)
  if (!sorted) F.push({ v: cells(a0, {}, {}, { base }), say: `⚠ The given list is not sorted. Binary search only works on a sorted list, so sort it first: ${a.join(', ')}. (In the exam, write this line!)` })
  let beg = base, end = a.length - 1 + base
  F.push({ v: cells(a, {}, { 0: 'BEG', [a.length - 1]: 'END' }, { base }), say: `Binary search for ITEM = ${item}. BEG = ${beg}, END = ${end}.` })
  const view = (m, p) => cells(a, Object.fromEntries(rng(0, a.length).map((k) => [k, k + base < beg || k + base > end ? 'c-dim' : m[k] || ''])), p, { base })
  let steps = 0
  while (beg <= end) {
    const mid = Math.floor((beg + end) / 2), v = a[mid - base]; steps++
    const p = { [beg - base]: 'BEG', [end - base]: 'END' }; p[mid - base] = (p[mid - base] ? p[mid - base] + ',' : '') + 'MID'
    if (v === item) {
      F.push({ v: view({ [mid - base]: 'c-done' }, p), say: `MID = ⌊(${beg}+${end})/2⌋ = ${mid}. DATA[${mid}] = ${v} = ITEM → found at position ${mid}.`, row: [steps, beg, end, mid, v, 'Found'] })
      F.push({ v: view({ [mid - base]: 'c-done' }, p), say: `Found at position ${mid} in ${steps} comparison${steps > 1 ? 's' : ''}. Binary search is O(log n): at most ⌊log₂ ${a.length}⌋ + 1 = ${Math.floor(Math.log2(a.length)) + 1} comparisons.` })
      return { head: ['Step', 'BEG', 'END', 'MID', 'DATA[MID]', 'Action'], frames: F }
    }
    const go = item < v ? 'left' : 'right'
    F.push({ v: view({ [mid - base]: 'c-cmp' }, p), say: `MID = ⌊(${beg}+${end})/2⌋ = ${mid}. DATA[${mid}] = ${v}. ITEM ${item} ${item < v ? '<' : '>'} ${v} → search the ${go} half: ${item < v ? `END = MID−1 = ${mid - 1}` : `BEG = MID+1 = ${mid + 1}`}.`, row: [steps, beg, end, mid, v, item < v ? 'END = MID−1' : 'BEG = MID+1'] })
    if (item < v) end = mid - 1; else beg = mid + 1
  }
  F.push({ v: cells(a, Object.fromEntries(rng(0, a.length).map((k) => [k, 'c-dim'])), {}, { base }), say: `BEG (${beg}) > END (${end}) → search fails. ITEM ${item} is not in the list (not found).`, row: [steps + 1, beg, end, '—', '—', 'BEG > END: not found'] })
  return { head: ['Step', 'BEG', 'END', 'MID', 'DATA[MID]', 'Action'], frames: F }
}

// ───────── 2-D address ─────────
function address(p) {
  const M = +p.M, N = +p.N, B = +p.base, w = +p.w, J = +p.J, K = +p.K, lr = +(p.lr ?? 1), lc = +(p.lc ?? 1)
  const r = B + w * (N * (J - lr) + (K - lc)), c = B + w * (M * (K - lc) + (J - lr))
  const grid = (mode) => {
    let h = '<div class="sv-grid" style="--cols:' + Math.min(N, 8) + '">'
    for (let i = 0; i < Math.min(M, 6); i++) for (let k = 0; k < Math.min(N, 8); k++) {
      const off = mode === 'r' ? i * N + k : k * M + i, on = i === J - lr && k === K - lc
      h += `<span class="${on ? 'on' : ''}" title="[${i + lr},${k + lc}]">${off}</span>`
    }
    return h + '</div><p class="small muted">Numbers = order in memory (first rows/columns shown)' + (M > 6 || N > 8 ? ', array truncated' : '') + '.</p>'
  }
  const F = [
    { v: `<div class="sv-two"><div><div class="eyebrow">Row-major order</div>${grid('r')}</div><div><div class="eyebrow">Column-major order</div>${grid('c')}</div></div>`, say: `A is ${M}×${N} (M = ${M} rows, N = ${N} columns), Base = ${B}, w = ${w} bytes per element, lower bounds ${lr}, ${lc}. Find the address of A[${J},${K}].` },
    { v: `<div class="sv-formula">Address(A[J,K]) = Base + w [ N (J − ${lr}) + (K − ${lc}) ]<br>= ${B} + ${w} [ ${N} (${J} − ${lr}) + (${K} − ${lc}) ]<br>= ${B} + ${w} [ ${N * (J - lr)} + ${K - lc} ]<br>= ${B} + ${w} × ${N * (J - lr) + (K - lc)}<br>= <b>${r}</b></div>`, say: `Row-major: whole rows are stored one after another. ${J - lr} full rows of ${N} come before row ${J}, then ${K - lc} elements in that row.`, row: ['Row-major', `${B} + ${w}[${N}(${J}−${lr}) + (${K}−${lc})]`, r] },
    { v: `<div class="sv-formula">Address(A[J,K]) = Base + w [ M (K − ${lc}) + (J − ${lr}) ]<br>= ${B} + ${w} [ ${M} (${K} − ${lc}) + (${J} − ${lr}) ]<br>= ${B} + ${w} [ ${M * (K - lc)} + ${J - lr} ]<br>= ${B} + ${w} × ${M * (K - lc) + (J - lr)}<br>= <b>${c}</b></div>`, say: `Column-major: whole columns are stored one after another. ${K - lc} full columns of ${M} come before column ${K}, then ${J - lr} elements in that column.`, row: ['Column-major', `${B} + ${w}[${M}(${K}−${lc}) + (${J}−${lr})]`, c] },
  ]
  return { head: ['Order', 'Substitution', 'Address'], frames: F }
}

// ───────── expressions ─────────
const PREC = { '^': 3, '*': 2, '/': 2, '%': 2, '+': 1, '-': 1 }
const isOp = (c) => c in PREC
function exprTokens(e) { return (String(e).replace(/[↑]/g, '^').replace(/[×]/g, '*').replace(/[÷]/g, '/').replace(/[−–]/g, '-').match(/\d+(?:\.\d+)?|[A-Za-z]\w*|[-+*/%^()]/g) || []) }
function toPostfix(tk, F, label, reversed) {
  const st = [], out = []
  for (const t of tk) {
    let note
    if (t === '(') { st.push(t); note = 'Push ('.replace('(', '(') }
    else if (t === ')') { const pop = []; while (st.length && st.at(-1) !== '(') pop.push(st.pop()); st.pop(); out.push(...pop); note = `Pop until ( ${pop.length ? '→ add ' + pop.join(' ') : ''}, discard the brackets` }
    else if (isOp(t)) {
      const pop = []
      // normal: pop while top has higher priority, or equal priority and left-assoc. Reverse (prefix) method: equal priority is popped only for ^
      while (st.length && isOp(st.at(-1)) && (PREC[st.at(-1)] > PREC[t] || (PREC[st.at(-1)] === PREC[t] && (reversed ? t === '^' : t !== '^')))) pop.push(st.pop())
      out.push(...pop); st.push(t)
      note = pop.length ? `Pop ${pop.join(' ')} (priority ≥ ${t}), push ${t}` : `Push ${t}`
    } else { out.push(t); note = 'Operand → output' }
    F.push({ v: exprView(tk, F.length, st, out, label), say: `${t}: ${note}.`, row: [t, st.join(' ') || '∅', out.join(' ')] })
  }
  if (st.length) { const rest = st.splice(0).reverse(); out.push(...rest); F.push({ v: exprView(tk, -1, st, out, label), say: `End: pop the remaining operators ${rest.join(' ')}.`, row: ['end', '∅', out.join(' ')] }) }
  return out
}
function exprView(tk, at, st, out, label) {
  return `<div class="sv-expr"><div class="eyebrow">${label}</div><div class="tks">${tk.map((t, i) => `<span class="${i === at - (exprView.off || 0) ? 'on' : ''}">${esc(t)}</span>`).join('')}</div>
  <div class="sv-stack-h"><div><div class="eyebrow">Stack</div><div class="sv-stack">${st.map((s) => `<span>${esc(s)}</span>`).join('') || '<em>empty</em>'}</div></div><div><div class="eyebrow">Output</div><code class="sv-out">${esc(out.join(' ')) || '—'}</code></div></div></div>`
}
function expr(p) {
  const mode = p.mode || 'postfix', F = []
  // "562+*84/-" (no separators) is the usual exam form for postfix evaluation: one digit per operand
  const tk = mode === 'eval' && !/[\s,]/.test(String(p.e).trim()) ? String(p.e).replace(/[^\d+\-*/%^]/g, '').split('') : exprTokens(p.e)
  if (mode === 'eval') {
    const st = []
    F.push({ v: evalView(tk, -1, st), say: 'Evaluate the postfix expression: operand → push; operator → pop B (top), pop A, push A op B.' })
    tk.forEach((t, idx) => {
      if (isOp(t)) {
        const B = st.pop(), A = st.pop()
        const r = t === '+' ? A + B : t === '-' ? A - B : t === '*' ? A * B : t === '/' ? A / B : t === '%' ? A % B : A ** B
        st.push(+r.toFixed(6))
        F.push({ v: evalView(tk, idx, st), say: `${t}: pop ${B} and ${A}, compute ${A} ${t} ${B} = ${st.at(-1)}, push.`, row: [t, `${A} ${t} ${B} = ${st.at(-1)}`, st.join(' ')] })
      } else { st.push(+t); F.push({ v: evalView(tk, idx, st), say: `${t}: operand → push.`, row: [t, 'push', st.join(' ')] }) }
    })
    F.push({ v: evalView(tk, -1, st), say: `End: the value is the single item on the stack = ${st[0]}.` })
    return { head: ['Symbol', 'Action', 'Stack'], frames: F }
  }
  if (mode === 'prefix') {
    const rev = [...tk].reverse().map((t) => (t === '(' ? ')' : t === ')' ? '(' : t))
    F.push({ v: `<div class="sv-expr"><div class="eyebrow">Step 1 · reverse the infix and swap ( ↔ )</div><code class="sv-out">${esc(tk.join(''))}</code> → <code class="sv-out">${esc(rev.join(''))}</code></div>`, say: 'Prefix by the reverse method: (1) reverse the expression and swap brackets, (2) convert to postfix (pop equal priority only for ^), (3) reverse the result.' })
    exprView.off = 1
    const out = toPostfix(rev, F, 'Step 2 · postfix of the reversed expression', true)
    exprView.off = 0
    F.push({ v: `<div class="sv-expr"><div class="eyebrow">Step 3 · reverse</div><code class="sv-out">${esc(out.join(' '))}</code> → <b class="sv-out big">${esc([...out].reverse().join(' '))}</b></div>`, say: `Reverse the output: prefix = ${[...out].reverse().join(' ')}`, row: ['reverse', '', [...out].reverse().join(' ')] })
    return { head: ['Symbol (reversed expr.)', 'Stack', 'Output'], frames: F }
  }
  F.push({ v: exprView(tk, -1, [], [], 'Infix → postfix'), say: 'Scan left to right. Operand → output. ( → push. ) → pop to (. Operator → pop operators of higher or equal priority (^ is right-to-left), then push.' })
  exprView.off = 1
  const out = toPostfix(tk, F, 'Infix → postfix')
  exprView.off = 0
  F.push({ v: `<div class="sv-expr"><div class="eyebrow">Postfix</div><b class="sv-out big">${esc(out.join(' '))}</b></div>`, say: `Postfix = ${out.join(' ')}` })
  return { head: ['Symbol', 'Stack', 'Postfix expression'], frames: F }
}
const evalView = (tk, at, st) => `<div class="sv-expr"><div class="eyebrow">Evaluate postfix</div><div class="tks">${tk.map((t, i) => `<span class="${i === at ? 'on' : ''}">${esc(t)}</span>`).join('')}</div><div class="sv-stack-h"><div><div class="eyebrow">Stack</div><div class="sv-stack">${st.map((s) => `<span>${esc(s)}</span>`).join('') || '<em>empty</em>'}</div></div></div></div>`

// ───────── stack / queue / deque ─────────
const ops = (s) => toks(s).map((t) => { const [o, v] = t.split(':'); return { o: o.toLowerCase(), v } })
function slots(arr, size, ptr, mark = {}) {
  return `<div class="sv-arr slots">${rng(0, size).map((i) => `<div class="cell ${arr[i] === undefined ? 'empty' : ''} ${mark[i] || ''}"><b>${arr[i] ?? ''}</b><span class="ix">${i}</span><span class="pt">${esc(ptr[i] || '')}</span></div>`).join('')}</div>`
}
function stack(p) {
  const size = +p.size || 5, A = [], F = []; let top = -1
  const v = (m) => `<div class="sv-vstack">${slots(A, size, { [top]: 'TOP' }, m)}</div>`
  F.push({ v: v(), say: `Empty stack, MAXSTK = ${size}, TOP = −1 (array index from 0).` })
  for (const { o, v: x } of ops(p.ops)) {
    if (o === 'push') {
      if (top === size - 1) { F.push({ v: v(), say: `PUSH ${x}: TOP = MAXSTK−1 → OVERFLOW, cannot insert.`, row: [`PUSH ${x}`, top, 'Overflow'] }); continue }
      A[++top] = x; F.push({ v: v({ [top]: 'c-key' }), say: `PUSH ${x}: TOP = TOP+1 = ${top}, STACK[TOP] = ${x}.`, row: [`PUSH ${x}`, top, A.slice(0, top + 1).join(' ')] })
    } else if (o === 'pop') {
      if (top === -1) { F.push({ v: v(), say: 'POP: TOP = −1 → UNDERFLOW, stack is empty.', row: ['POP', top, 'Underflow'] }); continue }
      const it = A[top]; F.push({ v: v({ [top]: 'c-swap' }), say: `POP: ITEM = STACK[${top}] = ${it}.` }); A[top] = undefined; top--
      F.push({ v: v(), say: `TOP = TOP−1 = ${top}. Popped ${it}.`, row: ['POP', top, A.slice(0, top + 1).join(' ') || '∅'] })
    } else if (o === 'peek') F.push({ v: v({ [top]: 'c-cmp' }), say: top < 0 ? 'PEEK: empty.' : `PEEK: top element is ${A[top]}.`, row: ['PEEK', top, A[top] ?? '—'] })
  }
  return { head: ['Operation', 'TOP', 'Stack (bottom → top)'], frames: F }
}
function queue(p) {
  const kind = p.kind || 'linear', N = +p.size || 5, Q = [], F = []; let f = -1, r = -1
  const v = (m = {}) => { const pt = {}; if (f >= 0) pt[f] = 'F'; if (r >= 0) pt[r] = (pt[r] ? pt[r] + ',' : '') + 'R'; return slots(Q, N, pt, m) + (kind !== 'linear' ? '<p class="small muted">Circular: after index ' + (N - 1) + ' comes index 0.</p>' : '') }
  const items = () => { if (f < 0) return '∅'; const out = []; for (let i = f; ; i = (i + 1) % N) { out.push(Q[i]); if (i === r) break } return out.join(' ') }
  F.push({ v: v(), say: `Empty ${kind} queue of size ${N}: FRONT = REAR = −1.` })
  const circ = kind !== 'linear'
  for (const { o, v: x } of ops(p.ops)) {
    if (o === 'enq' || o === 'insr' || o === 'insert') {
      const full = circ ? (f === 0 && r === N - 1) || f === (r + 1) % N && f !== -1 : r === N - 1
      if (full) { F.push({ v: v(), say: `${o.toUpperCase()} ${x}: ${circ ? '(REAR+1) mod N = FRONT' : 'REAR = N−1'} → OVERFLOW.`, row: [`${o} ${x}`, f, r, 'Overflow'] }); continue }
      if (f === -1) { f = r = 0 } else r = circ ? (r + 1) % N : r + 1
      Q[r] = x; F.push({ v: v({ [r]: 'c-key' }), say: `${o === 'insr' ? 'Insert at rear' : 'ENQUEUE'} ${x}: ${f === r ? 'first element, FRONT = REAR = 0' : `REAR = ${circ ? '(REAR+1) mod N = ' : ''}${r}`}, QUEUE[REAR] = ${x}.`, row: [`${o} ${x}`, f, r, items()] })
    } else if (o === 'insf') {
      const full = (f === 0 && r === N - 1) || (f !== -1 && f === (r + 1) % N)
      if (full) { F.push({ v: v(), say: `Insert ${x} at front: deque full → OVERFLOW.`, row: [`insf ${x}`, f, r, 'Overflow'] }); continue }
      if (f === -1) f = r = 0; else f = (f - 1 + N) % N
      Q[f] = x; F.push({ v: v({ [f]: 'c-key' }), say: `Insert ${x} at front: FRONT = (FRONT−1+N) mod N = ${f}.`, row: [`insf ${x}`, f, r, items()] })
    } else if (o === 'deq' || o === 'delf' || o === 'delete') {
      if (f === -1) { F.push({ v: v(), say: `${o.toUpperCase()}: FRONT = −1 → UNDERFLOW, queue is empty.`, row: [o, f, r, 'Underflow'] }); continue }
      const it = Q[f]; F.push({ v: v({ [f]: 'c-swap' }), say: `${o === 'delf' ? 'Delete from front' : 'DEQUEUE'}: ITEM = QUEUE[FRONT] = ${it}.` }); Q[f] = undefined
      if (f === r) { f = r = -1 } else f = circ ? (f + 1) % N : f + 1
      F.push({ v: v(), say: f === -1 ? 'That was the only element: FRONT = REAR = −1.' : `FRONT = ${circ ? '(FRONT+1) mod N = ' : ''}${f}.${!circ && r === N - 1 ? ' Note: the free cells on the left cannot be reused in a linear queue — that is why circular queues exist.' : ''}`, row: [o, f, r, items()] })
    } else if (o === 'delr') {
      if (f === -1) { F.push({ v: v(), say: 'Delete from rear: empty → UNDERFLOW.', row: [o, f, r, 'Underflow'] }); continue }
      const it = Q[r]; Q[r] = undefined
      if (f === r) f = r = -1; else r = (r - 1 + N) % N
      F.push({ v: v(), say: `Delete from rear: ITEM = ${it}, REAR = ${r}.`, row: [o, f, r, items()] })
    }
  }
  return { head: ['Operation', 'FRONT', 'REAR', 'Queue (front → rear)'], frames: F }
}

// ───────── linked list ─────────
function listView(L, kind, mark = {}, ptrs = {}) {
  const arrow = kind === 'doubly' ? '⇄' : '→'
  const nodes = L.map((x, i) => `<div class="ln ${mark[i] || ''}">${kind === 'doubly' ? '<span class="lp">prev</span>' : ''}<b>${esc(x)}</b><span class="lp">next</span>${ptrs[i] ? `<em>${esc(ptrs[i])}</em>` : ''}</div>`)
  return `<div class="sv-list"><span class="lh">START</span><span class="la">→</span>${nodes.join(`<span class="la">${arrow}</span>`)}${L.length ? `<span class="la">→</span>` : ''}<span class="lnull">${kind === 'circular' && L.length ? '↩ back to first' : 'NULL'}</span></div>`
}
function list(p) {
  const kind = p.kind || 'singly', L = toks(p.init), F = []
  const v = (m, pt) => listView(L, kind, m, pt)
  F.push({ v: v(), say: `${kind[0].toUpperCase() + kind.slice(1)} linked list: ${L.length ? L.join(' → ') : 'empty (START = NULL)'}.` })
  for (const { o, v: arg } of ops(p.ops)) {
    if (o === 'insbeg') {
      L.unshift(arg)
      F.push({ v: v({ 0: 'c-key' }, { 0: 'NEW' }), say: `Insert ${arg} at beginning: NEW→INFO = ${arg}; NEW→LINK = START; START = NEW${kind === 'circular' ? '; last node’s LINK = START' : ''}${kind === 'doubly' && L.length > 1 ? '; old first→PREV = NEW' : ''}. O(1).`, row: [`insert ${arg} at beginning`, L.join(' → ')] })
    } else if (o === 'insend') {
      if (L.length) F.push({ v: v({ [L.length - 1]: 'c-cmp' }, { [L.length - 1]: 'PTR' }), say: `Insert ${arg} at end: traverse with PTR until PTR→LINK = ${kind === 'circular' ? 'START' : 'NULL'} (last node ${L.at(-1)}).` })
      L.push(arg)
      F.push({ v: v({ [L.length - 1]: 'c-key' }, { [L.length - 1]: 'NEW' }), say: `PTR→LINK = NEW; NEW→LINK = ${kind === 'circular' ? 'START' : 'NULL'}. O(n) without a tail pointer.`, row: [`insert ${arg} at end`, L.join(' → ')] })
    } else if (o === 'inspos') {
      const [val, posS] = arg.split('@'); const pos = Math.max(1, Math.min(+posS || 1, L.length + 1))
      if (pos > 1) F.push({ v: v({ [pos - 2]: 'c-cmp' }, { [pos - 2]: 'PTR' }), say: `Insert ${val} at position ${pos}: move PTR to node ${pos - 1} (${L[pos - 2]}).` })
      L.splice(pos - 1, 0, val)
      F.push({ v: v({ [pos - 1]: 'c-key' }, { [pos - 1]: 'NEW' }), say: `NEW→LINK = PTR→LINK; PTR→LINK = NEW. ${val} is now node ${pos}.`, row: [`insert ${val} at position ${pos}`, L.join(' → ')] })
    } else if (o === 'delbeg') {
      if (!L.length) { F.push({ v: v(), say: 'Delete first: START = NULL → UNDERFLOW.', row: ['delete first', 'Underflow'] }); continue }
      F.push({ v: v({ 0: 'c-swap' }, { 0: 'PTR' }), say: `Delete first node: PTR = START (${L[0]}); START = START→LINK; free(PTR).` })
      L.shift(); F.push({ v: v(), say: `Deleted. START now points to ${L[0] ?? 'NULL'}.`, row: ['delete first', L.join(' → ') || 'empty'] })
    } else if (o === 'delend') {
      if (!L.length) { F.push({ v: v(), say: 'Delete last: UNDERFLOW.', row: ['delete last', 'Underflow'] }); continue }
      F.push({ v: v({ [L.length - 1]: 'c-swap', [L.length - 2]: 'c-cmp' }, { [L.length - 2]: 'PREV', [L.length - 1]: 'PTR' }), say: `Delete last: traverse keeping PREV one behind PTR; PREV→LINK = ${kind === 'circular' ? 'START' : 'NULL'}; free(PTR).` })
      L.pop(); F.push({ v: v(), say: 'Deleted the last node.', row: ['delete last', L.join(' → ') || 'empty'] })
    } else if (o === 'del') {
      const k = L.indexOf(arg)
      if (k < 0) { F.push({ v: v(), say: `Delete ${arg}: not found.`, row: [`delete ${arg}`, 'Not found'] }); continue }
      F.push({ v: v({ [k]: 'c-swap', ...(k ? { [k - 1]: 'c-cmp' } : {}) }, { [k]: 'DEL', ...(k ? { [k - 1]: 'PREV' } : {}) }), say: `Delete ${arg}: find TARGET (the node to delete) and PREV (the node before it). ${k ? 'PREV→LINK = TARGET→LINK' : 'It is the first node: START = START→LINK'}.` })
      L.splice(k, 1); F.push({ v: v(), say: `Deleted ${arg}.`, row: [`delete ${arg}`, L.join(' → ') || 'empty'] })
    } else if (o === 'search') {
      let found = -1
      for (let i = 0; i < L.length; i++) {
        F.push({ v: v({ [i]: L[i] === arg ? 'c-done' : 'c-cmp' }, { [i]: 'PTR' }), say: `PTR→INFO = ${L[i]} ${L[i] === arg ? `= ${arg} → found at node ${i + 1}` : `≠ ${arg}, PTR = PTR→LINK`}.` })
        if (L[i] === arg) { found = i; break }
      }
      F.push({ v: v(found >= 0 ? { [found]: 'c-done' } : {}), say: found >= 0 ? `Search ${arg}: found at node ${found + 1}.` : `Search ${arg}: PTR became NULL → not found.`, row: [`search ${arg}`, found >= 0 ? `found at node ${found + 1}` : 'not found'] })
    }
  }
  return { head: ['Operation', 'List after it'], frames: F }
}

// ───────── trees ─────────
let NID = 0
const node = (v) => ({ id: ++NID, v, l: null, r: null })
function layout(root) {
  const pos = new Map(); let x = 0, maxd = 0
  const walk = (n, d) => { if (!n) return; walk(n.l, d + 1); pos.set(n.id, { x: x++, d }); maxd = Math.max(maxd, d); walk(n.r, d + 1) }
  walk(root, 0)
  return { pos, w: Math.max(1, x), h: maxd + 1 }
}
function treeSvg(root, mark = {}, label = {}) {
  if (!root) return '<p class="muted">(empty tree)</p>'
  const { pos, w, h } = layout(root), G = 46, VY = 62, R = 17
  const X = (id) => 28 + pos.get(id).x * G, Y = (id) => 28 + pos.get(id).d * VY
  let edges = '', nodes = ''
  const walk = (n) => {
    if (!n) return
    for (const c of [n.l, n.r]) if (c) { edges += `<line x1="${X(n.id)}" y1="${Y(n.id)}" x2="${X(c.id)}" y2="${Y(c.id)}" class="${mark[c.id] === 'n-path' || mark[c.id] === 'n-new' ? 'e-on' : ''}"/>`; walk(c) }
    nodes += `<g class="tn ${mark[n.id] || ''}"><circle cx="${X(n.id)}" cy="${Y(n.id)}" r="${R}"/><text x="${X(n.id)}" y="${Y(n.id)}">${esc(n.v)}</text>${label[n.id] !== undefined ? `<text class="lbl" x="${X(n.id) + R + 3}" y="${Y(n.id) - R + 3}">${esc(label[n.id])}</text>` : ''}</g>`
    walk(n.l); walk(n.r)
  }
  walk(root)
  const W = 56 + (w - 1) * G + 28, H = 56 + (h - 1) * VY
  return `<svg class="sv-tree" viewBox="0 0 ${W} ${H}" style="max-width:${W * 1.25}px">${edges}${nodes}</svg>`
}
const ord = (a, b) => (typeof a === 'number' && typeof b === 'number' ? a - b : String(a).localeCompare(String(b), undefined, { numeric: true }))
const val = (t) => (Number.isNaN(+t) ? t : +t)
function bstInsert(root, v, F, quiet) {
  const nn = node(v)
  if (!root) { if (!quiet) F.push({ fn: (r) => treeSvg(r, { [nn.id]: 'n-new' }), say: `Insert ${v}: tree is empty → ${v} becomes the root.`, row: [v, '—', 'root'] }); return nn }
  let cur = root; const path = []
  while (true) {
    path.push(cur)
    const c = ord(v, cur.v)
    if (c === 0) { if (!quiet) F.push({ fn: (r) => treeSvg(r, { [cur.id]: 'n-cmp' }), say: `Insert ${v}: already present → duplicates are not inserted in a BST.`, row: [v, path.map((n) => n.v).join(' → '), 'duplicate'] }); return root }
    const side = c < 0 ? 'l' : 'r'
    if (!quiet) { const marks = Object.fromEntries(path.map((n) => [n.id, 'n-path'])); marks[cur.id] = 'n-cmp'; F.push({ fn: (r) => treeSvg(r, marks), say: `Insert ${v}: ${v} ${c < 0 ? '<' : '>'} ${cur.v} → go ${c < 0 ? 'left' : 'right'}.` }) }
    if (!cur[side]) { cur[side] = nn; if (!quiet) { const marks = Object.fromEntries(path.map((n) => [n.id, 'n-path'])); marks[nn.id] = 'n-new'; F.push({ fn: (r) => treeSvg(r, marks), say: `${cur.v} has no ${side === 'l' ? 'left' : 'right'} child → attach ${v} there.`, row: [v, path.map((n) => n.v).join(' → '), `${side === 'l' ? 'left' : 'right'} of ${cur.v}`] }) } return root }
    cur = cur[side]
  }
}
// frames that hold a closure render the tree at that moment: snapshot by cloning
const clone = (n) => (n ? { ...n, l: clone(n.l), r: clone(n.r) } : null)
function snap(F, root) { for (const f of F) if (f.fn && !f.v) f.v = f.fn(clone(root)) }
function bst(p) {
  NID = 0; const F = []; let root = null
  const data = toks(p.data).map(val)
  F.push({ v: '<p class="muted">(empty tree)</p>', say: `Build a BST by inserting ${data.join(', ')} one after another. Rule: smaller → left, larger → right.` })
  for (const v of data) { root = bstInsert(root, v, F); snap(F, root) }
  const ino = []; (function w(n) { if (n) { w(n.l); ino.push(n.v); w(n.r) } })(root)
  F.push({ v: treeSvg(root), say: `Done. In-order traversal of a BST is always sorted: ${ino.join(', ')}.` })
  for (const d of toks(p.del).map(val)) { root = bstDelete(root, d, F); snap(F, root) }
  return { head: ['Insert / delete', 'Path compared', 'Result'], frames: F }
}
function bstDelete(root, v, F) {
  let par = null, cur = root
  while (cur && ord(v, cur.v) !== 0) { par = cur; cur = ord(v, cur.v) < 0 ? cur.l : cur.r }
  if (!cur) { F.push({ fn: (r) => treeSvg(r), say: `Delete ${v}: not found.`, row: [`del ${v}`, '', 'not found'] }); return root }
  const setChild = (nw) => { if (!par) root = nw; else if (par.l === cur) par.l = nw; else par.r = nw }
  if (cur.l && cur.r) {
    let sp = cur, s = cur.r; while (s.l) { sp = s; s = s.l }
    const id = cur.id, sid = s.id, sv = s.v
    F.push({ v: treeSvg(clone(root), { [id]: 'n-cmp', [sid]: 'n-new' }), say: `Delete ${v}: it has two children (case 3). Find the in-order successor = smallest in the right subtree = ${sv}.` })
    cur.v = sv
    if (sp === cur) sp.r = s.r; else sp.l = s.r
    F.push({ v: treeSvg(clone(root), { [id]: 'n-new' }), say: `Copy ${sv} into the node and delete the successor's old node (it has at most a right child).`, row: [`del ${v}`, 'two children', `replaced by successor ${sv}`] })
  } else {
    const ch = cur.l || cur.r, id = cur.id
    F.push({ v: treeSvg(clone(root), { [id]: 'n-cmp' }), say: `Delete ${v}: ${ch ? `one child (case 2) → link its parent directly to ${ch.v}` : 'leaf node (case 1) → just remove it'}.` })
    setChild(ch)
    F.push({ v: treeSvg(clone(root)), say: `Deleted ${v}.`, row: [`del ${v}`, ch ? 'one child' : 'leaf', 'removed'] })
  }
  return root
}
function fromLevel(s) {
  NID = 0; const t = toks(s); if (!t.length || /^null$/i.test(t[0])) return null
  const root = node(val(t[0])), q = [root]; let i = 1
  while (q.length && i < t.length) {
    const n = q.shift()
    for (const side of ['l', 'r']) { if (i >= t.length) break; const x = t[i++]; if (!/^(null|-|x|_)$/i.test(x)) { n[side] = node(val(x)); q.push(n[side]) } }
  }
  return root
}
function traverse(p) {
  let root
  if (p.data) { NID = 0; root = null; for (const v of toks(p.data).map(val)) root = bstInsert(root, v, [], true) } else root = fromLevel(p.level)
  const F = [], which = p.order && p.order !== 'all' ? [p.order] : ['pre', 'in', 'post', 'level']
  const name = { pre: 'Pre-order (Root, Left, Right)', in: 'In-order (Left, Root, Right)', post: 'Post-order (Left, Right, Root)', level: 'Level-order (breadth first)' }
  F.push({ v: treeSvg(root), say: 'The tree. Watch each traversal visit the nodes; the visit number is shown next to each node.' })
  for (const o of which) {
    const seq = []
    const visit = (n) => seq.push(n)
    const rec = (n) => { if (!n) return; if (o === 'pre') visit(n); rec(n.l); if (o === 'in') visit(n); rec(n.r); if (o === 'post') visit(n) }
    if (o === 'level') { const q = root ? [root] : []; while (q.length) { const n = q.shift(); visit(n); if (n.l) q.push(n.l); if (n.r) q.push(n.r) } } else rec(root)
    seq.forEach((n, k) => {
      const marks = {}, lab = {}
      seq.slice(0, k + 1).forEach((m, j) => { marks[m.id] = j === k ? 'n-new' : 'n-done'; lab[m.id] = j + 1 })
      F.push({ v: treeSvg(root, marks, lab), say: `${name[o]}: visit ${n.v} → ${seq.slice(0, k + 1).map((m) => m.v).join(', ')}`, row: k === seq.length - 1 ? [name[o], seq.map((m) => m.v).join(', ')] : undefined })
    })
  }
  return { head: ['Traversal', 'Order'], frames: F }
}
// AVL
const ht = (n) => (n ? 1 + Math.max(ht(n.l), ht(n.r)) : 0)
const bfOf = (n) => ht(n.l) - ht(n.r)
const bfLabels = (root) => { const L = {}; (function w(n) { if (n) { L[n.id] = (bfOf(n) > 0 ? '+' : '') + bfOf(n); w(n.l); w(n.r) } })(root); return L }
function rotR(z) { const y = z.l; z.l = y.r; y.r = z; return y }
function rotL(z) { const y = z.r; z.r = y.l; y.l = z; return y }
function avl(p) {
  NID = 0; const F = []; let root = null
  const data = toks(p.data).map(val)
  F.push({ v: '<p class="muted">(empty tree)</p>', say: `AVL insert ${data.join(', ')}. After every insert, check balance factors BF = height(left) − height(right); if any BF is +2 or −2, rotate. Labels show BF.` })
  for (const v of data) {
    root = bstInsert(root, v, [], true)
    // path from root to v
    const path = []; let c = root; while (c) { path.push(c); const o = ord(v, c.v); if (o === 0) break; c = o < 0 ? c.l : c.r }
    const vid = path.at(-1).id
    let z = null, zi = -1
    for (let i = path.length - 1; i >= 0; i--) if (Math.abs(bfOf(path[i])) > 1) { z = path[i]; zi = i; break }
    if (!z) { F.push({ v: treeSvg(clone(root), { [vid]: 'n-new' }, bfLabels(root)), say: `Insert ${v}: all balance factors are −1, 0 or +1 → balanced, no rotation.`, row: [v, '—', 'balanced'] }); continue }
    F.push({ v: treeSvg(clone(root), { [vid]: 'n-new', [z.id]: 'n-bad' }, bfLabels(root)), say: `Insert ${v}: node ${z.v} has BF = ${bfOf(z) > 0 ? '+' : ''}${bfOf(z)} → unbalanced. Nearest unbalanced ancestor of the new node is ${z.v}.` })
    let kind, sub
    if (bfOf(z) > 1) { if (ord(v, z.l.v) < 0) { kind = 'LL'; sub = rotR(z) } else { kind = 'LR'; z.l = rotL(z.l); sub = rotR(z) } }
    else { if (ord(v, z.r.v) > 0) { kind = 'RR'; sub = rotL(z) } else { kind = 'RL'; z.r = rotR(z.r); sub = rotL(z) } }
    if (zi === 0) root = sub; else { const par = path[zi - 1]; if (par.l === z) par.l = sub; else par.r = sub }
    const how = { LL: `right rotation at ${z.v}`, RR: `left rotation at ${z.v}`, LR: 'left rotation at the left child, then right rotation at ' + z.v, RL: 'right rotation at the right child, then left rotation at ' + z.v }[kind]
    F.push({ v: treeSvg(clone(root), { [sub.id]: 'n-new' }, bfLabels(root)), say: `${kind} case (new node went ${kind[0] === 'L' ? 'left' : 'right'} then ${kind[1] === 'L' ? 'left' : 'right'} of ${z.v}) → ${how}. ${sub.v} is the new subtree root; the tree is balanced again.`, row: [v, z.v, `${kind} → ${how}`] })
  }
  return { head: ['Insert', 'Unbalanced node', 'Rotation'], frames: F }
}
// heap
function heapTree(a, mark = {}) {
  NID = 0; if (!a.length) return '<p class="muted">(empty)</p>'
  const ns = a.map((v) => node(v))
  ns.forEach((n, i) => { n.l = ns[2 * i + 1] || null; n.r = ns[2 * i + 2] || null })
  const m = {}; for (const [i, c] of Object.entries(mark)) if (ns[i]) m[ns[i].id] = c
  return treeSvg(ns[0], m)
}
function heap(p) {
  const max = (p.kind || 'max') !== 'min', better = (x, y) => (max ? x > y : x < y), a = [], F = []
  const view = (m = {}, sorted = []) => `${heapTree(a, Object.fromEntries(Object.entries(m).map(([k, v]) => [k, v === 'c-key' ? 'n-new' : v === 'c-cmp' ? 'n-cmp' : 'n-path'])))}${cells([...a, ...sorted], { ...m, ...Object.fromEntries(sorted.map((_, i) => [a.length + i, 'c-done'])) }, {}, { base: 1, bars: false })}`
  F.push({ v: view(), say: `Build a ${max ? 'max' : 'min'}-heap by inserting one by one: put the new item at the end, then swap it up while it is ${max ? 'larger' : 'smaller'} than its parent. Array index i has children 2i, 2i+1 (1-based).` })
  for (const x of nums(p.data)) {
    a.push(x); let i = a.length - 1
    F.push({ v: view({ [i]: 'c-key' }), say: `Insert ${x} at position ${i + 1}.` })
    while (i > 0) {
      const par = (i - 1) >> 1
      if (better(a[i], a[par])) { [a[i], a[par]] = [a[par], a[i]]; F.push({ v: view({ [par]: 'c-key', [i]: 'c-cmp' }), say: `${a[par]} ${max ? '>' : '<'} parent ${a[i]} → swap up.` }); i = par } else break
    }
    F.push({ v: view({ [i]: 'c-key' }), say: `${x} settled. Heap: ${a.join(', ')}`, row: [`insert ${x}`, a.join(' '), ''] })
  }
  if (p.sort !== '0') {
    const sorted = []
    F.push({ v: view(), say: `Heap sort: repeatedly swap the root (${max ? 'largest' : 'smallest'}) with the last element, shrink the heap by one and re-heapify (sift down).` })
    while (a.length > 1) {
      [a[0], a[a.length - 1]] = [a[a.length - 1], a[0]]; sorted.unshift(a.pop())
      F.push({ v: view({ 0: 'c-cmp' }, sorted), say: `Root ${sorted[0]} moved to the sorted part. New root ${a[0]}, sift it down.` })
      let i = 0
      while (true) {
        const l = 2 * i + 1, r = l + 1; let b = i
        if (l < a.length && better(a[l], a[b])) b = l
        if (r < a.length && better(a[r], a[b])) b = r
        if (b === i) break
        [a[i], a[b]] = [a[b], a[i]]; F.push({ v: view({ [b]: 'c-cmp', [i]: 'c-key' }, sorted), say: `Swap ${a[b]} with the ${max ? 'larger' : 'smaller'} child ${a[i]}.` }); i = b
      }
      F.push({ v: view({}, sorted), say: `Heap: ${a.join(', ')} | sorted: ${sorted.join(', ')}`, row: [`delete ${sorted[0]}`, a.join(' '), sorted.join(' ')] })
    }
    sorted.unshift(...a); a.length = 0
    F.push({ v: view({}, sorted), say: `Heap sort result (${max ? 'ascending' : 'descending'}): ${sorted.join(', ')}. O(n log n) always, in place.` })
  }
  return { head: ['Step', 'Heap array', 'Sorted part'], frames: F }
}

// ───────── graphs ─────────
const PRESET = { // positions for the past-paper graph
  '1,2,3,4,5,6,7,8': { 1: [200, 30], 2: [110, 105], 3: [290, 105], 4: [50, 185], 5: [150, 185], 6: [250, 185], 7: [350, 185], 8: [200, 255] },
}
function parseGraph(p) {
  const directed = p.directed === '1' || /->/.test(p.edges || '')
  const E = [], V = new Set()
  for (const t of toks(p.edges)) {
    const m = t.match(/^([^-:>]+)-?>?-?([^:]+?)(?::(-?\d+(?:\.\d+)?))?$/) || t.match(/^(.+?)-(.+?)(?::(.+))?$/)
    if (!m) continue
    const [, a, b, w] = m; V.add(a); V.add(b); E.push({ a, b, w: w === undefined ? 1 : +w, weighted: w !== undefined })
  }
  const vs = [...V].sort((x, y) => ord(val(x), val(y)))
  const adj = Object.fromEntries(vs.map((v) => [v, []]))
  for (const e of E) { adj[e.a].push({ to: e.b, w: e.w }); if (!directed) adj[e.b].push({ to: e.a, w: e.w }) }
  for (const v of vs) adj[v].sort((x, y) => ord(val(x.to), val(y.to)))
  const key = vs.join(','), pre = PRESET[key]
  const pos = {}
  if (pre) vs.forEach((v) => { pos[v] = pre[v] })
  else Object.assign(pos, treeLayout(vs, E, p.start && adj[p.start] ? p.start : vs[0]))
  return { vs, E, adj, directed, pos, weighted: E.some((e) => e.weighted) }
}
// Layered ("tree-like") layout: levels by BFS from the start vertex (edges taken both ways), then
// each level is ordered by the average position of its neighbours a few times to remove crossings.
function treeLayout(vs, E, start) {
  const nb = Object.fromEntries(vs.map((v) => [v, new Set()]))
  for (const e of E) if (e.a !== e.b) { nb[e.a].add(e.b); nb[e.b].add(e.a) }
  const lvl = {}, L = []
  for (const root of [start, ...vs]) {
    if (lvl[root] !== undefined) continue
    const base = L.length; lvl[root] = base; const q = [root]
    while (q.length) { const v = q.shift(); (L[lvl[v]] ??= []).push(v); for (const w of [...nb[v]].sort((x, y) => ord(val(x), val(y)))) if (lvl[w] === undefined) { lvl[w] = lvl[v] + 1; q.push(w) } }
  }
  const ix = {}, idx = () => L.forEach((row) => row.forEach((v, i) => { ix[v] = (i + 0.5) / row.length }))
  idx()
  const bary = (v, d) => { const ns = [...nb[v]].filter((w) => lvl[w] === lvl[v] + d); return ns.length ? ns.reduce((s, w) => s + ix[w], 0) / ns.length : ix[v] }
  const cross = () => { let n = 0; const es = E.filter((e) => lvl[e.a] !== lvl[e.b]).map((e) => (lvl[e.a] < lvl[e.b] ? [ix[e.a], ix[e.b], lvl[e.a]] : [ix[e.b], ix[e.a], lvl[e.b]]))
    for (let i = 0; i < es.length; i++) for (let j = i + 1; j < es.length; j++) if (es[i][2] === es[j][2] && (es[i][0] - es[j][0]) * (es[i][1] - es[j][1]) < 0) n++; return n }
  let best = L.map((r) => [...r]), bc = cross()
  for (let it = 0; it < 8 && bc; it++) {
    for (let k = 1; k < L.length; k++) { const b = Object.fromEntries(L[k].map((v) => [v, bary(v, -1)])); L[k].sort((x, y) => b[x] - b[y]); idx() }
    for (let k = L.length - 2; k >= 0; k--) { const b = Object.fromEntries(L[k].map((v) => [v, bary(v, 1)])); L[k].sort((x, y) => b[x] - b[y]); idx() }
    const c = cross(); if (c < bc) { bc = c; best = L.map((r) => [...r]) }
  }
  const pos = {}, H = best.length, gap = Math.min(85, 250 / Math.max(1, H - 1))
  best.forEach((row, k) => row.forEach((v, i) => { pos[v] = [Math.round(28 + (344 * (i + 0.5)) / row.length), Math.round(H === 1 ? 145 : 145 - (gap * (H - 1)) / 2 + gap * k)] }))
  return pos
}
const segNear = ([px, py], [x1, y1], [x2, y2]) => { const dx = x2 - x1, dy = y2 - y1, t = ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy || 1); return t > 0.05 && t < 0.95 && Math.hypot(x1 + t * dx - px, y1 + t * dy - py) < 20 }
function graphSvg(G, { vmark = {}, emark = {}, vlabel = {} } = {}) {
  const ek = (a, b) => (G.directed ? `${a}>${b}` : [a, b].sort().join('~'))
  const mk = (id, cls = '') => `<marker id="${id}" class="${cls}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z"/></marker>`
  let s = `<svg class="sv-graph" viewBox="0 0 400 290"><defs>${mk('ah')}${mk('ah-on', 'm-on')}${mk('ah-bad', 'm-bad')}</defs>`
  for (const e of G.E) {
    const [x1, y1] = G.pos[e.a], [x2, y2] = G.pos[e.b], d = Math.hypot(x2 - x1, y2 - y1) || 1, r = 17
    const k = ek(e.a, e.b), cls = emark[k] || '', mid = cls === 'e-on' ? 'ah-on' : cls === 'e-bad' ? 'ah-bad' : 'ah'
    if (e.a === e.b) { s += `<circle cx="${x1}" cy="${y1 - 24}" r="12" class="eg ${cls}" fill="none"/>`; continue }
    const blocked = G.vs.some((v) => v !== e.a && v !== e.b && segNear(G.pos[v], [x1, y1], [x2, y2]))
    if (blocked) { // bend around the vertex in the way
      const nx = -(y2 - y1) / d, ny = (x2 - x1) / d, bend = 0.28 * d * (ny > 0 ? -1 : 1), cx = (x1 + x2) / 2 + nx * bend, cy = (y1 + y2) / 2 + ny * bend
      const u1 = Math.hypot(cx - x1, cy - y1) || 1, u2 = Math.hypot(cx - x2, cy - y2) || 1
      s += `<path class="eg ${cls}" fill="none" d="M${x1 + ((cx - x1) * r) / u1} ${y1 + ((cy - y1) * r) / u1}Q${cx} ${cy} ${x2 + ((cx - x2) * r) / u2} ${y2 + ((cy - y2) * r) / u2}" ${G.directed ? `marker-end="url(#${mid})"` : ''}/>`
      if (G.weighted) s += `<text class="ew" x="${(x1 + x2) / 4 + cx / 2 + 4}" y="${(y1 + y2) / 4 + cy / 2 - 4}">${e.w}</text>`
      continue
    }
    s += `<line class="eg ${cls}" x1="${x1 + ((x2 - x1) * r) / d}" y1="${y1 + ((y2 - y1) * r) / d}" x2="${x2 - ((x2 - x1) * r) / d}" y2="${y2 - ((y2 - y1) * r) / d}" ${G.directed ? `marker-end="url(#${mid})"` : ''}/>`
    if (G.weighted) s += `<text class="ew" x="${(x1 + x2) / 2 + 4}" y="${(y1 + y2) / 2 - 4}">${e.w}</text>`
  }
  for (const v of G.vs) { const [x, y] = G.pos[v]; s += `<g class="tn ${vmark[v] || ''}"><circle cx="${x}" cy="${y}" r="17"/><text x="${x}" y="${y}">${esc(v)}</text>${vlabel[v] !== undefined ? `<text class="lbl" x="${x + 19}" y="${y - 14}">${esc(vlabel[v])}</text>` : ''}</g>` }
  return s + '</svg>'
}
const ekey = (G, a, b) => (G.directed ? `${a}>${b}` : [a, b].sort().join('~'))
function graph(p) {
  const G = parseGraph(p), algo = p.algo || 'bfs', F = [], start = p.start && G.adj[p.start] ? p.start : G.vs[0]
  if (!G.vs.length) return { head: [], frames: [{ v: '<p>Enter edges like 1-2, 1-3 or A-B:4</p>', say: 'No graph.' }] }
  if (algo === 'repr') {
    const mat = G.vs.map((a) => G.vs.map((b) => G.E.filter((e) => (e.a === a && e.b === b) || (!G.directed && e.a === b && e.b === a)).reduce((s, e) => (G.weighted ? e.w : s + 1), 0)))
    const tbl = `<table class="sv-mat"><tr><th></th>${G.vs.map((v) => `<th>${esc(v)}</th>`).join('')}</tr>${G.vs.map((a, i) => `<tr><th>${esc(a)}</th>${mat[i].map((x) => `<td class="${x ? 'on' : ''}">${x}</td>`).join('')}</tr>`).join('')}</table>`
    const lst = `<div class="sv-adj">${G.vs.map((v) => `<div><b>${esc(v)}</b> → ${G.adj[v].map((n) => esc(n.to) + (G.weighted ? `(${n.w})` : '')).join(' → ') || '<em>NULL</em>'}</div>`).join('')}</div>`
    F.push({ v: graphSvg(G), say: `${G.directed ? 'Directed' : 'Undirected'} graph with ${G.vs.length} vertices and ${G.E.length} edges.` })
    F.push({ v: `<div class="sv-two"><div><div class="eyebrow">Adjacency matrix</div>${tbl}</div><div><div class="eyebrow">Adjacency list</div>${lst}</div></div>`, say: `Matrix: A[i][j] = ${G.weighted ? 'weight' : '1'} if there is an edge i→j, else 0. ${G.directed ? '' : 'Undirected → the matrix is symmetric. '}Space O(V²) for the matrix, O(V+E) for the list.` })
    F.push({ v: G.vs.map((v) => `<span class="chip">${esc(v)}: in ${G.E.filter((e) => e.b === v || (!G.directed && e.a === v)).length}${G.directed ? `, out ${G.E.filter((e) => e.a === v).length}` : ''}</span>`).join(' '), say: G.directed ? 'In-degree = edges coming in; out-degree = edges going out.' : 'Degree = number of edges at the vertex (a loop counts twice).' })
    return { head: [], frames: F }
  }
  if (algo === 'bfs' || algo === 'dfs') {
    const seen = new Set([start]), out = [start], tree = {}
    const vm = () => Object.fromEntries(G.vs.map((v) => [v, out.includes(v) ? 'n-done' : seen.has(v) ? 'n-path' : '']))
    const lab = () => Object.fromEntries(out.map((v, i) => [v, i + 1]))
    if (algo === 'bfs') {
      const q = [start]
      F.push({ v: graphSvg(G, { vmark: { [start]: 'n-new' } }), say: `BFS from ${start}: mark it visited and put it in the QUEUE. Neighbours are taken in increasing order.`, row: ['init', '—', q.join(' '), out.join(' ')] })
      while (q.length) {
        const u = q.shift(), added = []
        for (const { to } of G.adj[u]) if (!seen.has(to)) { seen.add(to); q.push(to); out.push(to); added.push(to); tree[ekey(G, u, to)] = 'e-on' }
        F.push({ v: graphSvg(G, { vmark: { ...vm(), [u]: 'n-new' }, emark: { ...tree }, vlabel: lab() }), say: `Dequeue ${u}. ${added.length ? `Unvisited neighbours ${added.join(', ')} → visit and enqueue (tree edges ${added.map((x) => u + '–' + x).join(', ')}).` : 'No unvisited neighbours.'}`, row: [u, added.join(', ') || '—', q.join(' ') || '∅', out.join(' ')] })
      }
      F.push({ v: graphSvg(G, { vmark: vm(), emark: tree, vlabel: lab() }), say: `BFS order: ${out.join(', ')}. The highlighted edges form the BFS spanning tree (${G.vs.length - 1 >= 0 ? Object.keys(tree).length : 0} edges = V−1).` })
      return { head: ['Dequeued', 'Visited now', 'Queue', 'BFS order so far'], frames: F }
    }
    const st = [start]
    F.push({ v: graphSvg(G, { vmark: { [start]: 'n-new' } }), say: `DFS from ${start}: go as deep as possible, taking the smallest unvisited neighbour; when stuck, backtrack (the STACK holds the path).`, row: ['visit ' + start, st.join(' '), out.join(' ')] })
    while (st.length) {
      const u = st.at(-1), nx = G.adj[u].find((n) => !seen.has(n.to))
      if (nx) {
        seen.add(nx.to); out.push(nx.to); st.push(nx.to); tree[ekey(G, u, nx.to)] = 'e-on'
        F.push({ v: graphSvg(G, { vmark: { ...vm(), [nx.to]: 'n-new' }, emark: { ...tree }, vlabel: lab() }), say: `From ${u}, smallest unvisited neighbour is ${nx.to} → visit it (tree edge ${u}–${nx.to}), push.`, row: ['visit ' + nx.to, st.join(' '), out.join(' ')] })
      } else {
        st.pop()
        F.push({ v: graphSvg(G, { vmark: { ...vm(), ...(st.length ? { [st.at(-1)]: 'n-cmp' } : {}) }, emark: { ...tree }, vlabel: lab() }), say: `${u} has no unvisited neighbours → backtrack${st.length ? ' to ' + st.at(-1) : ''}.`, row: ['backtrack ' + u, st.join(' ') || '∅', out.join(' ')] })
      }
    }
    F.push({ v: graphSvg(G, { vmark: vm(), emark: tree, vlabel: lab() }), say: `DFS order: ${out.join(', ')}. Highlighted edges = DFS spanning tree.` })
    return { head: ['Action', 'Stack', 'DFS order so far'], frames: F }
  }
  if (algo === 'dijkstra') {
    const D = Object.fromEntries(G.vs.map((v) => [v, Infinity])), P = {}, done = new Set(); D[start] = 0
    const fmt = (v) => (D[v] === Infinity ? '∞' : D[v] + (P[v] ? ` (${P[v]})` : ''))
    const tree = () => Object.fromEntries(Object.entries(P).map(([v, u]) => [ekey(G, u, v), 'e-on']))
    F.push({ v: graphSvg(G, { vmark: { [start]: 'n-new' }, vlabel: Object.fromEntries(G.vs.map((v) => [v, D[v] === Infinity ? '∞' : D[v]])) }), say: `Dijkstra from ${start}: dist[${start}] = 0, all others ∞. Repeatedly pick the unvisited vertex with the smallest distance and relax its edges.`, row: ['init', '—', ...G.vs.map(fmt)] })
    for (let k = 0; k < G.vs.length; k++) {
      const u = G.vs.filter((v) => !done.has(v)).sort((a, b) => D[a] - D[b])[0]
      if (u === undefined || D[u] === Infinity) break
      done.add(u); const ch = []
      for (const { to, w } of G.adj[u]) if (!done.has(to) && D[u] + w < D[to]) { D[to] = D[u] + w; P[to] = u; ch.push(`${to}: ${D[to]}`) }
      F.push({ v: graphSvg(G, { vmark: Object.fromEntries(G.vs.map((v) => [v, v === u ? 'n-new' : done.has(v) ? 'n-done' : ''])), emark: tree(), vlabel: Object.fromEntries(G.vs.map((v) => [v, D[v] === Infinity ? '∞' : D[v]])) }), say: `Pick ${u} (dist ${D[u]}). ${ch.length ? 'Relax: ' + ch.join(', ') + '.' : 'No distance improves.'}`, row: [k + 1, u, ...G.vs.map((v) => (done.has(v) && v !== u ? '✓' : fmt(v)))] })
    }
    const path = (v) => { const pth = [v]; while (P[pth[0]]) pth.unshift(P[pth[0]]); return pth.join('→') }
    F.push({ v: graphSvg(G, { vmark: Object.fromEntries(G.vs.map((v) => [v, 'n-done'])), emark: tree(), vlabel: Object.fromEntries(G.vs.map((v) => [v, D[v] === Infinity ? '∞' : D[v]])) }), say: 'Shortest paths: ' + G.vs.map((v) => `${v} = ${D[v] === Infinity ? '∞' : D[v]} via ${path(v)}`).join('; ') })
    return { head: ['Step', 'Picked', ...G.vs.map((v) => 'd(' + v + ')')], frames: F }
  }
  if (algo === 'prim' || algo === 'kruskal') {
    const T = {}; let tot = 0
    if (algo === 'prim') {
      const inT = new Set([start])
      F.push({ v: graphSvg(G, { vmark: { [start]: 'n-new' } }), say: `Prim from ${start}: grow one tree; each step add the cheapest edge joining a tree vertex to a non-tree vertex.` })
      while (inT.size < G.vs.length) {
        let best = null
        for (const e of G.E) { const a = inT.has(e.a), b = inT.has(e.b); if (a !== b && (!best || e.w < best.w)) best = e }
        if (!best) break
        const nv = inT.has(best.a) ? best.b : best.a; inT.add(nv); T[ekey(G, best.a, best.b)] = 'e-on'; tot += best.w
        F.push({ v: graphSvg(G, { vmark: Object.fromEntries([...inT].map((v) => [v, v === nv ? 'n-new' : 'n-done'])), emark: { ...T } }), say: `Cheapest edge leaving the tree: ${best.a}–${best.b} (${best.w}). Add ${nv}. Total = ${tot}.`, row: [inT.size - 1, `${best.a}–${best.b}`, best.w, tot] })
      }
    } else {
      const par = Object.fromEntries(G.vs.map((v) => [v, v])), find = (x) => (par[x] === x ? x : (par[x] = find(par[x])))
      const sorted = [...G.E].sort((x, y) => x.w - y.w)
      F.push({ v: graphSvg(G), say: `Kruskal: sort edges by weight (${sorted.map((e) => `${e.a}${e.b}:${e.w}`).join(', ')}); take each edge unless it makes a cycle.` })
      let n = 0
      for (const e of sorted) {
        if (n === G.vs.length - 1) break
        const ra = find(e.a), rb = find(e.b), ok = ra !== rb
        if (ok) { par[ra] = rb; T[ekey(G, e.a, e.b)] = 'e-on'; tot += e.w; n++ }
        F.push({ v: graphSvg(G, { emark: { ...T, ...(ok ? {} : { [ekey(G, e.a, e.b)]: 'e-bad' }) } }), say: `${e.a}–${e.b} (${e.w}): ${ok ? `accept. Total = ${tot}.` : 'both ends already connected → would form a cycle, reject.'}`, row: [`${e.a}–${e.b}`, e.w, ok ? 'Accept' : 'Reject (cycle)', tot] })
      }
    }
    F.push({ v: graphSvg(G, { emark: T, vmark: Object.fromEntries(G.vs.map((v) => [v, 'n-done'])) }), say: `Minimum spanning tree: ${Object.keys(T).length} edges (V−1), total weight ${tot}.` })
    return { head: algo === 'prim' ? ['Step', 'Edge', 'Weight', 'Total'] : ['Edge', 'Weight', 'Decision', 'Total'], frames: F }
  }
  if (algo === 'warshall') {
    const n = G.vs.length, ix = Object.fromEntries(G.vs.map((v, i) => [v, i]))
    const P = G.vs.map(() => G.vs.map(() => 0))
    for (const e of G.E) { P[ix[e.a]][ix[e.b]] = 1; if (!G.directed) P[ix[e.b]][ix[e.a]] = 1 }
    const mt = (M, ch = new Set(), k = -1) => `<table class="sv-mat"><tr><th></th>${G.vs.map((v, j) => `<th class="${j === k ? 'k' : ''}">${esc(v)}</th>`).join('')}</tr>${M.map((r, i) => `<tr><th class="${i === k ? 'k' : ''}">${esc(G.vs[i])}</th>${r.map((x, j) => `<td class="${ch.has(i + ',' + j) ? 'new' : x ? 'on' : ''}">${x}</td>`).join('')}</tr>`).join('')}</table>`
    F.push({ v: `<div class="sv-two"><div>${graphSvg(G)}</div><div><div class="eyebrow">P₀ = adjacency matrix</div>${mt(P)}</div></div>`, say: "Warshall: P_k[i][j] = P_{k−1}[i][j] OR (P_{k−1}[i][k] AND P_{k−1}[k][j]) — is there a path from i to j using only vertices 1..k in between?" })
    for (let k = 0; k < n; k++) {
      const ch = new Set()
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (!P[i][j] && P[i][k] && P[k][j]) ch.add(i + ',' + j)
      for (const c of ch) { const [i, j] = c.split(',').map(Number); P[i][j] = 1 }
      F.push({ v: `<div><div class="eyebrow">P${k + 1} (via ${esc(G.vs[k])})</div>${mt(P, ch, k)}</div>`, say: ch.size ? `Through ${G.vs[k]}: new paths ${[...ch].map((c) => { const [i, j] = c.split(','); return G.vs[i] + '→' + G.vs[j] }).join(', ')}.` : `Through ${G.vs[k]}: no new paths.`, row: [`P${k + 1}`, G.vs[k], ch.size ? [...ch].map((c) => { const [i, j] = c.split(','); return G.vs[i] + '→' + G.vs[j] }).join(', ') : '—'] })
    }
    F.push({ v: mt(P), say: `Final path matrix P = P${n}. P[i][j] = 1 means j is reachable from i.` })
    return { head: ['Matrix', 'Through vertex', 'New 1s'], frames: F }
  }
  return { head: [], frames: [{ v: '', say: 'Unknown algorithm' }] }
}

// ───────── registry ─────────
export const SIMS = {
  sort: { title: 'Sorting', inputs: [{ k: 'algo', label: 'Algorithm', def: 'bubble', opts: ['bubble', 'selection', 'insertion', 'quick', 'merge'] }, { k: 'data', label: 'Array', def: '44, 33, 11, 55, 77, 90, 40, 80, 70' }],
    presets: [
      { label: 'PYQ array', q: { algo: 'bubble', data: '67, 44, 82, 17, 20' } },
      { label: 'Already sorted (best)', q: { algo: 'insertion', data: '10, 20, 30, 40, 50' } },
      { label: 'Reverse sorted (worst)', q: { algo: 'bubble', data: '50, 40, 30, 20, 10' } },
      { label: 'Quick sort', q: { algo: 'quick', data: '44, 33, 11, 55, 77, 90, 40, 80, 70' } },
      { label: 'Merge sort', q: { algo: 'merge', data: '11, 6, 21, 16, 31, 26, 41, 36' } },
    ],
    build: (p) => (SORTS[p.algo] || bubble)(nums(p.data).slice(0, 16)) },
  search: { title: 'Searching', inputs: [{ k: 'algo', label: 'Algorithm', def: 'binary', opts: ['binary', 'linear'] }, { k: 'data', label: 'DATA', def: '11, 22, 30, 33, 40, 44, 55, 60, 66, 77, 80, 88, 99' }, { k: 'item', label: 'ITEM', def: '11' }],
    presets: [
      { label: 'Binary · found (11)', q: { algo: 'binary', data: '11, 22, 30, 33, 40, 44, 55, 60, 66, 77, 80, 88, 99', item: '11' } },
      { label: 'Binary · found (80)', q: { algo: 'binary', data: '11, 22, 30, 33, 40, 44, 55, 60, 66, 77, 80, 88, 99', item: '80' } },
      { label: 'Binary · not found (85)', q: { algo: 'binary', data: '11, 22, 30, 33, 40, 44, 55, 60, 66, 77, 80, 88, 99', item: '85' } },
      { label: 'Linear · found (30)', q: { algo: 'linear', data: '10, 25, 30, 45, 50', item: '30' } },
      { label: 'Linear · not found (35)', q: { algo: 'linear', data: '10, 25, 30, 45, 50', item: '35' } },
    ],
    build: (p) => (p.algo === 'linear' ? linear(nums(p.data), +p.item) : binary(nums(p.data), +p.item, p.base === '0' ? 0 : 1)) },
  address: { title: '2-D array address', inputs: [{ k: 'M', label: 'Rows M', def: '25' }, { k: 'N', label: 'Cols N', def: '4' }, { k: 'base', label: 'Base', def: '220' }, { k: 'w', label: 'w (bytes)', def: '4' }, { k: 'J', label: 'J (row)', def: '4' }, { k: 'K', label: 'K (col)', def: '2' }],
    build: address },
  expr: { title: 'Infix / postfix / prefix', inputs: [{ k: 'mode', label: 'Convert', def: 'postfix', opts: ['postfix', 'prefix', 'eval'] }, { k: 'e', label: 'Expression', def: 'A+B*(Z/D)/E-F*(G-S)' }],
    presets: [
      { label: 'Infix → postfix', q: { mode: 'postfix', e: 'A+B*(Z/D)/E-F*(G-S)' } },
      { label: 'Infix → prefix', q: { mode: 'prefix', e: 'M/N-O+P*Q-M*O' } },
      { label: 'Evaluate postfix', q: { mode: 'eval', e: '562+*84/-' } },
    ],
    build: expr },
  stack: { title: 'Stack', inputs: [{ k: 'size', label: 'MAXSTK', def: '4' }, { k: 'ops', label: 'Operations', def: 'push:10, push:20, push:30, pop, push:40, push:50, push:60, pop, pop, pop, pop, pop' }],
    presets: [
      { label: 'Push & pop', q: { size: '5', ops: 'push:10, push:20, push:30, pop, push:40' } },
      { label: 'Overflow & underflow', q: { size: '3', ops: 'push:10, push:20, push:30, push:40, pop, pop, pop, pop' } },
    ],
    build: stack },
  queue: { title: 'Queue', inputs: [{ k: 'kind', label: 'Type', def: 'linear', opts: ['linear', 'circular', 'deque'] }, { k: 'size', label: 'Size N', def: '5' }, { k: 'ops', label: 'Operations', def: 'enq:10, enq:20, enq:30, deq, deq, enq:40, enq:50, enq:60' }],
    presets: [
      { label: 'Linear (normal)', q: { kind: 'linear', size: '5', ops: 'enq:10, enq:20, enq:30, deq, enq:40' } },
      { label: 'Linear (false overflow)', q: { kind: 'linear', size: '4', ops: 'enq:10, enq:20, enq:30, enq:40, deq, deq, enq:50' } },
      { label: 'Linear (underflow)', q: { kind: 'linear', size: '4', ops: 'enq:10, deq, deq' } },
      { label: 'Circular (wrap-around)', q: { kind: 'circular', size: '5', ops: 'enq:10, enq:20, enq:30, enq:40, deq, deq, enq:50, enq:60' } },
      { label: 'Circular (overflow)', q: { kind: 'circular', size: '4', ops: 'enq:10, enq:20, enq:30, enq:40, deq, enq:50, enq:60' } },
      { label: 'Deque', q: { kind: 'deque', size: '5', ops: 'insr:10, insr:20, insf:5, delf, delr' } },
    ],
    build: queue },
  list: { title: 'Linked list', inputs: [{ k: 'kind', label: 'Type', def: 'singly', opts: ['singly', 'doubly', 'circular'] }, { k: 'init', label: 'Start with', def: '10, 20, 30' }, { k: 'ops', label: 'Operations', def: 'insbeg:5, insend:40, inspos:25@4, delbeg, del:30, search:40' }],
    presets: [
      { label: 'Search · found (30)', q: { kind: 'singly', init: '10, 20, 30, 40', ops: 'search:30' } },
      { label: 'Search · not found (25)', q: { kind: 'singly', init: '10, 20, 30, 40', ops: 'search:25' } },
      { label: 'Insert & delete', q: { kind: 'singly', init: '10, 20, 30', ops: 'insbeg:5, insend:40, inspos:25@3, delbeg, delend, del:20' } },
      { label: 'Not found & underflow', q: { kind: 'singly', init: '10, 20', ops: 'del:99, delbeg, delbeg, delbeg' } },
      { label: 'Doubly', q: { kind: 'doubly', init: '10, 20, 30', ops: 'insbeg:5, insend:40, del:20' } },
      { label: 'Circular', q: { kind: 'circular', init: '10, 20, 30', ops: 'insbeg:5, insend:40, delbeg' } },
    ],
    build: list },
  bst: { title: 'Binary search tree', inputs: [{ k: 'data', label: 'Insert', def: '64, 2, 44, 99, 108, 77, 55, 26, 13, 110, 98, 84' }, { k: 'del', label: 'Then delete', def: '' }],
    presets: [
      { label: 'Build (12 nodes)', q: { data: '64, 2, 44, 99, 108, 77, 55, 26, 13, 110, 98, 84', del: '' } },
      { label: 'Delete (found + not found)', q: { data: '10, 5, 15, 30, 17, 20, 50, 25', del: '15, 30, 99' } },
    ],
    build: bst },
  traverse: { title: 'Tree traversals', inputs: [{ k: 'level', label: 'Tree (level order, null = no child)', def: '1, 2, 3, 4, 5, 6, 7, 8, 9, 10, null, null, 11, null, 12' }, { k: 'order', label: 'Order', def: 'all', opts: ['all', 'pre', 'in', 'post', 'level'] }], build: traverse },
  avl: { title: 'AVL tree', inputs: [{ k: 'data', label: 'Insert', def: '64, 1, 44, 26, 13, 110, 98, 85' }], build: avl },
  heap: { title: 'Heap & heap sort', inputs: [{ k: 'kind', label: 'Heap', def: 'max', opts: ['max', 'min'] }, { k: 'data', label: 'Insert', def: '44, 30, 50, 22, 60, 55, 77, 55' }], build: heap },
  graph: { title: 'Graph algorithms', inputs: [{ k: 'algo', label: 'Algorithm', def: 'bfs', opts: ['repr', 'bfs', 'dfs', 'dijkstra', 'prim', 'kruskal', 'warshall'] }, { k: 'edges', label: 'Edges (1-2 or A-B:4)', def: '1-2, 1-3, 2-4, 2-5, 3-6, 3-7, 4-8, 5-8, 6-8, 7-8' }, { k: 'start', label: 'Start', def: '1' }, { k: 'directed', label: 'Directed', def: '0', opts: ['0', '1'] }], build: graph },
}
export const simParams = (name, given = {}) => Object.fromEntries((SIMS[name]?.inputs || []).map((i) => [i.k, given[i.k] ?? i.def]))
export function registerSims(more) { Object.assign(SIMS, more) }
export { cells, esc, nums, toks, slots, rng }
