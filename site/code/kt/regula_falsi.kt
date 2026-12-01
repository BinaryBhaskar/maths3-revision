// Regula falsi for f(x) = x^2 - log10(x) - 12 = 0
import java.util.Scanner
import kotlin.math.abs
import kotlin.math.log10
import kotlin.system.exitProcess

fun f(x: Double) = x * x - log10(x) - 12

fun main() {
    val sc = Scanner(System.`in`)
    print("Enter a, b and tolerance: ")
    var a = sc.nextDouble(); var b = sc.nextDouble(); val tol = sc.nextDouble()
    if (f(a) * f(b) > 0) { println("f(a) and f(b) must have opposite signs"); exitProcess(1) }
    var x = a
    var xold: Double
    var i = 0
    do {
        xold = x
        x = (a * f(b) - b * f(a)) / (f(b) - f(a))
        i++
        println("x%d = %.5f   f(x) = %.5f".format(i, x, f(x)))
        if (f(a) * f(x) < 0) b = x
        else a = x
    } while (abs(x - xold) > tol)
    println("Root = %.4f".format(x))
}
