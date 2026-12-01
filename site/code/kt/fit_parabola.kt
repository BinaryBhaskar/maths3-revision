// Least squares: fit y = a + bx + cx^2 (normal equations solved by Gauss elimination)
import java.util.Scanner

fun main() {
    val sc = Scanner(System.`in`)
    print("Enter number of points: ")
    val n = sc.nextInt()
    print("Enter x values: ")
    val x = DoubleArray(n) { sc.nextDouble() }
    print("Enter y values: ")
    val y = DoubleArray(n) { sc.nextDouble() }
    val s = DoubleArray(5)                           // s[k] = sum x^k
    val t = DoubleArray(3)                           // t[k] = sum x^k y
    for (i in 0 until n) {
        var p = 1.0
        for (j in 0 until 5) { s[j] += p; if (j < 3) t[j] += p * y[i]; p *= x[i] }
    }
    val A = Array(3) { i -> DoubleArray(4) { j -> if (j < 3) s[i + j] else t[i] } }
    for (k in 0 until 3)                             // forward elimination
        for (i in k + 1 until 3) {
            val r = A[i][k] / A[k][k]
            for (j in k until 4) A[i][j] -= r * A[k][j]
        }
    val sol = DoubleArray(3)
    for (i in 2 downTo 0) {                          // back substitution
        sol[i] = A[i][3]
        for (j in i + 1 until 3) sol[i] -= A[i][j] * sol[j]
        sol[i] /= A[i][i]
    }
    println("y = %.4f + %.4f x + %.6f x^2".format(sol[0], sol[1], sol[2]))
}
