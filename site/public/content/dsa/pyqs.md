## p-25e-q1 | End-sem 2025-26 | U1 | 4 | topics: t-ds-intro | sim:
### Q
What are the basic operations that can be performed on data structures?
### A
The six fundamental operations performed on any data structure are:

1. **Traversing:** Accessing and processing every element in the data structure exactly once (e.g., printing all elements of an array or linked list).
2. **Searching:** Finding the location (`LOC`) of a specific element (`ITEM`) that satisfies a given condition (e.g., Linear Search, Binary Search).
3. **Inserting:** Adding a new element to the data structure at the beginning, end, or a specified position (requires checking for **Overflow** in fixed-size structures).
4. **Deleting:** Removing an existing element from the data structure and updating links or shifting elements (requires checking for **Underflow** when empty).
5. **Sorting:** Arranging elements in a specific logical order — ascending or descending (e.g., Quick Sort, Merge Sort, Insertion Sort).
6. **Merging:** Combining two already sorted lists/structures into a single sorted structure.

*(Two auxiliary operations often used with these are **Creating/Initializing** and **Updating** an element.)*

## p-25e-q2 | End-sem 2025-26 | U1 | 8 | topics: t-searching | sim: search?algo=binary&data=10,20,30,40,50,60,70,80,90,100&item=100
### Q
Given sorted 10 elements array `DATA` – `10, 20, 30, 40, 50, 60, 70, 80, 90, 100`. Apply binary search for:
A. `ITEM = 10`
B. `ITEM = 100`
### A
Let `DATA[1..10] = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]` using **1-based indexing** ($N = 10$).
In each step, $\text{MID} = \lfloor (\text{BEG} + \text{END}) / 2 \rfloor$.

#### A. Search for `ITEM = 10`

| Step | `BEG` | `END` | `MID` | `DATA[MID]` | Comparison with `10` | Action |
|---|---|---|---|---|---|---|
| 1 | 1 | 10 | $\lfloor 11/2 \rfloor = 5$ | `50` | `10 < 50` | `END = MID - 1 = 4` |
| 2 | 1 | 4 | $\lfloor 5/2 \rfloor = 2$ | `20` | `10 < 20` | `END = MID - 1 = 1` |
| 3 | 1 | 1 | $\lfloor 2/2 \rfloor = 1$ | `10` | `10 == 10` | **Found at `LOC = 1`** |

$$\boxed{\text{ITEM } = 10 \text{ found at position } \text{LOC} = 1 \text{ (after 3 comparisons)}}$$

#### B. Search for `ITEM = 100`

| Step | `BEG` | `END` | `MID` | `DATA[MID]` | Comparison with `100` | Action |
|---|---|---|---|---|---|---|
| 1 | 1 | 10 | $\lfloor 11/2 \rfloor = 5$ | `50` | `100 > 50` | `BEG = MID + 1 = 6` |
| 2 | 6 | 10 | $\lfloor 16/2 \rfloor = 8$ | `80` | `100 > 80` | `BEG = MID + 1 = 9` |
| 3 | 9 | 10 | $\lfloor 19/2 \rfloor = 9$ | `90` | `100 > 90` | `BEG = MID + 1 = 10` |
| 4 | 10 | 10 | $\lfloor 20/2 \rfloor = 10$ | `100` | `100 == 100` | **Found at `LOC = 10`** |

$$\boxed{\text{ITEM } = 100 \text{ found at position } \text{LOC} = 10 \text{ (after 4 comparisons)}}$$

**Time Complexity:** $O(\log_2 n)$.

## p-25e-q2or | End-sem 2025-26 | U1 | 8 | topics: t-ds-intro,t-simple-sorts | sim: sort?algo=insertion&data=67,44,82,17,20
### Q
A) Define data structure and also write types of data structure?
B) Write the code for insertion sort algorithm and sort the following data using insertion sort algorithm: `67, 44, 82, 17, 20`
### A
#### A) Definition & Types of Data Structure
A **data structure** is a logical and mathematical model for organizing, storing, and managing data in computer memory so that operations (searching, insertion, deletion, sorting) can be performed efficiently.

```text
                  Data Structures
                 /               \
          Primitive             Non-Primitive
    (int, float, char,         /             \
      double, pointer)     Linear          Non-Linear
                  (Array, Linked List,    (Tree, Graph)
                     Stack, Queue)
```

1. **Primitive Data Structures:** Basic built-in types directly operated upon by machine instructions (`int`, `float`, `char`, `double`, `bool`, pointers).
2. **Non-Primitive Data Structures:** Derived structures storing collections with relationships:
   - **Linear:** Elements are arranged sequentially in a single level (`Array`, `Linked List`, `Stack`, `Queue`).
   - **Non-Linear:** Elements are arranged hierarchically or as networks (`Tree`, `Graph`).

#### B) Insertion Sort Code (C++) & Trace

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
    cout << "Sorted array: ";
    for (int i = 0; i < n; i++) cout << a[i] << " ";
    cout << endl;
    return 0;
}
```

**Trace on `67, 44, 82, 17, 20`** ($n = 5$):

| Pass | `key` (`a[i]`) | Shifts in sorted prefix | Array after pass |
|---|---|---|---|
| Initial | — | — | `67, 44, 82, 17, 20` |
| Pass 1 (`i=1`) | `44` | `67` shifts right | **`44, 67`**, `82, 17, 20` |
| Pass 2 (`i=2`) | `82` | None (`82 > 67`) | **`44, 67, 82`**, `17, 20` |
| Pass 3 (`i=3`) | `17` | `82, 67, 44` shift right | **`17, 44, 67, 82`**, `20` |
| Pass 4 (`i=4`) | `20` | `82, 67, 44` shift right | **`17, 20, 44, 67, 82`** |

$$\boxed{\text{Sorted Array: } 17, 20, 44, 67, 82}$$

**Complexity:** Best $O(n)$, Average & Worst $O(n^2)$, Space $O(1)$.

## p-25e-q3 | End-sem 2025-26 | U2 | 4 | topics: t-sll-basics | sim: list?kind=singly&init=10,20,30
### Q
What is Singly Linked list? Explain the structure of a node in a Singly linked list? What is underflow (empty) condition in SLL?
### A
**1. Singly Linked List (SLL):**
A **Singly Linked List** (one-way list) is a linear dynamic data structure consisting of a sequence of **nodes** stored at non-contiguous memory locations, where each node points only to the next node in the sequence. A pointer `START` (or `HEAD`) stores the address of the first node, and the last node's link stores `NULL`.

**2. Structure of a Node:**
Each node has two fields:
- `INFO` (`data`): stores the element value.
- `LINK` (`next`): stores the memory address of the next node.

```text
  START
   |
   v
+------+------+     +------+------+     +------+------+
|  10  |  *---+---->|  20  |  *---+---->|  30  | NULL |
+------+------+     +------+------+     +------+------+
  INFO   LINK
```

In C++:
```cpp
struct Node {
    int data;
    Node* next;
    Node(int val) : data(val), next(nullptr) {}
};
```

**3. Underflow (Empty) Condition in SLL:**
Underflow occurs when we attempt to delete or access a node from an **empty** linked list. The condition for an empty SLL is:
$$\boxed{\text{START} == \text{NULL}}$$

## p-25e-q4 | End-sem 2025-26 | U2 | 8 | topics: t-sll-insert-delete | sim: list?kind=singly&init=10,20,30&ops=insbeg:5,insend:40
### Q
Write an algorithm for inserting a node at the beginning and ending of Singly linked list?
### A
Let `START` point to the first node of the SLL, `AVAIL` be the free-storage list (or `new Node`), and `ITEM` be the value to insert.

#### 1. Algorithm: Insert at the Beginning (`INS_BEG(START, ITEM)`)
```text
1. [Check Overflow]
   If AVAIL == NULL then write "OVERFLOW" and Exit.
2. [Allocate new node]
   Set NEW = AVAIL and AVAIL = LINK[AVAIL].
   Set INFO[NEW] = ITEM.
3. [Update links]
   Set LINK[NEW] = START.
   Set START = NEW.
4. Exit.
```
*Diagram (`ITEM = 5` into `10 -> 20 -> NULL`):*
```text
START ---> [ 5 | * ] ---> [ 10 | * ] ---> [ 20 | NULL ]
```
**Time Complexity:** $O(1)$.

#### 2. Algorithm: Insert at the End (`INS_END(START, ITEM)`)
```text
1. [Check Overflow]
   If AVAIL == NULL then write "OVERFLOW" and Exit.
2. [Allocate new node]
   Set NEW = AVAIL and AVAIL = LINK[AVAIL].
   Set INFO[NEW] = ITEM and LINK[NEW] = NULL.
3. [Empty list case]
   If START == NULL then:
      Set START = NEW and Exit.
4. [Traverse to last node]
   Set PTR = START.
   Repeat while LINK[PTR] != NULL:
      Set PTR = LINK[PTR].
5. [Attach new node]
   Set LINK[PTR] = NEW.
6. Exit.
```
*Diagram (`ITEM = 40` into `10 -> 20 -> NULL`):*
```text
START ---> [ 10 | * ] ---> [ 20 | * ] ---> [ 40 | NULL ]
```
**Time Complexity:** $O(n)$ (due to traversal to the last node).

## p-25e-q4or | End-sem 2025-26 | U2 | 8 | topics: t-sll-insert-delete | sim: list?kind=singly&init=10,20,30&ops=inspos:25@2
### Q
Write a program to insert a node in SLL at a particular position?
### A
To insert a node at 1-based position `pos`, traverse to node `pos - 1` (`temp`), then set `newNode->next = temp->next` and `temp->next = newNode` (handling `pos == 1` separately).

```cpp
#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
    Node(int val) : data(val), next(nullptr) {}
};

void insertAtPosition(Node*& head, int val, int pos) {
    if (pos < 1) {
        cout << "Invalid position." << endl;
        return;
    }
    Node* newNode = new Node(val);
    if (pos == 1) {
        newNode->next = head;
        head = newNode;
        return;
    }
    Node* temp = head;
    for (int i = 1; i < pos - 1 && temp != nullptr; i++) {
        temp = temp->next;
    }
    if (temp == nullptr) {
        cout << "Position out of range." << endl;
        delete newNode;
        return;
    }
    newNode->next = temp->next;
    temp->next = newNode;
}

void display(Node* head) {
    while (head != nullptr) {
        cout << head->data << " -> ";
        head = head->next;
    }
    cout << "NULL" << endl;
}

