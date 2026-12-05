# Unit 1 | Introduction, Arrays, Searching & Sorting

## t-ds-intro | Introduction to Data Structures & Complexity | sims:

A **data structure** is a logical and mathematical model for organizing, storing, and managing data in memory so that operations on it can be performed efficiently.

#### Basic Terminology
- **Data:** Raw values or facts (e.g., `42`, `'A'`).
- **Entity & Attribute:** An entity is an object with properties called attributes (e.g., entity `STUDENT` has attributes `RollNo`, `Name`, `Marks`).
- **Field, Record & File:** A **field** holds one attribute value; a **record** groups related fields for one entity; a **file** is a collection of similar records.

#### Types of Data Structures
1. **Primitive Data Structures:** Basic built-in types directly supported by machine instructions — `int`, `float`, `char`, `double`, `bool`, and pointers.
2. **Non-Primitive Data Structures:** Derived from primitive types to store collections with explicit relationships:
   - **Linear Data Structures:** Elements are arranged sequentially, where each element (except first/last) has a unique predecessor and successor. Examples: **Arrays, Linked Lists, Stacks, Queues**.
   - **Non-Linear Data Structures:** Elements are arranged hierarchically or in networks; one element may connect to multiple elements. Examples: **Trees, Graphs**.

#### Basic Operations on Data Structures
- **Traversing:** Visiting every element exactly once to process or display it.
- **Searching:** Finding the position of a given `ITEM` satisfying a condition.
- **Inserting:** Adding a new element into the structure.
- **Deleting:** Removing an existing element from the structure.
- **Sorting:** Arranging elements in ascending or descending order.
- **Merging:** Combining two sorted structures into a single sorted structure.

#### Algorithm & Complexity Analysis
An **algorithm** is a finite, unambiguous step-by-step procedure to solve a problem. Its efficiency is measured by:
- **Time Complexity $T(n)$:** Number of elementary operations as a function of input size $n$.
- **Space Complexity $S(n)$:** Extra memory required beyond the input data.

#### Asymptotic Notations & Cases
- **Big-O ($O$):** Upper bound (worst-case growth rate). $f(n) = O(g(n))$ if $f(n) \le c \cdot g(n)$ for all $n \ge n_0$ ($c > 0$).
- **Omega ($\Omega$):** Lower bound (best-case growth rate).
- **Theta ($\Theta$):** Tight bound (both upper and lower).

Common growth order:
$$O(1) < O(\log n) < O(n) < O(n \log n) < O(n^2) < O(2^n)$$

We analyze **Best Case** (minimum steps), **Average Case** (expected steps over random inputs), and **Worst Case** (maximum steps — used as the standard guarantee).

### Hinglish
Data structure matlab data ko memory mein arrange karne ka tareeka — jaise cupboard mein kapde rakhna taaki zaroorat padne par turant mil jaaye. Linear DS ek train ke dibbe jaisa hai (ek ke baad ek), jabki Non-linear DS ek family tree ya metro map jaisa hota hai. Exam mein Big-O hamesha worst-case upper bound batata hai, aur basic operations (traverse, search, insert, delete, sort, merge) har DS ke standard building blocks hote hain.

### Exam answer
**1. Definition of Data Structure:**
A data structure is a systematic way of organizing, storing, and accessing data in computer memory so that operations can be performed efficiently in terms of time and space.

**2. Classification of Data Structures:**
```text
                  Data Structures
                 /               \
          Primitive             Non-Primitive
    (int, float, char)         /             \
                           Linear          Non-Linear
                  (Array, Linked List,    (Tree, Graph)
                     Stack, Queue)
```

**3. Linear vs Non-Linear Data Structures:**

| Feature | Linear Data Structure | Non-Linear Data Structure |
|---|---|---|
| Arrangement | Sequential, one level | Hierarchical or network |
| Relationship | One-to-one (1 predecessor, 1 successor) | One-to-many or many-to-many |
| Traversal | Single run visits all elements | Requires multiple paths / recursion |
| Memory | Contiguous or single-link chain | Multi-link nodes (trees/graphs) |
| Examples | Array, Linked List, Stack, Queue | Binary Tree, BST, AVL, Graph |

**4. Basic Operations on Data Structures:**
1. **Traversing:** Accessing each element exactly once to process it (e.g., printing all elements).
2. **Searching:** Locating the position of a specific `ITEM` in the structure.
3. **Inserting:** Adding a new element at the beginning, end, or a given position.
4. **Deleting:** Removing an existing element and restoring structure links/order.
5. **Sorting:** Ordering elements logically (ascending or descending).
6. **Merging:** Combining two sorted lists into a single sorted list.

**5. Time Complexity & Big-O:**
Time complexity $T(n)$ counts key operations for input size $n$. Big-O notation $O(g(n))$ gives the **upper bound** on growth rate as $n \to \infty$ (e.g., linear search is $O(n)$, binary search is $O(\log n)$).

### Videos
- 7dz8Iaf_weM | L-1.3: Asymptotic Notations · Big O · Big Omega · Theta Notations · Most Imp Topic Of Algorithm | Gate Smashers
- 9TlHvipP5yA | 1.5.1 Time Complexity #1 | Abdul Bari
- vgSKOMsjLbc | Time Complexity and Big O Notation (with notes) | CodeWithHarry

## t-arrays-address | Arrays & Memory Address Calculation | sims: address?M=25&N=4&base=220&w=4&J=4&K=2 ; address?M=26&N=4&base=100&w=4&J=11&K=4

An **array** is a linear, homogeneous data structure storing a finite collection of elements of the same data type in **contiguous memory locations**. Random access takes $O(1)$ time using an index.

#### 1-D Array Address Calculation
If `Base` is the starting memory address of the first element, `w` is the size of each element (in bytes/words), and `LB` is the lower bound index (usually `1` in 1-based textbook formulas or `0` in C++):
$$\text{Address}(A[K]) = \text{Base} + w \cdot (K - \text{LB})$$

*(Note: textbooks like Lipschutz write $\text{LOC}(A[K])$ for "location" — it just means the memory address of $A[K]$.)*

#### 2-D Array Address Calculation (1-Based Convention)
Consider a 2-D matrix $A$ of size $M \times N$ ($M$ rows, $N$ columns; row index $J \in [1, M]$, column index $K \in [1, N]$), with starting address $\text{Base}$ and $w$ words per memory cell:

1. **Row-Major Order** (stored row by row — row 1, then row 2, etc.):
$$\text{Address}(A[J, K]) = \text{Base} + w\big[N(J - 1) + (K - 1)\big]$$

2. **Column-Major Order** (stored column by column — col 1, then col 2, etc.):
$$\text{Address}(A[J, K]) = \text{Base} + w\big[M(K - 1) + (J - 1)\big]$$

#### Worked PYQ Examples
**Example 1:** `SCORE` is a $25 \times 4$ array ($M=25, N=4$), $\text{Base} = 220$, $w = 4$. Find the address of `SCORE[4,2]` and `SCORE[8,3]`.
- **Row-Major:**
  - $\text{Address}(\text{SCORE}[4,2]) = 220 + 4[4(4-1) + (2-1)] = 220 + 4(12+1) = \mathbf{272}$
  - $\text{Address}(\text{SCORE}[8,3]) = 220 + 4[4(8-1) + (3-1)] = 220 + 4(28+2) = \mathbf{340}$
- **Column-Major:**
  - $\text{Address}(\text{SCORE}[4,2]) = 220 + 4[25(2-1) + (4-1)] = 220 + 4(25+3) = \mathbf{332}$
  - $\text{Address}(\text{SCORE}[8,3]) = 220 + 4[25(3-1) + (8-1)] = 220 + 4(50+7) = \mathbf{448}$

**Example 2:** `SCORE` is a $26 \times 4$ array ($M=26, N=4$), $\text{Base} = 100$, $w = 4$. Find the address of `SCORE[11,4]` and `SCORE[10,3]`.
- **Row-Major:**
  - $\text{Address}(\text{SCORE}[11,4]) = 100 + 4[4(11-1) + (4-1)] = 100 + 4(43) = \mathbf{272}$
  - $\text{Address}(\text{SCORE}[10,3]) = 100 + 4[4(10-1) + (3-1)] = 100 + 4(38) = \mathbf{252}$
- **Column-Major:**
  - $\text{Address}(\text{SCORE}[11,4]) = 100 + 4[26(4-1) + (11-1)] = 100 + 4(88) = \mathbf{452}$
  - $\text{Address}(\text{SCORE}[10,3]) = 100 + 4[26(3-1) + (10-1)] = 100 + 4(61) = \mathbf{344}$

#### Core 1-D Array Operations
- **Traversal:** Loop `i = 0` to `n - 1` and access `A[i]` — $O(n)$.
- **Insertion at position `pos` (0-based):** Shift elements `A[n-1]` down to `A[pos]` one step right, place `ITEM` at `A[pos]`, increment `n` — $O(n)$ worst case.
- **Deletion at position `pos` (0-based):** Shift elements `A[pos+1]` up to `A[n-1]` one step left, decrement `n` — $O(n)$ worst case.

### Hinglish
Row-major mein rows ek ke baad ek store hoti hain (isliye row jump karne par column count `N` se multiply hota hai), aur column-major mein columns ek ke baad ek store hote hain (isliye row count `M` se multiply hota hai). Exam mein `J` aur `K` mein `-1` karna mat bhoolna kyunki Lipschutz formulas 1-based indexing lete hain! Insertion mein peeche se right shift karte hain taaki data overwrite na ho, aur deletion mein aage se left shift karte hain.

### Exam answer
**Problem:** Consider a $26 \times 4$ matrix array `SCORE` with $\text{Base}(\text{SCORE}) = 100$ and $w = 4$ words per memory cell. Find the address of `SCORE[11,4]` and `SCORE[10,3]` using Row-Major and Column-Major order.

**Given:** $M = 26$, $N = 4$, $\text{Base} = 100$, $w = 4$ (1-based indexing).

**1. Row-Major Order:**
Formula:
$$\text{Address}(A[J, K]) = \text{Base} + w \big[ N(J - 1) + (K - 1) \big]$$

- **For `SCORE[11, 4]`** ($J = 11, K = 4$):
  $$\text{Address}(\text{SCORE}[11, 4]) = 100 + 4 \big[ 4(11 - 1) + (4 - 1) \big] = 100 + 4 [40 + 3] = 100 + 172 = \mathbf{272}$$
- **For `SCORE[10, 3]`** ($J = 10, K = 3$):
  $$\text{Address}(\text{SCORE}[10, 3]) = 100 + 4 \big[ 4(10 - 1) + (3 - 1) \big] = 100 + 4 [36 + 2] = 100 + 152 = \mathbf{252}$$

**2. Column-Major Order:**
Formula:
$$\text{Address}(A[J, K]) = \text{Base} + w \big[ M(K - 1) + (J - 1) \big]$$

- **For `SCORE[11, 4]`** ($J = 11, K = 4$):
  $$\text{Address}(\text{SCORE}[11, 4]) = 100 + 4 \big[ 26(4 - 1) + (11 - 1) \big] = 100 + 4 [78 + 10] = 100 + 352 = \mathbf{452}$$
- **For `SCORE[10, 3]`** ($J = 10, K = 3$):
  $$\text{Address}(\text{SCORE}[10, 3]) = 100 + 4 \big[ 26(3 - 1) + (10 - 1) \big] = 100 + 4 [52 + 9] = 100 + 244 = \mathbf{344}$$

**Summary Table:**

| Element | Row-Major Address | Column-Major Address |
|---|---|---|
| `SCORE[11,4]` | `272` | `452` |
| `SCORE[10,3]` | `252` | `344` |

### Code | Array traversal and insertion at a given position
```cpp
#include <iostream>
using namespace std;

void display(int arr[], int n) {
    for (int i = 0; i < n; i++) {
        cout << arr[i] << " ";
    }
    cout << endl;
}

int main() {
    int arr[100], n, pos, item;
    cout << "Enter the number of elements: ";
    cin >> n;
    cout << "Enter elements: ";
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
    }
    cout << "Enter 0-based position and item to insert: ";
    cin >> pos >> item;

    if (pos < 0 || pos > n || n >= 100) {
        cout << "Invalid position or array overflow!" << endl;
        return 0;
    }

    for (int i = n - 1; i >= pos; i--) {
        arr[i + 1] = arr[i];
    }
    arr[pos] = item;
    n++;

    cout << "Array after insertion: ";
    display(arr, n);
    return 0;
}
```
```stdin
5
10 20 30 40 50
2 25
```

