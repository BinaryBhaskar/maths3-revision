// Newton-Raphson for f(x) = cos x - x^2 - x = 0 (radians)
#include <iostream>
#include <iomanip>
#include <cmath>
using namespace std;

double f(double x)  { return cos(x) - x * x - x; }
double df(double x) { return -sin(x) - 2 * x - 1; }

int main() {
    double x, x1 = 0, tol;
    int i = 0, maxit = 50;
    cout << "Enter initial guess and tolerance: ";
    cin >> x >> tol;
    cout << fixed << setprecision(6);
    while (i < maxit) {
        if (df(x) == 0) { cout << "f'(x) = 0, method fails\n"; return 1; }
        x1 = x - f(x) / df(x);
        i++;
        cout << "x" << i << " = " << x1 << "\n";
        if (fabs(x1 - x) < tol) break;
        x = x1;
    }
    cout << setprecision(4) << "Root = " << x1 << "\n";
    return 0;
}
