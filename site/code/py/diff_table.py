# Forward difference table
n = int(input("Enter number of points: "))
print("Enter x and y pairs:")
x, y = [], [[0.0] * n for _ in range(n)]
for i in range(n):
    xi, yi = map(float, input().split())
    x.append(xi)
    y[i][0] = yi
for j in range(1, n):                     # y[i][j] = Delta^j y_i
    for i in range(n - j):
        y[i][j] = y[i + 1][j - 1] - y[i][j - 1]
print("\n    x        y" + "".join(f"      D^{j}" for j in range(1, n)))
for i in range(n):
    print(f"{x[i]:6.2f}" + "".join(f" {y[i][j]:9.4f}" for j in range(n - i)))
