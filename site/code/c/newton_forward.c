/* Newton's forward interpolation (equal spacing, x near the start) */
#include <stdio.h>

int main(void) {
    int n, i, j;
    double x[20], y[20][20], xp, h, p, term, sum;
    printf("Enter number of points: ");
    scanf("%d", &n);
    printf("Enter x and y pairs:\n");
    for (i = 0; i < n; i++) scanf("%lf %lf", &x[i], &y[i][0]);
    printf("Enter x to interpolate at: ");
    scanf("%lf", &xp);
    for (j = 1; j < n; j++)
        for (i = 0; i < n - j; i++)
            y[i][j] = y[i + 1][j - 1] - y[i][j - 1];
    h = x[1] - x[0];
    p = (xp - x[0]) / h;
    sum = y[0][0];
    term = 1;
    for (j = 1; j < n; j++) {
        term = term * (p - (j - 1)) / j;            /* p(p-1)...(p-j+1)/j! */
        sum += term * y[0][j];
    }
    printf("p = %.4f\n", p);
    printf("y(%.4f) = %.6f\n", xp, sum);
    return 0;
}
