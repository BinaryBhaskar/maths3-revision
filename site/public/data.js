// Static content for the Maths-III revision site. Edit freely: app.js reads everything from here.
const R = String.raw

// Readiness levels → fraction of a question's marks you can expect to collect.
export const LEVELS = [
  { id: 0, label: 'Not started', short: '—', f: 0 },
  { id: 1, label: 'Read it', short: 'Read', f: 0.3 },
  { id: 2, label: 'Solved a PYQ', short: 'PYQ', f: 0.7 },
  { id: 3, label: 'Can do it cold', short: 'Cold', f: 0.95 },
]

// hours = honest time to get from zero to "can do it cold".
export const TOPICS = [
  { id: 't-err', unit: 1, name: 'Errors & significant digits', hours: 0.75, notes: 'u1-measure', freq: 'Q1 every year · 2023-24 Q2(i)' },
  { id: 't-ls', unit: 1, name: 'Least squares (line, parabola, abˣ, plausible values)', hours: 1.25, notes: 'u1-ls', freq: 'Q2 in 3/3 papers' },
  { id: 't-mpv', unit: 1, name: 'Method of moments', hours: 0.5, notes: 'u1-mom', freq: '2025-26 Q2(B)' },
  { id: 't-bisrf', unit: 2, name: 'Bisection · Regula falsi · Secant', hours: 1, notes: 'u2-bis', freq: 'Q3 in 3/3 papers' },
  { id: 't-nr', unit: 2, name: 'Newton-Raphson · Iteration', hours: 0.75, notes: 'u2-nr', freq: 'Q8(A) 2024-25, 2025-26' },
  { id: 't-gj', unit: 2, name: 'Gauss elimination · Gauss-Jordan · Inverse', hours: 1, notes: 'u2-gj', freq: 'Q3 2023-24, 2025-26' },
  { id: 't-jgs', unit: 2, name: 'Jacobi · Gauss-Seidel', hours: 0.5, notes: 'u2-jgs', freq: 'CT-2 · Q1 diagonal dominance' },
  { id: 't-ops', unit: 3, name: 'Operators Δ ∇ E δ μ, factorial, Δ⁻¹', hours: 0.75, notes: 'u3-ops', freq: 'Q1 every year · CT-2 every year' },
  { id: 't-newton', unit: 3, name: 'Newton forward/backward · missing terms', hours: 1, notes: 'u3-newton', freq: 'Q4(A) 3/3 papers · CT-2' },
  { id: 't-lag', unit: 3, name: 'Lagrange · divided differences · inverse interp.', hours: 0.75, notes: 'u3-lag', freq: 'Q4(B)/Q7 every year · CT-2' },
  { id: 't-diff', unit: 4, name: 'Numerical derivatives · maxima/minima', hours: 1, notes: 'u4-diff', freq: 'Q5(A) 2024-25, 2025-26 · 2023-24 Q7' },
  { id: 't-int', unit: 4, name: 'Trapezoidal · Simpson · Weddle', hours: 0.75, notes: 'u4-int', freq: 'Q7/Q8 + Q1 every year' },
  { id: 't-de', unit: 4, name: 'Difference equations', hours: 1.5, notes: 'u4-de', freq: 'Q5 in 3/3 papers' },
  { id: 't-ode', unit: 5, name: 'Euler · Taylor · Runge-Kutta', hours: 1, notes: 'u5-tay', freq: 'Q8 + Q1(J) every year · CT-2' },
  { id: 't-lap', unit: 5, name: 'Laplace / Poisson (5-point)', hours: 1, notes: 'u5-lap', freq: 'Q6 in 3/3 papers · CT-2' },
  { id: 't-code', unit: 0, name: 'Programs in C & Python (Units 1–3)', hours: 1.5, notes: null, freq: 'New this year (sir said)' },
]

// Q1: 20 marks = 4 per unit, spread over that unit's topics.
export const Q1_SPLIT = {
  1: { 't-err': 0.5, 't-ls': 0.3, 't-mpv': 0.2 },
  2: { 't-bisrf': 0.4, 't-nr': 0.2, 't-gj': 0.2, 't-jgs': 0.2 },
  3: { 't-ops': 0.5, 't-newton': 0.2, 't-lag': 0.3 },
  4: { 't-int': 0.4, 't-diff': 0.2, 't-de': 0.4 },
  5: { 't-ode': 0.6, 't-lap': 0.4 },
}

// Section B: attempt any 5. Weights = what that slot has asked over 2023-26.
export const SLOTS = [
  { id: 'Q2', title: 'Curve fitting', w: { 't-ls': 0.5, 't-err': 0.25, 't-mpv': 0.25 } },
  { id: 'Q3', title: 'Roots + linear systems', w: { 't-bisrf': 0.5, 't-gj': 0.5 } },
  { id: 'Q4', title: 'Interpolation', w: { 't-newton': 0.5, 't-lag': 0.3, 't-ops': 0.2 } },
  { id: 'Q5', title: 'Max/min + difference eq.', w: { 't-diff': 0.5, 't-de': 0.5 } },
  { id: 'Q6', title: 'Laplace / Poisson', w: { 't-lap': 1 } },
  { id: 'Q7', title: 'Integration + interp.', w: { 't-int': 0.4, 't-lag': 0.3, 't-nr': 0.15, 't-diff': 0.15 } },
  { id: 'Q8', title: 'NR + ODE', w: { 't-nr': 0.4, 't-ode': 0.45, 't-int': 0.15 } },
  { id: 'Code', title: 'Program (C/Python)', w: { 't-code': 1 }, assumed: true },
]

