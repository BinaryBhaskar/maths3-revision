// Iteration (fixed point) method: x = phi(x) for x^3 + x^2 - 1 = 0, phi(x) = 1/sqrt(1 + x)
import java.util.Scanner
import kotlin.math.abs
import kotlin.math.sqrt

fun phi(x: Double) = 1 / sqrt(1 + x)

fun main() {
    val sc = Scanner(System.`in`)
    print("Enter initial guess and tolerance: ")
    var x = sc.nextDouble(); val tol = sc.nextDouble()
    var x1: Double
    var i = 0
    do {
        x1 = x
        x = phi(x1)
        i++
        println("x%d = %.6f".format(i, x))
    } while (abs(x - x1) > tol && i < 100)
    println("Root = %.4f".format(x))
}
