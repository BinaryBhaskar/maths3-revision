## p-23-ct1-q1 | CT-1 (IT3) | U2 | 5 | topics: t-references | sim:
### Q
Explain reference variable and its use with the help of an example program.
### A
A **reference variable** is an alias (alternative name) for an existing variable. Once initialized (`int& ref = x;`), both `ref` and `x` refer to the exact same memory address.

**Rules:**
1. Must be initialized at the time of declaration.
2. Cannot be `nullptr` and cannot be rebound to another variable later.

**Uses:**
- **Call by reference:** Allows a function to modify caller variables without pointer syntax.
- **Passing large objects efficiently:** `const T&` avoids copying overhead while preventing accidental changes.
- **Return by reference:** Enables a function call to act as an lvalue on the left-hand side of `=`.

```cpp
#include <iostream>
using namespace std;

void swapValues(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}

int main() {
    int x = 10, y = 25;
    int& alias = x;
    cout << "alias = " << alias << "\n";
    swapValues(x, y);
    cout << "After swap: x = " << x << ", y = " << y << "\n";
    return 0;
}
```

## p-23-ct1-q2 | CT-1 (IT3) | U1 | 5 | topics: t-classes | sim:
### Q
What are inline functions? Explain with example program.
### A
An **inline function** is a function prefixed with the `inline` keyword requesting the compiler to replace each function call with the function's body at compile time, eliminating call-stack overhead (pushing arguments, jumping, returning).

**Key Points:**
- Member functions defined **inside** a class body are implicitly `inline`.
- `inline` is a **request**, not a command; compilers usually ignore it if the function contains loops, recursion, `switch`, or `static` variables.
- Preferable over `#define` macros because inline functions obey type checking and scope rules.

```cpp
#include <iostream>
using namespace std;

inline int cube(int x) {
    return x * x * x;
}

int main() {
    int n = 4;
    cout << "Cube of " << n << " = " << cube(n) << "\n";
    return 0;
}
```

## p-23-ct1-q3 | CT-1 (IT3) | U1 | 5 | topics: t-classes | sim:
### Q
How can we create classes and objects in C++. Explain with example.
### A
A **class** is a user-defined blueprint declared with the `class` keyword that groups data members and member functions together under access specifiers (`private`, `protected`, `public`). Members are `private` by default.

An **object** is an instance (variable) of a class. Memory for non-static data members is allocated when an object is instantiated (`ClassName obj;`), and `public` members are accessed via the dot operator (`obj.member()`).

```cpp
#include <iostream>
#include <string>
using namespace std;

class Student {
private:
    int roll;
    string name;
public:
    void setData(int r, const string& n) {
        roll = r;
        name = n;
    }
    void display() const {
        cout << "Roll: " << roll << ", Name: " << name << "\n";
    }
};

int main() {
    Student s1; // creating object
    s1.setData(101, "Asha");
    s1.display();
    return 0;
}
```

## p-23d-ct2-q1 | CT-2 Dec 2023 | U1 | 5 | topics: t-objects-passing | sim:
### Q
Write a program to illustrate the use of objects as function arguments by creating a `Complex` class and performing the sum of `Complex` data?
### A
Objects can be passed to member or non-member functions by value or by `const` reference so a method can combine data from two objects (`*this` and the passed argument) and return or store the result.

```cpp
#include <iostream>
using namespace std;

class Complex {
private:
    double real, imag;
public:
    Complex(double r = 0, double i = 0) : real(r), imag(i) {}
    Complex add(const Complex& c) const { // object passed as argument
        return Complex(real + c.real, imag + c.imag);
    }
    void show() const {
        cout << real << " + " << imag << "i\n";
    }
};

int main() {
    Complex c1(3.5, 2.5), c2(1.5, 4.0);
    Complex c3 = c1.add(c2);
    cout << "Sum = ";
    c3.show();
    return 0;
}
```

## p-23d-ct2-q2 | CT-2 Dec 2023 | U1 | 5 | topics: t-friend | sim:
### Q
What is a friend class? What are the merits and demerits of using a friend class.
### A
When class `B` is declared inside class `A` as `friend class B;`, **every member function of `B`** gains direct access to `A`'s `private` and `protected` members.

**Properties:** Friendship is **not mutual** (`A` is not automatically a friend of `B`), **not inherited**, and **not transitive**.

| Merits | Demerits |
|---|---|
| Enables tight cooperation between two coupled classes (e.g., `Node` and `LinkedList`, `Matrix` and `Vector`) | Breaks strict data hiding / encapsulation |
| Avoids exposing internal helper getters/setters in the public API | Increases coupling, making refactoring harder |
| Cleanly implements symmetric operations across two classes | Overuse degrades modular design |

## p-23d-ct2-q3 | CT-2 Dec 2023 | U2 | 5 | topics: t-arrays-pointers | sim:
### Q
Write a program to demonstrate the use of pointer to member function.
### A
A **pointer to a member function** holds a class-scoped offset to a member function and is invoked against an object using `.*` or against an object pointer using `->*`.

Syntax: `ReturnType (ClassName::*ptrName)(ParamTypes) = &ClassName::funcName;`

```cpp
#include <iostream>
using namespace std;

class Calculator {
public:
    int add(int a, int b) { return a + b; }
    int mul(int a, int b) { return a * b; }
};

int main() {
    Calculator calc;
    int (Calculator::*fnPtr)(int, int) = &Calculator::add;
    cout << "Add via .* : " << (calc.*fnPtr)(6, 4) << "\n";

    Calculator* cPtr = &calc;
    fnPtr = &Calculator::mul;
    cout << "Mul via ->*: " << (cPtr->*fnPtr)(6, 4) << "\n";
    return 0;
}
```

## p-23d-ct2-q4 | CT-2 Dec 2023 | U2 | 5 | topics: t-arrays-pointers | sim:
### Q
What does `this` pointer do? Explain with the help of an example program.
### A
The **`this`** pointer is an implicit hidden constant pointer (`ClassName* const this`) passed to every non-static member function. It stores the memory address of the calling object.

**Main Uses:**
1. Disambiguating local/parameter names from data members (`this->x = x;`).
2. Returning `*this` by reference to support method chaining and `operator=`.
3. Comparing or passing the current object itself.

```cpp
#include <iostream>
using namespace std;

class Box {
private:
    int width;
public:
    Box(int width = 0) {
        this->width = width; // resolves name collision
    }
    Box& setWidth(int width) {
        this->width = width;
        return *this; // enables chaining
    }
    void show() const { cout << "Width = " << this->width << "\n"; }
};

int main() {
    Box b(10);
    b.setWidth(25).show();
    return 0;
}
```

## p-24j-sa1 | End-sem Jan 2024 | U1 | 2 | topics: t-classes | sim:
### Q
Fill in the blank: In a class, a member declared as ____ is not accessible from outside the class.
### A
**`private`** (or `protected`, which is also inaccessible from outside the class except in derived classes/friends).

## p-24j-sa2 | End-sem Jan 2024 | U1 | 2 | topics: t-static | sim:
### Q
Fill in the blank: A member function declared static can access only ____ class members.
### A
**`static`** (static data members and other static member functions of that class).

