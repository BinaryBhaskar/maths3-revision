// Jacobi iteration for AX = B (system must be diagonally dominant)
#include <iostream>
#include <iomanip>
#include <cmath>
using namespace std;

int main() {
    int n, it = 0;
    double a[10][11], x[10] = {0}, xn[10], tol, err;
    cout << "Enter number of equations: ";
    cin >> n;
    cout << "Enter the augmented matrix row by row:\n";
    for (int i = 0; i < n; i++)
        for (int j = 0; j <= n; j++) cin >> a[i][j];
    cout << "Enter tolerance: ";
    cin >> tol;
    cout << fixed << setprecision(4);
    do {
        err = 0;
        for (int i = 0; i < n; i++) {                // uses only OLD values x[]
            double s = a[i][n];
            for (int j = 0; j < n; j++) if (j != i) s -= a[i][j] * x[j];
            xn[i] = s / a[i][i];
        }
        for (int i = 0; i < n; i++) {
            if (fabs(xn[i] - x[i]) > err) err = fabs(xn[i] - x[i]);
            x[i] = xn[i];
        }
        it++;
        cout << "Iter " << setw(2) << it << ":";
        for (int i = 0; i < n; i++) cout << "  " << x[i];
        cout << "\n";
    } while (err > tol && it < 100);
    for (int i = 0; i < n; i++) cout << "x" << i + 1 << " = " << x[i] << "\n";
    return 0;
}
