# Unit 4 | Trees

## t-tree-terms | Tree terminology & algebraic expressions | sims: traverse?level=1,2,3,4,5,null,6

A **tree** is a non-linear hierarchical data structure consisting of a finite set of elements called **nodes** connected by directed **edges**, such that one node is the **root** and the remaining nodes are partitioned into $m \ge 0$ disjoint subtrees. Unlike arrays or linked lists, trees have no cycles and represent parent–child relationships.

### Core Tree Terminology

Consider the tree below (root = `A`):

```text
          A            <- Level 0 (Root)
        /   \
       B     C         <- Level 1
      / \     \
     D   E     F       <- Level 2 (D, E, F are leaves)
```

- **Node & Edge:** A node stores data; an edge connects a parent node to a child node.
- **Root:** The topmost node with no parent (`A`).
- **Parent, Child & Siblings:** `A` is the parent of `B` and `C`. `B` and `C` are children of `A`. Nodes sharing the same parent (`B` and `C`, or `D` and `E`) are **siblings**.
- **Degree of a Node:** Number of children (subtrees) of that node. Here, $\deg(A) = 2$, $\deg(C) = 1$, $\deg(D) = 0$.
- **Degree of a Tree:** Maximum degree among all nodes in the tree (here $2$).
- **Leaf (Terminal / External) Node:** A node with degree $0$ (no children): `D`, `E`, `F`.
- **Internal (Non-terminal) Node:** A node with at least one child (degree $\ge 1$): `A`, `B`, `C`. *(Note: in Extended Binary Trees, "external nodes" specifically refer to added dummy null nodes.)*
- **Level:** Distance from the root. In $0$-based convention, root is at level $0$, its children at level $1$, etc. *(Some textbooks like Lipschutz start root at level $1$; always state your convention in the exam.)*
- **Depth of a Node:** Number of edges on the path from root to that node ($\text{depth}(D) = 2$).
- **Height of a Tree:** Maximum level (or number of nodes on the longest root-to-leaf path, depending on convention: $2$ edges / $3$ nodes here).
- **Path & Path Length:** A sequence of consecutive edges from an ancestor to a descendant, e.g., $A \to B \to E$ has path length $2$ edges.
- **Forest:** A collection of disjoint trees obtained by removing the root of a tree.

### Algebraic Expressions (Expression Trees)

An **expression tree** is a binary tree used to represent algebraic expressions:
- **Leaf nodes** store **operands** (variables or constants).
- **Internal nodes** store **operators** (`+`, `-`, `*`, `/`, `^`).

For $(A + B) * (C - D)$:

```text
          *
        /   \
       +     -
      / \   / \
     A   B C   D
```

Traversing an expression tree directly yields the three Polish notations:
- **Inorder (LNR):** `A + B * C - D` (gives infix; add parentheses at each operator)
- **Preorder (NLR):** `* + A B - C D` (gives prefix)
- **Postorder (LRN):** `A B + C D - *` (gives postfix)

### Hinglish

Tree ko ulta ped (inverted tree) samjho: root sabse upar hota hai aur leaves neeche! Degree matlab ek node ke kitne bacche hain; jiska zero baccha woh leaf (terminal), aur jiska kam se kam ek baccha woh internal node. Expression tree mein operators hamesha upar (internal) aur operands hamesha neeche (leaves) baithte hain — Postorder nikaloge toh seedha Postfix mil jayega.

### Exam answer

**Definition:** A tree $T$ is a finite, non-empty set of nodes with one designated node called the **root**, and the remaining nodes partitioned into $k \ge 0$ disjoint subsets $T_1, T_2, \dots, T_k$, each of which is itself a tree (subtree).

**Key Terms with Example:**

```text
          10          (Level 0, Root)
         /  \
        20   30       (Level 1, Siblings)
       /  \    \
      40  50   60     (Level 2, Leaves)
```

1. **Level of a Node:** Number of edges from the root to that node (Root `10` is at Level $0$; `20, 30` at Level $1$; `40, 50, 60` at Level $2$).
2. **Height of Tree:** Length of the longest path from root to a leaf. Here height $= 2$ edges (or $3$ levels if root is level $1$).
3. **Leaf (Terminal) Node:** A node with degree $0$ (no children). Example: `40, 50, 60`.
4. **Internal Node:** A node with at least one child (degree $\ge 1$). Example: `10, 20, 30`.
5. **External Nodes:** In a general tree, leaf nodes are terminal/external; in an **extended binary tree**, special failure nodes ($\square$) attached to empty links are called external nodes.
6. **Algebraic Expression Representation:** An expression like $(A+B)*(C-D)$ is stored with operators (`*`, `+`, `-`) at internal nodes and operands (`A`, `B`, `C`, `D`) at leaf nodes.

### Videos
- -DzowlcaUmE | Binary Tree in Data Structures · All about Binary Tree · DSA Course | Apna College
- YAdLFsTG70w | 5.1 Tree in Data Structure · Introduction to Trees · Data Structures Tutorials | Jenny's Lectures CS IT
- I_JuQ5ayPmc | L-3.12: Introduction to Trees (Binary Tree, Almost Complete Binary Tree, Full BT, Complete BT, BST) | Gate Smashers

## t-binary-tree | Binary tree types & extended binary trees | sims: traverse?level=1,2,3,4,5,6,7 ; traverse?level=1,2,3,4,5

A **binary tree** is a finite set of nodes that is either empty, or consists of a root and two disjoint binary trees called the **left subtree** and the **right subtree**. Every node has degree at most $2$, and the order of children matters (a left child differs from a right child).

### Important Binary Tree Formulas

Let height $h \ge 1$ be the number of levels (root at level $1$):
- Maximum nodes at level $k$: $2^{k-1}$ (or $2^k$ if root is level $0$).
- **Maximum nodes in a binary tree of height $h$:** $n_{\max} = 2^h - 1$.
- **Minimum height for $n$ nodes:** $h_{\min} = \lceil \log_2(n + 1) \rceil$.
- **Maximum height for $n$ nodes:** $h_{\max} = n$ (skewed tree).

### Types of Binary Trees

Exams frequently ask to distinguish **Full / Strictly Binary Tree**, **Complete Binary Tree**, and **Perfect Binary Tree**. Note that textbooks use slightly different names (Lipschutz calls a completely filled tree "Complete/Full", while Cormen calls 0-or-2-children "Full" and completely filled "Perfect"). Mentioning both makes your answer bulletproof:

1. **Full (Strictly) Binary Tree:** Every node has either **$0$ or $2$ children** (no node has only $1$ child). If there are $I$ internal nodes, there are $L = I + 1$ leaf nodes.
2. **Complete Binary Tree:** All levels except possibly the last are **completely filled**, and all nodes in the last level are packed **as far left as possible** (no gaps). For $n$ nodes, height is $\lfloor \log_2 n \rfloor + 1$.
3. **Perfect Binary Tree** *(also called Full Binary Tree in Lipschutz)*: Every internal node has $2$ children and **all leaves are at the same level**, having exact $2^h - 1$ nodes.

```text
  Strictly/Full BT       Complete BT          Perfect BT
        1                    1                    1
       / \                  / \                  / \
      2   3                2   3                2   3
     / \                  / \  /               / \ / \
    4   5                4  5 6               4  5 6  7
```

4. **Skewed Binary Tree:** Every node has only a left child (left-skewed) or only a right child (right-skewed). Height $= n$, search degrades to $O(n)$.

### Extended Binary Tree (2-Tree)

An **extended binary tree** is created from any binary tree by replacing every empty (`NULL`) subtree with a special dummy node called an **external node** ($\square$). The original nodes become **internal nodes** ($\bigcirc$).

```text
    Original Tree          Extended Binary Tree (2-Tree)
         A                             (A)
        / \                           /   \
       B   C                        (B)   (C)
      /                             / \   / \
     D                            (D) [ ] [ ] [ ]
                                  / \
                                [ ] [ ]
```

- Every internal node in an extended binary tree has **exactly $2$ children**.
- If there are $n$ internal nodes, there are always **$n + 1$ external nodes**.
- Path length identity: **$E = I + 2n$**, where $I$ = sum of depths of internal nodes and $E$ = sum of depths of external nodes.

### Hinglish

Full vs Complete mein sabse zyada confusion hota hai, toh simple rule yaad rakho: **Strictly/Full** matlab "ya toh 0 bacche ya 2 bacche — akela 1 baccha allowed nahi". **Complete** matlab "uppar ke saare floors full aur aakhri floor left se bharna shuru, beech mein koi khali seat nahi". **Extended** mein har NULL pointer pe ek dabba `[]` laga do!

### Exam answer

**Binary Tree:** A tree in which every node can have at most two children (left child and right child).

**Comparison & Diagrams:**

1. **Full (Strictly) Binary Tree:** Every node has either $0$ or $2$ children (no node has degree $1$).
   - *Note:* In some texts, a tree with all levels completely filled ($2^h - 1$ nodes) is also termed a Full / Perfect Binary Tree.
2. **Complete Binary Tree:** All levels are completely filled except possibly the last level, and the last level has all nodes as far left as possible.

```text
   Full (Strictly) BT        Complete Binary Tree
           A                          A
         /   \                      /   \
        B     C                    B     C
             / \                  / \   /
            D   E                D   E F
  (B has 0, A & C have 2)    (Filled left-to-right)
```

| Property | Full (Strictly) Binary Tree | Complete Binary Tree |
|---|---|---|
| Children per node | Strictly $0$ or $2$ | $0, 1,$ or $2$ (last parent may have $1$ left child) |
| Filling order | Left/right gaps allowed at bottom | Must fill strictly left-to-right |
| Nodes at height $h$ | Min $2h - 1$, Max $2^h - 1$ | Between $2^{h-1}$ and $2^h - 1$ |

**Extended Binary Tree:** Obtained by adding external failure nodes ($\square$) at every null link of a binary tree so every internal node ($\bigcirc$) has degree $2$. For $n$ internal nodes, external nodes $= n + 1$ and $E = I + 2n$.

### Videos
- -DzowlcaUmE | Binary Tree in Data Structures · All about Binary Tree · DSA Course | Apna College
- I_JuQ5ayPmc | L-3.12: Introduction to Trees (Binary Tree, Almost Complete Binary Tree, Full BT, Complete BT, BST) | Gate Smashers
- vvey2QCs98o | 5.2 Binary Tree in Data Structure· Types of Binary Tree· Data Structures Tutorials | Jenny's Lectures CS IT

## t-tree-repr | Array and linked representation of binary trees | sims: traverse?level=10,20,30,null,40,50

A binary tree can be stored in memory using either a **sequential (array) representation** or a **linked representation**.

### 1. Sequential (Array) Representation

Nodes are stored level-by-level (left to right) in a 1D array `tree[]`.

**Index formulas (0-based indexing, root at `0`):**
- Left child of node at index $i$: $2i + 1$
- Right child of node at index $i$: $2i + 2$
- Parent of node at index $i$ ($i > 0$): $\lfloor (i - 1) / 2 \rfloor$