## p-24j-sa3 | End-sem Jan 2024 | U2 | 2 | topics: t-constructors | sim:
### Q
Fill in the blank: A constructor cannot be declared as ____.
### A
**`virtual`** (also cannot be `static`, `const`, or `volatile`).

## p-24j-sa4 | End-sem Jan 2024 | U2 | 2 | topics: t-constructors,t-dynamic-mem | sim:
### Q
Fill in the blank: ____ is used to dynamically initialize the objects of a class.
### A
**Parameterized constructor** (or **constructor** invoked at runtime with `new` / user-supplied values).

## p-24j-sa5 | End-sem Jan 2024 | U3 | 2 | topics: t-op-unary-binary | sim:
### Q
Fill in the blank: A unary overloaded operator via member function needs ____ arguments.
### A
**`0` (zero)** arguments (the sole operand is passed implicitly via the `this` pointer; postfix `++`/`--` uses a dummy `int` only as a syntactic marker).

## p-24j-sa6 | End-sem Jan 2024 | U1 | 2 | topics: t-friend | sim:
### Q
Fill in the blank: A ____ function is a function, not in scope of class to which it has been declared, has full access to the private members of the class.
### A
**`friend`**

## p-24j-sa7 | End-sem Jan 2024 | U4 | 2 | topics: t-inherit-order-vbc | sim:
### Q
Fill in the blank: In C++, ____ keyword is used to force the compiler to generate only one copy of any repeated base class when the base class is inherited twice.
### A
**`virtual`** (virtual base class).

## p-24j-sa8 | End-sem Jan 2024 | U4 | 2 | topics: t-virtual-poly | sim:
### Q
Fill in the blank: Classes from which objects cannot be instantiated are called ____ classes.
### A
**abstract** classes (classes having at least one pure virtual function).

## p-24j-sa9 | End-sem Jan 2024 | U5 | 2 | topics: t-files | sim:
### Q
Fill in the blank: `"ios::nocreate"` mode used while working with files for ____.
### A
**opening an existing file only** (the open call fails if the file does not already exist; legacy non-standard Turbo C++ mode).

## p-24j-sa10 | End-sem Jan 2024 | U5 | 2 | topics: t-files | sim:
### Q
Fill in the blank: The file mode can combine two or more parameters using ____ operator.
### A
**bitwise OR (`|`)** operator (e.g., `ios::in | ios::out | ios::binary`).

## p-24j-q1a | End-sem Jan 2024 | U2 | 8 | topics: t-dynamic-mem | sim:
### Q
Explain dynamic memory management? Write a C++ program demonstrating the use of `new` and `delete` operators.
### A
**Dynamic Memory Management (DMA)** allocates and releases memory at **runtime** on the **heap** (free store) using `new` and `delete`, allowing variable sizes not known at compile time.

- `new T`: Allocates heap memory for one object/variable, calls its constructor, and returns a typed pointer `T*`.
- `new T[n]`: Allocates a contiguous array of `n` elements.
- `delete p`: Calls the destructor and frees a single allocation.
- `delete[] arr`: Calls destructors for all elements and frees an array allocation.

**Advantages over C's `malloc`/`free`:** Type-safe (no cast needed), automatic size calculation, and invokes constructors/destructors.

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 4;
    int* single = new int(50);
    int* arr = new int[n]{10, 20, 30, 40};

    cout << "Single value = " << *single << "\n";
    int sum = 0;
    for (int i = 0; i < n; i++) sum += arr[i];
    cout << "Array sum = " << sum << "\n";

    delete single;
    delete[] arr;
    single = nullptr;
    arr = nullptr;
    return 0;
}
```

## p-24j-q1b | End-sem Jan 2024 | U1 | 8 | topics: t-oop-intro | sim:
### Q
Explain the concepts used in OOP. What are the advantages of using OOP over procedure oriented programming?
### A
**Core OOP Concepts:**
1. **Class & Object:** Class is the user-defined blueprint; object is its runtime instance.
2. **Encapsulation:** Binding data and member functions into a single unit with access control (`private`/`public`).
3. **Abstraction:** Exposing essential interfaces while hiding implementation details.
4. **Inheritance:** Deriving new classes from existing base classes to reuse and extend code.
5. **Polymorphism:** One interface having multiple forms—compile-time (overloading) and runtime (virtual functions).
6. **Dynamic Binding & Message Passing:** Runtime resolution of calls via object pointers and invoking methods on objects.

**Advantages of OOP over POP:**
| Aspect | POP | OOP |
|---|---|---|
| Primary focus | Functions / procedures | Data and objects |
| Data security | Global data easily corrupted | Protected via `private` access |
| Reusability | Function libraries only | Inheritance, polymorphism, templates |
| Scalability | Complex in large systems | Modular and maintainable |

## p-24j-q2a | End-sem Jan 2024 | U1 | 8 | topics: t-oop-intro | sim:
### Q
Explain the operators added in C++ (other than the operators available in C programming language) which are used in object oriented programming.
### A
C++ adds several specialized operators beyond C to support classes, namespaces, streams, and dynamic objects:

1. **Scope Resolution Operator (`::`)**: Accesses global variables shadowed by locals (`::x`), defines member functions outside a class (`Class::fn`), and accesses static members/namespaces (`std::cout`).
2. **Memory Allocation (`new`, `new[]`) and Deallocation (`delete`, `delete[]`)**: Allocates/frees heap objects while calling constructors and destructors.
3. **Stream Insertion (`<<`) and Extraction (`>>`)**: Used with `cout` and `cin` (can be overloaded for user-defined types).
4. **Pointer-to-Member Operators (`::*`, `.*`, `->*`)**: Declare pointers to class members (`T C::*p`) and invoke/access them via object (`obj.*p`) or object pointer (`ptr->*p`).
5. **Type-cast & RTTI operators**: `static_cast`, `dynamic_cast`, `const_cast`, `reinterpret_cast`, and `typeid` (for runtime type identification).

## p-24j-q2b | End-sem Jan 2024 | U2 | 8 | topics: t-constructors | sim:
### Q
Explain the different types of constructors in C++ and illustrate with a short example.
### A
A **constructor** is a special member function with the same name as the class and no return type that initializes objects automatically upon creation.

**Types:**
1. **Default Constructor:** Takes zero arguments (`Point()`).
2. **Parameterized Constructor:** Accepts arguments (`Point(int x, int y)`).
3. **Constructor with Default Arguments:** e.g. `Point(int x = 0, int y = 0)`.
4. **Copy Constructor:** `Point(const Point& p)` initializes a new object from an existing one.

```cpp
#include <iostream>
using namespace std;

class Point {
    int x, y;
public:
    Point() : x(0), y(0) {}                          // default
    Point(int a, int b) : x(a), y(b) {}              // parameterized
    Point(const Point& p) : x(p.x), y(p.y) {}        // copy
    void show() const { cout << "(" << x << ", " << y << ")\n"; }
};

