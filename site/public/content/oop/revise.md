# Cards
- What is encapsulation? *(Viva)* :: Binding data members and member functions into a single `class` unit while restricting direct access using `private`/`protected` access specifiers.
- Write the operators in C++ which cannot be overloaded. *(Viva)* :: `::` (scope resolution), `.` (dot), `.*` (pointer-to-member), `?:` (ternary conditional), `sizeof`, and `typeid`.
- Write the syntax of `read()` function in C++ file handling. *(Viva)* :: `fin.read(reinterpret_cast<char*>(&obj), sizeof(obj));` (or `(char*)&obj, sizeof(obj)`), reading raw bytes from a binary `ifstream`/`fstream`.
- What is the use of `this` pointer? *(Viva)* :: Implicit constant pointer (`Class* const this`) holding the calling object's address; used to resolve parameter/member name clashes (`this->x = x;`) and return `*this`.
- What is run-time polymorphism? *(Viva)* :: Resolving a function call at runtime based on the actual object type pointed to by a `Base*` or `Base&`, achieved via `virtual` functions and overriding.
- State any two forms of inheritance with examples. *(Viva)* :: **Single** (`class B : public A {};`) and **Multilevel** (`class Students {}; class Test : public Students {}; class Result : public Test {};`).
- List and explain `seek` and `tell` functions in file handling. *(Viva)* :: `seekg()`/`seekp()` move the get (read) / put (write) file pointer to an offset from `ios::beg`, `ios::cur`, or `ios::end`; `tellg()`/`tellp()` return the current byte position.
- What is the advantage of using a `friend` function? *(Viva)* :: Allows a non-member function to access `private`/`protected` members of one or more classes—ideal for bridging unrelated classes and overloading `<<`, `>>`, or `k + obj`.
- Why do we have two methods (member and friend) of operator overloading? *(Viva)* :: Member functions require the left operand to be an object of the class (`a + b`), while friend/non-member functions are needed when the left operand is a built-in type or stream (`cout << obj`, `5 + obj`).
- What is the use of a destructor function? *(Viva)* :: `~ClassName()` runs automatically when an object dies or is `delete`d to release acquired resources like heap memory (`delete[]`) or open files.
- How do you add two `Time` objects using a class? *(Viva)* :: Pass one `Time` object to `add(const Time& t)` (or `operator+`), sum hours and minutes, carry `mins / 60` into `hrs`, and keep `mins % 60`.
- How do you demonstrate hybrid inheritance cleanly without ambiguity? *(Viva)* :: Combine hierarchical and multiple inheritance (`A -> B`, `A -> C`, `B, C -> D`) using `virtual public A` in `B` and `C` so `D` has only one copy of `A`.
- What is the difference between `struct` and `class` in C++? :: `struct` defaults to `public` member access and `public` base inheritance; `class` defaults to `private` for both.
- What does an empty parameter list `void f()` mean in C++ vs C? :: In C++ it means strictly **0 parameters**; in C it means an unspecified number of parameters.
- Where must default arguments be placed in a C++ function prototype? :: Strictly from **right to left** (trailing parameters only); you cannot skip a parameter on the right.
- What are the rules of an `anonymous union`? :: No tag/variable name; members are accessed directly in enclosing scope; cannot have `private`/`protected` members or functions; global ones must be `static`.
- When does the compiler ignore the `inline` keyword? :: When the function contains loops, recursion, `switch`, `goto`, or `static` variables (`inline` is a request, not a command).
- Where must a `static` data member be defined? :: Once **outside** the class using `Type ClassName::var = val;` (unless `inline static` in C++17+); initialized to `0` by default.
- Why can't a `static` member function access non-static data members? :: Because it has **no `this` pointer** and is not bound to any particular object (`ClassName::func()`).
- Is friendship symmetric, transitive, or inherited in C++? :: **No**—none of the three. `A` befriending `B` does not make `B` befriend `A`, nor does it pass to derived classes.
- What is the syntax to declare and call a pointer to a member function? :: `Ret (Cls::*fp)(Args) = &Cls::fn;` and call via `(obj.*fp)(args)` or `(ptr->*fp)(args)`.
- What are the three rules for reference variables (`int& r = x`)? :: Must be initialized at declaration, cannot be `nullptr`, and cannot be reseated to another variable.
- Why must you never return a reference to a local variable? :: The local variable is destroyed when the function returns, leaving a **dangling reference** (undefined behavior).
- What happens if you use `delete p` instead of `delete[] p` on a dynamic array? :: Undefined behavior (leaks elements / fails to run destructors for elements `1..n-1` / corrupts heap).
- Name three hazards of raw dynamic memory allocation. :: **Memory leaks** (forgetting `delete`), **dangling pointers** (using after `delete`), and **double free**.
- What are `unique_ptr` and `shared_ptr`? :: C++11 smart pointers in `<memory>` that auto-free heap objects via RAII (`unique_ptr` = sole owner; `shared_ptr` = reference-counted shared owners).
- Why must a copy constructor take its parameter by `const` reference (`const T&`)? :: Passing by value would invoke the copy constructor again to copy the argument, causing infinite recursion.
- When is the copy constructor called implicitly? :: (1) `T b = a;` or `T b(a);`, (2) passing an object by value to a function, and (3) returning a local object by value.
- What is the order of destructor calls for local objects `A a1, a2, a3;`? :: Reverse order of construction (LIFO): `~a3()`, then `~a2()`, then `~a1()`.
- Can a constructor be `virtual`? Can a destructor be `virtual`? :: Constructor: **No** (always illegal). Destructor: **Yes** (mandatory in polymorphic base classes).
- Can two functions differ **only** in their return type in function overloading? :: **No**—overloaded functions must differ in number, types, or order of parameters.
- List the 4 overload-resolution steps C++ uses to match a function call. :: (1) Exact match, (2) Integral/float promotion, (3) Standard conversion, (4) User-defined conversion.
- How do you distinguish prefix `++x` from postfix `x++` when overloading? :: Prefix: `T& operator++();` (0 args). Postfix: `T operator++(int);` (dummy `int` parameter, returns old value).
- Which four operators **must** be overloaded as non-static member functions (never friends)? :: Assignment `=`, subscript `[]`, function call `()`, and member arrow `->`.
- How do you convert a class object `Time` to a built-in `int`? :: Write a member conversion operator `operator int() const { return hrs*60 + mins; }` (no return type written).
- How does `private` inheritance affect `public` and `protected` members of the base class? :: Both `public` and `protected` base members become `private` in the derived class.
- What does `using Base::show;` inside a derived class's `public` section do? :: Restores `public` access to an inherited member that was hidden by `private`/`protected` inheritance.
- In `class C : public A, public B`, in what order do constructors and destructors execute? :: Constructors: `A() -> B() -> C()` (left-to-right in header). Destructors: `~C() -> ~B() -> ~A()`.
- How do you pass arguments from a derived constructor to a parameterized base constructor? :: Via the member initializer list: `Derived(int x, int y) : Base(x) { ... }`.
- What problem does a `virtual` base class solve? :: Resolves the **diamond problem** in hybrid inheritance so the most-derived class gets only **one shared copy** of the common grandparent base.
- What is a pure virtual function and an abstract class? :: A virtual function declared `= 0` (`virtual void draw() = 0;`); any class with at least one pure virtual function is an **abstract class** (cannot be instantiated).
- What is the difference between `while (!fin.eof())` and `while (getline(fin, line))`? :: `while (!fin.eof())` often duplicates the last line because `eof()` becomes true only *after* a failed read; `while (getline(...))` stops cleanly at EOF.
- How do you define a member function of a class template `Box<T>` outside the class? :: Repeat `template <class T>` and qualify with `Box<T>::funcName(...)`.
- What happens if an exception is thrown and no matching `catch` block exists? :: C++ calls `std::terminate()`, immediately aborting the program.
- Where must `catch(...)` be placed among multiple `catch` blocks, and why? :: **Last**, because it matches any exception type and would shadow any `catch` blocks written below it.

