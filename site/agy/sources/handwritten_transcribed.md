# Sir's handwritten notes (transcribed)

## Inverse operator of Δ (inverse_operator_handwritten.pdf)

Finding $y_x$ when $\Delta y_x$ is given is called the inverse finite-difference operation: if $\Delta y_x = u_x$ then $y_x = \Delta^{-1}u_x$. The operator $\Delta^{-1}$ (or $1/\Delta$) works like integration ($D^{-1}$) in calculus.

Key results (factorial notation $[x]^n = x(x-1)\cdots(x-n+1)$):

$$\Delta^{-1}[x]^n = \frac{[x]^{n+1}}{n+1},\qquad \Delta^{-1}[ax+b]^n = \frac{[ax+b]^{n+1}}{a(n+1)}$$
$$\Delta^{-1}[x]^{-n} = \frac{[x]^{-n+1}}{-n+1},\qquad \Delta^{-1}[ax+b]^{-n} = \frac{[ax+b]^{-n+1}}{a(-n+1)}$$

**Example 1.** Find the function whose first difference is $2x^3+3x^2+2x-10$.
**Correction (verified):** sir's sheet writes $\Delta f = 2[x]^3 + 3[x]^2 + 2[x] - 10$, which is wrong because the powers were not converted to factorials. Correct conversion: $x^3=[x]^3+3[x]^2+[x]$ and $x^2=[x]^2+[x]$, so
$\Delta f = 2[x]^3 + 9[x]^2 + 7[x] - 10$. Then
$f(x) = \frac{[x]^4}{2} + 3[x]^3 + \frac72[x]^2 - 10[x] + c = \mathbf{\tfrac12x^4 - \tfrac{21}{2}x + c}$.
Check: $\Delta(\tfrac12x^4 - \tfrac{21}2x) = \tfrac12(4x^3+6x^2+4x+1) - \tfrac{21}2 = 2x^3+3x^2+2x-10$ ✓. If the student follows sir's sheet, point this out.

**Example 2.** $y = \dfrac{1}{(3x+1)(3x+4)(3x+7)}$; find $\Delta^2 y$ and $\Delta^{-1}y$.
$y = \frac{1}{27}\,[x-\tfrac23]^{-3}$ (with step $h=1$ in $x$, the factors are $x+\tfrac13, x+\tfrac43, x+\tfrac73$).
$\Delta y = \frac{1}{27}(-3)[x-\tfrac23]^{-4}$, $\Delta^2 y = \frac{1}{27}(-3)(-4)[x-\tfrac23]^{-5}$, so
$$\Delta^2 y = \frac{108}{(3x+1)(3x+4)(3x+7)(3x+10)(3x+13)}$$
$$\Delta^{-1} y = \frac{1}{27}\cdot\frac{[x-\tfrac23]^{-2}}{-2} = -\frac{1}{6}\cdot\frac{1}{(3x+1)(3x+4)}$$

