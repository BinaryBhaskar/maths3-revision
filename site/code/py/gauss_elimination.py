# Gauss elimination with partial pivoting: solves AX = B
n = int(input("Enter number of equations: "))
print("Enter the augmented matrix row by row:")
a = [list(map(float, input().split())) for _ in range(n)]

for k in range(n - 1):
    p = max(range(k, n), key=lambda i: abs(a[i][k]))   # partial pivoting
    a[k], a[p] = a[p], a[k]
    for i in range(k + 1, n):                           # eliminate below pivot
        r = a[i][k] / a[k][k]
        for j in range(k, n + 1):
            a[i][j] -= r * a[k][j]

x = [0.0] * n
for i in range(n - 1, -1, -1):                          # back substitution
    x[i] = (a[i][n] - sum(a[i][j] * x[j] for j in range(i + 1, n))) / a[i][i]
for i in range(n):
    print(f"x{i + 1} = {x[i]:.4f}")
