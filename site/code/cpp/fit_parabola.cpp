// Least squares: fit y = a + bx + cx^2 (normal equations solved by Gauss elimination)
#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int n;
    double x[50], y[50], s[5] = {0}, t[3] = {0}, A[3][4], sol[3];
    cout << "Enter number of points: ";
    cin >> n;
    cout << "Enter x values: ";
    for (int i = 0; i < n; i++) cin >> x[i];
    cout << "Enter y values: ";
    for (int i = 0; i < n; i++) cin >> y[i];
    for (int i = 0; i < n; i++) {
        double p = 1;
        for (int j = 0; j < 5; j++) { s[j] += p; if (j < 3) t[j] += p * y[i]; p *= x[i]; }
    }
    // s[k] = sum x^k, t[k] = sum x^k y
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) A[i][j] = s[i + j];
        A[i][3] = t[i];
    }
    for (int k = 0; k < 3; k++)                 // forward elimination
        for (int i = k + 1; i < 3; i++) {
            double r = A[i][k] / A[k][k];
            for (int j = k; j < 4; j++) A[i][j] -= r * A[k][j];
        }
    for (int i = 2; i >= 0; i--) {              // back substitution
        sol[i] = A[i][3];
        for (int j = i + 1; j < 3; j++) sol[i] -= A[i][j] * sol[j];
        sol[i] /= A[i][i];
    }
    cout << fixed << setprecision(4) << "y = " << sol[0] << " + " << sol[1] << " x + "
         << setprecision(6) << sol[2] << " x^2\n";
    return 0;
}
