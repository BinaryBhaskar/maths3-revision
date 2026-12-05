# Cards
- What is a data structure? Name its two main categories. :: A systematic way to organize, store, and access data; categorized into **Linear** (Array, Linked List, Stack, Queue) and **Non-Linear** (Tree, Graph).
- List the basic operations performed on data structures. :: Traversing, Searching, Inserting, Deleting, Sorting, and Merging.
- State the 1-based Row-Major address formula for `A[M][N]`. :: $\text{Address}(A[J, K]) = \text{Base} + w \cdot [N(J - 1) + (K - 1)]$, where $w$ is bytes/words per cell.
- State the 1-based Column-Major address formula for `A[M][N]`. :: $\text{Address}(A[J, K]) = \text{Base} + w \cdot [M(K - 1) + (J - 1)]$.
- What is the prerequisite and worst-case time complexity of Binary Search? :: Array must be **sorted**; worst-case time is $O(\log n)$ (vs $O(n)$ for Linear Search).
- Which sorting algorithms are Divide-and-Conquer? :: **Quick Sort** and **Merge Sort** (also note Heap Sort uses a tree/heap, not D&C).
- What is Quick Sort's best, average, and worst-case time complexity? :: Best & Average: $O(n \log n)$; Worst (already sorted / reverse sorted with first-element pivot): $O(n^2)$.
- What is the pivot convention in our class Quick Sort? :: Pivot = `a[low]`; `i` scans right while `a[i] <= pivot && i < high`, `j` scans left while `a[j] > pivot`, swap `a[i], a[j]` while `i < j`, then swap `a[low], a[j]`.
- Which sorting algorithms have $O(n)$ best-case time on an already sorted array? :: **Insertion Sort** and optimized **Bubble Sort** (with swap flag).
- Is Selection Sort stable? How many swaps does it do in the worst case? :: Not stable in standard array form; performs at most $n - 1$ swaps ($O(n)$ swaps, $O(n^2)$ comparisons).
- Define a Singly Linked List node in C++. :: `struct Node { int data; Node* next; };` — stores a data field and a pointer to the next node (`nullptr` at the tail).
- What is the underflow (empty) condition in a Singly Linked List? :: `head == nullptr` (or `START == NULL`).
- What is the overflow condition in a linked list? :: Heap memory is exhausted, i.e., `new Node(...)` fails / returns `nullptr` (`AVAIL == NULL`).
- What are the fields of a Doubly Linked List node? :: Three fields: `prev` pointer (to previous node), `data`, and `next` pointer (to next node).
- How is a Circular Linked List identified at the last node? :: The `next` pointer of the last node points back to `head` (`last->next == head`) instead of `nullptr`.
- What is the time complexity to insert at the beginning vs end of a Singly Linked List (with only `head`)? :: Beginning: $O(1)$; End: $O(n)$ (must traverse to the last node unless a `tail` pointer is kept).
- State Stack Overflow and Underflow conditions for array stack of size `MAX`. :: **Underflow:** `top == -1`; **Overflow:** `top == MAX - 1`.
- What is the operator precedence and associativity order for Infix-to-Postfix? :: `()` (highest) $>$ `^` (Right-to-Left) $>$ `* /` (Left-to-Right) $>$ `+ -` (Left-to-Right). On equal priority pop stack top first (except `^`).
- How do you convert an Infix expression to Prefix using a stack? :: Reverse infix (flip `(` and `)`), apply Infix-to-Postfix (popping only strictly higher precedence for L-to-R operators), then reverse the output.
- How is a Postfix expression evaluated using a stack? :: Scan left-to-right: push operands; on operator, pop `op2` then `op1`, compute `op1 op op2`, and push result back.
- State Linear Queue Overflow and Underflow conditions (0-based array of size `MAX`). :: **Underflow:** `front == -1 || front > rear`; **Overflow:** `rear == MAX - 1`.
- State Circular Queue Full and Empty conditions (0-based array of size `MAX`). :: **Empty:** `front == -1`; **Full:** `(rear + 1) % MAX == front`.
- Why do we prefer a Circular Queue over a Linear Queue? :: Circular Queue reuses freed slots at the front via `% MAX`, avoiding false overflow when `rear == MAX - 1` and `front > 0`.
- What is a Deque (Double-Ended Queue)? Name its two restricted variants. :: A queue allowing insertion and deletion at **both** front and rear; variants are **Input-Restricted Deque** (insert at one end only) and **Output-Restricted Deque** (delete at one end only).
- Define Root, Leaf, and Internal node of a tree. :: **Root:** topmost node with no parent; **Leaf:** node with degree $0$ (no children); **Internal node:** node with degree $\ge 1$.
- What is the maximum number of nodes in a binary tree of height $h$ ($h \ge 1$)? :: $2^h - 1$ nodes; minimum height for $n$ nodes is $\lceil \log_2(n + 1) \rceil$.
- Distinguish a Full (Strictly) Binary Tree from a Complete Binary Tree. :: **Strictly/Full BT:** every node has $0$ or $2$ children. **Complete BT:** all levels filled except possibly the last, which is filled strictly left-to-right.
- What is an Extended Binary Tree (2-tree) and its path-length formula? :: Binary tree where every `NULL` link is replaced by an external node ($\square$); for $n$ internal nodes, external nodes $= n + 1$ and $E = I + 2n$.
- In 0-based array representation of a binary tree, what are the child and parent indices of `i`? :: Left child $= 2i + 1$, Right child $= 2i + 2$, Parent $= \lfloor (i - 1) / 2 \rfloor$. (1-based: $2i$, $2i + 1$, $\lfloor i / 2 \rfloor$.)
- How many `NULL` pointers exist in a linked binary tree of $n$ nodes? :: $n + 1$ `NULL` pointers out of $2n$ total pointer fields.
- List the 4 binary tree traversal orders and their visit patterns. :: **Preorder:** N-L-R; **Inorder:** L-N-R; **Postorder:** L-R-N; **Level-Order:** top-to-bottom, left-to-right (via Queue).
- Which traversal of a Binary Search Tree yields elements in sorted ascending order? :: **Inorder** traversal (L-N-R).
- Which pairs of traversals uniquely reconstruct a binary tree? :: **Inorder + Preorder** OR **Inorder + Postorder** (Preorder + Postorder alone is NOT unique).
- What is a Threaded Binary Tree? :: A binary tree where null child pointers are replaced by **threads** pointing to the node's inorder predecessor/successor, enabling stackless traversal.
- What are the 3 cases of deleting a node from a BST? :: **Case 1:** Leaf (remove directly); **Case 2:** 1 child (bypass node); **Case 3:** 2 children (replace with inorder successor or predecessor, then delete that node).
- Define an AVL Tree and its Balance Factor (BF). :: A height-balanced BST where every node has $\text{BF} = h(\text{left}) - h(\text{right}) \in \{-1, 0, +1\}$.
- Name the 4 AVL rotations and when each is applied. :: **LL** (Right rotate), **RR** (Left rotate) for straight imbalances; **LR** (Left then Right), **RL** (Right then Left) for zig-zag imbalances.
- What is a Binary Heap? State the time complexity of Heap Sort. :: A Complete Binary Tree satisfying Max-Heap (`parent >= child`) or Min-Heap (`parent <= child`); Heap Sort takes $O(n \log n)$ in all cases with $O(1)$ auxiliary space.
- Define Self-Loop and Multiple Edges in a graph. :: **Self-loop:** edge $(u, u)$ from a vertex to itself. **Multiple edges:** two or more edges connecting the exact same pair of vertices.
- Define Simple Path and Cycle in a graph. :: **Simple Path:** a path with no repeated vertices. **Cycle:** a closed path (start $=$ end) of length $\ge 1$ with no other repeated vertices.
- Define In-Degree and Out-Degree of a vertex in a digraph. :: **In-degree:** number of incoming edges; **Out-degree:** number of outgoing edges. Sum of all in-degrees $=$ sum of all out-degrees $= |E|$.
- Compare Adjacency Matrix vs Adjacency List space complexity. :: Adjacency Matrix takes $O(V^2)$ (best for dense graphs); Adjacency List takes $O(V + E)$ (best for sparse graphs).
- What does Warshall's Algorithm compute and in what time? :: Computes the **Path Matrix** (reachability / transitive closure) of a directed graph in $O(V^3)$ time using $P[i][j] = P[i][j] \lor (P[i][k] \land P[k][j])$.
- Which data structures drive BFS and DFS? :: **BFS** uses a **Queue** (level-order); **DFS** uses a **Stack** or **Recursion** (depth-first backtracking).
- What is a Spanning Tree of a connected graph with $V$ vertices? :: A connected, acyclic subgraph containing all $V$ vertices and exactly $V - 1$ edges.
- How do Prim's and Kruskal's MST algorithms differ in strategy? :: **Prim's** grows one connected tree by picking the cheapest edge to an unvisited vertex; **Kruskal's** sorts all edges globally and adds the cheapest non-cycle edge.
- What is Dijkstra's Algorithm used for, and what is its key limitation? :: Finds single-source shortest paths in a weighted graph in $O(V^2)$ / $O((V+E)\log V)$ time; fails if any edge has a **negative weight**.

