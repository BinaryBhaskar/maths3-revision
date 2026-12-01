// Forward difference table
import java.util.Scanner

fun main() {
    val sc = Scanner(System.`in`)
    print("Enter number of points: ")
    val n = sc.nextInt()
    println("Enter x and y pairs:")
    val x = DoubleArray(n)
    val y = Array(n) { DoubleArray(n) }
    for (i in 0 until n) { x[i] = sc.nextDouble(); y[i][0] = sc.nextDouble() }
    for (j in 1 until n)                             // y[i][j] = Delta^j y_i
        for (i in 0 until n - j)
            y[i][j] = y[i + 1][j - 1] - y[i][j - 1]
    print("\n    x        y")
    for (j in 1 until n) print("      D^$j")
    println()
    for (i in 0 until n) {
        print("%6.2f".format(x[i]))
        for (j in 0 until n - i) print(" %9.4f".format(y[i][j]))
        println()
    }
}
