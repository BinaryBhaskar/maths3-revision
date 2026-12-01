/* Lagrange's interpolation (unequal spacing allowed) */
#include <stdio.h>

int main(void) {
    int n, i, j;
    double x[20], y[20], xp, sum = 0;
    printf("Enter number of points: ");
    scanf("%d", &n);
    printf("Enter x and y pairs:\n");
    for (i = 0; i < n; i++) scanf("%lf %lf", &x[i], &y[i]);
    printf("Enter x to interpolate at: ");
    scanf("%lf", &xp);
    for (i = 0; i < n; i++) {
        double L = 1;
        for (j = 0; j < n; j++)
            if (j != i) L *= (xp - x[j]) / (x[i] - x[j]);
        sum += L * y[i];
    }
    printf("y(%.4f) = %.6f\n", xp, sum);
    return 0;
}
