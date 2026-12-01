// Iteration (fixed point) method: x = phi(x) for x^3 + x^2 - 1 = 0, phi(x) = 1/sqrt(1 + x)
#include <iostream>
#include <iomanip>
#include <cmath>
using namespace std;

double phi(double x) { return 1 / sqrt(1 + x); }

int main() {
    double x, x1, tol;
    int i = 0;
    cout << "Enter initial guess and tolerance: ";
    cin >> x >> tol;
    cout << fixed << setprecision(6);
    do {
        x1 = x;
        x = phi(x1);
        i++;
        cout << "x" << i << " = " << x << "\n";
    } while (fabs(x - x1) > tol && i < 100);
    cout << setprecision(4) << "Root = " << x << "\n";
    return 0;
}
