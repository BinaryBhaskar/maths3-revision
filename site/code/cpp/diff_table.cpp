// Forward difference table
#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int n;
    double x[20], y[20][20];
    cout << "Enter number of points: ";
    cin >> n;
    cout << "Enter x and y pairs:\n";
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i][0];
    for (int j = 1; j < n; j++)                     // y[i][j] = Delta^j y_i
        for (int i = 0; i < n - j; i++)
            y[i][j] = y[i + 1][j - 1] - y[i][j - 1];
    cout << "\n    x        y";
    for (int j = 1; j < n; j++) cout << "      D^" << j;
    cout << "\n" << fixed;
    for (int i = 0; i < n; i++) {
        cout << setprecision(2) << setw(6) << x[i] << setprecision(4);
        for (int j = 0; j < n - i; j++) cout << " " << setw(9) << y[i][j];
        cout << "\n";
    }
    return 0;
}
