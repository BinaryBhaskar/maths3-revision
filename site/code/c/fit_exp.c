/* Least squares: fit y = a b^x  (take log10: Y = A + Bx, A = log a, B = log b) */
#include <stdio.h>
#include <math.h>

int main(void) {
    int n, i;
    double x[50], y[50], sx = 0, sY = 0, sxY = 0, sx2 = 0, A, B;
    printf("Enter number of points: ");
    scanf("%d", &n);
    printf("Enter x values: ");
    for (i = 0; i < n; i++) scanf("%lf", &x[i]);
    printf("Enter y values: ");
    for (i = 0; i < n; i++) scanf("%lf", &y[i]);
    for (i = 0; i < n; i++) {
        double Y = log10(y[i]);
        sx += x[i]; sY += Y; sxY += x[i] * Y; sx2 += x[i] * x[i];
    }
    B = (n * sxY - sx * sY) / (n * sx2 - sx * sx);
    A = (sY - B * sx) / n;
    printf("A = %.4f, B = %.4f\n", A, B);
    printf("y = %.4f (%.4f)^x\n", pow(10, A), pow(10, B));
    return 0;
}
