// Absolute, relative and percentage error
#include <iostream>
#include <iomanip>
#include <cmath>
using namespace std;

int main() {
    double X, Xa;
    cout << "Enter true value and approximate value: ";
    cin >> X >> Xa;
    double Ea = fabs(X - Xa);       // absolute error
    double Er = Ea / fabs(X);       // relative error
    double Ep = Er * 100;           // percentage error
    cout << fixed << setprecision(6);
    cout << "Absolute error   = " << Ea << "\n";
    cout << "Relative error   = " << Er << "\n";
    cout << setprecision(4) << "Percentage error = " << Ep << " %\n";
    return 0;
}