# Cheat

## 1. Searching & Sorting Complexities (Unit 1 & Unit 4)

| Algorithm | Best | Average | Worst | Aux Space | Stable? | Method |
|---|---|---|---|---|---|---|
| Linear Search | $O(1)$ | $O(n)$ | $O(n)$ | $O(1)$ | — | Sequential scan |
| Binary Search | $O(1)$ | $O(\log n)$ | $O(\log n)$ | $O(1)$ iter | — | Sorted array halving |
| Bubble Sort | $O(n)$* | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Yes | Adjacent swaps (*with flag) |
| Selection Sort | $O(n^2)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | No | Min selection ($n-1$ swaps) |
| Insertion Sort | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Yes | Insert into sorted left |
| Quick Sort | $O(n\log n)$ | $O(n\log n)$ | $O(n^2)$ | $O(\log n)$ | No | Divide & Conquer (`pivot=a[low]`) |
| Merge Sort | $O(n\log n)$ | $O(n\log n)$ | $O(n\log n)$ | $O(n)$ | Yes | Divide & Conquer + merge |
| Heap Sort | $O(n\log n)$ | $O(n\log n)$ | $O(n\log n)$ | $O(1)$ | No | Build Max-Heap + extract |

## 2. Array Address Calculation (Lipschutz 1-Based)
- **1D Array `A[LB..UB]`:** $\text{Address}(A[K]) = \text{Base} + w(K - \text{LB})$
- **2D Array `A[1..M, 1..N]`:**
  - **Row-Major:** $\text{Address}(A[J, K]) = \text{Base} + w \cdot [N(J - 1) + (K - 1)]$
  - **Column-Major:** $\text{Address}(A[J, K]) = \text{Base} + w \cdot [M(K - 1) + (J - 1)]$
  *(Trap: Check if problem gives 0-based `A[0..M-1][0..N-1]` or custom bounds `[L1..U1, L2..U2]` where $M = U_1 - L_1 + 1$, $N = U_2 - L_2 + 1$, replace $(J-1)$ with $(J-L_1)$.)*

