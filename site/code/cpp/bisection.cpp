// Bisection method for f(x) = x^3 - 4x - 9 = 0
#include <iostream>
#include <iomanip>
#include <cmath>
using namespace std;

double f(double x) { return x * x * x - 4 * x - 9; }

int main() {
    double a, b, m, tol;
    int i = 0;
    cout << "Enter a, b and tolerance: ";
    cin >> a >> b >> tol;
    if (f(a) * f(b) > 0) { cout << "f(a) and f(b) must have opposite signs\n"; return 1; }
    cout << "Step       a          b          m        f(m)\n";
    cout << fixed << setprecision(5);
    do {
        m = (a + b) / 2;
        i++;
        cout << setw(3) << i << "  " << setw(9) << a << "  " << setw(9) << b << "  "
             << setw(9) << m << "  " << setw(9) << f(m) << "\n";
        if (f(a) * f(m) < 0) b = m;   // root in [a, m]
        else a = m;                   // root in [m, b]
    } while (fabs(b - a) > tol && f(m) != 0);
    cout << setprecision(4) << "Root = " << m << " after " << i << " steps\n";
    return 0;
}
