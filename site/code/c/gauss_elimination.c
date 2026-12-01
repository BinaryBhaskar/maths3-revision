/* Gauss elimination with partial pivoting: solves AX = B */
#include <stdio.h>
#include <math.h>

int main(void) {
    int n, i, j, k;
    double a[10][11], x[10];
    printf("Enter number of equations: ");
    scanf("%d", &n);
    printf("Enter the augmented matrix row by row:\n");
    for (i = 0; i < n; i++)
        for (j = 0; j <= n; j++) scanf("%lf", &a[i][j]);

    for (k = 0; k < n - 1; k++) {
        int p = k;                                   /* partial pivoting */
        for (i = k + 1; i < n; i++)
            if (fabs(a[i][k]) > fabs(a[p][k])) p = i;
        if (p != k)
            for (j = 0; j <= n; j++) { double t = a[k][j]; a[k][j] = a[p][j]; a[p][j] = t; }
        for (i = k + 1; i < n; i++) {                /* eliminate below pivot */
            double r = a[i][k] / a[k][k];
            for (j = k; j <= n; j++) a[i][j] -= r * a[k][j];
        }
    }
    for (i = n - 1; i >= 0; i--) {                   /* back substitution */
        x[i] = a[i][n];
        for (j = i + 1; j < n; j++) x[i] -= a[i][j] * x[j];
        x[i] /= a[i][i];
    }
    for (i = 0; i < n; i++) printf("x%d = %.4f\n", i + 1, x[i]);
    return 0;
}