int main() {
    Point p1;          // default
    Point p2(5, 10);   // parameterized
    Point p3(p2);      // copy
    p1.show(); p2.show(); p3.show();
    return 0;
}
```

## p-24j-q3a | End-sem Jan 2024 | U3 | 8 | topics: t-op-friend-special | sim:
### Q
Write a program to illustrate overloading of `<<` operator.
### A
The stream insertion operator `<<` must be overloaded as a **non-member (`friend`) function** because its left operand is `ostream&` (`cout`), not an object of our class. Returning `ostream&` enables chaining (`cout << a << b;`).

```cpp
#include <iostream>
using namespace std;

class Student {
    int roll;
    string name;
public:
    Student(int r, const string& n) : roll(r), name(n) {}
    friend ostream& operator<<(ostream& out, const Student& s);
};

ostream& operator<<(ostream& out, const Student& s) {
    out << "Roll: " << s.roll << ", Name: " << s.name;
    return out;
}

int main() {
    Student s1(101, "Riya"), s2(102, "Kabir");
    cout << s1 << "\n" << s2 << "\n";
    return 0;
}
```

## p-24j-q3b | End-sem Jan 2024 | U3 | 8 | topics: t-op-unary-binary | sim:
### Q
What is operator overloading? Write a program to illustrate the operator overloading `+` by creating a `complex` class to store complex numbers and perform the sum of two complex data.
### A
**Operator overloading** gives built-in C++ operators custom meanings for user-defined classes via `operator<op>`, making object expressions look natural (`c3 = c1 + c2;`).

```cpp
#include <iostream>
using namespace std;

class Complex {
    double real, imag;
public:
    Complex(double r = 0, double i = 0) : real(r), imag(i) {}
    Complex operator+(const Complex& c) const {
        return Complex(real + c.real, imag + c.imag);
    }
    void show() const {
        cout << real << " + " << imag << "i\n";
    }
};

int main() {
    Complex c1(2.5, 3.0), c2(4.0, 1.5);
    Complex c3 = c1 + c2; // calls c1.operator+(c2)
    c3.show();
    return 0;
}
```

## p-24j-q4a | End-sem Jan 2024 | U4 | 8 | topics: t-inherit-order-vbc,t-virtual-poly | sim:
### Q
Define the term virtual base class and its implementation in C++. How it is used in function overriding?
### A
**1. Virtual Base Class:** In diamond/hybrid inheritance (`A -> B`, `A -> C`, `B, C -> D`), `D` receives two copies of `A`. Declaring `A` as `virtual public A` in `B` and `C` ensures `D` inherits **only one shared copy** of `A`, eliminating ambiguity.

```cpp
class A { public: int x = 10; };
class B : virtual public A {};
class C : virtual public A {};
class D : public B, public C {}; // D has single A::x
```

**2. `virtual` Keyword in Function Overriding:** When a base class declares a member function `virtual`, a derived class can **override** it with the same signature. Calls made through a base pointer/reference (`Base* p = &derivedObj; p->show();`) perform **late (dynamic) binding**, invoking the derived class's overridden version at runtime instead of the base version.

## p-24j-q4b | End-sem Jan 2024 | U3 | 8 | topics: t-op-friend-special | sim:
### Q
How are the user defined data types converted to other fundamental or class types? Explain with the help of a suitable example program conversion of class type to fundamental data type.
### A
C++ supports three user-defined type conversions:
1. **Basic → Class:** Single-argument constructor `ClassName(BasicType val)`.
2. **Class → Basic:** Member **conversion operator** `operator BasicType() const { ... }` (no return type specified before `operator`, no arguments).
3. **Class → Class:** Constructor in destination class or conversion operator in source class.

```cpp
#include <iostream>
using namespace std;

class Distance {
    int meters;
    int cm;
public:
    Distance(int m, int c) : meters(m), cm(c) {}
    operator double() const { // class -> fundamental double (in meters)
        return meters + cm / 100.0;
    }
};

int main() {
    Distance d(3, 45);
    double totalMeters = d; // invokes operator double()
    cout << "Total meters = " << totalMeters << "\n";
    return 0;
}
```

## p-24j-q5a | End-sem Jan 2024 | U5 | 8 | topics: t-files | sim:
### Q
Explain the different methods used to detect the end of a file that is connected to input file stream. Illustrate with program code.
### A
Common methods to detect EOF on an `ifstream`:
1. **Stream condition in a loop (Best Practice):** `while (fin >> word)` or `while (getline(fin, line))` — stops cleanly on EOF without duplicating the final record.
2. **`fin.eof()` member function:** Returns non-zero (`true`) after a read operation encounters end-of-file.
3. **Stream boolean / `fail()` check:** `if (!fin)` or `if (fin.fail())` detects EOF or read errors.

```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ofstream fout("/tmp/sample.txt");
    fout << "Line1\nLine2\n";
    fout.close();

    ifstream fin("/tmp/sample.txt");
    string line;
    while (getline(fin, line)) { // stops cleanly at EOF
        cout << line << "\n";
    }
    if (fin.eof()) {
        cout << "EOF detected via eof().\n";
    }
    fin.close();
    return 0;
}
```

## p-24j-q5b | End-sem Jan 2024 | U5 | 8 | topics: t-files | sim:
### Q
Explain the steps involved in reading and writing a file in C++ program. Illustrate with an example program.
### A
**Steps for File Reading and Writing:**
1. Include `<fstream>`.
2. Create an output stream (`ofstream`) or input stream (`ifstream`).
3. Open the file via constructor or `.open("filename", mode)`.
4. Verify the file opened successfully (`if (!file)`).
5. Write using `<<` / `.write()`, or read using `>>` / `getline()` / `.read()`.
6. Close the file using `.close()`.

```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ofstream fout("/tmp/notes.txt");
    if (!fout) return 1;
    fout << "OOP in C++\n";
    fout.close();

    ifstream fin("/tmp/notes.txt");
    if (!fin) return 1;
    string text;
    getline(fin, text);
    cout << "Read from file: " << text << "\n";
    fin.close();
    return 0;
}
```

## p-24o-ct2-q1 | CT-2 Oct 2024 | U2 | 5 | topics: t-constructors | sim:
### Q
Explain Copy Constructor with the help of an example program.
### A
A **copy constructor** (`ClassName(const ClassName& obj)`) creates and initializes a **new object** as an exact copy of an existing object of the same class. The parameter must be a `const` reference to avoid infinite recursive copying.

**Invoked implicitly when:**
1. Initializing an object with another: `Demo d2 = d1;` or `Demo d2(d1);`.
2. Passing an object by value to a function.
3. Returning an object by value from a function.

```cpp
#include <iostream>
using namespace std;

class Number {
    int val;
public:
    Number(int v = 0) : val(v) {}
    Number(const Number& n) : val(n.val) {
        cout << "Copy constructor called\n";
    }
    void show() const { cout << "val = " << val << "\n"; }
};

int main() {
    Number n1(42);
    Number n2 = n1; // copy constructor
    n2.show();
    return 0;
}
```

## p-24o-ct2-q2 | CT-2 Oct 2024 | U3 | 5 | topics: t-op-unary-binary | sim:
### Q
What is Operator Overloading? Write a program to demonstrate overloading of `+` operator for time type data.
### A
**Operator overloading** lets standard C++ operators work on user-defined class objects by defining `operator@` functions. For `Time`, `t1 + t2` adds hours and minutes and carries minutes $\ge 60$ into hours.

```cpp
#include <iostream>
using namespace std;

