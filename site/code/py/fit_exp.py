# Least squares: fit y = a b^x  (take log10: Y = A + Bx, A = log a, B = log b)
import math
n = int(input("Enter number of points: "))
x = list(map(float, input("Enter x values: ").split()))
y = list(map(float, input("Enter y values: ").split()))
Y = [math.log10(v) for v in y]
sx, sY = sum(x), sum(Y)
sxY = sum(x[i] * Y[i] for i in range(n))
sx2 = sum(xi * xi for xi in x)
B = (n * sxY - sx * sY) / (n * sx2 - sx * sx)
A = (sY - B * sx) / n
print(f"A = {A:.4f}, B = {B:.4f}")
print(f"y = {10 ** A:.4f} ({10 ** B:.4f})^x")
