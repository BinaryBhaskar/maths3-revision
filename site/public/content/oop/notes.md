# Unit 1 | Overview of C++, Classes & Objects

## t-oop-intro | OOP Concepts, C++ Environment & C++ vs C | sims:
Object-Oriented Programming (OOP) models software around **objects**—entities that bundle data (attributes) and operations (member functions) together—rather than loose functions acting on global data as in Procedure-Oriented Programming (POP).

### Core OOP Concepts
- **Class & Object**: A class is a user-defined blueprint; an object is a runtime variable (instance) of that class.
- **Encapsulation**: Wrapping data and methods into one unit (`class`) and restricting direct access using `private`/`protected`.
- **Abstraction**: Exposing essential features (`public` interface) while hiding internal representation.
- **Inheritance**: Creating a derived class that reuses and extends an existing base class.
- **Polymorphism**: "One name, many forms"—compile-time (function/operator overloading) and run-time (virtual functions).
- **Dynamic Binding & Message Passing**: Resolving calls at runtime based on object type; objects communicate by invoking each other's methods.

### C++ Environment & Differences from C
C++ (standardized in C++98, C++11, C++14, C++17, C++20; compiled with `g++`, `clang++`, MSVC) is a **superset of C** with stricter type checking and OOP extensions:
- **Comments**: Supports `//` single-line comments alongside `/* ... */`.
- **`main()` prototype**: Must return `int` (`int main()` or `int main(int argc, char* argv[])`); falling off `main` implicitly returns `0`.
- **Empty argument list**: In C++, `void f()` means **zero parameters** (unlike C where it means unspecified parameters).
- **Function prototyping & default arguments**: Functions must be declared before use. Trailing parameters can have default values (`int area(int l, int w = 1)`), matched left-to-right.
- **Operators added in C++**: Scope resolution (`::`), `new`, `delete`, pointer-to-member (`.*`, `->*`), stream insertion (`<<`) and extraction (`>>`).
- **Namespaces & C++20 Modules**: `namespace` prevents name collisions in collaborative multi-file projects (e.g., `std::cout`). C++20 introduces `export module` / `import` to replace fragile `#include` textual headers with faster, isolated module interfaces.

### Hinglish
POP mein data khula ghoomta hai, koi bhi function usko change kar deta hai. OOP mein data ko `class` ke lock-room mein rakhte hain (`private`) aur sirf `public` darwaze (methods) se entry dete hain. Yaad rakhna: C++ mein `void f()` ka matlab 0 arguments hota hai, aur default arguments hamesha right side se diye jaate hain!

### Exam answer
**Definition:** Object-Oriented Programming (OOP) is a programming paradigm that organizes software as a collection of interacting objects, each encapsulating data and the functions that operate on it.

**Key Concepts of OOP:**
1. **Class & Object:** Blueprint vs runtime instance.
2. **Encapsulation:** Binding data and methods together with data hiding (`private`).
3. **Abstraction:** Showing essential behavior without implementation details.
4. **Inheritance:** Reusing properties of a base class in a derived class.
5. **Polymorphism:** Same interface behaving differently (overloading and overriding).

```text fig=oop-popoop
+-------------------+       +-------------------+
|   POP (C style)   |       |   OOP (C++ style) |
|  Global Data      |       | +---------------+ |
|   |      |        |       | | Data (private)| |
|   v      v        |       | | Methods(pub)  | |
| Fn1()  Fn2()      |       | +---------------+ |
+-------------------+       +-------------------+
```

**Advantages of OOP over POP:**
| Aspect | POP | OOP |
|---|---|---|
| Focus | Functions / algorithms | Data and objects |
| Data Security | Global data exposed | Hidden via `private` |
| Reusability | Limited to functions | High via inheritance & templates |
| Maintenance | Hard in large systems | Modular, easy to extend |

**New Operators in C++:** `::` (scope resolution), `new`/`delete` (dynamic memory), `.*`/`->*` (pointer-to-member), `<<`/`>>` (stream I/O).

### Code | Default arguments, scope resolution & namespace
```cpp
#include <iostream>
using namespace std;

int rate = 10; // global variable

namespace TeamA {
    int computeBonus(int base, int pct = 10) {
        return base + (base * pct) / 100;
    }
}

int main() {
    int rate = 5; // local shadows global
    int salary;
    cout << "Enter base salary: ";
    cin >> salary;

    cout << "Local rate = " << rate << ", Global ::rate = " << ::rate << "\n";
    cout << "Default 10% bonus: " << TeamA::computeBonus(salary) << "\n";
    cout << "Custom 20% bonus: " << TeamA::computeBonus(salary, 20) << "\n";
    return 0;
}
```
```stdin
5000
```

### Videos
- bL-o2xBENY0 | Introduction to C++ · Lecture 1 · C++ and DSA Foundation Course | College Wallah
- nGJTWaaFdjc | Object Oriented Programming in C++ · C++ Tutorials for Beginners #20 | CodeWithHarry
- zCja0Jd52KU | Lec-41: OOPS Concepts in C++ Explained Simply · Beginners Guide | Gate Smashers

## t-udt | User-Defined Data Types (Enums & Anonymous Unions) | sims:
Besides `struct` and `class`, C++ provides **enumerations (`enum`)** and **unions** (including **anonymous unions**) as user-defined data types inherited and tightened from C.

### Enumerated Types (`enum`)
An `enum` assigns readable integer constants to a set of names:
- Syntax: `enum Color { RED, GREEN = 5, BLUE };` (`RED = 0`, `GREEN = 5`, `BLUE = 6`).
- **Tag names & scope**: In C++, the tag name (`Color`) directly becomes a type name—you write `Color c = RED;` without repeating `enum`. If an `enum` is declared inside a class or function, its tag name and enumerators follow that block/class scope.
- Enumerators implicitly convert to `int`, but an `int` cannot be assigned to an `enum` variable without an explicit cast (stronger type safety than C).

### Anonymous Unions
A `union` shares the same memory block among all its members (size equals its largest member). An **anonymous union** omits the tag name and variable name:
```cpp
union {
    int i;
    char ch[4];
};
```
- Its members are accessed **directly** (`i = 65;`) in the enclosing scope without a dot operator.
- **Rules**: Global anonymous unions must be declared `static`. An anonymous union cannot have `private`/`protected` members or member functions.

### Structure vs Class in C++
In C++, a `struct` can have member functions, constructors, and inheritance just like a `class`. The only default difference is member/inheritance access: **`struct` defaults to `public`**, whereas **`class` defaults to `private`**.

### Hinglish
`enum` numbers ko naam deta hai (`RED=0, GREEN=1`), aur C++ mein `enum Color c` ke bajaye seedha `Color c` likh sakte hain. Anonymous union bina naam ka union hota hai—iska matlab uske andar ke variables ko seedha use kar sakte ho, bina `u.i` likhe, par ek time pe ek hi member valid rehta hai kyunki memory shared hai!

### Exam answer
**1. Enumerated Type (`enum`):** A user-defined type consisting of named integral constants. In C++, the tag name is a first-class type name.
- Syntax: `enum Day { MON = 1, TUE, WED };` then `Day d = TUE;` (value `2`).
- Scope: Enumerators enter the enclosing scope (global, local, or class scope).

**2. Anonymous Union:** A `union` without a tag name or object name whose members share the same memory location and are accessed directly in the surrounding scope.
- Rules:
  1. Cannot contain member functions or `private`/`protected` sections.
  2. File-scope anonymous unions must be `static`.
  3. Only one member holds a meaningful value at any instant.

**3. `struct` vs `class` in C++:**
| Feature | `struct` | `class` |
|---|---|---|
| Default member access | `public` | `private` |
| Default base inheritance | `public` | `private` |
| Typical use | Plain data aggregates | Encapsulated OOP types |

### Code | Enumerated types and anonymous union
```cpp
#include <iostream>
using namespace std;

enum Mode { INT_MODE = 1, FLOAT_MODE = 2 };

struct ValueBox {
    Mode tag;
    union { // anonymous union inside struct
        int iVal;
        double dVal;
    };
};

int main() {
    ValueBox box;
    int choice;
    cout << "Enter mode (1=int, 2=double): ";
    cin >> choice;

    if (choice == INT_MODE) {
        box.tag = INT_MODE;
        cout << "Enter integer: ";
        cin >> box.iVal; // direct access to anonymous union member
        cout << "Stored int: " << box.iVal << "\n";
    } else {
        box.tag = FLOAT_MODE;
        cout << "Enter double: ";
        cin >> box.dVal;
        cout << "Stored double: " << box.dVal << "\n";
    }
    return 0;
}
```
```stdin
1
42
```

### Code | Practice: Enum and anonymous union packet
The Network Packet Router

```cpp
#include <iostream>
#include <cstring>

enum PacketType { PING, TEXT, MEDIA };

struct Packet {
    PacketType type;

    union {
        int pingID;
        char message[4];
    };
};

int main() {
    Packet p1;

    p1.type = TEXT;

    strcpy(p1.message, "SOS");

    std::cout << "type = " << p1.type << " (TEXT), message = " << p1.message << std::endl;
    std::cout << "pingID shares the same bytes: " << p1.pingID << std::endl;
    std::cout << "sizeof(Packet) = " << sizeof(Packet) << std::endl;
    return 0;
}
```

### Videos
- jCfR7CFlzts | Structures, Unions & Enums in C++ · C++ Tutorials for Beginners #14 | CodeWithHarry
- x55jfOd5PEE | ENUMS in C++ | The Cherno
- Fqn4pSRH6Ec | ENUMS in C++ explained easy 📅 | Bro Code

## t-classes | Classes, Objects, Inline Functions & Scope Resolution | sims:
A **class** binds data members and member functions into a single user-defined type, enforcing encapsulation via access specifiers.

### Class Declaration & Access Specifiers
- `private` (default in `class`): Accessible only by members and `friend`s of the class.
- `public`: Accessible from anywhere the object is visible.
- `protected`: Accessible inside the class, `friend`s, and derived classes.
- **Objects**: Instantiated as `Student s1;` — each object gets its own copy of non-static data members, while member functions are shared in code memory.

### Scope Resolution Operator (`::`)
Member functions can be declared inside the class and defined outside using `ReturnType ClassName::funcName(...)`. The `::` operator tells the compiler which class the function belongs to. It is also used to access a shadowed global variable (`::x`) or static members (`ClassName::count`).

### Inline Functions
Prefixing a function with `inline` requests the compiler to replace each function call with the function's body at compile time, eliminating call-stack overhead for small, frequently called functions.
- Member functions **defined inside** the class body are implicitly `inline`.
- Member functions defined outside become inline if prefixed with `inline`.
- **`inline` is a request, not a command**: Compilers typically ignore it for functions containing loops, recursion, `switch`, or `static` variables.

### Hinglish
Class ek naksha (blueprint) hai aur object asli ghar. Function class ke andar likha toh automatic `inline` ban jaata hai; bahar likhna ho toh `ClassName::` lagana zaroori hai. `inline` ka matlab compiler call ki jagah seedha code chipka deta hai taaki speed badhe—par loop ya recursion hone par compiler `inline` ignore kar deta hai!

### Exam answer
**1. Class and Object:** A `class` is a blueprint encapsulating data members and member functions; an `object` is an instance of a class.
```cpp
class Rectangle {
private:
    int len, wid;
public:
    void setData(int l, int w);
    int area() { return len * wid; } // implicitly inline
};
```
**2. Scope Resolution Operator (`::`):** Used to:
- Define member functions outside the class: `void Rectangle::setData(int l, int w) { len = l; wid = w; }`
- Access a hidden global variable (`::var`) or static class member (`Class::member`).

**3. Inline Functions:** An `inline` function advises the compiler to substitute the function code at the call site, avoiding function call overhead (pushing arguments, jumping, returning).
- **Advantages:** Faster execution for small functions; type-checked unlike `#define` macros.
- **Limitations:** Increases binary size (code bloat); ignored by compiler if function has loops, recursion, or static variables.

### Code | Class with inline and scope-resolved member functions
```cpp
#include <iostream>
using namespace std;

class Rectangle {
private:
    int length;
    int breadth;
public:
    void setDimensions(int l, int b);
    int area() { return length * breadth; } // implicitly inline
    inline int perimeter();                 // explicitly inline outside
};

void Rectangle::setDimensions(int l, int b) {
    length = l;
    breadth = b;
}

inline int Rectangle::perimeter() {
    return 2 * (length + breadth);
}

int main() {
    Rectangle r;
    int l, b;
    cout << "Enter length and breadth: ";
    cin >> l >> b;
    r.setDimensions(l, b);
    cout << "Area = " << r.area() << "\n";
    cout << "Perimeter = " << r.perimeter() << "\n";
    return 0;
}
```
```stdin
8 5
```

### Code | Lab: Bank account class
Define a class to represent a bank account.

```cpp
#include <iostream>
#include <string>

using namespace std;

class BankAccount {
    string name;
    int accNum;
    double balance;

public:
    void init(string n, int a, double b) {
        name = n;
        accNum = a;
        balance = b;
    }

    void deposit(double amount) {
        cout << "Depositing: " << amount << endl;
        balance += amount;
    }

    void withdraw(double amount) {
        cout << "Withdrawing: " << amount << endl;
        if (amount > balance) {
            cout << "Insufficient balance\n";
        } else {
            balance -= amount;
        }
    }

    void display() {
        cout << "Name: " << name << "\nBalance: " << balance << "\n";
    }
};

int main() {
    BankAccount acc;
    acc.init("Asha", 101, 5000);
    acc.deposit(1500);
    acc.display();
    acc.withdraw(2000);
    acc.display();
    return 0;
}
```

### Videos
- oVvvwEx-gBw | Inline Functions, Default Arguments & Constant Arguments in C++ · C++ Tutorials for Beginners #17 | CodeWithHarry
- TOG6xCEJU3M | Lec-42: Introduction to Classes & Objects in C++ Programming · OOPS Concept in Easiest Way | Gate Smashers
- YInf0tMDZI8 | Inline Functions in C++ · C++ Programming Course · Lecture 73 | Jenny's Lectures CS IT

## t-static | Static Class Members | sims:
Normally, every object keeps its own separate copy of data members. Marking a member **`static`** makes it belong to the **class as a whole**, shared across all objects.

### Static Data Members
- Declared inside the class with `static`, e.g., `static int count;`.
- **Must be defined once outside the class** using scope resolution (`int Student::count = 0;`) so memory is allocated in static/global storage (in C++17, `inline static` also exists, though standard exam convention uses outside definition).
- Initialized to `0` by default if no initializer is given.
- Exists even when **zero objects** of the class have been created.

