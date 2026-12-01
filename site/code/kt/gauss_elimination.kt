// Gauss elimination with partial pivoting: solves AX = B
import java.util.Scanner
import kotlin.math.abs

fun main() {
    val sc = Scanner(System.`in`)
    print("Enter number of equations: ")
    val n = sc.nextInt()
    println("Enter the augmented matrix row by row:")
    val a = Array(n) { DoubleArray(n + 1) { sc.nextDouble() } }
    val x = DoubleArray(n)

    for (k in 0 until n - 1) {
        var p = k                                    // partial pivoting
        for (i in k + 1 until n)
            if (abs(a[i][k]) > abs(a[p][k])) p = i
        if (p != k) { val t = a[k]; a[k] = a[p]; a[p] = t }
        for (i in k + 1 until n) {                   // eliminate below pivot
            val r = a[i][k] / a[k][k]
            for (j in k..n) a[i][j] -= r * a[k][j]
        }
    }
    for (i in n - 1 downTo 0) {                      // back substitution
        x[i] = a[i][n]
        for (j in i + 1 until n) x[i] -= a[i][j] * x[j]
        x[i] /= a[i][i]
    }
    for (i in 0 until n) println("x%d = %.4f".format(i + 1, x[i]))
}