### Code | Array deletion at a given position
```cpp
#include <iostream>
using namespace std;

void display(int arr[], int n) {
    for (int i = 0; i < n; i++) {
        cout << arr[i] << " ";
    }
    cout << endl;
}

int main() {
    int arr[100], n, pos;
    cout << "Enter the number of elements: ";
    cin >> n;
    cout << "Enter elements: ";
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
    }
    cout << "Enter 0-based position to delete: ";
    cin >> pos;

    if (n <= 0 || pos < 0 || pos >= n) {
        cout << "Underflow or invalid position!" << endl;
        return 0;
    }

    int deleted = arr[pos];
    for (int i = pos; i < n - 1; i++) {
        arr[i] = arr[i + 1];
    }
    n--;

    cout << "Deleted element: " << deleted << endl;
    cout << "Array after deletion: ";
    display(arr, n);
    return 0;
}
```
```stdin
5
10 20 30 40 50
2
```

### Videos
- BNA6Sb1wM8E | Lec-6: 2D Arrays · Addressing in 2D Arrays · Row Major Order | Gate Smashers
- lBL8327gq8I | 2D Arrays in C++ · Part 1 · DSA Series by Shradha Ma'am | Apna College
- GJ6w1EP-jgI | 2D Arrays · Addressing in 2D (Two Dimensional) Array · C++ Course #lec48 | Jenny's Lectures CS IT

## t-searching | Searching: Linear & Binary Search | sims: search?algo=linear&data=10,25,30,45,50&item=30&label=Linear%20(found%3A%2030) ; search?algo=linear&data=10,25,30,45,50&item=35&label=Linear%20(not%20found%3A%2035) ; search?algo=binary&data=11,22,30,33,40,44,55,60,66,77,80,88,99&item=11&label=Binary%20(found%3A%2011) ; search?algo=binary&data=11,22,30,33,40,44,55,60,66,77,80,88,99&item=85&label=Binary%20(not%20found%3A%2085)

**Searching** finds whether a target `ITEM` exists in a collection and returns its position/index (`POS`).

#### 1. Linear Search (Sequential Search)
- **Idea:** Scan elements one by one from index `0` to `n - 1` until `A[i] == ITEM`.
- **Works on:** Both unsorted and sorted arrays (and linked lists).
- **Complexity:** Best $O(1)$ (first element), Average $O(n)$, Worst $O(n)$ (last element or not found). Space $O(1)$.

#### 2. Binary Search
- **Prerequisite:** The array **must be sorted** in ascending (or descending) order and support $O(1)$ random access.
- **Idea:** Compare `ITEM` with the middle element `DATA[MID]`. If equal, return `MID`. If `ITEM < DATA[MID]`, discard the right half (`END = MID - 1`); otherwise discard the left half (`BEG = MID + 1`). Repeat while `BEG <= END`.
- **Complexity:** Best $O(1)$, Average $O(\log_2 n)$, Worst $O(\log_2 n)$. Space $O(1)$ iterative.

#### Worked Trace on 13-Element Array (PYQ)
Given sorted array (1-based indices `1..13`):
`DATA = [11, 22, 30, 33, 40, 44, 55, 60, 66, 77, 80, 88, 99]`

**Case A: `ITEM = 11` (Present)**
1. `BEG = 1, END = 13` $\implies$ `MID = (1+13)/2 = 7`, `DATA[7] = 55`. Since `11 < 55`, set `END = 6`.
2. `BEG = 1, END = 6` $\implies$ `MID = (1+6)/2 = 3`, `DATA[3] = 30`. Since `11 < 30`, set `END = 2`.
3. `BEG = 1, END = 2` $\implies$ `MID = (1+2)/2 = 1`, `DATA[1] = 11 == ITEM`. **Found at position `1`**.

**Case B: `ITEM = 85` (NOT Present)**
1. `BEG = 1, END = 13` $\implies$ `MID = 7`, `DATA[7] = 55`. `85 > 55` $\implies$ `BEG = 8`.
2. `BEG = 8, END = 13` $\implies$ `MID = (8+13)/2 = 10`, `DATA[10] = 77`. `85 > 77` $\implies$ `BEG = 11`.
3. `BEG = 11, END = 13` $\implies$ `MID = (11+13)/2 = 12`, `DATA[12] = 88`. `85 < 88` $\implies$ `END = 11`.
4. `BEG = 11, END = 11` $\implies$ `MID = (11+11)/2 = 11`, `DATA[11] = 80`. `85 > 80` $\implies$ `BEG = 12`.
5. Now `BEG (12) > END (11)` $\implies$ loop terminates. **`ITEM = 85` is not present (`POS = 0` / Not Found)**.

### Hinglish
Linear search matlab dictionary page-by-page padhna ($O(n)$), aur Binary search matlab seedha beech ka page khol ke half-half kaat-te jaana ($O(\log n)$). Dhyan rakhna: Binary search sirf **sorted** array par kaam karta hai! Jab element array mein nahi hota (jaise `85`), toh `BEG > END` hone par loop rukta hai — exam mein last step `BEG > END` likhna zaroori hai.

### Exam answer
**Binary Search Algorithm** (1-based array `DATA[1..N]`, target `ITEM`):
1. Set `BEG = 1`, `END = N`, `POS = 0`.
2. Repeat Steps 3 and 4 while `BEG <= END`:
3. Set `MID = floor((BEG + END) / 2)`.
4. If `DATA[MID] == ITEM`, then set `POS = MID` and Exit (Found).
   Else if `ITEM < DATA[MID]`, set `END = MID - 1`.
   Else set `BEG = MID + 1`.
5. If `POS == 0`, print `"ITEM not found"`.
6. Exit.

**Trace for 13-element array:**
`DATA = [11, 22, 30, 33, 40, 44, 55, 60, 66, 77, 80, 88, 99]`, `N = 13`, **`ITEM = 85`**.

| Step | `BEG` | `END` | `MID` | `DATA[MID]` | Comparison with `85` | Action |
|---|---|---|---|---|---|---|
| 1 | 1 | 13 | 7 | 55 | `85 > 55` | `BEG = 7 + 1 = 8` |
| 2 | 8 | 13 | 10 | 77 | `85 > 77` | `BEG = 10 + 1 = 11` |
| 3 | 11 | 13 | 12 | 88 | `85 < 88` | `END = 12 - 1 = 11` |
| 4 | 11 | 11 | 11 | 80 | `85 > 80` | `BEG = 11 + 1 = 12` |
| 5 | 12 | 11 | — | — | `BEG > END` | Stop; Not Found |

**Result:** `ITEM = 85` is **not present** in `DATA`. Time complexity: **$O(\log_2 n)$**.

### Code | Linear search in an array
```cpp
#include <iostream>
using namespace std;

int linearSearch(int arr[], int n, int item) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == item) return i;
    }
    return -1;
}

int main() {
    int arr[100], n, item;
    cout << "Enter the number of elements: ";
    cin >> n;
    cout << "Enter elements: ";
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
    }
    cout << "Enter item to search: ";
    cin >> item;

    int loc = linearSearch(arr, n, item);
    if (loc != -1) {
        cout << "Found at 0-based index: " << loc << endl;
    } else {
        cout << "Item not found." << endl;
    }
    return 0;
}
```
```stdin
5
10 25 30 45 50
30
```

### Code | Binary search in a sorted array
```cpp
#include <iostream>
using namespace std;

int binarySearch(int data[], int n, int item) {
    int beg = 0, end = n - 1;
    while (beg <= end) {
        int mid = beg + (end - beg) / 2;
        if (data[mid] == item) return mid;
        else if (item < data[mid]) end = mid - 1;
        else beg = mid + 1;
    }
    return -1;
}

int main() {
    int data[100], n, item;
    cout << "Enter the number of elements: ";
    cin >> n;
    cout << "Enter sorted elements: ";
    for (int i = 0; i < n; i++) {
        cin >> data[i];
    }
    cout << "Enter item to search: ";
    cin >> item;

    int loc = binarySearch(data, n, item);
    if (loc != -1) {
        cout << "Found at 0-based index: " << loc << endl;
    } else {
        cout << "Item not found." << endl;
    }
    return 0;
}
```
```stdin
13
11 22 30 33 40 44 55 60 66 77 80 88 99
85
```

### Videos
- C46QfTjVCNU | 7.1 Linear Search Algorithm · Linear Search in C · Data Structures Tutorials | Jenny's Lectures CS IT
- ZHCP9vFOJiU | Linear Vs Binary Search + Code in C Language (With Notes) | CodeWithHarry
- TbbSJrY5GqQ | Binary Search Algorithm - Iterative and Recursive Method · [Theory + Code] with Example | Apna College

## t-simple-sorts | Elementary Sorts: Bubble, Selection & Insertion Sort | sims: sort?algo=bubble&data=67,44,82,17,20 ; sort?algo=selection&data=67,44,82,17,20 ; sort?algo=insertion&data=67,44,82,17,20

Sorting arranges elements in non-decreasing (or non-increasing) order so searching and merging become fast.

#### 1. Bubble Sort
- Repeatedly compare adjacent pairs `A[j]` and `A[j+1]` and swap if out of order. After pass $k$, the $k$-th largest element settles at the end.
- **Optimization:** Use a `swapped` flag; if no swap occurs in a pass, the array is already sorted (best case $O(n)$).
- **Pass-wise trace on `67, 44, 82, 17, 20`:**
  - Pass 1: `[44, 67, 17, 20, 82]` (swaps: `67↔44`, `82↔17`, `82↔20`)
  - Pass 2: `[44, 17, 20, 67, 82]` (swaps: `67↔17`, `67↔20`)
  - Pass 3: `[17, 20, 44, 67, 82]` (swaps: `44↔17`, `44↔20`)
  - Pass 4: `[17, 20, 44, 67, 82]` (0 swaps $\implies$ stop)

#### 2. Selection Sort
- Divide array into sorted prefix and unsorted suffix. In pass `i`, find the **minimum** element `minIdx` in `A[i..n-1]` and swap it with `A[i]`.
- Always performs $\frac{n(n-1)}{2}$ comparisons ($O(n^2)$ even if sorted), but at most $n-1$ swaps.
- **Pass-wise trace on `67, 44, 82, 17, 20`:**
  - Pass 1 (`i=0`, min `17` at idx 3): `[17, 44, 82, 67, 20]`
  - Pass 2 (`i=1`, min `20` at idx 4): `[17, 20, 82, 67, 44]`
  - Pass 3 (`i=2`, min `44` at idx 4): `[17, 20, 44, 67, 82]`
  - Pass 4 (`i=3`, min `67` at idx 3): `[17, 20, 44, 67, 82]`

#### 3. Insertion Sort
- Pick `key = A[i]` (starting `i = 1`), shift all elements in `A[0..i-1]` greater than `key` one step right, and insert `key` into the gap.
- Very fast on nearly sorted arrays ($O(n)$ best case), stable, in-place.

#### Complexity Comparison

| Algorithm | Best | Average | Worst | Space | Stable? |
|---|---|---|---|---|---|
| Bubble Sort | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Yes |
| Selection Sort | $O(n^2)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | No |
| Insertion Sort | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Yes |

### Hinglish
Teenon $O(n^2)$ sorts ka funda simple hai: Bubble mein sabse bada element bubble ki tarah end mein tair jaata hai; Selection mein har round mein sabse chhota element dhundh kar aage laate hain; aur Insertion mein tash ke patte (playing cards) ki tarah naye card ko sorted hisse mein sahi jagah ghusaate hain! Almost-sorted data par Insertion sort best hota hai.

### Exam answer
**Insertion Sort Algorithm** (`A[0..n-1]`):
1. Repeat Steps 2–4 for `i = 1` to `n - 1`:
2. Set `key = A[i]` and `j = i - 1`.
3. While `j >= 0` and `A[j] > key`: set `A[j + 1] = A[j]` and `j = j - 1`.
4. Set `A[j + 1] = key`.
5. Exit.

**Pass-wise Trace on `67, 44, 82, 17, 20`:**

| Pass | `key` (`A[i]`) | Shifts performed | Array state after pass |
|---|---|---|---|
| Initial | — | — | `67, 44, 82, 17, 20` |
| Pass 1 (`i=1`) | `44` | `67` shifted right | **`44, 67`**, `82, 17, 20` |
| Pass 2 (`i=2`) | `82` | None (`82 > 67`) | **`44, 67, 82`**, `17, 20` |
| Pass 3 (`i=3`) | `17` | `82, 67, 44` shifted right | **`17, 44, 67, 82`**, `20` |
| Pass 4 (`i=4`) | `20` | `82, 67, 44` shifted right | **`17, 20, 44, 67, 82`** |