### Static Member Functions
- Declared with `static`, e.g., `static int getCount();`.
- **Can access ONLY static data members and other static member functions** of the class.
- Has **no `this` pointer**, because it is not bound to any specific object.
- Can be invoked directly using the class name: `Student::getCount()`, or via an object `s1.getCount()`.

```text fig=oop-static
s1 [roll=1] --\
s2 [roll=2] ---+--> Shared static: [ Student::count = 3 ]
s3 [roll=3] --/
```

### Hinglish
Normal variable har object ke paas alag hota hai, jaise har student ka apna roll number. `static` variable poori class ka ek hi common register hai—jaise total students ki ginti! Yaad rakhna: `static` member ko class ke bahar define karna compulsory hota hai, aur `static` function ke paas `this` pointer nahi hota isliye woh sirf `static` members ko hi chhoo sakta hai.

### Exam answer
**Definition:** A `static` member of a class is shared by all objects of that class rather than having a separate copy per object.

**1. Static Data Member:**
- Only one copy exists in memory for the entire class, shared by all instances.
- Initialized to zero automatically; must be defined outside the class using `type ClassName::var = val;`.

**2. Static Member Function:**
- Can access **only** static data members and other static member functions.
- Does not receive a `this` pointer.
- Called via `ClassName::func()` even before any object exists.

**Common Uses:** Counting active objects, assigning auto-increment IDs, maintaining shared configuration/constants.

### Code | Static data member and static member function
```cpp
#include <iostream>
using namespace std;

class CounterItem {
private:
    int id;
    static int totalCount; // declaration inside class
public:
    CounterItem() {
        totalCount++;
        id = totalCount;
    }
    void show() const {
        cout << "Object ID: " << id << "\n";
    }
    static int getTotal() { // accesses only static member
        return totalCount;
    }
};

int CounterItem::totalCount = 0; // mandatory definition outside class

int main() {
    int n;
    cout << "Initial count: " << CounterItem::getTotal() << "\n";
    cout << "Enter number of objects to create (1-5): ";
    cin >> n;
    for (int i = 0; i < n; i++) {
        CounterItem obj;
        obj.show();
    }
    cout << "Total objects created: " << CounterItem::getTotal() << "\n";
    return 0;
}
```
```stdin
3
```

### Code | Lab: Static members counting live students
Write a C++ program to demonstrate the use of static data members and static member functions to track the number of current students.

```cpp
#include <iostream>
#include <string>
using namespace std;

class Student {
    int rollNo;
    string name;
    static int count;

public:
    Student(int r, string n) : rollNo(r), name(n) {
        count++;
    }

    ~Student() {
        count--;
    }

    void display() {
        cout << "Roll no." << rollNo << " : " << name << endl;
    }

    static int getCount() {
        return count;
    }
};

int Student::count = 0;

int main() {
    Student s1(1, "Ravi");
    Student s2(2, "Meera");

    s1.display();
    s2.display();
    cout << "Students: " << Student::getCount() << endl;

    {
        Student s3(3, "Kabir");
        s3.display();
        cout << "Students: " << Student::getCount() << endl;
    }

    cout << "Left the Kabir block." << endl;

    cout << "Students: " << Student::getCount() << endl;
    return 0;
}
```

### Code | Lab: Shopping cart with static total and switch menu
Write a C++ program to implement a Shopping Cart system using classes, static variables, and switch cases.

```cpp
#include <iostream>
#include <string>
using namespace std;

class Item {
    int itemCode;
    string name;
    float price;
    int cartQty;

public:
    static float totalPrice;

    void addItem() {
        cout << "Enter item code, name, and price: ";
        cin >> itemCode >> name >> price;
        cartQty = 0;
    }

    void addToCart(int qty) {
        cartQty += qty;
        totalPrice += price * qty;
    }

    void removeFromCart(int qty) {
        if (qty > cartQty) qty = cartQty;
        totalPrice -= price * qty;
        cartQty -= qty;
    }

    void showItem() {
        if (cartQty > 0) {
            cout << itemCode << "\t" << name << "\t" << price << "\t" << cartQty << "\t" << price * cartQty << "\n";
        }
    }

    void clear() {
        totalPrice -= price * cartQty;
        cartQty = 0;
    }

    int getCode() {
        return itemCode;
    }

    static void showBill() {
        cout << "Total Bill: " << totalPrice << "\n";
    }

    static void clearBill() {
        totalPrice = 0;
    }
};

float Item::totalPrice = 0;

int main() {
    Item items[50];
    int count = 0;
    int choice;

    do {
        cout << "\n0. Initialise cart\n1. Add Item\n2. Remove Item\n3. Show Bill\n4. Clear Cart\n5. Exit\nEnter choice: ";
        cin >> choice;

        switch (choice) {
            case 0:
                for (int i = 0; i < count; i++) {
                    items[i].clear();
                }
                Item::clearBill();
                count = 0;
                cout << "Cart initialised.\n";
                break;

            case 1: {
                int qty;
                items[count].addItem();
                cout << "Enter quantity: ";
                cin >> qty;
                items[count].addToCart(qty);
                count++;
                break;
            }

            case 2: {
                int code, qty;
                cout << "Enter item code to remove: ";
                cin >> code;
                bool found = false;
                for (int i = 0; i < count; i++) {
                    if (items[i].getCode() == code) {
                        cout << "Enter quantity to remove: ";
                        cin >> qty;
                        items[i].removeFromCart(qty);
                        found = true;
                        break;
                    }
                }
                if (!found) cout << "Item not found in cart.\n";
                break;
            }

            case 3:
                cout << "Code\tName\tPrice\tQty\tTotal\n";
                for (int i = 0; i < count; i++) {
                    items[i].showItem();
                }
                Item::showBill();
                break;

            case 4:
                for (int i = 0; i < count; i++) {
                    items[i].clear();
                }
                Item::clearBill();
                count = 0;
                cout << "Cart cleared.\n";
                break;

            case 5:
                break;

            default:
                cout << "Invalid choice.\n";
        }
    } while (choice != 5);

    return 0;
}
```
```stdin
1
11 Pen 10 3
1
12 Book 50 2
3
2
11
1
3
5
```

### Videos
- QcLI2zGVYFo | Static Data Members & Methods in C++ OOPS · C++ Tutorials for Beginners #24 | CodeWithHarry
- 1QTZeeDL0bc | Static Data Members in C++ & Static Member Functions in C++·C++ programming tutorials for Beginners | Simple Snippets
- qXmy-z4_1gg | Static Members & Static Functions · C++ Programming | Gate Smashers

## t-objects-passing | Passing, Returning & Assigning Objects | sims:
Objects in C++ behave like first-class variables: you can pass them to functions, return them from functions, assign one object to another, and link objects together via pointers.

### Passing Objects to Functions
1. **Pass by value** (`Complex add(Complex c)`): A copy of the argument is created; changes inside the function do **not** affect the caller's object.
2. **Pass by reference / `const` reference** (`Complex add(const Complex& c)`): Avoids copying overhead; `const` prevents accidental modification.
3. **Pass by address** (`void update(Complex* p)`): Passes pointer to the object; members accessed with `->`.

### Returning Objects & Object Assignment
- A function can return an object (`Complex add(Complex c1, Complex c2)`), constructing a result object and returning it to the caller (`c3 = c1.add(c2);`).
- **Object assignment (`obj2 = obj1`)**: By default, the compiler performs memberwise copy of all non-static data members. (If a class holds raw dynamic pointers, a custom assignment operator `operator=` is needed to avoid shallow-copy bugs.)

### Linked Objects (Self-Referential Classes)
A class can contain a pointer to an object of its own type (`Node* next;`). Linking objects dynamically (`n1->next = n2;`) forms chains such as linked lists or linked package objects.

### Hinglish
Function mein object bhejna bilkul `int` bhejne jaisa hai—value se bhejoge toh copy jayegi, `&` (reference) se bhejoge toh asli object jayega aur fast bhi hoga. Aur agar class ke andar apni hi class ka pointer (`Node* next`) rakh do, toh ek object doosre object ka pata rakh ke chain (linked objects) bana leta hai!

### Exam answer
**Ways to Pass Objects:**
1. **By Value:** `void show(Complex c)` — creates a separate copy; original remains unchanged.
2. **By Reference:** `void show(const Complex& c)` — no copy overhead; safe with `const`.
3. **By Pointer:** `void show(Complex* c)` — passes memory address; uses `->`.

**Returning Objects:** A member or non-member function can compute a new object and return it by value (`return temp;`), allowing statements like `c3 = c1.sum(c2);`.

**Object Assignment:** `b = a;` copies all data members of `a` into `b` of the same class (memberwise copy by default).

**Diagram — Linked Objects:**
```text fig=oop-list
+------+------+     +------+------+     +------+------+
| id=1 | next |---->| id=2 | next |---->| id=3 | NULL |
+------+------+     +------+------+     +------+------+
```

### Code | Passing and returning Complex objects
```cpp
#include <iostream>
using namespace std;

class Complex {
private:
    double real, imag;
public:
    void read() {
        cin >> real >> imag;
    }
    Complex sum(const Complex& other) const {
        Complex temp;
        temp.real = real + other.real;
        temp.imag = imag + other.imag;
        return temp; // returning object
    }
    void display() const {
        cout << real << " + " << imag << "i\n";
    }
};

int main() {
    Complex c1, c2, c3, c4;
    cout << "Enter real and imag for c1: ";
    c1.read();
    cout << "Enter real and imag for c2: ";
    c2.read();

    c3 = c1.sum(c2); // object passed by ref, returned by value
    c4 = c3;         // object assignment
    cout << "Sum = ";
    c4.display();
    return 0;
}
```
```stdin
3.5 2.0
1.5 4.5
```

### Code | Lab: Add two Time objects (pass and return objects)
Create a class Time to store time in hours and minutes and a function to add two Time objects.

```cpp
#include <iostream>
using namespace std;

class Time {
    int hours, minutes;

public:
    Time(int h = 0, int m = 0) : hours(h), minutes(m) {}

    void getTime() {
        cout << "Enter hours and minutes: ";
        cin >> hours >> minutes;
    }

    Time sum(Time t2) {
        Time t;
        t.minutes = minutes + t2.minutes;
        t.hours = hours + t2.hours + t.minutes / 60;
        t.minutes %= 60;
        return t;
    }

    void display() {
        cout << hours << " hrs " << minutes << " mins\n";
    }
};

int main() {
    Time t1, t2, t3;
    t1.getTime();
    t2.getTime();

    t3 = t1.sum(t2);

    cout << "Time 1: ";
    t1.display();
    cout << "Time 2: ";
    t2.display();
    cout << "Sum: ";
    t3.display();

    return 0;
}
```
```stdin
2 45
1 30
```

### Videos
- aKnc1A5NOKo | Array of Objects & Passing Objects as Function Arguments in C++ · C++ Tutorials for Beginners #25 | CodeWithHarry
- TOG6xCEJU3M | Lec-42: Introduction to Classes & Objects in C++ Programming · OOPS Concept in Easiest Way | Gate Smashers
- p8X6XuS3QoM | C++ Passing and Returning Objects from Functions in Hindi | Easy Engineering Classes

## t-friend | Friend Functions & Friend Classes | sims:
Normally, non-member functions cannot access `private` or `protected` data of a class. A **`friend`** declaration grants a specific external function or another entire class privileged access to private/protected members.

### Friend Function
Declared inside the class with the `friend` keyword (e.g., `friend int addValues(A, B);`), and defined outside **without** `friend` and **without** `ClassName::`.
- **Special Properties of Friend Functions**:
  1. Not in the scope of the class where it is declared `friend`.
  2. Cannot be called using an object and dot operator (`obj.func()` is invalid); called like a normal function (`func(obj)`).
  3. Usually takes objects as arguments to access their members (`obj.x`).
  4. Can be declared in either `public` or `private` section with identical effect.
  5. Useful for **bridging two unrelated classes** (e.g., adding distances in meters/cm and feet/inches) and for **operator overloading** (`<<`, `>>`, `5 + obj`).

### Friend Class
Writing `friend class Auditor;` inside `Account` lets **every** member function of `Auditor` access `Account`'s private members.
- **Friendship is NOT mutual**: `A` befriending `B` does not make `A` a friend of `B`.
- **Friendship is NOT inherited** and **NOT transitive** (friend of a friend is not a friend).
- **Merits**: Cleanly bridges tightly coupled classes; enables symmetric binary/stream operator overloading.
- **Demerits**: Weakens encapsulation/data hiding and increases coupling between classes.

### Hinglish
`friend` ka matlab hai ghar ki chabi kisi khaas dost ko dena—bahar ka banda hoke bhi `private` members dekh sakta hai. Dhyan rakhna: dosti ek-tarfa hoti hai (agar `A` ne `B` ko friend banaya toh `B` ne `A` ko nahi banaya), aur dosti bacchon ko virasat (inheritance) mein nahi milti!

### Exam answer
**Friend Function:** A non-member function granted access to `private` and `protected` members of a class by declaring its prototype inside the class preceded by `friend`.

**Special Properties:**
1. Not in the scope of the class; defined without `ClassName::`.
2. Invoked like a normal function without an object (`add(obj1, obj2)`).
3. Accesses members using object names (`obj.member`).
4. Placement (`public` or `private`) does not matter.
5. Not symmetric, not transitive, and not inherited.

**Friend Class:** When class `B` is declared `friend class B;` inside class `A`, all member functions of `B` can access `A`'s private data.

| Merits of Friend | Demerits of Friend |
|---|---|
| Bridges two distinct classes cleanly | Weakens data hiding / encapsulation |
| Essential for overloading `<<`, `>>`, `k + obj` | Increases coupling; harder to maintain |

### Code | Friend function and friend class
```cpp
#include <iostream>
using namespace std;

class BoxB; // forward declaration

class BoxA {
private:
    int valA;
public:
    BoxA(int v) : valA(v) {}
    friend int totalSum(const BoxA& a, const BoxB& b);
    friend class Inspector; // friend class
};

class BoxB {
private:
    int valB;
public:
    BoxB(int v) : valB(v) {}
    friend int totalSum(const BoxA& a, const BoxB& b);
};

int totalSum(const BoxA& a, const BoxB& b) {
    return a.valA + b.valB; // accesses private members of both
}

class Inspector {
public:
    void peek(const BoxA& a) {
        cout << "Inspector sees BoxA::valA = " << a.valA << "\n";
    }
};

int main() {
    int x, y;
    cout << "Enter values for BoxA and BoxB: ";
    cin >> x >> y;
    BoxA a(x);
    BoxB b(y);
    cout << "Total via friend function = " << totalSum(a, b) << "\n";
    Inspector ins;
    ins.peek(a);
    return 0;
}
```
```stdin
15 25
```

