/* Gauss-Seidel iteration for AX = B (system must be diagonally dominant) */
#include <stdio.h>
#include <math.h>

int main(void) {
    int n, i, j, it = 0;
    double a[10][11], x[10] = {0}, tol, err;
    printf("Enter number of equations: ");
    scanf("%d", &n);
    printf("Enter the augmented matrix row by row:\n");
    for (i = 0; i < n; i++)
        for (j = 0; j <= n; j++) scanf("%lf", &a[i][j]);
    printf("Enter tolerance: ");
    scanf("%lf", &tol);
    do {
        err = 0;
        for (i = 0; i < n; i++) {                    /* uses NEW values at once */
            double s = a[i][n];
            for (j = 0; j < n; j++) if (j != i) s -= a[i][j] * x[j];
            s /= a[i][i];
            if (fabs(s - x[i]) > err) err = fabs(s - x[i]);
            x[i] = s;
        }
        it++;
        printf("Iter %2d:", it);
        for (i = 0; i < n; i++) printf("  %.4f", x[i]);
        printf("\n");
    } while (err > tol && it < 100);
    for (i = 0; i < n; i++) printf("x%d = %.4f\n", i + 1, x[i]);
    return 0;
}