class Time {
    int hrs, mins;
public:
    Time(int h = 0, int m = 0) {
        hrs = h + m / 60;
        mins = m % 60;
    }
    Time operator+(const Time& t) const {
        return Time(hrs + t.hrs, mins + t.mins);
    }
    void show() const { cout << hrs << " hr " << mins << " min\n"; }
};

int main() {
    Time t1(2, 45), t2(1, 35);
    Time t3 = t1 + t2;
    t3.show(); // 4 hr 20 min
    return 0;
}
```

## p-24o-ct2-q3 | CT-2 Oct 2024 | U4 | 5 | topics: t-inherit-order-vbc | sim:
### Q
Why do we create virtual base classes? Illustrate with the help of an example program.
### A
We create **virtual base classes** to prevent **duplicate base subobjects and member ambiguity** in diamond/multipath hybrid inheritance (`A -> B`, `A -> C`, `B, C -> D`). Inheriting `A` with `virtual public A` forces the compiler to maintain only one shared `A` subobject inside `D`.

```cpp
#include <iostream>
using namespace std;

class Person {
public:
    int id;
    Person(int i = 0) : id(i) {}
};
class Student : virtual public Person {};
class Employee : virtual public Person {};
class Intern : public Student, public Employee {
public:
    Intern(int i) : Person(i) {}
};

int main() {
    Intern in(105);
    cout << "Single shared Person::id = " << in.id << "\n";
    return 0;
}
```

## p-24n-sa1 | End-sem Nov 2024 | U1 | 2 | topics: t-oop-intro | sim:
### Q
Fill in the blank: The ____ statement is used to skip statements in a loop.
### A
**`continue`**

## p-24n-sa2 | End-sem Nov 2024 | U1 | 2 | topics: t-classes | sim:
### Q
Fill in the blank: Keywords `PRIVATE` and `PUBLIC` are called ____ specifiers.
### A
**access** specifiers (along with `protected`).

## p-24n-sa3 | End-sem Nov 2024 | U2 | 2 | topics: t-constructors | sim:
### Q
Fill in the blank: A constructor cannot be declared as ____.
### A
Same as [p-24j-sa3](#p-24j-sa3) — **`virtual`** (or `static` / `const`).

## p-24n-sa4 | End-sem Nov 2024 | U2 | 2 | topics: t-constructors | sim:
### Q
Fill in the blank: Copy constructor takes a ____ to an object of the same class as an argument.
### A
**reference** (`const ClassName&`).

## p-24n-sa5 | End-sem Nov 2024 | U3 | 2 | topics: t-op-unary-binary | sim:
### Q
Fill in the blank: A unary overloaded operator via member function needs ____ arguments.
### A
Same as [p-24j-sa5](#p-24j-sa5) — **`0` (zero)**.

## p-24n-sa6 | End-sem Nov 2024 | U3 | 2 | topics: t-op-unary-binary | sim:
### Q
Fill in the blank: When the `+` operator is overloaded using member function, `obj1 + obj2` is equivalent to writing statement ____.
### A
**`obj1.operator+(obj2)`**

## p-24n-sa7 | End-sem Nov 2024 | U4 | 2 | topics: t-virtual-poly | sim:
### Q
Fill in the blank: ____ classes have at least one pure virtual function.
### A
Same as [p-24j-sa8](#p-24j-sa8) — **Abstract** classes.

## p-24n-sa8 | End-sem Nov 2024 | U4 | 2 | topics: t-inherit-order-vbc | sim:
### Q
Fill in the blank: In multi-level inheritance, the constructor is executed in the order of ____.
### A
**base class to derived class** (top-down from root base to most-derived class).

## p-24n-sa9 | End-sem Nov 2024 | U5 | 2 | topics: t-files | sim:
### Q
Fill in the blank: The `eof()` returns a ____ if the end-of-file condition is encountered.
### A
**non-zero (`true`)** value.

## p-24n-sa10 | End-sem Nov 2024 | U5 | 2 | topics: t-files | sim:
### Q
Fill in the blank: ____ allows data to be added or modified anywhere in the file.
### A
**Random access file** (using file-pointer functions `seekg()` and `seekp()`).

## p-24n-q1a | End-sem Nov 2024 | U1 | 8 | topics: t-friend | sim:
### Q
Explain friend function with example and list some of the special properties of friend function.
### A
A **friend function** is a non-member function declared inside a class with the `friend` keyword so it can access `private` and `protected` members of that class.

**Special Properties:**
1. Not in the scope of the class; defined outside without `ClassName::` and without `friend`.
2. Cannot be called with an object (`obj.f()` is invalid); called like a normal function (`f(obj)`).
3. Usually accepts objects as arguments to access their members (`obj.x`).
4. Placement in `public` or `private` section makes no difference.
5. Can be a friend to multiple classes simultaneously, bridging them.

```cpp
#include <iostream>
using namespace std;

class Box {
    int width;
public:
    Box(int w) : width(w) {}
    friend void printWidth(const Box& b);
};

void printWidth(const Box& b) {
    cout << "Width = " << b.width << "\n";
}

int main() {
    Box b(15);
    printWidth(b);
    return 0;
}
```

## p-24n-q1b | End-sem Nov 2024 | U1 | 8 | topics: t-static | sim:
### Q
Explain Static class members with example.
### A
**Static data members** belong to the class rather than individual objects—only one shared copy exists for all objects, initialized to `0` by default and defined once outside the class (`int Item::count = 0;`).

**Static member functions** can access **only** static data members and other static member functions, have no `this` pointer, and can be called directly via `ClassName::func()`.

```cpp
#include <iostream>
using namespace std;

class Account {
    int id;
    static int count;
public:
    Account() { id = ++count; }
    static int getCount() { return count; }
};
int Account::count = 0;

int main() {
    Account a1, a2;
    cout << "Accounts created = " << Account::getCount() << "\n";
    return 0;
}
```

## p-24n-q2a | End-sem Nov 2024 | U2 | 8 | topics: t-references,t-func-overload | sim:
### Q
Develop a program using C++ parameter passing methods and Pointers to functions.
### A
C++ supports three parameter-passing modes:
1. **Pass by Value:** Passes a copy; caller variable unchanged.
2. **Pass by Reference (`&`):** Passes an alias; changes persist in caller.
3. **Pass by Address/Pointer (`*`):** Passes variable address; dereferenced inside function.

A **pointer to a function** (`int (*op)(int, int)`) stores a function's address so operations can be selected dynamically at runtime.

```cpp
#include <iostream>
using namespace std;

void byValue(int x) { x += 10; }
void byReference(int& x) { x += 10; }
void byPointer(int* x) { *x += 10; }

int add(int a, int b) { return a + b; }
int sub(int a, int b) { return a - b; }

