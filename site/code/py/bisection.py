# Bisection method for f(x) = x^3 - 4x - 9 = 0
def f(x):
    return x ** 3 - 4 * x - 9

a, b, tol = map(float, input("Enter a, b and tolerance: ").split())
if f(a) * f(b) > 0:
    print("f(a) and f(b) must have opposite signs")
else:
    i = 0
    print("Step       a          b          m        f(m)")
    while True:
        m = (a + b) / 2
        i += 1
        print(f"{i:3d}  {a:9.5f}  {b:9.5f}  {m:9.5f}  {f(m):9.5f}")
        if f(a) * f(m) < 0:
            b = m          # root in [a, m]
        else:
            a = m          # root in [m, b]
        if abs(b - a) <= tol or f(m) == 0:
            break
    print(f"Root = {m:.4f} after {i} steps")