// 2-day plan. Times are local (IST). `t` = topics the block raises.
export const PLAN = [
  { day: 1, id: 'd1-0', at: '15:00', end: '15:30', title: 'Start here: paper pattern + examiner tricks', t: [], go: '#revise/tricks' },
  { day: 1, id: 'd1-1', at: '15:30', end: '16:30', title: 'Laplace / Poisson: write equations, Liebmann, symmetry', t: ['t-lap'], go: '#notes/u5-lap' },
  { day: 1, id: 'd1-2', at: '16:30', end: '17:45', title: 'Euler · Taylor · RK4 + Newton-Raphson', t: ['t-ode', 't-nr'], go: '#notes/u5-tay' },
  { day: 1, id: 'd1-b1', at: '17:45', end: '18:00', title: 'Break', t: [], brk: true },
  { day: 1, id: 'd1-3', at: '18:00', end: '19:30', title: 'Least squares · errors · method of moments', t: ['t-ls', 't-err', 't-mpv'], go: '#notes/u1-ls' },
  { day: 1, id: 'd1-b2', at: '19:30', end: '20:15', title: 'Dinner', t: [], brk: true },
  { day: 1, id: 'd1-4', at: '20:15', end: '21:15', title: 'Integration: Trapezoidal / Simpson / Weddle', t: ['t-int'], go: '#notes/u4-int' },
  { day: 1, id: 'd1-5', at: '21:15', end: '22:30', title: 'Coding: bisection, NR, Gauss elimination in C', t: ['t-code', 't-bisrf'], go: '#code' },
  { day: 1, id: 'd1-6', at: '22:30', end: '23:00', title: 'Quick revision: Units 1, 2, 5 formula cards', t: [], go: '#revise' },
  { day: 2, id: 'd2-1', at: '08:00', end: '09:30', title: 'Operators + Newton fwd/bwd + Lagrange + divided diff.', t: ['t-ops', 't-newton', 't-lag'], go: '#notes/u3-ops' },
  { day: 2, id: 'd2-2', at: '09:30', end: '10:45', title: 'Root finding by hand + Gauss-Jordan / inverse + Gauss-Seidel', t: ['t-bisrf', 't-gj', 't-jgs'], go: '#notes/u2-bis' },
  { day: 2, id: 'd2-b1', at: '10:45', end: '11:00', title: 'Break', t: [], brk: true },
  { day: 2, id: 'd2-3', at: '11:00', end: '12:15', title: 'Coding: least squares + Newton/Lagrange in C & Python', t: ['t-code'], go: '#code' },
  { day: 2, id: 'd2-b2', at: '12:15', end: '13:15', title: 'Lunch', t: [], brk: true },
  { day: 2, id: 'd2-4', at: '13:15', end: '14:15', title: 'Numerical derivatives + maxima/minima from a table', t: ['t-diff'], go: '#notes/u4-diff' },
  { day: 2, id: 'd2-5', at: '14:15', end: '15:30', title: 'Difference equations (optional if behind)', t: ['t-de'], go: '#notes/u4-de' },
  { day: 2, id: 'd2-b3', at: '15:30', end: '15:45', title: 'Break', t: [], brk: true },
  { day: 2, id: 'd2-6', at: '15:45', end: '18:45', title: 'MOCK: 2025-26 paper, 3 hours, closed book', t: [], go: '#notes/pyq-2526' },
  { day: 2, id: 'd2-7', at: '18:45', end: '19:30', title: 'Review the mock with agy', t: [], ask: 'I just wrote the 2025-26 paper as a mock. Help me review it question by question; ask me what I wrote for each.' },
  { day: 2, id: 'd2-b4', at: '19:30', end: '20:15', title: 'Dinner', t: [], brk: true },
  { day: 2, id: 'd2-8', at: '20:15', end: '21:30', title: 'Final revision + write 3 programs from memory', t: ['t-code'], go: '#revise' },
  { day: 2, id: 'd2-9', at: '21:30', end: '22:00', title: 'Sleep. Seriously.', t: [], brk: true },
]