## 3. Linked Lists, Stacks & Queues (Units 2 & 3)
- **SLL:** `head == nullptr` (empty). Insert beg: `nn->next = head; head = nn;`. Delete beg: `t = head; head = head->next; delete t;`.
- **Stack (size `MAX`):** Empty `top == -1`; Full `top == MAX - 1`. Push: `s[++top] = x`; Pop: `x = s[top--]`.
- **Infix $\to$ Postfix Rules:** `()` $>$ `^` (R$\to$L) $>$ `* /` (L$\to$R) $>$ `+ -` (L$\to$R). On equal priority pop top first (except `^`).
- **Infix $\to$ Prefix:** Reverse string (swap `(` and `)`), run postfix (for L$\to$R operators pop only strictly higher priority), reverse result.
- **Linear Queue:** Empty `front == -1 || front > rear`; Full `rear == MAX - 1`.
- **Circular Queue:** Empty `front == -1`; Full `(rear + 1) % MAX == front`; Advance `rear = (rear + 1) % MAX`, `front = (front + 1) % MAX`; Single element reset `front = rear = -1`.

## 4. Trees & BST / AVL / Heap Formulas (Unit 4)
- **Max nodes at level $k$:** $2^{k-1}$ (1-based) or $2^k$ (0-based). **Max nodes in height $h \ge 1$:** $2^h - 1$.
- **Min height for $n$ nodes:** $\lceil \log_2(n + 1) \rceil$. **NULL links in $n$-node binary tree:** $n + 1$.
- **Extended BT:** External nodes $= n + 1$; Path length $E = I + 2n$.
- **Array Tree (0-based):** `left = 2*i + 1`, `right = 2*i + 2`, `parent = (i - 1) / 2`.
- **Traversals:** Pre `N-L-R`, In `L-N-R` (BST sorted!), Post `L-R-N`. Reconstruct requires **Inorder + (Pre or Post)**.
- **AVL Balance Factor:** $\text{BF} = h_L - h_R \in \{-1, 0, +1\}$. Rotations: **LL** (Right), **RR** (Left), **LR** (Left child, Right root), **RL** (Right child, Left root).
- **Heap Sort:** Build heap `for (i = n/2 - 1; i >= 0; i--) heapify(a, n, i);` then `for (i = n - 1; i > 0; i--) { swap(a[0], a[i]); heapify(a, i, 0); }`.

