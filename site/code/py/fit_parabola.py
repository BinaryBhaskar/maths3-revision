# Least squares: fit y = a + bx + cx^2 (normal equations solved by Gauss elimination)
n = int(input("Enter number of points: "))
x = list(map(float, input("Enter x values: ").split()))
y = list(map(float, input("Enter y values: ").split()))
s = [sum(xi ** k for xi in x) for k in range(5)]               # s[k] = sum x^k
t = [sum(x[i] ** k * y[i] for i in range(n)) for k in range(3)]  # t[k] = sum x^k y
A = [[s[i + j] for j in range(3)] + [t[i]] for i in range(3)]
for k in range(3):                       # forward elimination
    for i in range(k + 1, 3):
        r = A[i][k] / A[k][k]
        for j in range(k, 4):
            A[i][j] -= r * A[k][j]
sol = [0.0] * 3
for i in range(2, -1, -1):               # back substitution
    sol[i] = (A[i][3] - sum(A[i][j] * sol[j] for j in range(i + 1, 3))) / A[i][i]
print(f"y = {sol[0]:.4f} + {sol[1]:.4f} x + {sol[2]:.6f} x^2")