// Past-paper questions by topic (end-sem + CT-2). `ask` text is sent to agy.
export const PYQS = {
  't-err': [
    ['2023-24 Q1(i)', 'Explain inherent errors.'],
    ['2023-24 Q1(ii)', 'Round off 2.385 to two decimal places.'],
    ['2023-24 Q2(i)', 'u = 5xy²/z³: relative error at x=y=z=1 when each error is 0.001.'],
    ['2024-25 Q1(A,B)', 'Forward error analysis; condition of a numerical problem.'],
    ['2025-26 Q1(B)', 'z = a²b^{2/3}/(√c d³), errors 2%, 1.5%, 4%, 2.5%: % error in z.'],
  ],
  't-ls': [
    ['2023-24 Q2(ii)', 'Fit y = abˣ: x 2..6, y 8.3 15.4 33.1 65.2 127.4.'],
    ['2024-25 Q2', 'Fit y = ax² + bx + c: x 20..120, y 5.5 9.1 14.9 22.8 33.3 46.'],
    ['2025-26 Q1(A)', 'Objective of curve fitting; two approaches.'],
    ['2025-26 Q2(A)', 'Most plausible x, y: x+y=3.01, 2x−y=0.03, x+3y=7.03, 3x+y=4.97.'],
  ],
  't-mpv': [['2025-26 Q2(B)', 'Method of moments: parabola through (1,0.17),(2,0.18),(3,0.23),(4,0.32).']],
  't-bisrf': [
    ['2023-24 Q1(iii)', 'Advantage and disadvantage of bisection.'],
    ['2023-24 Q3(i)', 'Regula falsi: x² − log₁₀x − 12 = 0 in (3,4), 3 decimals.'],
    ['2024-25 Q3', 'Bisection: sin x = 1/x in (1, 1.5), up to 7th stage.'],
    ['2025-26 Q1(C)', 'Disadvantage of false position.'],
    ['2025-26 Q3(B)', 'Secant: x − e⁻ˣ = 0, 3 decimals.'],
  ],
  't-nr': [
    ['2023-24 Q7(i)', 'Graphical interpretation of Newton-Raphson.'],
    ['2024-25 Q8(A)', '√12 to 4 decimals by NR.'],
    ['2025-26 Q8(A)', 'NR: cos x − x² = x, 4 decimals.'],
  ],
  't-gj': [
    ['2023-24 Q3(ii)', 'Gauss-Jordan: x+y+z=9, 2x−3y+4z=13, 3x+4y+5z=40.'],
    ['2024-25 Q1(C)', 'Define complete pivoting.'],
    ['2025-26 Q1(D) · CT-2', 'How do we avoid computational errors in Gauss elimination?'],
    ['2025-26 Q3(A)', 'Inverse of [[1,1,1],[4,3,−1],[3,5,3]] by Gauss-Jordan with partial pivoting.'],
  ],
  't-jgs': [
    ['2023-24 Q1(iv)', 'Is x₁+x₂+4x₃=9, 8x₁−3x₂+2x₃=20, 4x₁+11x₂−x₃=33 diagonally dominant?'],
    ['2024-25 Q1(D) · CT-2', 'Condition of convergence of an iterative method for AX = B.'],
    ['CT-2 2023-24 Q3(A)', 'Gauss-Seidel: 10x+2y+z=9, x+10y−z=−22, −2x+3y+10z=22.'],
  ],
  't-ops': [
    ['2023-24 Q1(v,vi)', 'Prove EΔ = ΔE; y₀=2, y₂=4, find y₁.'],
    ['2023-24 Q4(i)', 'Evaluate (Δ²/E) x³.'],
    ['2024-25 Q1(F)', 'Prove Δ log f(x) = log[1 + Δf(x)/f(x)].'],
    ['2024-25 Q4(B)', 'Show Δⁿ0ʳ = n[Δⁿ⁻¹0ʳ⁻¹ + Δⁿ0ʳ⁻¹].'],
    ['2025-26 Q1(F)', 'D in terms of Δ and ∇.'],
    ['CT-2 2025-26 Q1', 'Prove E⁻¹ = Δ … with δ (operator identity).'],
    ['CT-2 2024-25 Q1', 'Prove 2δ… identity = Δ.'],
    ['CT-2 2023-24 Q1(E)', 'Evaluate Δ²[(5x+12)/(x²+5x+6)].'],
    ['CT-2 2023-24 Q3(B)', 'Factorial notation of 3x³ + x² + x + 1.'],
    ['Sir notes', 'Function whose first difference is 2x³+3x²+2x−10 (Δ⁻¹).'],
  ],
  't-newton': [
    ['2023-24 Q4(ii)', 'y at x = 2.65 from x −1..3, f −211 6 15 12 3 (misprint twist).'],
    ['2024-25 Q4(A)', 'sin 52° from sin 45°..60° by Newton forward; estimate error.'],
    ['2025-26 Q4(A)', '492 candidates: number between 48–50 and 45–48 marks.'],
    ['CT-2 2025-26 Q2', 'Missing terms of 0, –, 8, 15, –, 35.'],
    ['CT-2 2024-25 Q3', 'Population in 1911 (one missing value).'],
    ['CT-2 2023-24 Q2', 'nth differences of nth-degree polynomial are constant; quadratic through 4 points.'],
  ],
  't-lag': [
    ['2023-24 Q7(ii)', 'Slope at x=2 for (0,18),(1,10),(3,−18),(6,90).'],
    ['2024-25 Q7(A)', 'Lagrange polynomial through (0,−12),(1,0),(3,6),(4,12).'],
    ['2025-26 Q4(B)', 'Lagrange: 168,120,72,63 at 3,7,9,10 → value at 6.'],
    ['2025-26 Q7(B) · CT-2', 'f = 1/x²: f(a,b,c) = (ab+bc+ca)/(a²b²c²).'],
    ['CT-2 2025-26 Q3', 'Divided differences: f(0..5) = 2,3,12,147 → form of f.'],
    ['CT-2', 'Lagrange for inverse interpolation; disadvantage of Lagrange.'],
    ['2024-25 Q1(E)', 'Two properties of divided differences.'],
    ['2025-26 Q1(E)', 'Two uses of interpolating polynomials.'],
  ],
  't-diff': [
    ['2023-24 Q1(viii)', 'dy/dx at the end point x = xₙ (backward formula).'],
    ['2024-25 Q5(A)', 'x for minimum y from table 3..8 (it is actually a maximum!).'],
    ['2025-26 Q5(A)', 'Max and min of y from (0,0),(1,0.25),(2,0),(3,2.25),(4,16),(5,56.25).'],
  ],
  't-int': [
    ['2023-24 Q8(i)', 'Simpson 1/3: ∫₀¹ dx/(1+x²), h = 1/6 → π.'],
    ['2024-25 Q1(G)', 'Simpson 1/3: ∫₀⁴ eˣ dx from given values.'],
    ['2024-25 Q7(B)', 'Weddle: ∫₄^5.2 ln x dx.'],
    ['2025-26 Q1(H)', 'Weddle: ∫₀⁶ dx/(1+x).'],
    ['2025-26 Q7(A)', 'π from ∫₀¹ dx/(1+x²) with 8 intervals.'],
    ['2023-24 Q1(vii)', 'State the trapezoidal rule.'],
  ],
  't-de': [
    ['2023-24 Q5', 'u_{n+2} + u_{n+1} + u_n = n² + n + 1.'],
    ['2024-25 Q1(H)', 'Difference equation from yₙ = (A + Bn)2ⁿ.'],
    ['2024-25 Q5(B)', 'y_{n+2} − 2cosα y_{n+1} + yₙ = cos αn.'],
    ['2025-26 Q1(G)', 'Difference equation from yₙ = A sin nθ + cos nθ (only ONE constant!).'],
    ['2025-26 Q5(B)', 'Simultaneous: U_{x+1}+V_x−3U_x=x, 3U_x+V_{x+1}−5V_x=4ˣ.'],
  ],
  't-ode': [
    ['2023-24 Q8(ii)', 'Euler: y′ = 1 − y, y(0)=0 at 0.1, 0.2; compare exact.'],
    ['2024-25 Q1(J)', 'Euler: y′ = x + y, y(1)=0 → y(1.1).'],
    ['2024-25 Q8(B)', 'RK4: y′ + y/x = 1/x², y(1)=1 → y(1.1).'],
    ['2025-26 Q1(I,J)', 'Why RK4 is most used; Euler y′ = y + eˣ, y(0)=0 → y(0.2).'],
    ['2025-26 Q8(B)', 'Taylor: y′ = x² + y², y(0)=0, first two non-zero terms.'],
    ['CT-2 2025-26', 'RK3 for y′ + y/x = 1/x² at 1.1; Taylor y′ = log(xy), y(1)=2.'],
    ['CT-2 2024-25', 'RK2 y′ = −y; Taylor vs RK; Taylor y′ = x+y.'],
    ['2023-24 Q1(ix)', 'Taylor series algorithm for y′ = f(x, y).'],
  ],
  't-lap': [
    ['2023-24 Q6', 'Laplace on side-4 square, 9 interior points, 2 decimals.'],
    ['2024-25 Q6 · CT-2', 'Poisson u_xx+u_yy = x²−1, |x|,|y| ≤ 1, h = 1/2.'],
    ['2025-26 Q6 · CT-2', 'Laplace with u(x,0)=2x, u(0,y)=−y, … h = 1/3.'],
    ['2023-24 Q1(x) · CT-2', 'u = 100 on the boundary → interior value?'],
    ['2024-25 Q1(I)', 'When do we use the Liebmann method?'],
  ],
  't-code': [],
}

