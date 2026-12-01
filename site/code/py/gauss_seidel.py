# Gauss-Seidel iteration for AX = B (system must be diagonally dominant)
n = int(input("Enter number of equations: "))
print("Enter the augmented matrix row by row:")
a = [list(map(float, input().split())) for _ in range(n)]
tol = float(input("Enter tolerance: "))
x = [0.0] * n
for it in range(1, 101):
    err = 0
    for i in range(n):          # uses the NEW values at once
        s = (a[i][n] - sum(a[i][j] * x[j] for j in range(n) if j != i)) / a[i][i]
        err = max(err, abs(s - x[i]))
        x[i] = s
    print(f"Iter {it:2d}:" + "".join(f"  {v:.4f}" for v in x))
    if err <= tol:
        break
for i in range(n):
    print(f"x{i + 1} = {x[i]:.4f}")