## 5. Graph Algorithms Skeletons (Unit 5)
- **Degree Identities:** Undirected $\sum \deg(v) = 2|E|$; Directed $\sum \text{indeg}(v) = \sum \text{outdeg}(v) = |E|$; Complete $K_n$ has $\frac{n(n-1)}{2}$ edges.
- **BFS (Queue):** Push `start`, mark visited; loop pop `u`, push & mark unvisited neighbors. ($O(V+E)$)
- **DFS (Stack / Rec):** Mark `u` visited, recurse on each unvisited neighbor `v`. ($O(V+E)$)
- **Warshall ($O(V^3)$):** `for k: for i: for j: P[i][j] = P[i][j] || (P[i][k] && P[k][j])` (`k` MUST be outer loop!).
- **Prim's MST:** Grow tree set `S` by picking min edge `(u, v)` with `u in S, v not in S`.
- **Kruskal's MST:** Sort edges by weight; pick edge `(u, v)` if `find(u) != find(v)` (no cycle) until $V - 1$ edges.
- **Dijkstra ($O(V^2)$, weights $\ge 0$):** Pick unvisited `u` with min `dist[u]`; relax `if (dist[u] + w[u][v] < dist[v]) dist[v] = dist[u] + w[u][v]`.

# Quiz

## Which 1-based Row-Major formula gives the address of `A[J, K]` in an `M x N` matrix?
- [ ] `Base + w * [M*(J - 1) + (K - 1)]`
- [x] `Base + w * [N*(J - 1) + (K - 1)]`
- [ ] `Base + w * [M*(K - 1) + (J - 1)]`
- [ ] `Base + w * [N*(K - 1) + (J - 1)]`
> Row-major skips `N` columns for each of the `J - 1` completed rows, plus `K - 1` elements in row `J`.

## What is the worst-case time complexity of Binary Search on a sorted array of $n$ elements?
- [ ] $O(1)$
- [x] $O(\log n)$
- [ ] $O(n)$
- [ ] $O(n \log n)$
> Each comparison halves the remaining search interval.

## Which sorting algorithm always takes $O(n \log n)$ time even in the worst case and requires $O(1)$ auxiliary space (iterative)?
- [ ] Quick Sort
- [ ] Merge Sort
- [x] Heap Sort
- [ ] Insertion Sort
> Quick Sort degrades to $O(n^2)$ in worst case and Merge Sort needs $O(n)$ extra space, whereas Heap Sort is $O(n \log n)$ worst-case and in-place.

## In Quick Sort (pivot = `a[low]`), when does the worst-case $O(n^2)$ occur?
- [ ] When all elements are distinct and randomly ordered
- [x] When the array is already sorted or reverse-sorted
- [ ] When the pivot always lands at the middle
- [ ] Quick Sort never takes $O(n^2)$
> Choosing an extreme element as pivot creates unbalanced partitions of sizes $0$ and $n - 1$ at every step.