export const TRICKS = R`
### How the paper works
- **Q1 is compulsory: 10 × 2 = 20 marks.** Two parts per unit. Never leave a part blank; a formula alone often earns 1 mark.
- **Section B: any 5 of Q2–Q8, 8 marks each.** Pick your 5 in the first 5 minutes and do your strongest first.
- **Laplace/Poisson (Q6) is the safest 8 marks.** It appears every year, the method is mechanical, and the grids are symmetric.

### Examiner twists seen in past papers
1. **Data that comes from an exact polynomial.** Differences become constant at Δ³ or Δ⁴, so stop there and say so.
2. **Misprints.** 2023-24 Q4(ii) printed −211, which should be −21. If the differences explode, mention a likely misprint and continue with the corrected value. You get credit for spotting it.
3. **"Minimum" when the table has a maximum.** In 2024-25 Q5(A), check the sign of $\frac{d^2y}{dx^2}$ and state which it really is.
4. **Counting constants.** In $y_n = A\sin n\theta + \cos n\theta$ only **A** is arbitrary, so the result is a **first-order** difference equation.
5. **Diagonal dominance.** Reorder the rows before Gauss-Seidel/Jacobi, and write the reordered system first.
6. **Symmetry in Laplace grids.** Spot equal values, e.g. $u_1 = u_3$, to cut the unknowns, and state the symmetry.
7. **Simpson/Weddle need the right number of strips.** Simpson 1/3 needs an even $n$, Simpson 3/8 needs $n$ divisible by 3, and Weddle needs $n = 6$ (or a multiple of 6).
8. **Units of angles.** For sin x = 1/x and similar, put the calculator in **radians**.

### How to write numericals for full marks
- Formula first, then a **table** of iterations, then **bold or boxed answer**.
- Carry 4–5 decimals and state the stopping rule ("two successive values agree to 3 d.p.").
- For a program question, write the **algorithm in steps first**, then the code. A short C program with clear printf lines is enough.
`