*(In 1-based indexing with root at `1`: left $= 2i$, right $= 2i + 1$, parent $= \lfloor i / 2 \rfloor$.)*

**Example:**

```text
         10            Index:  0    1    2    3    4    5
        /  \           Value: [10 | 20 | 30 | -  | 40 | 50]
      20    30
        \   /          Empty left child of 20 -> gap at 3.
        40 50
```

- **Advantage:** Direct $O(1)$ access to parent and children; no pointer overhead (ideal for **Complete Binary Trees** and **Heaps**).
- **Disadvantage:** Fixed max size; skewed trees waste huge memory (a right-skewed tree of $n$ nodes needs an array of size $2^n - 1$).

### 2. Linked Representation

Each node is allocated dynamically and stores `data` plus two pointers: `left` and `right`.

```text
   [ left | data | right ]
```

- For $n$ nodes, there are $2n$ pointer fields in total: $n - 1$ point to children and **$n + 1$ pointers are `nullptr`**.
- **Advantage:** Dynamic size, zero wasted slots for skewed or sparse trees, easy insertion/deletion.
- **Disadvantage:** Extra memory for $2$ pointers per node; no direct parent access unless stored explicitly.

### Hinglish

Array mein tree rakhna matlab level-by-level flat line mein bithana: 1-based mein `2i` left aur `2i+1` right, 0-based mein `2i+1` left aur `2i+2` right. Par agar tree ek taraf jhuka (skewed) ho, toh array mein bahut saare dabbe khaali reh jaate hain — tab Linked representation (`left`, `data`, `right` pointers) best hoti hai!

### Exam answer

**Two Representations of Binary Tree:**

1. **Sequential (Array) Representation:**
   - Store nodes in a 1D array `T` level-by-level.
   - Using $1$-based indexing (`T[1]` = root):
     - $\text{Left child of } T[i] = T[2i]$
     - $\text{Right child of } T[i] = T[2i + 1]$
     - $\text{Parent of } T[i] = T[\lfloor i/2 \rfloor]$
   - **Best for:** Complete binary trees (heaps). **Drawback:** Memory wastage for skewed/incomplete trees.

2. **Linked Representation:**
   - Each node contains three fields: `left`, `data`, and `right`.
   - `struct Node { int data; Node *left, *right; };`
   - **Best for:** General/dynamic trees of arbitrary shape.

| Feature | Array Representation | Linked Representation |
|---|---|---|
| Memory for skewed tree | $O(2^n)$ (wasteful) | $O(n)$ (exact) |
| Parent/child lookup | $O(1)$ via index math | $O(1)$ child via pointer, no parent link |
| Insertion / Deletion | Hard (may shift/resize) | Easy (pointer update) |

### Code | Linked and array representation of a binary tree
```cpp
#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* left;
    Node* right;
    Node(int val) : data(val), left(nullptr), right(nullptr) {}
};

// Build linked tree from level-order array (-1 means empty/NULL)
Node* buildFromArray(int arr[], int n, int idx) {
    if (idx >= n || arr[idx] == -1) return nullptr;
    Node* root = new Node(arr[idx]);
    root->left = buildFromArray(arr, n, 2 * idx + 1);
    root->right = buildFromArray(arr, n, 2 * idx + 2);
    return root;
}

void printInorder(Node* root) {
    if (!root) return;
    printInorder(root->left);
    cout << root->data << " ";
    printInorder(root->right);
}

int main() {
    int n;
    cout << "Enter array representation size: ";
    cin >> n;
    int arr[100];
    cout << "Enter elements (-1 for NULL): ";
    for (int i = 0; i < n; i++) cin >> arr[i];

    Node* root = buildFromArray(arr, n, 0);
    cout << "Inorder of linked tree: ";
    printInorder(root);
    cout << endl;
    return 0;
}
```
```stdin
6
10 20 30 -1 40 50
```

### Videos
- zDlTxrEwxvg | 5.4 Binary Tree Representation ·Array representation of Binary Tree · Data Structure | Jenny's Lectures CS IT
- Albe808b8FE | Representation of a Binary Tree | CodeWithHarry
- m2A6YmTL-wg | Binary Tree & Tree Traversal (pre, post, in-order) · Explanation + Questions · ISC Computer Class 12 | Amplify Learning - with Alok

## t-tree-traversal | Binary tree traversals & tree reconstruction | sims: traverse?level=1,2,3,4,5,6,7,8,9,10,null,null,11,null,12

**Tree traversal** is the process of visiting every node in a binary tree exactly once in a systematic order.

### Types of Binary Tree Traversals

1. **Preorder Traversal (NLR — Node, Left, Right):**
   1. Visit the root node (`N`).
   2. Traverse the left subtree in preorder (`L`).
   3. Traverse the right subtree in preorder (`R`).
2. **Inorder Traversal (LNR — Left, Node, Right):**
   1. Traverse the left subtree in inorder (`L`).
   2. Visit the root node (`N`).
   3. Traverse the right subtree in inorder (`R`). *(Gives sorted order for a BST!)*
3. **Postorder Traversal (LRN — Left, Right, Node):**
   1. Traverse the left subtree in postorder (`L`).
   2. Traverse the right subtree in postorder (`R`).
   3. Visit the root node (`N`). *(Used for deleting trees and postfix expressions.)*
4. **Level-Order Traversal (Breadth-First):**
   - Visit nodes level by level from top to bottom, left to right, using a **Queue**.

**Worked Example (PYQ Tree):**

```text
             1
           /   \
          2     3
         / \   / \
        4   5 6   7
       / \ /   \   \
      8  9 10  11  12
```

- **Preorder (NLR):** `1, 2, 4, 8, 9, 5, 10, 3, 6, 11, 7, 12`
- **Inorder (LNR):** `8, 4, 9, 2, 10, 5, 1, 6, 11, 3, 7, 12`
- **Postorder (LRN):** `8, 9, 4, 10, 5, 2, 11, 6, 12, 7, 3, 1`
- **Level-Order:** `1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12`

### Constructing a Binary Tree from Traversals

A unique binary tree can be reconstructed **only when Inorder is paired with Preorder or Postorder** (Preorder + Postorder alone cannot distinguish a single left child from a single right child).

**Algorithm (Inorder + Preorder):**
1. The **first element of Preorder** is the **root**.
2. Locate this root in **Inorder**: elements to its left form the **left subtree**, elements to its right form the **right subtree**.
3. Recursively repeat for left and right subtrees.

**Example:** `Preorder = A B D E C F`, `Inorder = D B E A F C`
- Root = `A`. Left Inorder = `D B E`, Right Inorder = `F C`.
- From `D B E` (Pre `B D E`): root `B`, left `D`, right `E`.
- From `F C` (Pre `C F`): root `C`, left `F`, right empty.

```text
          A
        /   \
       B     C
      / \   /
     D   E F
```

*(For Inorder + Postorder: take the **last** element of Postorder as root, split Inorder, and build right subtree before left subtree when scanning Postorder backwards.)*

**Complexity:** All four traversals visit every node once: **Time $O(n)$**; **Space $O(h)$** recursion stack for DFS ($O(n)$ worst-case skewed) and $O(w)$ queue width for Level-order.

### Hinglish

Trick simple hai: naam mein hi root ki position chhupi hai! **Pre**order mein root **pehle** (`N-L-R`), **In**order mein root **beech** mein (`L-N-R`), **Post**order mein root **baad** mein (`L-R-N`). Aur agar do traversal se tree banana ho, toh **Inorder hona zaroori hai** — Preorder se root uthao, Inorder mein dhundho aur left-right baant do!

### Exam answer

**Tree Traversal:** Visiting each node of a tree exactly once in a defined order.

1. **Preorder (NLR):** Visit Root $\to$ Traverse Left $\to$ Traverse Right.
2. **Inorder (LNR):** Traverse Left $\to$ Visit Root $\to$ Traverse Right.
3. **Postorder (LRN):** Traverse Left $\to$ Traverse Right $\to$ Visit Root.
4. **Level-Order:** Visit nodes level-by-level using a Queue.

```text
Example Tree:        1
                   /   \
                  2     3
                 / \
                4   5
```

- **Preorder:** `1, 2, 4, 5, 3`
- **Inorder:** `4, 2, 5, 1, 3`
- **Postorder:** `4, 5, 2, 3, 1`
- **Level-order:** `1, 2, 3, 4, 5`

**Recursive Algorithms:**
```text
PREORDER(ROOT):
  if ROOT == NULL then return
  print ROOT->data
  PREORDER(ROOT->left)
  PREORDER(ROOT->right)

INORDER(ROOT):
  if ROOT == NULL then return
  INORDER(ROOT->left)
  print ROOT->data
  INORDER(ROOT->right)

POSTORDER(ROOT):
  if ROOT == NULL then return
  POSTORDER(ROOT->left)
  POSTORDER(ROOT->right)
  print ROOT->data
```
**Time Complexity:** $O(n)$ for $n$ nodes. **Space Complexity:** $O(h)$ for recursion stack.

### Code | Preorder, Inorder, Postorder & Level-Order traversals
```cpp
#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* left;
    Node* right;
    Node(int val) : data(val), left(nullptr), right(nullptr) {}
};

void preorder(Node* root) {
    if (!root) return;
    cout << root->data << " ";
    preorder(root->left);
    preorder(root->right);
}

void inorder(Node* root) {
    if (!root) return;
    inorder(root->left);
    cout << root->data << " ";
    inorder(root->right);
}

void postorder(Node* root) {
    if (!root) return;
    postorder(root->left);
    postorder(root->right);
    cout << root->data << " ";
}

void levelOrder(Node* root) {
    if (!root) return;
    Node* q[100];
    int front = 0, rear = 0;
    q[rear++] = root;
    while (front < rear) {
        Node* curr = q[front++];
        cout << curr->data << " ";
        if (curr->left) q[rear++] = curr->left;
        if (curr->right) q[rear++] = curr->right;
    }
}

int main() {
    int n;
    cout << "Enter number of level-order entries (-1 for NULL): ";
    cin >> n;
    int arr[100];
    Node* nodes[100];
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
        nodes[i] = (arr[i] == -1) ? nullptr : new Node(arr[i]);
    }
    for (int i = 0; i < n; i++) {
        if (nodes[i]) {
            if (2 * i + 1 < n) nodes[i]->left = nodes[2 * i + 1];
            if (2 * i + 2 < n) nodes[i]->right = nodes[2 * i + 2];
        }
    }
    Node* root = (n > 0) ? nodes[0] : nullptr;

    cout << "Preorder:    "; preorder(root); cout << endl;
    cout << "Inorder:     "; inorder(root); cout << endl;
    cout << "Postorder:   "; postorder(root); cout << endl;
    cout << "Level-order: "; levelOrder(root); cout << endl;
    return 0;
}
```
```stdin
15
1 2 3 4 5 6 7 8 9 10 -1 -1 11 -1 12
```

