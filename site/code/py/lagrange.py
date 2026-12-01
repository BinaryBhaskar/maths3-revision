# Lagrange's interpolation (unequal spacing allowed)
n = int(input("Enter number of points: "))
print("Enter x and y pairs:")
x, y = [], []
for _ in range(n):
    xi, yi = map(float, input().split())
    x.append(xi)
    y.append(yi)
xp = float(input("Enter x to interpolate at: "))
total = 0
for i in range(n):
    L = 1
    for j in range(n):
        if j != i:
            L *= (xp - x[j]) / (x[i] - x[j])
    total += L * y[i]
print(f"y({xp:.4f}) = {total:.6f}")
