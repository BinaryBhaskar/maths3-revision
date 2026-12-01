// Lagrange's interpolation (unequal spacing allowed)
#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int n;
    double x[20], y[20], xp, sum = 0;
    cout << "Enter number of points: ";
    cin >> n;
    cout << "Enter x and y pairs:\n";
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    cout << "Enter x to interpolate at: ";
    cin >> xp;
    for (int i = 0; i < n; i++) {
        double L = 1;
        for (int j = 0; j < n; j++)
            if (j != i) L *= (xp - x[j]) / (x[i] - x[j]);
        sum += L * y[i];
    }
    cout << fixed << setprecision(4) << "y(" << xp << ") = " << setprecision(6) << sum << "\n";
    return 0;
}
