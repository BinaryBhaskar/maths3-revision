// Secant method for f(x) = x - e^(-x) = 0
#include <iostream>
#include <iomanip>
#include <cmath>
using namespace std;

double f(double x) { return x - exp(-x); }

int main() {
    double x0, x1, x2 = 0, tol;
    int i = 0;
    cout << "Enter x0, x1 and tolerance: ";
    cin >> x0 >> x1 >> tol;
    cout << fixed << setprecision(6);
    do {
        if (f(x1) == f(x0)) { cout << "Division by zero\n"; return 1; }
        x2 = x1 - (x1 - x0) * f(x1) / (f(x1) - f(x0));
        i++;
        cout << "x" << i + 1 << " = " << x2 << "\n";
        x0 = x1;
        x1 = x2;
    } while (fabs(x1 - x0) > tol);
    cout << setprecision(4) << "Root = " << x2 << "\n";
    return 0;
}
