/* Absolute, relative and percentage error */
#include <stdio.h>
#include <math.h>

int main(void) {
    double X, Xa;
    printf("Enter true value and approximate value: ");
    scanf("%lf %lf", &X, &Xa);
    double Ea = fabs(X - Xa);       /* absolute error   */
    double Er = Ea / fabs(X);       /* relative error   */
    double Ep = Er * 100;           /* percentage error */
    printf("Absolute error   = %.6f\n", Ea);
    printf("Relative error   = %.6f\n", Er);
    printf("Percentage error = %.4f %%\n", Ep);
    return 0;
}