**Averaging operator.** $\mu y_x = \tfrac12\left(y_{x+h/2} + y_{x-h/2}\right)$, so $\mu = \tfrac12\left(E^{1/2} + E^{-1/2}\right)$. (Sir's sheet shows a minus sign in one line, which is a slip: with a minus it would be $\delta/2$.)

**Example 3.** Prove $\Delta \tan^{-1}\!\left(\frac{n-1}{n}\right) = \tan^{-1}\!\left(\frac{1}{2n^2}\right)$ (take $h=1$).
$\Delta \tan^{-1}\frac{n-1}{n} = \tan^{-1}\frac{n}{n+1} - \tan^{-1}\frac{n-1}{n} = \tan^{-1}\dfrac{\frac{n}{n+1}-\frac{n-1}{n}}{1+\frac{n}{n+1}\cdot\frac{n-1}{n}} = \tan^{-1}\dfrac{n^2-(n^2-1)}{n(n+1)+n(n-1)} = \tan^{-1}\frac{1}{2n^2}$.

**Example 4.** Evaluate $\Delta^{10}\big[(1-x)(1-2x^2)(1-3x^3)(1-4x^4)\big]$.
It is a degree-10 polynomial with leading coefficient $(-1)(-2)(-3)(-4)=24$. Since $\Delta^{10}x^{10} = 10!$ (with $h=1$), the answer is $\Delta^{10}y = 24\times 10!$.

## Unit 5 extra practice (unit5_extra_practice_handwritten.pdf)

1. **Merits and demerits of Taylor's series method.** A powerful single-step method; best when higher derivatives are easy to get. Demerit: for complicated $f$, higher derivatives become tedious.
2. $y'=x+y,\ y(0)=1$, find $y(0.1)$ by Taylor: $y''=1+y'$, $y'''=y''$. $y_0'=1, y_0''=2, y_0'''=2$. $y_1 = 1 + 0.1(1) + \frac{0.01}{2}(2) + \frac{0.001}{6}(2) = \mathbf{1.1103}$.
3. **Fourth-order Taylor algorithm:** $y(x) = y_0 + \frac{h}{1!}y_0' + \frac{h^2}{2!}y_0'' + \frac{h^3}{3!}y_0''' + \frac{h^4}{4!}y_0^{iv}$.
4. If $h^4$ and higher powers are dropped in Taylor's method, the order is **three**.
5. **Pointwise solution:** numerical values $y_1, y_2, \dots$ at given $x_1, x_2, \dots$ such that the pairs $(x_i, y_i)$ approximately satisfy a particular solution.
6. **Initial vs boundary value problem:** an $n$th-order ODE needs $n$ conditions. If all are given at the same $x$, it is an IVP; if they are given at more than one $x$, it is a BVP.
7. **Taylor or RK, which is better?** RK, because it does not need higher derivatives of $y$, which can be hard for complicated functions.
8. **Distinguishing properties of RK:** (i) only function values are needed, no higher derivatives; (ii) $y_{n+1}$ needs only $y_n$; (iii) it agrees with Taylor's series up to the $h^r$ term, where $r$ is the order.
9. **RK2:** $y'=-y,\ y(0)=1,\ h=0.1$: $k_1 = hf(x_0,y_0) = -0.1$, $k_2 = hf(x_0+\frac h2, y_0+\frac{k_1}2) = 0.1\cdot(-(1-0.05)) = -0.095$, so $y(0.1) = 1 + k_2 = \mathbf{0.905}$.
10. **Disadvantage of Taylor:** it needs higher derivatives, $y'' = f_x + f f_y$, $y''' = f_{xx} + 2ff_{xy} + f^2f_{yy} + f_y(f_x+ff_y)$, …, and the work grows quickly.
11. **Truncation-error bound for Taylor of order $p$:** $|T_{p+1}| = \left|\frac{h^{p+1}}{(p+1)!}y^{(p+1)}(x_i+\theta h)\right| \le \frac{h^{p+1}}{(p+1)!}M_{p+1}$, where $M_{p+1} = \max_{x_0\le x\le b}|y^{(p+1)}(x)|$.
12. **Euler truncation error:** $T.E. = \frac{h^2}{2!}y''(x_i+\theta h)$, $0<\theta<1$. Bound: $|T.E.| \le \frac{h^2}{2}\max|y''(x)|$.
13. **Order of a method:** the largest integer $p$ for which $\frac1h T_{i+1} = O(h^p)$.
14. **Truncation error of a single-step method** $y_{i+1} = y_i + h\phi(x_{i+1},x_i,y_{i+1},y_i,h)$: $T_{i+1} = y(x_{i+1}) - y(x_i) - h\phi(x_{i+1},x_i,y(x_{i+1}),y(x_i),h)$ (the local truncation or discretization error).
15. **Why classical RK4 is the most used (asked in 2025-26 Q1(I)):** two slopes give 2nd-order methods with one free parameter. Four slopes give 4th-order methods ($T.E. = O(h^5)$) with two free parameters, chosen to make computation simple; that choice is classical RK4. Five slopes still give only 4th order, so RK4 gives the best accuracy per unit of work.
16. **Modified Euler in RK form:** $y_{i+1} = y_i + k_2$, $k_1 = hf(x_i,y_i)$, $k_2 = hf\!\left(x_i+\frac h2,\ y_i+\frac12k_1\right)$.