**Sorted Output:** `17, 20, 44, 67, 82`.
**Complexity:** Best case $O(n)$ (already sorted), Average & Worst case $O(n^2)$, Space $O(1)$ (in-place, stable).

### Code | Bubble sort
```cpp
#include <iostream>
#include <utility>
using namespace std;

void bubbleSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                swap(a[j], a[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}

int main() {
    int a[100], n;
    cout << "Enter the number of elements: ";
    cin >> n;
    cout << "Enter elements: ";
    for (int i = 0; i < n; i++) cin >> a[i];

    bubbleSort(a, n);

    cout << "Sorted array (Bubble): ";
    for (int i = 0; i < n; i++) cout << a[i] << " ";
    cout << endl;
    return 0;
}
```
```stdin
5
67 44 82 17 20
```

### Code | Selection sort
```cpp
#include <iostream>
#include <utility>
using namespace std;

void selectionSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (a[j] < a[minIdx]) minIdx = j;
        }
        if (minIdx != i) swap(a[i], a[minIdx]);
    }
}

int main() {
    int a[100], n;
    cout << "Enter the number of elements: ";
    cin >> n;
    cout << "Enter elements: ";
    for (int i = 0; i < n; i++) cin >> a[i];

    selectionSort(a, n);

    cout << "Sorted array (Selection): ";
    for (int i = 0; i < n; i++) cout << a[i] << " ";
    cout << endl;
    return 0;
}
```
```stdin
5
67 44 82 17 20
```

### Code | Insertion sort
```cpp
#include <iostream>
using namespace std;

void insertionSort(int a[], int n) {
    for (int i = 1; i < n; i++) {
        int key = a[i];
        int j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
    }
}

int main() {
    int a[100], n;
    cout << "Enter the number of elements: ";
    cin >> n;
    cout << "Enter elements: ";
    for (int i = 0; i < n; i++) cin >> a[i];

    insertionSort(a, n);

    cout << "Sorted array (Insertion): ";
    for (int i = 0; i < n; i++) cout << a[i] << " ";
    cout << endl;
    return 0;
}
```
```stdin
5
67 44 82 17 20
```

### Videos
- o4bAoo_gFBU | 7.3 Bubble Sort Algorithm· Data Structures Tutorials | Jenny's Lectures CS IT
- 1jCFUv-Xlqo | Sorting Algorithms · Bubble Sort, Selection Sort & Insertion Sort · DSA Series by Shradha Ma'am | Apna College
- HGk_ypEuS24 | Sorting - Part 1 · Selection Sort, Bubble Sort, Insertion Sort · Strivers A2Z DSA Course | take U forward

## t-divide-conquer-sorts | Divide & Conquer Sorts: Quick Sort & Merge Sort | sims: sort?algo=quick&data=44,33,11,55,77,90,40,80,70 ; sort?algo=quick&data=25,10,35,15,5,45,75,20 ; sort?algo=merge&data=11,6,21,16,31,26,41,36

Both **Quick Sort** and **Merge Sort** follow **Divide and Conquer**: split the array into subarrays, solve recursively, and combine.

#### 1. Quick Sort (First-Element Pivot Convention)
Choose `pivot = a[low]`, scan `i` rightwards (`while (a[i] <= pivot && i < high) i++`) and `j` leftwards (`while (a[j] > pivot) j--`). Swap `a[i]` and `a[j]` while `i < j`; finally swap `a[low]` and `a[j]` to place `pivot` at index `j`. Recurse on `[low, j-1]` and `[j+1, high]`.

**Trace 1 (PYQ): `44, 33, 11, 55, 77, 90, 40, 80, 70`**

| Subarray `(low..high)` | `pivot` | Swaps inside loop | Pivot swap (`low ↔ j`) | Array after partition |
|---|---|---|---|---|
| `0..8` | `44` | `i=3(55) ↔ j=6(40)` | `a[0](44) ↔ a[3](40)` | `40, 33, 11, [44], 77, 90, 55, 80, 70` |
| `0..2` | `40` | none (`i=2, j=2`) | `a[0](40) ↔ a[2](11)` | `11, 33, [40], 44, 77, 90, 55, 80, 70` |
| `0..1` | `11` | none (`i=1, j=0`) | `a[0](11) ↔ a[0](11)` | `[11], 33, 40, 44, 77, 90, 55, 80, 70` |
| `4..8` | `77` | `i=5(90) ↔ j=8(70)` | `a[4](77) ↔ a[6](55)` | `11, 33, 40, 44, 55, 70, [77], 80, 90` |
| `4..5` | `55` | none | `a[4] ↔ a[4]` | `11, 33, 40, 44, [55], 70, 77, 80, 90` |
| `7..8` | `80` | none | `a[7] ↔ a[7]` | `11, 33, 40, 44, 55, 70, 77, [80], 90` |

Final sorted: `11, 33, 40, 44, 55, 70, 77, 80, 90`.

**Trace 2 (PYQ): `25, 10, 35, 15, 5, 45, 75, 20`**
1. `0..7`, `pivot=25`: swap `a[2](35) ↔ a[7](20)` $\to$ `[25,10,20,15,5,45,75,35]`; pivot swap `a[0](25) ↔ a[4](5)` $\to$ `5, 10, 20, 15, [25], 45, 75, 35`.
2. `0..3`, `pivot=5`: `j=0`, pivot at `0` $\to$ `[5], 10, 20, 15, 25, 45, 75, 35`.
3. `1..3`, `pivot=10`: `j=1`, pivot at `1` $\to$ `5, [10], 20, 15, 25, 45, 75, 35`.
4. `2..3`, `pivot=20`: `j=3`, swap `a[2] ↔ a[3]` $\to$ `5, 10, 15, [20], 25, 45, 75, 35`.
5. `5..7`, `pivot=45`: swap `a[6](75) ↔ a[7](35)` $\to$ `..45, 35, 75`; pivot swap `a[5](45) ↔ a[6](35)` $\to$ `5, 10, 15, 20, 25, 35, [45], 75`.

#### 2. Merge Sort
Split array recursively at `mid = (low + high) / 2` down to single elements, then merge pairs in sorted order.
**Trace (PYQ) on `11, 6, 21, 16, 31, 26, 41, 36`:**
- **Divide:** `[11,6,21,16]` & `[31,26,41,36]` $\to$ `[11,6]`, `[21,16]`, `[31,26]`, `[41,36]` $\to$ singletons `[11],[6],[21],[16],[31],[26],[41],[36]`.
- **Merge level 1:** `[6, 11]`, `[16, 21]`, `[26, 31]`, `[36, 41]`.
- **Merge level 2:** `[6, 11, 16, 21]` and `[26, 31, 36, 41]`.
- **Merge level 3:** `[6, 11, 16, 21, 26, 31, 36, 41]`.

#### Complexity Comparison

| Algorithm | Best | Average | Worst | Space | Stable? |
|---|---|---|---|---|---|
| Quick Sort | $O(n \log n)$ | $O(n \log n)$ | $O(n^2)$ | $O(\log n)$ | No |
| Merge Sort | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ | $O(n)$ | Yes |

### Hinglish
Quick Sort mein pehle partition hota hai (pivot apni asli jagah baith jaata hai, chhote left aur bade right), fir dono sides par recursion chalta hai. Merge Sort ulta hai — pehle blindly aadha-aadha todte jao jab tak 1-1 element na bache, fir sorted tareeke se wapas merge karo! Quick sort in-place hai par worst case $O(n^2)$ hota hai; Merge sort hamesha $O(n \log n)$ deta hai par extra array leta hai.

### Exam answer
**Quick Sort Algorithm (First-Element Pivot):**
```text
QuickSort(a, low, high):
  if low < high:
    p = Partition(a, low, high)
    QuickSort(a, low, p - 1)
    QuickSort(a, p + 1, high)

Partition(a, low, high):
  pivot = a[low]; i = low; j = high
  while (i < j):
    while (a[i] <= pivot && i < high) i++
    while (a[j] > pivot) j--
    if (i < j) swap(a[i], a[j])
  swap(a[low], a[j])
  return j
```

**Trace on `25, 10, 35, 15, 5, 45, 75, 20`:**
1. **Partition `0..7` (`pivot = 25`):**
   - `i` stops at `35` (idx 2), `j` stops at `20` (idx 7) $\to$ swap: `25, 10, 20, 15, 5, 45, 75, 35`
   - Next, `i` stops at `45` (idx 5), `j` stops at `5` (idx 4). Since `i >= j`, swap `a[0]` and `a[4]`:
   - **`5, 10, 20, 15, [25], 45, 75, 35`** (`25` fixed at idx 4).
2. **Left `0..3` (`pivot = 5`):** `j = 0` $\to$ **`[5], 10, 20, 15`**.
3. **Subarray `1..3` (`pivot = 10`):** `j = 1` $\to$ **`5, [10], 20, 15`**.
4. **Subarray `2..3` (`pivot = 20`):** `j = 3`, swap `a[2], a[3]` $\to$ **`5, 10, 15, [20]`**.
5. **Right `5..7` (`pivot = 45`):** swap `75 ↔ 35` $\to$ `45, 35, 75`; swap `a[5] ↔ a[6]` $\to$ **`35, [45], 75`**.

**Final Sorted Array:** `5, 10, 15, 20, 25, 35, 45, 75`.
**Complexity:** Average $O(n \log n)$, Worst $O(n^2)$ (already sorted input), Space $O(\log n)$.

### Code | Quick sort (first-element pivot)
```cpp
#include <iostream>
#include <utility>
using namespace std;

int partition(int a[], int low, int high) {
    int pivot = a[low];
    int i = low, j = high;
    while (i < j) {
        while (a[i] <= pivot && i < high) i++;
        while (a[j] > pivot) j--;
        if (i < j) swap(a[i], a[j]);
    }
    swap(a[low], a[j]);
    return j;
}

void quickSort(int a[], int low, int high) {
    if (low < high) {
        int p = partition(a, low, high);
        quickSort(a, low, p - 1);
        quickSort(a, p + 1, high);
    }
}

int main() {
    int a[100], n;
    cout << "Enter the number of elements: ";
    cin >> n;
    cout << "Enter elements: ";
    for (int i = 0; i < n; i++) cin >> a[i];

    quickSort(a, 0, n - 1);

    cout << "Sorted array (Quick): ";
    for (int i = 0; i < n; i++) cout << a[i] << " ";
    cout << endl;
    return 0;
}
```
```stdin
9
44 33 11 55 77 90 40 80 70
```

### Code | Merge sort
```cpp
#include <iostream>
using namespace std;

void merge(int a[], int low, int mid, int high) {
    int temp[100];
    int i = low, j = mid + 1, k = 0;
    while (i <= mid && j <= high) {
        if (a[i] <= a[j]) temp[k++] = a[i++];
        else temp[k++] = a[j++];
    }
    while (i <= mid) temp[k++] = a[i++];
    while (j <= high) temp[k++] = a[j++];

    for (int idx = 0; idx < k; idx++) {
        a[low + idx] = temp[idx];
    }
}

void mergeSort(int a[], int low, int high) {
    if (low < high) {
        int mid = low + (high - low) / 2;
        mergeSort(a, low, mid);
        mergeSort(a, mid + 1, high);
        merge(a, low, mid, high);
    }
}

int main() {
    int a[100], n;
    cout << "Enter the number of elements: ";
    cin >> n;
    cout << "Enter elements: ";
    for (int i = 0; i < n; i++) cin >> a[i];

    mergeSort(a, 0, n - 1);

    cout << "Sorted array (Merge): ";
    for (int i = 0; i < n; i++) cout << a[i] << " ";
    cout << endl;
    return 0;
}
```
```stdin
8
11 6 21 16 31 26 41 36
```

### Videos
- 7h1s2SojIRw | 2.8.1  QuickSort Algorithm | Abdul Bari
- tWCaFVJMUi8 | L-3.1: How Quick Sort Works · Performance of Quick Sort with Example · Divide and Conquer | Gate Smashers
- QN9hnmAgmOc | 7.6 Quick Sort in Data Structure · Sorting Algorithm · DSA Full Course | Jenny's Lectures CS IT

# Unit 2 | Linked Lists

## t-sll-basics | Singly Linked List: Structure, Traversal & Search | sims: list?kind=singly&init=10,20,30,40&ops=search:30&label=Search%20(found%3A%2030) ; list?kind=singly&init=10,20,30,40&ops=search:25&label=Search%20(not%20found%3A%2025)

A **Singly Linked List (SLL)** (one-way list) is a linear collection of elements called **nodes**, where linear order is maintained by **pointers** rather than contiguous memory.