int main() {
    int n = 5;
    byValue(n);     cout << "After byValue: " << n << "\n";     // 5
    byReference(n); cout << "After byReference: " << n << "\n"; // 15
    byPointer(&n);  cout << "After byPointer: " << n << "\n";   // 25

    int (*fnPtr)(int, int) = add;
    cout << "FnPtr add(8, 3) = " << fnPtr(8, 3) << "\n";
    fnPtr = sub;
    cout << "FnPtr sub(8, 3) = " << fnPtr(8, 3) << "\n";
    return 0;
}
```

## p-24n-q2b | End-sem Nov 2024 | U2 | 8 | topics: t-constructors | sim:
### Q
Explain the concept of default constructor, copy constructor and parameterized constructor with the help of suitable C++ program.
### A
Same as [p-24j-q2b](#p-24j-q2b) — see that answer for the full comparison and runnable C++ program illustrating default, parameterized, and copy constructors.

## p-24n-q3a | End-sem Nov 2024 | U3 | 8 | topics: t-op-unary-binary | sim:
### Q
Which operators cannot be overloaded? Write steps to overload `+` operator so that it can add two complex numbers.
### A
**Operators that CANNOT be overloaded in C++:**
1. Scope resolution (`::`)
2. Member selection dot (`.`)
3. Pointer-to-member selection (`.*`)
4. Conditional ternary (`?:`)
5. `sizeof` and `typeid`

**Steps to overload `+` for `Complex`:**
1. Define class `Complex` with `real` and `imag` members and a constructor.
2. Declare `Complex operator+(const Complex& c) const;` inside the class.
3. Inside `operator+`, return `Complex(real + c.real, imag + c.imag)`.
4. In `main()`, write `c3 = c1 + c2;` (invokes `c1.operator+(c2)`).

*(See [p-24j-q3b](#p-24j-q3b) for the complete runnable `Complex` `+` program.)*

## p-24n-q3b | End-sem Nov 2024 | U3 | 8 | topics: t-op-unary-binary | sim:
### Q
Give a programming example that overloads `==` operator with its use.
### A
Overloading `==` returns `bool` to compare member values of two objects meaningfully instead of failing to compile.

```cpp
#include <iostream>
using namespace std;

class Point {
    int x, y;
public:
    Point(int a = 0, int b = 0) : x(a), y(b) {}
    bool operator==(const Point& p) const {
        return (x == p.x && y == p.y);
    }
};

int main() {
    Point p1(3, 4), p2(3, 4), p3(5, 6);
    cout << "p1 == p2: " << (p1 == p2 ? "Equal" : "Not equal") << "\n";
    cout << "p1 == p3: " << (p1 == p3 ? "Equal" : "Not equal") << "\n";
    return 0;
}
```

## p-24n-q4a | End-sem Nov 2024 | U4 | 8 | topics: t-virtual-poly | sim:
### Q
Define polymorphism and Explain Virtual functions with example. What is the difference between static & dynamic binding?
### A
**Polymorphism** ("many forms") allows one interface (function name, operator, or base pointer) to exhibit different behaviors depending on data types or runtime object types.

A **virtual function** is a base member function prefixed with `virtual` that can be overridden in derived classes so calls through a base pointer (`Base* p`) resolve to the derived implementation at runtime.

| Aspect | Static (Early) Binding | Dynamic (Late) Binding |
|---|---|---|
| Time | Compile time | Run time |
| Mechanism | Function/operator overloading | `virtual` functions (`vptr`/`vtable`) |
| Basis | Declared type of pointer/var | Actual object pointed to |
| Overhead | Zero runtime lookup | Small vtable indirection |

```cpp
#include <iostream>
using namespace std;

class Base {
public:
    virtual void show() { cout << "Base::show()\n"; }
};
class Derived : public Base {
public:
    void show() override { cout << "Derived::show()\n"; }
};

int main() {
    Derived d;
    Base* bp = &d;
    bp->show(); // dynamic binding -> Derived::show()
    return 0;
}
```

## p-24n-q4b | End-sem Nov 2024 | U4 | 8 | topics: t-inheritance-forms | sim:
### Q
What does inheritance mean in C++? What are different forms of inheritance? Give an example of each.
### A
**Inheritance** allows a new (derived) class to acquire properties and behaviors from an existing (base) class, supporting code reuse and hierarchical design.

**Five Forms of Inheritance:**
1. **Single (`A -> B`):** `class Dog : public Animal {};`
2. **Multiple (`A, B -> C`):** `class Amphibious : public LandVehicle, public WaterVehicle {};`
3. **Multilevel (`A -> B -> C`):** `class Person {}; class Student : public Person {}; class Graduate : public Student {};`
4. **Hierarchical (`A -> B`, `A -> C`):** `class Circle : public Shape {}; class Rect : public Shape {};`
5. **Hybrid:** Combination of two or more forms (e.g., `Person -> Academic, Sports -> Result`).

## p-24n-q5a | End-sem Nov 2024 | U5 | 8 | topics: t-files | sim:
### Q
Explain the functions used in reading and writing objects in a binary file in C++ program. Illustrate with an example program.
### A
Binary file I/O transfers raw object bytes directly without text formatting using:
- **`write(reinterpret_cast<const char*>(&obj), sizeof(obj))`** on `ofstream`/`fstream` opened with `ios::binary`.
- **`read(reinterpret_cast<char*>(&obj), sizeof(obj))`** on `ifstream`/`fstream` opened with `ios::binary`.

```cpp
#include <iostream>
#include <fstream>
using namespace std;

struct Item {
    int id;
    double price;
};

int main() {
    Item outItem{10, 299.50}, inItem{};
    ofstream fout("/tmp/item.bin", ios::binary);
    fout.write(reinterpret_cast<char*>(&outItem), sizeof(outItem));
    fout.close();

    ifstream fin("/tmp/item.bin", ios::binary);
    fin.read(reinterpret_cast<char*>(&inItem), sizeof(inItem));
    fin.close();
    cout << "ID: " << inItem.id << ", Price: " << inItem.price << "\n";
    return 0;
}
```

## p-24n-q5b | End-sem Nov 2024 | U5 | 8 | topics: t-files | sim:
### Q
Write a program to create a file `emp.data` with employee number, name, basic salary, deduction and allowances as record fields. Close the file and re-open the file, read a record, calculate the salary and write back to the same file.
### A
Open `emp.data` in binary write mode to store records, close it, reopen with `ios::in | ios::out | ios::binary`, read the record, compute `netSalary = basic + allowances - deduction`, seek back with `seekp()`, and write the updated record.

```cpp
#include <iostream>
#include <fstream>
using namespace std;

struct Employee {
    int empNo;
    char name[30];
    double basic, deduction, allowances, netSalary;
};

int main() {
    Employee e1{101, "Rohan", 40000.0, 2500.0, 5500.0, 0.0};
    ofstream fout("emp.data", ios::binary);
    fout.write(reinterpret_cast<char*>(&e1), sizeof(e1));
    fout.close();

    fstream fio("emp.data", ios::in | ios::out | ios::binary);
    Employee rec{};
    if (fio.read(reinterpret_cast<char*>(&rec), sizeof(rec))) {
        rec.netSalary = rec.basic + rec.allowances - rec.deduction;
        fio.seekp(0, ios::beg);
        fio.write(reinterpret_cast<char*>(&rec), sizeof(rec));
        cout << "Emp " << rec.empNo << " (" << rec.name
             << ") Net Salary = " << rec.netSalary << "\n";
    }
    fio.close();
    return 0;
}
```

## p-25a-ct1-q1 | CT-1 Aug 2025 | U5 | 5 | topics: t-templates | sim:
### Q
What is a template? Explain Function and Class Templates with an example program.
### A
A **template** is a blueprint for generic functions or classes parameterized by one or more types (`template <typename T>`), allowing type-safe code reuse without rewriting logic for each data type.

- **Function Template:** Generic function whose parameter/return types use `T`.
- **Class Template:** Generic class whose members use `T` (instantiated as `Box<int>`).

```cpp
#include <iostream>
using namespace std;