// Formula cards (Markdown + KaTeX).
export const FORMULAS = {
  1: R`
**Errors.** $E_a = |X - X_1|$, $\;E_r = \dfrac{E_a}{|X|}$, $\;E_p = 100\,E_r$.
For $u = f(x,y,z)$: $\;\delta u \approx \left|\dfrac{\partial u}{\partial x}\right|\delta x + \left|\dfrac{\partial u}{\partial y}\right|\delta y + \left|\dfrac{\partial u}{\partial z}\right|\delta z$.
For $z = \dfrac{a^p b^q}{c^r d^s}$: $\;\dfrac{\delta z}{z} = p\dfrac{\delta a}{a} + q\dfrac{\delta b}{b} + r\dfrac{\delta c}{c} + s\dfrac{\delta d}{d}$ (always **add**).

**Straight line $y = a + bx$.** Normal equations:
$$\sum y = na + b\sum x,\qquad \sum xy = a\sum x + b\sum x^2$$

**Parabola $y = a + bx + cx^2$:**
$$\sum y = na + b\sum x + c\sum x^2$$
$$\sum xy = a\sum x + b\sum x^2 + c\sum x^3$$
$$\sum x^2y = a\sum x^2 + b\sum x^3 + c\sum x^4$$
Shift big $x$ values: $X = (x - x_m)/h$ makes the sums small.

**$y = ab^x$:** $\log_{10} y = \log_{10} a + x\log_{10} b$, so fit $Y = A + Bx$, then $a = 10^A$ and $b = 10^B$.
**$y = ax^b$:** $\log y = \log a + b\log x$.

**Most plausible values** (more equations than unknowns): for each unknown, multiply every equation by that unknown's coefficient and add. This gives one normal equation per unknown; solve them.

**Method of moments** (equal spacing $h$, data at $x_1..x_n$): set $\int_{x_1-h/2}^{x_n+h/2} x^k\,y\,dx = h\sum x^k y$ for $k = 0, 1, 2$.
`,
  2: R`
**Bisection.** $x_{m} = \dfrac{a+b}{2}$; keep the half with a sign change. Iterations needed: $n \ge \dfrac{\log(b-a) - \log\varepsilon}{\log 2}$.

**Regula falsi.** $x = \dfrac{a\,f(b) - b\,f(a)}{f(b) - f(a)}$; keep the bracket. Disadvantage: one end stays fixed, so convergence is slow (linear).

**Secant.** $x_{n+1} = x_n - \dfrac{(x_n - x_{n-1})\,f(x_n)}{f(x_n) - f(x_{n-1})}$ (no bracketing needed). Order about 1.618.

**Newton-Raphson.** $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$. Order 2 (quadratic). For $\sqrt N$: $x_{n+1} = \tfrac12\left(x_n + \dfrac{N}{x_n}\right)$. Graph: the tangent at $x_n$ cuts the x-axis at $x_{n+1}$.

**Iteration $x = \phi(x)$.** It converges if $|\phi'(x)| < 1$ near the root.

**Gauss elimination.** Make the matrix upper triangular, then back-substitute. *Partial pivoting* puts the largest |entry| of the column in the pivot row. *Complete pivoting* uses the largest entry in the whole remaining sub-matrix (rows and columns are swapped). Pivoting avoids division by small numbers and reduces round-off errors.

**Gauss-Jordan.** Reduce to the identity, which gives $X$ directly. For the inverse, reduce $[A\,|\,I] \to [I\,|\,A^{-1}]$.

**Jacobi.** $x^{(k+1)} = \dfrac{1}{a_{11}}\left(b_1 - a_{12}y^{(k)} - a_{13}z^{(k)}\right)$, … using only old values.
**Gauss-Seidel.** The same, but use each new value immediately. It converges if the matrix is **diagonally dominant**: $|a_{ii}| \ge \sum_{j\ne i}|a_{ij}|$, strictly greater in at least one row.
`,
  3: R`
**Operators.** $\Delta y_x = y_{x+h} - y_x$, $\;\nabla y_x = y_x - y_{x-h}$, $\;E y_x = y_{x+h}$, $\;\delta y_x = y_{x+h/2} - y_{x-h/2}$, $\;\mu y_x = \tfrac12(y_{x+h/2} + y_{x-h/2})$.

$$\Delta = E - 1,\quad \nabla = 1 - E^{-1},\quad \delta = E^{1/2} - E^{-1/2},\quad \mu = \tfrac12(E^{1/2} + E^{-1/2}),\quad E = e^{hD}$$
$$hD = \log(1+\Delta) = -\log(1-\nabla),\qquad \Delta\nabla = \Delta - \nabla = \delta^2,\qquad \mu^2 = 1 + \tfrac14\delta^2$$

**Factorial.** $[x]^n = x(x-1)\cdots(x-n+1)$, $\;\Delta[x]^n = n[x]^{n-1}$, $\;\Delta^{-1}[x]^n = \dfrac{[x]^{n+1}}{n+1}$.
$x^2 = [x]^2 + [x]$, $\;x^3 = [x]^3 + 3[x]^2 + [x]$ (or use synthetic division by 1, 2, 3, …).
$\Delta^n x^n = n!\,h^n$, so an $n$th-degree polynomial has constant $n$th differences.

**Missing terms.** With $n$ known values, assume $\Delta^n y = 0$: $(E-1)^n y_0 = 0$.

**Newton forward** ($p = \frac{x - x_0}{h}$):
$$y = y_0 + p\Delta y_0 + \frac{p(p-1)}{2!}\Delta^2 y_0 + \frac{p(p-1)(p-2)}{3!}\Delta^3 y_0 + \cdots$$
**Newton backward** ($p = \frac{x - x_n}{h}$):
$$y = y_n + p\nabla y_n + \frac{p(p+1)}{2!}\nabla^2 y_n + \frac{p(p+1)(p+2)}{3!}\nabla^3 y_n + \cdots$$

**Lagrange** (any spacing):
$$y = \sum_i y_i \prod_{j\ne i}\frac{x - x_j}{x_i - x_j}$$
Disadvantage: adding a point means recomputing everything, and the work is heavy. **Inverse interpolation:** swap the roles of $x$ and $y$ to find $x$ for a given $y$.

**Divided differences.** $[x_0,x_1] = \dfrac{y_1 - y_0}{x_1 - x_0}$, $\;[x_0,x_1,x_2] = \dfrac{[x_1,x_2] - [x_0,x_1]}{x_2 - x_0}$. They are symmetric in their arguments.
$$y = y_0 + (x-x_0)[x_0,x_1] + (x-x_0)(x-x_1)[x_0,x_1,x_2] + \cdots$$
`,
  4: R`
**Derivatives (forward, at $x_0$):**
$$\frac{dy}{dx} = \frac1h\left(\Delta y_0 - \frac{\Delta^2y_0}{2} + \frac{\Delta^3y_0}{3} - \frac{\Delta^4 y_0}{4}+\cdots\right)$$
$$\frac{d^2y}{dx^2} = \frac{1}{h^2}\left(\Delta^2y_0 - \Delta^3y_0 + \frac{11}{12}\Delta^4y_0 - \cdots\right)$$
**At the end point $x_n$ (backward):**
$$\frac{dy}{dx} = \frac1h\left(\nabla y_n + \frac{\nabla^2y_n}{2} + \frac{\nabla^3y_n}{3}+\cdots\right),\qquad \frac{d^2y}{dx^2} = \frac{1}{h^2}\left(\nabla^2 y_n + \nabla^3 y_n + \frac{11}{12}\nabla^4y_n + \cdots\right)$$
**Max/min from a table:** differentiate Newton forward in $p$, set $\frac{dy}{dp} = 0$:
$\Delta y_0 + \frac{2p-1}{2}\Delta^2y_0 + \frac{3p^2-6p+2}{6}\Delta^3y_0 = 0$. Solve for $p$, then $x = x_0 + ph$. Check the sign of $y''$.

**Integration** ($h$ = strip width, $y_0 .. y_n$):
- Trapezoidal: $\frac h2\left[(y_0 + y_n) + 2(y_1 + \cdots + y_{n-1})\right]$
- Simpson 1/3 ($n$ even): $\frac h3\left[(y_0 + y_n) + 4(\text{odd}) + 2(\text{even})\right]$
- Simpson 3/8 ($n$ multiple of 3): $\frac{3h}8\left[(y_0 + y_n) + 3(\text{rest}) + 2(\text{multiples of }3)\right]$
- Weddle ($n = 6$): $\frac{3h}{10}\left[y_0 + 5y_1 + y_2 + 6y_3 + y_4 + 5y_5 + y_6\right]$

Error of the trapezoidal rule: $-\frac{(b-a)h^2}{12}y''$. Error of Simpson 1/3: $-\frac{(b-a)h^4}{180}y^{iv}$.

**Difference equations** $\;(E^2 + aE + b)y_n = f(n)$:
- Auxiliary equation $m^2 + am + b = 0$.
  - Distinct roots: $c_1m_1^n + c_2m_2^n$.
  - Equal roots: $(c_1 + c_2n)m^n$.
  - Complex roots $r(\cos\theta \pm i\sin\theta)$: $r^n(c_1\cos n\theta + c_2\sin n\theta)$.
- Particular integral:
  - $f = a^n$: $\frac{a^n}{\phi(a)}$. If $\phi(a) = 0$, multiply by $n$ and differentiate: $n\frac{a^{n-1}}{\phi'(a)}$.
  - $f = $ polynomial: write $E = 1 + \Delta$, expand $[\phi(1+\Delta)]^{-1}$ and use factorial form.
  - $f = \sin/\cos\,\alpha n$: use $e^{i\alpha n}$ and take the real or imaginary part.
- Forming an equation from $y_n$ with $k$ arbitrary constants: write $y_{n+1}, \dots, y_{n+k}$ and eliminate the constants. The order equals the number of **arbitrary** constants.
`,
  5: R`
**Taylor.** $y_1 = y_0 + h y_0' + \frac{h^2}{2!}y_0'' + \frac{h^3}{3!}y_0''' + \frac{h^4}{4!}y_0^{iv}$. Differentiate $y' = f(x,y)$ implicitly. Dropping $h^4$ and higher gives order 3.

**Euler.** $y_{n+1} = y_n + h f(x_n, y_n)$. Truncation error $\frac{h^2}{2}y''(\xi)$. Merit: simple. Demerits: low accuracy and errors pile up.
**Modified Euler (Heun).** $y^{p} = y_n + hf(x_n,y_n)$, $\;y_{n+1} = y_n + \frac h2\left[f(x_n,y_n) + f(x_{n+1}, y^{p})\right]$; repeat until it settles.

**RK2.** $k_1 = hf(x_0,y_0)$, $k_2 = hf\left(x_0 + \frac h2, y_0 + \frac{k_1}{2}\right)$, $y_1 = y_0 + k_2$.
**RK3.** $k_1 = hf(x_0,y_0)$, $k_2 = hf\left(x_0+\frac h2, y_0+\frac{k_1}2\right)$, $k_3 = hf(x_0+h, y_0 - k_1 + 2k_2)$, $y_1 = y_0 + \frac16(k_1 + 4k_2 + k_3)$.
**RK4.**
$$k_1 = hf(x_0,y_0),\quad k_2 = hf\!\left(x_0+\tfrac h2, y_0+\tfrac{k_1}2\right),\quad k_3 = hf\!\left(x_0+\tfrac h2, y_0+\tfrac{k_2}2\right),\quad k_4 = hf(x_0+h, y_0+k_3)$$
$$y_1 = y_0 + \tfrac16(k_1 + 2k_2 + 2k_3 + k_4)$$
RK needs no higher derivatives, only $y_n$ to get $y_{n+1}$, and it matches Taylor up to $h^r$.

**Laplace** $u_{xx} + u_{yy} = 0$, square mesh:
- Standard 5-point formula: $u_{i,j} = \frac14\left(u_{i+1,j} + u_{i-1,j} + u_{i,j+1} + u_{i,j-1}\right)$
- Diagonal formula (for starting values): $u_{i,j} = \frac14\left(u_{i+1,j+1} + u_{i-1,j-1} + u_{i+1,j-1} + u_{i-1,j+1}\right)$
- **Liebmann:** start from rough values (diagonal formula), then do Gauss-Seidel sweeps with the standard formula until two sweeps agree. Use it when there are many interior points and the boundary values are known.

**Poisson** $u_{xx}+u_{yy} = f(x,y)$: $\;u_{i+1,j} + u_{i-1,j} + u_{i,j+1} + u_{i,j-1} - 4u_{i,j} = h^2 f(ih, jh)$.
If $u = c$ on the whole boundary, Laplace gives $u = c$ everywhere inside.
`,
}