### Videos
- XRcC7bAtL3c | Lec-56: Preorder, Inorder and Postorder in 5 minute · Tree Traversal · Easiest and Shortest Trick | Gate Smashers
- -b2lciNd2L4 | 5.5 Binary Tree Traversals (Inorder, Preorder and Postorder) · Data structures and algorithms | Jenny's Lectures CS IT
- 8kM_6rLdKDU | construct binary tree from inorder and preorder traversal examples | Sudhakar Atchala

## t-threaded-tree | Threaded binary trees | sims: traverse?level=20,10,30,5,15,25,35

In a standard linked binary tree with $n$ nodes, there are $2n$ pointer fields, of which **$n + 1$ pointers are `nullptr`** (more than $50\%$ wasted space). A **Threaded Binary Tree** replaces these `nullptr` pointers with special pointers called **threads** that point to the node's **inorder predecessor** or **inorder successor**, allowing fast traversal **without recursion or a stack**.

### Types of Threaded Binary Trees

1. **One-Way (Right-Threaded) Binary Tree:** Only the null `right` pointers are replaced by threads pointing to the **inorder successor** of the node.
2. **Two-Way (Fully Threaded) Binary Tree:**
   - Null `left` pointer $\to$ points to **inorder predecessor**.
   - Null `right` pointer $\to$ points to **inorder successor**.
   - Often uses a dummy **header node** whose left points to the root and right points to itself, so even the first and last inorder nodes have valid threads.

To distinguish a real child pointer from a thread, each node stores two boolean flags: `lthread` and `rthread`:
- `lthread == true` $\Rightarrow$ `left` is a **thread** (to inorder predecessor); `false` $\Rightarrow$ `left` is a child link.
- `rthread == true` $\Rightarrow$ `right` is a **thread** (to inorder successor); `false` $\Rightarrow$ `right` is a child link.

```text
  Node: [ lthread | left | data | right | rthread ]

  Inorder = 5, 10, 15, 20, 30
            20
           /  \
         10    30
        /  \   .
       5   15 .    (Threads: 5->10, 15->20, 30->left=20)
```

### Inorder Traversal Algorithm (No Stack / No Recursion)

1. Start at `curr = root` and move to the **leftmost** node (`while (!curr->lthread) curr = curr->left`).
2. Loop while `curr != nullptr`:
   - Print `curr->data`.
   - If `curr->rthread == true`, follow the thread directly: `curr = curr->right`.
   - Else move to right child (`curr = curr->right`) and go to its leftmost node (`while (curr && !curr->lthread) curr = curr->left`).

- **Advantages:** Eliminates $O(h)$ stack space during inorder traversal; faster traversal; utilizes wasted null pointers.
- **Disadvantages:** Extra `lthread`/`rthread` flags per node; insertion and deletion become more complex because threads must be updated.

### Hinglish

Normal binary tree mein aadhe se zyada pointers `NULL` pade rehte hain (`n+1` out of `2n`). Threaded tree kehta hai: "free kyun baithe ho, inorder padosi ka address pakad lo!" Bas `lthread`/`rthread` boolean flag lagao taaki pata chale yeh asli baccha hai ya thread — phir bina recursion aur bina stack ke $O(1)$ extra space mein Inorder nikal jaata hai.

### Exam answer

**Definition:** A **Threaded Binary Tree** is a binary tree in which empty (`NULL`) child pointers are replaced by pointers called **threads** pointing to the node's **inorder predecessor** (left thread) or **inorder successor** (right thread).

**Node Representation:**
```text
+---------+------+------+-------+---------+
| lthread | left | data | right | rthread |
+---------+------+------+-------+---------+
```
- `lthread = true`: `left` points to inorder predecessor. `lthread = false`: `left` points to left child.
- `rthread = true`: `right` points to inorder successor. `rthread = false`: `right` points to right child.

**Types:**
1. **Single-threaded (Right-threaded):** Only null `right` pointers store inorder successor threads.
2. **Double-threaded (Two-way):** Both null `left` (predecessor) and null `right` (successor) pointers are threaded.

**Right-Threaded Example (`Inorder: 5, 10, 15, 20, 30`):**
```text
          20
         /  \
       10    30
      /  \
     5    15
  Threads (rthread=1): 5 -> 10, 15 -> 20, 30 -> NULL
```

**Advantages:** Stackless, non-recursive $O(n)$ time and $O(1)$ space traversal; uses wasted `NULL` fields.
**Disadvantage:** Insertion/deletion requires updating thread links and extra flag bits.

### Code | Right-threaded BST insertion and stackless inorder
```cpp
#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* left;
    Node* right;
    bool rthread;
    Node(int val) : data(val), left(nullptr), right(nullptr), rthread(true) {}
};

Node* insertThreaded(Node* root, int val) {
    Node* parent = nullptr;
    Node* curr = root;
    while (curr != nullptr) {
        parent = curr;
        if (val < curr->data)
            curr = curr->left;
        else {
            if (!curr->rthread)
                curr = curr->right;
            else
                break;
        }
    }
    Node* nn = new Node(val);
    if (parent == nullptr) {
        nn->right = nullptr;
        return nn;
    }
    if (val < parent->data) {
        parent->left = nn;
        nn->right = parent; // inorder successor is parent
        nn->rthread = true;
    } else {
        nn->right = parent->right; // inherit parent's thread
        nn->rthread = true;
        parent->right = nn;
        parent->rthread = false;
    }
    return root;
}

void inorderThreaded(Node* root) {
    Node* curr = root;
    while (curr && curr->left) curr = curr->left;
    while (curr != nullptr) {
        cout << curr->data << " ";
        if (curr->rthread)
            curr = curr->right;
        else {
            curr = curr->right;
            while (curr && curr->left) curr = curr->left;
        }
    }
}

int main() {
    int n, x;
    cout << "Enter number of nodes: ";
    cin >> n;
    Node* root = nullptr;
    cout << "Enter values: ";
    for (int i = 0; i < n; i++) {
        cin >> x;
        root = insertThreaded(root, x);
    }
    cout << "Stackless Inorder: ";
    inorderThreaded(root);
    cout << endl;
    return 0;
}
```
```stdin
6
20 10 30 5 15 25
```

### Videos
- ffgg_zmbaxw | Threaded Binary Tree (TBT) IN Data Structure Explaination | Vivekanand Khyade - Algorithm Every Day
- 1XALN-Ay9X8 | Threaded Binary Tree in Data Structure Lec-38· Hindi | Zeenat Hasan Academy
- tkq3AKb4Jkg | THREADED BINARY TREE -Data Structures - SINGLE & DOUBLE THREADED BINARY TREE - HINDI -TRICK TEACHER | Trick Teacher

## t-bst | Binary search trees (search, insert, delete) | sims: bst?data=64,2,44,99,108,77,55,26,13,110,98,84&label=Build%20(12%20nodes) ; bst?data=10,5,20,15,30,25,40,35&label=Build%20(PYQ%2010..40) ; bst?data=21,16,18,29,14,20,15,27,53,59,41&label=Build%20(PYQ%2021..59) ; bst?data=10,5,15,30,17,20,50,25&del=15,30,99&label=Delete%20(found%20%2B%20not%20found)

A **Binary Search Tree (BST)** is a binary tree that satisfies the ordering property at every node $N$:
- All keys in `N->left` are **strictly less** than `N->data`.
- All keys in `N->right` are **greater** than `N->data`.
- Both left and right subtrees are also BSTs.
- **Key property:** An **Inorder traversal** of a BST always produces keys in **sorted ascending order**.

### Search & Insertion

- **Search:** Compare `key` with `root->data`. If equal, return found; if `key < root->data`, go left; else go right.
- **Insert:** Follow the search path until reaching `nullptr`, then attach the new node as left or right child.

**Worked Insertion Example (PYQ: `10, 5, 20, 15, 30, 25, 40, 35`):**
1. Insert `10` $\to$ becomes root.
2. Insert `5` ($<10$) $\to$ left of `10`.
3. Insert `20` ($>10$) $\to$ right of `10`.
4. Insert `15` ($>10, <20$) $\to$ left of `20`.
5. Insert `30` ($>10, >20$) $\to$ right of `20`.
6. Insert `25` ($>10, >20, <30$) $\to$ left of `30`.
7. Insert `40` ($>10, >20, >30$) $\to$ right of `30`.
8. Insert `35` ($>10, >20, >30, <40$) $\to$ left of `40`.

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

*(Also practice the other PYQs using the sims above: `64, 2, 44, 99, 108, 77, 55, 26, 13, 110, 98, 84` and `21, 16, 18, 29, 14, 20, 15, 27, 53, 59, 41` and `10, 5, 15, 30, 17, 20, 50, 25`.)*

### Deletion in BST (All 3 Cases)

1. **Case 1 — Node is a Leaf (0 children):** Simply remove the node and set parent's link to `nullptr`.
2. **Case 2 — Node has 1 Child:** Replace the node with its only child (bypass the node).
3. **Case 3 — Node has 2 Children:** Find its **Inorder Successor** (smallest node in its right subtree) — or Inorder Predecessor (largest in left subtree) — copy that successor's key into the node, and recursively delete the successor (which has at most $1$ child).

```text
  Case 1 (del 5)   Case 2 (del 40)    Case 3 (del 20->25)
       10                30                 20 -> 25
      /  \              /  \               /  \
    [5]  20           25   [40]           15   30
                            /                 /  \
                           35               [25]  40
  5 -> NULL        30->right = 35       Copy 25, del old 25
```

| Operation | Average Case (Balanced) | Worst Case (Skewed) |
|---|---|---|
| Search / Insert / Delete | $O(\log n)$ | $O(n)$ |

### Hinglish

BST ka golden rule: **"Chhota left mein, bada right mein"**. Insertion mein bas root se comparison karte hue neeche girte jaao aur jahan `NULL` mile wahan chipka do. Deletion mein 3 cases hain: 0 bacche toh seedha uda do; 1 baccha toh uske bacche ko uski kursi de do; 2 bacche toh right subtree ka sabse chhota (**inorder successor**) upar bulao aur neeche se delete kar do!

### Exam answer

**Binary Search Tree (BST):** A binary tree where for every node $X$, all keys in the left subtree are $< X$ and all keys in the right subtree are $> X$.

**Step-by-step Insertion of `10, 5, 20, 15, 30, 25, 40, 35`:**
1. `10` $\to$ root.
2. `5 < 10` $\to$ left of `10`.
3. `20 > 10` $\to$ right of `10`.
4. `15 > 10, 15 < 20` $\to$ left of `20`.
5. `30 > 10, 30 > 20` $\to$ right of `20`.
6. `25 > 10, 25 > 20, 25 < 30` $\to$ left of `30`.
7. `40 > 10, 40 > 20, 40 > 30` $\to$ right of `30`.
8. `35 > 10, 35 > 20, 35 > 30, 35 < 40` $\to$ left of `40`.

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

**Deletion Cases:**
1. **0 children (Leaf):** Free node and set parent pointer to `NULL`.
2. **1 child:** Link parent directly to the node's single child and free node.
3. **2 children:** Replace node's value with its **inorder successor** (minimum in right subtree) and delete that successor node.