# Cheat
### 1. Access Specifiers & Inheritance Visibility
| Base Member | `public:` derive | `protected:` derive | `private:` derive |
|---|---|---|---|
| `public` | `public` | `protected` | `private` |
| `protected` | `protected` | `protected` | `private` |
| `private` | inaccessible | inaccessible | inaccessible |

### 2. Operator Overloading Cheat Sheet
- **Cannot overload:** `::` `.` `.*` `?:` `sizeof` `typeid`
- **Member-only:** `=` `[]` `()` `->`
- **Friend-needed:** `cout << obj` (`ostream&`), `cin >> obj` (`istream&`), `5 + obj`
- **Prefix vs Postfix:** `T& operator++();` vs `T operator++(int);`
- **Class → Basic:** `operator double() const { return ...; }` (no return type!)

### 3. Constructors, Destructors & Virtual Rules
- **Copy ctor:** `ClassName(const ClassName& other)` — MUST use `&` (else infinite recursion).
- **Order in `class D : public B1, public B2`:**
  - Ctors: `VirtualBases -> B1 -> B2 -> D` (left-to-right in class header)
  - Dtors: `~D -> ~B2 -> ~B1 -> ~VirtualBases` (strict reverse)
- **Polymorphism:** Base pointer `Base* p = &derived;` needs `virtual` on base method + `virtual ~Base() {}` for late binding & safe `delete`.
- **Abstract class:** Has $\ge 1$ pure virtual (`virtual void f() = 0;`); cannot instantiate `Abstract obj;`, only pointers/refs `Abstract*`.

