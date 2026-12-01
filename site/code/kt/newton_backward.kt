// Newton's backward interpolation (equal spacing, x near the end)
import java.util.Scanner

fun main() {
    val sc = Scanner(System.`in`)
    print("Enter number of points: ")
    val n = sc.nextInt()
    println("Enter x and y pairs:")
    val x = DoubleArray(n)
    val y = Array(n) { DoubleArray(n) }
    for (i in 0 until n) { x[i] = sc.nextDouble(); y[i][0] = sc.nextDouble() }
    print("Enter x to interpolate at: ")
    val xp = sc.nextDouble()
    for (j in 1 until n)                             // backward diffs: Nabla^j y_i in y[i][j]
        for (i in n - 1 downTo j)
            y[i][j] = y[i][j - 1] - y[i - 1][j - 1]
    val h = x[1] - x[0]
    val p = (xp - x[n - 1]) / h
    var sum = y[n - 1][0]
    var term = 1.0
    for (j in 1 until n) {
        term = term * (p + (j - 1)) / j              // p(p+1)...(p+j-1)/j!
        sum += term * y[n - 1][j]
    }
    println("p = %.4f".format(p))
    println("y(%.4f) = %.6f".format(xp, sum))
}
