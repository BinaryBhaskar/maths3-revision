// Absolute, relative and percentage error
import java.util.Scanner
import kotlin.math.abs

fun main() {
    val sc = Scanner(System.`in`)
    print("Enter true value and approximate value: ")
    val X = sc.nextDouble(); val Xa = sc.nextDouble()
    val Ea = abs(X - Xa)            // absolute error
    val Er = Ea / abs(X)            // relative error
    val Ep = Er * 100               // percentage error
    println("Absolute error   = %.6f".format(Ea))
    println("Relative error   = %.6f".format(Er))
    println("Percentage error = %.4f %%".format(Ep))
}
