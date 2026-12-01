/* Gauss-Jordan method: reduce [A | B] to [I | X] */
#include <stdio.h>
#include <math.h>

int main(void) {
    int n, i, j, k;
    double a[10][11];
    printf("Enter number of equations: ");
    scanf("%d", &n);
    printf("Enter the augmented matrix row by row:\n");
    for (i = 0; i < n; i++)
        for (j = 0; j <= n; j++) scanf("%lf", &a[i][j]);

    for (k = 0; k < n; k++) {
        int p = k;                                   /* partial pivoting */
        for (i = k + 1; i < n; i++)
            if (fabs(a[i][k]) > fabs(a[p][k])) p = i;
        for (j = 0; j <= n; j++) { double t = a[k][j]; a[k][j] = a[p][j]; a[p][j] = t; }
        double piv = a[k][k];
        for (j = 0; j <= n; j++) a[k][j] /= piv;     /* make pivot 1 */
        for (i = 0; i < n; i++)                      /* make the rest of the column 0 */
            if (i != k) {
                double r = a[i][k];
                for (j = 0; j <= n; j++) a[i][j] -= r * a[k][j];
            }
    }
    for (i = 0; i < n; i++) printf("x%d = %.4f\n", i + 1, a[i][n]);
    return 0;
}
