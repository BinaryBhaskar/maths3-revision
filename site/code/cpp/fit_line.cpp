// Least squares: fit y = a + bx
#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int n;
    double x[50], y[50], sx = 0, sy = 0, sxy = 0, sx2 = 0, a, b;
    cout << "Enter number of points: ";
    cin >> n;
    cout << "Enter x values: ";
    for (int i = 0; i < n; i++) cin >> x[i];
    cout << "Enter y values: ";
    for (int i = 0; i < n; i++) cin >> y[i];
    for (int i = 0; i < n; i++) {
        sx += x[i]; sy += y[i];
        sxy += x[i] * y[i]; sx2 += x[i] * x[i];
    }
    // Normal equations: sy = n a + b sx,  sxy = a sx + b sx2
    b = (n * sxy - sx * sy) / (n * sx2 - sx * sx);
    a = (sy - b * sx) / n;
    cout << fixed << setprecision(4) << "y = " << a << " + " << b << " x\n";
    return 0;
}