**Complexity:** Average $O(\log n)$, Worst $O(n)$ (skewed tree).

### Code | BST search, insert, and delete (all 3 cases)
```cpp
#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* left;
    Node* right;
    Node(int val) : data(val), left(nullptr), right(nullptr) {}
};

Node* insertBST(Node* root, int val) {
    if (!root) return new Node(val);
    if (val < root->data) root->left = insertBST(root->left, val);
    else if (val > root->data) root->right = insertBST(root->right, val);
    return root;
}

bool searchBST(Node* root, int key) {
    if (!root) return false;
    if (root->data == key) return true;
    return (key < root->data) ? searchBST(root->left, key) : searchBST(root->right, key);
}

Node* minNode(Node* root) {
    while (root && root->left) root = root->left;
    return root;
}

Node* deleteBST(Node* root, int key) {
    if (!root) return nullptr;
    if (key < root->data) root->left = deleteBST(root->left, key);
    else if (key > root->data) root->right = deleteBST(root->right, key);
    else {
        if (!root->left) { // Case 1 & Case 2 (right child only)
            Node* temp = root->right;
            delete root;
            return temp;
        }
        if (!root->right) { // Case 2 (left child only)
            Node* temp = root->left;
            delete root;
            return temp;
        }
        // Case 3: Two children -> replace with inorder successor
        Node* succ = minNode(root->right);
        root->data = succ->data;
        root->right = deleteBST(root->right, succ->data);
    }
    return root;
}

void inorder(Node* root) {
    if (!root) return;
    inorder(root->left);
    cout << root->data << " ";
    inorder(root->right);
}

int main() {
    int n, x, delKey, searchKey;
    cout << "Enter number of elements to insert: ";
    cin >> n;
    Node* root = nullptr;
    cout << "Enter elements: ";
    for (int i = 0; i < n; i++) {
        cin >> x;
        root = insertBST(root, x);
    }
    cout << "Inorder: "; inorder(root); cout << endl;

    cout << "Enter key to search: ";
    cin >> searchKey;
    cout << searchKey << (searchBST(root, searchKey) ? " found" : " not found") << endl;

    cout << "Enter key to delete: ";
    cin >> delKey;
    root = deleteBST(root, delKey);
    cout << "Inorder after deleting " << delKey << ": ";
    inorder(root); cout << endl;
    return 0;
}
```
```stdin
8
10 5 20 15 30 25 40 35
25
20
```

### Videos
- cySVml6e_Fc | 5.10 Binary Search Trees (BST) - Insertion and Deletion · DSA Full Course | Jenny's Lectures CS IT
- sXABdGalFNg | Lec-53: Binary Search Tree in Data Structure · Insertion and Traversal in BST | Gate Smashers
- qAeitQWjNNg | Binary Search Trees · BST in One Video · Java Placement Course · Data Structures & Algorithms | Apna College

## t-avl | AVL trees and rotations | sims: avl?data=64,1,44,26,13,110,98,85

An **AVL Tree** (Adelson-Velsky and Landis, 1962) is a **self-balancing Binary Search Tree** in which the heights of the two child subtrees of any node differ by **at most $1$**. Because height stays $O(\log n)$, search, insertion, and deletion are **guaranteed $O(\log n)$** even in the worst case.

### Balance Factor (BF)

$$\text{BF}(v) = \text{height}(\text{left subtree of } v) - \text{height}(\text{right subtree of } v)$$

For a valid AVL tree, every node must have $\text{BF} \in \{-1, 0, +1\}$. If an insertion causes $|\text{BF}| = 2$ at some critical ancestor node $A$, we rebalance using one of four rotations:

### Four AVL Rotations

1. **LL Rotation (Single Right Rotation):** Insertion in **Left** child's **Left** subtree ($\text{BF}(A) = +2$, $\text{BF}(A.\text{left}) \ge 0$).
2. **RR Rotation (Single Left Rotation):** Insertion in **Right** child's **Right** subtree ($\text{BF}(A) = -2$, $\text{BF}(A.\text{right}) \le 0$).
3. **LR Rotation (Left Rotate child, then Right Rotate $A$):** Insertion in **Left** child's **Right** subtree ($\text{BF}(A) = +2$, $\text{BF}(A.\text{left}) = -1$).
4. **RL Rotation (Right Rotate child, then Left Rotate $A$):** Insertion in **Right** child's **Left** subtree ($\text{BF}(A) = -2$, $\text{BF}(A.\text{right}) = +1$).

```text
  LL -> RightRotate(A)     LR -> Left(B) then Right(A)
       A(+2)     B(0)           A(+2)     A(+2)     C(0)
      /         / \            /         /         / \
    B(+1)  =>  C   A         B(-1)  => C(+1)  =>  B   A
    /                          \       /
   C                            C     B
```

*(RR and RL are mirror images of LL and LR.)*

### Worked Example (PYQ): Insert `64, 1, 44, 26, 13, 110, 98, 85`

1. **Insert `64`:** `64(0)`.
2. **Insert `1`:** `64(+1) -> L:1(0)`. Balanced.
3. **Insert `44`:** `64(+2) -> L:1(-1) -> R:44(0)`. **LR imbalance at `64`** $\to$ Left rotate(`1`), then Right rotate(`64`). New root: `44(0)` with `L:1(0), R:64(0)`.
4. **Insert `26`:** `44(+1) -> L:1(-1) -> R:26(0)`, `R:64(0)`. Balanced.
5. **Insert `13`:** `44(+2)?` Wait — check lowest unbalanced ancestor first: `1` has `BF = 0 - 2 = -2` (`R:26(+1) -> L:13(0)`). **RL imbalance at `1`** $\to$ Right rotate(`26`), Left rotate(`1`). Subtree becomes `13(0)` with `L:1(0), R:26(0)`. Now `44` has `BF = +1`.
6. **Insert `110`:** Right of `64`. `44(0) -> L:13(0), R:64(-1) -> R:110(0)`. Balanced.
7. **Insert `98`:** Left of `110`. `64` gets `BF = 0 - 2 = -2` (`R:110(+1) -> L:98(0)`). **RL imbalance at `64`** $\to$ Right rotate(`110`), Left rotate(`64`). Right subtree becomes `98(0)` with `L:64(0), R:110(0)`.
8. **Insert `85`:** Right of `64`. Balanced! Final tree:

```text
               44 (-1)
             /        \
         13 (0)       98 (+1)
         /    \       /     \
       1 (0) 26 (0) 64 (-1) 110 (0)
                      \
                      85 (0)
```

### Hinglish

AVL matlab **"self-adjusting BST"** — har node pe check karo `left height - right height` (`-1, 0, +1` ke alawa kuch bhi aaya toh rotation maaro!). Yaad rakhna: **LL** mein ek Right rotation, **RR** mein ek Left rotation; par **LR** aur **RL** mein zig-zag hota hai isliye **do rotations** lagti hain (pehle zig-zag seedha karo, phir root ghumaao)!

### Exam answer

**AVL Tree:** A height-balanced Binary Search Tree in which the **Balance Factor (BF)** of every node is $-1, 0,$ or $+1$, where:
$$\text{BF}(\text{node}) = \text{Height}(\text{Left Subtree}) - \text{Height}(\text{Right Subtree})$$

**Insertion of `64, 1, 44, 26, 13, 110, 98, 85`:**
1. **Insert 64, 1:** Root `64(BF=+1)`, left `1(0)`.
2. **Insert 44:** `44` goes right of `1` $\implies \text{BF}(64) = +2, \text{BF}(1) = -1$ (**LR Case**). Apply Left rotation at `1` then Right rotation at `64` $\implies$ root `44(0)` with `L:1, R:64`.
3. **Insert 26:** Goes right of `1`. Balanced (`BF(44)=+1, BF(1)=-1`).
4. **Insert 13:** Goes left of `26` $\implies \text{BF}(1) = -2, \text{BF}(26) = +1$ (**RL Case**). Right rotate `26` then Left rotate `1` $\implies$ `13(0)` with `L:1, R:26`.
5. **Insert 110:** Goes right of `64`. Balanced (`BF(64)=-1`).
6. **Insert 98:** Goes left of `110` $\implies \text{BF}(64) = -2, \text{BF}(110) = +1$ (**RL Case**). Right rotate `110` then Left rotate `64` $\implies$ `98(0)` with `L:64, R:110`.
7. **Insert 85:** Goes right of `64`. All BFs $\in \{-1, 0, +1\}$.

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

### Code | AVL tree insertion with all 4 rotations
```cpp
#include <iostream>
using namespace std;

struct Node {
    int data, height;
    Node* left;
    Node* right;
    Node(int val) : data(val), height(1), left(nullptr), right(nullptr) {}
};

int ht(Node* n) { return n ? n->height : 0; }
int getBF(Node* n) { return n ? ht(n->left) - ht(n->right) : 0; }
int maxInt(int a, int b) { return (a > b) ? a : b; }

Node* rightRotate(Node* y) {
    Node* x = y->left;
    Node* T2 = x->right;
    x->right = y;
    y->left = T2;
    y->height = 1 + maxInt(ht(y->left), ht(y->right));
    x->height = 1 + maxInt(ht(x->left), ht(x->right));
    return x;
}

Node* leftRotate(Node* x) {
    Node* y = x->right;
    Node* T2 = y->left;
    y->left = x;
    x->right = T2;
    x->height = 1 + maxInt(ht(x->left), ht(x->right));
    y->height = 1 + maxInt(ht(y->left), ht(y->right));
    return y;
}

Node* insertAVL(Node* node, int key) {
    if (!node) return new Node(key);
    if (key < node->data) node->left = insertAVL(node->left, key);
    else if (key > node->data) node->right = insertAVL(node->right, key);
    else return node;

    node->height = 1 + maxInt(ht(node->left), ht(node->right));
    int bf = getBF(node);

    if (bf > 1 && key < node->left->data) return rightRotate(node);           // LL
    if (bf < -1 && key > node->right->data) return leftRotate(node);          // RR
    if (bf > 1 && key > node->left->data) {                                   // LR
        node->left = leftRotate(node->left);
        return rightRotate(node);
    }
    if (bf < -1 && key < node->right->data) {                                 // RL
        node->right = rightRotate(node->right);
        return leftRotate(node);
    }
    return node;
}

void preorder(Node* root) {
    if (!root) return;
    cout << root->data << "(bf=" << getBF(root) << ") ";
    preorder(root->left);
    preorder(root->right);
}

int main() {
    int n, x;
    cout << "Enter number of nodes: ";
    cin >> n;
    Node* root = nullptr;
    cout << "Enter values: ";
    for (int i = 0; i < n; i++) {
        cin >> x;
        root = insertAVL(root, x);
    }
    cout << "Preorder with BF: ";
    preorder(root);
    cout << endl;
    return 0;
}
```
```stdin
8
64 1 44 26 13 110 98 85
```