// 2-mark flashcards (Q1 style). Answers are exam-ready.
export const CARDS = [
  [R`c1`, 1, R`What are inherent errors?`, R`Errors already present in the data or in the statement of the problem, e.g. measurement errors or the limits of the instrument. The computation cannot remove them. They are reduced only with better data or by carrying more digits.`],
  [R`c2`, 1, R`Round off 2.385 to two decimal places.`, R`The discarded digit is exactly 5 and the retained digit 8 is even, so by the even rule: **2.38**. (By the "add 1" rule it would be 2.39; state the rule you use.)`],
  [R`c3`, 1, R`Primary objective of curve fitting; two approaches.`, R`To find the curve (a relation between $x$ and $y$) that best represents the given data, for prediction and analysis. The two approaches are (i) the **method of least squares** and (ii) the **method of moments** (graphical/group averages are also accepted).`],
  [R`c4`, 1, R`Forward error analysis`, R`Track how errors in the inputs propagate through each step of the computation to bound the error in the output: for $y = f(x)$, $\delta y \approx |f'(x)|\,\delta x$.`],
  [R`c5`, 1, R`Condition of a numerical problem`, R`It measures how sensitive the output is to small changes in the input. Condition number $\approx \left|\dfrac{x f'(x)}{f(x)}\right|$. A large value means **ill-conditioned**; a small value means well-conditioned.`],
  [R`c6`, 2, R`Advantage and disadvantage of bisection`, R`Advantage: it always converges if $f(a)f(b) < 0$, and it is simple. Disadvantage: convergence is slow (linear; the error halves each step), and it needs a bracketing interval.`],
  [R`c7`, 2, R`Disadvantage of regula falsi`, R`One end point often stays fixed, so convergence is slow (only linear), especially for convex or concave functions.`],
  [R`c8`, 2, R`How do we avoid computational errors in Gauss elimination?`, R`Use **pivoting**: put the largest-magnitude coefficient in the pivot position (partial pivoting by rows, complete pivoting by rows and columns), so that we never divide by small numbers. Also carry enough decimals.`],
  [R`c9`, 2, R`Complete pivoting`, R`At each step, choose the largest |element| in the whole remaining sub-matrix as the pivot, interchanging both rows and columns. Keep track of the column swaps, because the unknowns are reordered.`],
  [R`c10`, 2, R`Condition for convergence of Jacobi / Gauss-Seidel`, R`The coefficient matrix should be **diagonally dominant**: $|a_{ii}| \ge \sum_{j\neq i}|a_{ij}|$ in every row, with strict inequality in at least one row.`],
  [R`c11`, 2, R`Order of convergence of NR`, R`Quadratic (order 2): $e_{n+1} \approx \dfrac{f''(\alpha)}{2f'(\alpha)}e_n^2$, so the number of correct digits roughly doubles each step.`],
  [R`c12`, 3, R`Prove $E\Delta = \Delta E$`, R`$E\Delta y_x = E(y_{x+h} - y_x) = y_{x+2h} - y_{x+h}$ and $\Delta E y_x = \Delta y_{x+h} = y_{x+2h} - y_{x+h}$. They are equal, so $E\Delta = \Delta E$.`],
  [R`c13`, 3, R`$y_0 = 2,\ y_2 = 4$; find $y_1$`, R`Two values, so assume $\Delta^2 y_0 = 0$: $y_2 - 2y_1 + y_0 = 0 \Rightarrow y_1 = \dfrac{2 + 4}{2} = \mathbf{3}$.`],
  [R`c14`, 3, R`$D$ in terms of $\Delta$ and $\nabla$`, R`$hD = \log(1 + \Delta) = \Delta - \frac{\Delta^2}{2} + \frac{\Delta^3}{3} - \cdots$ and $hD = -\log(1 - \nabla) = \nabla + \frac{\nabla^2}{2} + \frac{\nabla^3}{3} + \cdots$`],
  [R`c15`, 3, R`Two uses of interpolating polynomials`, R`(i) To estimate values between tabulated points (and to fill missing values). (ii) To derive formulas for numerical differentiation and integration (also inverse interpolation).`],
  [R`c16`, 3, R`Two properties of divided differences`, R`(i) They are **symmetric**: the value does not depend on the order of the arguments. (ii) The $n$th divided differences of an $n$th-degree polynomial are constant (and the operator is linear).`],
  [R`c17`, 3, R`Disadvantage of Lagrange interpolation`, R`Adding one more data point means recomputing every term, and the arithmetic is heavy. There is no error check like the one a difference table gives.`],
  [R`c18`, 3, R`Inverse interpolation with Lagrange`, R`Treat $x$ as a function of $y$: $x = \sum_i x_i\prod_{j\ne i}\dfrac{y - y_j}{y_i - y_j}$. This gives the $x$ that corresponds to a given $y$, and the spacing can be unequal.`],
  [R`c19`, 3, R`Can the degree of the polynomial be found from a difference table?`, R`Yes. If the $n$th differences are constant (and the $(n{+}1)$th are zero), the data come from a polynomial of degree $n$, because $\Delta^n x^n = n!h^n$.`],
  [R`c20`, 4, R`State the trapezoidal rule`, R`$\displaystyle\int_{x_0}^{x_n} y\,dx = \frac h2\left[(y_0 + y_n) + 2(y_1 + y_2 + \cdots + y_{n-1})\right]$`],
  [R`c21`, 4, R`dy/dx at the end point $x_n$`, R`Use Newton backward: $\left(\frac{dy}{dx}\right)_{x_n} = \frac1h\left(\nabla y_n + \frac12\nabla^2y_n + \frac13\nabla^3 y_n + \cdots\right)$`],
  [R`c22`, 4, R`Difference equation from $y_n = A\sin n\theta + \cos n\theta$`, R`Only $A$ is arbitrary, so the equation is first order. $y_{n+1} = A\sin(n{+}1)\theta + \cos(n{+}1)\theta$. Eliminate $A$: $y_{n+1}\sin n\theta - y_n\sin(n{+}1)\theta = \cos(n{+}1)\theta\sin n\theta - \cos n\theta\sin(n{+}1)\theta = -\sin\theta$.`],
  [R`c23`, 4, R`Difference equation from $y_n = (A + Bn)2^n$`, R`Repeated root 2, so the auxiliary equation is $(E - 2)^2 = 0$: $\mathbf{y_{n+2} - 4y_{n+1} + 4y_n = 0}$.`],
  [R`c24`, 5, R`Taylor series algorithm for $y' = f(x,y)$`, R`$y_{n+1} = y_n + hy_n' + \frac{h^2}{2!}y_n'' + \frac{h^3}{3!}y_n''' + \cdots$, where the higher derivatives come from differentiating $f$.`],
  [R`c25`, 5, R`Why is classical RK4 the most used?`, R`It is 4th order (truncation error $O(h^5)$), needs no higher derivatives (only 4 function values per step) and is self-starting. Five slopes still give only 4th order, so RK4 gives the best accuracy for the work done.`],
  [R`c26`, 5, R`Merits and demerits of Euler`, R`Merits: very simple and self-starting. Demerits: only first-order accurate ($T.E. = \frac{h^2}{2}y''$), errors build up, and it needs a very small $h$.`],
  [R`c27`, 5, R`Taylor or Runge-Kutta, which is better?`, R`RK, because it needs only function values, not higher derivatives, which are tedious for complicated $f$. Yet it matches Taylor's accuracy up to $h^r$.`],
  [R`c28`, 5, R`$u = 100$ on the boundary of a square: interior value?`, R`$u = 100$ at every interior point. Each interior value is the average of its four neighbours, all of which are 100.`],
  [R`c29`, 5, R`When do we use the Liebmann method?`, R`For Laplace/Poisson problems with many interior mesh points: get rough starting values from the diagonal formula, then iterate with the standard 5-point formula (Gauss-Seidel style) until successive values agree.`],
  [R`c30`, 5, R`Initial vs boundary value problem`, R`An IVP gives all $n$ conditions at the same value of $x$. A BVP gives conditions at two or more values of $x$.`],
]

// Quick prompts for the agy chat dock.
export const QUICK_PROMPTS = [
  ['Quiz me (Q1)', 'Quiz me on Q1-style 2-mark questions from all 5 units. One at a time, wait for my answer, grade it out of 2.'],
  ['Explain simply', 'Explain this topic from zero, exam-focused, with one solved PYQ: '],
  ['Solve step by step', 'Solve this exactly as I should write it in the exam, with tables and the boxed answer: '],
  ['Check my answer', 'Here is my working. Check it, find the first mistake and tell me the marks I would get: '],
  ['Write program', 'Write the exam-ready C program (and the algorithm in steps) for: '],
]
