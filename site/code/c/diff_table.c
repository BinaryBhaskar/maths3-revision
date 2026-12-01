/* Forward difference table */
#include <stdio.h>

int main(void) {
    int n, i, j;
    double x[20], y[20][20];
    printf("Enter number of points: ");
    scanf("%d", &n);
    printf("Enter x and y pairs:\n");
    for (i = 0; i < n; i++) scanf("%lf %lf", &x[i], &y[i][0]);
    for (j = 1; j < n; j++)                         /* y[i][j] = Delta^j y_i */
        for (i = 0; i < n - j; i++)
            y[i][j] = y[i + 1][j - 1] - y[i][j - 1];
    printf("\n    x        y");
    for (j = 1; j < n; j++) printf("      D^%d", j);
    printf("\n");
    for (i = 0; i < n; i++) {
        printf("%6.2f", x[i]);
        for (j = 0; j < n - i; j++) printf(" %9.4f", y[i][j]);
        printf("\n");
    }
    return 0;
}
