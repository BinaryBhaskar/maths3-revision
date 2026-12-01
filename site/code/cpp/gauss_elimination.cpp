// Gauss elimination with partial pivoting: solves AX = B
#include <iostream>
#include <iomanip>
#include <cmath>
using namespace std;

int main() {
    int n;
    double a[10][11], x[10];
    cout << "Enter number of equations: ";
    cin >> n;
    cout << "Enter the augmented matrix row by row:\n";
    for (int i = 0; i < n; i++)
        for (int j = 0; j <= n; j++) cin >> a[i][j];

    for (int k = 0; k < n - 1; k++) {
        int p = k;                                   // partial pivoting
        for (int i = k + 1; i < n; i++)
            if (fabs(a[i][k]) > fabs(a[p][k])) p = i;
        if (p != k)
            for (int j = 0; j <= n; j++) swap(a[k][j], a[p][j]);
        for (int i = k + 1; i < n; i++) {            // eliminate below pivot
            double r = a[i][k] / a[k][k];
            for (int j = k; j <= n; j++) a[i][j] -= r * a[k][j];
        }
    }
    for (int i = n - 1; i >= 0; i--) {               // back substitution
        x[i] = a[i][n];
        for (int j = i + 1; j < n; j++) x[i] -= a[i][j] * x[j];
        x[i] /= a[i][i];
    }
    cout << fixed << setprecision(4);
    for (int i = 0; i < n; i++) cout << "x" << i + 1 << " = " << x[i] << "\n";
    return 0;
}
