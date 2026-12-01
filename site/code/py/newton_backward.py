# Newton's backward interpolation (equal spacing, x near the end)
n = int(input("Enter number of points: "))
print("Enter x and y pairs:")
x, y = [], [[0.0] * n for _ in range(n)]
for i in range(n):
    xi, yi = map(float, input().split())
    x.append(xi)
    y[i][0] = yi
xp = float(input("Enter x to interpolate at: "))
for j in range(1, n):                    # backward diffs: Nabla^j y_i in y[i][j]
    for i in range(n - 1, j - 1, -1):
        y[i][j] = y[i][j - 1] - y[i - 1][j - 1]
h = x[1] - x[0]
p = (xp - x[n - 1]) / h
total, term = y[n - 1][0], 1.0
for j in range(1, n):
    term = term * (p + (j - 1)) / j      # p(p+1)...(p+j-1)/j!
    total += term * y[n - 1][j]
print(f"p = {p:.4f}")
print(f"y({xp:.4f}) = {total:.6f}")
