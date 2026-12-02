 Maths-III Numerical Methods Notes 
GGV Bilaspur · B.Tech Sem III · ITUCTE1 / CSUCTE1 
## Mathematics-III: Numerical Methods 
Complete exam notes for all five units: theory, formulas, worked examples, every past-paper question from 2023-24 to 2025-26 solved step by step, and the tricks this professor likes to use. 
 Start here 
 Unit 1 
 Unit 2 
 Unit 3 
 Unit 4 
 Unit 5 
 Past papers 
 Formula sheet 
Read this first 
## How to pass this paper in 7 days 
## How the paper works 
 60 marks, 3 hours. Q1 is compulsory: 10 short parts × 2 marks = 20. 
Then answer any 5 of Q2–Q8 , 8 marks each = 40. Usually a question has parts (A) and (B) of 4 marks each. 
Only a scientific calculator is allowed. Practise using its log , ln , sin in radians mode, and memory keys (M+, STO/RCL). 
## What comes up every year 
From the three papers (2023-24, 2024-25, 2025-26). Red = came in all 3 papers. 
 Curve fitting / least squares Q2 · 3/3 y = ab x , parabola, most plausible values, method of moments. 
 Root finding Q3/Q8 · 3/3 Regula falsi, bisection, secant, Newton-Raphson (incl. √N). 
 Interpolation Q4 · 3/3 Newton forward/backward, Lagrange, divided differences. 
 Laplace / Poisson equation Q6 · 3/3 5-point formula, Liebmann iteration, symmetry. 
 Difference equations Q5 · 3/3 CF + PI, forming by eliminating constants, simultaneous. 
 Numerical integration 3/3 Simpson 1/3 (π from ∫1/(1+x²)), Weddle, Trapezoidal. 
 Maxima / minima from a table Q5A · 2/3 Differentiate Newton's formula, set dy/dp = 0. 
 Euler / RK4 / Taylor 3/3 Euler almost always in Q1; RK4 or Taylor in Q8. 
 Gauss-Jordan / inverse Q3 · 2/3 Solve a system or find A⁻¹ with partial pivoting. 
 Error formula 3/3 Relative or percentage error of u = xᵃyᵇ/zᶜ. 
About the "trick" questions 
Most of this professor's "new" questions are standard questions with one twist. Look for the twist before you start calculating: 
 The data is secretly exact. A table may be an exact polynomial, so the differences become 0. In 2025-26 Q5A the data is exactly y = x²(x−2)²/4. In 2025-26 Q6 the boundary values come from u = 2x − y. Spotting this saves 20 minutes and lets you check your answer. 
 The question asks for the wrong thing. 2024-25 Q5A asks for a "minimum", but the table has a maximum (Δ² < 0). Say so, then find the max. 
 Count the constants. y n = A sin nθ + cos nθ has only one arbitrary constant, so the difference equation is first order, not second. 
 Reorder before you iterate. A system that is "not diagonally dominant" often becomes dominant if you swap the equations. 
 Use symmetry in Laplace/Poisson grids to cut 9 unknowns down to 3 or 4. 
Every unit below has a yellow box like this for its tricks. 
## The 7-day plan 
Day 1 Unit 1 
Errors (types, absolute/relative/percentage, rounding, the general error formula), then least squares: line, parabola, y = ae bx , y = ab x , y = ax b . Finish with method of moments and most plausible values. 
Do: 2023-24 Q2, 2024-25 Q2, 2025-26 Q2, and the error parts of Q1 in all three papers. 
Day 2 Unit 2a 
Bisection, regula falsi, secant, Newton-Raphson (plus the √N, 1/N, k-th root formulas), iteration x = φ(x), order of convergence. 
Watch: Bisection, Regula Falsi, Bakhshali. Do: 2023-24 Q3(i), 2024-25 Q3 and Q8A, 2025-26 Q3B and Q8A. 
Day 3 Unit 2b 
Gauss elimination (with partial and complete pivoting), Gauss-Jordan, matrix inverse, Jacobi, Gauss-Seidel, diagonal dominance. 
Watch: Gauss Elimination, Jacobi, Gauss Seidel. Do: 2023-24 Q3(ii), 2025-26 Q3A. 
Day 4 Unit 3 
Operators Δ, ∇, E, δ, μ, D and their relations; factorial polynomials; missing terms; Newton forward/backward; Lagrange; inverse interpolation; divided differences. 
Do: 2023-24 Q4, 2024-25 Q4 and Q7A, 2025-26 Q4 and Q7B. 
Day 5 Unit 4 
Derivatives from tables, maxima/minima, Trapezoidal, Simpson 1/3 and 3/8, Boole, Weddle, Romberg; difference equations (CF, PI, failure cases, simultaneous). 
Do: 2023-24 Q5, Q7(ii), Q8(i); 2024-25 Q5, Q7B; 2025-26 Q5, Q7A. 
Day 6 Unit 5 
Taylor series, Euler, modified Euler, RK2/RK3/RK4, RK4 for two equations; PDE classification, Laplace (SFPF, DFPF, Liebmann), Poisson. 
Watch: Euler. Do: every Q6, 2023-24 Q8(ii), 2024-25 Q8B, 2025-26 Q8B. 
Day 7 Mock 
Write the 2025-26 paper in 3 hours without looking. Check against the Past papers tab. Re-read every yellow trick box and the Formula sheet . Sleep early. 
## Videos from your playlist 
Each video is also linked next to its topic in the units. 
 Gauss Elimination 
 Gauss Seidel 
 Jacobi 
 Bisection 
 Bakhshali (square roots) 
 Euler 
 Regula Falsi 
The playlist covers only 7 topics. For everything else (curve fitting, interpolation, integration, difference equations, RK4, Laplace), these notes are your main source. 
## Exam-writing habits that earn marks 
Always write the formula first , then substitute. The formula alone usually earns marks. 
Draw tables neatly (difference tables, iteration tables). Examiners look for them. 
Carry 4–5 decimals while working and round only the final answer. 
For iterations, stop when two successive values agree to the asked accuracy, and say so: "Since x₅ and x₆ agree to 3 decimals, root = …". 
When you can, check the answer: put the root back into f(x), or compare with the exact value. 
 Unit 1 → 
Unit I · written from scratch (no class notes) 
## Errors, Curve Fitting, Method of Moments 
 1.1 Types of error 
 1.2 Measuring error 
 1.3 Significant digits & rounding 
 1.4 General error formula 
 1.5 Forward/backward analysis, condition 
 1.6 Least squares 
 1.7 Method of moments 
 1.8 Most plausible values 
 2-mark answers 
## 1.1 Types of error 
The error is the difference between the true value \(X\) and the approximate value \(X_1\) we actually compute. It comes from three sources. 
 Inherent errors. They are already in the problem before we start: measured data is never exact, and physical constants are rounded. Example: a length measured as 2.5 cm with a ruler accurate to 0.1 cm. We cannot remove them by better computing. We can only reduce them with better instruments or more exact data. 
 Round-off errors. A calculator or computer keeps only a fixed number of digits, so \(\tfrac{2}{3} = 0.6666\ldots\) is stored as 0.6667. These errors grow when many operations are chained. Reduce them by carrying more digits and rounding only at the end. 
 Truncation errors. We replace an infinite process by a finite one. Example: \(e^x = 1 + x + \tfrac{x^2}{2!} + \tfrac{x^3}{3!} + \cdots\) cut off after the \(x^3\) term. The neglected tail is the truncation error. Every numerical method in this course (Simpson's rule, RK4, Newton's formula) has one. 
A fourth kind, blunders (human mistakes like copying 2.83 as 2.38), is not a mathematical error, but mention it if asked for "sources of error". 
## 1.2 Absolute, relative and percentage error 
Formulas 
 \[ E_a = |X - X_1| \qquad E_r = \frac{|X - X_1|}{|X|} = \frac{E_a}{|X|} \qquad E_p = 100\,E_r \ \% \]
Absolute error has the same units as the quantity. Relative error has no units . 
Relative error is the fair comparison: an error of 1 cm in 1 km is tiny, but in 2 cm it is huge. 
 Example Find the absolute, relative and percentage errors when \(\tfrac{1}{3}\) is approximated by 0.333. 
\(E_a = |0.33333\ldots - 0.333| = 0.000333\). \(E_r = 0.000333/0.33333 = 0.001\). \(E_p = 0.1\%\). 
## 1.3 Significant digits and rounding off 
## Counting significant digits 
All non-zero digits count: 3.142 has 4. 
Zeros between non-zero digits count: 2.0304 has 5. 
Leading zeros never count: 0.0034 has 2. 
Trailing zeros after the decimal point count: 0.0034050 has 5. 
## Rounding a number to n digits 
Look at the part you throw away: 
If it is more than half a unit of the last kept digit, add 1 to that digit: 3.14159 → 3.142 (4 significant digits). 
If it is less than half , leave the digit alone: 2.3418 → 2.34. 
If it is exactly half (a single 5), the numerical-analysis rule says: make the last kept digit even . So 2.385 → 2.38 (8 is already even) and 2.375 → 2.38 (7 becomes 8). 
 2023-24 · Q1(ii) Round off 2.385 correct to two decimal places. 
The discarded part is exactly 5, which is half a unit of the 2nd decimal. By the "round to even" rule the 2nd decimal (8) is already even, so it stays. 2.385 ≈ 2.38. Add one line: "By the ordinary school rule (always round 5 up) it would be 2.39." This covers both readings. 
A number rounded to \(n\) decimal places has absolute error at most \(\tfrac12 \times 10^{-n}\). 
If a number is correct to \(n\) significant digits and its first digit is \(k\), then its relative error is less than \(\dfrac{1}{k \times 10^{\,n-1}}\). 
## 1.4 Error propagation and the general error formula 
If \(u = f(x_1, x_2, \ldots, x_n)\) and each \(x_i\) has a small error \(\delta x_i\), Taylor's theorem keeping only first-order terms gives: 
General error formula 
 \[ \delta u \approx \frac{\partial u}{\partial x_1}\delta x_1 + \frac{\partial u}{\partial x_2}\delta x_2 + \cdots + \frac{\partial u}{\partial x_n}\delta x_n \]
 \[ \text{Maximum error: } (\delta u)_{\max} = \left|\frac{\partial u}{\partial x_1}\delta x_1\right| + \cdots + \left|\frac{\partial u}{\partial x_n}\delta x_n\right|, \qquad E_r = \frac{\delta u}{u} \]
## Shortcuts that come from it 
 Sum or difference: the absolute errors add. \(\delta(x \pm y) \le \delta x + \delta y\). 
 Product or quotient: the relative errors add. 
 Power form: take logs, then differentiate. 
 \[ u = \frac{k\,x^a y^b}{z^c} \;\Rightarrow\; \log u = \log k + a\log x + b\log y - c\log z \;\Rightarrow\; \frac{\delta u}{u} = a\frac{\delta x}{x} + b\frac{\delta y}{y} + c\frac{\delta z}{z}\ \ (\text{max error: all signs } +) \]
Trick 
For the maximum error, always add the terms with + signs , even for a variable in the denominator or under a minus. Errors can be positive or negative, so the worst case is when they all push the same way. Root signs become fractional powers: \(\sqrt{c} = c^{1/2}\), \(b^{2/3}\) gives the factor \(\tfrac23\). 
 2023-24 · Q2(i) Given \(u = \dfrac{5xy^2}{z^3}\), find the relative error at \(x=y=z=1\) when the errors in each of \(x, y, z\) are 0.001. 
 \[ \log u = \log 5 + \log x + 2\log y - 3\log z \;\Rightarrow\; \frac{\delta u}{u} = \frac{\delta x}{x} + 2\frac{\delta y}{y} + 3\frac{\delta z}{z} \ \ (\text{max}) \]
 \[ E_r = \frac{0.001}{1} + 2\cdot\frac{0.001}{1} + 3\cdot\frac{0.001}{1} = 0.006 \]
So the relative error is 0.006 (0.6%). Since \(u = 5\) at (1, 1, 1), the absolute error is \(\delta u = 5 \times 0.006 = 0.03\). 
The same result with partial derivatives: \(u_x = 5y^2/z^3 = 5\), \(u_y = 10xy/z^3 = 10\), \(u_z = -15xy^2/z^4 = -15\). Then \(\delta u = (5 + 10 + 15)(0.001) = 0.03\) and \(E_r = 0.03/5 = 0.006\). 
 2025-26 · Q1(B) \(z = \dfrac{a^2 b^{2/3}}{\sqrt{c}\, d^3}\). The percentage errors in a, b, c, d are 2%, 1.5%, 4% and 2.5%. Find the percentage error in z. 
 \[ \frac{\delta z}{z}\times 100 = 2\,(2\%) + \tfrac23\,(1.5\%) + \tfrac12\,(4\%) + 3\,(2.5\%) = 4 + 1 + 2 + 7.5 = 14.5\% \]
 Maximum percentage error in z = 14.5%. 
## 1.5 Forward and backward error analysis; condition of a problem 
Suppose we want \(y = f(x)\), but our method actually produces \(\hat y\). 
 Forward error analysis asks: how far is the answer from the truth? Forward error \(= |\hat y - y|\). We follow the error forward through each step of the calculation and bound the error in the output. 
 Backward error analysis asks: for which slightly changed input is our answer exactly right? Find \(\hat x\) with \(f(\hat x) = \hat y\). The backward error is \(|\hat x - x|\). If it is tiny, the method is stable : it solved a nearby problem exactly. 
 Illustration (2024-25 Q1(A) asked for one) Compute \(e^1\) using only 3 terms of the series: \(\hat y = 1 + 1 + \tfrac12 = 2.5\). 
 Forward error: \(|2.5 - 2.71828| = 0.21828\). The relative forward error is \(0.21828/2.71828 \approx 8\%\). 
 Backward error: 2.5 is exactly \(e^{\hat x}\) for \(\hat x = \ln 2.5 = 0.91629\). So the backward error is \(|1 - 0.91629| = 0.08371\). Our answer is the exact answer to the problem "\(e^{0.91629}\)". 
