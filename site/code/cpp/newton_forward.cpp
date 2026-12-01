// Newton's forward interpolation (equal spacing, x near the start)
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
    for (int j = 1; j < n; j++)
        for (int i = 0; i < n - j; i++)
            y[i][j] = y[i + 1][j - 1] - y[i][j - 1];
    h = x[1] - x[0];
    p = (xp - x[0]) / h;
    sum = y[0][0];
    term = 1;
    for (int j = 1; j < n; j++) {
        term = term * (p - (j - 1)) / j;            // p(p-1)...(p-j+1)/j!
        sum += term * y[0][j];
    }
    cout << fixed << setprecision(4) << "p = " << p << "\n";
    cout << "y(" << xp << ") = " << setprecision(6) << sum << "\n";
    return 0;
}
