// Newton's divided difference interpolation (unequal spacing)
#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int n;
    double x[20], d[20][20], xp, sum, prod;
    cout << "Enter number of points: ";
    cin >> n;
    cout << "Enter x and y pairs:\n";
    for (int i = 0; i < n; i++) cin >> x[i] >> d[i][0];
    cout << "Enter x to interpolate at: ";
    cin >> xp;
    for (int j = 1; j < n; j++)
        for (int i = 0; i < n - j; i++)
            d[i][j] = (d[i + 1][j - 1] - d[i][j - 1]) / (x[i + j] - x[i]);
    cout << fixed << setprecision(5) << "Divided differences from x0:";
    for (int j = 0; j < n; j++) cout << " " << d[0][j];
    cout << "\n";
    sum = d[0][0];
    prod = 1;
    for (int j = 1; j < n; j++) {
        prod *= (xp - x[j - 1]);
        sum += prod * d[0][j];
    }
    cout << setprecision(4) << "f(" << xp << ") = " << setprecision(6) << sum << "\n";
    return 0;
}
