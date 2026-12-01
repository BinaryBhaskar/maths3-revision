# Newton-Raphson for f(x) = cos x - x^2 - x = 0 (radians)
import math

def f(x):
    return math.cos(x) - x * x - x

def df(x):
    return -math.sin(x) - 2 * x - 1

x, tol = map(float, input("Enter initial guess and tolerance: ").split())
for i in range(1, 51):
    if df(x) == 0:
        print("f'(x) = 0, method fails")
        break
    x1 = x - f(x) / df(x)
    print(f"x{i} = {x1:.6f}")
    if abs(x1 - x) < tol:
        break
    x = x1
print(f"Root = {x1:.4f}")
