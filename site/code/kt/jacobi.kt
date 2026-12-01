// Jacobi iteration for AX = B (system must be diagonally dominant)
import java.util.Scanner
import kotlin.math.abs

fun main() {
    val sc = Scanner(System.`in`)
    print("Enter number of equations: ")
    val n = sc.nextInt()
    println("Enter the augmented matrix row by row:")
    val a = Array(n) { DoubleArray(n + 1) { sc.nextDouble() } }
    print("Enter tolerance: ")
    val tol = sc.nextDouble()
    val x = DoubleArray(n)
    val xn = DoubleArray(n)
    var it = 0
    var err: Double
    do {
        err = 0.0
        for (i in 0 until n) {                       // uses only OLD values x[]
            var s = a[i][n]
            for (j in 0 until n) if (j != i) s -= a[i][j] * x[j]
            xn[i] = s / a[i][i]
        }
        for (i in 0 until n) {
            if (abs(xn[i] - x[i]) > err) err = abs(xn[i] - x[i])
            x[i] = xn[i]
        }
        it++
        print("Iter %2d:".format(it))
        for (i in 0 until n) print("  %.4f".format(x[i]))
        println()
    } while (err > tol && it < 100)
    for (i in 0 until n) println("x%d = %.4f".format(i + 1, x[i]))
}
