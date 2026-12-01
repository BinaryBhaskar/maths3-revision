// Bisection method for f(x) = x^3 - 4x - 9 = 0
import java.util.Scanner
import kotlin.math.abs
import kotlin.system.exitProcess

fun f(x: Double) = x * x * x - 4 * x - 9

fun main() {
    val sc = Scanner(System.`in`)
    print("Enter a, b and tolerance: ")
    var a = sc.nextDouble(); var b = sc.nextDouble(); val tol = sc.nextDouble()
    if (f(a) * f(b) > 0) { println("f(a) and f(b) must have opposite signs"); exitProcess(1) }
    println("Step       a          b          m        f(m)")
    var m: Double
    var i = 0
    do {
        m = (a + b) / 2
        i++
        println("%3d  %9.5f  %9.5f  %9.5f  %9.5f".format(i, a, b, m, f(m)))
        if (f(a) * f(m) < 0) b = m    // root in [a, m]
        else a = m                    // root in [m, b]
    } while (abs(b - a) > tol && f(m) != 0.0)
    println("Root = %.4f after %d steps".format(m, i))
}