#### Structure of a Node
Each node has two parts:
1. **`INFO` (`data`):** Stores the element value.
2. **`LINK` (`next`):** Stores the address of the next node in the list (`NULL` in the last node).

```text
START ---> [ 10 | * ] ---> [ 20 | * ] ---> [ 30 | NULL ]
```

#### Key Pointers & Boundary Conditions
- **`START` (`head`):** Holds the address of the first node.
- **`START == NULL` (Underflow / Empty Condition):** Indicates that the linked list has zero nodes (no elements to traverse or delete).
- **`AVAIL` List & Overflow:** Free memory nodes are maintained in a free-pool list pointed to by `AVAIL`. When `AVAIL == NULL` (or `new Node` returns `nullptr`), **Overflow** occurs — no memory is left to allocate a new node.

#### Traversal Algorithm
1. Set `PTR = START`.
2. Repeat while `PTR != NULL`: process `PTR->INFO` (e.g., print or increment `COUNT`), then update `PTR = PTR->LINK`.
- **Complexity:** $O(n)$ time, $O(1)$ auxiliary space.

#### Searching in a Singly Linked List
- **Unsorted List (`SEARCH`):** Walk from `START` comparing `PTR->INFO == ITEM`. If matched, return node `PTR`; if `PTR` reaches `NULL`, return `NULL` (not found). Complexity: $O(n)$.
- **Sorted List (Ascending Order, `SRCHSL`):** Walk from `START`:
  - If `ITEM > PTR->INFO`, move `PTR = PTR->LINK`.
  - If `ITEM == PTR->INFO`, return node `PTR` and Exit (Found).
  - If `ITEM < PTR->INFO`, **stop immediately** and return `NULL` (since the list is sorted, `ITEM` cannot appear later). Worst case is still $O(n)$, but unsuccessful searches terminate early on average.

### Hinglish
Array mein saare dabbe chipak ke ek line mein hote hain, par Linked List ek treasure hunt jaisi hai — har node mein apna `data` hota hai aur agle node ka pata (`next`). Agar `START == NULL` hai toh list bilkul khali hai (Underflow), aur agar `AVAIL == NULL` hai toh naya node banane ke liye memory khatam hai (Overflow). Sorted list mein search karte waqt jaise hi `PTR->data > ITEM` mile, wahin ruk jaana chahiye — aage check karne ka koi fayda nahi!

### Exam answer
**1. Singly Linked List & Node Structure:**
A singly linked list is a dynamic linear data structure of nodes linked sequentially in one direction. Each node contains an `INFO` (data) field and a `LINK` (next pointer) field. A special pointer `START` points to the first node, and the last node's `LINK` is `NULL`.
```text
START ---> [ INFO | LINK ] ---> [ INFO | LINK ] ---> NULL
```
In C++:
```cpp
struct Node {
    int data;
    Node* next;
};
```

**2. Underflow (`START == NULL`):**
`START == NULL` means the list is empty (contains 0 nodes). Attempting to delete from an empty list causes **Underflow**.

**3. Algorithm to Search in an Ascending-Sorted Linked List (`SRCHSL`):**
Given `START` and `ITEM`:
1. Set `PTR = START`.
2. Repeat Steps 3 while `PTR != NULL`:
3. If `ITEM > PTR->INFO`:
     Set `PTR = PTR->LINK` (move to next node).
   Else if `ITEM == PTR->INFO`:
     Return `PTR` and Exit (**Search Successful**).
   Else (`ITEM < PTR->INFO`):
     Return `NULL` and Exit (**Search Unsuccessful** — early stop).
4. Return `NULL` (reached end of list).
5. Exit.

**Complexity:** Worst case $O(n)$ time, $O(1)$ space.

### Code | Singly linked list: create, traverse and count
```cpp
#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
    Node(int val) : data(val), next(nullptr) {}
};

void insertAtEnd(Node*& head, int val) {
    Node* newNode = new Node(val);
    if (head == nullptr) {
        head = newNode;
        return;
    }
    Node* ptr = head;
    while (ptr->next != nullptr) ptr = ptr->next;
    ptr->next = newNode;
}

int traverseAndCount(Node* head) {
    if (head == nullptr) {
        cout << "List is empty (Underflow)." << endl;
        return 0;
    }
    int count = 0;
    Node* ptr = head;
    cout << "List elements: ";
    while (ptr != nullptr) {
        cout << ptr->data << " -> ";
        count++;
        ptr = ptr->next;
    }
    cout << "NULL" << endl;
    return count;
}

int main() {
    Node* head = nullptr;
    int n, val;
    cout << "Enter the number of elements: ";
    cin >> n;
    cout << "Enter elements: ";
    for (int i = 0; i < n; i++) {
        cin >> val;
        insertAtEnd(head, val);
    }
    int total = traverseAndCount(head);
    cout << "Total nodes: " << total << endl;
    return 0;
}
```
```stdin
4
10 20 30 40
```

### Code | Singly linked list: search in unsorted and sorted list
```cpp
#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
    Node(int val) : data(val), next(nullptr) {}
};

void insertAtEnd(Node*& head, int val) {
    Node* newNode = new Node(val);
    if (!head) { head = newNode; return; }
    Node* ptr = head;
    while (ptr->next) ptr = ptr->next;
    ptr->next = newNode;
}

int searchUnsorted(Node* head, int item) {
    int pos = 1;
    for (Node* ptr = head; ptr != nullptr; ptr = ptr->next, pos++) {
        if (ptr->data == item) return pos;
    }
    return -1;
}

int searchSorted(Node* head, int item) {
    int pos = 1;
    Node* ptr = head;
    while (ptr != nullptr) {
        if (item > ptr->data) {
            ptr = ptr->next;
            pos++;
        } else if (item == ptr->data) {
            return pos;
        } else {
            return -1; // Early stop: item < ptr->data
        }
    }
    return -1;
}

int main() {
    Node* head = nullptr;
    int n, val, item1, item2;
    cout << "Enter number of sorted elements: ";
    cin >> n;
    cout << "Enter ascending elements: ";
    for (int i = 0; i < n; i++) {
        cin >> val;
        insertAtEnd(head, val);
    }
    cout << "Enter item for unsorted search and item for sorted search: ";
    cin >> item1 >> item2;

    int p1 = searchUnsorted(head, item1);
    int p2 = searchSorted(head, item2);
    cout << "Unsorted search for " << item1 << ": " << (p1 != -1 ? "Found at pos " + to_string(p1) : "Not found") << endl;
    cout << "Sorted search for " << item2 << ": " << (p2 != -1 ? "Found at pos " + to_string(p2) : "Not found") << endl;
    return 0;
}
```
```stdin
5
10 20 30 40 50
30 25
```

### Videos
- R9PTBwOzceo | Introduction to Linked List | Neso Academy
- TWMCMvfEAv4 | Introduction to Linked List in Data Structures (With Notes) | CodeWithHarry
- LyuuqCVkP5I | Introduction to Linked List · Data Structures & Algorithms | Shradha Khapra

## t-sll-insert-delete | Singly Linked List: Insertion & Deletion | sims: list?kind=singly&init=10,20,30&ops=insbeg:5,insend:40,inspos:25@3,delbeg,delend,del:20&label=Insert%20%26%20delete ; list?kind=singly&init=10,20&ops=del:99,delbeg,delbeg,delbeg&label=Not%20found%20%26%20underflow

Inserting or deleting in a singly linked list only updates pointers (no element shifting like arrays!). Always check **Overflow** (`AVAIL == NULL`) before insertion and **Underflow** (`START == NULL`) before deletion.

#### Insertion Operations ($O(1)$ at head, $O(n)$ at end/position)
1. **Insert at Beginning (`INSFIRST`):**
   - Check `if (AVAIL == NULL)` $\implies$ Overflow.
   - Take `NEW = AVAIL`, `AVAIL = AVAIL->LINK`.
   - `NEW->INFO = ITEM`, `NEW->LINK = START`, `START = NEW`.
2. **Insert at End (`INSLAST`):**
   - Allocate `NEW` with `NEW->INFO = ITEM`, `NEW->LINK = NULL`.
   - If `START == NULL`, set `START = NEW`.
   - Else traverse `PTR = START` until `PTR->LINK == NULL`, then set `PTR->LINK = NEW`.
3. **Insert After a Given Node (`TARGET`) / Position (`POS`):**
   - If inserting after node `TARGET`: set `NEW->LINK = TARGET->LINK`, then `TARGET->LINK = NEW`.
   - If inserting at 1-based position `POS`: if `POS == 1`, insert at beginning; otherwise walk `POS - 2` steps from `START` to reach `PTR`, then link `NEW->LINK = PTR->LINK; PTR->LINK = NEW`.

#### Deletion Operations ($O(1)$ at head, $O(n)$ at end/given value)
4. **Delete First Node (`DELFIRST`):**
   - Check `if (START == NULL)` $\implies$ Underflow.
   - `PTR = START`, `START = START->LINK`, free `PTR` (return to `AVAIL`).
5. **Delete Last Node (`DELLAST`):**
   - If `START == NULL` $\implies$ Underflow.
   - If `START->LINK == NULL` (only 1 node): free `START`, set `START = NULL`.
   - Else track `PREV` and `PTR` until `PTR->LINK == NULL`; set `PREV->LINK = NULL`, free `PTR`.
6. **Delete a Given Node (`ITEM` or `TARGET`):**
   - Locate `PTR` (node with `INFO == ITEM`) and its predecessor `PREV`.
   - If `PTR == NULL`, item not found. If `PTR == START`, set `START = START->LINK`. Else set `PREV->LINK = PTR->LINK`. Free `PTR`.

### Hinglish
Linked list mein pointer update karte waqt **order** sabse zaroori hai! Jaise kisi node ke baad naya node lagana ho toh pehle `newNode->next = ptr->next` karo, **uske baad** `ptr->next = newNode` karo — agar ulta kar diya toh aage ki poori chain kho jaayegi! Aur `delete` mein pehle address kisi `temp` mein save karo, links jodo, fir `delete temp` chalao.

### Exam answer
**1. Algorithm: Insert a Node at the Beginning (`INSFIRST`)**
1. If `AVAIL == NULL`, print `"OVERFLOW"` and Exit.
2. Set `NEW = AVAIL`, `AVAIL = AVAIL->LINK`.
3. Set `NEW->INFO = ITEM`.
4. Set `NEW->LINK = START`.
5. Set `START = NEW`.
6. Exit.

*Example:* Insert `5` at beginning of `10 -> 20 -> NULL`:
```text
Before: START -> [10|*] -> [20|NULL]
After:  START -> [ 5|*] -> [10|*] -> [20|NULL]
```

**2. Algorithm: Insert a Node at the End (`INSLAST`)**
1. If `AVAIL == NULL`, print `"OVERFLOW"` and Exit.
2. `NEW = AVAIL`, `AVAIL = AVAIL->LINK`, `NEW->INFO = ITEM`, `NEW->LINK = NULL`.
3. If `START == NULL`, set `START = NEW` and Exit.
4. Set `PTR = START`.
5. While `PTR->LINK != NULL`: set `PTR = PTR->LINK`.
6. Set `PTR->LINK = NEW`.
7. Exit.

**3. Algorithm: Insert After a Given Node `TARGET`**
1. If `AVAIL == NULL`, print `"OVERFLOW"` and Exit.
2. `NEW = AVAIL`, `AVAIL = AVAIL->LINK`, `NEW->INFO = ITEM`.
3. If `TARGET == NULL` (insert as first node): `NEW->LINK = START`, `START = NEW`.
4. Else: `NEW->LINK = TARGET->LINK`, `TARGET->LINK = NEW`.
5. Exit.

**4. Algorithm: Delete First Node (`DELFIRST`)**
1. If `START == NULL`, print `"UNDERFLOW"` and Exit.
2. Set `PTR = START`.
3. Set `START = START->LINK`.
4. Return `PTR` to `AVAIL` (`PTR->LINK = AVAIL; AVAIL = PTR;` or `delete ptr`).
5. Exit.

