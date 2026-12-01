/* Newton-Raphson for f(x) = cos x - x^2 - x = 0 (radians) */
#include <stdio.h>
#include <math.h>

double f(double x)  { return cos(x) - x * x - x; }
double df(double x) { return -sin(x) - 2 * x - 1; }

int main(void) {
    double x, x1, tol;
    int i = 0, maxit = 50;
    printf("Enter initial guess and tolerance: ");
    scanf("%lf %lf", &x, &tol);
    while (i < maxit) {
        if (df(x) == 0) { printf("f'(x) = 0, method fails\n"); return 1; }
        x1 = x - f(x) / df(x);
        i++;
        printf("x%d = %.6f\n", i, x1);
        if (fabs(x1 - x) < tol) break;
        x = x1;
    }
    printf("Root = %.4f\n", x1);
    return 0;
}
