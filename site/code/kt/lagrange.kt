// Lagrange's interpolation (unequal spacing allowed)
import java.util.Scanner

fun main() {
    val sc = Scanner(System.`in`)
    print("Enter number of points: ")
    val n = sc.nextInt()
    println("Enter x and y pairs:")
    val x = DoubleArray(n)
    val y = DoubleArray(n)
    for (i in 0 until n) { x[i] = sc.nextDouble(); y[i] = sc.nextDouble() }
    print("Enter x to interpolate at: ")
    val xp = sc.nextDouble()
    var sum = 0.0
    for (i in 0 until n) {
        var L = 1.0
        for (j in 0 until n)
            if (j != i) L *= (xp - x[j]) / (x[i] - x[j])
        sum += L * y[i]
    }
    println("y(%.4f) = %.6f".format(xp, sum))
}
