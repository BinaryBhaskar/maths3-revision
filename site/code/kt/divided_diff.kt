// Newton's divided difference interpolation (unequal spacing)
import java.util.Scanner

fun main() {
    val sc = Scanner(System.`in`)
    print("Enter number of points: ")
    val n = sc.nextInt()
    println("Enter x and y pairs:")
    val x = DoubleArray(n)
    val d = Array(n) { DoubleArray(n) }
    for (i in 0 until n) { x[i] = sc.nextDouble(); d[i][0] = sc.nextDouble() }
    print("Enter x to interpolate at: ")
    val xp = sc.nextDouble()
    for (j in 1 until n)
        for (i in 0 until n - j)
            d[i][j] = (d[i + 1][j - 1] - d[i][j - 1]) / (x[i + j] - x[i])
    print("Divided differences from x0:")
    for (j in 0 until n) print(" %.5f".format(d[0][j]))
    println()
    var sum = d[0][0]
    var prod = 1.0
    for (j in 1 until n) {
        prod *= (xp - x[j - 1])
        sum += prod * d[0][j]
    }
    println("f(%.4f) = %.6f".format(xp, sum))
}