## Which sorting algorithm makes at most $n - 1$ swaps in the worst case?
- [ ] Bubble Sort
- [ ] Insertion Sort
- [x] Selection Sort
- [ ] Quick Sort
> Selection Sort finds the minimum element in each pass and swaps only once per pass.

## What is the time complexity of inserting a new node at the beginning of a Singly Linked List?
- [x] $O(1)$
- [ ] $O(\log n)$
- [ ] $O(n)$
- [ ] $O(n^2)$
> You only set `newNode->next = head` and update `head = newNode` in constant time.

## In a Circular Linked List, the `next` pointer of the last node points to:
- [ ] `nullptr`
- [ ] Its previous node
- [x] The first (`head`) node
- [ ] Itself always
> By definition, the last node wraps around to the `head` node (it points to itself only when there is a single node).

## What is the Stack Overflow condition in an array stack of capacity `MAX` (0-indexed `top` initialized to `-1`)?
- [ ] `top == 0`
- [ ] `top == MAX`
- [x] `top == MAX - 1`
- [ ] `top == -1`
> Valid indices run from `0` to `MAX - 1`, so `top == MAX - 1` means the array is completely full.

## What is the Postfix equivalent of the infix expression `A + B * C ^ D`?
- [ ] `A B + C * D ^`
- [ ] `A B C * D ^ +`
- [x] `A B C D ^ * +`
- [ ] `+ A * B ^ C D`
> Precedence is `^` $>$ `*` $>$ `+`, so `C D ^` binds first, then `B * (C^D)`, then `A + ...`.

## Which condition detects that a Circular Queue of size `MAX` is FULL?
- [ ] `rear == MAX - 1`
- [ ] `front == rear`
- [x] `(rear + 1) % MAX == front`
- [ ] `front == -1`
> In a circular buffer, the queue is full when advancing `rear` by one position wraps onto `front`.

## In a Deque (Double-Ended Queue), an Input-Restricted Deque allows:
- [ ] Insertion at both ends, deletion at one end
- [x] Insertion at one end, deletion at both ends
- [ ] Insertion and deletion at one end only
- [ ] Random access insertion anywhere
> "Input-restricted" restricts insertion (input) to one end while allowing deletion from both ends.

## If an Extended Binary Tree has $12$ internal nodes, how many external (failure) nodes does it have?
- [ ] $11$
- [ ] $12$
- [x] $13$
- [ ] $24$
> A binary tree with $n$ internal nodes has $n + 1$ empty links, hence $n + 1 = 13$ external nodes.

## What is the maximum number of nodes in a binary tree of height $h = 4$ (counting root as level $1$)?
- [ ] $8$
- [x] $15$
- [ ] $16$
- [ ] $31$
> Maximum nodes $= 2^h - 1 = 2^4 - 1 = 15$.

## In a 1-based array representation of a binary tree, the parent of node at index `9` is at index:
- [ ] `3`
- [x] `4`
- [ ] `5`
- [ ] `18`
> In 1-based indexing, parent of index $i$ is $\lfloor i / 2 \rfloor = \lfloor 9 / 2 \rfloor = 4$.

## Which tree traversal visits nodes in the order Left $\to$ Right $\to$ Root?
- [ ] Preorder
- [ ] Inorder
- [x] Postorder
- [ ] Level-order
> Postorder (LRN) processes both subtrees before visiting the root node.

## Which traversal of a Binary Search Tree prints the keys in ascending sorted order?
- [ ] Preorder
- [x] Inorder
- [ ] Postorder
- [ ] Level-order
> Inorder (LNR) visits all smaller left-subtree keys, then the node, then all larger right-subtree keys.

## Which combination of traversals is sufficient to uniquely construct a binary tree?
- [ ] Preorder and Postorder
- [x] Preorder and Inorder
- [ ] Level-order and Preorder
- [ ] Preorder alone
> Inorder is required to split left and right subtrees around the root identified by Preorder or Postorder.

## Why are Threaded Binary Trees used?
- [ ] To enforce AVL height balance automatically
- [x] To eliminate recursion/stack in traversal by utilizing `NULL` pointers
- [ ] To allow more than two children per node
- [ ] To store edge weights in a graph
> Replacing wasted `NULL` links with inorder predecessor/successor threads allows $O(1)$ space traversal.