### Videos
- YWqla0UX-38 | 5.13 AVL Tree - Insertion, Rotations(LL, RR, LR, RL) with Example · Data Structure Tutorials | Jenny's Lectures CS IT
- vEZ3-bdPdUQ | Lec-59: How to Create AVL tree · LL, RR, LR, RL Rotation in AVL · Data Structure | Gate Smashers
- jDM6_TnYIqE | 10.1 AVL Tree - Insertion and Rotations | Abdul Bari

## t-heap-sort | Heaps and heap sort | sims: heap?kind=max&data=40,20,60,10,50,30 ; heap?kind=min&data=40,20,60,10,50,30

A **Binary Heap** is a **Complete Binary Tree** that satisfies the **heap-order property**. Because it is complete, it is stored compactly in an array (0-based: left $= 2i+1$, right $= 2i+2$, parent $= \lfloor(i-1)/2\rfloor$).

### Max-Heap vs Min-Heap

- **Max-Heap:** Every parent $\ge$ both children (`root` holds the **maximum** element).
- **Min-Heap:** Every parent $\le$ both children (`root` holds the **minimum** element).

### Heap Insertion & Deletion

- **Insertion (Heapify-Up / Sift-Up) — $O(\log n)$:**
  1. Place the new element at the end of the array (next left-to-right leaf position).
  2. Compare with its parent; if it violates the heap property (e.g., `child > parent` in Max-Heap), swap and repeat upward until root or property holds.
- **Deletion of Root (Heapify-Down / Sift-Down) — $O(\log n)$:**
  1. Replace the root `a[0]` with the last element `a[n-1]` and decrease `n` by $1$.
  2. Compare the new root with its larger child (in Max-Heap); swap if smaller and sift down until heap property is restored.

### Heap Sort Algorithm & Trace

Heap Sort sorts an array of $n$ elements **in-place** in **$O(n \log n)$** time using two phases:
1. **Phase 1 — Build Max-Heap ($O(n)$):** Call `heapify(a, n, i)` bottom-up for every non-leaf index from $i = \lfloor n/2 \rfloor - 1$ down to $0$.
2. **Phase 2 — Extract Elements ($O(n \log n)$):** For $i = n - 1$ down to $1$, swap `a[0]` (largest) with `a[i]` (end of active heap), shrink heap size to $i$, and call `heapify(a, i, 0)`.

**Trace on `[40, 20, 60, 10, 50, 30]` ($n = 6$):**

| Step | Action | Array State |
|---|---|---|
| Initial | Input array | `[40, 20, 60, 10, 50, 30]` |
| Build ($i=2$) | `heapify(2)` (`60 > 30`, no swap) | `[40, 20, 60, 10, 50, 30]` |
| Build ($i=1$) | `heapify(1)` (`20 < 50`, swap `20, 50`) | `[40, 50, 60, 10, 20, 30]` |
| Build ($i=0$) | `heapify(0)` (`40 < 60`, swap `40, 60`) | `[60, 50, 40, 10, 20, 30]` |
| Extract 1 | Swap `60` & `30`, `heapify(5, 0)` | `[50, 30, 40, 10, 20 \| 60]` |
| Extract 2 | Swap `50` & `20`, `heapify(4, 0)` | `[40, 30, 20, 10 \| 50, 60]` |
| Extract 3 | Swap `40` & `10`, `heapify(3, 0)` | `[30, 10, 20 \| 40, 50, 60]` |
| Extract 4 | Swap `30` & `20`, `heapify(2, 0)` | `[20, 10 \| 30, 40, 50, 60]` |
| Extract 5 | Swap `20` & `10`, `heapify(1, 0)` | `[10 \| 20, 30, 40, 50, 60]` |

**Complexity:** Best, Average, and Worst time $= O(n \log n)$; Auxiliary Space $= O(1)$ (iterative heapify); **Unstable** sort.

### Hinglish

Heap ek Complete Binary Tree hai jahan **Max-Heap** mein sabse bada boss root par baithta hai. Heap Sort ke do simple steps: pehle poore array ko ulta loop chala ke Max-Heap banao (`n/2 - 1` se `0`), phir root (sabse bada) uthake last mein phenko aur bache hue tree ko `heapify` karte jaao! Time hamesha $O(n \log n)$ rehta hai — Quick Sort jaisa $O(n^2)$ dhokha nahi deta.

### Exam answer

**Heap:** A Complete Binary Tree satisfying the heap property: in a **Max-Heap**, each node's key $\ge$ its children's keys; in a **Min-Heap**, each node's key $\le$ its children's keys.

**Heap Sort Algorithm:**
1. **Build Max-Heap:** For $i = \lfloor n/2 \rfloor - 1$ down to $0$, call `HEAPIFY(A, n, i)`.
2. **Sort:** For $i = n - 1$ down to $1$:
   - Swap `A[0]` and `A[i]` (places current max at its final sorted position).
   - Call `HEAPIFY(A, i, 0)` on the reduced heap of size $i$.

**`HEAPIFY(A, n, i)`:**
1. `largest = i`, `left = 2*i + 1`, `right = 2*i + 2`.
2. If `left < n` and `A[left] > A[largest]`, `largest = left`.
3. If `right < n` and `A[right] > A[largest]`, `largest = right`.
4. If `largest != i`, swap `A[i]` with `A[largest]` and call `HEAPIFY(A, n, largest)`.

**Trace on `[40, 20, 60, 10, 50, 30]`:**
- Build Max-Heap $\to$ `[60, 50, 40, 10, 20, 30]`
- Extract `60` $\to$ `[50, 30, 40, 10, 20 | 60]`
- Extract `50` $\to$ `[40, 30, 20, 10 | 50, 60]`
- Extract `40` $\to$ `[30, 10, 20 | 40, 50, 60]`
- Extract `30` $\to$ `[20, 10 | 30, 40, 50, 60]`
- Extract `20` $\to$ `[10, 20, 30, 40, 50, 60]`

**Complexity:** Time $O(n \log n)$ (all cases), Space $O(1)$ auxiliary (in-place).

### Code | Heap sort using Max-Heap
```cpp
#include <iostream>
using namespace std;

void heapify(int a[], int n, int i) {
    int largest = i;
    int l = 2 * i + 1;
    int r = 2 * i + 2;
    if (l < n && a[l] > a[largest]) largest = l;
    if (r < n && a[r] > a[largest]) largest = r;
    if (largest != i) {
        swap(a[i], a[largest]);
        heapify(a, n, largest);
    }
}

void heapSort(int a[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--)
        heapify(a, n, i);
    for (int i = n - 1; i > 0; i--) {
        swap(a[0], a[i]);
        heapify(a, i, 0);
    }
}

int main() {
    int n;
    cout << "Enter number of elements: ";
    cin >> n;
    int a[100];
    cout << "Enter elements: ";
    for (int i = 0; i < n; i++) cin >> a[i];

    heapSort(a, n);

    cout << "Sorted array: ";
    for (int i = 0; i < n; i++) cout << a[i] << " ";
    cout << endl;
    return 0;
}
```
```stdin
6
40 20 60 10 50 30
```

### Videos
- HqPJF2L5h9U | 2.6.3 Heap - Heap Sort - Heapify - Priority Queues | Abdul Bari
- nJ6FdAIr_6g | L-3.18: Heap sort with Example · Heapify Method | Gate Smashers
- Q_eia3jC9Ts | 7.9 Heap Sort · Heapify Method · Build Max Heap Algorithm · Sorting Algorithms | Jenny's Lectures CS IT

# Unit 5 | Graphs

## t-graph-terms | Graph terminology & types | sims: graph?algo=repr&edges=1-2,1-3,2-4,2-5,3-4

A **Graph** $G = (V, E)$ is a non-linear data structure consisting of a finite set of **vertices (nodes)** $V$ and a set of **edges (arcs)** $E$ connecting pairs of vertices. Unlike trees, graphs may have cycles, disconnected components, and no designated root.

### Types of Graphs

- **Undirected Graph:** Edges have no direction; edge $(u, v)$ is identical to $(v, u)$. Example: friendship network.
- **Directed Graph (Digraph):** Edges are ordered pairs $\langle u, v \rangle$ with direction $u \to v$. Example: web links or one-way roads.
- **Weighted Graph:** Each edge carries a numerical weight (cost, distance, or time), e.g., $w(A, B) = 5$.
- **Simple Graph:** No self-loops and no multiple edges between any pair of vertices.
- **Multi-graph:** Allows **multiple (parallel) edges** between the same pair of vertices and/or self-loops.
- **Complete Graph ($K_n$):** Simple undirected graph where every vertex connects to every other vertex; has $\frac{n(n-1)}{2}$ edges.
- **Connected Graph:** An undirected graph with a path between every pair of vertices. (In a digraph: **strongly connected** if directed paths exist both ways between every pair.)

### Essential Definitions (High PYQ Frequency)

```text
  Undirected Multi-graph           Directed Graph (Digraph)
     ___                              (1) -----> (2)
    ( A )=====( B )                    ^          |
     | \       |                       |          v
     |  \______( C )                  (4) <----- (3)
   loop at A, parallel A=B          in(2)=1, out(2)=1
```

- **Self-Loop:** An edge whose starting and ending vertices are the same node, e.g., $(A, A)$.
- **Multiple (Parallel) Edges:** Two or more edges connecting the exact same pair of endpoints, e.g., two edges between `A` and `B`.
- **Adjacent Nodes:** Two vertices $u$ and $v$ are adjacent if there is an edge connecting them directly.
- **Degree of a Vertex:** Number of edges incident on $v$ (a self-loop counts twice in undirected graphs). Sum of degrees $= 2|E|$.
- **In-Degree & Out-Degree (in Digraphs):**
  - **In-degree $\text{indeg}(v)$:** Number of edges entering $v$.
  - **Out-degree $\text{outdeg}(v)$:** Number of edges leaving $v$.
  - Always $\sum \text{indeg}(v) = \sum \text{outdeg}(v) = |E|$.
- **Path & Simple Path:** A path is a sequence of vertices $v_0, v_1, \dots, v_k$ where each consecutive pair is connected by an edge. A **simple path** has **no repeated vertices** (except possibly start $=$ end in a closed path).
- **Cycle:** A closed path of length $\ge 1$ where the first and last vertices are the same and no other vertex/edge repeats, e.g., $1 \to 2 \to 3 \to 4 \to 1$.

### Hinglish

Tree graph ka hi disciplined version hai — graph mein koi root nahi hota aur cycle bhi ban sakti hai! PYQ ke 5 favourite terms: **Loop** = khud pe wapas aane wali edge; **Multiple edges** = do nodes ke beech ek se zyada raste; **Simple path** = koi node repeat na ho; **Cycle** = jahan se chale wahin wapas; **In-degree / Out-degree** = sirf directed graph mein kitne arrows andar aaye aur kitne bahar gaye!

### Exam answer

**Graph:** $G = (V, E)$ consists of vertices $V$ and edges $E$.