### Code | Lab: USD vs INR with a friend function
Write a C++ program with USD and INR classes to find the greater currency value using a friend function (1 USD = 95 INR).

```cpp
#include <iostream>
using namespace std;

class INR;

class USD {
    float amount;

public:
    USD(float a = 0) : amount(a) {}

    void display() {
        cout << "$" << amount << endl;
    }

    friend void findMax(USD, INR);
};

class INR {
    float amount;

public:
    INR(float a = 0) : amount(a) {}

    void display() {
        cout << "Rs. " << amount << endl;
    }

    friend void findMax(USD, INR);
};

void findMax(USD u, INR i) {
    float usdInInr = u.amount * 95;
    if (usdInInr > i.amount) {
        cout << "$" << u.amount << " is greater than Rs. " << i.amount << endl;
    } else if (i.amount > usdInInr) {
        cout << "Rs. " << i.amount << " is greater than $" << u.amount << endl;
    } else {
        cout << "Both amounts are equal" << endl;
    }
}

int main() {
    USD u(50);
    INR i(4500);

    findMax(u, i);
    return 0;
}
```

### Videos
- HK6gnkQIgqI | Friend Functions in C++ · C++ Tutorials for Beginners #26 | CodeWithHarry
- HqnVgvBR4pA | Friend Functions in C++ Programming · Object Oriented Programming in C++ | Simple Snippets
- lcrZvDoYaj8 | Lec-44: Friend Function/Class in C++ Explained with Examples · OOPs Concepts | Gate Smashers

# Unit 2 | Arrays, Pointers, References, Dynamic Allocation & Constructors

## t-arrays-pointers | Arrays of Objects, Object Pointers, this & Member Pointers | sims:
C++ extends C pointers and arrays to work seamlessly with classes and objects, adding strict type checking, the implicit `this` pointer, and pointers to class members.

### Array of Objects & Object Pointers
- **Array of objects**: `Student s[3];` creates 3 contiguous `Student` objects (calling default constructor 3 times).
- **Pointer to object**: `Student* ptr = &s[0];` accesses members via arrow operator `ptr->display()` (or `(*ptr).display()`). Pointer arithmetic `ptr++` advances by `sizeof(Student)`.
- **Type checking**: C++ does not allow assigning `int*` to `double*` or unrelated object pointers without explicit casts (`void*` requires cast back to typed pointer).
- **Pointer to derived types**: A base-class pointer `Base* bp = &derivedObj;` can point to a derived object (upcasting), but can only call base members unless virtual functions or a cast are used.

### The `this` Pointer
Every non-static member function receives an implicit hidden pointer named **`this`**, holding the address of the invoking object (`ClassName* const this`).
- **Uses**:
  1. Disambiguating local/parameter names from data members (`this->marks = marks;`).
  2. Returning the current object by reference (`return *this;`) for method chaining or assignment operators.
  3. Passing the current object's address or comparing objects (`if (other.marks > this->marks)`).

### Pointers to Class Members
Unlike ordinary pointers, a pointer-to-member stores an **offset** inside a class rather than a raw memory address:
- Data member pointer: `int Box::*pData = &Box::x;` → used as `obj.*pData` or `ptr->*pData`.
- Member function pointer: `void (Box::*pFn)(int) = &Box::set;` → called as `(obj.*pFn)(10)` or `(ptr->*pFn)(10)`.

### Hinglish
`this` pointer har non-static function ke saath chupke se aata hai aur bolta hai "main woh object hoon jisne yeh function call kiya!" Jab parameter aur member ka naam same ho (`this->x = x`), ya `*this` return karna ho, tab `this` kaam aata hai. Pointer-to-member mein `::*`, `.*`, aur `->*` operators lagte hain kyunki woh class ke andar ka offset batata hai.

### Exam answer
**1. Array of Objects & Object Pointer:**
- `Student arr[10];` allocates 10 objects sequentially.
- `Student* p = arr;` accesses members using `p->show()`, and `p + i` points to `arr[i]`.

**2. `this` Pointer:** An implicit constant pointer passed to every non-static member function pointing to the calling object.
- Type inside `class X`: `X* const this`.
- Uses: resolve name clashes (`this->x = x;`), return `*this` for chaining, compare `*this` with another object. (Not available in `static` functions.)

**3. Pointer to Class Members:**
```cpp
int Box::*dp = &Box::val;         // pointer to data member
void (Box::*fp)() = &Box::show;   // pointer to member function
// Usage: obj.*dp , ptr->*dp , (obj.*fp)() , (ptr->*fp)()
```

### Code | Array of objects and this pointer
```cpp
#include <iostream>
#include <string>
using namespace std;

class Student {
private:
    string name;
    int marks;
public:
    void setData(string name, int marks) {
        this->name = name;   // disambiguate parameter vs member
        this->marks = marks;
    }
    const Student& higher(const Student& other) const {
        return (other.marks > this->marks) ? other : *this;
    }
    void show() const {
        cout << name << " (" << marks << ")\n";
    }
};

int main() {
    Student s[3]; // array of objects
    Student* ptr = s; // pointer to object array
    cout << "Enter name and marks for 3 students:\n";
    for (int i = 0; i < 3; i++) {
        string n;
        int m;
        cin >> n >> m;
        (ptr + i)->setData(n, m);
    }
    const Student* top = &s[0];
    for (int i = 1; i < 3; i++) {
        top = &top->higher(s[i]);
    }
    cout << "Top scorer: ";
    top->show();
    return 0;
}
```
```stdin
Asha 82
Rohan 94
Meera 88
```

### Code | Pointer to class members and array of pointers
```cpp
#include <iostream>
using namespace std;

class NumberBox {
public:
    int val;
    void setVal(int v) { val = v; }
};

int main() {
    int NumberBox::*pData = &NumberBox::val;
    void (NumberBox::*pFunc)(int) = &NumberBox::setVal;

    NumberBox box;
    (box.*pFunc)(99);
    cout << "Via pointer-to-member: " << box.*pData << "\n";

    int a[4];
    int* ptrArr[4]; // array of pointers
    cout << "Enter 4 integers to sort via array of pointers: ";
    for (int i = 0; i < 4; i++) {
        cin >> a[i];
        ptrArr[i] = &a[i];
    }
    for (int i = 0; i < 3; i++) {
        for (int j = i + 1; j < 4; j++) {
            if (*ptrArr[i] > *ptrArr[j]) {
                int* tmp = ptrArr[i];
                ptrArr[i] = ptrArr[j];
                ptrArr[j] = tmp;
            }
        }
    }
    cout << "Sorted via pointers: ";
    for (int i = 0; i < 4; i++) cout << *ptrArr[i] << " ";
    cout << "\n";
    return 0;
}
```
```stdin
40 12 35 8
```

### Code | Lab: Older person using the this pointer
Write a C++ program to compare two persons by age and return the older person using the 'this' pointer.

```cpp
#include <iostream>
#include <string>
using namespace std;

class Person {
    string name;
    int age;

public:
    Person(string name, int age) {
        this->name = name;
        this->age = age;
    }

    Person& older(Person& p) {
        if (p.age > this->age) return p;
        return *this;
    }

    void display() {
        cout << name << " (" << age << ")\n";
    }
};

int main() {
    Person p1("Alice", 21), p2("Bob", 25);
    Person res = p1.older(p2);
    cout << "Older: ";
    res.display();
    return 0;
}
```

### Videos
- DTxHyVn0ODg | POINTERS in C++ | The Cherno
- h-HBipu_1P0 | Introduction to pointers in C/C++ | mycodeschool
- aKnc1A5NOKo | Array of Objects & Passing Objects as Function Arguments in C++ · C++ Tutorials for Beginners #25 | CodeWithHarry
- ecePzBvAMKg | Lec-31: Understanding Pointers in C++ Programming · Step-by-Step Guide with Examples | Gate Smashers

## t-references | References (Parameters, Return & Independent) | sims:
A **reference variable** is an **alias** (alternate name) for an already existing variable. Declared using `&` in a declaration (`int& ref = x;`), it shares the exact same memory address as `x`.

### Types & Uses of References
1. **Independent Reference**: `int x = 10; int& r = x;` — changing `r` changes `x`. Must be initialized at declaration and cannot be rebound to another variable.
2. **Reference Parameter (Call by Reference)**: `void swapVal(int& a, int& b)` — modifies the caller's actual arguments directly without pointer syntax (`*`, `&` at call site).
3. **Passing References to Objects**: `void print(const Student& s)` — avoids expensive object copying while protecting `s` via `const`.
4. **Return by Reference**: `int& maxRef(int& a, int& b)` — returns an lvalue reference, so a function call can even appear on the **left-hand side** of `=` (`maxRef(x, y) = 100;`). **Never** return a reference to a local variable that dies when the function exits!

### Reference vs Pointer
| Property | Reference (`int&`) | Pointer (`int*`) |
|---|---|---|
| Initialization | Mandatory at declaration | Optional |
| Reassignment | Cannot refer to another target | Can point elsewhere anytime |
| Null value | Cannot be `NULL`/`nullptr` | Can be `nullptr` |
| Dereferencing | Implicit (automatic) | Explicit (`*p`) |

### Hinglish
Reference matlab kisi variable ka ghar ka nickname (alias)—`int& ref = x;` ke baad `ref` aur `x` ek hi memory box ke do naam hain. Isko bina initialize kiye nahi chhod sakte, aur ek baar kisi se jud gaya toh kisi aur ko point nahi kar sakta. Return by reference se function call ko `=` ke left side pe bhi likh sakte ho!

### Exam answer
**Definition:** A reference variable provides an alias (alternative name) for a previously defined variable, sharing the same memory location.

**Forms & Uses:**
1. **Independent Reference:** `int x = 5; int& r = x;` (`&r == &x`).
2. **Call by Reference:** `void swapNum(int& a, int& b)` allows functions to modify caller variables cleanly without pointers.
3. **Passing Object References:** `const ClassName&` avoids copying large objects.
4. **Return by Reference:** Returning `T&` returns an lvalue, allowing `func(a, b) = 0;`. (Must return a variable with lifetime beyond the function, never a local variable.)

**Rules:** Must be initialized when declared; cannot be `nullptr`; cannot be reseated to another variable.

### Code | Call by reference and return by reference
```cpp
#include <iostream>
using namespace std;

void swapValues(int& a, int& b) { // reference parameters
    int temp = a;
    a = b;
    b = temp;
}

int& pickLarger(int& a, int& b) { // return by reference
    return (a > b) ? a : b;
}

int main() {
    int x, y;
    cout << "Enter two integers x and y: ";
    cin >> x >> y;

    int& aliasX = x; // independent reference
    cout << "Independent reference aliasX = " << aliasX << "\n";

    swapValues(x, y);
    cout << "After swap: x = " << x << ", y = " << y << "\n";

    pickLarger(x, y) = 999; // function call on LHS of assignment
    cout << "After setting larger to 999: x = " << x << ", y = " << y << "\n";
    return 0;
}
```
```stdin
12 30
```

### Code | Practice: Independent reference, call and return by reference
```cpp
#include <iostream>

class BaseClass {
public:
    virtual void displayType() { std::cout << "This is the Base Class layout." << std::endl; }
};

class DerivedClass : public BaseClass {
public:
    void displayType() override { std::cout << "This is the Derived Class layout." << std::endl; }
};

class Counter {
public:
    int count = 0;
};

// 1. Reference Parameter / Call by Reference
// Avoids copying overhead; manipulates the target original data element directly.
void incrementValue(int& valueRef) {
    valueRef++;
}

// 2. Passing References to Objects
void resetCounter(Counter& cRef) {
    cRef.count = 0; // Updates the target object variable directly
}

// 3. Return by Reference
// Returns an actual alias back. Allows the function call expression to exist on the LEFT side of "="!
int& globalArrayLookup(int index, int* sourceArray) {
    return sourceArray[index]; 
}

int main() {
    std::cout << "=== TOPIC: REFERENCES & POINTERS ===" << std::endl;

    // 4. Independent Reference
    // Must be bound directly to an existing variable upon declaration. Cannot be NULL or re-assigned.
    int primaryData = 10;
    int& independentRef = primaryData; 
    independentRef = 50; // Alters primaryData directly
    std::cout << "Independent Reference Value Update: " << primaryData << std::endl;

    // Call by Reference Check
    int targetNum = 5;
    incrementValue(targetNum);
    std::cout << "Value post call-by-reference function: " << targetNum << std::endl;

    // Return by Reference Assignment Check
    int grades[3] = {70, 80, 90};
    globalArrayLookup(1, grades) = 99; // Overwrites the element at index 1 directly!
    std::cout << "Modified array element via Return-by-Reference: " << grades[1] << std::endl;

    // 5. Type Checking C++ Pointers
    int numericalVal = 100;
    int* pInt = &numericalVal;
    // double* pDouble = pInt; // COMPILER ERROR: C++ enforces strict static data type pointer rules.

    // 6. Pointer to Derived Types
    std::cout << "\n--- Polymorphic Base Pointer Execution ---" << std::endl;
    BaseClass* polymorphismPtr;
    DerivedClass derivedObj;
    polymorphismPtr = &derivedObj; // Completely valid context rule: Base pointer targets Derived object
    polymorphismPtr->displayType(); // Executes derived method implementation due to virtual keyword behavior

    return 0;
}
```

### Videos
- a7Wim2t053E | C++ Reference Variables & Typecasting · C++ Tutorials for Beginners #7 | CodeWithHarry
- IzoFn3dfsPA | REFERENCES in C++ | The Cherno
- gjfCkm5sjkE | Lec-32: Call by Value & Call by Reference · C++ programming for beginners | Gate Smashers

## t-dynamic-mem | Dynamic Memory Allocation (`new`, `delete` & Smart Pointers) | sims:
Dynamic Memory Allocation (DMA) allocates memory at **runtime** on the **heap** (free store), rather than fixed compile-time stack/static sizes.