int main() {
    int n, x, val, pos;
    Node* head = nullptr;
    Node* tail = nullptr;

    cout << "Enter number of nodes: ";
    cin >> n;
    cout << "Enter elements: ";
    for (int i = 0; i < n; i++) {
        cin >> x;
        Node* node = new Node(x);
        if (!head) head = tail = node;
        else { tail->next = node; tail = node; }
    }
    cout << "Enter value and 1-based position: ";
    cin >> val >> pos;

    insertAtPosition(head, val, pos);
    cout << "Updated list: ";
    display(head);
    return 0;
}
```
**Time Complexity:** $O(n)$ in the worst case (inserting at the end), $O(1)$ at position `1`.

## p-25e-q5 | End-sem 2025-26 | U3 | 4 | topics: t-infix-postfix-prefix | sim: expr?mode=prefix&e=M/N-O%2BP*Q-M*O
### Q
Translate infix expression into its equivalent prefix and postfix expression:
`M / N - O + P * Q - M * O`
### A
Operator precedence: `^` (R$\to$L) $>$ `* /` (L$\to$R) $>$ `+ -` (L$\to$R).

#### 1. Infix $\to$ Postfix (`M/N-O+P*Q-M*O`)
On equal precedence, pop the stack top first.

| Symbol | Stack | Expression |
|---|---|---|
| `M` | | `M` |
| `/` | `/` | `M` |
| `N` | `/` | `MN` |
| `-` | `-` | `MN/` |
| `O` | `-` | `MN/O` |
| `+` | `+` | `MN/O-` |
| `P` | `+` | `MN/O-P` |
| `*` | `+*` | `MN/O-P` |
| `Q` | `+*` | `MN/O-PQ` |
| `-` | `-` | `MN/O-PQ*+` |
| `M` | `-` | `MN/O-PQ*+M` |
| `*` | `-*` | `MN/O-PQ*+M` |
| `O` | `-*` | `MN/O-PQ*+MO` |
| `END` | | `MN/O-PQ*+MO*-` |

$$\boxed{\text{Postfix: } \texttt{MN/O-PQ*+MO*-}}$$

#### 2. Infix $\to$ Prefix (Reverse Method)
1. **Reverse** the infix expression: `O*M-Q*P+O-N/M`
2. **Convert reversed infix to postfix** (equal-priority L$\to$R operators do **not** pop):

| Symbol | Stack | Expression |
|---|---|---|
| `O` | | `O` |
| `*` | `*` | `O` |
| `M` | `*` | `OM` |
| `-` | `-` | `OM*` |
| `Q` | `-` | `OM*Q` |
| `*` | `-*` | `OM*Q` |
| `P` | `-*` | `OM*QP` |
| `+` | `-+` | `OM*QP*` |
| `O` | `-+` | `OM*QP*O` |
| `-` | `-+-` | `OM*QP*O` |
| `N` | `-+-` | `OM*QP*ON` |
| `/` | `-+-/` | `OM*QP*ON` |
| `M` | `-+-/` | `OM*QP*ONM` |
| `END` | | `OM*QP*ONM/-+-` |

3. **Reverse** the result to get Prefix:

$$\boxed{\text{Prefix: } \texttt{-+-/MNO*PQ*MO}}$$

## p-25e-q6 | End-sem 2025-26 | U3 | 8 | topics: t-stack-basics | sim: stack?size=5&ops=push:10,push:20,push:30,pop
### Q
What is stack? What is underflow and overflow condition in stack? Write an algorithm for Array implementation of stack operation (Push & Pop Operation)?
### A
**1. Stack:**
A **Stack** is a linear data structure in which all insertions (`PUSH`) and deletions (`POP`) take place at one end only, called the `TOP`. It follows the **LIFO (Last-In, First-Out)** principle.

**2. Overflow & Underflow Conditions (Array `STACK[0..MAX-1]`, initially `TOP = -1`):**
- **Overflow:** Occurs when trying to `PUSH` an element onto a full stack: **`TOP == MAX - 1`** (or `TOP == MAX` in 1-based indexing).
- **Underflow:** Occurs when trying to `POP` an element from an empty stack: **`TOP == -1`** (or `TOP == 0` in 1-based indexing).

**3. Algorithms (0-based Array `STACK[0..MAX-1]`):**

**PUSH Algorithm (`PUSH(STACK, TOP, MAX, ITEM)`):**
```text
1. If TOP == MAX - 1 then:
      Write "STACK OVERFLOW" and Exit.
2. Set TOP = TOP + 1.
3. Set STACK[TOP] = ITEM.
4. Exit.
```

**POP Algorithm (`POP(STACK, TOP, ITEM)`):**
```text
1. If TOP == -1 then:
      Write "STACK UNDERFLOW" and Exit.
2. Set ITEM = STACK[TOP].
3. Set TOP = TOP - 1.
4. Return ITEM and Exit.
```

**Time Complexity:** Both `PUSH` and `POP` take **$O(1)$** time.

## p-25e-q6or | End-sem 2025-26 | U3 | 8 | topics: t-queue-linear | sim: queue?kind=linear&size=5&ops=enq:10,enq:20,deq
### Q
What is Queue? Write a program to implement Queue using array implementation?
### A
**Queue:** A **Queue** is a linear data structure in which insertions (`Enqueue`) occur at one end called `REAR` and deletions (`Dequeue`) occur at the other end called `FRONT`. It follows the **FIFO (First-In, First-Out)** principle.

**C++ Program (Array Implementation of Linear Queue):**
```cpp
#include <iostream>
using namespace std;

const int MAX = 100;
int q[MAX];
int frontIdx = -1, rearIdx = -1;

void enqueue(int item) {
    if (rearIdx == MAX - 1) {
        cout << "Queue Overflow!" << endl;
        return;
    }
    if (frontIdx == -1) frontIdx = 0;
    q[++rearIdx] = item;
    cout << "Enqueued: " << item << endl;
}

void dequeue() {
    if (frontIdx == -1 || frontIdx > rearIdx) {
        cout << "Queue Underflow!" << endl;
        return;
    }
    cout << "Dequeued: " << q[frontIdx++] << endl;
    if (frontIdx > rearIdx) frontIdx = rearIdx = -1;
}

void display() {
    if (frontIdx == -1 || frontIdx > rearIdx) {
        cout << "Queue is empty." << endl;
        return;
    }
    cout << "Queue: ";
    for (int i = frontIdx; i <= rearIdx; i++) cout << q[i] << " ";
    cout << endl;
}

int main() {
    enqueue(10);
    enqueue(20);
    enqueue(30);
    display();
    dequeue();
    display();
    return 0;
}
```
**Complexity:** `enqueue` and `dequeue` both run in **$O(1)$** time.

## p-25e-q7 | End-sem 2025-26 | U4 | 4 | topics: t-tree-traversal | sim: traverse?level=1,2,3,4,5
### Q
What are different types of tree traversals? Explain?
### A
**Tree traversal** is the systematic process of visiting every node in a binary tree exactly once.

Consider the example tree:
```text
        1
       / \
      2   3
     / \
    4   5
```

1. **Preorder Traversal (NLR — Node, Left, Right):**
   Visit root $\to$ traverse left subtree $\to$ traverse right subtree.
   *Example output:* `1, 2, 4, 5, 3`. *(Used to copy a tree or generate prefix expressions.)*

2. **Inorder Traversal (LNR — Left, Node, Right):**
   Traverse left subtree $\to$ visit root $\to$ traverse right subtree.
   *Example output:* `4, 2, 5, 1, 3`. *(Produces sorted ascending keys for a BST.)*

3. **Postorder Traversal (LRN — Left, Right, Node):**
   Traverse left subtree $\to$ traverse right subtree $\to$ visit root.
   *Example output:* `4, 5, 2, 3, 1`. *(Used to delete a tree or generate postfix expressions.)*

4. **Level-Order Traversal (Breadth-First):**
   Visit nodes level by level from top to bottom and left to right using a **Queue**.
   *Example output:* `1, 2, 3, 4, 5`.

**Time Complexity:** $O(n)$ for all traversals on $n$ nodes.

## p-25e-q8 | End-sem 2025-26 | U4 | 8 | topics: t-binary-tree,t-bst | sim: bst?data=10,5,20,15,30,25,40,35
### Q
What is Complete Binary Tree? Insert the following items one after another into an empty BST – `10, 5, 20, 15, 30, 25, 40, and 35`. Explain all the steps?
### A
#### 1. Complete Binary Tree
A **Complete Binary Tree** is a binary tree in which all levels except possibly the last are completely filled, and all nodes in the last level are placed **as far left as possible** with no gaps. For $n$ nodes, its height is $\lfloor \log_2 n \rfloor + 1$ and it maps cleanly to a 1-D array without wasted slots.

```text
        1
       / \
      2   3
     / \ /
    4  5 6
```

#### 2. Step-by-Step BST Insertion (`10, 5, 20, 15, 30, 25, 40, 35`)
Rule: keys $< \text{node}$ go **left**, keys $> \text{node}$ go **right**.

1. **Insert `10`:** Tree is empty $\to$ `10` becomes the **root**.
2. **Insert `5`:** $5 < 10$ $\to$ insert as **left child of `10`**.
3. **Insert `20`:** $20 > 10$ $\to$ insert as **right child of `10`**.
4. **Insert `15`:** $15 > 10$ (go right to `20`), $15 < 20$ $\to$ **left child of `20`**.
5. **Insert `30`:** $30 > 10$ (right to `20`), $30 > 20$ $\to$ **right child of `20`**.
6. **Insert `25`:** $25 > 10 \to 25 > 20 \to 25 < 30$ $\to$ **left child of `30`**.
7. **Insert `40`:** $40 > 10 \to 40 > 20 \to 40 > 30$ $\to$ **right child of `30`**.
8. **Insert `35`:** $35 > 10 \to 35 > 20 \to 35 > 30 \to 35 < 40$ $\to$ **left child of `40`**.

**Final BST:**
```text
          10
         /  \
        5    20
            /  \
          15    30
               /  \
              25   40
                  /
                 35
```
**Verification (Inorder):** `5, 10, 15, 20, 25, 30, 35, 40` (sorted).

## p-25e-q8or | End-sem 2025-26 | U4 | 8 | topics: t-bst | sim: bst?data=21,16,18,29,14,20,15,27,53,59,41
### Q
Create a BST for the data given below. (Show each step clearly)
`21, 16, 18, 29, 14, 20, 15, 27, 53, 59, 41`
### A
Insert each element starting from the root (`< node` goes left, `> node` goes right):

1. **Insert `21`:** Root = `21`.
2. **Insert `16`:** $16 < 21$ $\to$ left of `21`.
3. **Insert `18`:** $18 < 21, 18 > 16$ $\to$ right of `16`.
4. **Insert `29`:** $29 > 21$ $\to$ right of `21`.
5. **Insert `14`:** $14 < 21, 14 < 16$ $\to$ left of `16`.
6. **Insert `20`:** $20 < 21, 20 > 16, 20 > 18$ $\to$ right of `18`.
7. **Insert `15`:** $15 < 21, 15 < 16, 15 > 14$ $\to$ right of `14`.
8. **Insert `27`:** $27 > 21, 27 < 29$ $\to$ left of `29`.
9. **Insert `53`:** $53 > 21, 53 > 29$ $\to$ right of `29`.
10. **Insert `59`:** $59 > 21, 59 > 29, 59 > 53$ $\to$ right of `53`.
11. **Insert `41`:** $41 > 21, 41 > 29, 41 < 53$ $\to$ left of `53`.

**Final BST:**
```text
             21
           /    \
         16      29
        /  \    /  \
      14   18  27   53
        \    \     /  \
        15   20   41  59
```
**Verification (Inorder):** `14, 15, 16, 18, 20, 21, 27, 29, 41, 53, 59`.

## p-25e-q9 | End-sem 2025-26 | U5 | 4 | topics: t-graph-terms | sim: graph?algo=repr&edges=1-2,2-3,3-1&directed=1
### Q
Explain the difference between directed and undirected graphs. Provide examples of each.
### A
| Feature | Directed Graph (Digraph) | Undirected Graph |
|---|---|---|
| **Edges** | Ordered pairs $(u, v)$ with direction $u \to v$ | Unordered pairs $\{u, v\}$ (two-way) |
| **Symmetry** | Edge $u \to v$ does not imply $v \to u$ | Edge $(u, v)$ is identical to $(v, u)$ |
| **Degree** | Split into **In-degree** and **Out-degree** | Single **Degree** $\deg(v)$ per vertex |
| **Adjacency Matrix** | Generally asymmetric ($A[i][j] \ne A[j][i]$) | Always symmetric ($A[i][j] = A[j][i]$) |
| **Real-world Example** | Twitter/Instagram follows, one-way roads, web links | Facebook friendships, two-way roads, computer networks |

```text
Undirected:  (1) --- (2)      Directed:  (1) ---> (2)
              |     /                     ^        |
              |    /                      |        v
              (3)                         +------ (3)
