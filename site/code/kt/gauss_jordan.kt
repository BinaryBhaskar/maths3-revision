// Gauss-Jordan method: reduce [A | B] to [I | X]
import java.util.Scanner
import kotlin.math.abs

fun main() {
    val sc = Scanner(System.`in`)
    print("Enter number of equations: ")
    val n = sc.nextInt()
    println("Enter the augmented matrix row by row:")
    val a = Array(n) { DoubleArray(n + 1) { sc.nextDouble() } }

    for (k in 0 until n) {
        var p = k                                    // partial pivoting
        for (i in k + 1 until n)
            if (abs(a[i][k]) > abs(a[p][k])) p = i
        val t = a[k]; a[k] = a[p]; a[p] = t
        val piv = a[k][k]
        for (j in 0..n) a[k][j] /= piv               // make pivot 1
        for (i in 0 until n)                         // make the rest of the column 0
            if (i != k) {
                val r = a[i][k]
                for (j in 0..n) a[i][j] -= r * a[k][j]
            }
    }
    for (i in 0 until n) println("x%d = %.4f".format(i + 1, a[i][n]))
}