### `new` and `delete` Operators
- **Single variable**: `int* p = new int;` or initialized `int* p = new int(25);` → freed with `delete p;`.
- **Dynamic array**: `int* arr = new int[n];` → freed with `delete[] arr;` (brackets mandatory!).
- **Dynamic object**: `Student* s = new Student("Asha", 90);` calls the constructor; `delete s;` calls the destructor before freeing memory. (Unlike C's `malloc`/`free`, `new`/`delete` invoke constructors/destructors and return typed pointers without `sizeof` or casting.)

### Hazards of Dynamic Memory Allocation
1. **Memory Leak**: Forgetting `delete` / `delete[]` leaves unreachable heap memory allocated.
2. **Dangling Pointer**: Using a pointer after `delete p;` (mitigate by setting `p = nullptr;`).
3. **Double Free**: Calling `delete p;` twice on the same address causes undefined behavior/crash.
4. **Mismatched `delete`**: Using `delete arr;` instead of `delete[] arr;`.

### Smart Pointers vs Raw Pointers (C++11+)
To prevent leaks automatically using RAII (Resource Acquisition Is Initialization), `<memory>` provides **smart pointers** that auto-delete when out of scope:
- `std::unique_ptr<T>`: Sole ownership (non-copyable, movable).
- `std::shared_ptr<T>`: Reference-counted shared ownership; freed when the last owner dies.
- `std::weak_ptr<T>`: Non-owning observer that breaks `shared_ptr` reference cycles.

### Hinglish
Stack ki memory function khatam hote hi chali jaati hai, par `new` se heap pe memory milti hai jo tab tak rehti hai jab tak tum `delete` na karo. Agar `delete` bhool gaye toh **memory leak**, aur `delete` ke baad bhi pointer use kiya toh **dangling pointer**! Array ke liye `delete[]` lagana mat bhoolna. Smart pointers (`unique_ptr`) khud hi `delete` kar dete hain.

### Exam answer
**Dynamic Memory Allocation:** Allocating and releasing heap memory during program execution using C++ operators `new` and `delete`.

**Syntax:**
- Single object/variable: `T* p = new T(args);` ... `delete p; p = nullptr;`
- Array: `T* a = new T[n];` ... `delete[] a; a = nullptr;`

**`new` vs `malloc()`:** `new` is a type-safe operator that computes size automatically and calls the **constructor** (`delete` calls the **destructor**); `malloc()` is a C library function returning `void*` with no constructor call.

**Hazards of Raw DMA:**
1. **Memory leak** (missing `delete`).
2. **Dangling pointer** (dereferencing freed memory).
3. **Double deletion** (undefined behavior).
4. **Allocation failure** (`bad_alloc` exception if heap exhausted).

**Smart Pointers (`<memory>`):** Wrapper objects (`unique_ptr`, `shared_ptr`, `weak_ptr`) that manage heap lifetime automatically via RAII, eliminating manual `delete` and leaks.

### Code | Dynamic object & array allocation with new/delete
```cpp
#include <iostream>
#include <memory>
using namespace std;

class Item {
    int code;
public:
    Item(int c = 0) : code(c) { cout << "Item(" << code << ") created\n"; }
    ~Item() { cout << "Item(" << code << ") destroyed\n"; }
    void show() const { cout << "Code = " << code << "\n"; }
};

int main() {
    int n;
    cout << "Enter array size: ";
    cin >> n;

    int* arr = new int[n]; // dynamic array
    cout << "Enter " << n << " numbers: ";
    int sum = 0;
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
        sum += arr[i];
    }
    cout << "Sum = " << sum << "\n";
    delete[] arr;
    arr = nullptr;

    Item* pObj = new Item(101); // dynamic object
    pObj->show();
    delete pObj;
    pObj = nullptr;

    unique_ptr<Item> smartObj = make_unique<Item>(202); // auto-deleted
    smartObj->show();
    return 0;
}
```
```stdin
4
10 20 30 40
```

### Code | Lab: new[] and delete[] for an array of Complex objects
Write a C++ program to demonstrate dynamic memory allocation using 'new' and 'delete' operators for an array of complex numbers.

```cpp
#include <iostream>
using namespace std;

class Complex {
    float real, imag;

public:
    void get() {
        cin >> real >> imag;
    }

    void display() {
        cout << real << " + " << imag << "i\n";
    }
};

int main() {
    int n;
    cout << "Enter number of elements: ";
    cin >> n;

    Complex* arr = new Complex[n];

    for (int i = 0; i < n; i++) {
        cout << "Enter real and imag for number " << i + 1 << ": ";
        arr[i].get();
    }

    cout << "\nComplex Numbers:\n";
    for (int i = 0; i < n; i++) {
        arr[i].display();
    }

    delete[] arr;
    return 0;
}
```
```stdin
3
1 2
3 4
5 6
```

### Videos
- 2Y0b9nFA9s8 | Revisiting Pointers: new and delete Keywords in CPP · C++ Tutorials for Beginners #50 | CodeWithHarry
- q6_lN-CQN2s | Lec-36: Static vs Dynamic Memory Allocation in C++ · Memory Management | Gate Smashers
- gVGnOsB1n_o | New and Delete Operators in C++ · Dynamic Memory Allocation · CPP Programming Video Tutorial | LearningLad

## t-constructors | Constructors (Default, Parameterized, Overloaded & Copy) | sims:
A **constructor** is a special member function with the **same name as the class** and **no return type** (not even `void`). It runs automatically whenever an object is instantiated to initialize its data members.

### Characteristics & Access Specifiers
- Normally declared `public`. (If `private`, objects cannot be instantiated from outside—used in Singleton/factory patterns.)
- Cannot be `virtual`, `static`, or `const`, and its address cannot be taken.

### Types of Constructors
1. **Default Constructor**: Takes zero parameters (`Box()`). If you define *no* constructors, the compiler synthesizes an implicit default constructor.
2. **Parameterized Constructor**: Accepts arguments (`Box(int l, int w)`) to initialize objects with specific values.
3. **Constructor with Default Arguments**: E.g., `Box(int l = 1, int w = 1)` — acts as both default and parameterized (careful not to define a separate `Box()` alongside it, which causes ambiguity).
4. **Multiple / Overloaded Constructors**: A class can define several constructors differing in parameter count or types.
5. **Copy Constructor**: `Box(const Box& other)` — initializes a **new** object from an existing object of the same class.
   - Takes a **const reference** (`const Box&`), NOT pass-by-value (pass-by-value would infinitely recurse trying to copy the argument!).
   - **When called implicitly**:
     1. Initializing an object from another: `Box b2 = b1;` or `Box b2(b1);`
     2. Passing an object **by value** to a function.
     3. Returning an object **by value** from a function (when not elided).

### Hinglish
Constructor class ka welcome gate hai—object bante hi khud chal jaata hai, naam class jaisa aur return type zero! Sabse zaroori trap: **Copy constructor mein argument `&` (reference) lena compulsory hai**, warna value se pass karne par copy banane ke liye phir copy constructor chalega aur infinite loop ho jayega!

### Exam answer
**Definition:** A constructor is a special member function having the same name as its class and no return type, invoked automatically when an object is created.

**Types of Constructors:**
1. **Default Constructor:** No parameters (`Sample()`).
2. **Parameterized Constructor:** Takes parameters (`Sample(int a, int b)`).
3. **Constructor with Default Arguments:** `Sample(int a = 0, int b = 0)`.
4. **Overloaded Constructors:** Multiple constructors with distinct parameter lists.
5. **Copy Constructor:** `Sample(const Sample& s)` creates a new object as a copy of `s`.

**When Copy Constructor is Invoked Implicitly:**
- `Sample s2 = s1;` or `Sample s2(s1);` (initialization, not assignment).
- Passing an object by value to a function.
- Returning a local object by value from a function.

### Code | All constructor types including copy constructor
```cpp
#include <iostream>
using namespace std;

class Box {
private:
    int len, wid;
public:
    Box() : len(1), wid(1) { // default constructor
        cout << "Default constructor\n";
    }
    Box(int side) : len(side), wid(side) { // overloaded 1-arg
        cout << "Square parameterized constructor\n";
    }
    Box(int l, int w, bool dummy) : len(l), wid(w) { // 3-arg or default arg demo
        (void)dummy;
        cout << "2D parameterized constructor\n";
    }
    Box(const Box& other) : len(other.len), wid(other.wid) { // copy constructor
        cout << "Copy constructor\n";
    }
    void show() const {
        cout << "Box(" << len << " x " << wid << "), Area = " << (len * wid) << "\n";
    }
};

void printCopy(Box b) { // triggers copy constructor (pass by value)
    b.show();
}

int main() {
    int s, l, w;
    cout << "Enter square side and rectangle l w: ";
    cin >> s >> l >> w;

    Box b1;                 // Default
    Box b2(s);              // Overloaded parameterized
    Box b3(l, w, true);     // Overloaded parameterized
    Box b4 = b3;            // Copy constructor
    printCopy(b2);          // Copy constructor on pass-by-value
    b1.show();
    b4.show();
    return 0;
}
```
```stdin
5 8 4
```

### Code | Lab: Default, parameterized and copy constructors
Write a C++ program to create a Complex class representing complex numbers. Demonstrate the use of default constructor, parameterized constructor and copy constructor

```cpp
#include <iostream>
using namespace std;

class Complex {
    float real, imag;
public:
    Complex() : real(0), imag(0) {
        cout << real << " + " << imag << "i : created by Default constructor\n";
    }

    Complex(float r, float i) : real(r), imag(i) {
        cout << real << " + " << imag << "i : created by Parameterized constructor\n";
    }

    Complex(const Complex& c) : real(c.real), imag(c.imag) {
        cout << real << " + " << imag << "i : created by Copy constructor\n";
    }
};

int main() {
    Complex c1;
    Complex c2(3, 4);
    Complex c3 = c2;
    return 0;
}
```

### Videos
- EEJUPXFKe8Q | Constructors In C++ · C++ Tutorials for Beginners #29 | CodeWithHarry
- aD6uxHWec-E | Lec-45: Constructors in OOPs 🙊 C++ with Examples· C++ programming for Beginners | Gate Smashers
- 6R-CFloUX0U | Constructor, destructor and Copy Constructor in C++ | Chai aur Code

## t-destructors | Destructors & Order of Constructor/Destructor Calls | sims:
A **destructor** is a special member function prefixed with a tilde (`~ClassName()`) that executes automatically when an object's lifetime ends, releasing resources such as dynamic memory (`delete[]`) or open file handles.

### Rules of Destructors
- Same name as class preceded by `~`.
- Takes **no arguments** and has **no return type**.
- **Cannot be overloaded** — a class has at most one destructor.
- Can be `virtual` (essential in polymorphic base classes).

### Order of Constructor and Destructor Calls
Destructors always run in the **exact reverse order** of construction (LIFO — Last Constructed, First Destroyed):
- **Local objects in a block**: Constructed top-to-bottom as declarations execute; destroyed bottom-to-top when `}` is reached.
- **Arrays of objects**: `A arr[3];` constructs `arr[0], arr[1], arr[2]`; destroys `arr[2], arr[1], arr[0]`.
- **`static` local objects**: Constructed once when control first reaches them; destroyed after `main()` ends.
- **Dynamic objects (`new`)**: Destroyed only when `delete` is explicitly called.

```text fig=oop-ctor
Construct: obj1 -> obj2 -> obj3
Destroy:   obj3 -> obj2 -> obj1   (Reverse / LIFO order)
```

### Hinglish
Constructor ghar banata hai, destructor `~Class()` ghar khali karte waqt safai (`delete[]`, file close) karta hai. Golden rule yaad rakho: **LIFO — jo object sabse baad mein bana, woh sabse pehle destroy hoga**, bilkul stack ki tarah! Aur destructor overload nahi hota—har class mein sirf ek hi hota hai.

### Exam answer
**Definition:** A destructor (`~ClassName()`) is a special member function invoked automatically when an object goes out of scope or is deleted via `delete`, used to free allocated resources.

**Properties:**
1. No arguments, no return type, cannot be overloaded.
2. Invoked automatically in **reverse order of construction** (LIFO).
3. Essential when a class allocates heap memory in its constructor to prevent memory leaks.

**Order of Calls:**
- Within a block `{ A a1; A a2; }`: constructs `a1`, then `a2`; destroys `a2`, then `a1`.
- For an array `A x[3]`: constructs `0 -> 1 -> 2`; destroys `2 -> 1 -> 0`.

### Code | Destructor and order of constructor/destructor calls
```cpp
#include <iostream>
using namespace std;

class Trace {
    int id;
    int* buf;
public:
    Trace(int i) : id(i) {
        buf = new int(i * 10);
        cout << "Constructing #" << id << "\n";
    }
    ~Trace() {
        cout << "Destroying #" << id << " (freeing " << *buf << ")\n";
        delete buf;
    }
};

int main() {
    int firstId;
    cout << "Enter starting ID: ";
    cin >> firstId;

    Trace t1(firstId);
    {
        Trace t2(firstId + 1);
        Trace t3(firstId + 2);
        cout << "Leaving inner block\n";
    }
    cout << "Back in main\n";
    return 0;
}
```
```stdin
1
```

### Code | Practice: Deep-copy constructor and destructor freeing memory
```cpp
#include <iostream>
#include <string>

class Student {
private:
    std::string name;
    int* grades; // Pointer for dynamic memory tracking inside the class

public:
    // 1. Introduction & Default Constructor
    // Access Specifier Note: Placed in 'public' so instantiation is permitted outside the class.
    Student() {
        name = "Unknown";
        grades = new int[3]{0, 0, 0}; // Initializing allocated memory
        std::cout << "[Default Constructor] Object created with no explicit values." << std::endl;
    }

    // 2. Parameterized Constructor
    Student(std::string studentName) {
        name = studentName;
        grades = new int[3]{90, 85, 95};
        std::cout << "[Parameterized Constructor] Object created for: " << name << std::endl;
    }

    // 3. Multiple Constructors / Constructor with Default Arguments
    // This handles both (int) and (int, string) signatures due to the default argument value.
    Student(int performanceScore, std::string category = "General") {
        name = "Assigned (" + category + ")";
        grades = new int[3]{performanceScore, performanceScore, performanceScore};
        std::cout << "[Default Arg Constructor] Category initialized to: " << category << std::endl;
    }

    // 4. Copy Constructor (CRITICAL EXAM TOPIC)
    // Must pass source by reference (const Student& source) to avoid infinite layout recursion!
    Student(const Student& source) {
        this->name = source.name + " (Copied Instance)";
        
        // DEEP COPY MECHANISM:
        // Allocating completely unique memory space instead of copying the raw address pointer.
        this->grades = new int[3];
        for (int i = 0; i < 3; i++) {
            this->grades[i] = source.grades[i]; // Copying actual values over
        }
        std::cout << "[Copy Constructor] Deep copy completed successfully." << std::endl;
    }

    // 5. Destructor
    // Automatically invoked when object leaves its scope block or 'delete' is called.
    ~Student() {
        delete[] grades; // Clean up the allocated heap array inside the object to avoid memory leaks
        std::cout << "[Destructor] Memory cleared out for " << name << "." << std::endl;
    }

    void showData() {
        std::cout << "Student Profile: " << name << " -> Grade 1: " << grades[0] << std::endl;
    }
};

int main() {
    std::cout << "=== TOPIC: CONSTRUCTORS & DESTRUCTORS ===" << std::endl;

    // Instantiation variations
    Student s1;                  // Default
    Student s2("Riya");         // Parameterized
    Student s3(92);              // Using default parameter rule ("General")
    
    std::cout << "\n--- Triggering Copy Constructor ---" << std::endl;
    Student s4 = s2;             // Invokes Copy Constructor
    
    s2.showData();
    s4.showData();

    std::cout << "\n--- Stack Cleanup Approaching ---" << std::endl;
    return 0;
}
```

### Videos
- rm4tGxWBkqs | Destructor in C++ in Hindi · C++ Tutorials for Beginners #35 | CodeWithHarry
- hAA8FBq2bA4 | Constructors & Destructors in C++ Programming · Object Oriented Programming Concepts | Simple Snippets
- D8cWquReFqw | Destructors in C++ | The Cherno

# Unit 3 | Overloading & Type Conversion

## t-func-overload | Function Overloading & Overload Resolution | sims:
**Function overloading** allows multiple functions in the same scope to share the same name while differing in their **parameter list** (number, types, or order of parameters). Return type alone **cannot** distinguish overloaded functions.

### Overload Resolution Steps (How the Compiler Picks a Unique Match)
When a call `f(arg)` is encountered, the C++ compiler searches candidate functions named `f` in four stages:
1. **Exact Match**: Argument types match parameter types directly (or via trivial conversions like `T` to `const T&`, array-to-pointer).
2. **Integral / Floating Promotion**: `char`/`short` → `int`; `float` → `double`.
3. **Standard Conversion**: `int` → `double`, `double` → `int`, derived pointer → base pointer.
4. **User-Defined Conversion**: Constructor or conversion operator (`operator T()`).
- If two candidates tie at the best stage, the compiler raises an **ambiguity error**. Default arguments can also create ambiguity (e.g., `f(int)` vs `f(int, int=0)` called as `f(5)`).

### Overloading Constructors & Address of an Overloaded Function
- Constructors are routinely overloaded (`Rect()`, `Rect(int)`, `Rect(int, int)`).
- To take the **address of an overloaded function**, the target function pointer must specify the exact parameter signature so the compiler knows which overload you want:
  `int (*fp)(int, int) = &area;`

### Hinglish
Function overloading matlab ek hi naam ke multiple functions—bas arguments alag hone chahiye, sirf return type badalne se overloading nahi hoti! Compiler pehle exact match dhoondhta hai, phir promotion (`char->int`, `float->double`), phir standard conversion. Agar do functions barabar match kar jayein toh compiler "ambiguous call" error de deta hai.

### Exam answer
**Definition:** Function overloading is compile-time polymorphism where multiple functions have the same name but different parameter lists (number, type, or sequence of parameters).

**Compiler Steps for Unique Match (Overload Resolution):**
1. **Exact Match:** Parameter types match arguments directly (including `const` / array decay).
2. **Type Promotion:** `char`/`short`/`bool` → `int`; `float` → `double`.
3. **Standard Conversion:** e.g., `int` → `double`, `int` → `long`.
4. **User-Defined Conversion:** Via single-arg constructors or conversion operators.
5. **Ambiguity Check:** If multiple overloads match equally well at the highest winning level, compilation fails with an ambiguity error.

**Address of Overloaded Function:** Resolved by the signature of the receiving function pointer: `double (*p)(double) = &area;`.

### Code | Function overloading and address of overloaded function
```cpp
#include <iostream>
using namespace std;

int area(int side) {
    return side * side;
}

int area(int l, int b) {
    return l * b;
}

double area(double radius) {
    return 3.14159 * radius * radius;
}

int main() {
    int s, l, b;
    double r;
    cout << "Enter square side, rect l b, and circle radius: ";
    cin >> s >> l >> b >> r;

    cout << "Square area: " << area(s) << "\n";
    cout << "Rectangle area: " << area(l, b) << "\n";

    double (*circlePtr)(double) = &area; // address of specific overload
    cout << "Circle area (via fn ptr): " << circlePtr(r) << "\n";
    return 0;
}
```
```stdin
4 6 3 2.0
```

### Code | Lab: Volume of cube, cylinder and cuboid
Write a C++ program to calculate the volume of different geometric shapes (Cube, Cylinder, and Cuboid) using function overloading.

```cpp
#include <iostream>
using namespace std;

float volume(float s) {
    return s * s * s;
}

float volume(float r, float h) {
    return 3.14 * r * r * h;
}

float volume(float l, float b, float h) {
    return l * b * h;
}

int main() {
    float s, r, h, l, b;
    cout << "Enter side of cube: ";
    cin >> s;
    cout << "Volume of cube: " << volume(s) << endl;

    cout << "Enter radius and height of cylinder: ";
    cin >> r >> h;
    cout << "Volume of cylinder: " << volume(r, h) << endl;

    cout << "Enter length, breadth and height of cuboid: ";
    cin >> l >> b >> h;
    cout << "Volume of cuboid: " << volume(l, b, h) << endl;

    return 0;
}
```
```stdin
3
2 5
2 3 4
```

### Videos
- 8qZb09suSHY | Function Overloading with Examples in C++ · C++ Tutorials for Beginners #19 | CodeWithHarry
- dh0mKAPFzlQ | Function Overloading in C++ Programming | Simple Snippets
- 7mqEAihxJks | Lec-55: Function overloading in C++ Programming · C++ programming for beginners · C++ by Varun sir | Gate Smashers

## t-op-unary-binary | Operator Overloading: Member Functions (Unary, Binary & Shorthand) | sims:
**Operator overloading** lets C++ operators (`+`, `++`, `==`, `+=`, etc.) work on user-defined classes by defining `operator@` functions. It gives syntactic convenience without inventing new operator symbols or changing precedence/arity.

### Operator Overloading Restrictions
1. **Operators that CANNOT be overloaded**:
   - Scope resolution (`::`)
   - Member selection (`.`)
   - Pointer-to-member selection (`.*`)
   - Ternary conditional (`?:`)
   - `sizeof`, `typeid`
2. Cannot change precedence, associativity, or number of operands.
3. Operators **`=`, `()`, `[]`, `->`** must be overloaded as **non-static member functions** (never `friend`s).

### Member Operator Functions
When overloaded as a member function, the left-hand (or sole) operand is passed implicitly via `this`:
- **Unary operator** takes **0 arguments**:
  - Prefix `++obj` → `Counter& operator++()` (increment first, return `*this`).
  - Postfix `obj++` → `Counter operator++(int)` (dummy `int` parameter distinguishes postfix; save old copy, increment `*this`, return old copy).
- **Binary operator** takes **1 argument**:
  - `c1 + c2` translates to `c1.operator+(c2)`.
  - `c1 == c2` returns `bool` comparing members.
- **Shorthand assignment (`+=`, `-=`)**: Modifies `*this` in place and returns `ClassName&` (`return *this;`).

### Hinglish
Member operator function mein ek operand `this` ke andar chhupa hota hai, isliye unary mein **0 argument** aur binary mein **1 argument** likhte hain! Prefix `++x` aur postfix `x++` mein farq karne ke liye postfix mein ek nakli `(int)` parameter daalte hain. Yaad rakhna: `::`, `.`, `.*`, `?:`, `sizeof` kabhi overload nahi ho sakte!

### Exam answer
**Definition:** Operator overloading defines custom meanings for built-in C++ operators when applied to class objects using `operator<op>`.

**Operators That Cannot Be Overloaded:** `::` (scope resolution), `.` (dot), `.*` (pointer-to-member), `?:` (ternary), `sizeof`, `typeid`.

**Member Operator Forms:**
| Operation | Call Equivalent | Member Signature |
|---|---|---|
| Prefix `++a` | `a.operator++()` | `T& operator++()` |
| Postfix `a++` | `a.operator++(0)` | `T operator++(int)` |
| Binary `a + b` | `a.operator+(b)` | `T operator+(const T&) const` |
| Shorthand `a += b` | `a.operator+=(b)` | `T& operator+=(const T&)` |

**Rules:** Precedence, associativity, and arity cannot change. At least one operand must be a user-defined type.

### Code | Unary prefix/postfix ++, binary + and +=
```cpp
#include <iostream>
using namespace std;

class Time {
    int hrs, mins;
    void normalize() {
        hrs += mins / 60;
        mins %= 60;
    }
public:
    Time(int h = 0, int m = 0) : hrs(h), mins(m) { normalize(); }

    Time& operator++() { // prefix ++t
        mins++;
        normalize();
        return *this;
    }
    Time operator++(int) { // postfix t++ (dummy int)
        Time old = *this;
        mins++;
        normalize();
        return old;
    }
    Time operator+(const Time& t) const { // binary +
        return Time(hrs + t.hrs, mins + t.mins);
    }
    Time& operator+=(const Time& t) { // shorthand +=
        hrs += t.hrs;
        mins += t.mins;
        normalize();
        return *this;
    }
    void show() const { cout << hrs << "h " << mins << "m\n"; }
};

int main() {
    int h1, m1, h2, m2;
    cout << "Enter t1 (h m) and t2 (h m): ";
    cin >> h1 >> m1 >> h2 >> m2;
    Time t1(h1, m1), t2(h2, m2);

    Time sum = t1 + t2;
    cout << "t1 + t2 = "; sum.show();
    ++t1;
    cout << "After ++t1: "; t1.show();
    Time prev = t2++;
    cout << "t2++ returned: "; prev.show();
    cout << "t2 now: "; t2.show();
    t1 += t2;
    cout << "After t1 += t2: "; t1.show();
    return 0;
}
```
```stdin
1 45 2 30
```

### Code | Lab: Unary minus, binary + and - for Complex
Write a C++ program to demonstrate operator overloading by overloading unary minus (-), binary addition (+), and binary subtraction (-) for a Complex class.

```cpp
#include <iostream>
using namespace std;

class Complex {
    float real, imag;

public:
    Complex(float r = 0, float i = 0) : real(r), imag(i) {}

    Complex operator-() {
        return Complex(-real, -imag);
    }

    Complex operator+(Complex c) {
        return Complex(real + c.real, imag + c.imag);
    }

    Complex operator-(Complex c) {
        return Complex(real - c.real, imag - c.imag);
    }

    void display() {
        cout << real << " + " << imag << "i\n";
    }
};

int main() {
    Complex c1(5, 3), c2(2, 4);

    cout << "c1: ";
    c1.display();
    cout << "c2: ";
    c2.display();

    Complex sum = c1 + c2;
    cout << "c1 + c2: ";
    sum.display();

    Complex diff = c1 - c2;
    cout << "c1 - c2: ";
    diff.display();

    Complex neg = -c1;
    cout << "-c1: ";
    neg.display();

    return 0;
}
```

### Code | Lab: Prefix and postfix ++ / -- for Page
Write a C++ program to overload unary increment (++) and decrement (--) operators in both prefix and postfix forms for a Page class.

```cpp
#include <iostream>
using namespace std;

class Page {
    int pageNo;

public:
    Page(int p = 1) : pageNo(p) {}

    Page& operator++() {
        ++pageNo;
        return *this;
    }

    Page operator++(int) {
        Page temp = *this;
        pageNo++;
        return temp;
    }

    Page& operator--() {
        --pageNo;
        return *this;
    }

    Page operator--(int) {
        Page temp = *this;
        pageNo--;
        return temp;
    }

    void display() {
        cout << "Page: " << pageNo << endl;
    }
};

int main() {
    Page p(10);

    ++p;
    cout << "Prefix ++: ";
    p.display();

    p++;
    cout << "Postfix ++: ";
    p.display();

    --p;
    cout << "Prefix --: ";
    p.display();

    p--;
    cout << "Postfix --: ";
    p.display();

    return 0;
}
```

### Videos
- BO2KagRMS3M | Operator Overloading in C++ Programming · C++ Programming for Beginners | Simple Snippets
- _SrCMbCsn2w | Lec-58: Operator overloading in C++ Programming · C++ programming for beginners · C++ by Varun sir | Gate Smashers
- cPfcLaP_DqA | Operator overloading in c++ · What is overloading in OOP · types of operator overloading in C++ | Learn Coding

## t-op-friend-special | Friend Operator Overloading, Special Operators & Type Conversion | sims:
Some operators **cannot** be written as member functions of your class because the left-hand operand is not an object of your class—for example, `cout << obj`, `cin >> obj`, or `5 + obj`.

### Member vs Non-Member (Friend) Operator Overloading
| Aspect | Member Function | Friend (Non-Member) Function |
|---|---|---|
| Arguments | Unary: 0, Binary: 1 (`this` is LHS) | Unary: 1, Binary: 2 |
| Left operand | Must be an object of the class | Can be a built-in type (`5 + obj`) or `ostream`/`istream` |
| Allowed for `=`, `[]`, `()`, `->` | **Yes (mandatory)** | **No (compiler error)** |

### Overloading `<<`, `>>` and Special Operators
- **Stream `<<` & `>>`**: Take `ostream&` / `istream&` as first parameter and return the stream reference for chaining (`cout << a << b;`).
- **Subscript `[]`**: Returns `T&` (`int& operator[](int i)`) so `arr[i] = 10;` works with bounds checking.
- **Function call `()`**: Turns an object into a *functor* (`int operator()(int x)`).
- **Arrow `->`**: Must return a raw pointer (or another object overloading `->`), commonly used in smart pointers.
- **Comma `,`**: Evaluates LHS, then returns RHS (`Obj operator,(const Obj& rhs)`).

### Type Conversions
1. **Basic → Class**: Single-argument constructor (`Meter(double m)`).
2. **Class → Basic**: Conversion operator `operator double() const { return meters; }` (no return type written before `operator`, no arguments).
3. **Class → Class**: Either constructor in destination class or `operator DestClass()` in source class.

### Hinglish
Jab `cout << obj` ya `10 + obj` likhna ho, toh left side pe `cout` ya `10` hai, tumhari class ka object nahi—isliye member function kaam nahi aayega, **friend operator** banana padega! Aur `[]`, `()`, `->`, `=` sirf member function hi ban sakte hain, friend kabhi nahi. Class ko `double` ya `int` mein badalne ke liye `operator int()` likhte hain (bina return type ke).

### Exam answer
**When Non-Member (Friend) Operator is Required:**
1. When the left operand is a built-in type (`10 + obj`) or standard stream (`cout << obj`, `cin >> obj`).
2. To allow implicit type conversions symmetrically on both operands.

**Special Operators (Member Only except `,`):**
- `operator[]`: Subscripting with bounds check.
- `operator()`: Function call (functor).
- `operator->`: Smart-pointer member access delegation.
- `operator,`: Custom sequencing.

**Type Conversion in C++:**
1. **Basic to Class:** Single-parameter constructor `Time(int totalMins)`.
2. **Class to Basic:** Member conversion function `operator int() const { return hrs * 60 + mins; }`.

### Code | Friend operator +, << and >> overloading
```cpp
#include <iostream>
using namespace std;

class Complex {
    double real, imag;
public:
    Complex(double r = 0, double i = 0) : real(r), imag(i) {}
    friend Complex operator+(double k, const Complex& c);
    friend istream& operator>>(istream& in, Complex& c);
    friend ostream& operator<<(ostream& out, const Complex& c);
};

Complex operator+(double k, const Complex& c) {
    return Complex(k + c.real, c.imag);
}

istream& operator>>(istream& in, Complex& c) {
    return in >> c.real >> c.imag;
}

ostream& operator<<(ostream& out, const Complex& c) {
    return out << c.real << " + " << c.imag << "i";
}

int main() {
    Complex c;
    double k;
    cout << "Enter complex (real imag) and scalar k: ";
    cin >> c >> k;
    cout << "c = " << c << "\n";
    cout << "k + c = " << (k + c) << "\n";
    return 0;
}
```
```stdin
2.5 4.0 10
```

### Code | Special operators [], (), -> and comma
```cpp
#include <iostream>
using namespace std;

struct Data {
    int value;
    void show() const { cout << "Data::value = " << value << "\n"; }
};

class SmartArray {
    int a[3];
    Data d;
public:
    SmartArray(int x = 0, int y = 0, int z = 0) {
        a[0] = x; a[1] = y; a[2] = z;
        d.value = x + y + z;
    }
    int& operator[](int idx) { return a[idx]; }          // []
    int operator()(int scale) const { return d.value * scale; } // ()
    Data* operator->() { return &d; }                     // ->
    SmartArray operator,(const SmartArray& rhs) const {   // ,
        return rhs;
    }
};

int main() {
    int x, y, z;
    cout << "Enter 3 integers: ";
    cin >> x >> y >> z;
    SmartArray s1(x, y, z), s2(1, 2, 3);
    s1[1] = 50;
    cout << "s1[1] = " << s1[1] << "\n";
    cout << "Functor s1(2) = " << s1(2) << "\n";
    s1->show();
    SmartArray s3 = (s1, s2);
    cout << "Comma result s3(1) = " << s3(1) << "\n";
    return 0;
}
```
```stdin
10 20 30
```

### Code | Class to basic and basic to class conversion
```cpp
#include <iostream>
using namespace std;

class Duration {
    int hrs, mins;
public:
    Duration(int totalMins = 0) { // basic int -> class Duration
        hrs = totalMins / 60;
        mins = totalMins % 60;
    }
    operator int() const { // class Duration -> basic int
        return hrs * 60 + mins;
    }
    void show() const { cout << hrs << " hr " << mins << " min\n"; }
};

int main() {
    int m;
    cout << "Enter total minutes: ";
    cin >> m;
    Duration d = m; // calls Duration(int)
    d.show();
    int backToMins = d; // calls operator int()
    cout << "Converted back to int minutes: " << backToMins << "\n";
    return 0;
}
```
```stdin
135
```

### Code | Lab: Overloading << and >> for Time
Write a C++ program to overload stream insertion (<<) and stream extraction (>>) operators to read and display user-defined Time objects.

```cpp
#include <iostream>
using namespace std;

class Time {
    int hours, minutes, seconds;

public:
    Time(int h = 0, int m = 0, int s = 0) : hours(h), minutes(m), seconds(s) {}

    friend istream& operator>>(istream& in, Time& t) {
        cout << "Enter hours, minutes, and seconds: ";
        in >> t.hours >> t.minutes >> t.seconds;
        return in;
    }

    friend ostream& operator<<(ostream& out, const Time& t) {
        out << t.hours << "h " << t.minutes << "m " << t.seconds << "s";
        return out;
    }
};

int main() {
    Time t;
    cin >> t;
    cout << "Time: " << t << endl;
    return 0;
}
```
```stdin
1 20 45
```

### Code | Lab: All three type conversions (Minutes and HoursMinutes)
Write a C++ program to demonstrate type conversions

```cpp
#include <iostream>
using namespace std;

class Minutes {
    int totalMins;

public:
    // Predefined to User-defined (via constructor)
    Minutes(int m = 0) : totalMins(m) {}

    // User-defined to Predefined (via operator overloading)
    operator int() { 
        return totalMins;
    }

    int getMins() {
        return totalMins;
    }

    void display() {
        cout << totalMins << " mins\n";
    }
};

class HoursMinutes {
    int hr, min;

public:
    HoursMinutes(int h = 0, int m = 0) : hr(h), min(m) {}

    // User-defined to User-defined (via constructor)
    HoursMinutes(Minutes m) {
        hr = m.getMins() / 60;
        min = m.getMins() % 60;
    }

    // User-defined to User-defined (via operator overloading)
    operator Minutes() {
        return Minutes(hr * 60 + min);
    }

    void display() {
        cout << hr << " hrs " << min << " mins\n";
    }
};

int main() {
    Minutes m1 = 135;
    cout << "Predefined to User-defined (Constructor): ";
    m1.display();

    int rawMins = m1;
    cout << "User-defined to Predefined (Operator): " << rawMins << endl;

    HoursMinutes hm1 = m1;
    cout << "User-defined to User-defined (Constructor): ";
    hm1.display();

    HoursMinutes hm2(2, 30);
    Minutes m2 = hm2;
    cout << "User-defined to User-defined (Operator): ";
    m2.display();

    return 0;
}
```

### Code | Lab: Subscript, function call and comma operators
Write a C++ program to overload the subscript, function call and comma operators

```cpp
#include <iostream>
#include <string>

using namespace std;

class Results {
    string name;
    int math, oops, dsa;
public:
    Results(
        string n = "",
        int m = 0,
        int o = 0,
        int d = 0
    ): name(n), math(m), oops(o), dsa(d) {}

    void operator()() {
        cout << name << " says hello!" << endl;
    }

    int operator[](int index) {
        switch (index) {
            case 0: return math;
            case 1: return oops;
            case 2: return dsa;
            default: return -1;
        }
    }

    int operator,(int index) {
        return (*this)[index];
    }
};

int main() {
    Results kabir("Kabir", 12, 13, 14);
    kabir();
    cout << "Kabir's marks in Math: " << kabir[0] << endl;
    cout << "Kabir's marks in OOPs: " << (kabir, 2) << endl;
}
```

### Videos
- BO2KagRMS3M | Operator Overloading in C++ Programming · C++ Programming for Beginners | Simple Snippets
- _SrCMbCsn2w | Lec-58: Operator overloading in C++ Programming · C++ programming for beginners · C++ by Varun sir | Gate Smashers
- N3qBlxMof94 | Binary Operator Overloading In C++ using Member Function and Friend Function | Sudhakar Atchala

# Unit 4 | Inheritance, Virtual Base Classes & Polymorphism

## t-inheritance-forms | Inheritance, Access Control & Forms of Inheritance | sims:
**Inheritance** enables a derived class to acquire data members and member functions of an existing base class, promoting code reuse and hierarchical modeling.

### Base Class Access Control & `protected`
- `private` members of a base class are **never** directly accessible in derived classes.
- `protected` members behave like `private` to the outside world, but **are accessible inside derived classes**.
- Inheritance visibility mode (`public`, `protected`, `private`, default `private` for `class`):

| Base Member | `public` Inheritance | `protected` Inheritance | `private` Inheritance |
|---|---|---|---|
| `public` | `public` | `protected` | `private` |
| `protected` | `protected` | `protected` | `private` |
| `private` | Not accessible | Not accessible | Not accessible |

- **Granting access**: If a base is inherited privately, a specific base member can be re-exposed in the derived class's `public` section using `using Base::member;` (e.g., `using Base::show;`).

### Five Forms of Inheritance
1. **Single**: `A → B` (one base, one derived).
2. **Multiple**: `A, B → C` (`class C : public A, public B`) — one derived inherits from multiple bases.
3. **Multilevel**: `A → B → C` (e.g., `Students → Test → Result`).
4. **Hierarchical**: `A → B` and `A → C` (multiple derived share one base).
5. **Hybrid**: Combination of two or more forms (e.g., `A → B, C → D`).

### Hinglish
`protected` matlab family secret—bahar waalon ke liye `private`, par bacchon (derived class) ke liye khula! Access table ka simple formula: inheritance mode ek ceiling (limit) ki tarah kaam karta hai—`public` mode sab as-is rakhta hai, `protected` mode `public` ko bhi `protected` bana deta hai, aur `private` mode sab kuch `private` bana deta hai!

### Exam answer
**Definition:** Inheritance is the mechanism by which one class (derived/child) acquires properties and behavior of another class (base/parent).

**Forms of Inheritance:**
```text fig=oop-inherit
1. Single:     A -> B        2. Multilevel: A -> B -> C
3. Multiple:   A, B -> C     4. Hierarchical: A -> B, A -> C
5. Hybrid:     A -> B, C -> D
```

**Access Control Summary:**
- `public` derivation preserves `public` and `protected` levels.
- `protected` derivation demotes `public` to `protected`.
- `private` derivation demotes both `public` and `protected` to `private`.
- `private` base members are never directly accessible by derived classes.

**Granting Access:** `using Base::member;` restores public visibility for a specific inherited member under private/protected inheritance.

### Code | Multilevel inheritance (Students-Test-Result)
```cpp
#include <iostream>
#include <string>
using namespace std;

class Students {
protected:
    int roll;
    string name;
public:
    void setStudent(int r, const string& n) { roll = r; name = n; }
};

class Test : public Students {
protected:
    int m1, m2;
public:
    void setMarks(int a, int b) { m1 = a; m2 = b; }
};

class Result : public Test {
public:
    void displayResult() const {
        int total = m1 + m2;
        cout << "Roll: " << roll << ", Name: " << name
             << ", Total: " << total << "/200\n";
    }
};

int main() {
    Result r;
    int roll, m1, m2;
    string name;
    cout << "Enter roll, name, marks1, marks2: ";
    cin >> roll >> name >> m1 >> m2;
    r.setStudent(roll, name);
    r.setMarks(m1, m2);
    r.displayResult();
    return 0;
}
```
```stdin
101 Ananya 86 92
```

### Code | Multiple, hierarchical and hybrid inheritance
```cpp
#include <iostream>
using namespace std;

class Person { // root for hierarchical/hybrid
protected:
    int id;
public:
    void setId(int i) { id = i; }
};

class Academic : public Person { // hierarchical branch 1
protected:
    int theory;
public:
    void setTheory(int t) { theory = t; }
};

class Sports { // second base for multiple/hybrid
protected:
    int bonus;
public:
    void setBonus(int b) { bonus = b; }
};

class Report : public Academic, public Sports { // multiple + hybrid
public:
    void print() const {
        cout << "ID: " << id << ", Final Score: " << (theory + bonus) << "\n";
    }
};

int main() {
    Report rep;
    int id, t, b;
    cout << "Enter ID, theory marks, sports bonus: ";
    cin >> id >> t >> b;
    rep.setId(id);
    rep.setTheory(t);
    rep.setBonus(b);
    rep.print();
    return 0;
}
```
```stdin
7 78 10
```

### Code | Lab: Protected inheritance, granting access, multiple inheritance and virtual base
Write a C++ program to demonstrate base class access control, protected members, protected inheritance, granting access, multiple inheritance, virtual base classes, and constructor/destructor execution order with parameter passing.

```cpp
#include <iostream>
#include <string>
using namespace std;

class Base {
protected:
    int prot = 20;
public:
    int pub = 30;
};

class ProtectedDerived : protected Base {
public:
    void show() {
        cout << "Protected Inheritance -> prot: " << prot << ", pub: " << pub << endl;
    }
};

class GrantDerived : private Base {
public:
    using Base::pub; // Granting access to inherited public member
};

class Person {
protected:
    string name;
public:
    Person(string n) : name(n) { cout << "Person constructor: " << name << endl; }
    ~Person() { cout << "Person destructor\n"; }
};

class Student : virtual public Person {
protected:
    int roll;
public:
    Student(string n, int r) : Person(n), roll(r) { cout << "Student constructor\n"; }
    ~Student() { cout << "Student destructor\n"; }
};

class Employee : virtual public Person {
protected:
    int empId;
public:
    Employee(string n, int id) : Person(n), empId(id) { cout << "Employee constructor\n"; }
    ~Employee() { cout << "Employee destructor\n"; }
};

class Intern : public Student, public Employee {
public:
    Intern(string n, int r, int id) : Person(n), Student(n, r), Employee(n, id) {
        cout << "Intern constructor\n";
    }
    void display() {
        cout << "Intern -> Name: " << name << ", Roll: " << roll << ", ID: " << empId << endl;
    }
    ~Intern() { cout << "Intern destructor\n"; }
};

int main() {
    ProtectedDerived d1;
    d1.show();

    GrantDerived d2;
    cout << "Granted Access -> pub: " << d2.pub << endl;

    cout << "\n--- Multiple Inheritance & Virtual Base Class ---\n";
    Intern intern("Arjun", 101, 501);
    intern.display();

    return 0;
}
```

### Videos
- RO1ZYW9NAzg | Inheritance & Its Different Types with Examples in C++ · C++ Tutorials for Beginners #36 | CodeWithHarry
- X8nYM8wdNRE | Inheritance in C++ | The Cherno
- ipd4SQY0Ehg | Lec-49: Inheritance in OOP Explained with Real-Life Examples · Must Watch for Beginners! | Gate Smashers

## t-inherit-order-vbc | Constructor/Destructor Order in Inheritance & Virtual Base Classes | sims:
When creating a derived object, base subobjects must be initialized before the derived part can safely use them.

### Order of Constructor and Destructor Execution
1. **Single / Multilevel (`A → B → C`)**:
   - **Constructors**: Base first, then derived (`A() → B() → C()`).
   - **Destructors**: Reverse order (`~C() → ~B() → ~A()`).
2. **Multiple Inheritance (`class C : public A, public B`)**:
   - **Constructors**: Base classes in **left-to-right declaration order** (`A() → B() → C()`), regardless of initializer list order!
   - **Destructors**: Reverse order (`~C() → ~B() → ~A()`).
3. **Passing Parameters to Base Constructors**:
   Use a member initializer list in the derived constructor:
   `Derived(int x, int y) : Base(x), dVal(y) { ... }`

### Virtual Base Classes (Solving the Diamond Problem)
In hybrid inheritance (`A → B`, `A → C`, and `B, C → D`), `D` inherits **two copies** of `A`'s members—one via `B` and one via `C`. Accessing `d.x` causes an **ambiguity error**.
- **Solution**: Declare `A` as a **`virtual` base class** in both intermediate classes:
  `class B : virtual public A {};` and `class C : virtual public A {};`
- The compiler generates only **one shared copy** of `A` inside `D`. Note that virtual base constructors execute **before** non-virtual base constructors, and the most-derived class (`D`) directly initializes the virtual base `A`.

```text fig=oop-diamond
      [ A ]  (virtual base -> 1 shared copy)
     /     \
  [ B ]   [ C ]
     \     /
      [ D ]
```

### Hinglish
Neeche se upar ghar nahi banta—pehle neev (`Base`) banti hai, phir manzil (`Derived`), isliye **Constructor: Base → Derived** aur **Destructor: Derived → Base**! Diamond problem mein agar `D` ko `B` aur `C` dono se `A` ki do copies mil jayein toh compiler confuse ho jaata hai—`virtual public A` lagane se poori family mein `A` ki sirf ek shared copy banti hai.

### Exam answer
**1. Constructor & Destructor Execution Order:**
- **Constructors:** Base class constructor runs **first**, then derived class (`Base -> Derived`). In multiple inheritance `class C : public A, public B`, order is `A -> B -> C` (left-to-right in class header).
- **Destructors:** Strictly reverse order (`Derived -> Base`).
- **Passing Arguments to Base:** `Derived(int a, int b) : Base(a) { ... }`.

**2. Virtual Base Class (Diamond Problem):**
- When a class `D` inherits from `B` and `C`, and both `B` and `C` inherit from `A`, `D` receives two duplicate subobjects of `A`, causing member-access ambiguity.
- Inheriting `A` as `virtual public A` in `B` and `C` forces the compiler to merge them into a **single shared instance** of `A` in `D`.
- Virtual base constructors execute before all non-virtual base constructors.

### Code | Constructor/destructor order and base parameter passing
```cpp
#include <iostream>
using namespace std;

class BaseA {
protected:
    int a;
public:
    BaseA(int x) : a(x) { cout << "BaseA(" << a << ") ctor\n"; }
    ~BaseA() { cout << "~BaseA dtor\n"; }
};

class BaseB {
protected:
    int b;
public:
    BaseB(int y) : b(y) { cout << "BaseB(" << b << ") ctor\n"; }
    ~BaseB() { cout << "~BaseB dtor\n"; }
};

class Derived : public BaseA, public BaseB {
    int c;
public:
    Derived(int x, int y, int z) : BaseA(x), BaseB(y), c(z) {
        cout << "Derived(" << c << ") ctor\n";
    }
    ~Derived() { cout << "~Derived dtor\n"; }
};

int main() {
    int x, y, z;
    cout << "Enter x y z: ";
    cin >> x >> y >> z;
    Derived d(x, y, z);
    return 0;
}
```
```stdin
10 20 30
```

### Code | Virtual base class resolving diamond ambiguity
```cpp
#include <iostream>
using namespace std;

class Person {
protected:
    int id;
public:
    Person(int i = 0) : id(i) {}
};

class Student : virtual public Person {
protected:
    int marks;
public:
    void setMarks(int m) { marks = m; }
};

class Athlete : virtual public Person {
protected:
    int score;
public:
    void setScore(int s) { score = s; }
};

class ScholarAthlete : public Student, public Athlete {
public:
    ScholarAthlete(int i, int m, int s) : Person(i) {
        setMarks(m);
        setScore(s);
    }
    void show() const {
        cout << "ID (single copy): " << id
             << ", Total = " << (marks + score) << "\n";
    }
};

int main() {
    int id, m, s;
    cout << "Enter id, marks, sports score: ";
    cin >> id >> m >> s;
    ScholarAthlete sa(id, m, s);
    sa.show();
    return 0;
}
```
```stdin
12 85 15
```

### Code | Practice: Constructor/destructor order and the diamond problem
```cpp
#include <iostream>

// ============================================================================
// CONSTRUCTOR / DESTRUCTOR ORDER & PARAMETER PASSING
// ============================================================================
class Mother {
protected:
    int houseNumber;
public:
    // Parameterized constructor
    Mother(int hn) : houseNumber(hn) {
        std::cout << "[Mother Constructor] Running." << std::endl;
    }
    ~Mother() {
        std::cout << "[Mother Destructor] Running." << std::endl;
    }
};

class Child : public Mother {
private:
    int age;
public:
    // Passing Parameters to Base Class Constructors using Member Initializer List
    Child(int hn, int a) : Mother(hn), age(a) {
        std::cout << "[Child Constructor] Running. Passed house number: " << this->houseNumber << std::endl;
    }
    ~Child() {
        std::cout << "[Child Destructor] Running." << std::endl;
    }
};

// ============================================================================
// VIRTUAL BASE CLASSES (THE DIAMOND PROBLEM)
// ============================================================================
class Grandparent {
public:
    int goldAmount = 500;
};

// CRITICAL EXAM SYNTAX: Use 'virtual public' to ensure only ONE copy of Grandparent is inherited.
class ParentA : virtual public Grandparent {};
class ParentB : virtual public Grandparent {};

class Grandchild : public ParentA, public ParentB {
public:
    void showGold() {
        // Without 'virtual', this line throws an AMBIGUITY COMPILER ERROR because
        // Grandchild would have two distinct copies of 'goldAmount' (one from ParentA, one from ParentB).
        std::cout << "Grandchild inherited " << goldAmount << " gold bars securely!" << std::endl;
    }
};


int main() {
    std::cout << "=== TOPIC: LIFECYCLES & VIRTUAL BASE CLASSES ===" << std::endl;

    std::cout << "\n--- Instantiating Child ---" << std::endl;
    {
        Child c(123, 15);
        // CRITICAL EXAM RULE: 
        // Constructors execute TOP-DOWN (Base first, then Derived).
        // Destructors execute BOTTOM-UP (Derived first, then Base).
    } // 'c' goes out of scope here, firing destructors

    std::cout << "\n--- Testing Diamond Problem Solution ---" << std::endl;
    Grandchild gc;
    gc.showGold(); 

    return 0;
}
```

### Videos
- kzMQpPX7TUY | Virtual Base Class in C++ · C++ Tutorials for Beginners #44 | CodeWithHarry
- fdSO5rsi_2k | Virtual Base Class in C++ | Neso Academy
- ejTzn_sxv-0 | Virtual Base Class In C++ ·· Multipath Inheritance In C++ | Sudhakar Atchala

## t-virtual-poly | Virtual Functions, Pure Virtual Functions & Binding | sims:
**Polymorphism** lets a single base-class pointer or reference (`Base* ptr`) invoke different derived-class implementations at runtime.

### Early (Static) vs Late (Dynamic) Binding
- **Early (Static) Binding**: The compiler resolves which function to call at **compile time** based on the pointer/variable's declared type (used for normal/non-virtual functions, overloaded functions). Faster, zero runtime overhead.
- **Late (Dynamic) Binding**: The function call is resolved at **runtime** based on the **actual object** pointed to, using the **`virtual`** keyword (via a hidden `vptr` pointing to the class's `vtable`).

### Virtual Functions & Function Overriding
- When a derived class redefines a base class's `virtual` function with the **same signature**, it **overrides** it.
- Calling via `Base* p = &derivedObj; p->draw();` invokes `Derived::draw()` rather than `Base::draw()`.
- Always give polymorphic base classes a **`virtual` destructor** (`virtual ~Base() {}`) so `delete basePtr` calls the derived destructor too.

### Pure Virtual Functions & Abstract Classes
- A **pure virtual function** has no body in the base class and uses `= 0`:
  `virtual double area() const = 0;`
- A class containing **at least one pure virtual function** is an **abstract class**:
  - Objects of an abstract class **cannot be instantiated** (though pointers/references `Shape*` are allowed).
  - Any concrete derived class **must override** all pure virtual functions, otherwise it remains abstract too.

### Hinglish
Bina `virtual` lagaye `Base* p = &derived` hamesha `Base` ka hi function chalata hai (early binding)—kyunki compiler sirf pointer ka type dekhta hai. Jaise hi `virtual` lagate ho, runtime par check hota hai ki pointer ke andar asli object kis class ka hai (late binding)! Aur agar `= 0` laga diya toh woh pure virtual function ban jaata hai, aur us class ka object nahi ban sakta (**abstract class**).

### Exam answer
**1. Early vs Late Binding:**
| Feature | Early (Static) Binding | Late (Dynamic) Binding |
|---|---|---|
| Resolution time | Compile time | Run time |
| Mechanism | Direct call / overloading | `virtual` keyword (`vptr`/`vtable`) |
| Basis | Pointer/reference static type | Actual dynamic object type |
| Speed vs Flexibility | Faster, rigid | Slight lookup cost, extensible |

**2. Virtual Function & Overriding:** Declaring a base member function `virtual` enables a derived class to override it so that calls through `Base*` or `Base&` execute the derived version at runtime.

**3. Pure Virtual Function & Abstract Class:**
- Syntax: `virtual void show() = 0;`
- A class with at least one pure virtual function is an **abstract class**—it cannot be instantiated directly and serves as a uniform interface for derived classes.

### Code | Virtual, pure virtual functions and late binding
```cpp
#include <iostream>
using namespace std;

class Shape { // Abstract class
public:
    virtual double area() const = 0; // pure virtual function
    virtual void label() const {     // virtual function
        cout << "Shape";
    }
    virtual ~Shape() {}
};

class Rect : public Shape {
    double l, w;
public:
    Rect(double a, double b) : l(a), w(b) {}
    double area() const override { return l * w; }
    void label() const override { cout << "Rectangle"; }
};

class Circle : public Shape {
    double r;
public:
    Circle(double rad) : r(rad) {}
    double area() const override { return 3.14159 * r * r; }
    void label() const override { cout << "Circle"; }
};

int main() {
    double l, w, r;
    cout << "Enter rect l w and circle r: ";
    cin >> l >> w >> r;

    Shape* shapes[2]; // pointers to abstract base
    shapes[0] = new Rect(l, w);
    shapes[1] = new Circle(r);

    for (int i = 0; i < 2; i++) {
        shapes[i]->label(); // late binding
        cout << " area = " << shapes[i]->area() << "\n";
        delete shapes[i];
    }
    return 0;
}
```
```stdin
5 4 3
```

### Code | Lab: Virtual and pure virtual functions, early vs late binding
Write a C++ program to demonstrate virtual base classes (diamond problem), virtual functions, pure virtual functions (abstract class), and early vs. late binding.

```cpp
#include <iostream>
#include <string>
using namespace std;

class Shape {
public:
    string category = "2D Geometry";
    void identify() {
        cout << "Shape::identify() -> Early Binding\n";
    }
    virtual void describe() {
        cout << "Shape::describe()\n";
    }
    virtual double area() = 0; // Pure virtual function
};

class TwoDShape : virtual public Shape {};
class ColoredShape : virtual public Shape {};

class Circle : public TwoDShape, public ColoredShape {
    double radius;
public:
    Circle(double r) : radius(r) {}
    void identify() {
        cout << "Circle::identify()\n";
    }
    void describe() override {
        cout << "Circle::describe() -> Late Binding\n";
    }
    double area() override {
        return 3.14 * radius * radius;
    }
};

int main() {
    Circle c(5);
    cout << "Diamond resolved -> Category: " << c.category << endl;

    Shape* ptr = &c;
    ptr->identify();
    ptr->describe();
    cout << "Area of Circle: " << ptr->area() << endl;

    return 0;
}
```

### Videos
- fB3JHNnlRfI | Virtual Functions in C++ · C++ Tutorials for Beginners #56 | CodeWithHarry
- RZDVDmbhXXY | Lec-57: C++ Virtual Function & Method Overriding · Run-Time Polymorphism with Real life examples | Gate Smashers
- cUCy2ENJjW8 | Lecture 18 Virtual Function in C++ Part 1 Hindi | C++ by Saurabh Shukla Sir

# Unit 5 | File Handling, Templates & Exception Handling

## t-files | File Streams, Reading/Writing, Binary Files & EOF Detection | sims:
C++ performs file I/O through `<fstream>` stream classes connected to disk files:
- **`ofstream`**: Output stream (write to file).
- **`ifstream`**: Input stream (read from file).
- **`fstream`**: Bidirectional stream (read and write).

### Opening, Modes & Closing
- **Opening**: Either via constructor `ofstream fout("data.txt");` or via `fout.open("data.txt", ios::out);`.
- **File Modes** (combined with bitwise OR `|`, e.g., `ios::in | ios::out | ios::binary`):
  - `ios::in` (read), `ios::out` (write), `ios::app` (append to end), `ios::ate` (seek to end on open), `ios::trunc` (erase existing), `ios::binary` (raw byte mode). *(Legacy Turbo C++ also had `ios::nocreate`/`ios::noreplace`, deprecated in standard C++.)*
- **Closing**: `fout.close();` flushes buffers and releases the OS file handle.

### Binary `read()` / `write()` & Random Access
- `fout.write(reinterpret_cast<char*>(&obj), sizeof(obj));`
- `fin.read(reinterpret_cast<char*>(&obj), sizeof(obj));`
- **Random access pointers**: `seekg()` / `tellg()` move/report the **get** (read) pointer; `seekp()` / `tellp()` move/report the **put** (write) pointer (with offsets from `ios::beg`, `ios::cur`, `ios::end`).

### Detecting End of File (EOF)
1. **Stream extraction check (Recommended)**: `while (fin >> x)` or `while (getline(fin, line))` — automatically stops cleanly when EOF or read failure occurs (avoids reading the last line twice).
2. **`fin.eof()`**: Returns non-zero (`true`) **after** an attempted read passes the end of file.
3. **Stream object test**: `if (!fin)` checks `failbit` / `eofbit`.

### Hinglish
File handling ke 3 dost hain: `ofstream` (likhna), `ifstream` (padhna), aur `fstream` (dono)! Ek common galti jo sab karte hain: `while (!fin.eof())` loop chalane se aakhri record do baar print ho jaata hai kyunki `eof()` tab `true` hota hai jab read fail ho chuka ho—isliye exam aur code dono mein `while (fin >> x)` ya `while (getline(...))` best hai!

### Exam answer
**Steps to Read/Write a File in C++:**
1. Include `<fstream>`.
2. Declare a stream object (`ofstream`, `ifstream`, or `fstream`).
3. Open the file via constructor or `.open("file.txt", mode)`.
4. Verify open succeeded (`if (!file)`).
5. Perform I/O (`<<`, `>>`, `getline()`, or binary `.read((char*)&obj, sizeof(obj))` / `.write(...)`).
6. Close the file using `.close()`.

**Methods to Detect EOF:**
1. **`fin.eof()`:** Returns `true` once a read operation hits end-of-file.
2. **Stream condition in loop (preferred):** `while (fin >> var)` or `while (getline(fin, s))` — evaluates to `false` on EOF/error without duplicating the last item.
3. **`fin.fail()` / `!fin`:** Checks stream error/EOF flags.

**File Pointers:** `seekg`/`tellg` (input/get position) and `seekp`/`tellp` (output/put position) allow random access anywhere in a binary file.

### Code | Text file write, read and EOF detection
```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    string filename = "/tmp/oop_notes_demo.txt";
    int n;
    cout << "Enter number of lines to write: ";
    cin >> n;
    cin.ignore();

    ofstream fout(filename);
    if (!fout) { cout << "Cannot open for write\n"; return 1; }
    for (int i = 0; i < n; i++) {
        string line;
        getline(cin, line);
        fout << line << "\n";
    }
    fout.close();

    ifstream fin(filename);
    if (!fin) { cout << "Cannot open for read\n"; return 1; }
    cout << "Reading back until EOF:\n";
    string line;
    while (getline(fin, line)) { // clean EOF detection
        cout << "- " << line << "\n";
    }
    if (fin.eof()) {
        cout << "Reached EOF flag cleanly.\n";
    }
    fin.close();
    return 0;
}
```
```stdin
2
Hello C++ File
End of Demo
```

### Code | Binary file read/write and seekg/seekp update
```cpp
#include <iostream>
#include <fstream>
using namespace std;

struct Emp {
    int id;
    double salary;
};

int main() {
    const char* path = "/tmp/emp_demo.dat";
    Emp e1{1, 30000.0}, e2{2, 45000.0};

    ofstream fout(path, ios::binary);
    fout.write(reinterpret_cast<char*>(&e1), sizeof(e1));
    fout.write(reinterpret_cast<char*>(&e2), sizeof(e2));
    fout.close();

    fstream fio(path, ios::in | ios::out | ios::binary);
    Emp rec;
    fio.seekg(sizeof(Emp), ios::beg); // jump to 2nd record
    fio.read(reinterpret_cast<char*>(&rec), sizeof(rec));
    rec.salary += 5000.0;             // update salary
    fio.seekp(sizeof(Emp), ios::beg); // move put pointer back
    fio.write(reinterpret_cast<char*>(&rec), sizeof(rec));

    fio.seekg(0, ios::beg);
    while (fio.read(reinterpret_cast<char*>(&rec), sizeof(rec))) {
        cout << "Emp ID: " << rec.id << ", Salary: " << rec.salary << "\n";
    }
    fio.close();
    return 0;
}
```
```stdin

```

### Code | Lab: Binary write/read of records and EOF detection
Write a C++ program to demonstrate file and stream operations including opening and closing files, binary read() and write() functions, and detecting end of file.

```cpp
#include <iostream>
#include <fstream>
using namespace std;

struct Student {
    int roll;
    char name[20];
    float marks;
};

int main() {
    Student s1[2] = {{101, "Arjun", 94.5f}, {102, "Ravi", 88.0f}};

    ofstream out;
    out.open("students.dat", ios::out | ios::binary);
    out.write((char*)s1, sizeof(s1));
    out.close();
    cout << "Records written to file.\n";

    ifstream in;
    in.open("students.dat", ios::in | ios::binary);
    Student s2;
    while (in.read((char*)&s2, sizeof(s2))) {
        cout << "Roll: " << s2.roll << ", Name: " << s2.name << ", Marks: " << s2.marks << endl;
    }
    if (in.eof()) {
        cout << "End of file reached.\n";
    }
    in.close();

    return 0;
}
```

### Videos
- LS1zjr1wog4 | File I/O in C++: Reading and Writing Files · C++ Tutorials for Beginners #60 | CodeWithHarry
- TF2-F2duY6c | File Handling in C++ Programming | Simple Snippets
- OJ8KYsaneZM | C++ File Handling · Learn Coding | Learn Coding

## t-templates | Function Templates, Class Templates & STL Vector/Array | sims:
**Templates** enable **generic programming**—writing type-independent functions and classes where data types are passed as parameters (`template <typename T>` or `template <class T>`). The compiler generates type-specific code at compile time.

### Function Templates
```cpp
template <typename T>
T findMax(T a, T b) { return (a > b) ? a : b; }
```
- Can have multiple type parameters (`template <typename T1, typename T2>`).
- Can be overloaded for different parameter counts or specialized for a specific type.

### Class Templates & Defining Member Functions Outside
A class template parameterizes member data and functions:
```cpp
template <class T>
class PairBox {
    T a, b;
public:
    PairBox(T x, T y);
    T getMax() const;
};
```
To define a member function **outside** the class template, repeat the `template <class T>` header and qualify with `PairBox<T>::`:
```cpp
template <class T>
T PairBox<T>::getMax() const { return (a > b) ? a : b; }
```

### STL `std::vector` and `std::array` Containers
The Standard Template Library (STL) provides ready-made generic containers:
- **`std::array<T, N>`** (`<array>`): Fixed-size wrapper over built-in arrays with `.size()`, `.at(i)`, and `.fill()`.
- **`std::vector<T>`** (`<vector>`): Dynamic array that grows automatically; supports `push_back()`, `pop_back()`, `insert(pos, val)`, `erase(pos)`, `size()`, and iterators (`begin()`, `end()`).

### Hinglish
Baar-baar `swapInt`, `swapFloat`, `swapDouble` likhne se accha hai ek `template <typename T>` bana lo—compiler khud zaroorat ke hisaab se code bana dega! Class template ke functions agar class ke bahar likhne hon toh `template <class T>` dobara likhna aur class ke naam ke saath `<T>::` lagana mat bhoolna!

### Exam answer
**Definition:** Templates allow functions and classes to operate on generic types without rewriting code for every data type.

**1. Function Template:**
```cpp
template <typename T>
void swapItems(T& a, T& b) { T tmp = a; a = b; b = tmp; }
```

**2. Class Template & Out-of-Class Definition:**
```cpp
template <class T>
class Box {
    T val;
public:
    Box(T v);
    void show() const;
};
template <class T>
Box<T>::Box(T v) : val(v) {}
```

**3. `std::vector` vs `std::array`:**
- `std::array<T, N>` has compile-time fixed size `N`.
- `std::vector<T>` resizes dynamically at runtime (`push_back`, `pop_back`, `insert`, `erase`).

### Code | Function template and class template (outside definition)
```cpp
#include <iostream>
using namespace std;

template <typename T>
T getMax(T a, T b) {
    return (a > b) ? a : b;
}

template <class T>
class Holder {
    T first, second;
public:
    Holder(T a, T b);
    T larger() const;
};

template <class T>
Holder<T>::Holder(T a, T b) : first(a), second(b) {}

template <class T>
T Holder<T>::larger() const {
    return (first > second) ? first : second;
}

int main() {
    int x, y;
    double p, q;
    cout << "Enter two ints and two doubles: ";
    cin >> x >> y >> p >> q;

    cout << "Max int (fn template): " << getMax(x, y) << "\n";
    Holder<double> hd(p, q);
    cout << "Max double (class template): " << hd.larger() << "\n";
    return 0;
}
```
```stdin
14 27 3.5 9.2
```

### Code | STL vector and array container operations
```cpp
#include <iostream>
#include <vector>
#include <array>
using namespace std;

int main() {
    array<int, 3> fixedArr = {10, 20, 30};
    cout << "std::array elements: ";
    for (int v : fixedArr) cout << v << " ";
    cout << "\n";

    vector<int> vec;
    int n, val;
    cout << "Enter count and elements for vector: ";
    cin >> n;
    for (int i = 0; i < n; i++) {
        cin >> val;
        vec.push_back(val);
    }
    vec.insert(vec.begin() + 1, 99); // insert at index 1
    vec.pop_back();                  // remove last element
    cout << "Vector after insert(idx 1, 99) & pop_back: ";
    for (int v : vec) cout << v << " ";
    cout << "\n";
    return 0;
}
```
```stdin
3
5 15 25
```

### Videos
- I-hZkUa9mIs | Templates in C++ | The Cherno
- kKJeekDKU30 | C++ Templates: Must for Competitive Programming · C++ Tutorials for Beginners #63 | CodeWithHarry
- CWj7lLY2GLA | Class Templates in C++ with Program Example · C++ Programmming | Simple Snippets

## t-exceptions | Exception Handling (`try`, `throw`, `catch`) | sims:
**Exception handling** separates normal program logic from runtime error-handling code (such as division by zero, invalid input, or out-of-range access) using **`try`**, **`throw`**, and **`catch`**.

### The `try–throw–catch` Mechanism
1. **`try { ... }`**: Encloses code that may raise an exception.
2. **`throw expr;`**: Signals an error by throwing a value/object and immediately unwinding the call stack until a matching `catch` is found.
3. **`catch (Type e) { ... }`**: Catches exceptions matching `Type`. Control resumes right after the `catch` block(s).

### Multiple `catch` Blocks & Catch-All (`catch(...)`)
- A `try` block can have multiple `catch` handlers for different types (`catch (int)`, `catch (const char*)`, `catch (runtime_error&)`).
- Handlers are checked **top to bottom**; place specific/derived types **before** general/base types.
- **`catch(...)`** acts as a universal fallback that catches **any** exception type; it **must appear last**.
- **Uncaught exceptions**: If no matching `catch` exists anywhere on the call stack, C++ invokes `std::terminate()`, aborting the program.

```text fig=oop-catch
try { throw val; }
  |--> match catch(int)?
  |--> match catch(char*)?
  |--> catch(...)
  |--> std::terminate()
```

### Hinglish
`try` mein risky code rakhte hain, gadbad hone par `throw` error phenkta hai, aur `catch` usko pakadta hai! Dhyan rakhna: `catch(...)` sabse neeche (last) likhte hain kyunki woh har cheez pakad leta hai—upar likh diya toh neeche ke specific `catch` kabhi chalenge hi nahi! Aur agar kisi `catch` ne nahi pakda toh program `terminate()` hoke band ho jaata hai.

### Exam answer
**Definition:** Exception handling is a structured mechanism to detect and handle synchronous runtime errors cleanly using `try`, `throw`, and `catch`.

**Components:**
1. **`try` block:** Code monitored for exceptions.
2. **`throw` statement:** Raises an exception value or object.
3. **`catch` block:** Handles a specific thrown type.
4. **Multiple `catch` & `catch(...)`:** Several `catch` blocks can follow one `try`; `catch(...)` is the catch-all handler placed last.
5. **Uncaught Exception:** Calls `std::terminate()`, abnormally ending execution.

**Rules:**
- Specific/derived catch blocks must precede base or `catch(...)` handlers.
- A catch block can rethrow the current exception using `throw;` with no operand.

### Code | try, throw, multiple catch and catch(...)
```cpp
#include <iostream>
using namespace std;

void divideCheck(int a, int b) {
    if (b == 0) throw 0;              // int exception
    if (a < 0) throw "Negative num";  // const char* exception
    if (b < 0) throw 3.14;            // caught by catch(...)
    cout << "Quotient = " << (a / b) << "\n";
}

int main() {
    int num, den;
    cout << "Enter numerator and denominator: ";
    cin >> num >> den;
    try {
        divideCheck(num, den);
    } catch (int code) {
        cout << "Caught int exception: division by " << code << "\n";
    } catch (const char* msg) {
        cout << "Caught message: " << msg << "\n";
    } catch (...) {
        cout << "Caught unknown exception in catch(...)\n";
    }
    return 0;
}
```
```stdin
10 0
```

### Code | Lab: Class template plus multiple and catch-all handlers
Write a C++ program to demonstrate templates and exception handling (try, throw, catch, multiple catch blocks, uncaught exceptions, and catch-all handler).

```cpp
#include <iostream>
#include <string>
using namespace std;

template <class T>
class Sample {
    T val;
public:
    Sample(T v) : val(v) {}
    void show() { cout << "Template value: " << val << endl; }
};

void check(int x) {
    if (x == 0) throw 0;
    if (x < 0) throw "Negative value";
    throw 3.14;
}

int main() {
    Sample<int> s1(42);
    Sample<string> s2("OOP Lab");
    s1.show();
    s2.show();

    int inputs[3] = {0, -5, 10};
    for (int i = 0; i < 3; i++) {
        try {
            try {
                check(inputs[i]);
            } catch (int e) {
                cout << "Caught int: " << e << endl;
            } catch (const char* msg) {
                cout << "Caught message: " << msg << endl;
            }
            // Uncaught double exception propagates to outer catch-all handler
        } catch (...) {
            cout << "Caught uncaught exception in catch-all (...)\n";
        }
    }

    return 0;
}
```

### Videos
- EyXXLpFriMc | Exception Handling in C++ Programming | Simple Snippets
- frdyz0SizPg | Exception Handling in C++ ·· try, throw and catch keywords in CPP | Sudhakar Atchala
- lMhdiN7l4ig | C++ Exception Handling · Learn Coding | Learn Coding
