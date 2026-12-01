# Newton's divided difference interpolation (unequal spacing)
n = int(input("Enter number of points: "))
print("Enter x and y pairs:")
x, d = [], [[0.0] * n for _ in range(n)]
for i in range(n):
    xi, yi = map(float, input().split())
    x.append(xi)
    d[i][0] = yi
xp = float(input("Enter x to interpolate at: "))
for j in range(1, n):
    for i in range(n - j):
        d[i][j] = (d[i + 1][j - 1] - d[i][j - 1]) / (x[i + j] - x[i])
print("Divided differences from x0:", " ".join(f"{d[0][j]:.5f}" for j in range(n)))
total, prod = d[0][0], 1.0
for j in range(1, n):
    prod *= (xp - x[j - 1])
    total += prod * d[0][j]
print(f"f({xp:.4f}) = {total:.6f}")