template <typename T>
T addVals(T a, T b) { return a + b; }

template <class T>
class Pair {
    T x, y;
public:
    Pair(T a, T b) : x(a), y(b) {}
    T maxVal() const { return (x > y) ? x : y; }
};

int main() {
    cout << addVals(3, 4) << ", " << addVals(2.5, 1.5) << "\n";
    Pair<int> p(12, 20);
    cout << "Max = " << p.maxVal() << "\n";
    return 0;
}
```

## p-25a-ct1-q2 | CT-1 Aug 2025 | U5 | 5 | topics: t-templates | sim:
### Q
Explain Vector and Array containers with example programs.
### A
- **`std::array<T, N>`** (`<array>`): Fixed-size STL sequence container wrapping a C-style array; knows its `.size()` and provides bounds-checked `.at(i)`.
- **`std::vector<T>`** (`<vector>`): Dynamic contiguous array that grows automatically; supports `push_back()`, `pop_back()`, `insert()`, `erase()`, and `size()`.

```cpp
#include <iostream>
#include <array>
#include <vector>
using namespace std;

int main() {
    array<int, 3> a = {10, 20, 30};
    cout << "array size=" << a.size() << ", a[1]=" << a.at(1) << "\n";

    vector<int> v = {1, 2};
    v.push_back(3);
    v.insert(v.begin() + 1, 99);
    for (int x : v) cout << x << " ";
    cout << "\n";
    return 0;
}
```

## p-25a-ct1-q3 | CT-1 Aug 2025 | U2 | 5 | topics: t-arrays-pointers | sim:
### Q
Write and explain a Program in C++ using Array of Pointers, take input from user and arrange in ascending order.
### A
An **array of pointers** (`int* ptr[n]`) stores memory addresses of elements rather than values. Sorting swaps only the pointers (`ptr[i]` and `ptr[j]`), leaving the original data array untouched.

```cpp
#include <iostream>
using namespace std;

int main() {
    int n;
    cout << "Enter count: ";
    cin >> n;
    int arr[50];
    int* ptr[50];
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
        ptr[i] = &arr[i];
    }
    for (int i = 0; i < n - 1; i++) {
        for (int j = i + 1; j < n; j++) {
            if (*ptr[i] > *ptr[j]) {
                int* tmp = ptr[i];
                ptr[i] = ptr[j];
                ptr[j] = tmp;
            }
        }
    }
    cout << "Ascending via pointers: ";
    for (int i = 0; i < n; i++) cout << *ptr[i] << " ";
    cout << "\n";
    return 0;
}
```

## p-25a-ct1-q4 | CT-1 Aug 2025 | U2 | 5 | topics: t-dynamic-mem | sim:
### Q
Explain the use of `new` and `delete` operator with an example. What are the hazards of Dynamic Memory Allocation?
### A
`new` allocates memory from the heap at runtime and invokes constructors; `delete` (or `delete[]` for arrays) invokes destructors and returns memory to the heap.

**Hazards of Dynamic Memory Allocation:**
1. **Memory Leak:** Forgetting to call `delete`/`delete[]` wastes heap memory.
2. **Dangling Pointer:** Accessing a pointer after its target has been deleted.
3. **Double Free:** Calling `delete` twice on the same pointer causes undefined behavior.
4. **Mismatched `delete` / `delete[]`:** Causes heap corruption.

*(See [p-24j-q1a](#p-24j-q1a) for a complete `new`/`delete` example program.)*

## p-25o-ct1-q1 | CT-1 Oct 2025 | U2 | 5 | topics: t-dynamic-mem | sim:
### Q
What are smart pointers? How is it different from raw pointers?
### A
**Smart pointers** (`<memory>`) are RAII wrapper classes (`std::unique_ptr`, `std::shared_ptr`, `std::weak_ptr`) that automatically `delete` dynamically allocated memory when the pointer goes out of scope.

| Feature | Raw Pointer (`T*`) | Smart Pointer (`unique_ptr` / `shared_ptr`) |
|---|---|---|
| Ownership | Ambiguous; manual `delete` needed | Explicit sole (`unique_ptr`) or shared (`shared_ptr`) |
| Memory leaks | Common if `delete` skipped or exception thrown | Automatically freed on scope exit (RAII) |
| Dangling pointers | Easy after `delete` | Prevented (reset / weak check) |
| Arithmetic (`p++`) | Supported | Not supported (designed for object lifetime) |

## p-25o-ct1-q2 | CT-1 Oct 2025 | U1 | 5 | topics: t-oop-intro | sim:
### Q
Explain the modules used in C++20 with example programs.
### A
**C++20 Modules** replace fragile preprocessor `#include` header inclusion with compiled binary module interfaces, improving build speed and preventing macro leakage.

- **`export module <name>;`**: Declares a module interface unit and marks exported symbols with `export`.
- **`import <name>;`**: Imports the exported interface without re-parsing headers.

```cpp
// math_mod.cppm (module interface unit)
export module math_mod;
export int square(int x) { return x * x; }

// main.cpp (consumer)
import math_mod;
import <iostream>;
int main() {
    std::cout << square(6) << "\n";
    return 0;
}
```

