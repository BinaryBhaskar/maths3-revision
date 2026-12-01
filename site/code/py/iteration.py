# Iteration (fixed point) method: x = phi(x) for x^3 + x^2 - 1 = 0, phi(x) = 1/sqrt(1 + x)
import math

def phi(x):
    return 1 / math.sqrt(1 + x)

x, tol = map(float, input("Enter initial guess and tolerance: ").split())
for i in range(1, 101):
    x1 = x
    x = phi(x1)
    print(f"x{i} = {x:.6f}")
    if abs(x - x1) <= tol:
        break
print(f"Root = {x:.4f}")
