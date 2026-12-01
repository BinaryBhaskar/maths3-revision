/* Bisection method for f(x) = x^3 - 4x - 9 = 0 */
#include <stdio.h>
#include <math.h>

double f(double x) { return x * x * x - 4 * x - 9; }

int main(void) {
    double a, b, m, tol;
    int i = 0;
    printf("Enter a, b and tolerance: ");
    scanf("%lf %lf %lf", &a, &b, &tol);
    if (f(a) * f(b) > 0) { printf("f(a) and f(b) must have opposite signs\n"); return 1; }
    printf("Step       a          b          m        f(m)\n");
    do {
        m = (a + b) / 2;
        i++;
        printf("%3d  %9.5f  %9.5f  %9.5f  %9.5f\n", i, a, b, m, f(m));
        if (f(a) * f(m) < 0) b = m;   /* root in [a, m] */
        else a = m;                   /* root in [m, b] */
    } while (fabs(b - a) > tol && f(m) != 0);
    printf("Root = %.4f after %d steps\n", m, i);
    return 0;
}
