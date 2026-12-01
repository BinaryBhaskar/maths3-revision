// Newton's backward interpolation (equal spacing, x near the end)
#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int n;
    double x[20], y[20][20], xp, h, p, term, sum;
    cout << "Enter number of points: ";
    cin >> n;
    cout << "Enter x and y pairs:\n";
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i][0];
    cout << "Enter x to interpolate at: ";
    cin >> xp;
    for (int j = 1; j < n; j++)                     // backward diffs: Nabla^j y_i in y[i][j]
        for (int i = n - 1; i >= j; i--)
            y[i][j] = y[i][j - 1] - y[i - 1][j - 1];
    h = x[1] - x[0];
    p = (xp - x[n - 1]) / h;
    sum = y[n - 1][0];
    term = 1;
    for (int j = 1; j < n; j++) {
        term = term * (p + (j - 1)) / j;            // p(p+1)...(p+j-1)/j!
        sum += term * y[n - 1][j];
    }
    cout << fixed << setprecision(4) << "p = " << p << "\n";
    cout << "y(" << xp << ") = " << setprecision(6) << sum << "\n";
    return 0;
}