## p-25o-ct1-q3 | CT-1 Oct 2025 | U1 | 5 | topics: t-static | sim:
### Q
What are Static members of a class? Write and explain a Program in C++, make suitable diagram if needed.
### A
Same as [p-24n-q1b](#p-24n-q1b) — static data members share one memory location across all objects of the class, and static member functions access only static members without a `this` pointer.

```text
obj1 [id=1] --\
obj2 [id=2] ---+--> [ Account::count = 2 ] (shared)
```

## p-25o-ct1-q4 | CT-1 Oct 2025 | U1 | 5 | topics: t-objects-passing | sim:
### Q
Explain the linked package objects with an example program and suitable diagrams.
### A
**Linked objects** (self-referential class objects) are objects that contain a pointer to another object of the same class, allowing independent objects (packages/nodes) to be chained dynamically at runtime.

```text
+-------+----+    +-------+----+    +-------+----+
| #101  |next|--->| #102  |next|--->| #103  |NULL|
+-------+----+    +-------+----+    +-------+----+
```

```cpp
#include <iostream>
#include <string>
using namespace std;

class Package {
public:
    int id;
    string dest;
    Package* next;
    Package(int i, const string& d) : id(i), dest(d), next(nullptr) {}
};

int main() {
    Package* p1 = new Package(101, "Bilaspur");
    Package* p2 = new Package(102, "Raipur");
    p1->next = p2;

    for (Package* cur = p1; cur != nullptr; cur = cur->next) {
        cout << "Package #" << cur->id << " -> " << cur->dest << "\n";
    }
    delete p2;
    delete p1;
    return 0;
}
```

## p-25e-q1 | End-sem 2025-26 | U1 | 6 | topics: t-friend | sim:
### Q
What is a friend Function? Explain its use with an example program.
### A
Same as [p-24n-q1a](#p-24n-q1a) — see that answer for definition, properties, and example. Useful when an external function needs private access to one or two distinct classes (e.g., bridging classes or overloading `<<`).

## p-25e-q2 | End-sem 2025-26 | U1 | 6 | topics: t-static | sim:
### Q
Explain Static members of a class and its use with the help of an example program.
### A
Same as [p-24n-q1b](#p-24n-q1b) — see that answer for static data members, static member functions, and example program.

## p-25e-q3 | End-sem 2025-26 | U1 | 6 | topics: t-oop-intro | sim:
### Q
What is a namespace? Describe with an example. How it solves the problem of collaborative programming?
### A
A **namespace** is a declarative region (`namespace Name { ... }`) that scopes identifiers (classes, functions, variables) to prevent naming collisions.

**How it solves collaborative programming problems:** When multiple teams write modules independently, two teams might both name a function `connect()` or a class `Logger`. Wrapping each module in its own namespace (`NetTeam::Logger`, `DbTeam::Logger`) avoids global symbol clashes and lets callers disambiguate cleanly with `::`.

```cpp
#include <iostream>
using namespace std;

namespace TeamAlpha {
    void log() { cout << "TeamAlpha logger\n"; }
}
namespace TeamBeta {
    void log() { cout << "TeamBeta logger\n"; }
}

int main() {
    TeamAlpha::log();
    TeamBeta::log();
    return 0;
}
```

## p-25e-q4 | End-sem 2025-26 | U2 | 6 | topics: t-objects-passing | sim:
### Q
Write a program to illustrate the use of objects as function arguments by creating a `Complex` class and performing the sum of `Complex` data?
### A
Same as [p-23d-ct2-q1](#p-23d-ct2-q1) — see that answer for the full `Complex` class and `add` program.

## p-25e-q5 | End-sem 2025-26 | U2 | 6 | topics: t-constructors | sim:
### Q
What is copy constructor? When it is used implicitly for what purpose? Illustrate with the help of an example program.
### A
Same as [p-24o-ct2-q1](#p-24o-ct2-q1) — a copy constructor (`ClassName(const ClassName&)`) creates a new object from an existing one. Implicit uses: (1) initialization `A b = a;`, (2) passing an object by value to a function (to build the local parameter copy), and (3) returning a local object by value from a function (to transfer the result to the caller).

## p-25e-q6 | End-sem 2025-26 | U2 | 6 | topics: t-templates | sim:
### Q
Describe Vector Container with example. How elements can be inserted and deleted from vectors?
### A
**`std::vector<T>`** (`<vector>`) is a dynamic contiguous-memory STL container whose capacity grows automatically as elements are added.

**Insertion & Deletion Methods:**
- `push_back(val)`: Appends an element at the end in $O(1)$ amortized time.
- `insert(it, val)`: Inserts an element before iterator position `it` ($O(n)$).
- `pop_back()`: Removes the last element in $O(1)$ time.
- `erase(it)` / `erase(first, last)`: Removes element(s) at iterator position(s) ($O(n)$).
- `clear()`: Removes all elements.

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v = {10, 20, 30};
    v.push_back(40);            // {10, 20, 30, 40}
    v.insert(v.begin() + 1, 15);// {10, 15, 20, 30, 40}
    v.pop_back();               // {10, 15, 20, 30}
    v.erase(v.begin());         // {15, 20, 30}

    for (int x : v) cout << x << " ";
    cout << "\n";
    return 0;
}
```

## p-25e-q7 | End-sem 2025-26 | U3 | 6 | topics: t-op-unary-binary,t-op-friend-special | sim:
### Q
Implement full support for any overloaded operator. Write and describe the program.
### A
Implementing full support for an operator (e.g., `+` on a `Distance` or `Complex` class, or `++`/`+`/`<<`) includes member overloading, symmetric friend overloading (if mixed with scalars), and stream output `<<`.

```cpp
#include <iostream>
using namespace std;

class Complex {
    double r, i;
public:
    Complex(double r = 0, double i = 0) : r(r), i(i) {}
    Complex operator+(const Complex& o) const { return Complex(r + o.r, i + o.i); }
    Complex& operator+=(const Complex& o) { r += o.r; i += o.i; return *this; }
    friend Complex operator+(double k, const Complex& c) { return Complex(k + c.r, c.i); }
    friend ostream& operator<<(ostream& out, const Complex& c) {
        return out << c.r << " + " << c.i << "i";
    }
};

int main() {
    Complex a(2, 3), b(4, 1);
    Complex c = a + b;
    c += Complex(1, 1);
    cout << "c = " << c << ", 5 + a = " << (5 + a) << "\n";
    return 0;
}
```

## p-25e-q8 | End-sem 2025-26 | U3 | 6 | topics: t-op-friend-special | sim:
### Q
When you need to overload operator as a non-member function? Compare the member vs non-member function operator overloading.
### A
**When Non-Member (Friend) Overloading is Needed:**
1. When the left-hand operand is a **built-in type** (e.g., `5 + obj`) or a **standard library stream** (`cout << obj`, `cin >> obj`), so we cannot modify its class.
2. When implicit type conversion is desired on the **left** operand (`obj1 + obj2` symmetric conversion).

**Member vs Non-Member Operator Overloading:**
| Criteria | Member Function | Non-Member (Friend) Function |
|---|---|---|
| Parameter count (Unary) | 0 (`this` is operand) | 1 |
| Parameter count (Binary) | 1 (`this` is LHS) | 2 (LHS and RHS explicit) |
| Left operand type | Must be an object of the class | Can be built-in or another class (`ostream`) |
| `=`, `[]`, `()`, `->` | **Allowed (Required)** | **Forbidden by C++** |

## p-25e-q9 | End-sem 2025-26 | U3 | 6 | topics: t-func-overload | sim:
### Q
Explain function overloading with an example program. What steps does C++ compiler perform to make a unique match for a function call.
### A
**Function overloading** defines multiple functions with the same name but different parameter lists (count, types, or order).

**Compiler Steps for Unique Match (Overload Resolution):**
1. **Exact Match:** Arguments match parameter types directly (or trivial conversions like `T` → `const T&`, array → pointer).
2. **Integral / Floating Promotion:** `char`/`short`/`bool` → `int`; `float` → `double`.
3. **Standard Conversion:** `int` → `double`, `double` → `int`, derived* → base*.
4. **User-Defined Conversion:** Single-arg constructor or `operator T()`.
5. **Ambiguity Detection:** If two candidates tie at the winning rank, compilation fails.

```cpp
#include <iostream>
using namespace std;

int area(int side) { return side * side; }
int area(int l, int b) { return l * b; }
double area(double r) { return 3.14159 * r * r; }

int main() {
    cout << area(5) << ", " << area(4, 6) << ", " << area(2.0) << "\n";
    return 0;
}
```

## p-25e-q10 | End-sem 2025-26 | U4 | 6 | topics: t-inherit-order-vbc | sim:
### Q
How constructors of base classes are invoked through derived classes? Write and describe an example program.
### A
Base class subobjects are always constructed **before** the derived class body runs. Arguments are passed from a derived constructor to a base constructor via its **member initializer list** (`Derived(int a, int b) : Base(a) { ... }`). In multiple inheritance, base constructors run left-to-right in the class inheritance list (`Base1`, then `Base2`, then `Derived`).

```cpp
#include <iostream>
using namespace std;

class Base {
protected:
    int x;
public:
    Base(int a) : x(a) { cout << "Base(" << x << ") ctor\n"; }
};

class Derived : public Base {
    int y;
public:
    Derived(int a, int b) : Base(a), y(b) {
        cout << "Derived(" << y << ") ctor\n";
    }
};

int main() {
    Derived d(10, 20);
    return 0;
}
```

## p-25e-q11 | End-sem 2025-26 | U4 | 6 | topics: t-inherit-order-vbc | sim:
### Q
What are virtual Base classes? Illustrate with the help of an example program.
### A
Same as [p-24o-ct2-q3](#p-24o-ct2-q3) — see that answer for the diamond problem explanation and virtual base class program.

## p-25e-q12 | End-sem 2025-26 | U4 | 6 | topics: t-inheritance-forms | sim:
### Q
Design three classes `Students`, `Test` and `Result`, where `Result` class is inherited from `Test` and `Test` class is inherited from `Students`. Write possible functions to initialize the values. Also write a main function for execution by creating objects of `Result` class.
### A
This models **multilevel inheritance** (`Students -> Test -> Result`):
- `Students` stores `rollNo` and `name`.
- `Test` inherits `Students` and adds subject marks.
- `Result` inherits `Test`, calculates total/percentage, and displays the full result.

```cpp
#include <iostream>
#include <string>
using namespace std;

class Students {
protected:
    int rollNo;
    string name;
public:
    void setStudent(int r, const string& n) { rollNo = r; name = n; }
};

class Test : public Students {
protected:
    int sub1, sub2;
public:
    void setMarks(int a, int b) { sub1 = a; sub2 = b; }
};

class Result : public Test {
public:
    void display() const {
        int total = sub1 + sub2;
        cout << "Roll: " << rollNo << ", Name: " << name
             << ", Total: " << total << ", Avg: " << total / 2.0 << "\n";
    }
};

int main() {
    Result r;
    r.setStudent(101, "Meera");
    r.setMarks(84, 92);
    r.display();
    return 0;
}
```

## p-25e-q13 | End-sem 2025-26 | U5 | 6 | topics: t-templates | sim:
### Q
Explain Class Templates using an example. How member functions of a class template can be defined outside of the class?
### A
A **class template** parameterizes a class with one or more type placeholders (`template <class T>`), enabling generic containers or wrappers (`Stack<int>`, `Stack<double>`).

To define a member function **outside** the class template:
1. Repeat `template <class T>` immediately above the function definition.
2. Qualify the function name with `ClassName<T>::funcName(...)`.

```cpp
#include <iostream>
using namespace std;

template <class T>
class Box {
    T val;
public:
    Box(T v);
    void show() const;
};

template <class T>
Box<T>::Box(T v) : val(v) {}

template <class T>
void Box<T>::show() const {
    cout << "Stored value = " << val << "\n";
}

int main() {
    Box<int> b1(25);
    Box<string> b2("OOP");
    b1.show();
    b2.show();
    return 0;
}
```

## p-25e-q14 | End-sem 2025-26 | U5 | 6 | topics: t-files | sim:
### Q
Explain the different methods used to detect the end of a file that is connected to input file stream. Illustrate with program code.
### A
Same as [p-24j-q5a](#p-24j-q5a) — see that answer for stream-condition loops (`while (getline(...))`), `.eof()`, `.fail()`, and example program.

## p-25e-q15 | End-sem 2025-26 | U5 | 6 | topics: t-files | sim:
### Q
Explain the steps involved in reading and writing a file in C++ program. Illustrate with an example program.
### A
Same as [p-24j-q5b](#p-24j-q5b) — see that answer for the 6-step file handling workflow and example program.

# Frequency
| Topic | Times asked | Papers |
|---|---|---|
| t-files | 10 | End-sem Jan 2024 (SA9, SA10, Q5a, Q5b), End-sem Nov 2024 (SA9, SA10, Q5a, Q5b), End-sem 2025-26 (Q14, Q15) |
| t-constructors | 8 | End-sem Jan 2024 (SA3, SA4, Q2b), CT-2 Oct 2024 (Q1), End-sem Nov 2024 (SA3, SA4, Q2b), End-sem 2025-26 (Q5) |
| t-op-unary-binary | 8 | End-sem Jan 2024 (SA5, Q3b), CT-2 Oct 2024 (Q2), End-sem Nov 2024 (SA5, SA6, Q3a, Q3b), End-sem 2025-26 (Q7) |
| t-inherit-order-vbc | 6 | End-sem Jan 2024 (SA7, Q4a), CT-2 Oct 2024 (Q3), End-sem Nov 2024 (SA8), End-sem 2025-26 (Q10, Q11) |
| t-oop-intro | 5 | End-sem Jan 2024 (Q1b, Q2a), End-sem Nov 2024 (SA1), CT-1 Oct 2025 (Q2), End-sem 2025-26 (Q3) |
| t-classes | 4 | CT-1 (IT3) (Q2, Q3), End-sem Jan 2024 (SA1), End-sem Nov 2024 (SA2) |
| t-dynamic-mem | 4 | End-sem Jan 2024 (SA4, Q1a), CT-1 Aug 2025 (Q4), CT-1 Oct 2025 (Q1) |
| t-friend | 4 | CT-2 Dec 2023 (Q2), End-sem Jan 2024 (SA6), End-sem Nov 2024 (Q1a), End-sem 2025-26 (Q1) |
| t-op-friend-special | 4 | End-sem Jan 2024 (Q3a, Q4b), End-sem 2025-26 (Q7, Q8) |
| t-static | 4 | End-sem Jan 2024 (SA2), End-sem Nov 2024 (Q1b), CT-1 Oct 2025 (Q3), End-sem 2025-26 (Q2) |
| t-templates | 4 | CT-1 Aug 2025 (Q1, Q2), End-sem 2025-26 (Q6, Q13) |
| t-virtual-poly | 4 | End-sem Jan 2024 (SA8, Q4a), End-sem Nov 2024 (SA7, Q4a) |
| t-arrays-pointers | 3 | CT-2 Dec 2023 (Q3, Q4), CT-1 Aug 2025 (Q3) |
| t-objects-passing | 3 | CT-2 Dec 2023 (Q1), CT-1 Oct 2025 (Q4), End-sem 2025-26 (Q4) |
| t-func-overload | 2 | End-sem Nov 2024 (Q2a), End-sem 2025-26 (Q9) |
| t-inheritance-forms | 2 | End-sem Nov 2024 (Q4b), End-sem 2025-26 (Q12) |
| t-references | 2 | CT-1 (IT3) (Q1), End-sem Nov 2024 (Q2a) |