## When deleting a BST node that has TWO children, it is replaced by its:
- [ ] Left child unconditionally
- [ ] Root of the whole tree
- [x] Inorder successor (smallest key in right subtree) or inorder predecessor
- [ ] Rightmost leaf of the entire tree
> The inorder successor (or predecessor) preserves the BST ordering property across all remaining nodes.

## Which Balance Factor values are permitted at every node in an AVL tree?
- [ ] `0` only
- [x] `-1, 0, +1`
- [ ] `-2, -1, 0, +1, +2`
- [ ] Any non-negative integer
> An AVL tree requires $|h_L - h_R| \le 1$ at every node.

## Which AVL rotation is required when a new node is inserted into the Right subtree of the Left child of an unbalanced node ($\text{BF} = +2$)?
- [ ] LL (Single Right Rotation)
- [ ] RR (Single Left Rotation)
- [x] LR (Left Rotation on child, then Right Rotation on unbalanced node)
- [ ] RL (Right Rotation on child, then Left Rotation on unbalanced node)
> Left child's right subtree creates an LR zig-zag, fixed by Left-then-Right double rotation.

## What is the minimum element location in a Max-Heap of $n$ elements?
- [ ] Always at index `0`
- [ ] Always at index `n - 1`
- [x] Always in one of the leaf nodes (no guarantee which leaf)
- [ ] Always at index `1`
> Every parent is $\ge$ its children, so the smallest element cannot have smaller descendants and must be a leaf.

## In an undirected graph with $6$ vertices and $9$ edges, what is the sum of degrees of all vertices?
- [ ] $9$
- [ ] $12$
- [x] $18$
- [ ] $54$
> By the Handshaking Lemma, $\sum \deg(v) = 2|E| = 2 \times 9 = 18$.

## What is the space complexity of representing a graph with $V$ vertices and $E$ edges using an Adjacency Matrix?
- [ ] $O(V + E)$
- [x] $O(V^2)$
- [ ] $O(E^2)$
- [ ] $O(V \log V)$
> An adjacency matrix allocates a $V \times V$ 2D array regardless of the number of edges $E$.

## Warshall's algorithm computes the Path Matrix of a graph with $V$ vertices in what time complexity?
- [ ] $O(V + E)$
- [ ] $O(V^2)$
- [x] $O(V^3)$
- [ ] $O(E \log V)$
> Warshall uses three nested loops over all $V$ vertices.

## Which data structure is used internally by Breadth-First Search (BFS)?
- [ ] Stack
- [x] Queue
- [ ] Priority Queue (Max-Heap)
- [ ] Binary Search Tree
> BFS processes vertices in FIFO order to explore the graph level by level.

## How many edges are present in any spanning tree of a connected graph with $8$ vertices and $10$ edges?
- [ ] $8$
- [ ] $10$
- [x] $7$
- [ ] $9$
> A spanning tree on $V$ vertices always has exactly $V - 1 = 8 - 1 = 7$ edges.

## Kruskal's algorithm builds a Minimum Spanning Tree by:
- [ ] Starting from a root and picking minimum incident edges
- [x] Sorting all edges by weight and adding the smallest edge that does not form a cycle
- [ ] Running BFS from the lowest-weight vertex
- [ ] Relaxing vertex distances iteratively
> Kruskal's is edge-centric: it processes edges in ascending order of weight and rejects cycle-forming edges via Union-Find.

## Dijkstra's shortest path algorithm fails to guarantee the correct answer when the graph contains:
- [ ] Cycles
- [ ] Disconnected components
- [x] Negative edge weights
- [ ] Undirected edges
> Greedy finalization assumes adding edges never decreases a path's total cost, which fails with negative weights.

# Diffs

## Linear vs Non-Linear Data Structures
| Point | Linear Data Structure | Non-Linear Data Structure |
|---|---|---|
| Arrangement | Elements arranged sequentially (one after another) | Elements arranged hierarchically or as networks |
| Traversal | Single run visits all elements linearly | Requires tree/graph traversals (DFS, BFS, Inorder) |
| Levels | Single level only | Multiple levels exist |
| Memory usage | Often simple/contiguous or single link | Links/matrices representing multiple relationships |
| Examples | Array, Linked List, Stack, Queue | Tree, BST, AVL, Heap, Graph |