1. **Loop & Cycle:** A **self-loop** is an edge connecting a vertex to itself, $(u, u)$. A **cycle** is a closed path starting and ending at the same vertex with no other repeated vertices (e.g., $1 \to 2 \to 3 \to 1$).
2. **Weighted Graph:** A graph in which every edge is assigned a numerical value called weight/cost (e.g., road distance between cities).
3. **In-degree and Out-degree:** In a directed graph, **in-degree** is the number of incoming edges to a vertex, and **out-degree** is the number of outgoing edges from it.
4. **Multiple Edges:** Two or more edges joining the same pair of vertices (allowed in a multi-graph, forbidden in a simple graph).
5. **Adjacent Nodes:** Two vertices connected directly by an edge.
6. **Simple Path:** A path in which all vertices are distinct (no vertex is visited more than once).

**Directed vs Undirected Graph:**

| Feature | Directed Graph (Digraph) | Undirected Graph |
|---|---|---|
| Edges | Ordered pairs $\langle u, v \rangle$ (arrows) | Unordered pairs $(u, v)$ (lines) |
| Symmetry | Edge $u \to v$ does not imply $v \to u$ | Edge $(u,v)$ works both ways |
| Degree | Separate in-degree & out-degree | Single degree per vertex |
| Example | Twitter follow graph, one-way roads | Facebook friends, two-way cables |

### Videos
- N2P7w22tN9c | L-4.15: BFS & DFS · Breadth First Search · Depth First Search · Graph Traversing · DAA | Gate Smashers
- 5hPfm_uqXmw | 6.1 Graph Representation in Data Structure(Graph Theory)·Adjacency Matrix and Adjacency List | Jenny's Lectures CS IT
- TwdjOQMTaQ4 | Introduction to Graphs · Graph Data Structure | CodeWithHarry

## t-graph-repr | Graph representations & path matrix | sims: graph?algo=repr&edges=A-B,A-C,B-D,C-D,D-E ; graph?algo=repr&edges=1-2,2-3,3-1,1-4&directed=1

To process a graph in memory, we primarily use two representations: **Sequential (Adjacency Matrix)** and **Linked (Adjacency List)**, along with the **Path Matrix** for reachability.

### 1. Adjacency Matrix (Sequential Representation)

For a graph with $n$ vertices, an $n \times n$ matrix $A$ stores:
- **Unweighted:** $A[i][j] = 1$ if edge $(i, j) \in E$, else $0$.
- **Weighted:** $A[i][j] = w(i, j)$ if edge exists, else $\infty$ (or $0$).
- For an **undirected** graph, $A$ is always **symmetric** ($A[i][j] = A[j][i]$).

### 2. Adjacency List (Linked Representation)

An array of $n$ header pointers (one per vertex), where index $i$ points to a linked list of vertices adjacent to vertex $i$.

```text
  Graph: 1--2, 1--3, 2--4    Matrix        Adj List
       1 --- 2               1 2 3 4       1->[2]->[3]->NULL
       |     |            1 [0 1 1 0]      2->[1]->[4]->NULL
       3     4            2 [1 0 0 1]      3->[1]->NULL
                          3 [1 0 0 0]      4->[2]->NULL
                          4 [0 1 0 0]
```

### 3. Path Matrix (Reachability Matrix)

For a directed graph $G$ with $n$ vertices, the **Path Matrix** $P$ is an $n \times n$ Boolean matrix where:
$$P[i][j] = \begin{cases} 1 & \text{if there is a path (length } \ge 1\text{) from } v_i \text{ to } v_j \\ 0 & \text{otherwise} \end{cases}$$

### Comparison: Adjacency Matrix vs Adjacency List

| Criterion | Adjacency Matrix | Adjacency List |
|---|---|---|
| Memory Space | $O(V^2)$ | $O(V + E)$ |
| Check if edge $(u, v)$ exists | $O(1)$ | $O(\deg(u))$ |
| Find all neighbors of $u$ | $O(V)$ | $O(\deg(u))$ |
| Best suited for | Dense graphs ($|E| \approx V^2$) | Sparse graphs ($|E| \ll V^2$) |

### Hinglish

Graph ko memory mein rakhne ke 2 tareeke: **Matrix** mein $n \times n$ table banao — edge check karne mein $O(1)$ fast hai, par agar graph khali (sparse) hai toh $V^2$ space barbaad hoti hai. **List** mein har vertex ke saamne bas uske padosiyon ki linked list tang do — space sirf $O(V+E)$ lagti hai!

### Exam answer

**1. Sequential Representation (Adjacency Matrix):** Uses a $V \times V$ 2D array `A` where `A[i][j] = 1` (or edge weight) if an edge exists from $i$ to $j$, else `0`. Space is $O(V^2)$; edge lookup is $O(1)$.

**2. Linked Representation (Adjacency List):** Uses an array of $V$ linked lists where `adj[i]` stores all vertices directly reachable from vertex $i$. Space is $O(V + E)$, ideal for sparse graphs.

