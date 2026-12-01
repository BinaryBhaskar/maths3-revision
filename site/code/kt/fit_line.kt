// Least squares: fit y = a + bx
import java.util.Scanner

fun main() {
    val sc = Scanner(System.`in`)
    print("Enter number of points: ")
    val n = sc.nextInt()
    print("Enter x values: ")
    val x = DoubleArray(n) { sc.nextDouble() }
    print("Enter y values: ")
    val y = DoubleArray(n) { sc.nextDouble() }
    var sx = 0.0; var sy = 0.0; var sxy = 0.0; var sx2 = 0.0
    for (i in 0 until n) {
        sx += x[i]; sy += y[i]
        sxy += x[i] * y[i]; sx2 += x[i] * x[i]
    }
    // Normal equations: sy = n a + b sx,  sxy = a sx + b sx2
    val b = (n * sxy - sx * sy) / (n * sx2 - sx * sx)
    val a = (sy - b * sx) / n
    println("y = %.4f + %.4f x".format(a, b))
}