### Code | Singly linked list: insert at beginning, end and after position
```cpp
#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
    Node(int val) : data(val), next(nullptr) {}
};

void insertAtBeginning(Node*& head, int val) {
    Node* newNode = new Node(val);
    newNode->next = head;
    head = newNode;
}

void insertAtEnd(Node*& head, int val) {
    Node* newNode = new Node(val);
    if (!head) { head = newNode; return; }
    Node* ptr = head;
    while (ptr->next) ptr = ptr->next;
    ptr->next = newNode;
}

void insertAtPosition(Node*& head, int val, int pos) {
    if (pos <= 1 || head == nullptr) {
        insertAtBeginning(head, val);
        return;
    }
    Node* ptr = head;
    for (int i = 1; i < pos - 1 && ptr->next != nullptr; i++) {
        ptr = ptr->next;
    }
    Node* newNode = new Node(val);
    newNode->next = ptr->next;
    ptr->next = newNode;
}

void display(Node* head) {
    for (Node* p = head; p != nullptr; p = p->next) {
        cout << p->data << " -> ";
    }
    cout << "NULL" << endl;
}

int main() {
    Node* head = nullptr;
    int v1, v2, v3, vp, pos;
    cout << "Enter values for insEnd, insBeg, insEnd2, and insPos val & pos: ";
    cin >> v1 >> v2 >> v3 >> vp >> pos;

    insertAtEnd(head, v1);
    insertAtBeginning(head, v2);
    insertAtEnd(head, v3);
    insertAtPosition(head, vp, pos);

    cout << "Linked list after insertions: ";
    display(head);
    return 0;
}
```
```stdin
10 5 30 20 3
```

### Code | Singly linked list: delete first, last and given node
```cpp
#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
    Node(int val) : data(val), next(nullptr) {}
};

void insertAtEnd(Node*& head, int val) {
    Node* newNode = new Node(val);
    if (!head) { head = newNode; return; }
    Node* ptr = head;
    while (ptr->next) ptr = ptr->next;
    ptr->next = newNode;
}

void deleteFirst(Node*& head) {
    if (!head) { cout << "Underflow!\n"; return; }
    Node* temp = head;
    head = head->next;
    delete temp;
}

void deleteLast(Node*& head) {
    if (!head) { cout << "Underflow!\n"; return; }
    if (!head->next) {
        delete head;
        head = nullptr;
        return;
    }
    Node* ptr = head;
    while (ptr->next->next != nullptr) ptr = ptr->next;
    delete ptr->next;
    ptr->next = nullptr;
}

void deleteValue(Node*& head, int key) {
    if (!head) { cout << "Underflow!\n"; return; }
    if (head->data == key) { deleteFirst(head); return; }
    Node* prev = head;
    Node* ptr = head->next;
    while (ptr != nullptr && ptr->data != key) {
        prev = ptr;
        ptr = ptr->next;
    }
    if (ptr == nullptr) {
        cout << key << " not found.\n";
        return;
    }
    prev->next = ptr->next;
    delete ptr;
}

void display(Node* head) {
    for (Node* p = head; p != nullptr; p = p->next) {
        cout << p->data << " -> ";
    }
    cout << "NULL" << endl;
}

int main() {
    Node* head = nullptr;
    int n, val, delKey;
    cout << "Enter number of elements: ";
    cin >> n;
    cout << "Enter elements: ";
    for (int i = 0; i < n; i++) {
        cin >> val;
        insertAtEnd(head, val);
    }
    cout << "Enter middle value to delete: ";
    cin >> delKey;

    deleteFirst(head);
    cout << "After deleteFirst: "; display(head);
    deleteLast(head);
    cout << "After deleteLast: "; display(head);
    deleteValue(head, delKey);
    cout << "After deleteValue(" << delKey << "): "; display(head);
    return 0;
}
```
```stdin
5
10 20 30 40 50
30
```

### Videos
- dq3F3e9o2DM | 2.5 Insertion of a Node in Linked List(at Beginning,End,Specified Position)with Code · DSA Tutorials | Jenny's Lectures CS IT
- LyuuqCVkP5I | Introduction to Linked List · Data Structures & Algorithms | Shradha Khapra
- ewCc7O2K5SM | Insertion of a Node in a Linked List Data Structure | CodeWithHarry

## t-dll-cll-header | Doubly, Circular, Header Linked Lists & Array vs Linked List | sims: list?kind=doubly&init=10,20,30&ops=insbeg:5,insend:40,del:20 ; list?kind=circular&init=10,20,30&ops=insbeg:5,insend:40,delbeg

#### 1. Doubly Linked List (DLL)
Each node has **three fields**: `PREV` (pointer to previous node), `INFO` (data), and `NEXT` (pointer to next node). Both ends terminate at `NULL` (`head->prev == NULL`, `tail->next == NULL`).
```text
NULL<-[*|10|*] <-> [*|20|*] <-> [*|30|*]->NULL
```
- **Pros:** Bidirectional traversal; $O(1)$ deletion of a given node `PTR` (no need to scan for predecessor!).
- **Cons:** Extra pointer memory per node; 4 pointer updates during middle insertion/deletion.

#### 2. Circular Linked List (CLL)
The last node's `next` points back to `START` (`head`) instead of `NULL` — there is no `NULL` terminator.
```text
START ---> [ 10 | * ] ---> [ 20 | * ] ---> [ 30 | * ]
              ^                                   |
              +-----------------------------------+
```
- **Traversal:** Use a `do { ... ptr = ptr->next; } while (ptr != head);` loop (checking `head != nullptr` first).
- **Applications:** Round-robin CPU scheduling, multiplayer turn rotation, Josephus problem.

#### 3. Header Linked List
Contains a special **Header Node** at the beginning (`START` points to the header node; the first actual data node is `START->next`). The header node may store metadata such as total node count.
- **Grounded Header List:** Last node's `LINK = NULL`.
- **Circular Header List:** Last node's `LINK = START` (empty list means `START->LINK == START`).
- **Advantage:** Eliminates special `START == NULL` edge cases during insertion/deletion.

#### 4. Array vs Linked List

| Feature | Array | Linked List |
|---|---|---|
| Memory allocation | Static, contiguous | Dynamic, non-contiguous |
| Random access | $O(1)$ via index `A[i]` | $O(n)$ sequential traversal |
| Insert / Delete at start | $O(n)$ (requires shifting) | $O(1)$ (pointer change) |
| Memory overhead | None (data only) | Extra memory for pointer(s) |
| Size flexibility | Fixed (resize is costly) | Grows/shrinks at runtime |
| Cache locality | Excellent | Poor (scattered nodes) |

### Hinglish
Doubly Linked List ek do-tarfa sadak jaisi hai — aage bhi ja sakte ho aur peeche bhi, aur kisi node ko delete karna ho toh pichle node ko dhundhne ki zaroorat nahi! Circular Linked List ek gol chakkar hai jisme last node wapas `START` ko pakadta hai, isliye traversal mein `while(ptr != NULL)` mat likh dena warna infinite loop lag jaayega (`do-while (ptr != head)` use karo). Header node ek guard jaisa hota hai jo empty-list ke jhanjhat khatam karta hai.

### Exam answer
**1. Doubly Linked List (DLL):**
A doubly linked list (two-way list) is a linked list in which every node stores links to both its **previous** and **next** nodes, allowing forward and backward traversal.

**Node Structure:**
```text
+------+------+------+
| PREV | INFO | NEXT |
+------+------+------+
```
```cpp
struct DNode {
    int data;
    DNode* prev;
    DNode* next;
};
```
- `START->prev = NULL` and last node's `next = NULL`.

**Deleting a Given Node `TARGET` in DLL ($O(1)$):**
1. If `TARGET->prev != NULL`, set `TARGET->prev->next = TARGET->next`; else set `START = TARGET->next`.
2. If `TARGET->next != NULL`, set `TARGET->next->prev = TARGET->prev`.
3. Free `TARGET`.

**2. Circular & Header Linked Lists:**
- **Circular Linked List:** Last node points to `START` (`last->next = START`), enabling cyclic traversal without `NULL`.
- **Header Linked List:** Has a dummy header node at `START` (grounded: last `next = NULL`; circular: last `next = START`) to simplify boundary checks.

**3. Array vs Linked List:**

| Point | Array | Linked List |
|---|---|---|
| Memory | Contiguous, fixed size | Non-contiguous, dynamic |
| Access | Direct $O(1)$ | Sequential $O(n)$ |
| Insert / Delete | $O(n)$ due to shifting | $O(1)$ if pointer known |
| Extra space | No pointer overhead | Requires pointer per node |

### Code | Doubly linked list: insert and delete
```cpp
#include <iostream>
using namespace std;

struct DNode {
    int data;
    DNode* prev;
    DNode* next;
    DNode(int val) : data(val), prev(nullptr), next(nullptr) {}
};

void insertFront(DNode*& head, int val) {
    DNode* n = new DNode(val);
    n->next = head;
    if (head != nullptr) head->prev = n;
    head = n;
}

void insertEnd(DNode*& head, int val) {
    DNode* n = new DNode(val);
    if (head == nullptr) { head = n; return; }
    DNode* ptr = head;
    while (ptr->next != nullptr) ptr = ptr->next;
    ptr->next = n;
    n->prev = ptr;
}

void deleteNode(DNode*& head, int key) {
    DNode* ptr = head;
    while (ptr != nullptr && ptr->data != key) ptr = ptr->next;
    if (ptr == nullptr) return;
    if (ptr->prev != nullptr) ptr->prev->next = ptr->next;
    else head = ptr->next;
    if (ptr->next != nullptr) ptr->next->prev = ptr->prev;
    delete ptr;
}

void display(DNode* head) {
    cout << "NULL <-> ";
    for (DNode* p = head; p != nullptr; p = p->next) {
        cout << p->data << " <-> ";
    }
    cout << "NULL" << endl;
}

int main() {
    DNode* head = nullptr;
    int a, b, c, delKey;
    cout << "Enter 3 values (end, end, front) and key to delete: ";
    cin >> a >> b >> c >> delKey;
    insertEnd(head, a);
    insertEnd(head, b);
    insertFront(head, c);
    cout << "DLL before delete: "; display(head);
    deleteNode(head, delKey);
    cout << "DLL after delete:  "; display(head);
    return 0;
}
```
```stdin
10 20 5 10
```

### Code | Circular linked list: insert, delete and display
```cpp
#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
    Node(int val) : data(val), next(nullptr) {}
};

void insertEnd(Node*& head, int val) {
    Node* n = new Node(val);
    if (head == nullptr) {
        head = n;
        n->next = head;
        return;
    }
    Node* ptr = head;
    while (ptr->next != head) ptr = ptr->next;
    ptr->next = n;
    n->next = head;
}

void deleteFirst(Node*& head) {
    if (head == nullptr) { cout << "Underflow!\n"; return; }
    if (head->next == head) {
        delete head;
        head = nullptr;
        return;
    }
    Node* last = head;
    while (last->next != head) last = last->next;
    Node* temp = head;
    head = head->next;
    last->next = head;
    delete temp;
}

void display(Node* head) {
    if (head == nullptr) { cout << "Empty\n"; return; }
    Node* ptr = head;
    do {
        cout << ptr->data << " -> ";
        ptr = ptr->next;
    } while (ptr != head);
    cout << "(back to head)" << endl;
}

int main() {
    Node* head = nullptr;
    int n, val;
    cout << "Enter number of elements: ";
    cin >> n;
    cout << "Enter elements: ";
    for (int i = 0; i < n; i++) {
        cin >> val;
        insertEnd(head, val);
    }
    cout << "Circular list: "; display(head);
    deleteFirst(head);
    cout << "After deleteFirst: "; display(head);
    return 0;
}
```
```stdin
4
10 20 30 40
```

### Videos
- DWpVGpNfDmM | 2.2 Types of Linked List in Data Structures · DSA Full Course | Jenny's Lectures CS IT
- 41lXYJID3OQ | Circular Linked List and Operations in Data Structures (With Notes) | CodeWithHarry
- bO5DasTsaRQ | Doubly Linked List Tutorial | Shradha Khapra

# Unit 3 | Stacks & Queues

## t-stack-basics | Stack: Array & Linked Implementation, PUSH & POP | sims: stack?size=5&ops=push:10,push:20,push:30,pop,push:40&label=Push%20%26%20pop ; stack?size=3&ops=push:10,push:20,push:30,push:40,pop,pop,pop,pop&label=Overflow%20%26%20underflow

A **Stack** is a linear data structure following the **LIFO (Last-In, First-Out)** principle: insertions (**PUSH**) and deletions (**POP**) happen only at one end called **`TOP`**.

#### Array Representation & Boundary Conditions
Using an array `STACK[0..MAXSTK-1]` (0-indexed, as in C++) and index `TOP`, which starts at `-1`:
- Empty / **Underflow:** `TOP == -1`.
- Full / **Overflow:** `TOP == MAXSTK - 1`.

#### Linked Representation of Stack
Each `PUSH` inserts a new node at the **beginning** (`TOP` pointer), and each `POP` deletes the **first** node (`TOP = TOP->next`).
- **Underflow:** `TOP == NULL`.
- **Overflow:** Only when heap memory (`AVAIL`) is exhausted (`new Node` fails).
- **Complexity:** `PUSH`, `POP`, and `PEEK` all run in **$O(1)$** time.