```

## p-25e-q10 | End-sem 2025-26 | U5 | 8 | topics: t-graph-terms | sim: graph?algo=repr&edges=1-2,2-3,3-1,1-4&directed=1
### Q
Define the following terms with example –
a) Loop and cycle
b) Weighted Graph
c) In Degree and out degree of a node
d) Multiple Edges
e) Adjacent Nodes
### A
**a) Loop and Cycle:**
- **Self-Loop:** An edge that starts and ends at the **same vertex** $(u, u)$. Example: edge $(1, 1)$ at vertex `1`.
- **Cycle:** A closed simple path of length $\ge 1$ where the starting and ending vertex are the same and no other vertex repeats. Example: $1 \to 2 \to 3 \to 1$.

**b) Weighted Graph:**
A graph in which every edge is assigned a numerical value called a **weight** or **cost** (representing distance, time, or bandwidth). Example: `A --(4)-- B --(2)-- C`.

**c) In-Degree and Out-Degree of a Node (in a Directed Graph):**
- **In-degree ($\deg^-(v)$):** Number of incoming edges ending at vertex $v$.
- **Out-degree ($\deg^+(v)$):** Number of outgoing edges starting from vertex $v$.
*Example:* If edges are $1 \to 2$, $3 \to 2$, $2 \to 4$, then $\deg^-(2) = 2$ and $\deg^+(2) = 1$.

**d) Multiple (Parallel) Edges:**
Two or more distinct edges connecting the **exact same pair of endpoints** $u$ and $v$ (or same ordered pair in a digraph). Example: two separate edges $e_1, e_2$ both connecting `A` and `B`.

**e) Adjacent Nodes:**
Two vertices $u$ and $v$ are **adjacent** (neighbors) if there is an edge directly connecting them. Example: in edge $(1, 2)$, vertices `1` and `2` are adjacent.

## p-25e-q10or | End-sem 2025-26 | U5 | 8 | topics: t-bfs-dfs,t-spanning-mst | sim: graph?algo=bfs&edges=1-2,1-3,2-4,2-5,3-6,3-7,4-8,5-8,6-8,7-8&start=1
### Q
Write the DFS Spanning tree and BFS Spanning tree for the graph given below.
*(Undirected graph with vertices `1..8` and edges `1-2, 1-3, 2-4, 2-5, 3-6, 3-7, 4-8, 5-8, 6-8, 7-8`, starting at vertex `1`.)*
### A
Adjacency list (neighbors in increasing order):
`1: [2, 3]`, `2: [1, 4, 5]`, `3: [1, 6, 7]`, `4: [2, 8]`, `5: [2, 8]`, `6: [3, 8]`, `7: [3, 8]`, `8: [4, 5, 6, 7]`.

#### 1. BFS Spanning Tree (using Queue, start = `1`)

| Step | Dequeued `u` | Newly Visited Neighbors (Tree Edges added) | Queue after step |
|---|---|---|---|
| 0 | — | `1` (root) | `[1]` |
| 1 | `1` | `2` (`1-2`), `3` (`1-3`) | `[2, 3]` |
| 2 | `2` | `4` (`2-4`), `5` (`2-5`) | `[3, 4, 5]` |
| 3 | `3` | `6` (`3-6`), `7` (`3-7`) | `[4, 5, 6, 7]` |
| 4 | `4` | `8` (`4-8`) | `[5, 6, 7, 8]` |
| 5–8 | `5, 6, 7, 8` | none (all neighbors visited) | `[]` |

- **BFS Order:** `1, 2, 3, 4, 5, 6, 7, 8`
- **BFS Spanning Tree Edges:** `1-2, 1-3, 2-4, 2-5, 3-6, 3-7, 4-8`

```text
BFS Spanning Tree:
          1
        /   \
       2     3
      / \   / \
     4   5 6   7
    /
   8
```

#### 2. DFS Spanning Tree (recursive, smallest unvisited neighbor first, start = `1`)
- Visit `1` $\to$ `2` (`1-2`) $\to$ `4` (`2-4`) $\to$ `8` (`4-8`) $\to$ `5` (`8-5`, dead end, backtrack to `8`) $\to$ `6` (`8-6`) $\to$ `3` (`6-3`) $\to$ `7` (`3-7`).
- **DFS Order:** `1, 2, 4, 8, 5, 6, 3, 7`
- **DFS Spanning Tree Edges:** `1-2, 2-4, 4-8, 8-5, 8-6, 6-3, 3-7`

```text
DFS Spanning Tree:
          1
         /
        2
       /
      4
     /
    8
   / \
  5   6
       \
        3
         \
          7
```

$$\boxed{\text{BFS: } 1,2,3,4,5,6,7,8 \quad | \quad \text{DFS: } 1,2,4,8,5,6,3,7}$$

## p-25c2-q1 | CT-2 Oct 2025 | U3 | 5 | topics: t-infix-postfix-prefix | sim: expr?mode=postfix&e=A/B*C%5ED%2BE-F*G%2BH/I-J*K%2BL-M-N
### Q
Convert the following given Infix expression into prefix and postfix expression –
`A/B*C^D+E-F*G+H/I-J*K+L-M-N`
### A
#### 1. Infix $\to$ Postfix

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
| `END` | | `AB/CD^*E+FG*-HI/+JK*-L+M-N-` |

$$\boxed{\text{Postfix: } \texttt{AB/CD\^{}*E+FG*-HI/+JK*-L+M-N-}}$$

#### 2. Infix $\to$ Prefix (Reverse Method)
1. **Reversed expression:** `N-M-L+K*J-I/H+G*F-E+D^C*B/A`
2. **Postfix of reversed** (equal-priority L$\to$R operators do not pop; `^` pops):

| Symbol | Stack | Expression |
|---|---|---|
| `N` | | `N` |
| `-` | `-` | `N` |
| `M` | `-` | `NM` |
| `-` | `--` | `NM` |
| `L` | `--` | `NML` |
| `+` | `--+` | `NML` |
| `K` | `--+` | `NMLK` |
| `*` | `--+*` | `NMLK` |
| `J` | `--+*` | `NMLKJ` |
| `-` | `--+-` | `NMLKJ*` |
| `I` | `--+-` | `NMLKJ*I` |
| `/` | `--+-/` | `NMLKJ*I` |
| `H` | `--+-/` | `NMLKJ*IH` |
| `+` | `--+-+` | `NMLKJ*IH/` |
| `G` | `--+-+` | `NMLKJ*IH/G` |
| `*` | `--+-+*` | `NMLKJ*IH/G` |
| `F` | `--+-+*` | `NMLKJ*IH/GF` |
| `-` | `--+-+-` | `NMLKJ*IH/GF*` |
| `E` | `--+-+-` | `NMLKJ*IH/GF*E` |
| `+` | `--+-+-+` | `NMLKJ*IH/GF*E` |
| `D` | `--+-+-+` | `NMLKJ*IH/GF*ED` |
| `^` | `--+-+-+^` | `NMLKJ*IH/GF*ED` |
| `C` | `--+-+-+^` | `NMLKJ*IH/GF*EDC` |
| `*` | `--+-+-+*` | `NMLKJ*IH/GF*EDC^` |
| `B` | `--+-+-+*` | `NMLKJ*IH/GF*EDC^B` |
| `/` | `--+-+-+*/` | `NMLKJ*IH/GF*EDC^B` |
| `A` | `--+-+-+*/` | `NMLKJ*IH/GF*EDC^BA` |
| `END` | | `NMLKJ*IH/GF*EDC^BA/*+-+-+--` |

3. **Reverse** the result to get Prefix:

$$\boxed{\text{Prefix: } \texttt{--+-+-+*/AB\^{}CDE*FG/HI*JKLMN}}$$

## p-25c2-q2 | CT-2 Oct 2025 | U3 | 5 | topics: t-queue-linear | sim: queue?kind=linear&size=5&ops=enq:10,enq:20,enq:30
### Q
What is Queue? What is Underflow and overflow condition for Queue? Write an algorithm to perform insertion (Enqueue operation) in a queue using an array.
### A
**1. Queue:**
A **Queue** is a linear FIFO (First-In, First-Out) data structure where elements are inserted at `REAR` and deleted from `FRONT`.

**2. Overflow & Underflow Conditions (0-based array `Q[0..MAX-1]`, initially `FRONT = -1, REAR = -1`):**
- **Overflow:** `REAR == MAX - 1` (in 1-based Lipschutz: `FRONT == 1 && REAR == N` or `REAR == N` in linear queue).
- **Underflow:** `FRONT == -1 || FRONT > REAR` (or `FRONT == 0` in 1-based).

**3. Enqueue Algorithm (`ENQUEUE(Q, MAX, FRONT, REAR, ITEM)`):**
```text
1. [Check Overflow]
   If REAR == MAX - 1 then:
      Write "QUEUE OVERFLOW" and Exit.
2. [First element check]
   If FRONT == -1 then:
      Set FRONT = 0, REAR = 0.
   Else:
      Set REAR = REAR + 1.
3. [Insert element]
   Set Q[REAR] = ITEM.
4. Exit.
```
**Time Complexity:** $O(1)$.

## p-25c2-q3 | CT-2 Oct 2025 | U4 | 2 | topics: t-tree-traversal | sim: traverse?level=1,2,3,4,5,6,7,8,9,10,null,null,11,null,12
### Q
Write the In-order, Pre-order and Post-order Traversal of the following binary tree.
```text
             1
           /   \
          2     3
         / \   / \
        4   5 6   7
       / \ /   \   \
      8  9 10  11  12
```
### A
- **In-order (LNR):** `8, 4, 9, 2, 10, 5, 1, 6, 11, 3, 7, 12`
- **Pre-order (NLR):** `1, 2, 4, 8, 9, 5, 10, 3, 6, 11, 7, 12`
- **Post-order (LRN):** `8, 9, 4, 10, 5, 2, 11, 6, 12, 7, 3, 1`

## p-25c2-q4 | CT-2 Oct 2025 | U4 | 3 | topics: t-binary-tree | sim: traverse?level=1,2,3,4,5,6,7
### Q
What is a Binary Tree? Explain the difference between a Complete Binary Tree and a Full Binary Tree with suitable examples and neat diagrams?
### A
**Binary Tree:** A finite set of nodes that is either empty, or consists of a root node and two disjoint binary trees called the **left subtree** and **right subtree** (every node has degree $\le 2$).

| Feature | Complete Binary Tree | Full (Strictly) Binary Tree |
|---|---|---|
| **Definition** | All levels except possibly the last are completely filled, and the last level is filled **left-to-right** without gaps. | Every node has either **$0$ or $2$ children** (no node has only $1$ child). *(Note: in Lipschutz, a tree with all $2^h-1$ slots filled is called Full/Perfect.)* |
| **Node count** | Any $n \ge 1$ | Always odd ($2I + 1$ for $I$ internal nodes) |
| **Use case** | Heaps, array representation | Expression trees, Huffman trees |

```text
  Complete Binary Tree        Full (Strictly) Binary Tree
          1                                1
        /   \                            /   \
       2     3                          2     3
      / \   /                          / \
     4   5 6                          4   5
```

## p-25c1-q1 | CT-1 Aug 2025 | U1 | 5 | topics: t-searching | sim: search?algo=binary&data=5,14,20,23,25,55,75,78,85,86&item=14
### Q
Apply Binary Search Algorithm for `ITEM = 14` if elements are –
`14, 23, 20, 25, 5, 55, 75, 85, 78, 86`
### A
**Important Prerequisite:** Binary Search **requires a sorted array**. Notice that the list printed in the question (`14, 23, 20, 25, 5, 55, 75, 85, 78, 86`) is **unsorted** (`23 > 20`, `25 > 5`, `85 > 78`).

1. **Sorting the array first (standard exam convention):**
   `DATA[1..10] = [5, 14, 20, 23, 25, 55, 75, 78, 85, 86]`, $N = 10$, `ITEM = 14`.

| Step | `BEG` | `END` | `MID` | `DATA[MID]` | Comparison with `14` | Action |
|---|---|---|---|---|---|---|
| 1 | 1 | 10 | $\lfloor 11/2 \rfloor = 5$ | `25` | `14 < 25` | `END = MID - 1 = 4` |
| 2 | 1 | 4 | $\lfloor 5/2 \rfloor = 2$ | `14` | `14 == 14` | **Found at `LOC = 2`** |

$$\boxed{\text{In the sorted array, ITEM } = 14 \text{ is found at } \text{LOC} = 2}$$

