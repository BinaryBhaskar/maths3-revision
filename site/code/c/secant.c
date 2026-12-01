/* Secant method for f(x) = x - e^(-x) = 0 */
#include <stdio.h>
#include <math.h>

double f(double x) { return x - exp(-x); }

int main(void) {
    double x0, x1, x2, tol;
    int i = 0;
    printf("Enter x0, x1 and tolerance: ");
    scanf("%lf %lf %lf", &x0, &x1, &tol);
    do {
        if (f(x1) == f(x0)) { printf("Division by zero\n"); return 1; }
        x2 = x1 - (x1 - x0) * f(x1) / (f(x1) - f(x0));
        i++;
        printf("x%d = %.6f\n", i + 1, x2);
        x0 = x1;
        x1 = x2;
    } while (fabs(x1 - x0) > tol);
    printf("Root = %.4f\n", x2);
    return 0;
}
