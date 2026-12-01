/* Least squares: fit y = a + bx */
#include <stdio.h>

int main(void) {
    int n, i;
    double x[50], y[50], sx = 0, sy = 0, sxy = 0, sx2 = 0, a, b;
    printf("Enter number of points: ");
    scanf("%d", &n);
    printf("Enter x values: ");
    for (i = 0; i < n; i++) scanf("%lf", &x[i]);
    printf("Enter y values: ");
    for (i = 0; i < n; i++) scanf("%lf", &y[i]);
    for (i = 0; i < n; i++) {
        sx += x[i]; sy += y[i];
        sxy += x[i] * y[i]; sx2 += x[i] * x[i];
    }
    /* Normal equations: sy = n a + b sx,  sxy = a sx + b sx2 */
    b = (n * sxy - sx * sy) / (n * sx2 - sx * sx);
    a = (sy - b * sx) / n;
    printf("y = %.4f + %.4f x\n", a, b);
    return 0;
}