*(Note: If Binary Search were run directly on the unsorted input without sorting, Step 1 gives `MID = 5`, `DATA[5] = 5`; since `14 > 5`, it moves `BEG = 6`, discarding index 1 and falsely reporting `NOT FOUND` — proving why sorting is mandatory.)*

## p-25c1-q2 | CT-1 Aug 2025 | U1 | 5 | topics: t-divide-conquer-sorts | sim: sort?algo=quick&data=25,10,35,15,5,45,75,20
### Q
What is Quick Sort? Trace the steps of quick sort for the list:
`25, 10, 35, 15, 5, 45, 75, 20`
### A
**Quick Sort:** A **Divide-and-Conquer** sorting algorithm that picks a `pivot` element, partitions the array so elements $\le \text{pivot}$ are on its left and elements $> \text{pivot}$ are on its right, and recursively sorts both partitions. Average time $O(n \log n)$, worst case $O(n^2)$.

**Trace (`pivot = a[low]`, scan `i` right while `a[i] <= pivot && i < high`, scan `j` left while `a[j] > pivot`):**

1. **Partition `0..7` (`pivot = 25`):**
   - `i` stops at `35` (idx 2), `j` stops at `20` (idx 7) $\implies$ swap `a[2]` and `a[7]`: `[25, 10, 20, 15, 5, 45, 75, 35]`.
   - Next, `i` stops at `45` (idx 5), `j` stops at `5` (idx 4). Since `i >= j`, swap `a[0]` (`25`) and `a[4]` (`5`):
   - Result: `5, 10, 20, 15, [25], 45, 75, 35` (`25` fixed at idx 4).
2. **Partition Left `0..3` (`pivot = 5`):**
   - `i` stops at `10` (idx 1), `j` stops at `5` (idx 0) $\implies$ swap `a[0]` with `a[0]`:
   - Result: `[5], 10, 20, 15`.
3. **Partition `1..3` (`pivot = 10`):**
   - `i` stops at `20` (idx 2), `j` stops at `10` (idx 1) $\implies$ swap `a[1]` with `a[1]`:
   - Result: `5, [10], 20, 15`.
4. **Partition `2..3` (`pivot = 20`):**
   - `i` reaches `3`, `j` stays at `3` $\implies$ swap `a[2]` (`20`) and `a[3]` (`15`):
   - Result: `5, 10, 15, [20], 25, 45, 75, 35`.
5. **Partition Right `5..7` (`pivot = 45`):**
   - `i` stops at `75` (idx 6), `j` stops at `35` (idx 7) $\implies$ swap `a[6]` and `a[7]`: `[45, 35, 75]`.
   - Next, `i` stops at `75` (idx 7), `j` stops at `35` (idx 6) $\implies$ swap `a[5]` (`45`) and `a[6]` (`35`):
   - Result: `35, [45], 75`.

$$\boxed{\text{Sorted Array: } 5, 10, 15, 20, 25, 35, 45, 75}$$

## p-25c1-q3 | CT-1 Aug 2025 | U2 | 2 | topics: t-sll-basics | sim: list?kind=singly&init=10,20,30
### Q
Define a linked list? What is the structure of node in singly linked list? What are different properties of Linked list?
### A
**1. Definition:** A **Linked List** is a linear collection of data elements (called **nodes**) whose linear order is maintained by pointers rather than contiguous memory locations.

**2. Structure of a Node in SLL:**
Each node contains two parts: `DATA` (stores value) and `NEXT` (pointer to the next node).
```text
+------+------+
| DATA | NEXT |--->
+------+------+
```

**3. Properties of a Linked List:**
- **Dynamic size:** Grows and shrinks at runtime without wasting pre-allocated space.
- **Non-contiguous memory:** Nodes can lie anywhere in memory.
- **Efficient insert/delete:** $O(1)$ pointer updates once position is known (no shifting).
- **Sequential access:** No $O(1)$ random indexing; must traverse from `START`.

## p-25c1-q4 | CT-1 Aug 2025 | U2 | 3 | topics: t-sll-insert-delete | sim: list?kind=singly&init=10,20,30&ops=insend:40
### Q
Write an algorithm for insertion of any node at the end of linked list?
### A
```text
INS_END(START, ITEM):
1. If AVAIL == NULL then write "OVERFLOW" and Exit.
2. Allocate NEW node: Set INFO[NEW] = ITEM, LINK[NEW] = NULL.
3. If START == NULL then:
      Set START = NEW and Exit.
4. Set PTR = START.
5. Repeat while LINK[PTR] != NULL:
      Set PTR = LINK[PTR].
6. Set LINK[PTR] = NEW.
7. Exit.
```
**Time Complexity:** $O(n)$.

## p-24e-q1 | End-sem 2024-25 | U1 | 4 | topics: t-ds-intro | sim:
### Q
What is the difference between a linear data structure and a non-linear data structure? What are the basic operations that can be performed on data structures?
### A
#### 1. Linear vs Non-Linear Data Structures

| Feature | Linear Data Structure | Non-Linear Data Structure |
|---|---|---|
| **Arrangement** | Sequential, single level | Hierarchical or network |
| **Relationship** | 1-to-1 (one predecessor, one successor) | 1-to-many or many-to-many |
| **Traversal** | Single pass visits all elements | Requires recursion / multiple paths |
| **Memory** | Contiguous or single-link chain | Multi-link nodes |
| **Examples** | Array, Linked List, Stack, Queue | Tree, Binary Search Tree, Graph |

#### 2. Basic Operations on Data Structures
1. **Traversing** (visiting each element once)
2. **Searching** (locating an `ITEM`)
3. **Inserting** (adding a new element)
4. **Deleting** (removing an existing element)
5. **Sorting** (ordering elements)
6. **Merging** (combining two sorted structures)

## p-24e-q2 | End-sem 2024-25 | U1 | 8 | topics: t-searching | sim: search?algo=binary&data=11,22,30,33,40,44,55,60,66,77,80,88,99&item=5
### Q
Given sorted 13 elements array `DATA` – `11, 22, 30, 33, 40, 44, 55, 60, 66, 77, 80, 88, 99`. Apply binary search for:
A. `ITEM = 22`
B. `ITEM = 5`
### A
Let `DATA[1..13] = [11, 22, 30, 33, 40, 44, 55, 60, 66, 77, 80, 88, 99]` (1-based, $N = 13$).

#### A. Search for `ITEM = 22`

| Step | `BEG` | `END` | `MID` | `DATA[MID]` | Comparison with `22` | Action |
|---|---|---|---|---|---|---|
| 1 | 1 | 13 | 7 | `55` | `22 < 55` | `END = 6` |
| 2 | 1 | 6 | 3 | `30` | `22 < 30` | `END = 2` |
| 3 | 1 | 2 | 1 | `11` | `22 > 11` | `BEG = 2` |
| 4 | 2 | 2 | 2 | `22` | `22 == 22` | **Found at `LOC = 2`** |

$$\boxed{\text{ITEM } = 22 \text{ found at } \text{LOC} = 2 \text{ (after 4 comparisons)}}$$

#### B. Search for `ITEM = 5`

| Step | `BEG` | `END` | `MID` | `DATA[MID]` | Comparison with `5` | Action |
|---|---|---|---|---|---|---|
| 1 | 1 | 13 | 7 | `55` | `5 < 55` | `END = 6` |
| 2 | 1 | 6 | 3 | `30` | `5 < 30` | `END = 2` |
| 3 | 1 | 2 | 1 | `11` | `5 < 11` | `END = 0` |
| 4 | 1 | 0 | — | — | `BEG > END` | **Stop; Not Found (`LOC = NULL`)** |

$$\boxed{\text{ITEM } = 5 \text{ is NOT present in DATA (LOC = NULL)}}$$

## p-24e-q2or | End-sem 2024-25 | U1 | 8 | topics: t-divide-conquer-sorts | sim: sort?algo=quick&data=44,33,11,55,77,90,40,80,70
### Q
What is the purpose of sorting algorithms? Describe the steps involved in the Quick sort algorithm.
### A
#### 1. Purpose of Sorting Algorithms
- Enables fast searching using **Binary Search** ($O(\log n)$ instead of $O(n)$).
- Makes finding duplicates, median, minimum/maximum, and merging datasets efficient.
- Organizes reports, records, and databases into meaningful ascending/descending order.

#### 2. Quick Sort Algorithm (Divide and Conquer)
1. **Divide (Partition):** Choose a `pivot` (here `a[low]`). Rearrange elements so all elements $\le \text{pivot}$ move left and all elements $> \text{pivot}$ move right, placing `pivot` at its final sorted position `p`.
2. **Conquer:** Recursively apply Quick Sort to the left subarray `a[low..p-1]` and the right subarray `a[p+1..high]`.
3. **Base Case:** Stop when `low >= high` (subarray has $0$ or $1$ element).

```text
QuickSort(a, low, high):
  if low < high:
     p = Partition(a, low, high)
     QuickSort(a, low, p - 1)
     QuickSort(a, p + 1, high)

Partition(a, low, high):
  pivot = a[low], i = low, j = high
  while (i < j):
     while (a[i] <= pivot && i < high) i++
     while (a[j] > pivot) j--
     if (i < j) swap(a[i], a[j])
  swap(a[low], a[j])
  return j
```

**Example:** On `[44, 33, 11, 55, 77, 90, 40, 80, 70]`, first partition (`pivot = 44`) swaps `55 <-> 40`, then swaps `44 <-> 40`, placing `44` at index 3: `[40, 33, 11, 44, 77, 90, 55, 80, 70]`, then recurses on left and right halves to produce `[11, 33, 40, 44, 55, 70, 77, 80, 90]`.
**Complexity:** Best & Average $O(n \log n)$, Worst $O(n^2)$ (already sorted input).

## p-24e-q3 | End-sem 2024-25 | U2 | 4 | topics: t-dll-cll-header | sim: list?kind=doubly&init=10,20,30&ops=insbeg:5,insend:40
### Q
What is doubly Linked list? Explain the structure of a node in a doubly linked list?
### A
**Doubly Linked List (DLL):**
A **Doubly Linked List** (two-way list) is a linear linked list in which each node contains **two pointers** — one pointing to the **previous** node (`PREV`/`FORW` backward) and one pointing to the **next** node (`NEXT`). This allows traversal in both forward and backward directions and $O(1)$ deletion when given a node pointer.

**Structure of a DLL Node:**
```text
+------+------+------+
| PREV | DATA | NEXT |
+------+------+------+
```
- `PREV` (`prev`): address of the preceding node (`NULL` for the first node).
- `DATA` (`info`): stores the actual element.
- `NEXT` (`next`): address of the succeeding node (`NULL` for the last node).

```text
NULL <--- [ NULL | 10 | * ] <===> [ * | 20 | * ] <===> [ * | 30 | NULL ]
```

In C++:
```cpp
struct DNode {
    int data;
    DNode* prev;
    DNode* next;
    DNode(int val) : data(val), prev(nullptr), next(nullptr) {}
};
```

## p-24e-q4 | End-sem 2024-25 | U2 | 8 | topics: t-sll-basics,t-sll-insert-delete | sim: list?kind=singly&init=10,20,30&ops=inspos:25@2
### Q
What is one-way linked list? Write an algorithm for inserting a node after a given location into a singly linked list?
### A
**1. One-Way (Singly) Linked List:**
A linear dynamic list of nodes where each node contains `INFO` (data) and `LINK` (pointer to the next node only). Traversal moves strictly in one direction from `START` to `NULL`.

**2. Algorithm: Insert `ITEM` after a given node `LOC` (`INSLOC(START, AVAIL, LOC, ITEM)`):**
If `LOC == NULL`, insert at the beginning; otherwise insert immediately after `LOC`.

