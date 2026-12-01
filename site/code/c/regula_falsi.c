/* Regula falsi for f(x) = x^2 - log10(x) - 12 = 0 */
#include <stdio.h>
#include <math.h>

double f(double x) { return x * x - log10(x) - 12; }

int main(void) {
    double a, b, x, xold, tol;
    int i = 0;
    printf("Enter a, b and tolerance: ");
    scanf("%lf %lf %lf", &a, &b, &tol);
    if (f(a) * f(b) > 0) { printf("f(a) and f(b) must have opposite signs\n"); return 1; }
    x = a;
    do {
        xold = x;
        x = (a * f(b) - b * f(a)) / (f(b) - f(a));
        i++;
        printf("x%d = %.5f   f(x) = %.5f\n", i, x, f(x));
        if (f(a) * f(x) < 0) b = x;
        else a = x;
    } while (fabs(x - xold) > tol);
    printf("Root = %.4f\n", x);
    return 0;
}
