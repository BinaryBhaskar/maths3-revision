# Gauss-Jordan method: reduce [A | B] to [I | X]
n = int(input("Enter number of equations: "))
print("Enter the augmented matrix row by row:")
a = [list(map(float, input().split())) for _ in range(n)]

for k in range(n):
    p = max(range(k, n), key=lambda i: abs(a[i][k]))   # partial pivoting
    a[k], a[p] = a[p], a[k]
    piv = a[k][k]
    a[k] = [v / piv for v in a[k]]                      # make pivot 1
    for i in range(n):                                  # make the rest of the column 0
        if i != k:
            r = a[i][k]
            a[i] = [a[i][j] - r * a[k][j] for j in range(n + 1)]
for i in range(n):
    print(f"x{i + 1} = {a[i][n]:.4f}")
