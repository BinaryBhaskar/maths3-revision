/* Least squares: fit y = a + bx + cx^2 (normal equations solved by Gauss elimination) */
#include <stdio.h>

int main(void) {
    int n, i, j, k;
    double x[50], y[50], s[5] = {0}, t[3] = {0}, A[3][4], sol[3];
    printf("Enter number of points: ");
    scanf("%d", &n);
    printf("Enter x values: ");
    for (i = 0; i < n; i++) scanf("%lf", &x[i]);
    printf("Enter y values: ");
    for (i = 0; i < n; i++) scanf("%lf", &y[i]);
    for (i = 0; i < n; i++) {
        double p = 1;
        for (j = 0; j < 5; j++) { s[j] += p; if (j < 3) t[j] += p * y[i]; p *= x[i]; }
    }
    /* s[k] = sum x^k, t[k] = sum x^k y */
    for (i = 0; i < 3; i++) {
        for (j = 0; j < 3; j++) A[i][j] = s[i + j];
        A[i][3] = t[i];
    }
    for (k = 0; k < 3; k++)                 /* forward elimination */
        for (i = k + 1; i < 3; i++) {
            double r = A[i][k] / A[k][k];
            for (j = k; j < 4; j++) A[i][j] -= r * A[k][j];
        }
    for (i = 2; i >= 0; i--) {              /* back substitution */
        sol[i] = A[i][3];
        for (j = i + 1; j < 3; j++) sol[i] -= A[i][j] * sol[j];
        sol[i] /= A[i][i];
    }
    printf("y = %.4f + %.4f x + %.6f x^2\n", sol[0], sol[1], sol[2]);
    return 0;
}
