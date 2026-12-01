// Least squares: fit y = a b^x  (take log10: Y = A + Bx, A = log a, B = log b)
#include <iostream>
#include <iomanip>
#include <cmath>
using namespace std;

int main() {
    int n;
    double x[50], y[50], sx = 0, sY = 0, sxY = 0, sx2 = 0, A, B;
    cout << "Enter number of points: ";
    cin >> n;
    cout << "Enter x values: ";
    for (int i = 0; i < n; i++) cin >> x[i];
    cout << "Enter y values: ";
    for (int i = 0; i < n; i++) cin >> y[i];
    for (int i = 0; i < n; i++) {
        double Y = log10(y[i]);
        sx += x[i]; sY += Y; sxY += x[i] * Y; sx2 += x[i] * x[i];
    }
    B = (n * sxY - sx * sY) / (n * sx2 - sx * sx);
    A = (sY - B * sx) / n;
    cout << fixed << setprecision(4) << "A = " << A << ", B = " << B << "\n";
    cout << "y = " << pow(10, A) << " (" << pow(10, B) << ")^x\n";
    return 0;
}
