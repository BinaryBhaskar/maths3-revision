# Absolute, relative and percentage error
X, Xa = map(float, input("Enter true value and approximate value: ").split())
Ea = abs(X - Xa)        # absolute error
Er = Ea / abs(X)        # relative error
Ep = Er * 100           # percentage error
print(f"Absolute error   = {Ea:.6f}")
print(f"Relative error   = {Er:.6f}")
print(f"Percentage error = {Ep:.4f} %")
