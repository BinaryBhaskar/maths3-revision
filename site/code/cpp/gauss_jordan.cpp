// Gauss-Jordan method: reduce [A | B] to [I | X]
#include <iostream>
#include <iomanip>
#include <cmath>
using namespace std;

int main() {
    int n;
    double a[10][11];
    cout << "Enter number of equations: ";
    cin >> n;
    cout << "Enter the augmented matrix row by row:\n";
    for (int i = 0; i < n; i++)
        for (int j = 0; j <= n; j++) cin >> a[i][j];

    for (int k = 0; k < n; k++) {
        int p = k;                                   // partial pivoting
        for (int i = k + 1; i < n; i++)
            if (fabs(a[i][k]) > fabs(a[p][k])) p = i;
        for (int j = 0; j <= n; j++) swap(a[k][j], a[p][j]);
        double piv = a[k][k];
        for (int j = 0; j <= n; j++) a[k][j] /= piv; // make pivot 1
        for (int i = 0; i < n; i++)                  // make the rest of the column 0
            if (i != k) {
                double r = a[i][k];
                for (int j = 0; j <= n; j++) a[i][j] -= r * a[k][j];
            }
    }
    cout << fixed << setprecision(4);
    for (int i = 0; i < n; i++) cout << "x" << i + 1 << " = " << a[i][n] << "\n";
    return 0;
}
