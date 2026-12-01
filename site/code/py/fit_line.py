# Least squares: fit y = a + bx
n = int(input("Enter number of points: "))
x = list(map(float, input("Enter x values: ").split()))
y = list(map(float, input("Enter y values: ").split()))
sx, sy = sum(x), sum(y)
sxy = sum(x[i] * y[i] for i in range(n))
sx2 = sum(xi * xi for xi in x)
# Normal equations: sy = n a + b sx,  sxy = a sx + b sx2
b = (n * sxy - sx * sy) / (n * sx2 - sx * sx)
a = (sy - b * sx) / n
print(f"y = {a:.4f} + {b:.4f} x")