### 4. Files, Templates & Exceptions Skeletons
```cpp
// File read/write + binary
ofstream fout("a.txt", ios::out | ios::app);
ifstream fin("a.txt");
while (getline(fin, line)) { /* safe EOF loop */ }
fstream fio("emp.dat", ios::in | ios::out | ios::binary);
fio.seekp(0, ios::beg);
fio.write(reinterpret_cast<char*>(&rec), sizeof(rec));

// Class template outside definition
template <class T> class Box { T x; public: void show(); };
template <class T> void Box<T>::show() { cout << x; }

// Exceptions: specific catches FIRST, catch(...) LAST
try { throw 10; } catch (int e) { } catch (...) { }
```

### 5. Top Exam Traps
1. Forgetting `int ClassName::staticVar = 0;` outside the class -> linker error!
2. Using `delete arr` instead of `delete[] arr` -> undefined behavior.
3. Writing `while (!fin.eof())` -> reads/prints last record twice.
4. Forgetting `virtual` in diamond base classes (`class B : virtual public A`) -> `ambiguous base` error.
5. Returning reference to a local stack variable -> dangling reference.

# Quiz
## Which operator CANNOT be overloaded in C++?
- [ ] `+`
- [ ] `[]`
- [x] `::`
- [ ] `<<`
> Scope resolution (`::`), along with `.`, `.*`, `?:`, `sizeof`, and `typeid`, cannot be overloaded.

## In C++, what is the default access specifier for a `class` and a `struct` respectively?
- [ ] `public`, `private`
- [x] `private`, `public`
- [ ] `protected`, `public`
- [ ] `private`, `protected`
> Class members default to `private`, whereas struct members default to `public`.

## How many arguments does a unary operator overloaded as a member function take?
- [ ] 1
- [x] 0
- [ ] 2
- [ ] Depends on the operator
> The single operand is passed implicitly via `this`, so a member unary operator takes 0 arguments.

## Which statement about a `static` member function is TRUE?
- [ ] It can access both static and non-static data members directly.
- [ ] It receives a `const` `this` pointer.
- [x] It can access only static members and has no `this` pointer.
- [ ] It cannot be called using `ClassName::func()`.
> Static member functions belong to the class, have no `this` pointer, and access only static members.

## Why must a copy constructor take its parameter by reference (`const T&`)?
- [ ] To allow modifying the original object
- [x] To prevent infinite recursion of copy constructor calls
- [ ] Because pointers are forbidden in constructors
- [ ] To make the constructor `inline`
> Passing by value would call the copy constructor again to create the parameter copy, causing infinite recursion.

## Which of these operators MUST be overloaded as a non-static member function (never a friend)?
- [ ] `+`
- [ ] `<<`
- [x] `[]`
- [ ] `==`
> `=`, `[]`, `()`, and `->` must be overloaded as member functions in C++.

## When overloading `cout << obj`, what must the return type and first parameter be?
- [ ] `void`, `const Obj&`
- [x] `ostream&`, `ostream&`
- [ ] `Obj&`, `ostream&`
- [ ] `istream&`, `Obj`
> Returning `ostream&` and taking `ostream&` as the first parameter allows chained `cout << a << b;`.

## In `class D : public B1, public B2`, assuming `B1` and `B2` are non-virtual bases, in what order do constructors run?
- [ ] `D() -> B1() -> B2()`
- [ ] `B2() -> B1() -> D()`
- [x] `B1() -> B2() -> D()`
- [ ] Order written in `D`'s initializer list
> Base constructors execute in left-to-right inheritance declaration order before the derived constructor.

## Which keyword resolves ambiguity in the diamond problem of hybrid inheritance?
- [ ] `static`
- [ ] `friend`
- [x] `virtual`
- [ ] `inline`
> Inheriting the common ancestor with `virtual public Base` ensures only one shared subobject exists.

