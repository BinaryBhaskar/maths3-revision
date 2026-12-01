/* Newton's divided difference interpolation (unequal spacing) */
#include <stdio.h>

int main(void) {
    int n, i, j;
    double x[20], d[20][20], xp, sum, prod;
    printf("Enter number of points: ");
    scanf("%d", &n);
    printf("Enter x and y pairs:\n");
    for (i = 0; i < n; i++) scanf("%lf %lf", &x[i], &d[i][0]);
    printf("Enter x to interpolate at: ");
    scanf("%lf", &xp);
    for (j = 1; j < n; j++)
        for (i = 0; i < n - j; i++)
            d[i][j] = (d[i + 1][j - 1] - d[i][j - 1]) / (x[i + j] - x[i]);
    printf("Divided differences from x0:");
    for (j = 0; j < n; j++) printf(" %.5f", d[0][j]);
    printf("\n");
    sum = d[0][0];
    prod = 1;
    for (j = 1; j < n; j++) {
        prod *= (xp - x[j - 1]);
        sum += prod * d[0][j];
    }
    printf("f(%.4f) = %.6f\n", xp, sum);
    return 0;
}