**3. Path Matrix:** A $V \times V$ matrix `P` where `P[i][j] = 1` if at least one directed path exists from vertex $i$ to vertex $j$, else `0` (computed via Warshall's algorithm).

### Code | Adjacency Matrix and Adjacency List in C++
```cpp
#include <iostream>
using namespace std;

struct AdjNode {
    int dest;
    AdjNode* next;
    AdjNode(int d) : dest(d), next(nullptr) {}
};

int main() {
    int V, E;
    cout << "Enter vertices and edges: ";
    cin >> V >> E;

    int mat[20][20] = {};
    AdjNode* head[20] = {nullptr};

    cout << "Enter " << E << " undirected edges (u v, 0-indexed):" << endl;
    for (int i = 0; i < E; i++) {
        int u, v;
        cin >> u >> v;
        mat[u][v] = mat[v][u] = 1;

        AdjNode* n1 = new AdjNode(v);
        n1->next = head[u];
        head[u] = n1;

        AdjNode* n2 = new AdjNode(u);
        n2->next = head[v];
        head[v] = n2;
    }

    cout << "\nAdjacency Matrix:\n";
    for (int i = 0; i < V; i++) {
        for (int j = 0; j < V; j++) cout << mat[i][j] << " ";
        cout << endl;
    }

    cout << "\nAdjacency List:\n";
    for (int i = 0; i < V; i++) {
        cout << i << " -> ";
        for (AdjNode* p = head[i]; p != nullptr; p = p->next)
            cout << p->dest << " -> ";
        cout << "NULL\n";
    }
    return 0;
}
```
```stdin
4 4
0 1
0 2
1 3
2 3
```

### Videos
- 5hPfm_uqXmw | 6.1 Graph Representation in Data Structure(Graph Theory)·Adjacency Matrix and Adjacency List | Jenny's Lectures CS IT
- 3oI-34aPMWM | G-2. Graph Representation in C++ · Two Ways to Represent | take U forward
- SwUNIiV6ePg | Representation of Graphs - Adjacency List, Adjacency Matrix & Other Representations | CodeWithHarry

## t-warshall | Warshall's algorithm (Path matrix & shortest path) | sims: graph?algo=warshall&edges=1-2,2-3,3-4,4-1,2-4&directed=1

**Warshall's Algorithm** computes the **Path Matrix (Transitive Closure)** $P$ of a directed graph in $O(V^3)$ time using dynamic programming. Instead of computing matrix powers $A, A^2, \dots, A^n$, it iteratively tests whether vertex $k$ can act as an intermediate stop between $i$ and $j$.

### Recurrence Relation

Let $P^{(0)}$ be the adjacency matrix $A$. For each intermediate vertex $k = 1, 2, \dots, n$:

$$P^{(k)}[i][j] = P^{(k-1)}[i][j] \;\lor\; \big(P^{(k-1)}[i][k] \;\land\; P^{(k-1)}[k][j]\big)$$

In words: $i$ can reach $j$ using intermediates from $\{1, \dots, k\}$ if it could already reach $j$ without $k$, **OR** if $i$ can reach $k$ and $k$ can reach $j$.

*(Note: **Floyd-Warshall's Shortest Path** variant replaces $\lor$ with $\min$ and $\land$ with $+$ on a weighted matrix: $D^{(k)}[i][j] = \min(D^{(k-1)}[i][j],\; D^{(k-1)}[i][k] + D^{(k-1)}[k][j])$.)*

### Worked Example

Directed edges on $4$ vertices: $1 \to 2,\; 2 \to 3,\; 3 \to 4,\; 4 \to 1,\; 2 \to 4$.

$$P^{(0)} = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 \end{pmatrix}$$

- **$k = 1$ (via vertex 1):** Column 1 has `1` in row 4; row 1 has `1` in col 2 $\implies$ add `(4, 2) = 1`.
  $$P^{(1)} = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 1 \\ 1 & 1 & 0 & 0 \end{pmatrix}$$
- **$k = 2$ (via vertex 2):** Col 2 has `1` in rows $\{1, 4\}$; row 2 has `1` in cols $\{3, 4\}$ $\implies$ add `(1,3), (1,4), (4,3), (4,4)`.
  $$P^{(2)} = \begin{pmatrix} 0 & 1 & 1 & 1 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 1 \\ 1 & 1 & 1 & 1 \end{pmatrix}$$
- **$k = 3$ (via vertex 3):** Row 3 only reaches col 4, which rows 1, 2, 4 already reach $\implies P^{(3)} = P^{(2)}$.
- **$k = 4$ (via vertex 4):** Col 4 is all `1`s and row 4 is all `1`s $\implies$ every `(i, j)` becomes `1`!
  $$P^{(4)} = \begin{pmatrix} 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 \end{pmatrix}$$

**Complexity:** **Time $O(V^3)$** (three nested loops of size $V$), **Space $O(V^2)$**.

### Hinglish

Warshall bahut seedha hai: 3 `for` loops lagao — **bahar wala `k` hamesha beech ka station hota hai!** Har step mein puchho: "Kya `i` se `k` aur `k` se `j` ka ticket hai? Agar haan, toh `i` se `j` ka path `1` kar do!" Bas dhyan rakhna `k` loop **sabse bahar** rehta hai, andar nahi.

### Exam answer

**Warshall's Algorithm** finds the **Path Matrix $P$** (all-pairs reachability) of a directed graph with $n$ vertices.

**Algorithm:**
1. Initialize `P[i][j] = A[i][j]` (adjacency matrix).
2. For `k = 0` to `n - 1`:
   - For `i = 0` to `n - 1`:
     - For `j = 0` to `n - 1`:
       - `P[i][j] = P[i][j] || (P[i][k] && P[k][j])`
3. Output `P` as the final Path Matrix.

*(For All-Pairs Shortest Path weights, initialize non-edges to $\infty$, diagonal to $0$, and update `D[i][j] = min(D[i][j], D[i][k] + D[k][j])`.)*

**Complexity:** Time $= O(n^3)$, Space $= O(n^2)$.

### Code | Warshall's algorithm for Path Matrix
```cpp
#include <iostream>
using namespace std;

int main() {
    int n, e;
    cout << "Enter number of vertices and directed edges: ";
    cin >> n >> e;

    int P[20][20] = {};
    cout << "Enter edges (u v, 1-indexed):" << endl;
    for (int i = 0; i < e; i++) {
        int u, v;
        cin >> u >> v;
        P[u - 1][v - 1] = 1;
    }

    for (int k = 0; k < n; k++)
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                P[i][j] = P[i][j] || (P[i][k] && P[k][j]);

    cout << "\nPath Matrix:\n";
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) cout << P[i][j] << " ";
        cout << endl;
    }
    return 0;
}
```
```stdin
4 5
1 2
2 3
3 4
4 1
2 4
```

### Videos
- pgNE06YbDZ8 | L-5.8: Floyd Warshall Working with example · All Pair Shortest Path Algorithm | Gate Smashers
- _-p8zhizock | Warshall's Algorithm (Finding the Transitive Closure) | Neso Academy
- Hu4pEt-TGJo | 2.9  Transitive Closure using WARSHALL Algorithm in HINDI Warshall algorithm transitive closure | KnowledgeGATE by Sanchit Sir

## t-bfs-dfs | Graph traversals: BFS and DFS | sims: graph?algo=bfs&edges=1-2,1-3,2-4,2-5,3-6,3-7,4-8,5-8,6-8,7-8&start=1 ; graph?algo=dfs&edges=1-2,1-3,2-4,2-5,3-6,3-7,4-8,5-8,6-8,7-8&start=1

Because graphs can have cycles, graph traversals maintain a `visited[]` array (or `status` = Ready / Waiting / Processed) so each reachable vertex is visited **exactly once**.

### 1. Breadth-First Search (BFS) — Uses Queue

BFS explores vertices **level by level** (all neighbors at distance $1$, then distance $2$, etc.):
1. Mark all vertices unvisited (`visited[i] = false`).
2. Mark `start` visited and push it into a **Queue**.
3. While queue is not empty:
   - Dequeue vertex `u` and print/process `u`.
   - For each neighbor `v` of `u`: if `!visited[v]`, mark `visited[v] = true` and enqueue `v`.

**BFS Trace on Edges `1-2, 1-3, 2-4, 2-5, 3-6, 3-7, 4-8, 5-8, 6-8, 7-8` (Start = `1`):**

| Step | Dequeued `u` | Unvisited Neighbors Enqueued | Queue After Step | Output So Far |
|---|---|---|---|---|
| 0 | — | `1` | `[1]` | — |
| 1 | `1` | `2, 3` | `[2, 3]` | `1` |
| 2 | `2` | `4, 5` | `[3, 4, 5]` | `1, 2` |
| 3 | `3` | `6, 7` | `[4, 5, 6, 7]` | `1, 2, 3` |
| 4 | `4` | `8` | `[5, 6, 7, 8]` | `1, 2, 3, 4` |
| 5 | `5` | — (`8` visited) | `[6, 7, 8]` | `1, 2, 3, 4, 5` |
| 6–8 | `6, 7, 8` | — | `[]` | `1, 2, 3, 4, 5, 6, 7, 8` |

### 2. Depth-First Search (DFS) — Uses Stack / Recursion

DFS goes **as deep as possible** along a branch before backtracking:
1. Push `start` onto a **Stack** (or call `dfs(start)` recursively).
2. Pop `u`; if not yet visited, mark `visited[u] = true`, print `u`, and push all unvisited neighbors of `u`.

**Recursive DFS Trace (visiting smallest neighbor first) from `1`:**
- `1` $\to$ `2` $\to$ `4` $\to$ `8` $\to$ `5` (backtracks to `8`) $\to$ `6` $\to$ `3` $\to$ `7`.
- **DFS Order (Recursive):** `1, 2, 4, 8, 5, 6, 3, 7`. *(Note: iterative stack pushing neighbors in increasing order visits `1, 3, 7, 8, 6, 5, 4, 2` because the highest pushed neighbor sits on top; both are valid DFS orders!)*

**Complexity (both BFS & DFS):** **$O(V + E)$** with adjacency list, **$O(V^2)$** with adjacency matrix; Space **$O(V)$**.

### Hinglish

Bas ek mantra yaad rakho: **B**FS = **B**arabar level-by-level (**Queue**); **D**FS = **D**eep andar ghuste jaao (**Stack / Recursion**). Aur graph mein cycle hoti hai isliye `visited[]` array lagana mat bhoolna, warna infinite loop mein ghoomte rahoge!

### Exam answer

**Breadth-First Search (BFS):** Traverses a graph level by level starting from a source vertex using a **Queue**.

**Algorithm (BFS):**
1. Set `visited[i] = 0` for all vertices.
2. Mark `visited[start] = 1` and `ENQUEUE(Q, start)`.
3. While `Q` is not empty:
   - `u = DEQUEUE(Q)` and print `u`.
   - For each adjacent vertex `v` of `u`: if `visited[v] == 0`, set `visited[v] = 1` and `ENQUEUE(Q, v)`.

**Depth-First Search (DFS):** Explores as far as possible along each branch before backtracking, using a **Stack** (or recursion).

**Algorithm (Recursive DFS):**
```text
DFS(u):
  visited[u] = 1
  print u
  for each neighbor v of u:
      if visited[v] == 0:
          DFS(v)
```

**Complexity:** $O(V + E)$ with adjacency list, $O(V^2)$ with adjacency matrix. **Applications:** BFS finds shortest path in unweighted graphs; DFS detects cycles and finds connected components.

### Code | BFS and DFS traversal of a graph
```cpp
#include <iostream>
using namespace std;

int adj[20][20] = {};
bool vis[20];
int n;

void bfs(int start) {
    for (int i = 1; i <= n; i++) vis[i] = false;
    int q[100], front = 0, rear = 0;
    vis[start] = true;
    q[rear++] = start;

    cout << "BFS: ";
    while (front < rear) {
        int u = q[front++];
        cout << u << " ";
        for (int v = 1; v <= n; v++) {
            if (adj[u][v] && !vis[v]) {
                vis[v] = true;
                q[rear++] = v;
            }
        }
    }
    cout << endl;
}

void dfsRec(int u) {
    vis[u] = true;
    cout << u << " ";
    for (int v = 1; v <= n; v++) {
        if (adj[u][v] && !vis[v])
            dfsRec(v);
    }
}

int main() {
    int e, start;
    cout << "Enter vertices and edges: ";
    cin >> n >> e;
    cout << "Enter edges (u v, 1-indexed):" << endl;
    for (int i = 0; i < e; i++) {
        int u, v;
        cin >> u >> v;
        adj[u][v] = adj[v][u] = 1;
    }
    cout << "Enter start vertex: ";
    cin >> start;

    bfs(start);
    for (int i = 1; i <= n; i++) vis[i] = false;
    cout << "DFS: ";
    dfsRec(start);
    cout << endl;
    return 0;
}
```
```stdin
8 10
1 2
1 3
2 4
2 5
3 6
3 7
4 8
5 8
6 8
7 8
1
```

### Videos
- pcKY4hjDrxk | 5.1 Graph Traversals - BFS & DFS -Breadth First Search and Depth First Search | Abdul Bari
- vf-cxgUXcMk | 6.2 BFS and DFS Graph Traversals· Breadth First Search and Depth First Search · Data structures | Jenny's Lectures CS IT
- N2P7w22tN9c | L-4.15: BFS & DFS · Breadth First Search · Depth First Search · Graph Traversing · DAA | Gate Smashers

## t-spanning-mst | Spanning trees, Prim's and Kruskal's algorithms | sims: graph?algo=bfs&edges=1-2,1-3,2-4,2-5,3-6,3-7,4-8,5-8,6-8,7-8&start=1 ; graph?algo=prim&edges=A-B:4,A-C:2,B-C:1,B-D:5,C-D:8,C-E:10,D-E:2,D-F:6,E-F:3&start=A ; graph?algo=kruskal&edges=A-B:4,A-C:2,B-C:1,B-D:5,C-D:8,C-E:10,D-E:2,D-F:6,E-F:3

A **Spanning Tree** of a connected undirected graph $G = (V, E)$ is a subgraph $T = (V, E')$ that:
1. Includes **all $|V|$ vertices** of $G$,
2. Is **connected**, and
3. Contains **no cycles** (hence has exactly **$|V| - 1$ edges**).

### BFS & DFS Spanning Trees (PYQ Worked Example)

Graph edges: `1-2, 1-3, 2-4, 2-5, 3-6, 3-7, 4-8, 5-8, 6-8, 7-8` ($V=8$, so every spanning tree has $7$ edges). Starting from `1` (visiting neighbors in ascending order):

- **BFS Spanning Tree:** Discovery edges `(1,2), (1,3), (2,4), (2,5), (3,6), (3,7), (4,8)`.
- **DFS Spanning Tree:** Discovery edges `(1,2), (2,4), (4,8), (8,5), (8,6), (6,3), (3,7)`.

```text
     BFS Spanning Tree              DFS Spanning Tree
           (1)                            (1)
          /   \                           /
        (2)   (3)                       (2)
        / \   / \                       /
      (4) (5)(6)(7)                   (4)
       |                               |
      (8)                             (8)
                                     /   \
                                   (5)   (6)
                                           \
                                           (3)
                                             \
                                             (7)
```

### Minimum Cost Spanning Tree (MST)

For a connected weighted graph, an **MST** is a spanning tree whose sum of edge weights is **minimum**. Two classic greedy algorithms find an MST:

#### 1. Prim's Algorithm (Vertex-Centric)
1. Start with any vertex (e.g., `A`) in the MST set $S$.
2. Repeatedly pick the **minimum-weight edge** connecting a vertex in $S$ to a vertex outside $S$.
3. Add that vertex and edge to $S$ until $|S| = |V|$.

**Worked Example:** Edges `A-B:4, A-C:2, B-C:1, B-D:5, C-D:8, C-E:10, D-E:2, D-F:6, E-F:3`, Start = `A`:

| Step | Tree Vertices $S$ | Chosen Edge | Weight | Total Cost |
|---|---|---|---|---|
| 1 | `{A}` | `A - C` | $2$ | $2$ |
| 2 | `{A, C}` | `C - B` | $1$ | $3$ |
| 3 | `{A, C, B}` | `B - D` | $5$ | $8$ |
| 4 | `{A, C, B, D}` | `D - E` | $2$ | $10$ |
| 5 | `{A, C, B, D, E}` | `E - F` | $3$ | **$13$** |

#### 2. Kruskal's Algorithm (Edge-Centric)
1. Sort all edges in **non-decreasing order** of weight.
2. Pick the smallest edge; if adding it does **not form a cycle** (checked via Union-Find / Disjoint Set), include it in the MST; otherwise discard it.
3. Stop once $V - 1$ edges are selected.

| Sorted Edge | Weight | Forms Cycle? | Action |
|---|---|---|---|
| `B - C` | $1$ | No | **Add** |
| `A - C` | $2$ | No | **Add** |
| `D - E` | $2$ | No | **Add** |
| `E - F` | $3$ | No | **Add** |
| `A - B` | $4$ | Yes (`A-C-B`) | Skip |
| `B - D` | $5$ | No | **Add** ($5$ edges done!) |

**MST Cost $= 1 + 2 + 2 + 3 + 5 = 13$**. *(Prim's complexity: $O(V^2)$ matrix / $O(E \log V)$ heap; Kruskal's: $O(E \log E)$.)*

### Hinglish

Spanning Tree matlab poore shehar ke saare ghar (`V` nodes) jod do bina kisi gol chakkar (cycle) ke — hamesha **`V - 1` edges** lagti hain! MST ke 2 hero hain: **Prim** ek node se chipak ke sabse sasta padosi joddta rehta hai (connected tree badhata hai); **Kruskal** saari edges ko saste se mehenge order mein lagata hai aur ek-ek uthata hai jab tak cycle na bane!

### Exam answer

**Spanning Tree:** A connected, acyclic subgraph containing all $V$ vertices of graph $G$ and exactly $V - 1$ edges.

**Minimum Spanning Tree (MST):** A spanning tree of a weighted graph with the minimum possible total edge weight.

**Prim's vs Kruskal's on `A-B:4, A-C:2, B-C:1, B-D:5, C-D:8, C-E:10, D-E:2, D-F:6, E-F:3`:**
- **Prim's (from A):** Picks `A-C(2)`, `C-B(1)`, `B-D(5)`, `D-E(2)`, `E-F(3)` $\implies$ **Min Cost = 13**.
- **Kruskal's (sorted edges):** Picks `B-C(1)`, `A-C(2)`, `D-E(2)`, `E-F(3)`, skips `A-B(4)` (cycle), picks `B-D(5)` $\implies$ **Min Cost = 13**.

```text
   Resulting MST (Cost = 13):
         (A)
           \ 2
      1     \
   (B) ---- (C)     (D) --2-- (E) --3-- (F)
    |________________|
            5
```

### Code | Prim's MST algorithm
```cpp
#include <iostream>
using namespace std;

const int INF = 1e9;

int main() {
    int n, e;
    cout << "Enter vertices and undirected edges: ";
    cin >> n >> e;
    int cost[20][20];
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            cost[i][j] = (i == j) ? 0 : INF;

    cout << "Enter edges (u v weight, 0-indexed):" << endl;
    for (int i = 0; i < e; i++) {
        int u, v, w;
        cin >> u >> v >> w;
        cost[u][v] = cost[v][u] = w;
    }

    int key[20], parent[20];
    bool inMST[20];
    for (int i = 0; i < n; i++) {
        key[i] = INF; parent[i] = -1; inMST[i] = false;
    }
    key[0] = 0;

    for (int count = 0; count < n - 1; count++) {
        int u = -1;
        for (int i = 0; i < n; i++)
            if (!inMST[i] && (u == -1 || key[i] < key[u])) u = i;
        inMST[u] = true;

        for (int v = 0; v < n; v++) {
            if (cost[u][v] < INF && !inMST[v] && cost[u][v] < key[v]) {
                key[v] = cost[u][v];
                parent[v] = u;
            }
        }
    }

    int total = 0;
    cout << "\nPrim MST Edges:\n";
    for (int i = 1; i < n; i++) {
        cout << parent[i] << " - " << i << " (w=" << key[i] << ")\n";
        total += key[i];
    }
    cout << "Total MST Cost: " << total << endl;
    return 0;
}
```
```stdin
6 9
0 1 4
0 2 2
1 2 1
1 3 5
2 3 8
2 4 10
3 4 2
3 5 6
4 5 3
```

### Code | Kruskal's MST algorithm
```cpp
#include <iostream>
using namespace std;

struct Edge { int u, v, w; };

int findParent(int parent[], int x) {
    while (parent[x] != x) x = parent[x];
    return x;
}

int main() {
    int n, e;
    cout << "Enter vertices and edges: ";
    cin >> n >> e;
    Edge edges[50];
    cout << "Enter edges (u v weight, 0-indexed):" << endl;
    for (int i = 0; i < e; i++)
        cin >> edges[i].u >> edges[i].v >> edges[i].w;

    // Bubble sort edges by weight
    for (int i = 0; i < e - 1; i++)
        for (int j = 0; j < e - i - 1; j++)
            if (edges[j].w > edges[j + 1].w) swap(edges[j], edges[j + 1]);

    int parent[20];
    for (int i = 0; i < n; i++) parent[i] = i;

    int total = 0, picked = 0;
    cout << "\nKruskal MST Edges:\n";
    for (int i = 0; i < e && picked < n - 1; i++) {
        int ru = findParent(parent, edges[i].u);
        int rv = findParent(parent, edges[i].v);
        if (ru != rv) {
            cout << edges[i].u << " - " << edges[i].v << " (w=" << edges[i].w << ")\n";
            parent[ru] = rv;
            total += edges[i].w;
            picked++;
        }
    }
    cout << "Total MST Cost: " << total << endl;
    return 0;
}
```
```stdin
6 9
0 1 4
0 2 2
1 2 1
1 3 5
2 3 8
2 4 10
3 4 2
3 5 6
4 5 3
```

### Videos
- 4ZlRH0eK-qQ | 3.5 Prims and Kruskals Algorithms - Greedy Method | Abdul Bari
- huQojf2tevI | L-4.8: Kruskal Algorithm for Minimum Spanning Tree in Hindi · Algorithm | Gate Smashers
- ZtZaR7EcI5Y | 6.5 Prim's Algorithm for Minimum Spanning Tree · Data Structures Tutorials | Jenny's Lectures CS IT

## t-dijkstra | Dijkstra's shortest path algorithm | sims: graph?algo=dijkstra&edges=A-B:4,A-C:2,B-C:1,B-D:5,C-D:8,C-E:10,D-E:2,D-F:6,E-F:3&start=A

**Dijkstra's Algorithm** finds the **single-source shortest path** from a source vertex `src` to every other vertex in a weighted graph with **non-negative edge weights**.

### Algorithm Steps

1. Set `dist[src] = 0`, all other `dist[v] = ∞`, and mark all vertices unvisited.
2. Repeat $V$ times:
   - Pick the **unvisited vertex `u` with minimum `dist[u]`**.
   - Mark `u` as visited (its shortest distance is now finalized).
   - **Relax** every unvisited neighbor `v` of `u`:
     $$\text{if } \text{dist}[u] + w(u, v) < \text{dist}[v], \quad \text{update } \text{dist}[v] = \text{dist}[u] + w(u, v)$$

### Worked Example

Undirected weighted edges: `A-B:4, A-C:2, B-C:1, B-D:5, C-D:8, C-E:10, D-E:2, D-F:6, E-F:3`, Source = `A`:

| Step | Picked `u` | `A` | `B` | `C` | `D` | `E` | `F` |
|---|---|---|---|---|---|---|---|
| Init | — | `0` | `∞` | `∞` | `∞` | `∞` | `∞` |
| 1 | **`A`** (`0`) | **0** | `4` | `2` | `∞` | `∞` | `∞` |
| 2 | **`C`** (`2`) | 0 | `3` *(via C)* | **2** | `10` | `12` | `∞` |
| 3 | **`B`** (`3`) | 0 | **3** | 2 | `8` *(via B)* | `12` | `∞` |
| 4 | **`D`** (`8`) | 0 | 3 | 2 | **8** | `10` *(via D)* | `14` |
| 5 | **`E`** (`10`) | 0 | 3 | 2 | 8 | **10** | `13` *(via E)* |
| 6 | **`F`** (`13`) | 0 | 3 | 2 | 8 | 10 | **13** |

Shortest paths from `A`: `B = 3 (A→C→B)`, `C = 2 (A→C)`, `D = 8 (A→C→B→D)`, `E = 10 (A→C→B→D→E)`, `F = 13 (A→C→B→D→E→F)`.

**Complexity & Limitation:**
- Time: **$O(V^2)$** with adjacency matrix / array scan; **$O((V + E)\log V)$** with min-heap.
- **Limitation:** Does **NOT** work correctly when edges have **negative weights** (use Bellman-Ford instead).

### Hinglish

Dijkstra aur Prim dono cousins hain! Prim mein bas agle edge ka weight dekhte hain; Dijkstra mein **source `A` se total distance** (`dist[u] + w`) dekhte hain. Jo unvisited node abhi sabse paas hai use lock karo, aur uske padosiyon ko check karo — "kya mere through jaana sasta pad raha hai?" (isse **Relaxation** kehte hain). Bas negative weight mat dena!

### Exam answer

**Dijkstra's Algorithm:** Computes the shortest path from a single source vertex to all other vertices in a graph with **non-negative edge weights**.

**Algorithm:**
1. Initialize `dist[src] = 0` and `dist[v] = ∞` for all $v \ne \text{src}$; `visited[v] = false`.
2. For `count = 0` to `V - 1`:
   - Select unvisited vertex `u` with minimum `dist[u]`.
   - Mark `visited[u] = true`.
   - For every neighbor `v` of `u`: if `!visited[v]` and `dist[u] + w(u, v) < dist[v]`, set `dist[v] = dist[u] + w(u, v)`.

**Complexity:** $O(V^2)$ using adjacency matrix ($O((V+E)\log V)$ with priority queue). **Limitation:** Fails with negative edge weights.

### Code | Dijkstra's shortest path algorithm
```cpp
#include <iostream>
using namespace std;

const int INF = 1e9;

int main() {
    int n, e, src;
    cout << "Enter vertices and edges: ";
    cin >> n >> e;
    int w[20][20];
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            w[i][j] = (i == j) ? 0 : INF;

    cout << "Enter undirected edges (u v weight, 0-indexed):" << endl;
    for (int i = 0; i < e; i++) {
        int u, v, wt;
        cin >> u >> v >> wt;
        w[u][v] = w[v][u] = wt;
    }
    cout << "Enter source vertex: ";
    cin >> src;

    int dist[20];
    bool vis[20];
    for (int i = 0; i < n; i++) { dist[i] = INF; vis[i] = false; }
    dist[src] = 0;

    for (int c = 0; c < n; c++) {
        int u = -1;
        for (int i = 0; i < n; i++)
            if (!vis[i] && (u == -1 || dist[i] < dist[u])) u = i;
        if (u == -1 || dist[u] == INF) break;
        vis[u] = true;

        for (int v = 0; v < n; v++) {
            if (!vis[v] && w[u][v] < INF && dist[u] + w[u][v] < dist[v])
                dist[v] = dist[u] + w[u][v];
        }
    }

    cout << "\nShortest distances from vertex " << src << ":\n";
    for (int i = 0; i < n; i++)
        cout << src << " -> " << i << " = " << dist[i] << endl;
    return 0;
}
```
```stdin
6 9
0 1 4
0 2 2
1 2 1
1 3 5
2 3 8
2 4 10
3 4 2
3 5 6
4 5 3
0
```

### Videos
- XB4MIexjvY0 | 3.6 Dijkstra Algorithm - Single Source Shortest Path - Greedy Method | Abdul Bari
- Gd92jSu_cZk | L-4.10: Dijkstra's Algorithm - Single Source Shortest Path - Greedy Method | Gate Smashers
- smHnz2RHJBY | 6.13 Dijkstra Algorithm · Single Source Shortest Path· Greedy Method | Jenny's Lectures CS IT
