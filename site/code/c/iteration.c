/* Iteration (fixed point) method: x = phi(x) for x^3 + x^2 - 1 = 0, phi(x) = 1/sqrt(1 + x) */
#include <stdio.h>
#include <math.h>

double phi(double x) { return 1 / sqrt(1 + x); }

int main(void) {
    double x, x1, tol;
    int i = 0;
    printf("Enter initial guess and tolerance: ");
    scanf("%lf %lf", &x, &tol);
    do {
        x1 = x;
        x = phi(x1);
        i++;
        printf("x%d = %.6f\n", i, x);
    } while (fabs(x - x1) > tol && i < 100);
    printf("Root = %.4f\n", x);
    return 0;
}