```text
1. [Check Overflow]
   If AVAIL == NULL then write "OVERFLOW" and Exit.
2. [Allocate new node]
   Set NEW = AVAIL and AVAIL = LINK[AVAIL].
   Set INFO[NEW] = ITEM.
3. [Insert at front if LOC is NULL]
   If LOC == NULL then:
      Set LINK[NEW] = START.
      Set START = NEW.
   Else:
      Set LINK[NEW] = LINK[LOC].
      Set LINK[LOC] = NEW.
4. Exit.
```
*Diagram (inserting `25` after `LOC` pointing to `20`):*
```text
Before: [ 20 | * ] ----------------------> [ 30 | NULL ]
After:  [ 20 | * ] ---> [ 25 | * ] ------> [ 30 | NULL ]
```
**Time Complexity:** $O(1)$ once `LOC` is given.

## p-24e-q4or | End-sem 2024-25 | U2 | 8 | topics: t-sll-basics | sim: list?kind=singly&init=10,20,30,40&ops=search:30
### Q
What is one-way linked list? What are the steps involved in searching for an element in a singly linked list, if elements are sorted in ascending order?
### A
**1. One-Way Linked List:** Same as [p-24e-q4](#p-24e-q4) (nodes with `INFO` and a single `LINK` pointer from `START` to `NULL`).

**2. Searching a Sorted Singly Linked List (`SEARCH_SORTED(START, ITEM, LOC)`):**
Because the list is sorted in **ascending order**, we can stop early as soon as `INFO[PTR] > ITEM` (since all subsequent nodes are even larger).

```text
1. Set PTR = START.
2. Repeat Step 3 while PTR != NULL:
3. If INFO[PTR] == ITEM then:
      Set LOC = PTR and Exit.      [Found]
   Else if INFO[PTR] < ITEM then:
      Set PTR = LINK[PTR].         [Move forward]
   Else:                           [INFO[PTR] > ITEM]
      Set LOC = NULL and Exit.     [Early stop: not present]
4. Set LOC = NULL.                 [Reached end without finding]
5. Exit.
```
**Example:** Searching `ITEM = 25` in `10 -> 20 -> 30 -> 40`: checks `10` ($<25$), `20` ($<25$), `30` ($>25$) $\implies$ stops early and returns `LOC = NULL`.
**Time Complexity:** Best $O(1)$, Worst $O(n)$.

## p-24e-q5 | End-sem 2024-25 | U3 | 4 | topics: t-infix-postfix-prefix | sim: expr?mode=postfix&e=A%2BB*(Z/D)/E-F*(G-S)
### Q
Translate infix expression into its equivalent prefix and postfix expression:
`A+B*(Z/D)/E-F*(G-S)`
### A
#### 1. Infix $\to$ Postfix

| Symbol | Stack | Expression |
|---|---|---|
| `A` | | `A` |
| `+` | `+` | `A` |
| `B` | `+` | `AB` |
| `*` | `+*` | `AB` |
| `(` | `+*(` | `AB` |
| `Z` | `+*(` | `ABZ` |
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
| `END` | | `ABZD/*E/+FGS-*-` |

$$\boxed{\text{Postfix: } \texttt{ABZD/*E/+FGS-*-}}$$

#### 2. Infix $\to$ Prefix (Reverse Method)
1. **Reverse & swap brackets:** `(S-G)*F-E/(D/Z)*B+A`
2. **Postfix of reversed** (equal-priority L$\to$R operators do not pop):
   `SG-F*EDZ/B*/A+-`
3. **Reverse** to get Prefix:

$$\boxed{\text{Prefix: } \texttt{-+A/*B/ZDE*F-GS}}$$

## p-24e-q6 | End-sem 2024-25 | U3 | 8 | topics: t-stack-basics | sim: stack?size=5&ops=push:10,push:20,push:30,pop
### Q
What is stack? What is underflow and overflow condition in stack? Write an algorithm for Array implementation of stack operation (Push & Pop Operation)
### A
Same as [p-25e-q6](#p-25e-q6) — see that answer.

## p-24e-q6or | End-sem 2024-25 | U3 | 8 | topics: t-queue-linear | sim: queue?kind=linear&size=5&ops=enq:10,enq:20,deq
### Q
What is queue? What is underflow and overflow condition in queue? Write an algorithm for insertion and Deletion in Queue. Use Array representation of Queue?
### A
**1. Queue:** A linear **FIFO (First-In, First-Out)** data structure where insertion (`Enqueue`) happens at `REAR` and deletion (`Dequeue`) happens at `FRONT`.

**2. Underflow & Overflow (Array `Q[0..MAX-1]`, initially `FRONT = -1, REAR = -1`):**
- **Overflow:** `REAR == MAX - 1`
- **Underflow:** `FRONT == -1 || FRONT > REAR`

**3. Insertion (Enqueue):**
```text
1. If REAR == MAX - 1 then write "OVERFLOW" and Exit.
2. If FRONT == -1 then set FRONT = 0, REAR = 0; else set REAR = REAR + 1.
3. Set Q[REAR] = ITEM.
4. Exit.
```

**4. Deletion (Dequeue):**
```text
1. If FRONT == -1 or FRONT > REAR then write "UNDERFLOW" and Exit.
2. Set ITEM = Q[FRONT].
3. If FRONT == REAR then set FRONT = -1, REAR = -1; else set FRONT = FRONT + 1.
4. Return ITEM and Exit.
```
**Time Complexity:** $O(1)$ for both operations.

## p-24e-q7 | End-sem 2024-25 | U4 | 4 | topics: t-binary-tree,t-tree-traversal | sim: traverse?level=1,2,3,4,5,6,7
### Q
What is full binary tree? What are different types of tree traversals?
### A
**1. Full Binary Tree:**
A binary tree in which every node has either **$0$ or $2$ children** (no node has only $1$ child). *(In Lipschutz's convention, a Full Binary Tree is one where every level is completely packed with $2^h - 1$ total nodes, also called a Perfect Binary Tree.)*

```text
        1
       / \
      2   3
     / \ / \
    4  5 6  7
```

**2. Types of Tree Traversals:**
1. **Preorder (NLR):** Root $\to$ Left $\to$ Right (`1, 2, 4, 5, 3, 6, 7`)
2. **Inorder (LNR):** Left $\to$ Root $\to$ Right (`4, 2, 5, 1, 6, 3, 7`)
3. **Postorder (LRN):** Left $\to$ Right $\to$ Root (`4, 5, 2, 6, 7, 3, 1`)
4. **Level-order:** Level by level top-to-bottom using a Queue (`1, 2, 3, 4, 5, 6, 7`)

## p-24e-q8 | End-sem 2024-25 | U4 | 8 | topics: t-binary-tree,t-bst | sim: bst?data=10,5,15,30,17,20,50,25
### Q
What is Complete Binary Tree? Insert the following items one after another into an empty BST – `10, 5, 15, 30, 17, 20, 50, 25`. Explain all the steps.
### A
**1. Complete Binary Tree:** All levels except possibly the last are completely filled, and the last level is filled strictly left-to-right.

**2. Step-by-Step BST Insertion (`10, 5, 15, 30, 17, 20, 50, 25`):**
1. **Insert `10`:** Root = `10`.
2. **Insert `5`:** $5 < 10$ $\to$ left of `10`.
3. **Insert `15`:** $15 > 10$ $\to$ right of `10`.
4. **Insert `30`:** $30 > 10, 30 > 15$ $\to$ right of `15`.
5. **Insert `17`:** $17 > 10, 17 > 15, 17 < 30$ $\to$ left of `30`.
6. **Insert `20`:** $20 > 10, 20 > 15, 20 < 30, 20 > 17$ $\to$ right of `17`.
7. **Insert `50`:** $50 > 10, 50 > 15, 50 > 30$ $\to$ right of `30`.
8. **Insert `25`:** $25 > 10, 25 > 15, 25 < 30, 25 > 17, 25 > 20$ $\to$ right of `20`.

**Final BST:**
```text
        10
       /  \
      5    15
             \
              30
             /  \
           17    50
             \
              20
                \
                 25
```
**Verification (Inorder):** `5, 10, 15, 17, 20, 25, 30, 50`.

## p-24e-q8or | End-sem 2024-25 | U4 | 8 | topics: t-avl | sim: avl?data=64,1,44,26,13,110,98,85
### Q
What is AVL tree? What is balance factor? Insert the following items into an empty AVL search tree – `64, 1, 44, 26, 13, 110, 98, 85`
### A
**1. AVL Tree & Balance Factor:**
An **AVL Tree** is a self-balancing Binary Search Tree where every node has a **Balance Factor (BF)** in $\{-1, 0, +1\}$, defined as:
$$\text{BF}(v) = \text{Height}(\text{Left Subtree of } v) - \text{Height}(\text{Right Subtree of } v)$$

**2. Step-by-Step Insertion of `64, 1, 44, 26, 13, 110, 98, 85`:**

1. **Insert `64`:** `64(0)`.
2. **Insert `1`:** Left of `64`. `64(+1) -> L:1(0)`. Balanced.
3. **Insert `44`:** Right of `1`. $\text{BF}(64) = +2, \text{BF}(1) = -1$ (**LR imbalance at `64`**).
   - Left rotate `1`, then Right rotate `64` $\implies$ `44(0)` with `L:1(0), R:64(0)`.
4. **Insert `26`:** Right of `1`. `44(+1) -> L:1(-1) -> R:26(0), R:64(0)`. Balanced.
5. **Insert `13`:** Left of `26`. Lowest unbalanced ancestor is `1`: $\text{BF}(1) = -2, \text{BF}(26) = +1$ (**RL imbalance at `1`**).
   - Right rotate `26`, then Left rotate `1` $\implies$ `13(0)` with `L:1(0), R:26(0)` as left child of `44`.
6. **Insert `110`:** Right of `64`. `64(-1) -> R:110(0)`. Balanced.
7. **Insert `98`:** Left of `110`. $\text{BF}(64) = -2, \text{BF}(110) = +1$ (**RL imbalance at `64`**).
   - Right rotate `110`, then Left rotate `64` $\implies$ `98(0)` with `L:64(0), R:110(0)`.
8. **Insert `85`:** Right of `64`. All BFs remain in $\{-1, 0, +1\}$.

**Final AVL Tree (with Balance Factors):**
```text
               44 (-1)
             /        \
         13 (0)       98 (+1)
         /    \       /     \
       1 (0) 26 (0) 64 (-1) 110 (0)
                      \
                      85 (0)
```
**Complexity:** Search, Insert, Delete all take **$O(\log n)$** worst-case time.

## p-24e-q9 | End-sem 2024-25 | U5 | 4 | topics: t-graph-terms | sim: graph?algo=repr&edges=1-2,2-3,3-1&directed=1
### Q
Explain the difference between directed and undirected graphs. Provide examples of each.
### A
Same as [p-25e-q9](#p-25e-q9) — see that answer.

## p-24e-q10 | End-sem 2024-25 | U5 | 8 | topics: t-graph-terms | sim: graph?algo=repr&edges=1-2,2-3,3-1,1-4&directed=1
### Q
Define the following terms with example –
a) Loop and cycle
b) Weighted Graph
c) In Degree and out degree of a node
d) Multiple Edges
e) Adjacent Nodes
### A
Same as [p-25e-q10](#p-25e-q10) — see that answer.

## p-24e-q10or | End-sem 2024-25 | U5 | 8 | topics: t-bfs-dfs | sim: graph?algo=bfs&edges=1-2,1-3,2-4,2-5,3-6,3-7,4-8,5-8,6-8,7-8&start=1
### Q
Explain the Breadth-First Search (BFS) algorithm with example?
### A
**Breadth-First Search (BFS):**
BFS traverses a graph **level by level** starting from a source vertex `start`, visiting all vertices at distance $1$, then distance $2$, and so on, using a **Queue** and a `visited[]` array (to avoid revisiting vertices in cycles).

**Algorithm (`BFS(G, start)`):**
```text
1. Mark all vertices unvisited: visited[v] = 0 for all v.
2. Mark visited[start] = 1 and ENQUEUE(Q, start).
3. Repeat while Q is not empty:
   a. u = DEQUEUE(Q) and print/process u.
   b. For each adjacent vertex v of u:
        If visited[v] == 0 then:
           visited[v] = 1
           ENQUEUE(Q, v)
4. Exit.
```

**Example:** Graph with vertices `{1, 2, 3, 4, 5}` and edges `1-2, 1-3, 2-4, 2-5, 3-5`, starting at `1`:

| Step | Dequeued | Enqueued Neighbors | Queue | BFS Output |
|---|---|---|---|---|
| 0 | — | `1` | `[1]` | — |
| 1 | `1` | `2, 3` | `[2, 3]` | `1` |
| 2 | `2` | `4, 5` | `[3, 4, 5]` | `1, 2` |
| 3 | `3` | — (`5` visited) | `[4, 5]` | `1, 2, 3` |
| 4 | `4` | — | `[5]` | `1, 2, 3, 4` |
| 5 | `5` | — | `[]` | `1, 2, 3, 4, 5` |

$$\boxed{\text{BFS Traversal: } 1, 2, 3, 4, 5}$$

**Complexity:** Time $O(V + E)$ (adjacency list) or $O(V^2)$ (adjacency matrix); Space $O(V)$.

## p-24c2-q1 | CT-2 Oct 2024 | U2 | 4 | topics: t-sll-insert-delete | sim: list?kind=singly&init=10,20,30&ops=insend:40
### Q
Write an algorithm for inserting a node at the ending of Linked List? Give one example?
### A
**Algorithm (`INS_END(START, AVAIL, ITEM)`):**
```text
1. If AVAIL == NULL then write "OVERFLOW" and Exit.
2. Allocate NEW = AVAIL and AVAIL = LINK[AVAIL].
   Set INFO[NEW] = ITEM, LINK[NEW] = NULL.
3. If START == NULL then:
      Set START = NEW and Exit.
4. Set PTR = START.
5. Repeat while LINK[PTR] != NULL:
      Set PTR = LINK[PTR].
6. Set LINK[PTR] = NEW.
7. Exit.
```

**Example:** Insert `40` at the end of `10 -> 20 -> 30 -> NULL`:
- `PTR` starts at `10`, advances to `20`, and stops at `30` (since `LINK[30] == NULL`).
- Set `LINK[30] = NEW(40)`:
```text
START ---> [ 10 | * ] ---> [ 20 | * ] ---> [ 30 | * ] ---> [ 40 | NULL ]
```
**Time Complexity:** $O(n)$.

## p-24c2-q2 | CT-2 Oct 2024 | U2 | 4 | topics: t-sll-insert-delete | sim: list?kind=singly&init=10,20,30&ops=delbeg
### Q
Write an algorithm for deleting first node of Linked List?
### A
**Algorithm (`DEL_BEG(START, AVAIL)`):**
```text
1. [Check Underflow]
   If START == NULL then:
      Write "UNDERFLOW" and Exit.
2. [Save pointer to first node]
   Set PTR = START.
3. [Advance START to second node]
   Set START = LINK[START].
4. [Return deleted node to free list]
   Set LINK[PTR] = AVAIL.
   Set AVAIL = PTR.
5. Exit.
```
*Diagram (deleting first node `10` from `10 -> 20 -> 30 -> NULL`):*
```text
Before: START ---> [ 10 | * ] ---> [ 20 | * ] ---> [ 30 | NULL ]
After:  START -------------------> [ 20 | * ] ---> [ 30 | NULL ]
```
**Time Complexity:** $O(1)$.

## p-24c2-q3 | CT-2 Oct 2024 | U3 | 4 | topics: t-infix-postfix-prefix | sim: expr?mode=postfix&e=A/B*C%5ED%2BE-F*G%2BH/I-J
### Q
Convert the following given Infix expression into prefix and postfix expression –
`A/B*C^D+E-F*G+H/I-J`
### A
#### 1. Infix $\to$ Postfix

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
| `END` | | `AB/CD^*E+FG*-HI/+J-` |

$$\boxed{\text{Postfix: } \texttt{AB/CD\^{}*E+FG*-HI/+J-}}$$

#### 2. Infix $\to$ Prefix (Reverse Method)
1. **Reversed expression:** `J-I/H+G*F-E+D^C*B/A`
2. **Postfix of reversed** (equal-priority L$\to$R operators do not pop; `^` pops):

| Symbol | Stack | Expression |
|---|---|---|
| `J` | | `J` |
| `-` | `-` | `J` |
| `I` | `-` | `JI` |
| `/` | `-/` | `JI` |
| `H` | `-/` | `JIH` |
| `+` | `-+` | `JIH/` |
| `G` | `-+` | `JIH/G` |
| `*` | `-+*` | `JIH/G` |
| `F` | `-+*` | `JIH/GF` |
| `-` | `-+-` | `JIH/GF*` |
| `E` | `-+-` | `JIH/GF*E` |
| `+` | `-+-+` | `JIH/GF*E` |
| `D` | `-+-+` | `JIH/GF*ED` |
| `^` | `-+-+^` | `JIH/GF*ED` |
| `C` | `-+-+^` | `JIH/GF*EDC` |
| `*` | `-+-+*` | `JIH/GF*EDC^` |
| `B` | `-+-+*` | `JIH/GF*EDC^B` |
| `/` | `-+-+*/` | `JIH/GF*EDC^B` |
| `A` | `-+-+*/` | `JIH/GF*EDC^BA` |
| `END` | | `JIH/GF*EDC^BA/*+-+-` |

3. **Reverse** to get Prefix:

$$\boxed{\text{Prefix: } \texttt{-+-+*/AB\^{}CDE*FG/HIJ}}$$

## p-24c2-q4 | CT-2 Oct 2024 | U3 | 3 | topics: t-queue-linear | sim: queue?kind=linear&size=5&ops=enq:10,enq:20,deq
### Q
What is Queue? What is Underflow and overflow condition for Queue?
### A
**1. Queue:** A linear **FIFO (First-In, First-Out)** data structure where insertions (`Enqueue`) occur at `REAR` and deletions (`Dequeue`) occur at `FRONT`.

**2. Underflow & Overflow Conditions (0-based array `Q[0..MAX-1]`, initially `FRONT = -1, REAR = -1`):**
- **Overflow:** Attempting to enqueue when the queue is full: **`REAR == MAX - 1`** *(in circular queue: `(REAR + 1) % MAX == FRONT`)*.
- **Underflow:** Attempting to dequeue when the queue is empty: **`FRONT == -1 || FRONT > REAR`**.

## p-23e-q1a | End-sem 2023-24 | U1 | 2.5 | topics: t-ds-intro | sim:
### Q
Write any five attributes of entity `BANK`?
### A
Five attributes of the entity `BANK` (or bank account/branch record) are:
1. `Branch_ID` (unique identifier of the branch)
2. `Bank_Name` (name of the bank)
3. `IFSC_Code` (branch routing code)
4. `Address` / `City` (location of the branch)
5. `Account_No` or `Total_Assets` (customer account / branch balance metric)

## p-23e-q1b | End-sem 2023-24 | U4 | 2.5 | topics: t-bst | sim: bst?data=10,5,20,15,30
### Q
What is binary search tree?
### A
A **Binary Search Tree (BST)** is a binary tree in which for every node $N$:
- All keys in `N->left` are **strictly less** than `N->data`.
- All keys in `N->right` are **greater** than `N->data`.
- Both left and right subtrees are also BSTs.

Its Inorder traversal always yields keys in **sorted ascending order**. Average search/insert/delete time is $O(\log n)$ ($O(n)$ worst case when skewed).

## p-23e-q1c | End-sem 2023-24 | U3 | 2.5 | topics: t-infix-postfix-prefix | sim: expr?mode=prefix&e=B*(Z/D)/E-F*(G%2BT-S)
### Q
Translate infix expression into its equivalent prefix expression:
`B*(Z/D)/E-F*(G+T-S)`
### A
Using the **Reverse Method**:
1. **Reverse** infix and swap `(` $\leftrightarrow$ `)`: `(S-T+G)*F-E/(D/Z)*B`
2. **Convert reversed infix to postfix** (equal-priority L$\to$R operators do not pop):

| Symbol | Stack | Expression |
|---|---|---|
| `(` | `(` | |
| `S` | `(` | `S` |
| `-` | `(-` | `S` |
| `T` | `(-` | `ST` |
| `+` | `(-+` | `ST` |
| `G` | `(-+` | `STG` |
| `)` | | `STG+-` |
| `*` | `*` | `STG+-` |
| `F` | `*` | `STG+-F` |
| `-` | `-` | `STG+-F*` |
| `E` | `-` | `STG+-F*E` |
| `/` | `-/` | `STG+-F*E` |
| `(` | `-/(` | `STG+-F*E` |
| `D` | `-/(` | `STG+-F*ED` |
| `/` | `-/(/` | `STG+-F*ED` |
| `Z` | `-/(/` | `STG+-F*EDZ` |
| `)` | `-/` | `STG+-F*EDZ/` |
| `*` | `-/*` | `STG+-F*EDZ/` |
| `B` | `-/*` | `STG+-F*EDZ/B` |
| `END` | | `STG+-F*EDZ/B*/-` |

3. **Reverse** the result to obtain Prefix:

$$\boxed{\text{Prefix: } \texttt{-/*B/ZDE*F-+GTS}}$$

## p-23e-q1d | End-sem 2023-24 | U1 | 2.5 | topics: t-ds-intro | sim:
### Q
What is data structure? Name the different types of linear data structure?
### A
A **Data Structure** is a logical and mathematical model of organizing, storing, and managing data in computer memory so operations on it can be performed efficiently.

The four **Linear Data Structures** (elements arranged sequentially in one level) are:
1. **Array**
2. **Linked List**
3. **Stack**
4. **Queue**

## p-23e-q1e | End-sem 2023-24 | U4 | 2.5 | topics: t-tree-traversal | sim: traverse?level=1,2,3,4,5
### Q
What are different types of tree traversals, write the name?
### A
The four standard binary tree traversals are:
1. **Preorder Traversal** (NLR — Root, Left, Right)
2. **Inorder Traversal** (LNR — Left, Root, Right)
3. **Postorder Traversal** (LRN — Left, Right, Root)
4. **Level-Order Traversal** (Breadth-First, level by level using a Queue)

## p-23e-q1f | End-sem 2023-24 | U3 | 2.5 | topics: t-queue-variants | sim: queue?kind=deque&size=5&ops=insr:10,insr:20,insf:5,delf,delr
### Q
What is Dequeue?
### A
A **Deque (Double-Ended Queue)** is a linear list in which elements can be **inserted and deleted from both ends** (`FRONT` and `REAR`), but not in the middle.

Two restricted variants:
1. **Input-restricted deque:** Insertion allowed at only one end; deletion at both ends.
2. **Output-restricted deque:** Deletion allowed at only one end; insertion at both ends.

*(Note: Do not confuse the noun **Deque** [double-ended queue] with the verb **dequeue** [removing an element from a queue].)*

## p-23e-q1g | End-sem 2023-24 | U4 | 2.5 | topics: t-avl | sim: avl?data=30,20,10
### Q
What is a balance factor?
### A
In an **AVL Tree**, the **Balance Factor (BF)** of a node $v$ is the difference between the height of its left subtree and the height of its right subtree:
$$\text{BF}(v) = \text{Height}(\text{Left Subtree of } v) - \text{Height}(\text{Right Subtree of } v)$$
For an AVL tree to remain height-balanced, every node must satisfy $\text{BF}(v) \in \{-1, 0, +1\}$.

## p-23e-q1h | End-sem 2023-24 | U1 | 2.5 | topics: t-divide-conquer-sorts | sim: sort?algo=quick&data=44,33,11,55,77
### Q
Write the name of two sorting algorithms that are divide and conquer type?
### A
The two classic **Divide-and-Conquer** sorting algorithms are:
1. **Quick Sort** (partitions around a pivot, then recursively sorts subarrays)
2. **Merge Sort** (splits array into halves, recursively sorts each half, then merges them)

## p-23e-q2 | End-sem 2023-24 | U1 | 8 | topics: t-searching | sim: search?algo=binary&data=11,22,30,33,40,44,55,60,66,77,80,88,99&item=85
### Q
Given sorted 13 elements array `DATA` – `11, 22, 30, 33, 40, 44, 55, 60, 66, 77, 80, 88, 99`. Apply binary search for:
A. `ITEM = 11`
B. `ITEM = 85`
### A
Let `DATA[1..13] = [11, 22, 30, 33, 40, 44, 55, 60, 66, 77, 80, 88, 99]` (1-based, $N = 13$).

#### A. Search for `ITEM = 11`

| Step | `BEG` | `END` | `MID` | `DATA[MID]` | Comparison with `11` | Action |
|---|---|---|---|---|---|---|
| 1 | 1 | 13 | 7 | `55` | `11 < 55` | `END = 6` |
| 2 | 1 | 6 | 3 | `30` | `11 < 30` | `END = 2` |
| 3 | 1 | 2 | 1 | `11` | `11 == 11` | **Found at `LOC = 1`** |

$$\boxed{\text{ITEM } = 11 \text{ found at } \text{LOC} = 1 \text{ (after 3 comparisons)}}$$

#### B. Search for `ITEM = 85`

| Step | `BEG` | `END` | `MID` | `DATA[MID]` | Comparison with `85` | Action |
|---|---|---|---|---|---|---|
| 1 | 1 | 13 | 7 | `55` | `85 > 55` | `BEG = 8` |
| 2 | 8 | 13 | 10 | `77` | `85 > 77` | `BEG = 11` |
| 3 | 11 | 13 | 12 | `88` | `85 < 88` | `END = 11` |
| 4 | 11 | 11 | 11 | `80` | `85 > 80` | `BEG = 12` |
| 5 | 12 | 11 | — | — | `BEG > END` | **Stop; Not Found (`LOC = NULL`)** |

$$\boxed{\text{ITEM } = 85 \text{ is NOT present in DATA (LOC = NULL)}}$$

## p-23e-q3 | End-sem 2023-24 | U1 | 8 | topics: t-arrays-address,t-ds-intro | sim: address?M=26&N=4&base=100&w=4&J=11&K=4
### Q
(i) Consider $26 \times 4$ matrix array `SCORE`, suppose `Base(SCORE) = 100` & there are `W = 4` words per memory cell. Assume the programming language stores two-dimensional arrays using row major order and column major order, then address of `SCORE[11, 4]` & `SCORE[10, 3]` are? [6]
(ii) What are the various operations that can be performed over data structure? Explain in Details? [2]
### A
#### (i) 2-D Array Address Calculation
Given: $M = 26$ rows, $N = 4$ columns, $\text{Base} = 100$, $w = 4$ (Lipschutz 1-based indexing).

**1. Row-Major Order:** $\text{LOC}(A[J, K]) = \text{Base} + w \big[N(J - 1) + (K - 1)\big]$
- For `SCORE[11, 4]` ($J = 11, K = 4$):
  $$\text{LOC}(\text{SCORE}[11, 4]) = 100 + 4\big[4(11 - 1) + (4 - 1)\big] = 100 + 4(40 + 3) = 100 + 172 = \boxed{272}$$
- For `SCORE[10, 3]` ($J = 10, K = 3$):
  $$\text{LOC}(\text{SCORE}[10, 3]) = 100 + 4\big[4(10 - 1) + (3 - 1)\big] = 100 + 4(36 + 2) = 100 + 152 = \boxed{252}$$

**2. Column-Major Order:** $\text{LOC}(A[J, K]) = \text{Base} + w \big[M(K - 1) + (J - 1)\big]$
- For `SCORE[11, 4]` ($J = 11, K = 4$):
  $$\text{LOC}(\text{SCORE}[11, 4]) = 100 + 4\big[26(4 - 1) + (11 - 1)\big] = 100 + 4(78 + 10) = 100 + 352 = \boxed{452}$$
- For `SCORE[10, 3]` ($J = 10, K = 3$):
  $$\text{LOC}(\text{SCORE}[10, 3]) = 100 + 4\big[26(3 - 1) + (10 - 1)\big] = 100 + 4(52 + 9) = 100 + 244 = \boxed{344}$$

#### (ii) Operations on Data Structures
Same as [p-25e-q1](#p-25e-q1) — Traversing, Searching, Inserting, Deleting, Sorting, Merging.

## p-23e-q4 | End-sem 2023-24 | U2 | 8 | topics: t-sll-basics | sim: list?kind=singly&init=10,20,30,40&ops=search:30
### Q
What is linked list? Write an algorithm to find whether a particular element is present or not in a linked list if the list is sorted in ascending order. [3+5]
### A
Same as [p-24e-q4or](#p-24e-q4or) — see that answer (definition of linked list + sorted SLL search algorithm with early exit when `INFO[PTR] > ITEM`).

## p-23e-q5 | End-sem 2023-24 | U2 | 8 | topics: t-sll-basics,t-sll-insert-delete | sim: list?kind=singly&init=10,20,30&ops=insbeg:5
### Q
What is linked list? Write an algorithm to insert an `ITEM` at the beginning of linked list? Give an example? [3+5]
### A
**1. Linked List:** A linear dynamic collection of nodes stored in non-contiguous memory, where each node contains `INFO` (data) and `LINK` (pointer to the next node), accessed via `START`.

**2. Algorithm (`INS_BEG(START, AVAIL, ITEM)`):**
```text
1. If AVAIL == NULL then write "OVERFLOW" and Exit.
2. Set NEW = AVAIL and AVAIL = LINK[AVAIL].
3. Set INFO[NEW] = ITEM.
4. Set LINK[NEW] = START.
5. Set START = NEW.
6. Exit.
```

**3. Example:** Insert `5` at the beginning of `10 -> 20 -> 30 -> NULL`:
- `NEW` gets `5`, `LINK[NEW]` points to old `START` (`10`), then `START` updates to `NEW`:
```text
START ---> [ 5 | * ] ---> [ 10 | * ] ---> [ 20 | * ] ---> [ 30 | NULL ]
```
**Time Complexity:** $O(1)$.

## p-23e-q6 | End-sem 2023-24 | U3 | 8 | topics: t-stack-basics | sim: stack?size=5&ops=push:10,push:20,push:30,pop
### Q
What is stack? What is underflow and overflow condition in stack? Write an algorithm for Array implementation of stack operation (Push & Pop Operation). [2+2+4]
### A
Same as [p-25e-q6](#p-25e-q6) — see that answer.

## p-23e-q7 | End-sem 2023-24 | U3 | 8 | topics: t-queue-linear | sim: queue?kind=linear&size=5&ops=enq:10,enq:20,deq
### Q
What is queue? What is underflow and overflow condition in queue? Write an algorithm for insertion and Deletion in Queue. Use Array representation of Queue? [2+2+4]
### A
Same as [p-24e-q6or](#p-24e-q6or) — see that answer.

## p-23e-q8 | End-sem 2023-24 | U4 | 8 | topics: t-binary-tree,t-bst | sim: bst?data=64,2,44,99,108,77,55,26,13,110,98,84
### Q
What is Complete and Full Binary Tree? Insert the following items one after another into an empty BST – `64, 2, 44, 99, 108, 77, 55, 26, 13, 110, 98, and 84`. Solve Step by step. [4+4]
### A
#### 1. Complete vs Full Binary Tree
Same comparison & diagrams as [p-25c2-q4](#p-25c2-q4).

#### 2. Step-by-Step BST Insertion (`64, 2, 44, 99, 108, 77, 55, 26, 13, 110, 98, 84`)
1. `64` $\to$ root.
2. `2` ($< 64$) $\to$ left of `64`.
3. `44` ($< 64, > 2$) $\to$ right of `2`.
4. `99` ($> 64$) $\to$ right of `64`.
5. `108` ($> 64, > 99$) $\to$ right of `99`.
6. `77` ($> 64, < 99$) $\to$ left of `99`.
7. `55` ($< 64, > 2, > 44$) $\to$ right of `44`.
8. `26` ($< 64, > 2, < 44$) $\to$ left of `44`.
9. `13` ($< 64, > 2, < 44, < 26$) $\to$ left of `26`.
10. `110` ($> 64, > 99, > 108$) $\to$ right of `108`.
11. `98` ($> 64, < 99, > 77$) $\to$ right of `77`.
12. `84` ($> 64, < 99, > 77, < 98$) $\to$ left of `98`.

**Final BST:**
```text
                 64
               /    \
              2      99
               \    /  \
               44  77  108
              /  \   \    \
             26  55  98   110
            /       /
           13      84
```
**Verification (Inorder):** `2, 13, 26, 44, 55, 64, 77, 84, 98, 99, 108, 110`.

## p-23e-q9 | End-sem 2023-24 | U4 | 8 | topics: t-tree-terms,t-binary-tree | sim: traverse?level=1,2,3,4,5,6,7
### Q
Discuss following with reference to trees with example. [8]
(i) Level and Height of the tree
(ii) Complete Binary Tree
(iii) Full Binary Tree
(iv) Leaf Node
(v) Internal and External Nodes
### A
Consider the sample tree:
```text
          10          <- Level 0 (Root)
         /  \
        20   30       <- Level 1
       /  \    \
      40  50   60     <- Level 2 (Leaves)
```

**(i) Level and Height of the Tree:**
- **Level:** Distance (number of edges) from the root. Root `10` is at Level `0`, `20, 30` at Level `1`, `40, 50, 60` at Level `2`. *(In 1-based convention, root is Level `1`.)*
- **Height:** Length of the longest path from the root to a leaf. Here height = **$2$ edges** (or $3$ levels).

**(ii) Complete Binary Tree:**
All levels except possibly the last are completely filled, and the last level is packed strictly from left to right. Example: nodes `1, 2, 3, 4, 5, 6` in level order.

**(iii) Full Binary Tree:**
Every node has either **$0$ or $2$ children** (no node has exactly $1$ child). Example: `10` with children `20, 30`, where `20` has `40, 50` and `30` has `0` children.

**(iv) Leaf (Terminal) Node:**
A node with degree $0$ (no children). Example: `40, 50, 60`.

**(v) Internal and External Nodes:**
- **Internal Node:** A node having at least one child ($\deg \ge 1$). Example: `10, 20, 30`.
- **External Node:** A node with no children (leaf). In an **Extended Binary Tree**, dummy failure nodes ($\square$) attached to every `NULL` pointer are specifically called external nodes (if there are $n$ internal nodes, there are $n + 1$ external nodes).

## p-23e-q10 | End-sem 2023-24 | U5 | 8 | topics: t-graph-terms | sim: graph?algo=repr&edges=1-2,2-3,3-1,1-4&directed=1
### Q
Define the following terms with example – [8]
a) Loop and cycle
b) Weighted Graph
c) In Degree and out degree of a node
d) Multiple Edges
e) Directed Graph
### A
Parts **(a)–(d)**: Same as [p-25e-q10](#p-25e-q10).

**e) Directed Graph (Digraph):**
A graph $G = (V, E)$ in which every edge is an **ordered pair** $(u, v)$ having a specific direction from tail $u$ to head $v$ ($u \to v$). Example: $V = \{1, 2, 3\}$, $E = \{(1, 2), (2, 3), (3, 1)\}$ (e.g., Twitter follow graph or one-way road network).

## p-23e-q11 | End-sem 2023-24 | U5 | 8 | topics: t-graph-terms | sim: graph?algo=repr&edges=1-2,1-3,2-4,2-5,3-4
### Q
Define the following terms with example – [8]
a) Loop and cycle
b) Simple Path
c) In and Out Degree of a node
d) Adjacent Nodes
e) Undirected Graph
### A
Parts **(a), (c), (d)**: Same as [p-25e-q10](#p-25e-q10).

**b) Simple Path:**
A path from vertex $u$ to vertex $v$ in which **all vertices (and edges) are distinct** (no vertex is visited more than once, except possibly start = end in a cycle). Example: in edges `1-2, 2-4, 4-3`, `1 -> 2 -> 4 -> 3` is a simple path.

**e) Undirected Graph:**
A graph $G = (V, E)$ in which edges are **unordered pairs** $\{u, v\}$ with no direction — traversal is possible in both directions ($u \leftrightarrow v$). Example: $V = \{1, 2, 3\}$, $E = \{\{1, 2\}, \{2, 3\}\}$ (e.g., two-way road network or mutual friendships).

## p-23c2-q1 | CT-2 Dec 2023 | U2 | 4 | topics: t-sll-insert-delete | sim: list?kind=singly&init=10,20,30&ops=insbeg:5
### Q
Write an algorithm for inserting a node at the Beginning of Linked List? Give one example? [3+1 Marks]
### A
Same as [p-23e-q5](#p-23e-q5) (algorithm `INS_BEG` + diagrammed example inserting `5` before `10 -> 20 -> 30 -> NULL`).

## p-23c2-q2 | CT-2 Dec 2023 | U1 | 4 | topics: t-divide-conquer-sorts | sim: sort?algo=merge&data=11,6,21,16,31,26,41,36
### Q
Sort the given list of elements using Merge sort (solve in details) –
`11, 6, 21, 16, 31, 26, 41, 36`
### A
Merge Sort follows **Divide and Conquer**: split the array at `mid = (low + high) / 2` until subarrays have size $1$, then merge sorted pairs bottom-up.

```text
Initial:      [11, 6, 21, 16, 31, 26, 41, 36]
                    /                  \
Divide 1:    [11, 6, 21, 16]      [31, 26, 41, 36]
               /        \            /        \
Divide 2:   [11, 6]   [21, 16]    [31, 26]  [41, 36]
             /   \     /    \      /   \     /    \
Divide 3:  [11]  [6] [21]  [16]  [31] [26] [41]  [36]
             \   /     \    /      \   /     \    /
Merge 1:    [6, 11]   [16, 21]    [26, 31]  [36, 41]
               \        /            \        /
Merge 2:    [6, 11, 16, 21]      [26, 31, 36, 41]
                    \                  /
Merge 3:      [6, 11, 16, 21, 26, 31, 36, 41]
```

**Step-by-step Merge Trace:**
1. **Merge singletons:** `[11] + [6] -> [6, 11]`; `[21] + [16] -> [16, 21]`; `[31] + [26] -> [26, 31]`; `[41] + [36] -> [36, 41]`.
2. **Merge pairs of size 2:**
   - `[6, 11]` and `[16, 21]` $\to$ `[6, 11, 16, 21]`
   - `[26, 31]` and `[36, 41]` $\to$ `[26, 31, 36, 41]`
3. **Final Merge:** Compare heads of `[6, 11, 16, 21]` and `[26, 31, 36, 41]`:
   `6, 11, 16, 21` (from left), followed by `26, 31, 36, 41` (from right).

$$\boxed{\text{Sorted Array: } 6, 11, 16, 21, 26, 31, 36, 41}$$

**Complexity:** $O(n \log n)$ in all cases; Space $O(n)$.

## p-23c2-q3 | CT-2 Dec 2023 | U2 | 4 | topics: t-sll-insert-delete | sim: list?kind=singly&init=10,20,30&ops=delbeg
### Q
Write an algorithm for deleting first node of Linked List? [4 Marks]
### A
Same as [p-24c2-q2](#p-24c2-q2) — see that answer.

## p-23c2-q4 | CT-2 Dec 2023 | U2 | 3 | topics: t-sll-basics | sim: list?kind=singly&init=10,20,30
### Q
What is linked list? What do you mean by `Start == Null`? [2+1 Marks]
### A
**1. Linked List:** A dynamic linear data structure composed of nodes connected by pointers, where each node holds `INFO` (data) and `LINK` (address of next node).

**2. Meaning of `START == NULL`:**
`START` stores the address of the first node. **`START == NULL`** means the linked list is **empty** (contains $0$ nodes) — this is the **Underflow condition** when attempting deletion or traversal.

## p-23c1-q1 | CT-1 Nov 2023 | U1 | 3 | topics: t-ds-intro | sim:
### Q
What are common operations that can be performed on a data structure? Explain in brief?
### A
Same as [p-25e-q1](#p-25e-q1) — Traversing, Searching, Inserting, Deleting, Sorting, and Merging.

## p-23c1-q2 | CT-1 Nov 2023 | U1 | 4 | topics: t-arrays-address | sim: address?M=25&N=4&base=220&w=4&J=4&K=2
### Q
Consider $25 \times 4$ matrix array `SCORE`, suppose `Base(SCORE) = 220` and there are `W = 4` words per memory cell. Assume the programming language stores 2D array. Then address of `SCORE[4,2]` & `SCORE[8,3]` using – [2+2=4 Marks]
A> Row Major Order
B> Column Major Order
### A
Given: $M = 25$ rows, $N = 4$ columns, $\text{Base} = 220$, $w = 4$ (Lipschutz 1-based indexing).

#### A. Row-Major Order
Formula: $\text{LOC}(A[J, K]) = \text{Base} + w \big[N(J - 1) + (K - 1)\big]$

- **For `SCORE[4, 2]`** ($J = 4, K = 2$):
  $$\text{LOC}(\text{SCORE}[4, 2]) = 220 + 4\big[4(4 - 1) + (2 - 1)\big] = 220 + 4(12 + 1) = 220 + 52 = \boxed{272}$$
- **For `SCORE[8, 3]`** ($J = 8, K = 3$):
  $$\text{LOC}(\text{SCORE}[8, 3]) = 220 + 4\big[4(8 - 1) + (3 - 1)\big] = 220 + 4(28 + 2) = 220 + 120 = \boxed{340}$$

#### B. Column-Major Order
Formula: $\text{LOC}(A[J, K]) = \text{Base} + w \big[M(K - 1) + (J - 1)\big]$

- **For `SCORE[4, 2]`** ($J = 4, K = 2$):
  $$\text{LOC}(\text{SCORE}[4, 2]) = 220 + 4\big[25(2 - 1) + (4 - 1)\big] = 220 + 4(25 + 3) = 220 + 112 = \boxed{332}$$
- **For `SCORE[8, 3]`** ($J = 8, K = 3$):
  $$\text{LOC}(\text{SCORE}[8, 3]) = 220 + 4\big[25(3 - 1) + (8 - 1)\big] = 220 + 4(50 + 7) = 220 + 228 = \boxed{448}$$

## p-23c1-q3 | CT-1 Nov 2023 | U1 | 4 | topics: t-searching | sim: search?algo=binary&data=4,13,20,25,45,55,65,75,78,86&item=95
### Q
Apply Binary Search Algorithm for `ITEM = 95` if elements are –
`4, 13, 20, 25, 45, 55, 65, 75, 78, 86`
### A
Let `DATA[1..10] = [4, 13, 20, 25, 45, 55, 65, 75, 78, 86]` (1-based, $N = 10$), `ITEM = 95`.

| Step | `BEG` | `END` | `MID` | `DATA[MID]` | Comparison with `95` | Action |
|---|---|---|---|---|---|---|
| 1 | 1 | 10 | $\lfloor 11/2 \rfloor = 5$ | `45` | `95 > 45` | `BEG = 6` |
| 2 | 6 | 10 | $\lfloor 16/2 \rfloor = 8$ | `75` | `95 > 75` | `BEG = 9` |
| 3 | 9 | 10 | $\lfloor 19/2 \rfloor = 9$ | `78` | `95 > 78` | `BEG = 10` |
| 4 | 10 | 10 | $\lfloor 20/2 \rfloor = 10$ | `86` | `95 > 86` | `BEG = 11` |
| 5 | 11 | 10 | — | — | `BEG > END` | **Stop; Not Found (`LOC = NULL`)** |

$$\boxed{\text{ITEM } = 95 \text{ is NOT present in DATA (LOC = NULL)}}$$

## p-23c1-q4 | CT-1 Nov 2023 | U1 | 4 | topics: t-divide-conquer-sorts | sim: sort?algo=quick&data=44,33,11,55,77,90,40,80,70
### Q
Sort the given list of elements using quick sort algorithm –
`44, 33, 11, 55, 77, 90, 40, 80, 70`
### A
Using the first-element pivot partition (`pivot = a[low]`, scan `i` right while `a[i] <= pivot && i < high`, scan `j` left while `a[j] > pivot`):

| Call `(low..high)` | `pivot` | Inner Swaps (`i <-> j`) | Final Pivot Swap (`low <-> j`) | Array State After Partition |
|---|---|---|---|---|
| `0..8` | `44` | `i=3 (55) <-> j=6 (40)` | `a[0](44) <-> a[3](40)` | `40, 33, 11, [44], 77, 90, 55, 80, 70` |
| `0..2` | `40` | none (`i=2, j=2`) | `a[0](40) <-> a[2](11)` | `11, 33, [40], 44, 77, 90, 55, 80, 70` |
| `0..1` | `11` | none (`i=1, j=0`) | `a[0](11) <-> a[0](11)` | `[11], 33, 40, 44, 77, 90, 55, 80, 70` |
| `4..8` | `77` | `i=5 (90) <-> j=8 (70)` | `a[4](77) <-> a[6](55)` | `11, 33, 40, 44, 55, 70, [77], 80, 90` |
| `4..5` | `55` | none (`i=5, j=4`) | `a[4](55) <-> a[4](55)` | `11, 33, 40, 44, [55], 70, 77, 80, 90` |
| `7..8` | `80` | none (`i=8, j=7`) | `a[7](80) <-> a[7](80)` | `11, 33, 40, 44, 55, 70, 77, [80], 90` |

$$\boxed{\text{Sorted Array: } 11, 33, 40, 44, 55, 70, 77, 80, 90}$$

# Frequency
| Topic | Times asked | Papers |
|---|---|---|
| t-sll-insert-delete | 9 | End-sem 2025-26, CT-1 Aug 2025, End-sem 2024-25, CT-2 Oct 2024, End-sem 2023-24, CT-2 Dec 2023 |
| t-ds-intro | 7 | End-sem 2025-26, End-sem 2024-25, End-sem 2023-24, CT-1 Nov 2023 |
| t-sll-basics | 7 | End-sem 2025-26, CT-1 Aug 2025, End-sem 2024-25, End-sem 2023-24, CT-2 Dec 2023 |
| t-binary-tree | 6 | End-sem 2025-26, CT-2 Oct 2025, End-sem 2024-25, End-sem 2023-24 |
| t-graph-terms | 6 | End-sem 2025-26, End-sem 2024-25, End-sem 2023-24 |
| t-bst | 5 | End-sem 2025-26, End-sem 2024-25, End-sem 2023-24 |
| t-divide-conquer-sorts | 5 | CT-1 Aug 2025, End-sem 2024-25, End-sem 2023-24, CT-2 Dec 2023, CT-1 Nov 2023 |
| t-infix-postfix-prefix | 5 | End-sem 2025-26, CT-2 Oct 2025, End-sem 2024-25, CT-2 Oct 2024, End-sem 2023-24 |
| t-queue-linear | 5 | End-sem 2025-26, CT-2 Oct 2025, End-sem 2024-25, CT-2 Oct 2024, End-sem 2023-24 |
| t-searching | 5 | End-sem 2025-26, CT-1 Aug 2025, End-sem 2024-25, End-sem 2023-24, CT-1 Nov 2023 |
| t-tree-traversal | 4 | End-sem 2025-26, CT-2 Oct 2025, End-sem 2024-25, End-sem 2023-24 |
| t-stack-basics | 3 | End-sem 2025-26, End-sem 2024-25, End-sem 2023-24 |
| t-arrays-address | 2 | End-sem 2023-24, CT-1 Nov 2023 |
| t-avl | 2 | End-sem 2024-25, End-sem 2023-24 |
| t-bfs-dfs | 2 | End-sem 2025-26, End-sem 2024-25 |
| t-dll-cll-header | 1 | End-sem 2024-25 |
| t-queue-variants | 1 | End-sem 2023-24 |
| t-simple-sorts | 1 | End-sem 2025-26 |
| t-spanning-mst | 1 | End-sem 2025-26 |
| t-tree-terms | 1 | End-sem 2023-24 |