## Array vs Linked List
| Point | Array | Linked List |
|---|---|---|
| Memory allocation | Contiguous static memory (compile-time or fixed block) | Non-contiguous dynamic memory (`new` / heap) |
| Size | Fixed (resizing requires copying) | Dynamic (grows/shrinks at runtime) |
| Random access | $O(1)$ via index `a[i]` | $O(n)$ sequential traversal from `head` |
| Insertion / Deletion | $O(n)$ due to element shifting | $O(1)$ pointer update (once position is known) |
| Memory overhead | No pointer overhead | Extra pointer(s) per node |

## Stack vs Queue
| Point | Stack | Queue |
|---|---|---|
| Principle | **LIFO** (Last-In, First-Out) | **FIFO** (First-In, First-Out) |
| Active ends | Single end (`top`) for both Push and Pop | Two ends: `rear` for Enqueue, `front` for Dequeue |
| Operations | `push`, `pop`, `peek` | `enqueue` (insert), `dequeue` (delete) |
| Empty / Full (Array) | Empty: `top == -1`; Full: `top == MAX - 1` | Empty: `front == -1 \|\| front > rear`; Full: `rear == MAX - 1` |
| Applications | Function calls, recursion, postfix conversion, DFS | CPU scheduling, print spooling, BFS, buffers |

## Singly vs Doubly vs Circular Linked List
| Point | Singly Linked List | Doubly Linked List | Circular Linked List |
|---|---|---|
| Node pointers | 1 (`next`) | 2 (`prev`, `next`) | 1 (`next`, or 2 in DCLL) |
| Last node's `next` | `nullptr` | `nullptr` | Points back to `head` |
| Traversal direction | Forward only | Both forward and backward | Forward (or both), loops endlessly unless stopped at `head` |
| Delete given node $O(1)$ | Needs predecessor pointer | Direct using `node->prev` | Needs predecessor (in SCLL) |
| Memory per node | Lowest | Highest (extra `prev` pointer) | Same as SLL |

## Linear Queue vs Circular Queue
| Point | Linear Queue | Circular Queue |
|---|---|---|
| Structure | Straight 1D array `0` to `MAX - 1` | Logical ring using `(idx + 1) % MAX` |
| Space reuse | Freed front slots cannot be reused | Reuses freed slots at the front |
| Overflow condition | `rear == MAX - 1` (even if front slots are empty) | `(rear + 1) % MAX == front` (only when truly full) |
| Index update | `rear++`, `front++` | `rear = (rear + 1) % MAX`, `front = (front + 1) % MAX` |

## Linear Search vs Binary Search
| Point | Linear Search | Binary Search |
|---|---|---|
| Prerequisite | Works on unsorted or sorted data | Data **must be sorted** |
| Data structure | Works on both arrays and linked lists | Practical only on random-access arrays |
| Approach | Sequential comparison element-by-element | Divide and Conquer (halves range at `mid`) |
| Worst-case time | $O(n)$ | $O(\log n)$ |
| Best-case time | $O(1)$ (first element) | $O(1)$ (middle element) |

## Quick Sort vs Merge Sort
| Point | Quick Sort | Merge Sort |
|---|---|---|
| Strategy | Partition around pivot, then sort subarrays | Split in half, sort, then merge sorted halves |
| Worst-case time | $O(n^2)$ | $O(n \log n)$ |
| Average time | $O(n \log n)$ (often faster in practice) | $O(n \log n)$ |
| Extra space | $O(\log n)$ stack (in-place partitioning) | $O(n)$ temporary array for merging |
| Stability | Unstable | Stable |
| Best for | Arrays in RAM | Linked lists and external sorting |

