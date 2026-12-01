// Secant method for f(x) = x - e^(-x) = 0
import java.util.Scanner
import kotlin.math.abs
import kotlin.math.exp
import kotlin.system.exitProcess

fun f(x: Double) = x - exp(-x)

fun main() {
    val sc = Scanner(System.`in`)
    print("Enter x0, x1 and tolerance: ")
    var x0 = sc.nextDouble(); var x1 = sc.nextDouble(); val tol = sc.nextDouble()
    var x2: Double
    var i = 0
    do {
        if (f(x1) == f(x0)) { println("Division by zero"); exitProcess(1) }
        x2 = x1 - (x1 - x0) * f(x1) / (f(x1) - f(x0))
        i++
        println("x%d = %.6f".format(i + 1, x2))
        x0 = x1
        x1 = x2
    } while (abs(x1 - x0) > tol)
    println("Root = %.4f".format(x2))
}