#### Applications of Stack
1. Conversion of arithmetic expressions (**Infix $\to$ Postfix / Prefix**).
2. Evaluation of **Postfix / Prefix** expressions.
3. **Recursion** & function call management (system call stack).
4. Balanced parentheses / syntax checking in compilers.
5. **Backtracking**, Undo/Redo in editors, and **DFS** traversal of graphs.

### Hinglish
Stack bilkul shaadi ki plates ke dher (pile) jaisa hai — jo plate sabse aakhir mein upar rakhi jaati hai (`PUSH`), wahi sabse pehle uthayi jaati hai (`POP`), isliye isko LIFO kehte hain. Exam mein algorithm likhte waqt **Overflow** (`TOP == MAXSTK - 1`) aur **Underflow** (`TOP == -1`) check likhna kabhi mat bhoolna — har saal iske alag marks hote hain!

### Exam answer
**1. Definition:**
A **Stack** is a linear data structure in which insertion (`PUSH`) and deletion (`POP`) are restricted to one end called **`TOP`**, operating on the **LIFO (Last-In, First-Out)** principle.

```text
    PUSH(40) -->  | 40 | <-- TOP
                  | 20 |
                  | 10 |
                  +----+
```

**2. Overflow & Underflow Conditions** (for `STACK[0..MAXSTK-1]`, `TOP` starts at `-1`):
- **Overflow:** Occurs when attempting `PUSH` on a full stack, i.e., `TOP == MAXSTK - 1`.
- **Underflow:** Occurs when attempting `POP` on an empty stack, i.e., `TOP == -1`.

**3. `PUSH(STACK, TOP, MAXSTK, ITEM)` Algorithm:**
1. If `TOP == MAXSTK - 1`, then print `"OVERFLOW"` and Exit.
2. Set `TOP = TOP + 1`.
3. Set `STACK[TOP] = ITEM`.
4. Exit.

**4. `POP(STACK, TOP, ITEM)` Algorithm:**
1. If `TOP == -1`, then print `"UNDERFLOW"` and Exit.
2. Set `ITEM = STACK[TOP]`.
3. Set `TOP = TOP - 1`.
4. Exit.

**Complexity:** $O(1)$ time for both `PUSH` and `POP`.

### Code | Stack using array (push, pop, peek, display)
```cpp
#include <iostream>
using namespace std;

const int MAXSTK = 5;

class Stack {
    int arr[MAXSTK];
    int top;
public:
    Stack() : top(-1) {}

    void push(int item) {
        if (top == MAXSTK - 1) {
            cout << "Stack Overflow! Cannot push " << item << endl;
            return;
        }
        arr[++top] = item;
        cout << "Pushed " << item << endl;
    }

    void pop() {
        if (top == -1) {
            cout << "Stack Underflow!" << endl;
            return;
        }
        cout << "Popped " << arr[top--] << endl;
    }

    void peek() {
        if (top == -1) cout << "Stack is empty." << endl;
        else cout << "Top element: " << arr[top] << endl;
    }

    void display() {
        if (top == -1) { cout << "Stack is empty." << endl; return; }
        cout << "Stack (top to bottom): ";
        for (int i = top; i >= 0; i--) cout << arr[i] << " ";
        cout << endl;
    }
};

int main() {
    Stack st;
    int a, b, c, d;
    cout << "Enter 4 values to push: ";
    cin >> a >> b >> c >> d;
    st.push(a);
    st.push(b);
    st.push(c);
    st.pop();
    st.push(d);
    st.peek();
    st.display();
    return 0;
}
```
```stdin
10 20 30 40
```

### Code | Stack using linked list (push, pop, display)
```cpp
#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
    Node(int val) : data(val), next(nullptr) {}
};

void push(Node*& top, int val) {
    Node* n = new Node(val);
    n->next = top;
    top = n;
    cout << "Pushed " << val << endl;
}

void pop(Node*& top) {
    if (top == nullptr) {
        cout << "Stack Underflow!" << endl;
        return;
    }
    Node* temp = top;
    cout << "Popped " << temp->data << endl;
    top = top->next;
    delete temp;
}

void display(Node* top) {
    if (!top) { cout << "Stack is empty." << endl; return; }
    cout << "Stack: ";
    for (Node* p = top; p != nullptr; p = p->next) cout << p->data << " -> ";
    cout << "NULL" << endl;
}

int main() {
    Node* top = nullptr;
    int a, b, c;
    cout << "Enter 3 values to push: ";
    cin >> a >> b >> c;
    push(top, a);
    push(top, b);
    push(top, c);
    pop(top);
    display(top);
    return 0;
}
```
```stdin
15 25 35
```

### Videos
- VmsTAVpz0xo | 3.2 Implementation of Stack using Array · Data Structure and Algorithm Tutorials | Jenny's Lectures CS IT
- 7m1DMYAbdiY | Stack Data Structure in One Video · Java Placement Course | Apna College
- 0X-fV-1ir9c | Introduction to STACKS · Data Structures & Algorithms · Lecture 66 | Shradha Khapra

## t-infix-postfix-prefix | Infix to Postfix & Prefix Conversion | sims: expr?mode=postfix&e=A%2BB*(Z/D)/E-F*(G-S) ; expr?mode=prefix&e=M/N-O%2BP*Q-M*O

#### Expression Notations
- **Infix:** Operator between operands (`A + B`) — needs parentheses and precedence rules.
- **Postfix (Reverse Polish):** Operator after operands (`A B +`) — parenthesis-free, evaluated left-to-right with one stack pass.
- **Prefix (Polish):** Operator before operands (`+ A B`) — parenthesis-free.

#### Precedence & Associativity Rules
1. Parentheses `( )` (highest)
2. Exponentiation `^` (**Right-to-Left**)
3. Multiplication / Division `*`, `/` (**Left-to-Right**)
4. Addition / Subtraction `+`, `-` (**Left-to-Right**)

On scanning operator `op`: pop stack top while `prec(top) > prec(op)` OR (`prec(top) == prec(op)` and `op != '^'`), then push `op`.

#### Infix $\to$ Postfix Trace (PYQ: `A+B*(Z/D)/E-F*(G-S)`)

| Symbol | Stack | Expression |
|---|---|---|
| `A` | | `A` |
| `+` | `+` | `A` |
| `B` | `+` | `AB` |
| `*` | `+*` | `AB` |
| `(` | `+*( ` | `AB` |
| `Z` | `+*( ` | `ABZ` |
| `/` | `+*(/` | `ABZ` |
| `D` | `+*(/` | `ABZD` |
| `)` | `+*` | `ABZD/` |
| `/` | `+/` | `ABZD/*` |
| `E` | `+/` | `ABZD/*E` |
| `-` | `-` | `ABZD/*E/+` |
| `F` | `-` | `ABZD/*E/+F` |
| `*` | `-*` | `ABZD/*E/+F` |
| `(` | `-*(` | `ABZD/*E/+F` |
| `G` | `-*(` | `ABZD/*E/+FG` |
| `-` | `-*(-` | `ABZD/*E/+FG` |
| `S` | `-*(-` | `ABZD/*E/+FGS` |
| `)` | `-*` | `ABZD/*E/+FGS-` |
| `END` | | **`ABZD/*E/+FGS-*-`** |

#### Infix $\to$ Prefix (Reverse Method)
1. Reverse the infix expression and swap `(` $\leftrightarrow$ `)`.
2. Convert to postfix (note: because the expression is reversed, equal-priority left-associative operators `+,-,*,/` do **not** pop from stack, while `^` pops).
3. Reverse the resulting postfix string to get **Prefix**.

**PYQ 1:** `A+B*(Z/D)/E-F*(G-S)`
- Reversed (with brackets swapped): `(S-G)*F-E/(D/Z)*B+A`
- Postfix of reversed: `SG-F*EDZ/B*/A+-`
- **Prefix:** **`-+A/*B/ZDE*F-GS`**

**PYQ 2:** `M/N-O+P*Q-M*O`
- **Postfix:** **`MN/O-PQ*+MO*-`**
- Reversed: `O*M-Q*P+O-N/M` $\to$ Postfix of rev: `OM*QP*ONM/-+-` $\to$ **Prefix:** **`-+-/MNO*PQ*MO`**

### Hinglish
Postfix mein operator baad mein aata hai aur brackets ki tension khatam ho jaati hai. Equal priority wale operators (jaise `+` aur `-`, ya `*` aur `/`) jab aamne-saamne aayein toh stack ke top wale ko pehle pop karo, sirf `^` right-associative hai toh wo nahi pop hota. Prefix nikalne ka sabse mast shortcut hai **Reverse Method**: expression ulta karo (brackets palat ke), postfix nikalo, aur result ko wapas ulta kar do!

### Exam answer
**Problem (PYQ CT-2 2025):** Convert `A/B*C^D+E-F*G+H/I-J*K+L-M-N` to Postfix and Prefix.

**1. Infix $\to$ Postfix Table:**

| Symbol | Stack | Expression |
|---|---|---|
| `A` | | `A` |
| `/` | `/` | `A` |
| `B` | `/` | `AB` |
| `*` | `*` | `AB/` |
| `C` | `*` | `AB/C` |
| `^` | `*^` | `AB/C` |
| `D` | `*^` | `AB/CD` |
| `+` | `+` | `AB/CD^*` |
| `E` | `+` | `AB/CD^*E` |
| `-` | `-` | `AB/CD^*E+` |
| `F` | `-` | `AB/CD^*E+F` |
| `*` | `-*` | `AB/CD^*E+F` |
| `G` | `-*` | `AB/CD^*E+FG` |
| `+` | `+` | `AB/CD^*E+FG*-` |
| `H` | `+` | `AB/CD^*E+FG*-H` |
| `/` | `+/` | `AB/CD^*E+FG*-H` |
| `I` | `+/` | `AB/CD^*E+FG*-HI` |
| `-` | `-` | `AB/CD^*E+FG*-HI/+` |
| `J` | `-` | `AB/CD^*E+FG*-HI/+J` |
| `*` | `-*` | `AB/CD^*E+FG*-HI/+J` |
| `K` | `-*` | `AB/CD^*E+FG*-HI/+JK` |
| `+` | `+` | `AB/CD^*E+FG*-HI/+JK*-` |
| `L` | `+` | `AB/CD^*E+FG*-HI/+JK*-L` |
| `-` | `-` | `AB/CD^*E+FG*-HI/+JK*-L+` |
| `M` | `-` | `AB/CD^*E+FG*-HI/+JK*-L+M` |
| `-` | `-` | `AB/CD^*E+FG*-HI/+JK*-L+M-` |
| `N` | `-` | `AB/CD^*E+FG*-HI/+JK*-L+M-N` |
| `END` | | **`AB/CD^*E+FG*-HI/+JK*-L+M-N-`** |

**2. Infix $\to$ Prefix (Reverse Method):**
- **Reversed expression:** `N-M-L+K*J-I/H+G*F-E+D^C*B/A`
- **Postfix of reversed** (equal-priority L$\to$R operators do not pop; `^` pops):
  `NMLKJ*IH/GF*EDC^BA/*+-+-+--`
- **Reverse the result to get Prefix:**
  **`--+-+-+*/AB^CDE*FG/HI*JKLMN`**

### Code | Infix to postfix conversion using stack
```cpp
#include <iostream>
using namespace std;

int prec(char c) {
    if (c == '^') return 3;
    if (c == '*' || c == '/') return 2;
    if (c == '+' || c == '-') return 1;
    return 0;
}

bool isOperand(char c) {
    return (c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z') || (c >= '0' && c <= '9');
}

void infixToPostfix(const char infix[], char postfix[]) {
    char st[200];
    int top = -1, k = 0;

    for (int i = 0; infix[i] != '\0'; i++) {
        char ch = infix[i];
        if (isOperand(ch)) {
            postfix[k++] = ch;
        } else if (ch == '(') {
            st[++top] = ch;
        } else if (ch == ')') {
            while (top != -1 && st[top] != '(') {
                postfix[k++] = st[top--];
            }
            if (top != -1) top--; // pop '('
        } else {
            while (top != -1 && st[top] != '(' &&
                   (prec(st[top]) > prec(ch) || (prec(st[top]) == prec(ch) && ch != '^'))) {
                postfix[k++] = st[top--];
            }
            st[++top] = ch;
        }
    }
    while (top != -1) postfix[k++] = st[top--];
    postfix[k] = '\0';
}

int main() {
    char infix[200], postfix[200];
    cout << "Enter infix expression (no spaces): ";
    cin >> infix;
    infixToPostfix(infix, postfix);
    cout << "Postfix expression: " << postfix << endl;
    return 0;
}
```
```stdin
A+B*(Z/D)/E-F*(G-S)
```