## Full (Strictly) Binary Tree vs Complete Binary Tree
| Point | Full (Strictly) Binary Tree | Complete Binary Tree |
|---|---|---|
| Child count rule | Every node has strictly **$0$ or $2$** children | Nodes may have $0, 1,$ or $2$ children |
| Level filling | Bottom levels may have missing subtrees | All levels except last are full; last level filled strictly left-to-right |
| Leaf levels | Leaves can be at different depths | Leaves are at depth $h$ or $h - 1$ only |
| Array mapping | May have gaps (`NULL` slots) | Zero gaps in array `0..n-1` |
| Relation | $n_{\text{leaves}} = n_{\text{internal}} + 1$ | Used for Binary Heaps |

## Binary Tree vs Binary Search Tree (BST)
| Point | Binary Tree | Binary Search Tree (BST) |
|---|---|---|
| Ordering rule | No ordering constraint between parent & children | Left subtree $< \text{Root} <$ Right subtree |
| Search time | $O(n)$ (must inspect potentially all nodes) | $O(\log n)$ average, $O(n)$ worst (skewed) |
| Duplicates | Allowed freely | Usually disallowed (or placed consistently) |
| Inorder output | Arbitrary sequence | Always sorted ascending order |
| Use case | Expression trees, Huffman coding, heaps | Fast dynamic searching, sorting, indexing |

## BFS vs DFS
| Point | Breadth-First Search (BFS) | Depth-First Search (DFS) |
|---|---|---|
| Data structure | **Queue** (FIFO) | **Stack** (LIFO) or Recursion |
| Exploration | Level-by-level (breadth first) | Deep along one branch before backtracking |
| Shortest path | Finds shortest path in unweighted graphs | Does NOT guarantee shortest path |
| Space in wide/deep graph | $O(\text{width})$ — high for wide trees | $O(\text{depth})$ — high for very deep graphs |
| Applications | Shortest unweighted path, level-order, bipartiteness | Cycle detection, topological sort, connected components |

## Directed vs Undirected Graph
| Point | Directed Graph (Digraph) | Undirected Graph |
|---|---|---|
| Edge representation | Ordered pair $\langle u, v \rangle$ with arrow $u \to v$ | Unordered pair $(u, v)$ (bidirectional) |
| Adjacency matrix | Generally asymmetric ($A[i][j] \ne A[j][i]$) | Always symmetric ($A[i][j] = A[j][i]$) |
| Degree | Split into **In-degree** and **Out-degree** | Single **Degree** per vertex |
| Degree sum | $\sum \text{indeg} = \sum \text{outdeg} = \|E\|$ | $\sum \deg(v) = 2\|E\|$ |
| Examples | Web hyperlinks, one-way streets, dependency DAGs | Social friendships, LAN cables, road maps |

## Prim's vs Kruskal's Algorithm
| Point | Prim's Algorithm | Kruskal's Algorithm |
|---|---|---|
| Approach | Vertex-centric (grows a single connected tree) | Edge-centric (processes globally sorted edges) |
| Intermediate state | Always one connected component | Forest of disconnected trees merged gradually |
| Edge selection | Minimum edge leaving current MST set | Global minimum edge not forming a cycle |
| Data structures | Adjacency matrix / Min-Heap | Sorted edge list + Disjoint Set (Union-Find) |
| Complexity | $O(V^2)$ matrix or $O(E \log V)$ heap | $O(E \log E)$ |
| Best suited for | Dense graphs | Sparse graphs |

## Adjacency Matrix vs Adjacency List
| Point | Adjacency Matrix | Adjacency List |
|---|---|---|
| Representation | $V \times V$ 2D array | Array of $V$ linked lists |
| Space complexity | $O(V^2)$ | $O(V + E)$ |
| Edge existence check | $O(1)$ | $O(\deg(u))$ |
| Find all neighbors | $O(V)$ | $O(\deg(u))$ |
| Best suited for | Dense graphs | Sparse graphs |

## Tree vs Graph
| Point | Tree | Graph |
|---|---|---|
| Root | Exactly one designated root node | No designated root |
| Cycles | Strictly **acyclic** (no cycles) | Cycles allowed |
| Connectivity | Always connected ($V$ nodes $\implies V - 1$ edges) | May be connected or disconnected; any number of edges |
| Paths between 2 nodes | Unique simple path between any two nodes | Zero, one, or multiple paths between two nodes |
| Model type | Hierarchical (parent–child) | Network (arbitrary many-to-many links) |