## A class that contains at least one pure virtual function (`= 0`) is called:
- [ ] Friend class
- [ ] Concrete class
- [x] Abstract class
- [ ] Template class
> Abstract classes cannot be instantiated directly and act as interfaces for derived classes.

## Which binding mechanism is used when calling a `virtual` function through a `Base*` pointer?
- [ ] Early (static) binding
- [x] Late (dynamic) binding
- [ ] Template instantiation
- [ ] Macro substitution
> Calls through base pointers/references to `virtual` functions are resolved at runtime via the vtable.

## Which of the following is true about `this` pointer?
- [ ] Available inside `friend` functions
- [ ] Available inside `static` member functions
- [x] Available inside all non-static member functions
- [ ] Can be reassigned inside a member function (`this = nullptr;`)
> `this` is a constant pointer passed implicitly only to non-static member functions.

## Which C++ syntax correctly declares a pointer to member function `void Demo::show(int)`?
- [ ] `void (*p)(int) = &Demo::show;`
- [x] `void (Demo::*p)(int) = &Demo::show;`
- [ ] `void Demo::(*p)(int) = Demo::show;`
- [ ] `Demo* p = &Demo::show;`
> Pointers to class members require `ClassName::*` syntax.

## Which operator combines multiple file opening modes like `ios::in` and `ios::binary`?
- [ ] `&&`
- [x] `|`
- [ ] `&`
- [ ] `+`
> Bitmask flags in `<fstream>` are combined using the bitwise OR operator `|`.

## What happens if `delete` (without `[]`) is used on memory allocated with `new int[10]`?
- [ ] Compiles and frees everything cleanly
- [x] Undefined behavior / incomplete destruction
- [ ] Automatically converts to `delete[]`
- [ ] Throws `std::bad_alloc`
> Allocations made with `new[]` must always be freed with `delete[]`.

## What is the difference between prefix `++obj` and postfix `obj++` member signatures?
- [ ] Postfix takes no arguments; prefix takes `int`
- [x] Postfix takes a dummy `int` argument; prefix takes 0 arguments
- [ ] Prefix must be a friend; postfix must be a member
- [ ] They have identical signatures
> The dummy `int` parameter `operator++(int)` signals the postfix form to the compiler.

## Under `protected` inheritance, `public` members of the base class become ____ in the derived class:
- [ ] `public`
- [x] `protected`
- [ ] `private`
- [ ] Inaccessible
> `protected` derivation caps inherited `public` and `protected` members at `protected`.

## In a class template `template <class T> class Stack`, how is `push` defined outside the class?
- [ ] `void Stack::push(T x) { ... }`
- [ ] `template <class T> void Stack::push(T x) { ... }`
- [x] `template <class T> void Stack<T>::push(T x) { ... }`
- [ ] `void Stack<T>::push(T x) { ... }`
> Both the `template <class T>` prefix and `<T>` qualification on the class name are mandatory.

## If an exception is thrown inside `try` and no `catch` block matches it, what happens?
- [ ] The exception is silently ignored
- [ ] Control jumps to the next line after `try`
- [x] `std::terminate()` is called and the program aborts
- [ ] The compiler rejects the program
> Uncaught exceptions unwind the stack and trigger `std::terminate()`.

## Where must the catch-all handler `catch(...)` be placed?
- [ ] First, before all other `catch` blocks
- [x] Last, after all specific `catch` blocks
- [ ] Anywhere; order does not matter
- [ ] Inside the `try` block
> `catch(...)` matches every exception type and would shadow subsequent handlers if placed earlier.

## Which file pointer function moves the **read** (get) position in an input stream?
- [ ] `seekp()`
- [x] `seekg()`
- [ ] `tellp()`
- [ ] `eof()`
> `seekg` positions the **g**et pointer (input), while `seekp` positions the **p**ut pointer (output).

## Which is a valid class-to-basic type conversion operator inside `class Meter`?
- [ ] `double operator double() const;`
- [x] `operator double() const;`
- [ ] `double operator() const;`
- [ ] `friend operator double(Meter);`
> A conversion operator omits the return type before `operator` and takes zero parameters.

## Which STL container has a fixed compile-time size?
- [ ] `std::vector<int>`
- [x] `std::array<int, 5>`
- [ ] `std::string`
- [ ] `new int[n]`
> `std::array<T, N>` wraps a fixed-size array whose length `N` is a compile-time constant.

## What is the output order for constructors when creating `B obj;` where `B` derives from `A`?
- [ ] `B` constructor, then `A` constructor
- [x] `A` constructor, then `B` constructor
- [ ] Only `B` constructor runs
- [ ] Random order
> Base class subobjects are always constructed before derived class members and constructor body.

