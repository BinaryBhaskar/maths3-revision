// Regula falsi for f(x) = x^2 - log10(x) - 12 = 0
#include <iostream>
#include <iomanip>
#include <cmath>
using namespace std;

double f(double x) { return x * x - log10(x) - 12; }

int main() {
    double a, b, x, xold, tol;
    int i = 0;
    cout << "Enter a, b and tolerance: ";
    cin >> a >> b >> tol;
    if (f(a) * f(b) > 0) { cout << "f(a) and f(b) must have opposite signs\n"; return 1; }
    cout << fixed << setprecision(5);
    x = a;
    do {
        xold = x;
        x = (a * f(b) - b * f(a)) / (f(b) - f(a));
        i++;
        cout << "x" << i << " = " << x << "   f(x) = " << f(x) << "\n";
        if (f(a) * f(x) < 0) b = x;
        else a = x;
    } while (fabs(x - xold) > tol);
    cout << setprecision(4) << "Root = " << x << "\n";
    return 0;
}
