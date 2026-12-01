// Least squares: fit y = a b^x  (take log10: Y = A + Bx, A = log a, B = log b)
import java.util.Scanner
import kotlin.math.log10
import kotlin.math.pow

fun main() {
    val sc = Scanner(System.`in`)
    print("Enter number of points: ")
    val n = sc.nextInt()
    print("Enter x values: ")
    val x = DoubleArray(n) { sc.nextDouble() }
    print("Enter y values: ")
    val y = DoubleArray(n) { sc.nextDouble() }
    var sx = 0.0; var sY = 0.0; var sxY = 0.0; var sx2 = 0.0
    for (i in 0 until n) {
        val Y = log10(y[i])
        sx += x[i]; sY += Y; sxY += x[i] * Y; sx2 += x[i] * x[i]
    }
    val B = (n * sxY - sx * sY) / (n * sx2 - sx * sx)
    val A = (sY - B * sx) / n
    println("A = %.4f, B = %.4f".format(A, B))
    println("y = %.4f (%.4f)^x".format(10.0.pow(A), 10.0.pow(B)))
}
