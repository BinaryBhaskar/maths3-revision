# Regula falsi for f(x) = x^2 - log10(x) - 12 = 0
import math

def f(x):
    return x * x - math.log10(x) - 12

a, b, tol = map(float, input("Enter a, b and tolerance: ").split())
if f(a) * f(b) > 0:
    print("f(a) and f(b) must have opposite signs")
else:
    x, i = a, 0
    while True:
        xold = x
        x = (a * f(b) - b * f(a)) / (f(b) - f(a))
        i += 1
        print(f"x{i} = {x:.5f}   f(x) = {f(x):.5f}")
        if f(a) * f(x) < 0:
            b = x
        else:
            a = x
        if abs(x - xold) <= tol:
            break
    print(f"Root = {x:.4f}")
