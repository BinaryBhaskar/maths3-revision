# Secant method for f(x) = x - e^(-x) = 0
import math

def f(x):
    return x - math.exp(-x)

x0, x1, tol = map(float, input("Enter x0, x1 and tolerance: ").split())
i = 0
while True:
    if f(x1) == f(x0):
        print("Division by zero")
        break
    x2 = x1 - (x1 - x0) * f(x1) / (f(x1) - f(x0))
    i += 1
    print(f"x{i + 1} = {x2:.6f}")
    x0, x1 = x1, x2
    if abs(x1 - x0) <= tol:
        break
print(f"Root = {x2:.4f}")