## Condition of a problem 
A problem is well-conditioned if a small change in the input gives only a small change in the output. It is ill-conditioned if a tiny change in the input can change the answer a lot. Conditioning belongs to the problem , not the method. A perfect method still gives poor answers to an ill-conditioned problem. 
 \[ \text{Condition number } C(x) = \left|\frac{\text{relative change in } f}{\text{relative change in } x}\right| \approx \left|\frac{x\,f'(x)}{f(x)}\right| \]
\(C\) small (about 1 or less) means well-conditioned. \(C\) large means ill-conditioned. Example: \(f(x) = \sqrt{x}\) gives \(C = \tfrac12\) for every x, so it is well-conditioned. 
 Classic ill-conditioned system \(x + y = 2,\quad x + 1.01y = 2.01\). 
The solution is \(x = 1, y = 1\). Change only the last number from 2.01 to 2.02: subtracting the equations gives \(0.01y = 0.02\), so \(y = 2, x = 0\). A change of 0.5% in one number completely changed the answer. The two lines are almost parallel, so the system is ill-conditioned. 
## 1.6 Curve fitting by the method of least squares 
 Objective of curve fitting: find a simple formula \(y = f(x)\) that fits observed data as well as possible, so we can summarise, predict and interpolate. The two main approaches are (1) the method of least squares and (2) the method of moments . Older, less exact options are the graphical method and the method of group averages. 
 Principle of least squares: for each data point, the residual is \(e_i = y_i - f(x_i)\). Choose the constants so that the sum of squared residuals is smallest: 
 \[ S = \sum_{i=1}^{n} \big[y_i - f(x_i)\big]^2 \ \text{ is minimum} \;\Rightarrow\; \frac{\partial S}{\partial a} = 0,\ \frac{\partial S}{\partial b} = 0, \ldots \]
These conditions are called the normal equations . 
## (a) Straight line \(y = a + bx\) 
\(S = \sum (y - a - bx)^2\). Setting \(\partial S/\partial a = -2\sum(y - a - bx) = 0\) and \(\partial S/\partial b = -2\sum x(y - a - bx) = 0\) gives: 
Normal equations, line 
 \[ \sum y = na + b\sum x \qquad\qquad \sum xy = a\sum x + b\sum x^2 \]
Memory rule: write \(y = a + bx\), add it over all points (that gives the 1st equation), then multiply by x and add again (that gives the 2nd). 
 Example Fit \(y = a + bx\) to: x = 0, 5, 10, 15, 20, 25 and y = 12, 15, 17, 22, 24, 30. 
 x y x² xy 
 0 12 0 0 
 5 15 25 75 
 10 17 100 170 
 15 22 225 330 
 20 24 400 480 
 25 30 625 750 
 Σ = 75 120 1375 1805 
 \[ 120 = 6a + 75b, \qquad 1805 = 75a + 1375b \]
Multiply the first by 12.5: \(1500 = 75a + 937.5b\). Subtract it from the second: \(305 = 437.5b\), so \(b = 0.6971\) and \(a = (120 - 75b)/6 = 11.2857\). 
y = 11.2857 + 0.6971x 
## (b) Parabola \(y = a + bx + cx^2\) 
Normal equations, parabola 
 \[ \sum y = na + b\sum x + c\sum x^2 \]
 \[ \sum xy = a\sum x + b\sum x^2 + c\sum x^3 \]
 \[ \sum x^2y = a\sum x^2 + b\sum x^3 + c\sum x^4 \] 
Trick: shift the origin 
When the x values are equally spaced, put \(u = \dfrac{x - (\text{middle } x)}{h}\). Then \(\sum u = 0\) and \(\sum u^3 = 0\), half the work disappears, and the numbers stay small. For an even number of points (like 20, 40, …, 120), the middle is between two values: use \(u = (x - 70)/10\), which gives u = −5, −3, −1, 1, 3, 5. At the end, substitute u back in terms of x. 
 Example Fit a parabola to x = 1, 2, 3, 4, 5 and y = 5, 12, 26, 60, 97. 
Let \(u = x - 3\), so u = −2, −1, 0, 1, 2. The sums are \(\sum u = 0\), \(\sum u^2 = 10\), \(\sum u^3 = 0\), \(\sum u^4 = 34\), \(\sum y = 200\), \(\sum uy = 232\) and \(\sum u^2y = 480\). 
 \[ 200 = 5a + 10c, \qquad 232 = 10b, \qquad 480 = 10a + 34c \]
So \(b = 23.2\). From the first equation, \(a = 40 - 2c\). Substituting: \(480 = 400 - 20c + 34c\), so \(c = 5.7143\) and \(a = 28.5714\). 
\(y = 28.5714 + 23.2u + 5.7143u^2\), with \(u = x - 3\). Expanding gives y = 10.4 − 11.0857x + 5.7143x² . 
The full PYQ version (2024-25 Q2, with an even number of points) is solved in the Past papers tab. 
## (c) Curves that become straight lines after taking logs 
 Curve Take Linear form Y = A + BX Get back 
 y = ae bx Y = ln y, X = x ln y = ln a + b·x a = e A , b = B 
 y = ab x Y = log y, X = x log y = log a + x·log b a = 10 A , b = 10 B 
 y = ax b Y = log y, X = log x log y = log a + b·log x a = 10 A , b = B 
 xy = a + bx Y = xy, X = x already linear a = A, b = B 
 y = a + b/x Y = y, X = 1/x y = a + b·(1/x) a = A, b = B 
Then apply the straight-line normal equations to (X, Y). Keep 4 decimals in the logs. 
 Example: y = ae bx x = 1, 2, 3, 4 and y = 7.2, 19.5, 53.1, 144.5. 
\(Y = \ln y\): 1.9741, 2.9704, 3.9722, 4.9733. The sums are \(\sum x = 10\), \(\sum x^2 = 30\), \(\sum Y = 13.8900\), \(\sum xY = 39.7246\). 
 \[ 13.8900 = 4A + 10B, \qquad 39.7246 = 10A + 30B \]
Solving: \(B = 0.99994\) and \(A = 0.97265\). So \(a = e^{0.97265} = 2.645\) and y = 2.645 e 1.000x . 
If you use log₁₀ instead of ln: \(\log_{10} y = \log_{10} a + (b \log_{10} e)\,x\), so \(b = B/0.4343\). 
 Example: y = ax b x = 1, 2, 3, 4, 5 and y = 7.1, 27.8, 62.1, 110, 161. 
\(X = \log x\): 0, 0.3010, 0.4771, 0.6021, 0.6990. \(Y = \log y\): 0.8513, 1.4440, 1.7931, 2.0414, 2.2068. 
The sums are \(\sum X = 2.0792\), \(\sum Y = 8.3366\), \(\sum X^2 = 1.1693\), \(\sum XY = 4.0618\). 
 \[ 8.3366 = 5A + 2.0792B, \qquad 4.0618 = 2.0792A + 1.1693B \]
Solving: \(B = 1.9531\) and \(A = 0.8552\), so \(a = 10^{0.8552} = 7.164\). y = 7.164 x 1.953 (roughly 7x²). 
The y = ab x case is 2023-24 Q2(ii), fully solved in Past papers . 
## 1.7 Method of moments 
Treat the data as a curve and require that the fitted curve has the same moments (area, first moment, second moment, …) as the data. For data at equally spaced \(x_1, \ldots, x_n\) with spacing h, each \(y_i\) stands for a strip of width h centred at \(x_i\). So the integrals run from \(x_1 - \tfrac h2\) to \(x_n + \tfrac h2\). 
Moment equations 
 \[ \int_{x_1 - h/2}^{x_n + h/2} y\,dx = h\sum y_i, \qquad \int x\,y\,dx = h\sum x_i y_i, \qquad \int x^2 y\,dx = h\sum x_i^2 y_i \]
For a line \(y = a + bx\), use the first two. For a parabola, use all three. Substitute the fitted curve for y inside the integrals. 
 Example: straight line Fit \(y = a + bx\) to (1, 0.30), (2, 0.64), (3, 1.32), (4, 5.40) by the method of moments. 
Here h = 1, so the limits are 0.5 to 4.5. \(\sum y = 7.66\) and \(\sum xy = 27.14\). 
 \[ \int_{0.5}^{4.5} dx = 4,\quad \int_{0.5}^{4.5} x\,dx = \frac{4.5^2 - 0.5^2}{2} = 10,\quad \int_{0.5}^{4.5} x^2\,dx = \frac{4.5^3 - 0.5^3}{3} = \frac{91}{3} \]
 \[ 4a + 10b = 7.66, \qquad 10a + \tfrac{91}{3}b = 27.14 \]
Solving: b = 1.4981, a = −1.8303, so y = −1.8303 + 1.4981x . 
The parabola version (2025-26 Q2B) is solved in Past papers . 
## 1.8 Most plausible values (overdetermined systems) 
When there are more equations than unknowns (say 4 equations in x and y), they usually cannot all hold exactly, because measurements have errors. The most plausible values are the x, y that make the sum of squared residuals smallest. This is least squares again. 
Rule for normal equations 
Write every equation as \(a_i x + b_i y = c_i\). 
 Normal equation for x: multiply each equation by its coefficient of x (\(a_i\)) and add: \(\left(\sum a_i^2\right)x + \left(\sum a_ib_i\right)y = \sum a_ic_i\). 
 Normal equation for y: multiply each equation by its coefficient of y (\(b_i\)) and add: \(\left(\sum a_ib_i\right)x + \left(\sum b_i^2\right)y = \sum b_ic_i\). 
With three unknowns, there is a third normal equation for z, made the same way. 
 2025-26 · Q2(A) Find the most plausible values of x and y from \(x + y = 3.01\), \(2x - y = 0.03\), \(x + 3y = 7.03\), \(3x + y = 4.97\). 
Opening lines (write first, for method marks): by the principle of least squares the most plausible values minimise \(S = \sum (a_i x + b_i y - c_i)^2\); setting \(\partial S/\partial x = 0\), \(\partial S/\partial y = 0\) gives the normal equations \((\sum a_i^2)x + (\sum a_ib_i)y = \sum a_ic_i\) and \((\sum a_ib_i)x + (\sum b_i^2)y = \sum b_ic_i\). The multiply-by-coefficient-and-add rule produces exactly these, so either the table or the quick rule is fine after these lines. 
 a b c a² ab b² ac bc 
 1 1 3.01 1 1 1 3.01 3.01 
 2 −1 0.03 4 −2 1 0.06 −0.03 
 1 3 7.03 1 3 9 7.03 21.09 
 3 1 4.97 9 3 1 14.91 4.97 
 Σ 15 5 12 25.01 29.04 
The normal equations are: 
 \[ 15x + 5y = 25.01, \qquad 5x + 12y = 29.04 \]
 \[ x = \frac{25.01(12) - 5(29.04)}{15(12) - 25} = \frac{154.92}{155} = 0.99948, \qquad y = \frac{15(29.04) - 5(25.01)}{155} = \frac{310.55}{155} = 2.00355 \]
Most plausible values: x ≈ 0.9995, y ≈ 2.0036 (so x ≈ 1, y ≈ 2). 
## ✎ Ready-made 2-mark answers 
Write these as they are 
 Inherent error: the error already present in the given data or mathematical model before any computation. It comes from inexact measurement or rounded physical constants, and cannot be removed by the method. It can only be reduced by more accurate data. 
 Round-off error: the error from keeping only a limited number of digits, e.g. 2/3 stored as 0.6667. It can be reduced by carrying more digits. 
 Truncation error: the error from replacing an infinite process by a finite one, e.g. using only the first few terms of a Taylor series. 
 Condition of a problem: how sensitive the solution is to small changes in the data. If small input changes cause small output changes, the problem is well-conditioned. If they cause large output changes, it is ill-conditioned. The condition number is \(|x f'(x)/f(x)|\). 
 Forward error analysis: estimates how far the computed result is from the true result, \(|\hat y - y|\), by following the errors step by step through the computation. Example: \(e \approx 2.5\) has forward error 0.218. 
 Backward error analysis: finds the input \(\hat x\) for which the computed result is exact, \(f(\hat x) = \hat y\). The backward error is \(|\hat x - x|\). If it is small, the algorithm is stable. 
 Objective of curve fitting: to find the best-fitting simple mathematical relation between two variables from observed data, so we can predict values and describe the trend. The two main approaches are the method of least squares and the method of moments. 
 Principle of least squares: the best curve is the one for which the sum of the squares of the residuals \(\sum (y_i - f(x_i))^2\) is minimum. 
 ← Start here Unit 2 → 
Unit II 
## Roots of Equations & Linear Systems 
 2.1 Locating a root 
 2.2 Bisection 
 2.3 Regula falsi 
 2.4 Secant 
 2.5 Newton-Raphson 
 2.6 NR for two equations 
 2.7 Iteration method 
 2.8 Order of convergence 
 2.9 Gauss elimination & pivoting 
 2.10 Gauss-Jordan & inverse 
 2.11 Jacobi & Gauss-Seidel 
 2-mark answers 
## 2.1 Locating a root (graphical method) 
 Intermediate value property: if f is continuous on [a, b] and \(f(a)\) and \(f(b)\) have opposite signs , then there is at least one root between a and b. Every bracketing method starts by finding such a pair a, b by trying x = 0, 1, 2, … 
 Graphical method: plot \(y = f(x)\) and read off where it crosses the x-axis. An easier way is to split \(f(x) = 0\) as \(g(x) = h(x)\), plot both simple curves, and read the x of their intersection. Example: \(x - e^{-x} = 0\) becomes \(y = x\) and \(y = e^{-x}\), which cross near x = 0.57. This only gives a rough starting value. 
Trick 
Switch the calculator to radians whenever the equation has sin, cos or tan of x (2024-25 Q3, 2025-26 Q8A). Look for the words "measured in radians". In degrees you get nonsense. 
## 2.2 Bisection method (Bolzano) 
 Watch: Bisection 
Find a, b with \(f(a)\,f(b) \lt 0\). 
Take the midpoint \(x_1 = \dfrac{a + b}{2}\) and compute \(f(x_1)\). 
If \(f(x_1) = 0\), stop. Otherwise keep the half where the sign changes: replace whichever endpoint has the same sign as \(f(x_1)\). 
Repeat until two successive midpoints agree to the required accuracy. 
After n steps the interval length is \(\dfrac{b - a}{2^n}\). So the number of steps needed for accuracy ε is \(n \ge \dfrac{\log\big((b-a)/\varepsilon\big)}{\log 2}\). 
 Example Find a root of \(x^3 - 4x - 9 = 0\) by bisection. 
\(f(2) = -9 \lt 0\) and \(f(3) = 6 \gt 0\), so the root is in (2, 3). 
 n a (f −) b (f +) x = (a+b)/2 f(x) 
 1 2 3 2.5 −3.3750 
 2 2.5 3 2.75 0.7969 
 3 2.5 2.75 2.625 −1.4121 
 4 2.625 2.75 2.6875 −0.3391 
 5 2.6875 2.75 2.71875 0.2209 
 6 2.6875 2.71875 2.703125 −0.0611 
 7 2.703125 2.71875 2.7109375 0.0794 
 8 2.703125 2.7109375 2.7070313 0.0090 
Root ≈ 2.706 (the true root is 2.7065). 
2023-24 Q1(iii): advantages and disadvantages 
 Advantages: it always converges once the root is bracketed; it is simple and needs only f, not f′; the error bound \((b-a)/2^n\) is known in advance. 
 Disadvantages: convergence is very slow (linear, error halves each step); it needs a starting interval with a sign change; it cannot find double roots like \((x-1)^2 = 0\), where there is no sign change. 
## 2.3 Regula falsi (method of false position) 
 Watch: Regula Falsi 
Instead of the midpoint, join \((a, f(a))\) and \((b, f(b))\) by a straight chord and take the point where the chord cuts the x-axis. 
Formula 
 \[ x = \frac{a\,f(b) - b\,f(a)}{f(b) - f(a)} \qquad \text{equivalently} \qquad x = a - \frac{(b - a)\,f(a)}{f(b) - f(a)} \]
Then keep the sub-interval where the sign changes, as in bisection. 
 Example Find the root of \(x^3 - 2x - 5 = 0\) in (2, 3) by regula falsi. 
\(f(2) = -1\) and \(f(3) = 16\). \(x_1 = \dfrac{2(16) - 3(-1)}{16 - (-1)} = \dfrac{35}{17} = 2.05882\) with \(f(x_1) = -0.3908 \lt 0\), so the new interval is (2.05882, 3). 
 n 1 2 3 4 5 6 
 x n 2.05882 2.08126 2.08964 2.09274 2.09388 2.09431 
 f(x n ) −0.3908 −0.1472 −0.0547 −0.0202 −0.0075 −0.0028 
Notice that b = 3 never moves. That is why regula falsi is slow here. Root ≈ 2.0945. 
2025-26 Q1(C): disadvantage of false position 
One endpoint often stays fixed for many steps (when the curve is convex or concave on the interval), so the interval does not shrink to zero. Convergence is only linear and can be slower than bisection. It also needs an initial bracket with a sign change. 
## 2.4 Secant method 
The same chord formula as regula falsi, but always use the last two points. There is no sign checking and no bracket to maintain. 
Formula 
 \[ x_{n+1} = x_n - \frac{(x_n - x_{n-1})\,f(x_n)}{f(x_n) - f(x_{n-1})} \]
The order is 1.618, faster than regula falsi. It may diverge, because the root is not kept bracketed. 
Fully solved PYQ: 2025-26 Q3(B), \(x - e^{-x} = 0\), in Past papers . 
## 2.5 Newton-Raphson method 
 Derivation: let \(x_0\) be an approximation and \(x_0 + h\) the exact root. By Taylor, \(0 = f(x_0 + h) \approx f(x_0) + h\,f'(x_0)\), so \(h = -f(x_0)/f'(x_0)\). 
Formula 
 \[ x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)} \]
Convergence is quadratic (order 2): the number of correct digits roughly doubles each step. It converges if \(|f(x)\,f''(x)| \lt |f'(x)|^2\) near the root. Start where f and f″ have the same sign (Fourier condition). 
## Graphical interpretation (2023-24 Q7(i)) 
At the point \(P_0(x_0, f(x_0))\) on the curve, draw the tangent . Its equation is \(y - f(x_0) = f'(x_0)(x - x_0)\). Put \(y = 0\): it cuts the x-axis at \(x_1 = x_0 - f(x_0)/f'(x_0)\). This \(x_1\) is the next approximation. Draw the tangent at \((x_1, f(x_1))\), and so on. The tangents slide down the curve towards the root. So Newton-Raphson replaces the curve by its tangent line at each step. It fails when the tangent is nearly horizontal, i.e. \(f'(x) \approx 0\). 
 Example Solve \(x^3 - 2x - 5 = 0\) by Newton-Raphson. 
 \[ f'(x) = 3x^2 - 2,\qquad x_{n+1} = x_n - \frac{x_n^3 - 2x_n - 5}{3x_n^2 - 2} = \frac{2x_n^3 + 5}{3x_n^2 - 2} \]
\(x_0 = 2\): \(x_1 = 21/10 = 2.1\), \(x_2 = 2.094568\), \(x_3 = 2.0945515\). Root = 2.0946. Compare: regula falsi needed 6+ steps. 
## Special Newton formulas (derivations are asked often) 
 Watch: Bakhshali square roots 
 Find Take f(x) = Iteration 
 √N x² − N x n+1 = ½ (x n + N / x n ) 
 1/N (no division) 1/x − N x n+1 = x n (2 − N x n ) 
 k-th root of N x k − N x n+1 = [ (k−1) x n + N / x n k−1 ] / k 
 1/√N 1/x² − N x n+1 = ½ x n (3 − N x n ²) 
Derivation for √N: \(f = x^2 - N\), \(f' = 2x\), so \(x - \dfrac{x^2 - N}{2x} = \dfrac{x^2 + N}{2x} = \tfrac12\left(x + \tfrac Nx\right)\). The other rows follow the same way. 
Fully solved PYQ: √12 (2024-25 Q8A) in Past papers . 
## 2.6 Newton-Raphson for two non-linear equations 
Solve \(f(x, y) = 0,\ g(x, y) = 0\) from a guess \((x_0, y_0)\). Write \(x_1 = x_0 + h,\ y_1 = y_0 + k\) and expand both equations by Taylor to first order: 
 \[ f + h f_x + k f_y = 0, \qquad g + h g_x + k g_y = 0 \]
Formula (all values at \((x_0, y_0)\)) 
 \[ J = \begin{vmatrix} f_x & f_y \\ g_x & g_y \end{vmatrix},\qquad h = -\frac{f\,g_y - g\,f_y}{J},\qquad k = -\frac{g\,f_x - f\,g_x}{J} \] 
 Example Solve \(x^2 + y = 11,\ y^2 + x = 7\) starting from \((3.5, -1.8)\). 
\(f = x^2 + y - 11\), \(g = y^2 + x - 7\), \(f_x = 2x\), \(f_y = 1\), \(g_x = 1\), \(g_y = 2y\). 
 Iteration 1: \(f = -0.55\), \(g = -0.26\), \(f_x = 7\), \(g_y = -3.6\), so \(J = 7(-3.6) - 1 = -26.2\). 
 \[ h = -\frac{(-0.55)(-3.6) - (-0.26)(1)}{-26.2} = 0.08550,\qquad k = -\frac{(-0.26)(7) - (-0.55)(1)}{-26.2} = -0.04847 \]
So \(x_1 = 3.58550,\ y_1 = -1.84847\). Iteration 2 gives \(x_2 = 3.58443,\ y_2 = -1.84813\), and the third iteration does not change these. x = 3.5844, y = −1.8481. 
## 2.7 Iteration method (fixed point, x = φ(x)) 
Rewrite \(f(x) = 0\) as \(x = \varphi(x)\) and iterate \(x_{n+1} = \varphi(x_n)\). 
Convergence condition 
\(|\varphi'(x)| \lt 1\) near the root. The smaller \(|\varphi'|\), the faster the convergence. If the condition fails for one rearrangement, try another. 
 Example Solve \(2x - \log_{10}x = 7\). 
Rewrite as \(x = \varphi(x) = \tfrac12(\log_{10}x + 7)\). Then \(\varphi'(x) = \dfrac{1}{2x\ln 10} \approx 0.057 \lt 1\) near x = 3.8, so the iteration converges. 
\(f(3) = -1.48\) and \(f(4) = 0.40\). Start at \(x_0 = 3.6\): 3.77815, 3.78864, 3.78924, 3.78928, 3.78928. Root = 3.7893. 
## 2.8 Order of convergence 
If \(e_n\) is the error at step n and \(|e_{n+1}| \approx C|e_n|^p\), then p is the order . p = 1 is linear and p = 2 is quadratic. 
 Method Order Needs 
 Bisection 1 (error halves) bracket 
 Regula falsi 1 bracket 
 Iteration x = φ(x) 1 |φ′| < 1 
 Secant 1.618 2 starting values 
 Newton-Raphson 2 f′(x) 
Proof that NR is quadratic: with \(x_n = \alpha + e_n\), Taylor gives \(e_{n+1} = \dfrac{f''(\alpha)}{2f'(\alpha)}\,e_n^2\). 
## 2.9 Gauss elimination and pivoting 
 Watch: Gauss Elimination 
Reduce the augmented matrix [A | B] to upper triangular form with row operations, then solve by back substitution (z first, then y, then x). 
 Example Solve \(x + 4y - z = -5,\ x + y - 6z = -12,\ 3x - y - z = 4\). 
 \[ \left[\begin{array}{ccc|c} 1 & 4 & -1 & -5 \\ 1 & 1 & -6 & -12 \\ 3 & -1 & -1 & 4 \end{array}\right] \xrightarrow[R_3 - 3R_1]{R_2 - R_1} \left[\begin{array}{ccc|c} 1 & 4 & -1 & -5 \\ 0 & -3 & -5 & -7 \\ 0 & -13 & 2 & 19 \end{array}\right] \xrightarrow{R_3 - \frac{13}{3}R_2} \left[\begin{array}{ccc|c} 1 & 4 & -1 & -5 \\ 0 & -3 & -5 & -7 \\ 0 & 0 & \frac{71}{3} & \frac{148}{3} \end{array}\right] \]
Back substitution: \(z = 148/71 = 2.0845\). Then \(-3y = -7 + 5z\), so \(y = -81/71 = -1.1408\). Then \(x = -5 - 4y + z = 117/71 = 1.6479\). 
x = 1.6479, y = −1.1408, z = 2.0845 
## Pivoting 
 Partial pivoting: before eliminating column k, look down that column (from row k downwards), find the entry with the largest absolute value , and swap its row into the pivot position. This avoids dividing by zero or by tiny numbers, which magnify round-off. 
 Complete (total) pivoting (2024-25 Q1C): search the whole remaining submatrix for the largest absolute value and bring it to the pivot position by swapping both rows and columns . Swapping columns reorders the unknowns, so keep track of which variable each column now represents. It is the most stable choice, but slower, so it is rarely used by hand. 
2025-26 Q1(D): how do we avoid computational errors in Gauss elimination? 
(1) Use partial (or complete) pivoting , so we never divide by a zero or very small pivot. (2) Scale the equations so the coefficients are of similar size. (3) Carry extra significant digits and round only the final answer. (4) Check the result by substituting it back, and improve it by iterative refinement if needed. 
## 2.10 Gauss-Jordan method and matrix inverse 
Like Gauss elimination, but eliminate the pivot column both above and below the pivot, and make every pivot 1. The matrix becomes the identity , and the last column directly gives x, y, z. No back substitution is needed. 
 Inverse: write \([A \mid I]\) and apply Gauss-Jordan until the left half is I. The right half is then \(A^{-1}\). With partial pivoting, at each column first bring the largest-|value| entry (among the remaining rows) to the pivot position. 
Both PYQs are solved in full: 2023-24 Q3(ii) (system) in Past papers and 2025-26 Q3(A) (inverse with pivoting) in Past papers . 
Trick: check the inverse 
Multiply one row of A by one column of your A⁻¹: you must get 1 on the diagonal and 0 elsewhere. It takes 30 seconds and catches sign slips. Also, det A = the product of the pivots (with a sign change for each row swap). 
## 2.11 Iterative methods: Jacobi and Gauss-Seidel 
 Watch: Jacobi Watch: Gauss Seidel 
Convergence condition (2024-25 Q1D) 
The coefficient matrix should be diagonally dominant : in every row, the absolute value of the diagonal coefficient is at least the sum of the absolute values of the other coefficients, and strictly greater in at least one row: 
 \[ |a_{ii}| \ge \sum_{j \ne i} |a_{ij}| \]
This is a sufficient condition: if it holds, Jacobi and Gauss-Seidel converge for any starting guess. 
Solve each equation for its diagonal unknown: 
 \[ x = \frac{1}{a_1}(d_1 - b_1y - c_1z),\quad y = \frac{1}{b_2}(d_2 - a_2x - c_2z),\quad z = \frac{1}{c_3}(d_3 - a_3x - b_3y) \]
 Jacobi: compute all new values using only the old values from the previous round. 
 Gauss-Seidel: use each new value immediately . New x goes into the y equation, and new x and y go into the z equation. It converges about twice as fast. 
 Example Solve \(20x + y - 2z = 17,\ 3x + 20y - z = -18,\ 2x - 3y + 20z = 25\) by Jacobi and Gauss-Seidel. 
Diagonally dominant: 20 > 1 + 2, 20 > 3 + 1 and 20 > 2 + 3. ✓ 
 \[ x = \tfrac{1}{20}(17 - y + 2z),\quad y = \tfrac1{20}(-18 - 3x + z),\quad z = \tfrac1{20}(25 - 2x + 3y) \]
 Round Jacobi x y z Gauss-Seidel x y z 
 0 0 0 0 0 0 0 
 1 0.85 −0.9 1.25 0.85 −1.0275 1.01088 
 2 1.02 −0.965 1.03 1.00246 −0.99983 0.99978 
 3 1.00125 −1.0015 1.00325 0.99997 −1.00001 1.00000 
 4 1.0004 −1.00002 0.99965 already converged 
x = 1, y = −1, z = 1. Gauss-Seidel got there in 3 rounds; Jacobi needed more. 
 2023-24 · Q1(iv) Is the system \(x_1 + x_2 + 4x_3 = 9,\ 8x_1 - 3x_2 + 2x_3 = 20,\ 4x_1 + 11x_2 - x_3 = 33\) diagonally dominant? 
 As given: no. Row 1: \(|1| \lt |1| + |4|\). Row 2: \(|-3| \lt 8 + 2\). Row 3: \(|-1| \lt 4 + 11\). 
 Trick (write this for full marks): rearrange the equations as 
 \[ 8x_1 - 3x_2 + 2x_3 = 20,\quad 4x_1 + 11x_2 - x_3 = 33,\quad x_1 + x_2 + 4x_3 = 9 \]
Now 8 > 3 + 2, 11 > 4 + 1 and 4 > 1 + 1, so the reordered system is diagonally dominant . Gauss-Seidel then gives \(x_1 = 3, x_2 = 2, x_3 = 1\). 
## ✎ Ready-made 2-mark answers 
Write these as they are 
 Condition of convergence for an iterative method for AX = B: the coefficient matrix must be diagonally dominant, i.e. \(|a_{ii}| \ge \sum_{j\ne i}|a_{ij}|\) in every row, with strict inequality in at least one row. If the system is not, try rearranging the equations. 
 Complete pivoting: at each step of Gauss elimination, the element of largest magnitude in the entire remaining coefficient submatrix is chosen as the pivot and moved into place by interchanging rows and columns. The column swaps change the order of the unknowns, which must be recorded. 
 Partial pivoting: at each step, the element of largest magnitude in the current column (on or below the diagonal) is chosen as the pivot by interchanging rows only. 
 Advantages of Gauss-Seidel over Jacobi: it uses updated values immediately, so it converges faster (about twice as fast) and needs storage for only one set of values. 
 Newton-Raphson geometric meaning: the next approximation is the x-intercept of the tangent to y = f(x) at the current point. 
 ← Unit 1 Unit 3 → 
Unit III 
## Finite Differences & Interpolation 
 3.1 Operators 
 3.2 Relations between operators 
 3.3 Factorial polynomials 
 3.4 Differences of zero 
 3.5 Missing terms 
 3.6 Newton forward/backward 
 3.7 Lagrange 
 3.8 Inverse interpolation 
 3.9 Divided differences 
 2-mark answers 
## 3.1 The finite difference operators 
Data at equally spaced points: \(x_0,\ x_1 = x_0 + h,\ \ldots\) with \(y_r = f(x_r)\). 
 Operator Name Definition 
 Δ forward difference Δf(x) = f(x+h) − f(x); Δy 0 = y 1 − y 0 
 ∇ backward difference ∇f(x) = f(x) − f(x−h); ∇y 1 = y 1 − y 0 
 E shift Ef(x) = f(x+h); E n f(x) = f(x+nh) 
 δ central difference δf(x) = f(x+h/2) − f(x−h/2) 
 μ averaging (mean) μf(x) = ½[f(x+h/2) + f(x−h/2)] 
 D differential Df(x) = f′(x) 
Higher differences: \(\Delta^2 y_0 = \Delta y_1 - \Delta y_0 = y_2 - 2y_1 + y_0\), \(\Delta^3 y_0 = y_3 - 3y_2 + 3y_1 - y_0\). The signs follow the binomial coefficients with alternating signs. 
Key fact 
The n-th difference of a polynomial of degree n is constant (\(= a_0\,n!\,h^n\)), and all higher differences are zero . So if a table's Δ³ column is constant, the data is a cubic. 
## 3.2 Relations between the operators 
Memorise this block 
 \[ \Delta = E - 1,\qquad \nabla = 1 - E^{-1},\qquad \delta = E^{1/2} - E^{-1/2},\qquad \mu = \tfrac12\left(E^{1/2} + E^{-1/2}\right) \]
 \[ E = e^{hD} \;\Rightarrow\; hD = \log E = \log(1 + \Delta) = -\log(1 - \nabla) \]
 \[ D = \frac1h\left(\Delta - \frac{\Delta^2}{2} + \frac{\Delta^3}{3} - \cdots\right) = \frac1h\left(\nabla + \frac{\nabla^2}{2} + \frac{\nabla^3}{3} + \cdots\right) \]
 \[ \nabla = \Delta E^{-1} = E^{-1}\Delta,\qquad \delta = \Delta E^{-1/2} = \nabla E^{1/2},\qquad \mu^2 = 1 + \tfrac14\delta^2 \]
 \[ (1 + \Delta)(1 - \nabla) = 1,\qquad \Delta - \nabla = \Delta\nabla = \delta^2 \] 
 Why \(E = e^{hD}\): by Taylor, \(Ef(x) = f(x+h) = f + hf' + \tfrac{h^2}{2!}f'' + \cdots = \left(1 + hD + \tfrac{(hD)^2}{2!} + \cdots\right)f = e^{hD}f\). 
 2023-24 · Q1(v) Prove that \(E\Delta = \Delta E\). 
 \[ E\Delta f(x) = E[f(x+h) - f(x)] = f(x+2h) - f(x+h) \]
 \[ \Delta E f(x) = \Delta f(x+h) = f(x+2h) - f(x+h) \]
The results are equal for every f, so EΔ = ΔE . (Or: \(\Delta = E - 1\), and E commutes with \(E - 1\).) 
 2024-25 · Q1(F) Prove \(\Delta \log f(x) = \log\left[1 + \dfrac{\Delta f(x)}{f(x)}\right]\). 
 \[ \Delta\log f(x) = \log f(x+h) - \log f(x) = \log\frac{f(x+h)}{f(x)} = \log\frac{f(x) + \Delta f(x)}{f(x)} = \log\left[1 + \frac{\Delta f(x)}{f(x)}\right] \]
The key step: \(f(x+h) = Ef(x) = (1+\Delta)f(x) = f(x) + \Delta f(x)\). 
 2023-24 · Q4(i) Evaluate \(\left(\dfrac{\Delta^2}{E}\right)x^3\) (h = 1). 
\(E^{-1}x^3 = (x-1)^3\), so we need \(\Delta^2 (x-1)^3\). For \(g(x) = (x-1)^3\): \(\Delta^2 g(x) = g(x+2) - 2g(x+1) + g(x) = (x+1)^3 - 2x^3 + (x-1)^3 = 6x\). 
(Δ²/E) x³ = 6x (with general step h: 6h²x) 
 2025-26 · Q1(F) Express D in terms of Δ and ∇. 
\(E = e^{hD}\), so \(hD = \log E\). With \(E = 1 + \Delta\): \(D = \frac1h\log(1+\Delta) = \frac1h\left(\Delta - \frac{\Delta^2}{2} + \frac{\Delta^3}{3} - \cdots\right)\). With \(E = (1-\nabla)^{-1}\): \(D = -\frac1h\log(1-\nabla) = \frac1h\left(\nabla + \frac{\nabla^2}{2} + \frac{\nabla^3}{3} + \cdots\right)\). 
## 3.3 Factorial polynomials 
\(x^{(n)} = x(x-h)(x-2h)\cdots(x-(n-1)h)\). With h = 1: \(x^{(1)} = x\), \(x^{(2)} = x(x-1)\), \(x^{(3)} = x(x-1)(x-2)\). 
Why we use it 
\(\Delta x^{(n)} = n\,h\,x^{(n-1)}\). It behaves exactly like \(\frac{d}{dx}x^n = nx^{n-1}\). So to find differences of a polynomial, convert it to factorial form, then "differentiate". 
## Conversion by synthetic division (h = 1) 
Divide the polynomial by x, then the quotient by (x − 1), then that quotient by (x − 2), and so on. The remainders, read from the bottom up, are the coefficients. 
 Example Express \(2x^3 - 3x^2 + 3x - 10\) in factorial form, and find \(\Delta\) and \(\Delta^2\). 
 divide by 2 −3 3 −10 
 x − 0 2 −3 3 rem −10 
 x − 1 2 −1 rem 2 
 x − 2 2 rem 3 
 last 2 
Row 2: bring down 2; 2·1 + (−3) = −1; −1·1 + 3 = 2 (remainder). Row 3: bring down 2; 2·2 + (−1) = 3 (remainder). 
2x³ − 3x² + 3x − 10 = 2x⁽³⁾ + 3x⁽²⁾ + 2x⁽¹⁾ − 10 
So \(\Delta f = 6x^{(2)} + 6x^{(1)} + 2 = 6x^2 + 2\) and \(\Delta^2 f = 12x^{(1)} + 6 = 12x + 6\). Also \(\Delta^3 f = 12\) (= 2·3!). 
Trick: shortcut for degree 2 
\(x^2 = x^{(2)} + x^{(1)}\) and \(x^3 = x^{(3)} + 3x^{(2)} + x^{(1)}\). For quick conversions, just substitute these. 
## 3.4 Differences of zero 
\(\Delta^n 0^r\) means \(\Delta^n x^r\) evaluated at \(x = 0\) (h = 1). Since \(\Delta^n = (E-1)^n\): 
 \[ \Delta^n 0^r = \sum_{k=0}^{n}(-1)^k\binom nk (n-k)^r = n^r - \binom n1(n-1)^r + \binom n2(n-2)^r - \cdots \]
Facts: \(\Delta^n 0^r = 0\) if \(r \lt n\); \(\Delta^n 0^n = n!\). Example: \(\Delta^2 0^3 = 2^3 - 2\cdot1^3 + 0 = 6\). 
The proof of \(\Delta^n 0^r = n\left[\Delta^{n-1}0^{r-1} + \Delta^n 0^{r-1}\right]\) (2024-25 Q4B) is in Past papers . 
## 3.5 Finding missing terms 
If n values are given (one is missing), assume the data is a polynomial of degree n − 1. Then \(\Delta^{n} y_0 = 0\), i.e. \((E-1)^n y_0 = 0\). Expand it and solve for the missing value. 
 2023-24 · Q1(vi) \(y_0 = 2,\ y_2 = 4\). Find \(y_1\). 
Two known values, so assume a straight line: \(\Delta^2 y_0 = 0\), i.e. \(y_2 - 2y_1 + y_0 = 0\). Then \(4 - 2y_1 + 2 = 0\), so y₁ = 3 . 
 Example Find the missing term: x = 0, 1, 2, 3, 4 and y = 1, 3, 9, ?, 81. 
Four values are known, so take \(\Delta^4 y_0 = 0\): \(y_4 - 4y_3 + 6y_2 - 4y_1 + y_0 = 0\). Then \(81 - 4y_3 + 54 - 12 + 1 = 0\), so y₃ = 31 . (Not 27! The method assumes a cubic, not 3ˣ.) 
## 3.6 Newton's forward and backward interpolation 
Newton forward (near the START of the table) 
 \[ y = y_0 + p\Delta y_0 + \frac{p(p-1)}{2!}\Delta^2y_0 + \frac{p(p-1)(p-2)}{3!}\Delta^3y_0 + \cdots,\qquad p = \frac{x - x_0}{h} \] 
Newton backward (near the END of the table) 
 \[ y = y_n + p\nabla y_n + \frac{p(p+1)}{2!}\nabla^2y_n + \frac{p(p+1)(p+2)}{3!}\nabla^3y_n + \cdots,\qquad p = \frac{x - x_n}{h}\ (\text{negative}) \]
The ∇ values are the last entries on the bottom diagonal of the same difference table. 
 Error term (forward): \(R = \dfrac{p(p-1)\cdots(p-n)}{(n+1)!}\,h^{n+1}f^{(n+1)}(\xi)\), which is approximately the next unused term. 
Trick: which formula and which x₀? 
The x₀ you choose does not have to be the first table entry. For sin 52° with data at 45, 50, 55, 60, take x₀ = 45, so p = 1.4. You can also take x₀ = 50 (p = 0.4), but then you must use the differences starting at 50, i.e. the second row of the table. A common mistake is to use p = 0.4 with the differences from 45, which gives a wrong answer. 
 Example (both formulas) Population (in thousands): 1891: 46, 1901: 66, 1911: 81, 1921: 93, 1931: 101. Estimate it for 1895 and 1925. 
 x y Δ Δ² Δ³ Δ⁴ 
 1891 46 20 −5 2 −3 
 1901 66 15 −3 −1 
 1911 81 12 −4 
 1921 93 8 
 1931 101 
 1895 (forward): p = (1895 − 1891)/10 = 0.4. 
 \[ y = 46 + 0.4(20) + \tfrac{0.4(-0.6)}{2}(-5) + \tfrac{0.4(-0.6)(-1.6)}{6}(2) + \tfrac{0.4(-0.6)(-1.6)(-2.6)}{24}(-3) = 54.8528 \]
 1925 (backward): p = (1925 − 1931)/10 = −0.6. The bottom diagonal is ∇ = 8, ∇² = −4, ∇³ = −1, ∇⁴ = −3. 
 \[ y = 101 + (-0.6)(8) + \tfrac{(-0.6)(0.4)}{2}(-4) + \tfrac{(-0.6)(0.4)(1.4)}{6}(-1) + \tfrac{(-0.6)(0.4)(1.4)(2.4)}{24}(-3) = 96.8368 \]
1895: 54.85 thousand; 1925: 96.84 thousand 
## 3.7 Lagrange's interpolation (unequal spacing) 
Formula 
 \[ y = \frac{(x-x_1)(x-x_2)\cdots(x-x_n)}{(x_0-x_1)(x_0-x_2)\cdots(x_0-x_n)}y_0 + \frac{(x-x_0)(x-x_2)\cdots(x-x_n)}{(x_1-x_0)(x_1-x_2)\cdots(x_1-x_n)}y_1 + \cdots \]
For the term with \(y_i\): the numerator leaves out \((x - x_i)\), and the denominator is the same product with x replaced by \(x_i\). 
## Deduction from Newton's divided-difference formula (asked in 2025-26 Q4B) 
Let the interpolating polynomial of degree n be \(f(x) = \sum_{i=0}^{n} A_i\prod_{j\ne i}(x - x_j)\). Put \(x = x_0\): every term except the first vanishes, so \(y_0 = A_0\prod_{j\ne0}(x_0 - x_j)\), giving \(A_0 = y_0/\prod_{j\ne0}(x_0-x_j)\). In the same way, \(A_i = y_i/\prod_{j\ne i}(x_i - x_j)\). Substituting the \(A_i\) back gives Lagrange's formula. 
The PYQs (2024-25 Q7A and 2025-26 Q4B) are fully solved in Past papers . 
Trick: check the polynomial 
If asked for "the polynomial", expand it and then check it at one data point. In 2024-25 Q7A, \(x^3 - 7x^2 + 18x - 12\) at x = 1 gives 1 − 7 + 18 − 12 = 0 ✓. 
## 3.8 Inverse interpolation 
Given y, find x. Swap the roles: treat y as the independent variable and use Lagrange with x and y interchanged: 
 \[ x = \sum_i \frac{\prod_{j\ne i}(y - y_j)}{\prod_{j\ne i}(y_i - y_j)}\,x_i \]
 Example x = 30, 34, 38, 42 and y = −30, −13, 3, 18. Find x when y = 0. 
 \[ x = \frac{(13)(-3)(-18)}{(-17)(-33)(-48)}30 + \frac{(30)(-3)(-18)}{(17)(-16)(-31)}34 + \frac{(30)(13)(-18)}{(33)(16)(-15)}38 + \frac{(30)(13)(-3)}{(48)(31)(15)}42 \]
= −0.7821 + 6.5323 + 33.6818 − 2.2016 = 37.2304 
## 3.9 Divided differences and Newton's general formula 
 \[ f(x_0, x_1) = \frac{f(x_1) - f(x_0)}{x_1 - x_0},\qquad f(x_0, x_1, x_2) = \frac{f(x_1, x_2) - f(x_0, x_1)}{x_2 - x_0}, \ldots \]
Newton's divided difference formula 
 \[ f(x) = f(x_0) + (x - x_0)f(x_0, x_1) + (x-x_0)(x-x_1)f(x_0,x_1,x_2) + (x-x_0)(x-x_1)(x-x_2)f(x_0,\ldots,x_3) + \cdots \] 
## Properties (2024-25 Q1E asks for two) 
 Symmetric: the value does not depend on the order of the arguments: \(f(x_0, x_1) = f(x_1, x_0)\), and \(f(x_0, x_1, x_2) = f(x_2, x_0, x_1)\), etc. 
 Linear: the divided difference of \(af + bg\) is \(a\cdot(\text{dd of } f) + b\cdot(\text{dd of } g)\). 
The n-th divided differences of a polynomial of degree n are constant . 
Symmetric form: \(f(x_0, x_1) = \dfrac{f(x_0)}{x_0 - x_1} + \dfrac{f(x_1)}{x_1 - x_0}\). 
 Example x = 4, 5, 7, 10, 11, 13 and f = 48, 100, 294, 900, 1210, 2028. Find f(8). 
 x f 1st 2nd 3rd 4th 
 4 48 52 15 1 0 
 5 100 97 21 1 0 
 7 294 202 27 1 
 10 900 310 33 
 11 1210 409 
 13 2028 
For example, 2nd: (97 − 52)/(7 − 4) = 15; 3rd: (21 − 15)/(10 − 4) = 1. 
 \[ f(8) = 48 + (4)(52) + (4)(3)(15) + (4)(3)(1)(1) = 48 + 208 + 180 + 12 = 448 \]
f(8) = 448 (the data is x³ − x², and 512 − 64 = 448 ✓) 
Trick: divided differences of 1/x and 1/x² 
For \(f = 1/x\): \(f(a,b) = \dfrac{1/b - 1/a}{b - a} = -\dfrac{1}{ab}\), and \(f(a,b,c) = \dfrac{1}{abc}\). In general \(f(x_0,\ldots,x_n) = \dfrac{(-1)^n}{x_0x_1\cdots x_n}\). 
For \(f = 1/x^2\) (2025-26 Q7B, where the "+1" disappears because differences of a constant are 0): see Past papers . 
Fully solved PYQ: slope from unequally spaced points (2023-24 Q7(ii)), in Past papers . 
## ✎ Ready-made 2-mark answers 
Write these as they are 
 Uses of interpolating polynomials (2025-26 Q1E): (1) estimating values of a function between tabulated points (e.g. from log/trig tables, census data); (2) numerical differentiation and integration: Simpson, Trapezoidal and the derivative formulas are obtained by differentiating or integrating interpolating polynomials; (3) inverse interpolation, i.e. finding x for a given y, such as roots of tabulated functions. 
 Why Lagrange instead of Newton: Lagrange works for unequally spaced x. Newton forward/backward needs equal spacing. Lagrange's disadvantage is that adding one more point means recomputing every term. 
 Two properties of divided differences: they are symmetric in their arguments, and the n-th divided differences of an n-th degree polynomial are constant. 
 ← Unit 2 Unit 4 → 
Unit IV 
## Numerical Differentiation, Integration & Difference Equations 
 4.1 Derivatives from tables 
 4.2 Maxima & minima 
 4.3 Integration rules 
 4.4 Errors of the rules 
 4.5 Romberg 
 4.6 Double integrals 
 4.7 Difference equations 
 4.8 Forming by eliminating constants 
 4.9 Simultaneous equations 
 2-mark answers 
## 4.1 Numerical differentiation 
Differentiate Newton's interpolation formula with respect to x, using \(\dfrac{dy}{dx} = \dfrac1h\dfrac{dy}{dp}\). Then put p = 0 to get the derivative at a table point . 
At the start of the table (x = x₀), from forward differences 
 \[ \left(\frac{dy}{dx}\right)_{x_0} = \frac1h\left[\Delta y_0 - \frac{\Delta^2y_0}{2} + \frac{\Delta^3y_0}{3} - \frac{\Delta^4y_0}{4} + \cdots\right] \]
 \[ \left(\frac{d^2y}{dx^2}\right)_{x_0} = \frac1{h^2}\left[\Delta^2y_0 - \Delta^3y_0 + \frac{11}{12}\Delta^4y_0 - \cdots\right] \] 
At the end of the table (x = xₙ), from backward differences: 2023-24 Q1(viii) 
 \[ \left(\frac{dy}{dx}\right)_{x_n} = \frac1h\left[\nabla y_n + \frac{\nabla^2y_n}{2} + \frac{\nabla^3y_n}{3} + \frac{\nabla^4y_n}{4} + \cdots\right] \]
 \[ \left(\frac{d^2y}{dx^2}\right)_{x_n} = \frac1{h^2}\left[\nabla^2y_n + \nabla^3y_n + \frac{11}{12}\nabla^4y_n + \cdots\right] \]
Memory aid: these are just \(D = \frac1h\log(1+\Delta)\) and \(D = -\frac1h\log(1-\nabla)\) expanded. Forward signs alternate; backward signs are all +. 
At a point that is not in the table: differentiate the full formula in p: 
 \[ \frac{dy}{dx} = \frac1h\left[\Delta y_0 + \frac{2p-1}{2}\Delta^2y_0 + \frac{3p^2-6p+2}{6}\Delta^3y_0 + \frac{4p^3-18p^2+22p-6}{24}\Delta^4y_0 + \cdots\right] \]
 Example y = eˣ at x = 1.0, 1.1, 1.2, 1.3, 1.4 is 2.7183, 3.0042, 3.3201, 3.6693, 4.0552. Find y′ and y″ at x = 1.0 and at x = 1.4. 
 x y Δ Δ² Δ³ Δ⁴ 
 1.0 2.7183 0.2859 0.0300 0.0033 0.0001 
 1.1 3.0042 0.3159 0.0333 0.0034 
 1.2 3.3201 0.3492 0.0367 
 1.3 3.6693 0.3859 
 1.4 4.0552 
 At 1.0: \(y' = 10[0.2859 - 0.015 + 0.0011 - 0.000025] = 2.7198\) and \(y'' = 100[0.03 - 0.0033 + 0.0000917] = 2.679\). 
 At 1.4 (bottom diagonal: 0.3859, 0.0367, 0.0034, 0.0001): \(y' = 10[0.3859 + 0.01835 + 0.001133 + 0.000025] = 4.0541\) and \(y'' = 100[0.0367 + 0.0034 + 0.0000917] = 4.019\). 
True values: e = 2.7183 and e^1.4 = 4.0552, so the first derivatives are very close. Second derivatives are always less accurate. 
Unequal spacing: use the divided-difference polynomial and differentiate it (2023-24 Q7(ii), solved in Past papers ). 
## 4.2 Maxima and minima of tabulated functions 
Make the difference table. Stop at the column that is (nearly) constant. 
Set \(\dfrac{dy}{dp} = 0\), keeping terms up to Δ² (a linear equation in p) or Δ³ (a quadratic in p):
 \[ \Delta y_0 + \frac{2p-1}{2}\Delta^2y_0 + \frac{3p^2-6p+2}{6}\Delta^3y_0 = 0 \] 
x = x₀ + ph. Put p back in Newton's formula to get y. 
Decide max or min from the sign of \(d^2y/dp^2 \approx \Delta^2 y_0 + (p-1)\Delta^3 y_0\): negative means maximum , positive means minimum . 
Trick: sanity checks before you start 
Look at the y column. If it goes up then down, there is a maximum in between; down then up means a minimum. The question may say "minimum" when the data clearly has a maximum (2024-25 Q5A). Answer with the truth and point it out. 
Choose x₀ close to the turning point so that p comes out between 0 and 1. That keeps the truncated series accurate. 
If the differences become exactly zero, the data is an exact polynomial. Find it and differentiate it exactly (2025-26 Q5A). 
Both PYQs are fully solved in Past papers . 
## 4.3 Numerical integration (quadrature) 
Divide [a, b] into n equal strips of width \(h = (b-a)/n\), with \(y_0, y_1, \ldots, y_n\) the function values at the strip edges. All the rules come from integrating Newton's forward formula (the Newton-Cotes general formula) and keeping 1, 2, 3, 4 or 6 terms. 
 Rule n must be Formula 
 Trapezoidal any (h/2) [ (y₀ + yₙ) + 2(y₁ + y₂ + … + yₙ₋₁) ] 
 Simpson 1/3 even (h/3) [ (y₀ + yₙ) + 4(odd y's) + 2(even y's) ] 
 Simpson 3/8 multiple of 3 (3h/8) [ (y₀ + yₙ) + 3(y₁ + y₂ + y₄ + y₅ + …) + 2(y₃ + y₆ + …) ] 
 Boole multiple of 4 (2h/45) [ 7y₀ + 32y₁ + 12y₂ + 32y₃ + 14y₄ + 32y₅ + … + 7yₙ ] 
 Weddle multiple of 6 (3h/10) [ y₀ + 5y₁ + y₂ + 6y₃ + y₄ + 5y₅ + 2y₆ + 5y₇ + … + yₙ ] 
"Odd y's" means y₁, y₃, y₅, … and "even y's" means y₂, y₄, … (excluding the two ends). In Weddle, the coefficient pattern 1, 5, 1, 6, 1, 5, 1 repeats for each block of 6 strips, and where two blocks meet the 1 + 1 makes a 2. 
Tricks for integration questions 
 π from ∫₀¹ dx/(1+x²): this integral equals tan⁻¹1 = π/4, so π = 4 × (your answer). It came in 2023-24 and in 2025-26. 
 ln from ∫ dx/(1+x): ∫₀ⁿ dx/(1+x) = ln(n+1). Weddle on ∫₀⁶ gives ln 7. 
Count the strips (n), not the points. 7 points means n = 6, so Simpson 1/3, 3/8 and Weddle all work. 
Make a table with columns x | y | coefficient | coefficient × y. Add up the last column and multiply by the front factor. It keeps the numbers organised and earns marks. 
 Example: all rules at once Evaluate \(\int_0^6 \dfrac{dx}{1+x^2}\) with h = 1 by every rule. 
y₀..y₆ = 1, 0.5, 0.2, 0.1, 0.058824, 0.038462, 0.027027. 
 Trapezoidal: ½[(1 + 0.027027) + 2(0.5 + 0.2 + 0.1 + 0.058824 + 0.038462)] = 1.4108 
 Simpson 1/3: ⅓[1.027027 + 4(0.5 + 0.1 + 0.038462) + 2(0.2 + 0.058824)] = 1.3662 
 Simpson 3/8: ⅜[1.027027 + 3(0.5 + 0.2 + 0.058824 + 0.038462) + 2(0.1)] = 1.3571 
 Weddle: 0.3[1 + 5(0.5) + 0.2 + 6(0.1) + 0.058824 + 5(0.038462) + 0.027027] = 1.3734 
Exact: tan⁻¹6 = 1.4056. (h = 1 is coarse for this curve, so the rules disagree. With smaller h they all agree.) 
 Example: Boole \(\int_0^1 \dfrac{dx}{1+x}\) with h = 0.25. 
y = 1, 0.8, 0.666667, 0.571429, 0.5. Then \(\frac{2(0.25)}{45}[7(1) + 32(0.8) + 12(0.666667) + 32(0.571429) + 7(0.5)] = \frac{0.5}{45}(62.3857) = \) 0.693175 (ln 2 = 0.693147). 
## 4.4 Error terms of the rules 
 Rule Error (whole interval) Order Exact for polynomials up to degree 
 Trapezoidal −(b−a) h² f″(ξ) / 12 h² 1 
 Simpson 1/3 −(b−a) h⁴ f⁽⁴⁾(ξ) / 180 h⁴ 3 
 Simpson 3/8 −(b−a) h⁴ f⁽⁴⁾(ξ) / 80 h⁴ 3 
 Boole −(8/945) h⁷ f⁽⁶⁾(ξ) per panel h⁶ 5 
 Weddle −(h⁷/140) f⁽⁶⁾(ξ) per panel h⁶ 5 
Simpson 1/3 is exact for cubics even though it fits a parabola. That is why it is the favourite. 
## 4.5 Romberg integration 
Compute the Trapezoidal value T(h), then T(h/2), then T(h/4). Since the error is ∝ h², combine them to cancel that error (Richardson extrapolation): 
Formula 
 \[ I_1 = \frac{4T(h/2) - T(h)}{3}\ \ (\text{this equals Simpson}),\qquad I_2 = \frac{16\,I_1(h/2) - I_1(h)}{15} \] 
 Example \(\int_0^1 \dfrac{dx}{1+x^2}\) by Romberg with h = 1, 0.5, 0.25. 
 h T (Trapezoidal) 1st improvement 2nd improvement 
 1 0.75 0.783333 0.785529 
 0.5 0.775 0.785392 
 0.25 0.782794 
(4·0.775 − 0.75)/3 = 0.783333; (4·0.782794 − 0.775)/3 = 0.785392; (16·0.785392 − 0.783333)/15 = 0.785529. 
I ≈ 0.7855 (π/4 = 0.785398) 
## 4.6 Double integrals 
Apply a 1-D rule in x for each fixed y, then apply the rule again in y. With the Trapezoidal rule on a grid with steps h and k: 
 \[ I = \frac{hk}{4}\Big[\text{(sum of 4 corners)} + 2\,\text{(sum of other edge points)} + 4\,\text{(sum of interior points)}\Big] \]
For Simpson on a 3 × 3 grid (2 strips each way), the weights are \(\frac{hk}{9}\begin{bmatrix}1&4&1\\4&16&4\\1&4&1\end{bmatrix}\). 
 Example \(\int_0^1\int_0^1 e^{x+y}\,dx\,dy\) with h = k = 0.5. 
Corners: e⁰ + e¹ + e¹ + e² = 13.8256. Edge midpoints: 2(e^0.5 + e^1.5) = 12.2608. Centre: e¹ = 2.71828. 
 Trapezoidal: \(\frac{0.25}{4}[13.8256 + 2(12.2608) + 4(2.71828)] = 3.0763\). 
 Simpson: \(\frac{0.25}{9}[13.8256 + 4(12.2608) + 16(2.71828)] = 2.9545\). 
Exact: (e − 1)² = 2.9525. 
## 4.7 Linear difference equations with constant coefficients 
A difference equation relates \(y_n, y_{n+1}, y_{n+2}, \ldots\). Its order is (highest subscript) − (lowest subscript). Write it with E: \(y_{n+k} = E^k y_n\). For example \(y_{n+2} - 5y_{n+1} + 6y_n = 5^n\) becomes \((E^2 - 5E + 6)y_n = 5^n\), i.e. \(f(E)\,y_n = \phi(n)\). 
 Complete solution = CF + PI , just like differential equations. 
## Complementary function: roots of the auxiliary equation f(m) = 0 
 Roots CF 
 real, distinct m₁, m₂ c₁m₁ⁿ + c₂m₂ⁿ 
 repeated m, m (c₁ + c₂n) mⁿ 
 complex α ± iβ = r(cos θ ± i sin θ) rⁿ (c₁ cos nθ + c₂ sin nθ), with r = √(α² + β²), θ = tan⁻¹(β/α) 
Compare with ODEs: there it is e^{mx}, here it is mⁿ. 
## Particular integral: \(\text{PI} = \dfrac{1}{f(E)}\phi(n)\) 
 φ(n) Rule 
 aⁿ PI = aⁿ / f(a), if f(a) ≠ 0 
 aⁿ, f(a) = 0 (failure) if (E − a) is a simple factor: PI = n aⁿ⁻¹ / f′(a). If (E − a)²: PI = n(n−1) aⁿ⁻² / (2! · [rest of f](a)) 
 sin kn, cos kn write as the imaginary/real part of e^{ikn} = (e^{ik})ⁿ and use the aⁿ rule 
 polynomial in n put E = 1 + Δ, expand 1/f(1 + Δ) in powers of Δ, and apply to φ written in factorial form 
 aⁿ · g(n) aⁿ · [1/f(aE)] g(n), then treat g as a polynomial 
 Example: aⁿ Solve \(y_{n+2} - 5y_{n+1} + 6y_n = 5^n\). 
AE: m² − 5m + 6 = 0, so m = 2, 3 and CF = c₁2ⁿ + c₂3ⁿ. PI = 5ⁿ/f(5) = 5ⁿ/(25 − 25 + 6) = 5ⁿ/6. yₙ = c₁2ⁿ + c₂3ⁿ + 5ⁿ/6 
 Example: failure case, repeated root Solve \(y_{n+2} - 4y_{n+1} + 4y_n = 2^n\). 
\(f(E) = (E-2)^2\), so CF = (c₁ + c₂n)2ⁿ. Here f(2) = 0 twice, so \(\text{PI} = \dfrac{n(n-1)}{2!}2^{n-2} = n(n-1)2^{n-3}\). yₙ = (c₁ + c₂n)2ⁿ + n(n−1)2ⁿ⁻³ (the −n·2ⁿ⁻³ part can be merged into the CF, giving n²2ⁿ/8). 
Polynomial and trig failure-case examples: 2023-24 Q5 and 2024-25 Q5B, fully solved in Past papers . 
## Equations reducible to linear form 
\(y_{n+1}\,y_n = \ldots\) or products/powers: take logs, \(z_n = \log y_n\). 
\(y_{n+1} y_n + a y_{n+1} + b y_n = c\) (Riccati type): substitute \(y_n = \dfrac{z_{n+1}}{z_n} - a\). 
\(y_{n+1} = \dfrac{y_n}{1 + y_n}\): put \(z_n = 1/y_n\), so \(z_{n+1} = z_n + 1\) and \(z_n = n + c\). 
## 4.8 Forming a difference equation by eliminating constants 
 Rule: the number of arbitrary constants = the order of the equation. Write \(y_n, y_{n+1}, \ldots\) (as many extra equations as there are constants) and eliminate them, usually via a determinant or by spotting the CF. 
Trick: read the CF backwards 
If \(y_n = (A + Bn)2^n\), this is the CF for a repeated root m = 2, i.e. \((E-2)^2 y_n = 0\). So the answer is immediately \(y_{n+2} - 4y_{n+1} + 4y_n = 0\). Likewise \(A\cos n\theta + B\sin n\theta\) comes from roots \(e^{\pm i\theta}\), so the answer is \(y_{n+2} - 2\cos\theta\,y_{n+1} + y_n = 0\). 
 2024-25 · Q1(H) Eliminate the constants from \(y_n = (A + Bn)2^n\). 
Directly: \(y_n = (A+Bn)2^n\), \(y_{n+1} = (A + Bn + B)2^{n+1}\), \(y_{n+2} = (A + Bn + 2B)2^{n+2}\). Then \(y_{n+2} - 4y_{n+1} + 4y_n = 2^{n+2}[(A + Bn + 2B) - 2(A + Bn + B) + (A + Bn)] = 0\). 
y_{n+2} − 4y_{n+1} + 4y_n = 0 
2025-26 Q1(G) (only one constant!) is in Past papers . 
## 4.9 Simultaneous difference equations 
Write both equations with E, then eliminate one unknown exactly like solving simultaneous linear equations: operate on one equation with a polynomial in E and subtract. Solve the resulting single equation for U, then get V from one of the original equations (not by solving again, which would bring in extra constants). Use the given initial values to find the constants. 
Fully solved PYQ: 2025-26 Q5(B) in Past papers . 
## ✎ Ready-made 2-mark answers 
Write these as they are 
 Trapezoidal rule (state): \(\int_{x_0}^{x_n} y\,dx = \frac h2[(y_0 + y_n) + 2(y_1 + y_2 + \cdots + y_{n-1})]\). It assumes the curve is a straight line on each strip. Error O(h²). 
 Simpson's 1/3 rule: \(\frac h3[(y_0 + y_n) + 4(y_1 + y_3 + \cdots) + 2(y_2 + y_4 + \cdots)]\). The number of strips must be even. It fits a parabola through each pair of strips. 
 dy/dx at the end point xₙ: use Newton's backward formula: \(\frac1h[\nabla y_n + \frac12\nabla^2y_n + \frac13\nabla^3y_n + \cdots]\). 
 Order of a difference equation: the difference between the largest and smallest arguments, e.g. \(y_{n+3} - y_{n+1} = 0\) has order 2. 
 ← Unit 3 Unit 5 → 
Unit V 
## Numerical Solution of ODEs & PDEs 
 5.1 Taylor series 
 5.2 Euler 
 5.3 Modified Euler 
 5.4 Runge-Kutta 
 5.5 RK4 for two equations 
 5.6 Classifying PDEs 
 5.7 Laplace equation 
 5.8 Poisson equation 
 2-mark answers 
All the ODE methods solve \(\dfrac{dy}{dx} = f(x, y)\) with \(y(x_0) = y_0\), stepping forward with step h. The running example is y′ = x + y, y(0) = 1, h = 0.1 . Its exact solution is \(y = 2e^x - x - 1\), so y(0.1) = 1.110342 and y(0.2) = 1.242806. 
## 5.1 Taylor series method 
Formula 
 \[ y(x_0 + h) = y_0 + h\,y_0' + \frac{h^2}{2!}y_0'' + \frac{h^3}{3!}y_0''' + \frac{h^4}{4!}y_0^{(iv)} + \cdots \]
Find y′, y″, y‴, … by repeatedly differentiating the ODE (treat y as a function of x, so use the chain rule), then substitute x₀, y₀. 
2023-24 Q1(ix): the Taylor algorithm 
From y′ = f(x, y), get y″, y‴, … by differentiating. 
Evaluate them at (x₀, y₀). 
Put them into the series above to get y₁ = y(x₀ + h). 
Repeat from (x₁, y₁) for the next step. 
 Example y′ = x + y, y(0) = 1. Find y(0.1). 
y′ = x + y gives y′₀ = 1. Then y″ = 1 + y′ gives y″₀ = 2. y‴ = y″ gives 2, and y⁗ = 2 too. 
 \[ y(0.1) = 1 + 0.1(1) + \frac{0.01}{2}(2) + \frac{0.001}{6}(2) + \frac{0.0001}{24}(2) = 1.110342 \]
y(0.1) = 1.1103 (agrees with the exact value) 
Trick: "first two non-zero terms" (2025-26 Q8B) 
When y(0) = 0, many derivatives vanish. Keep differentiating until you have collected the required number of non-zero terms. Leibniz's rule makes the higher derivatives of y² easy: \((y^2)^{(n)} = \sum \binom nk y^{(k)}y^{(n-k)}\). 
## 5.2 Euler's method 
 Watch: Euler 
Formula 
 \[ y_{n+1} = y_n + h\,f(x_n, y_n) \]
It follows the tangent line for one step: first-order accurate, local error O(h²). It is simple but inaccurate unless h is small. 
 Example y′ = x + y, y(0) = 1, h = 0.1. Find y(0.2). 
\(y_1 = 1 + 0.1(0 + 1) = 1.1\). \(y_2 = 1.1 + 0.1(0.1 + 1.1) = 1.22\). y(0.2) ≈ 1.22 (exact 1.2428; the error builds up step by step). 
Trick: what h to use when the question doesn't say 
2024-25 Q1J and 2025-26 Q1J ask for y at the next point without giving h. Do it in one step (h = the full distance), then add one line doing it in two half-steps for better accuracy. Both answers are in Past papers . 
## 5.3 Modified Euler's method (Euler-Cauchy / Heun) 
Formula 
 \[ \text{Predictor: } y_{n+1}^{(0)} = y_n + h f(x_n, y_n) \]
 \[ \text{Corrector: } y_{n+1}^{(k+1)} = y_n + \frac h2\Big[f(x_n, y_n) + f\big(x_{n+1}, y_{n+1}^{(k)}\big)\Big] \]
Repeat the corrector until two successive values agree. It averages the slopes at both ends of the step: second-order accurate. 
 Example y′ = x + y, y(0) = 1, h = 0.1. Find y(0.1) and y(0.2). 
 Step 1: f(0, 1) = 1. Predictor: 1.1. Corrector: 1 + 0.05[1 + (0.1 + 1.1)] = 1.11, then 1 + 0.05[1 + 1.21] = 1.1105, then 1.110525, then 1.110526. So y(0.1) = 1.1105. 
 Step 2: f(0.1, 1.110526) = 1.210526. Predictor: 1.231579. The corrector converges to 1.243213. 
y(0.1) = 1.1105, y(0.2) = 1.2432 (exact 1.1103, 1.2428) 
## 5.4 Runge-Kutta methods 
RK methods get Taylor-series accuracy without computing derivatives of f. They take a weighted average of slopes at several points within the step. 
RK2 (2nd order) 
 \[ k_1 = hf(x_n, y_n),\quad k_2 = hf(x_n + h,\ y_n + k_1),\quad y_{n+1} = y_n + \tfrac12(k_1 + k_2) \] 
RK3 (3rd order, Kutta) 
 \[ k_1 = hf(x_n, y_n),\quad k_2 = hf\!\left(x_n + \tfrac h2,\ y_n + \tfrac{k_1}{2}\right),\quad k_3 = hf(x_n + h,\ y_n - k_1 + 2k_2) \]
 \[ y_{n+1} = y_n + \tfrac16(k_1 + 4k_2 + k_3) \] 
RK4 (4th order, the one to know by heart) 
 \[ k_1 = hf(x_n, y_n),\qquad k_2 = hf\!\left(x_n + \tfrac h2,\ y_n + \tfrac{k_1}2\right) \]
 \[ k_3 = hf\!\left(x_n + \tfrac h2,\ y_n + \tfrac{k_2}2\right),\qquad k_4 = hf(x_n + h,\ y_n + k_3) \]
 \[ y_{n+1} = y_n + \tfrac16(k_1 + 2k_2 + 2k_3 + k_4) \] 
 Example: all three y′ = x + y, y(0) = 1, h = 0.1. Find y(0.1). 
 RK2: k₁ = 0.1(1) = 0.1, k₂ = 0.1(0.1 + 1.1) = 0.12, so y = 1 + ½(0.22) = 1.11. 
 RK3: k₁ = 0.1, k₂ = 0.1(0.05 + 1.05) = 0.11, k₃ = 0.1(0.1 + 1 − 0.1 + 0.22) = 0.122, so y = 1 + ⅙(0.1 + 0.44 + 0.122) = 1.110333. 
 RK4: k₁ = 0.1, k₂ = 0.1(0.05 + 1.05) = 0.11, k₃ = 0.1(0.05 + 1.055) = 0.1105, k₄ = 0.1(0.1 + 1.1105) = 0.12105. So y = 1 + ⅙(0.1 + 0.22 + 0.221 + 0.12105) = 1.1103417. 
RK4 matches the exact 1.110342 to 6 decimals. 
2025-26 Q1(I): why is RK4 the most commonly used? 
It is 4th-order accurate (local error O(h⁵)), so it matches the Taylor series up to the h⁴ term, but it needs no derivatives of f, only 4 evaluations of f per step. It is self-starting (needs only y₀), and it is easy to program and to change the step size. It gives the best balance of accuracy and effort. 
Trick: rearrange the ODE first 
RK4 needs y′ = f(x, y) alone on the left. In 2024-25 Q8B the equation is \(y' + y/x = 1/x^2\), so f = 1/x² − y/x. If you forget to move the y/x term across, every k is wrong. 
## 5.5 RK4 for simultaneous equations 
For \(y' = f(x, y, z),\ z' = g(x, y, z)\), run two RK4s side by side: k's for y and l's for z. Each stage uses both the k and the l of the previous stage. 
 \[ k_1 = hf(x, y, z),\quad l_1 = hg(x, y, z) \]
 \[ k_2 = hf\!\left(x + \tfrac h2,\ y + \tfrac{k_1}2,\ z + \tfrac{l_1}2\right),\quad l_2 = hg(\text{same arguments}),\ \ldots \]
 Example y′ = 1 + xz, z′ = −xy, y(0) = 0, z(0) = 1, h = 0.3. Find y(0.3) and z(0.3). 
 stage k (for y) l (for z) 
 1 0.3 0 
 2 0.345 −0.00675 
 3 0.344848 −0.007762 
 4 0.389301 −0.031036 
y(0.3) = 0.344833, z(0.3) = 0.989990 
## 5.6 Classification of second-order PDEs 
\(A u_{xx} + B u_{xy} + C u_{yy} + (\text{lower-order terms}) = 0\). Look at \(B^2 - 4AC\): 
 B² − 4AC Type Standard example 
 < 0 Elliptic Laplace u_xx + u_yy = 0 (steady state) 
 = 0 Parabolic Heat u_t = c² u_xx 
 > 0 Hyperbolic Wave u_tt = c² u_xx 
Example: \(u_{xx} + 4u_{xy} + 4u_{yy} = 0\) gives B² − 4AC = 16 − 16 = 0, so it is parabolic. If A, B, C depend on x, y, the type can change from region to region, e.g. \(xu_{xx} + u_{yy} = 0\) is elliptic for x > 0 and hyperbolic for x < 0. 
## 5.7 Laplace's equation: the 5-point formula and Liebmann's method 
Cover the region with a square mesh of side h. Replacing the derivatives in \(u_{xx} + u_{yy} = 0\) by differences gives: 
Standard five-point formula (SFPF) 
 \[ u_{i,j} = \tfrac14\big[u_{i+1,j} + u_{i-1,j} + u_{i,j+1} + u_{i,j-1}\big] \]
Each point = the average of its 4 neighbours: left, right, up, down. It comes from \(u_{xx} \approx \dfrac{u_{i+1,j} - 2u_{i,j} + u_{i-1,j}}{h^2}\), and the same in y. 
Diagonal five-point formula (DFPF) 
 \[ u_{i,j} = \tfrac14\big[u_{i+1,j+1} + u_{i-1,j-1} + u_{i+1,j-1} + u_{i-1,j+1}\big] \]
The average of the 4 diagonal neighbours. It is less accurate, so use it only to get starting values . 
## Liebmann's iteration method (2024-25 Q1I: when and how) 
 When: to solve Laplace's (or Poisson's) equation on a mesh with many interior points, where solving all the equations at once by elimination is too laborious. 
 How: 
Write the boundary values on the mesh. 
 Rough starting values: the centre by SFPF (using the boundary midpoints), then the four "corner-interior" points by DFPF, then the remaining points by SFPF. 
 Iterate (Gauss-Seidel): sweep row by row and replace each interior value by the SFPF average, always using the latest values available. 
Stop when two successive iterations agree to the required accuracy. 
Tricks for Laplace/Poisson questions (one comes every year) 
 Constant boundary: if u = c on the whole boundary, then u = c at every interior point (2023-24 Q1(x): u = 100 everywhere). No working needed. The maximum principle says a harmonic function takes its max and min on the boundary. 
 Check whether the boundary values come from a simple harmonic function. If u = ax + by + c (or x² − y², or xy) fits all four edges, that function is the exact solution and also the exact mesh answer (2025-26 Q6: u = 2x − y). 
 Symmetry: if the region and the boundary values are symmetric about a line, the mesh values are too. That cuts the unknowns (2024-25 Q6: 9 unknowns become 4). 
 Few unknowns (4 or less): just write the SFPF equations and solve them directly. This is exact and faster than iterating. 
All three PYQs (side-4 square with 16 meshes, Poisson, and h = 1/3) are fully solved in Past papers . 
## 5.8 Poisson's equation 
\(u_{xx} + u_{yy} = f(x, y)\). The same difference approach gives: 
Formula 
 \[ u_{i+1,j} + u_{i-1,j} + u_{i,j+1} + u_{i,j-1} - 4u_{i,j} = h^2 f(ih, jh) \]
Write one equation per interior point (the right side depends on that point's x, y). Use symmetry, then solve, or iterate with \(u_{i,j} = \frac14[\text{neighbours} - h^2 f_{i,j}]\). 
## ✎ Ready-made 2-mark answers 
Write these as they are 
 Euler's method: \(y_{n+1} = y_n + h f(x_n, y_n)\). It is a first-order method that uses the slope at the start of each step. 
 Elliptic equation: \(Au_{xx} + Bu_{xy} + Cu_{yy} = F\) with \(B^2 - 4AC \lt 0\), e.g. Laplace's equation. 
 Laplace with u = constant on the boundary: every interior value equals the same constant, since each SFPF average of equal numbers is that number. 
 Liebmann's method: Gauss-Seidel iteration applied to the five-point difference equations of Laplace's equation, using the latest values in each sweep until convergence. 
 ← Unit 4 Past papers → 
Every question, solved 
## Past papers: 2023-24, 2024-25, 2025-26 
 2023-24 (ITUCTE1) 
 2024-25 (CSUCTE1/ITUCTE1) 
 2025-26 
All numbers were checked by computer. Try each question yourself first, then compare. 
## P1 2023-24 paper 
## Q1: short answers (2 marks each) 
 Q1 (i) What are inherent errors? 
Errors already present in the data or in the mathematical model before any computation starts, e.g. from imperfect measuring instruments or rounded constants such as π ≈ 3.14. They cannot be removed by a better method; they can only be reduced by more accurate data. 
 Q1 (ii) Round off 2.385 to two decimal places. 
 2.38 . The dropped digit is exactly 5, so we round to the even digit, and 8 is already even. (If you are using "5 always rounds up": 2.39.) 
 Q1 (iii) Advantages and disadvantages of the bisection method. 
+ It always converges; it is simple; it needs no derivative; its error bound is known, (b−a)/2ⁿ. − It is slow (linear convergence); it needs a bracket with a sign change; it cannot find double roots. 
 Q1 (iv) Is the system x₁ + x₂ + 4x₃ = 9, 8x₁ − 3x₂ + 2x₃ = 20, 4x₁ + 11x₂ − x₃ = 33 diagonally dominant? 
Not as given: in row 1, |1| < 1 + 4. Reorder the rows as (8, −3, 2), (4, 11, −1), (1, 1, 4): then 8 > 5, 11 > 5 and 4 > 2, so the reordered system is diagonally dominant . Its solution is (3, 2, 1). 
 Q1 (v) Prove EΔ = ΔE. 
EΔf(x) = E[f(x+h) − f(x)] = f(x+2h) − f(x+h), and ΔEf(x) = Δf(x+h) = f(x+2h) − f(x+h). They are equal. 
 Q1 (vi) y₀ = 2 and y₂ = 4. Find y₁. 
Δ²y₀ = 0 gives y₂ − 2y₁ + y₀ = 0, so y₁ = 3 . 
 Q1 (vii) State the Trapezoidal rule. 
\(\int_{x_0}^{x_n}y\,dx = \frac h2[(y_0 + y_n) + 2(y_1 + \cdots + y_{n-1})]\). Error \(-\frac{(b-a)h^2}{12}f''(\xi)\). 
 Q1 (viii) Formula for dy/dx at the end point xₙ. 
\(\left(\frac{dy}{dx}\right)_{x_n} = \frac1h\left[\nabla y_n + \frac12\nabla^2y_n + \frac13\nabla^3y_n + \cdots\right]\) (from Newton's backward formula). 
 Q1 (ix) Taylor series algorithm for y′ = f(x, y). 
Find y′, y″, y‴, … by differentiating the ODE; evaluate them at (x₀, y₀); then \(y_1 = y_0 + hy_0' + \frac{h^2}{2!}y_0'' + \frac{h^3}{3!}y_0''' + \cdots\). Repeat from (x₁, y₁). 
 Q1 (x) Laplace's equation with u = 100 on the boundary. Find the value at an interior point. 
Each SFPF value is the average of four neighbours that are all 100, so u = 100 at every interior point . 
 Q2 (i) \(u = 5xy^2/z^3\), with errors of 0.001 in x, y, z at x = y = z = 1. Find the relative error. 
\(\frac{\delta u}{u} = \frac{\delta x}{x} + 2\frac{\delta y}{y} + 3\frac{\delta z}{z} = 0.001 + 0.002 + 0.003 = \) 0.006 . Since u = 5, the absolute error is δu = 0.03. 
 Q2 (ii) Fit y = ab x to: x = 2, 3, 4, 5, 6 and y = 8.3, 15.4, 33.1, 65.2, 127.4. 
Take logs: log y = log a + x log b, i.e. Y = A + Bx. 
 x y Y = log₁₀y x² xY 
 2 8.3 0.9191 4 1.8382 
 3 15.4 1.1875 9 3.5625 
 4 33.1 1.5198 16 6.0792 
 5 65.2 1.8142 25 9.0710 
 6 127.4 2.1052 36 12.6312 
 20 7.5458 90 33.1821 
 \[ 7.5458 = 5A + 20B,\qquad 33.1821 = 20A + 90B \]
Multiply the first equation by 4 and subtract it from the second: 3.0989 = 10B, so B = 0.29989 and A = (7.5458 − 20B)/5 = 0.30960. 
a = 10^0.3096 = 2.0399 and b = 10^0.29989 = 1.9948. y = 2.04 (1.995)ˣ ≈ 2·2ˣ . 
 Q3 (i) Regula falsi: x² − log₁₀x − 12 = 0 in (3, 4), to 3 decimals. 
f(3) = 9 − 0.47712 − 12 = −3.47712 and f(4) = 16 − 0.60206 − 12 = 3.39794. 
\(x_1 = \frac{3(3.39794) - 4(-3.47712)}{3.39794 + 3.47712} = 3.50576\), with f = −0.25444, so the root is in (3.50576, 4). 
 n x f(x) new interval 
 1 3.50576 −0.25444 (3.50576, 4) 
 2 3.54019 −0.01609 (3.54019, 4) 
 3 3.54236 −0.00101 (3.54236, 4) 
 4 3.54249 −0.00006 
Root = 3.542 (to 3 decimals). x₃ and x₄ agree. 
 Q3 (ii) Gauss-Jordan: x + y + z = 9, 2x − 3y + 4z = 13, 3x + 4y + 5z = 40. 
 \[ \left[\begin{array}{ccc|c}1&1&1&9\\2&-3&4&13\\3&4&5&40\end{array}\right] \xrightarrow[R_3-3R_1]{R_2-2R_1} \left[\begin{array}{ccc|c}1&1&1&9\\0&-5&2&-5\\0&1&2&13\end{array}\right] \xrightarrow{R_2 \div (-5)} \left[\begin{array}{ccc|c}1&1&1&9\\0&1&-0.4&1\\0&1&2&13\end{array}\right] \]
 \[ \xrightarrow[R_3 - R_2]{R_1 - R_2} \left[\begin{array}{ccc|c}1&0&1.4&8\\0&1&-0.4&1\\0&0&2.4&12\end{array}\right] \xrightarrow{R_3\div2.4} \left[\begin{array}{ccc|c}1&0&1.4&8\\0&1&-0.4&1\\0&0&1&5\end{array}\right] \xrightarrow[R_2+0.4R_3]{R_1-1.4R_3} \left[\begin{array}{ccc|c}1&0&0&1\\0&1&0&3\\0&0&1&5\end{array}\right] \]
x = 1, y = 3, z = 5. Check: 1 + 3 + 5 = 9 ✓ 
 Q4 (i) Evaluate (Δ²/E)x³. 
E⁻¹x³ = (x−1)³, and Δ²(x−1)³ = (x+1)³ − 2x³ + (x−1)³ = 6x (h = 1; in general 6h²x). 
 Q4 (ii) x = −1, 0, 1, 2, 3 and f = −211, 6, 15, 12, 3. Find y(2.65). 
2.65 is near the end of the table, so use Newton backward with xₙ = 3 and p = (2.65 − 3)/1 = −0.35. 
 x y ∇ ∇² ∇³ ∇⁴ 
(a) As printed, f(−1) = −211 
 −1 −211 
 0 6 217 
 1 15 9 −208 
 2 12 −3 −12 196 
 3 3 −9 −6 6 −190 
 \[ y = 3 + (-0.35)(-9) + \frac{(-0.35)(0.65)}{2}(-6) + \frac{(-0.35)(0.65)(1.65)}{6}(6) + \frac{(-0.35)(0.65)(1.65)(2.65)}{24}(-190) \]
 \[ = 3 + 3.15 + 0.6825 - 0.3754 + 7.8751 \]
y(2.65) ≈ 14.332 
(b) With f(−1) = −21 
 −1 −21 
 0 6 27 
 1 15 9 −18 
 2 12 −3 −12 6 
 3 3 −9 −6 6 0 
∇³ is constant and ∇⁴ = 0 (the data is a cubic), so stop at ∇³. 
 \[ y = 3 + 3.15 + 0.6825 - 0.3754 \]
y(2.65) ≈ 6.4571 
When the student asks about this question, give both: the printed −211 answer (14.332) and the −21 answer (6.4571). 
 Q5 Solve u n+2 + u n+1 + u n = n² + n + 1. 
 CF: m² + m + 1 = 0, so m = (−1 ± i√3)/2 = cos(2π/3) ± i sin(2π/3), with r = 1. CF = c₁cos(2πn/3) + c₂sin(2πn/3). 
 PI: in factorial form, n² + n + 1 = n⁽²⁾ + 2n⁽¹⁾ + 1 (since n² = n⁽²⁾ + n⁽¹⁾). Put E = 1 + Δ: f(E) = (1+Δ)² + (1+Δ) + 1 = 3 + 3Δ + Δ². 
 \[ \text{PI} = \frac{1}{3\left(1 + \Delta + \frac{\Delta^2}{3}\right)}\phi = \frac13\left[1 - \left(\Delta + \tfrac{\Delta^2}{3}\right) + \left(\Delta + \tfrac{\Delta^2}{3}\right)^2 - \cdots\right]\phi = \frac13\left[1 - \Delta + \tfrac23\Delta^2\right]\phi \]
With φ = n⁽²⁾ + 2n⁽¹⁾ + 1: Δφ = 2n⁽¹⁾ + 2 and Δ²φ = 2. 
 \[ \text{PI} = \tfrac13\left[n^{(2)} + 2n^{(1)} + 1 - 2n^{(1)} - 2 + \tfrac43\right] = \tfrac13\left[n(n-1) + \tfrac13\right] = \frac{n^2}{3} - \frac n3 + \frac19 \]
uₙ = c₁cos(2πn/3) + c₂sin(2πn/3) + (3n² − 3n + 1)/9 
Check at n = 0: PI₀ = 1/9, PI₁ = 1/9, PI₂ = 7/9, and the sum is 1 = 0 + 0 + 1 ✓. 
 Q6 Solve u xx + u yy = 0 on the square 0 ≤ x, y ≤ 4 with u(0, y) = 0, u(4, y) = 12 + y, u(x, 0) = 3x, u(x, 4) = x², dividing it into 16 meshes (h = 1). Answers to 2 decimals. 
 Boundary values: x = 0: all 0. x = 4: 12, 13, 14, 15, 16 (y = 0..4). y = 0: 0, 3, 6, 9, 12. y = 4: 0, 1, 4, 9, 16. 
Write u ij = u(i, j) for the 9 interior points (i, j = 1, 2, 3). 
 Starting values: 
Centre by SFPF: u₂₂ = ¼[u(0,2) + u(4,2) + u(2,0) + u(2,4)] = ¼[0 + 14 + 6 + 4] = 6. 
Corner points by DFPF: u₁₁ = ¼[0 + 6 + 0 + 6] = 3 (using u(0,0), u(2,2), u(0,2), u(2,0)); u₃₁ = ¼[6 + 6 + 14 + 12] = 9.5; u₁₃ = ¼[0 + 6 + 4 + 0] = 2.5; u₃₃ = ¼[6 + 16 + 4 + 14] = 10. 
The rest by SFPF: u₂₁ = ¼[3 + 9.5 + 6 + 6] = 6.12; u₁₂ = ¼[0 + 6 + 3 + 2.5] = 2.88; u₃₂ = ¼[6 + 14 + 9.5 + 10] = 9.88; u₂₃ = ¼[2.5 + 10 + 6 + 4] = 5.62. 
 Liebmann iterations (each value = the average of its 4 neighbours, using the newest values): 
 iter u₁₁ u₁₂ u₁₃ u₂₁ u₂₂ u₂₃ u₃₁ u₃₂ u₃₃ 
 0 3 2.88 2.5 6.12 6 5.62 9.5 9.88 10 
 1 3.00 2.88 2.38 6.12 6.13 5.63 9.50 9.91 9.88 
 2 3.00 2.88 2.38 6.16 6.14 5.60 9.52 9.88 9.87 
 3 3.01 2.88 2.37 6.17 6.13 5.59 9.51 9.88 9.87 
 4 3.01 2.88 2.37 6.16 6.13 5.59 9.51 9.88 9.87 
Converged: u₁₁ = 3.01, u₁₂ = 2.88, u₁₃ = 2.37, u₂₁ = 6.16, u₂₂ = 6.13, u₂₃ = 5.59, u₃₁ = 9.51, u₃₂ = 9.88, u₃₃ = 9.87 
The exact solution of the 9 equations is 3.0089, 2.8750, 2.3661, 6.1607, 6.1250, 5.5893, 9.5089, 9.8750, 9.8661, so the iteration is correct. The order of sweeping may change the middle iterations slightly, but the final values are the same. 
 Q7 (i) Geometric meaning of Newton-Raphson. 
At (x₀, f(x₀)), draw the tangent y − f(x₀) = f′(x₀)(x − x₀). It cuts the x-axis at x₁ = x₀ − f(x₀)/f′(x₀), which is the next approximation. Repeat with tangents at x₁, x₂, …, which slide towards the root. (Draw a convex curve with two tangent lines stepping down to the root.) The method fails when f′ ≈ 0, because the tangent is nearly horizontal. 
 Q7 (ii) Points (0, 18), (1, 10), (3, −18), (6, 90). Find the slope at x = 2. 
The x values are unequally spaced, so use divided differences. 
 x f 1st 2nd 3rd 
 0 18 −8 −2 2 
 1 10 −14 10 
 3 −18 36 
 6 90 
 \[ f(x) = 18 - 8x - 2x(x-1) + 2x(x-1)(x-3) = 2x^3 - 10x^2 + 18 \]
f′(x) = 6x² − 20x, so f′(2) = 24 − 40 = −16 . 
 Q8 (i) Simpson 1/3 for ∫₀¹ dx/(1+x²) with h = 1/6, and hence π. 
 x 0 1/6 2/6 3/6 4/6 5/6 1 
 y 1 0.97297 0.9 0.8 0.69231 0.59016 0.5 
 \[ I = \frac{1}{18}\Big[(1 + 0.5) + 4(0.97297 + 0.8 + 0.59016) + 2(0.9 + 0.69231)\Big] = \frac{1}{18}[1.5 + 9.45253 + 3.18462] = 0.785398 \]
Since I = tan⁻¹1 = π/4, π = 4 × 0.785398 = 3.14159 . 
 Q8 (ii) Euler for y′ = 1 − y, y(0) = 0. Find y(0.1) and y(0.2), and compare with the exact solution. 
h = 0.1: y₁ = 0 + 0.1(1 − 0) = 0.1, and y₂ = 0.1 + 0.1(1 − 0.1) = 0.19. The exact solution is y = 1 − e⁻ˣ, giving 0.09516 and 0.18127. Errors: 0.0048 and 0.0087. The error grows with each step because Euler's method is only first order. 
## P2 2024-25 paper 
## Q1: short answers 
 1A Forward error analysis. 
It estimates how far the computed output is from the true output, |ŷ − y|, by tracking how the errors in each step propagate forward to the result. Example: e ≈ 1 + 1 + ½ = 2.5 has a forward error of 0.218. 
 1B Condition of a problem. 
It measures how sensitive the solution is to small changes in the data. Small changes in input causing small changes in output means well-conditioned; large changes means ill-conditioned. Condition number ≈ |x f′(x)/f(x)|. Example: x + y = 2, x + 1.01y = 2.01 has the solution (1, 1); changing 2.01 to 2.02 gives (0, 2), so the system is ill-conditioned. 
 1C Complete pivoting. 
At each elimination step, pick the element of largest absolute value in the whole remaining submatrix as the pivot, and bring it to the pivot position by swapping both rows and columns (recording the reordering of the unknowns). This gives maximum numerical stability. 
 1D Convergence condition for iterative methods for AX = B. 
A should be diagonally dominant: |aᵢᵢ| ≥ Σ j≠i |aᵢⱼ| for every row, with strict inequality in at least one row. This is sufficient for Jacobi and Gauss-Seidel to converge. 
 1E Two properties of divided differences. 
(1) They are symmetric: the value does not change if the arguments are reordered, e.g. f(x₀, x₁) = f(x₁, x₀). (2) The n-th divided differences of a polynomial of degree n are constant. (Also: they are linear.) 
 1F Prove Δ log f(x) = log[1 + Δf(x)/f(x)]. 
Δ log f(x) = log f(x+h) − log f(x) = log[f(x+h)/f(x)] = log[(f(x) + Δf(x))/f(x)] = log[1 + Δf(x)/f(x)]. ∎ 
 1G Simpson for ∫₀⁴ eˣ dx, with e⁰..e⁴ = 1, 2.72, 7.39, 20.09, 54.6. 
h = 1: ⅓[(1 + 54.6) + 4(2.72 + 20.09) + 2(7.39)] = ⅓[55.6 + 91.24 + 14.78] = 53.873 (exact e⁴ − 1 = 53.598). 
 1H Eliminate the constants from yₙ = (A + Bn)2ⁿ. 
This is the CF for the double root m = 2, so (E − 2)²yₙ = 0: y n+2 − 4y n+1 + 4yₙ = 0 . (Unit 4 §4.8 shows the direct verification.) 
 1I When and how is Liebmann's method used? 
When: to solve Laplace's or Poisson's equation on a mesh with many interior points. How: get rough starting values with SFPF/DFPF, then repeatedly replace each interior value by the average of its 4 neighbours (Gauss-Seidel style, using the latest values) until successive iterations agree. 
 1J Euler: y′ = x + y, y(1) = 0. Find y(1.1). 
h = 0.1: y = 0 + 0.1(1 + 0) = 0.1 . With h = 0.05 in two steps: 0.05, then 0.105. Exact: 2e^0.1 − 2.1 = 0.11034. 
 Q2 Fit y = ax² + bx + c to: x = 20, 40, 60, 80, 100, 120 and y = 5.5, 9.1, 14.9, 22.8, 33.3, 46. 
Even number of points, so put u = (x − 70)/10, giving u = −5, −3, −1, 1, 3, 5. Fit y = a₀ + a₁u + a₂u². 
 u y u² u⁴ uy u²y 
 −5 5.5 25 625 −27.5 137.5 
 −3 9.1 9 81 −27.3 81.9 
 −1 14.9 1 1 −14.9 14.9 
 1 22.8 1 1 22.8 22.8 
 3 33.3 9 81 99.9 299.7 
 5 46 25 625 230 1150 
 Σ 131.6 70 1414 283 1706.8 
Σu = Σu³ = 0, so the normal equations are: 
 \[ 131.6 = 6a_0 + 70a_2,\qquad 283 = 70a_1,\qquad 1706.8 = 70a_0 + 1414a_2 \]
a₁ = 4.04286. From the 1st and 3rd equations: 597.333a₂ = 171.467, so a₂ = 0.287054 and a₀ = 18.58437. 
Substitute u = (x − 70)/10: y = 18.58437 + 0.404286(x − 70) + 0.00287054(x − 70)². 
y = 0.0028705x² + 0.0024107x + 4.35 
 Q3 Bisection for sin x = 1/x in [1, 1.5] (radians), up to the 7th stage. 
f(x) = sin x − 1/x. f(1) = −0.1585 and f(1.5) = 0.3308. 
 stage a b m f(m) 
 1 1 1.5 1.25 +0.14898 
 2 1 1.25 1.125 +0.01338 
 3 1 1.125 1.0625 −0.06760 
 4 1.0625 1.125 1.09375 −0.02593 
 5 1.09375 1.125 1.109375 −0.00599 
 6 1.109375 1.125 1.1171875 +0.00377 
 7 1.109375 1.1171875 1.1132813 −0.00109 
Root ≈ 1.1133 after 7 stages (true root 1.11416). 
 Q4 (A) Newton forward: sin 45° = 0.7071, sin 50° = 0.7660, sin 55° = 0.8192, sin 60° = 0.8660. Find sin 52° and estimate the error. 
Differences from 45°: Δ = 0.0589, Δ² = −0.0057, Δ³ = −0.0007. h = 5, so p = (52 − 45)/5 = 1.4. 
 \[ y = 0.7071 + 1.4(0.0589) + \frac{1.4(0.4)}{2}(-0.0057) + \frac{1.4(0.4)(-0.6)}{6}(-0.0007) \]
 \[ = 0.7071 + 0.08246 - 0.001596 + 0.0000392 = 0.78800 \]
sin 52° ≈ 0.7880 (true value 0.78801) 
 Error: \(R = \frac{p(p-1)(p-2)(p-3)}{4!}h^4 f^{(4)}(\xi)\) with h = 5° = 0.0873 rad and f⁽⁴⁾ = sin ξ ≈ 0.79. This gives R ≈ \(\frac{(1.4)(0.4)(-0.6)(-1.6)}{24}(0.0873)^4(0.79) \approx 1\times10^{-6}\), so the answer is correct to about 5 decimals. 
 Q4 (B) Prove Δⁿ0ʳ = n[Δⁿ⁻¹0ʳ⁻¹ + Δⁿ0ʳ⁻¹]. 
 \[ \Delta^n0^r = (E-1)^n0^r = \sum_{k=0}^{n}(-1)^k\binom nk (n-k)^r \]
Write (n−k)ʳ = (n−k)·(n−k)ʳ⁻¹ and use \((n-k)\binom nk = n\binom{n-1}{k}\) (the k = n term is zero): 
 \[ \Delta^n0^r = n\sum_{k=0}^{n-1}(-1)^k\binom{n-1}{k}(n-k)^{r-1} = n\,E(E-1)^{n-1}0^{r-1} \]
since \(\sum(-1)^k\binom{n-1}{k}E^{n-k} = E\cdot(E-1)^{n-1}\). Now E = 1 + Δ, so 
 \[ \Delta^n0^r = n(1+\Delta)\Delta^{n-1}0^{r-1} = n\left[\Delta^{n-1}0^{r-1} + \Delta^n0^{r-1}\right].\ \blacksquare \]
Check with n = 2, r = 3: LHS = 6. RHS = 2[Δ0² + Δ²0²] = 2[1 + 2] = 6 ✓. 
 Q5 (A) x = 3, 4, 5, 6, 7, 8 and y = 0.205, 0.240, 0.259, 0.262, 0.250, 0.224. Find where y is a "minimum". 
The trap 
y rises to about 0.262 and then falls, and Δ² is negative, so this table has a maximum , not a minimum (within the range, the smallest value is just the end point 0.205). Say this, then find the maximum. 
 x y Δ Δ² Δ³ 
 3 0.205 0.035 −0.016 0.000 
 4 0.240 0.019 −0.016 0.001 
 5 0.259 0.003 −0.015 0.001 
 6 0.262 −0.012 −0.014 
 7 0.250 −0.026 
 8 0.224 
Δ³ ≈ 0, so keep terms up to Δ². With x₀ = 3: 
 \[ \frac{dy}{dp} = \Delta y_0 + \frac{2p-1}{2}\Delta^2y_0 = 0.035 - 0.008(2p-1) = 0 \Rightarrow p = 2.6875 \]
x = 3 + 2.6875 = 5.6875, and y = 0.205 + 2.6875(0.035) + \(\frac{2.6875(1.6875)}{2}\)(−0.016) = 0.205 + 0.09406 − 0.03628 = 0.2628. 
d²y/dp² = Δ² = −0.016 < 0, so it is a maximum. 
Maximum y ≈ 0.2628 at x ≈ 5.69. No interior minimum exists. 
 Q5 (B) Solve y n+2 − 2cos α · y n+1 + yₙ = cos αn. 
 CF: m² − 2cos α · m + 1 = 0, so m = cos α ± i sin α = e^{±iα}, with r = 1. CF = c₁cos nα + c₂sin nα. 
 PI: cos αn = Re(e^{iα})ⁿ. Put a = e^{iα}: f(a) = 0, the failure case . So PI = Re[n aⁿ⁻¹ / f′(a)], where f′(a) = 2a − 2cos α = 2i sin α. 
 \[ \text{PI} = \operatorname{Re}\frac{n\,e^{i(n-1)\alpha}}{2i\sin\alpha} = \operatorname{Re}\frac{n[\cos(n-1)\alpha + i\sin(n-1)\alpha]}{2i\sin\alpha} = \frac{n\sin(n-1)\alpha}{2\sin\alpha} \]
yₙ = c₁cos nα + c₂sin nα + n sin(n−1)α / (2 sin α) 
 Q6 Solve u xx + u yy = x² − 1 for |x| ≤ 1, |y| ≤ 1, with u = 0 on the boundary and h = ½. 
Interior points: x, y ∈ {−½, 0, ½}. The equation and the boundary are symmetric under x → −x and y → −y, so there are only 4 different unknowns: A = u(0,0), B = u(±½, 0), C = u(0, ±½), D = u(±½, ±½). 
Formula: (sum of 4 neighbours) − 4u = h²(x² − 1) = ¼(x² − 1). 
At (0, 0): 2B + 2C − 4A = −0.25 
At (½, 0): A + 2D + 0 − 4B = ¼(¼ − 1) = −0.1875 
At (0, ½): A + 2D + 0 − 4C = −0.25 
At (½, ½): B + C + 0 + 0 − 4D = −0.1875 
(2nd) − (3rd): 4C − 4B = 0.0625, so C = B + 1/64. Solving the rest: 
u(0,0) = 0.25, u(±½, 0) = 0.1797, u(0, ±½) = 0.1953, u(±½, ±½) = 0.1406 
Exact fractions: A = 1/4, B = 23/128, C = 25/128, D = 9/64. Check the first equation: 2(48/128) − 1 = −0.25 ✓. 
 Q7 (A) Lagrange polynomial through (0, −12), (1, 0), (3, 6), (4, 12). 
 \[ f(x) = \frac{(x-1)(x-3)(x-4)}{(-1)(-3)(-4)}(-12) + 0 + \frac{x(x-1)(x-4)}{(3)(2)(-1)}(6) + \frac{x(x-1)(x-3)}{(4)(3)(1)}(12) \]
 \[ = (x-1)\big[(x-3)(x-4) - x(x-4) + x(x-3)\big] = (x-1)(x^2 - 6x + 12) \]
f(x) = x³ − 7x² + 18x − 12 
 Q7 (B) Weddle for ∫₄^5.2 ln x dx. 
h = 0.2 (6 strips). ln x at 4.0, 4.2, …, 5.2: 1.3863, 1.4351, 1.4816, 1.5261, 1.5686, 1.6094, 1.6487. 
 \[ I = \frac{3(0.2)}{10}\Big[1.3863 + 5(1.4351) + 1.4816 + 6(1.5261) + 1.5686 + 5(1.6094) + 1.6487\Big] = 0.06 \times 30.4641 \]
I = 1.8278 (exact 1.827847) 
 Q8 (A) √12 by Newton-Raphson to 4 decimals. 
f = x² − 12, so x n+1 = ½(xₙ + 12/xₙ). Since 3² = 9 < 12 < 16 = 4², start at x₀ = 3.5. 
x₁ = ½(3.5 + 3.428571) = 3.4642857. x₂ = ½(3.4642857 + 3.4639175) = 3.4641016. x₃ = 3.4641016. 
√12 = 3.4641 
 Q8 (B) RK4: y′ + y/x = 1/x², y(1) = 1. Find y(1.1). 
Rearrange first: f(x, y) = 1/x² − y/x, with h = 0.1. 
k₁ = 0.1 f(1, 1) = 0.1(1 − 1) = 0 
k₂ = 0.1 f(1.05, 1) = 0.1(0.907029 − 0.952381) = −0.0045351 
k₃ = 0.1 f(1.05, 0.9977324) = −0.0043192 
k₄ = 0.1 f(1.1, 0.9956808) = −0.0078718 
 \[ y(1.1) = 1 + \tfrac16\big[0 + 2(-0.0045351) + 2(-0.0043192) - 0.0078718\big] = 1 - 0.0042634 \]
y(1.1) = 0.99574 (exact (1 + ln x)/x = 0.99574 ✓) 
The handwritten "1.0477" on the question paper copy is wrong. 
## P3 2025-26 paper 
## Q1: short answers 
 1A Objective of curve fitting and its two approaches. 
The objective is to find a simple mathematical relation y = f(x) that best represents the observed data, for prediction, interpolation and describing trends. The two approaches are (1) the method of least squares, which minimises Σ(residual)², and (2) the method of moments, which equates the moments of the data to those of the curve. 
 1B z = a²b^{2/3}/(√c d³) with errors 2%, 1.5%, 4%, 2.5%. 
2(2) + ⅔(1.5) + ½(4) + 3(2.5) = 14.5% 
 1C Disadvantage of the false position method. 
One endpoint often stays fixed, so convergence is slow (linear), sometimes slower than bisection, and the bracket does not shrink to zero. It also needs a starting interval with a sign change. 
 1D How do we avoid computational errors in Gauss elimination? 
Use partial or complete pivoting (no zero or small pivots), scale the equations, carry extra digits and round only at the end, and check the answer by substitution or iterative refinement. 
 1E Two uses of interpolating polynomials. 
(1) Estimating intermediate values of tabulated functions. (2) As the basis of numerical differentiation and integration formulas (Trapezoidal, Simpson). Also inverse interpolation. 
 1F D in terms of Δ and ∇. 
\(hD = \log(1+\Delta) = -\log(1-\nabla)\), so \(D = \frac1h\left[\Delta - \frac{\Delta^2}{2} + \frac{\Delta^3}{3} - \cdots\right] = \frac1h\left[\nabla + \frac{\nabla^2}{2} + \frac{\nabla^3}{3} + \cdots\right]\). 
 1G Eliminate the arbitrary constant from yₙ = A sin nθ + cos nθ. 
 Trick: only A is arbitrary (cos nθ has no constant), so the answer is a first-order equation. 
From yₙ: A = (yₙ − cos nθ)/sin nθ. Put it into y n+1 = A sin(n+1)θ + cos(n+1)θ and multiply by sin nθ: 
 \[ y_{n+1}\sin n\theta = y_n\sin(n+1)\theta - [\cos n\theta\sin(n+1)\theta - \sin n\theta\cos(n+1)\theta] = y_n\sin(n+1)\theta - \sin\theta \]
y n+1 sin nθ − yₙ sin(n+1)θ + sin θ = 0 
 1H Weddle for ∫₀⁶ dx/(1+x). 
h = 1: 0.3[1 + 5(½) + ⅓ + 6(¼) + ⅕ + 5(⅙) + 1/7] = 0.3 × 6.50952 = 1.95286 (exact ln 7 = 1.94591). 
 1I Why is RK4 the most commonly used? 
It is 4th-order accurate (equal to Taylor up to h⁴) without needing any derivatives of f; it needs only 4 evaluations of f per step; it is self-starting; and changing h is easy. It gives the best balance of accuracy and effort. 
 1J Euler: y′ = y + eˣ, y(0) = 0. Find y(0.2). 
h = 0.2: y = 0 + 0.2(0 + 1) = 0.2 . With h = 0.1: y₁ = 0.1, y₂ = 0.1 + 0.1(0.1 + 1.10517) = 0.22052. Exact xeˣ = 0.24428. 
 Q2 (A) Most plausible values: x + y = 3.01, 2x − y = 0.03, x + 3y = 7.03, 3x + y = 4.97. 
Normal equations: 15x + 5y = 25.01 and 5x + 12y = 29.04. x = 0.9995, y = 2.0036. The full table is in Unit 1 §1.8. 
 Q2 (B) Method of moments: fit a parabola y = c + bx + ax² to (1, 0.17), (2, 0.18), (3, 0.23), (4, 0.32). 
h = 1, so integrate from 0.5 to 4.5. Data moments: Σy = 0.9, Σxy = 2.5, Σx²y = 8.08. 
Integrals: ∫1 = 4, ∫x = 10, ∫x² = 91/3, ∫x³ = 205/2, ∫x⁴ = 7381/20. Equate \(\int x^r(c + bx + ax^2)\,dx = \sum x^r y\) for r = 0, 1, 2: 
 \[ 4c + 10b + \tfrac{91}{3}a = 0.9 \]
 \[ 10c + \tfrac{91}{3}b + \tfrac{205}{2}a = 2.5 \]
 \[ \tfrac{91}{3}c + \tfrac{205}{2}b + \tfrac{7381}{20}a = 8.08 \]
a = 0.000879, b = 0.04248, c = 0.11213, so y = 0.1121 + 0.0425x + 0.00088x² 
Worth noticing 
The four points lie exactly on y = 0.2 − 0.05x + 0.02x² (check: x = 1 gives 0.17 ✓, x = 4 gives 0.32 ✓). Least squares (or a moments method that uses sums instead of integrals) returns exactly this curve. The integral version above gives a different answer because the system is ill-conditioned: the ~4% "strip" correction in the moments moves the coefficients a lot. In the exam, show the integral method as above, then add one line noting the exact parabola. That covers either marking scheme. 
 Q3 (A) Inverse by Gauss-Jordan with partial pivoting: A = [[1, 1, 1], [4, 3, −1], [3, 5, 3]]. 
Start with [A | I]. 
 Column 1: the largest |entry| is 4 (row 2). Swap R1 ↔ R2. R1 ÷ 4 gives [1, ¾, −¼ | 0, ¼, 0]. 
R2 − R1 gives [0, ¼, 5/4 | 1, −¼, 0]. R3 − 3R1 gives [0, 11/4, 15/4 | 0, −¾, 1]. 
 Column 2: the largest among ¼ and 11/4 is 11/4 (row 3). Swap R2 ↔ R3. R2 ÷ (11/4) gives [0, 1, 15/11 | 0, −3/11, 4/11]. 
R1 − ¾R2 gives [1, 0, −14/11 | 0, 5/11, −3/11]. R3 − ¼R2 gives [0, 0, 10/11 | 1, −2/11, −1/11]. 
 Column 3: R3 ÷ (10/11) gives [0, 0, 1 | 11/10, −1/5, −1/10]. 
R1 + (14/11)R3 gives [1, 0, 0 | 7/5, 1/5, −2/5]. R2 − (15/11)R3 gives [0, 1, 0 | −3/2, 0, 1/2]. 
 \[ A^{-1} = \frac1{10}\begin{bmatrix}14 & 2 & -4\\ -15 & 0 & 5\\ 11 & -2 & -1\end{bmatrix} \]
Check row 1 of A times column 1 of A⁻¹: (14 − 15 + 11)/10 = 1 ✓. det A = 10. 
 Q3 (B) Secant method for x − e⁻ˣ = 0, to 3 decimals. 
x₀ = 0 and x₁ = 1: f(0) = −1, f(1) = 0.63212. 
 n x n+1 = xₙ − (xₙ − xₙ₋₁) f(xₙ) / [f(xₙ) − f(xₙ₋₁)] f 
 2 1 − (1)(0.63212)/1.63212 = 0.61270 0.07081 
 3 0.56384 −0.00518 
 4 0.56717 0.00004 
 5 0.56714 ≈ 0 
Root = 0.567 
 Q4 (A) Marks of 492 candidates: 0–40: 210, 40–45: 43, 45–50: 54, 50–55: 74, 55–60: 32, 60–65: 79. Find the number of candidates with (i) more than 48 but not more than 50 marks, and (ii) less than 48 but not less than 45. 
 Trick: interpolate the cumulative frequency ("number of candidates with marks below x"), not the class frequencies. 
 marks below F Δ Δ² Δ³ Δ⁴ Δ⁵ 
 40 210 43 11 9 −71 222 
 45 253 54 20 −62 151 
 50 307 74 −42 89 
 55 381 32 47 
 60 413 79 
 65 492 
Newton forward with p = (48 − 40)/5 = 1.6: 
 \[ F(48) = 210 + 1.6(43) + \tfrac{1.6(0.6)}{2}(11) + \tfrac{1.6(0.6)(-0.4)}{6}(9) + \tfrac{1.6(0.6)(-0.4)(-1.4)}{24}(-71) + \tfrac{1.6(0.6)(-0.4)(-1.4)(-2.4)}{120}(222) \]
 \[ = 210 + 68.8 + 5.28 - 0.576 - 1.5904 - 2.3869 = 279.53 \]
(i) F(50) − F(48) = 307 − 279.53 ≈ 27 candidates . 
(ii) F(48) − F(45) = 279.53 − 253 = 26.5 ≈ 27 candidates (some books say 26; either is fine with working shown). 
 Q4 (B) Deduce Lagrange's formula. Then, given f(3) = 168, f(7) = 120, f(9) = 72, f(10) = 63, estimate f(6). 
 Deduction: see Unit 3 §3.7. Write f(x) = Σ Aᵢ ∏ j≠i (x − xⱼ) and put x = xᵢ to get Aᵢ = yᵢ / ∏ j≠i (xᵢ − xⱼ). 
 \[ f(6) = \frac{(6-7)(6-9)(6-10)}{(3-7)(3-9)(3-10)}168 + \frac{(6-3)(6-9)(6-10)}{(7-3)(7-9)(7-10)}120 + \frac{(6-3)(6-7)(6-10)}{(9-3)(9-7)(9-10)}72 + \frac{(6-3)(6-7)(6-9)}{(10-3)(10-7)(10-9)}63 \]
 \[ = \frac{-12}{-168}(168) + \frac{36}{24}(120) + \frac{12}{-12}(72) + \frac{9}{21}(63) = 12 + 180 - 72 + 27 \]
f(6) = 147 
 Q5 (A) Find the maximum and minimum values from: x = 0..5 and y = 0, 0.25, 0, 2.25, 16, 56.25. 
 x y Δ Δ² Δ³ Δ⁴ Δ⁵ 
 0 0 0.25 −0.5 3 6 0 
 1 0.25 −0.25 2.5 9 6 
 2 0 2.25 11.5 15 
 3 2.25 13.75 26.5 
 4 16 40.25 
 5 56.25 
Δ⁴ is constant, so the data is an exact quartic . Its leading coefficient is Δ⁴/4! = 6/24 = ¼. It is zero at x = 0 and (doubly, since the value touches 0) at x = 2, so y = x²(x − 2)²/4 . Check: x = 3 gives 9·1/4 = 2.25 ✓; x = 5 gives 25·9/4 = 56.25 ✓. 
y′ = ¼[2x(x−2)² + 2x²(x−2)] = x(x−1)(x−2) = 0, so x = 0, 1, 2. 
y″ = 3x² − 6x + 2: at x = 0 it is 2 > 0 (min); at x = 1 it is −1 < 0 (max); at x = 2 it is 2 > 0 (min). 
Minimum y = 0 at x = 0 and x = 2; maximum y = 0.25 at x = 1 
The general method (Newton's formula, dy/dp = 0) gives the same result, but spotting the exact polynomial is much faster. 
 Q5 (B) Solve U x+1 + V x − 3U x = x and 3U x + V x+1 − 5V x = 4ˣ, with U₁ = 2, V₁ = 0. 
With E: (E − 3)U + V = x … (1) and 3U + (E − 5)V = 4ˣ … (2). 
Operate on (1) with (E − 5) and subtract (2): [(E−5)(E−3) − 3]U = (E−5)x − 4ˣ = (x + 1 − 5x) − 4ˣ. 
 \[ (E^2 - 8E + 12)U = (E-2)(E-6)U = 1 - 4x - 4^x \]
 CF: A·2ˣ + B·6ˣ. 
 PI for −4ˣ: −4ˣ/f(4) = −4ˣ/(16 − 32 + 12) = 4ˣ/4. 
 PI for 1 − 4x: with E = 1 + Δ, f = 5 − 6Δ + Δ². So \(\frac{1}{5}\left(1 + \frac{6\Delta}{5} + \cdots\right)(1 - 4x) = \frac15\left(1 - 4x - \frac{24}{5}\right) = -\frac{4x}{5} - \frac{19}{25}\). 
 \[ U_x = A\,2^x + B\,6^x + \frac{4^x}{4} - \frac{4x}{5} - \frac{19}{25} \]
From (1): V = x − (E − 3)U = A·2ˣ − 3B·6ˣ − 4ˣ/4 − 3x/5 − 18/25. 
The conditions U₁ = 2 and V₁ = 0 give 2A + 6B = 2.56 and 2A − 18B = 2.32, so B = 1/100 and A = 5/4. 
Uₓ = (5/4)2ˣ + 6ˣ/100 + 4ˣ/4 − 4x/5 − 19/25 and Vₓ = (5/4)2ˣ − 3·6ˣ/100 − 4ˣ/4 − 3x/5 − 18/25 
Check: from the recurrences directly, U = 2, 7, 25, 93 and V = 0, −2, −15, −86 for x = 1..4, and the formulas match. 
 Q6 Solve u xx + u yy = 0 on the unit square with u(x, 0) = 2x, u(0, y) = −y, u(x, 1) = 2x − 1, u(1, y) = 2 − y, and h = ⅓. 
Trick 
All four edges come from u = 2x − y , which is linear and therefore harmonic. So the exact answer is u = 2x − y at every point, and the 5-point equations reproduce it exactly. 
Interior points: u₁ = (⅓, ⅓), u₂ = (⅔, ⅓), u₃ = (⅓, ⅔), u₄ = (⅔, ⅔). The boundary neighbours are u(⅓, 0) = ⅔, u(⅔, 0) = 4/3, u(0, ⅓) = −⅓, u(0, ⅔) = −⅔, u(1, ⅓) = 5/3, u(1, ⅔) = 4/3, u(⅓, 1) = −⅓ and u(⅔, 1) = ⅓. 
4u₁ = u₂ + u₃ − ⅓ + ⅔ = u₂ + u₃ + ⅓ 
4u₂ = u₁ + u₄ + 4/3 + 5/3 = u₁ + u₄ + 3 
4u₃ = u₁ + u₄ − ⅔ − ⅓ = u₁ + u₄ − 1 
4u₄ = u₂ + u₃ + 4/3 + ⅓ = u₂ + u₃ + 5/3 
(1st) − (4th): 4(u₁ − u₄) = −4/3, so u₄ = u₁ + ⅓. (2nd) − (3rd): u₂ = u₃ + 1. Substituting gives u₁ = ⅓. 
u₁ = 1/3, u₂ = 1, u₃ = 0, u₄ = 2/3 (= 2x − y ✓) 
 Q7 (A) Compute π from ∫₀¹ dx/(1+x²) using 8 intervals, to 4 decimals. 
h = ⅛. y at x = 0, ⅛, …, 1: 1, 0.98462, 0.94118, 0.87671, 0.8, 0.71910, 0.64, 0.56637, 0.5. 
 \[ \text{Simpson: } \frac{1}{24}\Big[(1 + 0.5) + 4(0.98462 + 0.87671 + 0.71910 + 0.56637) + 2(0.94118 + 0.8 + 0.64)\Big] = \frac{1}{24}[1.5 + 12.58720 + 4.76235] = 0.785398 \]
π = 4 × 0.785398 = 3.1416 
The Trapezoidal rule would give π ≈ 3.1390, so Simpson is far better. Always use Simpson unless the question names a rule. 
 Q7 (B) f(x) = 1/x² + 1. Show that f(a, b, c) = (ab + bc + ca)/(a²b²c²). 
The constant 1 has zero divided differences, so work with 1/x² only. 
 \[ f(a,b) = \frac{\frac1{b^2} - \frac1{a^2}}{b - a} = \frac{a^2 - b^2}{a^2b^2(b-a)} = -\frac{a+b}{a^2b^2} \]
 \[ f(a,b,c) = \frac{f(b,c) - f(a,b)}{c - a} = \frac{1}{c-a}\left[\frac{a+b}{a^2b^2} - \frac{b+c}{b^2c^2}\right] = \frac{(a+b)c^2 - (b+c)a^2}{a^2b^2c^2(c-a)} \]
Numerator: ac² + bc² − a²b − a²c = ac(c − a) + b(c − a)(c + a) = (c − a)(ab + bc + ca). 
f(a, b, c) = (ab + bc + ca)/(a²b²c²) ∎ 
 Q8 (A) Newton-Raphson for cos x − x² − x = 0 (radians), to 4 decimals. 
f = cos x − x² − x and f′ = −sin x − 2x − 1. f(0) = 1 > 0 and f(1) = −1.46 < 0. Start at x₀ = 0.5. 
 n xₙ f(xₙ) f′(xₙ) 
 0 0.5 0.1275826 −2.4794255 
 1 0.5514565 −0.0037984 −2.6268414 
 2 0.5500105 ≈ −0.000003 
 3 0.5500093 
Root = 0.5500 
 Q8 (B) First two non-zero terms of the Taylor series for y′ = x² + y², y(0) = 0. 
y′ = x² + y², so y′(0) = 0 
y″ = 2x + 2yy′, so y″(0) = 0 
y‴ = 2 + 2y′² + 2yy″, so y‴(0) = 2 
y⁗ = 6y′y″ + 2yy‴, which is 0 at 0; y⁽⁵⁾ = 6y″² + 8y′y‴ + 2yy⁗, also 0 
y⁽⁶⁾ = 20y″y‴ + 10y′y⁗ + 2yy⁽⁵⁾, also 0 at 0 
y⁽⁷⁾ = 20y‴² + (terms with y, y′, y″) gives y⁽⁷⁾(0) = 80 
 \[ y = \frac{2}{3!}x^3 + \frac{80}{7!}x^7 = \frac{x^3}{3} + \frac{x^7}{63} \]
y = x³/3 + x⁷/63 (the next term is 2x¹¹/2079) 
Shortcut: put y ≈ x³/3 into y′ = x² + y² = x² + x⁶/9 and integrate: y = x³/3 + x⁷/63. Same answer, much faster (this is Picard's idea). 
 ← Unit 5 Formula sheet → 
Last-night revision 
## Formula sheet 
 Errors & fitting 
 Roots & systems 
 Interpolation 
 Calculus & difference eqns 
 ODE & PDE 
## 1 Errors and curve fitting 
Absolute error \(E_a = |X - X'|\), relative error \(E_r = E_a/|X|\), percentage error \(= 100E_r\). 
Errors in a function: \(\delta u \approx \sum \left|\frac{\partial u}{\partial x_i}\right|\delta x_i\). For \(u = k\,x^a y^b / z^c\): \(\dfrac{\delta u}{u} = |a|\dfrac{\delta x}{x} + |b|\dfrac{\delta y}{y} + |c|\dfrac{\delta z}{z}\). 
Rounding to n decimals gives error ≤ ½ × 10⁻ⁿ. If the dropped digit is exactly 5, round to the even digit. 
 Straight line y = a + bx: \(\sum y = na + b\sum x,\quad \sum xy = a\sum x + b\sum x^2\). 
 Parabola y = a + bx + cx²: \(\sum y = na + b\sum x + c\sum x^2\); \(\sum xy = a\sum x + b\sum x^2 + c\sum x^3\); \(\sum x^2y = a\sum x^2 + b\sum x^3 + c\sum x^4\). 
 Linearising: y = abˣ → log y = log a + x log b. y = axᵇ → log y = log a + b log x. y = aeᵇˣ → ln y = ln a + bx. 
 Shift trick: u = (x − mid)/h makes Σu = Σu³ = 0, so the normal equations become much smaller. 
 Most plausible values: for each unknown, multiply every equation by its coefficient of that unknown and add. 
## 2 Roots and linear systems 
 Bisection: m = (a + b)/2. Number of steps needed: n ≥ log((b − a)/ε)/log 2. 
 Regula falsi: \(x = \dfrac{a f(b) - b f(a)}{f(b) - f(a)}\). Keep the bracket with a sign change. 
 Secant: \(x_{n+1} = x_n - \dfrac{(x_n - x_{n-1})f(x_n)}{f(x_n) - f(x_{n-1})}\). No bracket is needed. 
 Newton-Raphson: \(x_{n+1} = x_n - f(x_n)/f'(x_n)\). Quadratic convergence. √N: \(x_{n+1} = \frac12(x_n + N/x_n)\). 1/N: \(x_{n+1} = x_n(2 - Nx_n)\). ᵏ√N: \(x_{n+1} = \frac1k\big[(k-1)x_n + N/x_n^{k-1}\big]\). 
 Iteration x = φ(x): converges if |φ′(x)| < 1 near the root. 
 Gauss elimination: reduce to an upper triangular matrix, then back-substitute. Gauss-Jordan: reduce to the identity (the inverse comes from [A | I] → [I | A⁻¹]). Partial pivoting: use the largest |entry| in the column as the pivot. 
 Jacobi: every new value uses only old values. Gauss-Seidel: uses the newest values immediately, so it is faster. Both need diagonal dominance, so reorder the rows first . 
## 3 Finite differences and interpolation 
\(E = 1 + \Delta,\ \nabla = 1 - E^{-1},\ \delta = E^{1/2} - E^{-1/2},\ \mu = \tfrac12(E^{1/2} + E^{-1/2}),\ E = e^{hD}\). 
\(\Delta^n\) of a polynomial of degree n is the constant \(a_0 n!\,h^n\). Missing values: if the data comes from a degree-(n−1) polynomial, then Δⁿy = 0. 
 Newton forward (p = (x − x₀)/h): \(y = y_0 + p\Delta y_0 + \frac{p(p-1)}{2!}\Delta^2y_0 + \frac{p(p-1)(p-2)}{3!}\Delta^3y_0 + \cdots\) 
 Newton backward (p = (x − xₙ)/h): \(y = y_n + p\nabla y_n + \frac{p(p+1)}{2!}\nabla^2y_n + \frac{p(p+1)(p+2)}{3!}\nabla^3y_n + \cdots\) 
 Lagrange: \(y = \sum_i y_i\prod_{j\ne i}\dfrac{x - x_j}{x_i - x_j}\). Use it for unequal spacing; for inverse interpolation, swap x and y. 
 Divided differences: \(f(x_0,x_1) = \frac{f_1 - f_0}{x_1 - x_0}\). Newton: \(f = f_0 + (x - x_0)f(x_0,x_1) + (x - x_0)(x - x_1)f(x_0,x_1,x_2) + \cdots\) 
Which formula? Near the start: forward. Near the end: backward. Unequal spacing: Lagrange or divided differences. 
## 4 Numerical calculus and difference equations 
 Derivative at x₀: \(y' = \frac1h\left[\Delta - \frac{\Delta^2}{2} + \frac{\Delta^3}{3} - \frac{\Delta^4}{4}\cdots\right]y_0\), \(\quad y'' = \frac1{h^2}\left[\Delta^2 - \Delta^3 + \frac{11}{12}\Delta^4 \cdots\right]y_0\). 
 Derivative at xₙ: \(y' = \frac1h\left[\nabla + \frac{\nabla^2}{2} + \frac{\nabla^3}{3} \cdots\right]y_n\), \(\quad y'' = \frac1{h^2}\left[\nabla^2 + \nabla^3 + \frac{11}{12}\nabla^4\cdots\right]y_n\). 
 Maxima and minima: set dy/dp = 0 from Newton's formula and solve for p; check the sign of the second derivative. 
 Trapezoidal: \(\frac h2[(y_0 + y_n) + 2(\text{rest})]\). Simpson 1/3 (n even): \(\frac h3[(y_0 + y_n) + 4(\text{odd}) + 2(\text{even})]\). Simpson 3/8 (n a multiple of 3): \(\frac{3h}8[(y_0 + y_n) + 3(\text{others}) + 2(\text{multiples of }3)]\). 
 Weddle (n a multiple of 6): \(\frac{3h}{10}[y_0 + 5y_1 + y_2 + 6y_3 + y_4 + 5y_5 + y_6]\). Romberg: \(I = I_2 + \frac{I_2 - I_1}{3}\) (h halved), then \(\frac{16I' - I}{15}\). 
 Difference equations: CF from the roots of f(m) = 0. 
Distinct roots: \(c_1m_1^n + c_2m_2^n\). Repeated root: \((c_1 + c_2n)m^n\). 
Complex roots \(re^{\pm i\theta}\): \(r^n(c_1\cos n\theta + c_2\sin n\theta)\). 
 PI: 
aⁿ: \(a^n/f(a)\). If f(a) = 0: \(n\,a^{n-1}/f'(a)\). 
Polynomial: use E = 1 + Δ, write the polynomial in factorial form, and expand \(1/f(1 + \Delta)\). 
sin, cos: write them as the real or imaginary part of \(e^{i\alpha n}\). 
Eliminating k constants gives an equation of order k. 
## 5 ODEs and PDEs 
 Taylor: \(y_1 = y_0 + hy_0' + \frac{h^2}{2}y_0'' + \frac{h^3}{6}y_0''' + \cdots\). Picard: \(y^{(n+1)} = y_0 + \int_{x_0}^x f(t, y^{(n)})\,dt\). 
 Euler: \(y_{n+1} = y_n + hf(x_n, y_n)\). Modified Euler: \(y_{n+1} = y_n + \frac h2[f(x_n, y_n) + f(x_{n+1}, y^{*}_{n+1})]\), repeated until it settles. 
 RK2: k₁ = hf(x, y), k₂ = hf(x + h, y + k₁), Δy = ½(k₁ + k₂). 
 RK4: k₁ = hf(x, y); k₂ = hf(x + h/2, y + k₁/2); k₃ = hf(x + h/2, y + k₂/2); k₄ = hf(x + h, y + k₃); Δy = ⅙(k₁ + 2k₂ + 2k₃ + k₄). 
 Milne predictor: \(y_4 = y_0 + \frac{4h}{3}(2y_1' - y_2' + 2y_3')\). Corrector: \(y_4 = y_2 + \frac h3(y_2' + 4y_3' + y_4')\). 
 Adams-Bashforth: \(y_{n+1} = y_n + \frac h{24}(55f_n - 59f_{n-1} + 37f_{n-2} - 9f_{n-3})\). Corrector: \(\frac h{24}(9f_{n+1} + 19f_n - 5f_{n-1} + f_{n-2})\). 
 Laplace SFPF: \(u_{i,j} = \frac14[u_{i-1,j} + u_{i+1,j} + u_{i,j-1} + u_{i,j+1}]\). DFPF (diagonal): \(\frac14[\text{4 corner neighbours}]\). 
 Poisson \(\nabla^2u = f\): \(u_{i-1,j} + u_{i+1,j} + u_{i,j-1} + u_{i,j+1} - 4u_{i,j} = h^2f(ih, jh)\). 
 Liebmann: start with DFPF/SFPF values, then sweep repeatedly using the latest values. 
Tricks: look for symmetry to reduce the number of unknowns; a linear boundary function means a linear exact answer; a constant boundary means a constant interior. 
 ← Past papers Back to start → 
 Maths-III (Numerical Methods) · GGV Bilaspur · ITUCTE1 / CSUCTE1 revision notes. 
