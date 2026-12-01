// Newton-Raphson for f(x) = cos x - x^2 - x = 0 (radians)
import java.util.Scanner
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.sin
import kotlin.system.exitProcess

fun f(x: Double) = cos(x) - x * x - x
fun df(x: Double) = -sin(x) - 2 * x - 1

fun main() {
    val sc = Scanner(System.`in`)
    print("Enter initial guess and tolerance: ")
    var x = sc.nextDouble(); val tol = sc.nextDouble()
    var x1 = 0.0
    var i = 0
    val maxit = 50
    while (i < maxit) {
        if (df(x) == 0.0) { println("f'(x) = 0, method fails"); exitProcess(1) }
        x1 = x - f(x) / df(x)
        i++
        println("x%d = %.6f".format(i, x1))
        if (abs(x1 - x) < tol) break
        x = x1
    }
    println("Root = %.4f".format(x1))
}