# Diffs
## Procedure-Oriented (POP) vs Object-Oriented (OOP) Programming
| Point | POP | OOP |
|---|---|---|
| Core unit | Functions / procedures | Classes and objects |
| Data security | Global data freely accessible | Protected via `private` / `protected` |
| Approach | Top-down decomposition | Bottom-up design |
| Reusability | Limited (function calls) | High (inheritance, polymorphism, templates) |
| Examples | C, Pascal | C++, Java |

## `struct` vs `class` in C++
| Point | `struct` | `class` |
|---|---|---|
| Default member access | `public` | `private` |
| Default inheritance mode | `public` | `private` |
| Member functions / ctors | Supported in C++ | Supported |
| Intended use | Simple passive data records | Encapsulated abstractions with invariants |

## Reference (`T&`) vs Pointer (`T*`)
| Point | Reference | Pointer |
|---|---|---|
| Nullability | Cannot be `nullptr` | Can be `nullptr` |
| Initialization | Mandatory when declared | Optional |
| Reassignment | Cannot refer to another variable | Can be reassigned anytime |
| Memory / Syntax | Alias (same address, `.` access) | Stores address (`*` and `->` access) |
| Arithmetic (`++`) | Modifies referenced value | Advances pointer to next element |

## `new` / `delete` vs `malloc()` / `free()`
| Point | `new` / `delete` | `malloc()` / `free()` |
|---|---|---|
| Nature | C++ built-in operators | C standard library functions |
| Constructors / Destructors | Automatically called | Never called |
| Return type | Typed pointer (`T*`, no cast) | `void*` (requires cast in C++) |
| Size calculation | Automatic from type | Manual `sizeof(...)` required |
| Failure behavior | Throws `std::bad_alloc` | Returns `NULL` |

## Constructor vs Destructor
| Point | Constructor | Destructor |
|---|---|---|
| Syntax | `ClassName(...)` | `~ClassName()` |
| Purpose | Initialize object & acquire resources | Clean up & release resources |
| Parameters | Allowed (default, parameterized, copy) | Never takes parameters |
| Overloading | Can be overloaded | Cannot be overloaded (only 1 per class) |
| Execution order | Base $\to$ Derived; top-to-bottom | Derived $\to$ Base; reverse (LIFO) |
| Virtual allowed? | No | Yes (recommended in polymorphic bases) |

## Function Overloading vs Function Overriding
| Point | Function Overloading | Function Overriding |
|---|---|---|
| Scope | Same scope / same class | Base class and Derived class |
| Signature | Same name, **different** parameters | Same name and **exact same** parameters |
| Binding time | Compile-time (static) | Runtime (dynamic, with `virtual`) |
| Return type | May differ (if params differ) | Must match (or covariant pointer/ref) |

## Member vs Friend Operator Overloading
| Point | Member Function | Friend (Non-Member) Function |
|---|---|---|
| Explicit params (Unary) | 0 (`this` is operand) | 1 |
| Explicit params (Binary) | 1 (`this` is LHS) | 2 (LHS and RHS both parameters) |
| Left operand | Must be object of the class | Can be built-in (`5 + obj`) or stream (`cout << obj`) |
| `=`, `[]`, `()`, `->` | Allowed & required | Forbidden |

## Early (Static) Binding vs Late (Dynamic) Binding
| Point | Early Binding | Late Binding |
|---|---|---|
| Resolution time | Compile time | Run time |
| Mechanism | Normal calls / overloading | `virtual` functions (`vptr`/`vtable`) |
| Basis | Static type of pointer/reference | Actual runtime type of object |
| Performance & flexibility | Zero overhead, rigid | Slight vtable lookup, extensible |

## Virtual Function vs Pure Virtual Function
| Point | Virtual Function | Pure Virtual Function |
|---|---|---|
| Syntax | `virtual void f() { ... }` | `virtual void f() = 0;` |
| Body in base class | Has implementation | Usually no implementation (`= 0`) |
| Base instantiation | Allowed | Forbidden (makes class **abstract**) |
| Derived override | Optional | Mandatory in concrete derived classes |

## Text File vs Binary File in C++
| Point | Text File | Binary File |
|---|---|---|
| Mode flag | Default (no `ios::binary`) | `ios::binary` |
| Storage format | ASCII characters (human-readable) | Raw memory bytes (exact representation) |
| Functions used | `<<`, `>>`, `getline()` | `write()`, `read()` |
| Speed & compactness | Slower (formatting conversion) | Faster and compact for structs/objects |