### Videos
- PAceaOSnxQs | 3.6 Infix to Postfix using Stack · Data Structure and Algorithm | Jenny's Lectures CS IT
- 422Q_yx2yA8 | Infix, Prefix and Postfix Expressions | CodeWithHarry
- N1Sr-j-cf4c | Lec-40: Infix to postfix Conversion using Stack · Infix➡️Postfix Conversion with examples | Gate Smashers

## t-postfix-eval-recursion | Postfix Evaluation & Recursion Basics | sims: expr?mode=eval&e=562%2B*84/-

#### Evaluating a Postfix Expression
Compilers evaluate postfix expressions in a single left-to-right scan using an **operand stack**:
1. Add a right sentinel `)` or scan until end of expression.
2. If symbol is an **operand**, `PUSH` its numeric value onto `STACK`.
3. If symbol is an **operator `op`**:
   - `POP` top element into `B` (second operand).
   - `POP` next element into `A` (first operand).
   - Compute `VAL = A op B` (**order matters for `-`, `/`, `^`**) and `PUSH(VAL)`.
4. When scan finishes, the final result is on `TOP` of `STACK`.

**Trace on `5 6 2 + * 8 4 / -`** (infix `(5 * (6 + 2)) - (8 / 4)`):

| Symbol | Action | Stack (bottom $\to$ top) |
|---|---|---|
| `5` | Push `5` | `5` |
| `6` | Push `6` | `5, 6` |
| `2` | Push `2` | `5, 6, 2` |
| `+` | Pop `B=2, A=6`; Push `6+2=8` | `5, 8` |
| `*` | Pop `B=8, A=5`; Push `5*8=40` | `40` |
| `8` | Push `8` | `40, 8` |
| `4` | Push `4` | `40, 8, 4` |
| `/` | Pop `B=4, A=8`; Push `8/4=2` | `40, 2` |
| `-` | Pop `B=2, A=40`; Push `40-2=38` | **`38`** |

#### Recursion Basics
**Recursion** is a technique where a function calls itself directly or indirectly to solve smaller subproblems. Every recursive function requires:
1. **Base Case:** Condition that stops recursion (prevents infinite recursion / stack overflow).
2. **Recursive Case:** Reduces the problem toward the base case.

The OS uses the **system call stack** to store each call's activation record (parameters, local variables, return address). Classic examples: **Factorial** ($n! = n \cdot (n-1)!$), **Fibonacci**, **Tower of Hanoi**, and **Quick/Merge Sort**.

### Hinglish
Postfix evaluation mein sabse badi galti `A - B` ki jagah `B - A` kar dena hoti hai! Yaad rakho: jo pehle pop hota hai wo right operand `B` hai, aur jo doosra pop hota hai wo left operand `A` hai — hamesha `A op B` calculate karo. Aur recursion ke peeche bhi system ka apna **stack** kaam karta hai jo har call ka return address aur local values sambhal kar rakhta hai.

### Exam answer
**1. Algorithm: Evaluate Postfix Expression `P`**
1. Scan `P` from left to right; for each symbol `X`:
2. If `X` is an operand, `PUSH(STACK, X)`.
3. If `X` is a binary operator `op`:
   a. `B = POP(STACK)` (top operand).
   b. `A = POP(STACK)` (next operand).
   c. Compute `R = A op B`.
   d. `PUSH(STACK, R)`.
4. After all symbols are scanned, set `VALUE = POP(STACK)`.
5. Exit.

**2. Worked Example:** Evaluate `5 6 2 + * 8 4 / -`.
- Push `5, 6, 2` $\implies$ Stack: `[5, 6, 2]`.
- On `+`: `B = 2, A = 6` $\implies$ `6 + 2 = 8` $\implies$ Stack: `[5, 8]`.
- On `*`: `B = 8, A = 5` $\implies$ `5 * 8 = 40` $\implies$ Stack: `[40]`.
- Push `8, 4` $\implies$ Stack: `[40, 8, 4]`.
- On `/`: `B = 4, A = 8` $\implies$ `8 / 4 = 2` $\implies$ Stack: `[40, 2]`.
- On `-`: `B = 2, A = 40` $\implies$ `40 - 2 = 38` $\implies$ Stack: `[38]`.
- **Result = `38`**.

**3. Role of Stack in Recursion:**
When a recursive function calls itself, each active call pushes an activation frame (arguments, local variables, return address) onto the **runtime call stack** in LIFO order. When the base case returns, frames pop one by one until the original caller resumes.

### Code | Postfix expression evaluation using stack
```cpp
#include <iostream>
using namespace std;

int powerInt(int base, int exp) {
    int res = 1;
    for (int i = 0; i < exp; i++) res *= base;
    return res;
}

int evalPostfix(const char expr[]) {
    int st[200];
    int top = -1;
    for (int i = 0; expr[i] != '\0'; i++) {
        char ch = expr[i];
        if (ch >= '0' && ch <= '9') {
            st[++top] = ch - '0';
        } else {
            int b = st[top--];
            int a = st[top--];
            if (ch == '+') st[++top] = a + b;
            else if (ch == '-') st[++top] = a - b;
            else if (ch == '*') st[++top] = a * b;
            else if (ch == '/') st[++top] = a / b;
            else if (ch == '^') st[++top] = powerInt(a, b);
        }
    }
    return st[top];
}

int main() {
    char expr[200];
    cout << "Enter single-digit postfix expression: ";
    cin >> expr;
    cout << "Evaluated value: " << evalPostfix(expr) << endl;
    return 0;
}
```
```stdin
562+*84/-
```

### Code | Recursion example: factorial using call stack
```cpp
#include <iostream>
using namespace std;

long long factorial(int n) {
    if (n <= 1) return 1; // Base case
    return n * factorial(n - 1); // Recursive case
}

int main() {
    int n;
    cout << "Enter a non-negative integer: ";
    cin >> n;
    cout << "Factorial of " << n << " is " << factorial(n) << endl;
    return 0;
}
```
```stdin
6
```

### Videos
- MeRb_1bddWg | Evaluation of Prefix and Postfix expressions using stack | mycodeschool
- u3paQa8KXu0 | 3.10 Postfix Expression Evaluation using Stack · Data Structures and Algorithms | Jenny's Lectures CS IT
- dc4bfoxIbu8 | Lec-42: Postfix Expression Evaluation · Stack Application · Data Structure | Gate Smashers

## t-queue-linear | Queue: Array & Linked Implementation, Enqueue & Dequeue | sims: queue?kind=linear&size=5&ops=enq:10,enq:20,enq:30,deq,enq:40&label=Enqueue%20%26%20dequeue ; queue?kind=linear&size=4&ops=enq:10,enq:20,enq:30,enq:40,deq,deq,enq:50&label=False%20overflow ; queue?kind=linear&size=4&ops=enq:10,deq,deq&label=Underflow

A **Queue** is a linear data structure following the **FIFO (First-In, First-Out)** principle: insertions (**Enqueue**) happen at **`REAR`**, and deletions (**Dequeue**) happen at **`FRONT`**.

```text
FRONT ---> | 10 | 20 | 30 |   |   | <--- REAR (insert here)
  (delete)   0    1    2   3   4
```

#### Operations & Boundary Conditions (0-Based Array `Q[0..MAX-1]`)
- **Initial (Empty) State:** `FRONT = -1`, `REAR = -1`.
- **Underflow (Empty):** `FRONT == -1 || FRONT > REAR`.
- **Overflow (Full):** `REAR == MAX - 1`.
- **Operations:** `Create` (initialize `FRONT = REAR = -1`), `Enqueue` (insert at `REAR`), `Dequeue` (delete at `FRONT`), `IsFull`, `IsEmpty`.
- **Drawback of Linear Array Queue:** **False Overflow** — once `REAR` reaches `MAX - 1`, no new element can be inserted even if earlier slots (`0..FRONT-1`) became free after dequeues. (Solved by **Circular Queue**.)

#### Linked Representation of Queue
Maintains two pointers `front` and `rear`:
- **Enqueue:** Allocate node `n`; if `rear == NULL`, set `front = rear = n`; else `rear->next = n; rear = n`.
- **Dequeue:** If `front == NULL` $\implies$ Underflow; else remove `front`, advance `front = front->next`, and if `front == NULL` set `rear = NULL`.
- Both operations take **$O(1)$** time with no fixed capacity limit.

#### Queue using Two Stacks
A queue can be built from two stacks `S1` and `S2` (each an array stack with `TOP = -1` when empty). A stack reverses order (LIFO), and pouring one stack into another reverses it again, so the oldest element comes out first (FIFO).

**Method 1: costly dequeue (usual exam answer)**
- **Enqueue(x):** `PUSH(S1, x)`. $O(1)$
- **Dequeue():**
  1. If `S1` and `S2` are both empty $\implies$ **Underflow**.
  2. If `S2` is empty, `POP` every element from `S1` and `PUSH` it onto `S2` (this reverses the order).
  3. `POP(S2)` and return it; this is the front of the queue.
- Each element is pushed and popped at most twice, so dequeue is **$O(1)$ amortised** ($O(n)$ in the worst single call).

**Method 2: costly enqueue**
- **Enqueue(x):** move all of `S1` to `S2`, `PUSH(S1, x)`, then move all of `S2` back to `S1`. $O(n)$
- **Dequeue():** `POP(S1)`. $O(1)$

```text
Enqueue 10, 20, 30           Dequeue (S2 empty, so transfer)
S1: | 30 | <- TOP            S1: (empty)    S2: | 10 | <- TOP  -> POP gives 10
    | 20 |                                      | 20 |
    | 10 |                                      | 30 |
S2: (empty)
```

**Overflow:** the queue is full when `S1` is full (`TOP1 == MAX - 1`) and cannot be emptied into `S2`, i.e. `S2` is not empty.

### Hinglish
Queue matlab ticket counter ya canteen ki line — jo sabse pehle aata hai (`FRONT`), wahi sabse pehle ticket lekar nikalta hai (`Dequeue`), aur naya banda hamesha piche lagta hai (`REAR`, `Enqueue`). Linear array queue ki ek badi dikkat hai **False Overflow**: aage se log nikal jaate hain par `REAR` aakhri index par atak jaata hai, toh array khali hote hue bhi "Queue Full" bol deta hai! Do stacks se bhi queue ban jaati hai: `S1` mein push karo, aur nikalte waqt agar `S2` khaali hai toh `S1` ko poora `S2` mein ulat do — ulti cheez ko ek baar aur ulto toh seedhi ho jaati hai, isliye sabse purana element sabse pehle nikalta hai!

### Exam answer
**1. Definition:**
A **Queue** is a linear **FIFO (First-In, First-Out)** data structure where elements are inserted at **`REAR`** (Enqueue) and deleted from **`FRONT`** (Dequeue).

**2. Underflow & Overflow Conditions** (Array `Q[0..MAX-1]`):
- **Underflow (Empty):** `FRONT == -1 || FRONT > REAR`.
- **Overflow (Full):** `REAR == MAX - 1`.

**3. Enqueue (Insertion) Algorithm:**
1. If `REAR == MAX - 1`, print `"OVERFLOW"` and Exit.
2. If `FRONT == -1` (queue was empty), set `FRONT = 0` and `REAR = 0`.
   Else set `REAR = REAR + 1`.
3. Set `Q[REAR] = ITEM`.
4. Exit.

**4. Dequeue (Deletion) Algorithm:**
1. If `FRONT == -1 || FRONT > REAR`, print `"UNDERFLOW"` and Exit.
2. Set `ITEM = Q[FRONT]`.
3. If `FRONT == REAR` (only one element was left), set `FRONT = -1` and `REAR = -1`.
   Else set `FRONT = FRONT + 1`.
4. Exit.

**Complexity:** $O(1)$ time for both Enqueue and Dequeue.

### Code | Linear queue using array (enqueue, dequeue, display)
```cpp
#include <iostream>
using namespace std;

const int MAXQ = 5;

class Queue {
    int arr[MAXQ];
    int front, rear;
public:
    Queue() : front(-1), rear(-1) {}

    bool isFull() { return rear == MAXQ - 1; }
    bool isEmpty() { return front == -1 || front > rear; }

    void enqueue(int item) {
        if (isFull()) {
            cout << "Queue Overflow! Cannot insert " << item << endl;
            return;
        }
        if (front == -1) front = 0;
        arr[++rear] = item;
        cout << "Enqueued " << item << endl;
    }

    void dequeue() {
        if (isEmpty()) {
            cout << "Queue Underflow!" << endl;
            return;
        }
        cout << "Dequeued " << arr[front] << endl;
        if (front == rear) front = rear = -1;
        else front++;
    }

    void display() {
        if (isEmpty()) { cout << "Queue is empty." << endl; return; }
        cout << "Queue: ";
        for (int i = front; i <= rear; i++) cout << arr[i] << " ";
        cout << endl;
    }
};

int main() {
    Queue q;
    int a, b, c, d;
    cout << "Enter 4 values to enqueue: ";
    cin >> a >> b >> c >> d;
    q.enqueue(a);
    q.enqueue(b);
    q.enqueue(c);
    q.dequeue();
    q.enqueue(d);
    q.display();
    return 0;
}
```
```stdin
10 20 30 40
```

### Code | Queue using linked list (enqueue, dequeue, display)
```cpp
#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
    Node(int val) : data(val), next(nullptr) {}
};

class LinkedQueue {
    Node *front, *rear;
public:
    LinkedQueue() : front(nullptr), rear(nullptr) {}

    void enqueue(int val) {
        Node* n = new Node(val);
        if (rear == nullptr) {
            front = rear = n;
        } else {
            rear->next = n;
            rear = n;
        }
        cout << "Enqueued " << val << endl;
    }

    void dequeue() {
        if (front == nullptr) {
            cout << "Queue Underflow!" << endl;
            return;
        }
        Node* temp = front;
        cout << "Dequeued " << temp->data << endl;
        front = front->next;
        if (front == nullptr) rear = nullptr;
        delete temp;
    }

    void display() {
        if (!front) { cout << "Queue is empty." << endl; return; }
        cout << "Queue: ";
        for (Node* p = front; p != nullptr; p = p->next) cout << p->data << " -> ";
        cout << "NULL" << endl;
    }
};

int main() {
    LinkedQueue q;
    int a, b, c;
    cout << "Enter 3 values to enqueue: ";
    cin >> a >> b >> c;
    q.enqueue(a);
    q.enqueue(b);
    q.enqueue(c);
    q.dequeue();
    q.display();
    return 0;
}
```
```stdin
10 20 30
```

### Code | Queue using two stacks (enqueue, dequeue, display)
```cpp
#include <iostream>
using namespace std;

const int MAX = 50;

class Stack {
    int arr[MAX];
    int top;
public:
    Stack() : top(-1) {}
    bool isEmpty() { return top == -1; }
    bool isFull() { return top == MAX - 1; }
    void push(int x) { arr[++top] = x; }
    int pop() { return arr[top--]; }
    int size() { return top + 1; }
    int at(int i) { return arr[i]; }   // i = 0 is the bottom
};

class QueueTwoStacks {
    Stack s1, s2;   // s1 takes new elements, s2 gives out the oldest
public:
    void enqueue(int x) {
        if (s1.isFull()) { cout << "Queue Overflow!" << endl; return; }
        s1.push(x);
        cout << "Enqueued " << x << endl;
    }

    void dequeue() {
        if (s1.isEmpty() && s2.isEmpty()) { cout << "Queue Underflow!" << endl; return; }
        if (s2.isEmpty()) {
            while (!s1.isEmpty()) s2.push(s1.pop());   // reverse S1 into S2
        }
        cout << "Dequeued " << s2.pop() << endl;
    }

    void display() {
        if (s1.isEmpty() && s2.isEmpty()) { cout << "Queue is empty." << endl; return; }
        cout << "Queue (front to rear): ";
        for (int i = s2.size() - 1; i >= 0; i--) cout << s2.at(i) << " ";   // S2 from its top
        for (int i = 0; i < s1.size(); i++) cout << s1.at(i) << " ";         // S1 from its bottom
        cout << endl;
    }
};

int main() {
    QueueTwoStacks q;
    int n, x;
    cout << "How many values to enqueue? ";
    cin >> n;
    cout << "Enter " << n << " values: ";
    for (int i = 0; i < n; i++) { cin >> x; q.enqueue(x); }
    q.display();
    q.dequeue();
    q.dequeue();
    cout << "Enter one more value: ";
    cin >> x;
    q.enqueue(x);
    q.display();
    return 0;
}
```
```stdin
4
10 20 30 40
50
```

### Videos
- YqrFeU90Coo | 4.2 Implementation of Queue using Arrays · Data Structures & Algorithm Tutorials | Jenny's Lectures CS IT
- okr-XE8yTO8 | Data structures: Array implementation of Queue | mycodeschool
- va_6RmSrKCg | Complete Queue Data Structure · in One Shot · Java Placement Course | Apna College

## t-queue-variants | Circular Queue, Deque & Priority Queue | sims: queue?kind=circular&size=5&ops=enq:10,enq:20,enq:30,enq:40,deq,deq,enq:50,enq:60&label=Circular%20wrap-around ; queue?kind=circular&size=4&ops=enq:10,enq:20,enq:30,enq:40,deq,enq:50,enq:60&label=Circular%20overflow ; queue?kind=deque&size=5&ops=insr:10,insr:20,insf:5,delf,delr&label=Deque

#### 1. Circular Queue
A **Circular Queue** treats a linear array `CQ[0..MAX-1]` as a ring so that `REAR` wraps back to index `0` after `MAX - 1`, eliminating false overflow.
- **Underflow (Empty):** `FRONT == -1`.
- **Overflow (Full):** `(REAR + 1) % MAX == FRONT`.
- **Enqueue:** If `FRONT == -1`, set `FRONT = REAR = 0`; else `REAR = (REAR + 1) % MAX`. Store `CQ[REAR] = ITEM`.
- **Dequeue:** Read `CQ[FRONT]`. If `FRONT == REAR`, set `FRONT = REAR = -1`; else `FRONT = (FRONT + 1) % MAX`.

#### 2. Deque (Double-Ended Queue)
A **Deque** is a linear list in which elements can be **inserted and deleted at both ends** (`FRONT` and `REAR`), though not in the middle.

Two restricted variants:
1. **Input-Restricted Deque:** Insertion allowed at **one end only** (e.g., `REAR`), deletion allowed at **both ends** (`FRONT` and `REAR`).
2. **Output-Restricted Deque:** Deletion allowed at **one end only** (e.g., `FRONT`), insertion allowed at **both ends** (`FRONT` and `REAR`).

#### 3. Priority Queue
A **Priority Queue** is a collection where each element is assigned a **priority**:
- Elements with **higher priority** are processed before lower-priority elements.
- Two elements with the **same priority** are processed in **FIFO order** (arrival order).
- **Implementations:** Sorted/unsorted array, sorted linked list ($O(n)$ insert, $O(1)$ delete-max), or binary **Heap** ($O(\log n)$ insert and delete-max).

### Hinglish
Circular Queue ne linear queue ki false overflow wali bimaari theek kar di — `% MAX` lagao aur `REAR` seedha index `0` par ghoom ke aa jaata hai! Deque matlab aisi line jisme aage aur piche dono taraf se entry-exit ho sakti hai (input-restricted mein entry 1 side se, exit 2 side se; output-restricted mein entry 2 side se, exit 1 side se). Priority Queue hospital ke emergency ward jaisi hai — line mein baad mein aane wala bhi agar zyada critical (high priority) hai toh pehle andar jaayega.

### Exam answer
**1. Circular Queue:**
A circular queue connects the last position back to the first (`(index + 1) % MAX`) to reuse freed slots at the front.
- **Empty (Underflow):** `FRONT == -1`
- **Full (Overflow):** `(REAR + 1) % MAX == FRONT`
- **Enqueue:** Check full; if empty set `FRONT = REAR = 0`, else `REAR = (REAR + 1) % MAX`; `CQ[REAR] = ITEM`.
- **Dequeue:** Check empty; `ITEM = CQ[FRONT]`; if `FRONT == REAR` set `FRONT = REAR = -1`, else `FRONT = (FRONT + 1) % MAX`.

**2. Deque (Double-Ended Queue):**
A **Deque** allows insertion and deletion at **both** `FRONT` and `REAR` ends.
- **Input-Restricted Deque:** Insertion at one end only; deletion at both ends.
- **Output-Restricted Deque:** Deletion at one end only; insertion at both ends.

```text
Input-Restricted:  del <-- [FRONT..REAR] <--> ins/del
Output-Restricted: ins/del <--> [FRONT..REAR] <-- ins
```

**3. Priority Queue:**
A queue where every element has a priority; highest-priority element is dequeued first, and equal-priority elements follow FIFO order (used in CPU scheduling and Dijkstra's algorithm).

### Code | Circular queue using array
```cpp
#include <iostream>
using namespace std;

const int MAXC = 5;

class CircularQueue {
    int arr[MAXC];
    int front, rear;
public:
    CircularQueue() : front(-1), rear(-1) {}

    bool isFull() { return (rear + 1) % MAXC == front; }
    bool isEmpty() { return front == -1; }

    void enqueue(int item) {
        if (isFull()) {
            cout << "Circular Queue Overflow! Cannot insert " << item << endl;
            return;
        }
        if (front == -1) front = rear = 0;
        else rear = (rear + 1) % MAXC;
        arr[rear] = item;
        cout << "Enqueued " << item << endl;
    }

    void dequeue() {
        if (isEmpty()) {
            cout << "Circular Queue Underflow!" << endl;
            return;
        }
        cout << "Dequeued " << arr[front] << endl;
        if (front == rear) front = rear = -1;
        else front = (front + 1) % MAXC;
    }

    void display() {
        if (isEmpty()) { cout << "Queue is empty." << endl; return; }
        cout << "Circular Queue: ";
        int i = front;
        while (true) {
            cout << arr[i] << " ";
            if (i == rear) break;
            i = (i + 1) % MAXC;
        }
        cout << endl;
    }
};

int main() {
    CircularQueue cq;
    int a, b, c, d, e, f;
    cout << "Enter 6 values (4 enq, then after 2 deq, 2 more enq): ";
    cin >> a >> b >> c >> d >> e >> f;
    cq.enqueue(a); cq.enqueue(b); cq.enqueue(c); cq.enqueue(d);
    cq.dequeue(); cq.dequeue();
    cq.enqueue(e); cq.enqueue(f);
    cq.display();
    return 0;
}
```
```stdin
10 20 30 40 50 60
```

### Code | Deque using circular array
```cpp
#include <iostream>
using namespace std;

const int MAXD = 5;

class Deque {
    int arr[MAXD];
    int front, rear;
public:
    Deque() : front(-1), rear(-1) {}

    bool isFull() { return (front == 0 && rear == MAXD - 1) || (front == rear + 1); }
    bool isEmpty() { return front == -1; }

    void insertFront(int x) {
        if (isFull()) { cout << "Overflow!\n"; return; }
        if (front == -1) front = rear = 0;
        else if (front == 0) front = MAXD - 1;
        else front--;
        arr[front] = x;
    }

    void insertRear(int x) {
        if (isFull()) { cout << "Overflow!\n"; return; }
        if (front == -1) front = rear = 0;
        else rear = (rear + 1) % MAXD;
        arr[rear] = x;
    }

    void deleteFront() {
        if (isEmpty()) { cout << "Underflow!\n"; return; }
        cout << "Deleted front: " << arr[front] << endl;
        if (front == rear) front = rear = -1;
        else front = (front + 1) % MAXD;
    }

    void deleteRear() {
        if (isEmpty()) { cout << "Underflow!\n"; return; }
        cout << "Deleted rear: " << arr[rear] << endl;
        if (front == rear) front = rear = -1;
        else if (rear == 0) rear = MAXD - 1;
        else rear--;
    }

    void display() {
        if (isEmpty()) { cout << "Empty\n"; return; }
        cout << "Deque: ";
        int i = front;
        while (true) {
            cout << arr[i] << " ";
            if (i == rear) break;
            i = (i + 1) % MAXD;
        }
        cout << endl;
    }
};

int main() {
    Deque dq;
    int a, b, c;
    cout << "Enter 3 values (insRear, insRear, insFront): ";
    cin >> a >> b >> c;
    dq.insertRear(a);
    dq.insertRear(b);
    dq.insertFront(c);
    dq.display();
    dq.deleteFront();
    dq.deleteRear();
    dq.display();
    return 0;
}
```
```stdin
10 20 5
```

### Videos
- pqg0SOPRlJ4 | 4.7 DEQUE in Data Structure · Introduction to DEQue - Double Ended Queue | Jenny's Lectures CS IT
- KqTJ5MAUj80 | Introduction to Circular Queue in Data Structures | CodeWithHarry
- m9SVfOYTaBQ | Priority Queue Explained in Hindi l Data Structure | 5 Minutes Engineering
