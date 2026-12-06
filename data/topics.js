// Canonical 18-category Intermediate DSA Curriculum

export const DSA_TOPICS = [
  {
    id: "foundations",
    number: "01",
    title: "DSA Foundations",
    slug: "foundations",
    icon: "Compass",
    description: "Asymptotic analysis, operation counting, memory layout, and Big O growth rates for evaluating algorithm scalability.",
    importance: "Every technical interview and production system expects you to justify why an approach scales or times out before writing code.",
    applications: "API latency budgeting, database query planning, JVM memory profiling, and competitive/interview constraint analysis.",
    prerequisites: ["Basic programming syntax (variables, loops, functions)"],
    coreIntuition: "Separate *how fast operations grow with input size n* (Time Complexity) from *how much extra memory & call-stack space is used* (Space Complexity).",
    learningRoadmap: ["Introduction to DSA", "Time Complexity", "Space Complexity", "Big O Notation"],
    totalAlgorithms: 4,
    subtopics: [
      { id: "intro-dsa", title: "Introduction to DSA", slug: "intro-dsa", description: "What data structures and algorithms are, why efficiency matters, and how they power software." },
      { id: "time-complexity", title: "Time Complexity", slug: "time-complexity", description: "Operation counting, growth classes, and best/average/worst cases on a single algorithm." },
      { id: "space-complexity", title: "Space Complexity", slug: "space-complexity", description: "Input space vs. auxiliary heap space vs. recursion call stack frames." },
      { id: "big-o-notation", title: "Big O Notation", slug: "big-o-notation", description: "Formal asymptotic bounds (O, Ω, Θ) and comparing growth rates from O(1) to O(2^n)." }
    ]
  },
  {
    id: "arrays",
    number: "02",
    title: "Arrays",
    slug: "arrays",
    icon: "LayoutGrid",
    description: "Contiguous memory structures, O(1) indexing, prefix sums, two pointers, sliding window, and subarray optimization.",
    importance: "Arrays are the most frequently tested topic in coding interviews and the building block for heaps, hash tables, and DP tables.",
    applications: "Image buffers, time-series sliding windows, financial prefix totals, and in-place partitioning.",
    prerequisites: ["DSA Foundations"],
    coreIntuition: "Contiguous memory gives O(1) random access, while patterns like Two Pointers, Sliding Window, and Prefix Sum eliminate redundant O(n²) nested loops.",
    learningRoadmap: ["Array Basics", "Traversal", "Insertion & Deletion", "Prefix Sum", "Two Pointers", "Sliding Window", "Kadane's Algorithm", "Dutch National Flag"],
    totalAlgorithms: 8,
    subtopics: [
      { id: "array-basics", title: "Array Basics & Memory Model", slug: "array-basics", description: "Contiguous memory, 0-based indexing, and O(1) random access." },
      { id: "array-traversal", title: "Array Traversal", slug: "array-traversal", description: "Single-pass aggregation, min/max tracking, and linear scans." },
      { id: "array-insert-delete", title: "Array Insertion & Deletion", slug: "array-insert-delete", description: "Element shifting trade-offs and in-place array updates." },
      { id: "prefix-sum", title: "Prefix Sum", slug: "prefix-sum", description: "Precomputing cumulative sums for O(1) range-sum queries." },
      { id: "two-pointers", title: "Two Pointers Technique", slug: "two-pointers", description: "Converging or parallel pointers to solve pair/partition problems in O(n)." },
      { id: "sliding-window", title: "Sliding Window", slug: "sliding-window", description: "Fixed and variable windows over contiguous subarrays in O(n)." },
      { id: "kadanes-algorithm", title: "Kadane's Algorithm", slug: "kadanes-algorithm", description: "Maximum subarray sum in a single O(n) pass." },
      { id: "dutch-national-flag", title: "Dutch National Flag", slug: "dutch-national-flag", description: "Three-way in-place partitioning in O(n) time and O(1) space." }
    ]
  },
  {
    id: "searching",
    number: "03",
    title: "Searching",
    slug: "searching",
    icon: "Search",
    description: "Linear search, binary search, lower/upper bounds for duplicates, and binary search on monotonic answer spaces.",
    importance: "Binary Search on sorted arrays and monotonic answer spaces is one of the highest-leverage O(log n) interview patterns.",
    applications: "Database B-tree lookups, `git bisect`, capacity planning, and `Arrays.binarySearch()`.",
    prerequisites: ["Arrays"],
    coreIntuition: "Whenever a search space has monotonic order, inspecting the midpoint discards half of the remaining candidates in a single step.",
    learningRoadmap: ["Linear Search", "Binary Search", "Lower Bound & Upper Bound", "Binary Search on Answer Space"],
    totalAlgorithms: 4,
    subtopics: [
      { id: "linear-search", title: "Linear Search", slug: "linear-search", description: "Sequential O(n) search on unsorted or small collections." },
      { id: "binary-search", title: "Binary Search", slug: "binary-search", description: "Overflow-safe O(log n) divide-and-conquer search on sorted arrays." },
      { id: "lower-upper-bound", title: "Lower Bound & Upper Bound", slug: "lower-upper-bound", description: "Handling duplicates, first/last occurrence, and insertion positions." },
      { id: "binary-search-answer", title: "Binary Search on Answer Space", slug: "binary-search-answer", description: "Optimizing monotonic feasibility predicates over an answer range." }
    ]
  },
  {
    id: "sorting",
    number: "04",
    title: "Sorting",
    slug: "sorting",
    icon: "ArrowUpDown",
    description: "Quadratic baseline sorts (Bubble, Selection, Insertion) and O(n log n) algorithms (Merge Sort, Quick Sort, Heap Sort).",
    importance: "Sorting transforms unordered data into a structure that enables O(log n) binary search, two pointers, and greedy interval scheduling.",
    applications: "Database `ORDER BY`, TimSort in Java `Arrays.sort(Object[])`, Dual-Pivot QuickSort in `Arrays.sort(int[])`, and external disk sorting.",
    prerequisites: ["Arrays", "Recursion"],
    coreIntuition: "Compare stability, in-place O(1) space vs. O(n) buffer, and guaranteed O(n log n) worst-case vs. average-case cache locality.",
    learningRoadmap: ["Bubble Sort", "Selection Sort", "Insertion Sort", "Merge Sort", "Quick Sort", "Heap Sort"],
    totalAlgorithms: 6,
    subtopics: [
      { id: "bubble-sort", title: "Bubble Sort", slug: "bubble-sort", description: "Adjacent-swap baseline sort with early-exit optimization." },
      { id: "selection-sort", title: "Selection Sort", slug: "selection-sort", description: "In-place minimum selection minimizing total swaps." },
      { id: "insertion-sort", title: "Insertion Sort", slug: "insertion-sort", description: "Adaptive O(n) best-case sort ideal for nearly sorted or tiny arrays." },
      { id: "merge-sort", title: "Merge Sort", slug: "merge-sort", description: "Stable divide-and-conquer sorting with guaranteed O(n log n) time." },
      { id: "quick-sort", title: "Quick Sort", slug: "quick-sort", description: "In-place pivot partitioning with O(n log n) average runtime and O(n) worst-case stack." },
      { id: "heap-sort", title: "Heap Sort", slug: "heap-sort", description: "Guaranteed O(n log n) sorting with O(1) auxiliary space using a binary heap." }
    ]
  },
  {
    id: "strings",
    number: "05",
    title: "Strings",
    slug: "strings",
    icon: "Type",
    description: "Immutable character sequences, `StringBuilder`, palindromes, frequency counting, and linear-time pattern matching (KMP, Rabin-Karp).",
    importance: "String manipulation tests attention to immutability (`String` vs `StringBuilder`), ASCII frequency arrays, and sliding window patterns.",
    applications: "Text editors, search engines, DNA sequence matching, and lexical parsers.",
    prerequisites: ["Arrays"],
    coreIntuition: "Strings in Java are immutable; pair `StringBuilder` for O(n) construction with `int[26]` / `int[128]` frequency arrays and prefix-function pattern matching.",
    learningRoadmap: ["String Traversal & Reversal", "Palindrome Checking", "Anagram & Frequency Counting", "Longest Common Prefix", "KMP Algorithm", "Rabin-Karp"],
    totalAlgorithms: 6,
    subtopics: [
      { id: "string-traversal", title: "String Traversal & Reversal", slug: "string-traversal", description: "Character scanning, `StringBuilder`, and avoiding O(n²) concatenation." },
      { id: "palindrome-checking", title: "Palindrome Checking", slug: "palindrome-checking", description: "Two-pointer symmetry checks and expand-around-center." },
      { id: "anagram-checking", title: "Anagram & Frequency Counting", slug: "anagram-checking", description: "O(n) character frequency arrays (`int[26]`) and anagram validation." },
      { id: "longest-common-prefix", title: "Longest Common Prefix", slug: "longest-common-prefix", description: "Vertical scanning and prefix-reduction across string arrays." },
      { id: "kmp-algorithm", title: "KMP Pattern Matching", slug: "kmp-algorithm", description: "O(n + m) substring search using the Longest Prefix Suffix (LPS) table." },
      { id: "rabin-karp", title: "Rabin-Karp Rolling Hash", slug: "rabin-karp", description: "Hash-based substring matching in O(n + m) average time." }
    ]
  },
  {
    id: "linked-lists",
    number: "06",
    title: "Linked Lists",
    slug: "linked-lists",
    icon: "Link2",
    description: "Dynamic node chains connected via Java object references (`node.next`), dummy heads, slow/fast pointers, reversal, and cycle detection.",
    importance: "Linked Lists test careful reference manipulation (`curr.next`), edge-case handling (`null`, 1-node), and O(1) space pointer patterns.",
    applications: "LRU Cache (`Doubly Linked List + HashMap`), music playlists, browser history, and polynomial/bignum arithmetic.",
    prerequisites: ["DSA Foundations", "Java Object References"],
    coreIntuition: "Unlike arrays, nodes sit anywhere on the heap; dummy head nodes eliminate edge cases while slow/fast references solve middle and cycle problems in one pass.",
    learningRoadmap: ["Singly Linked List", "Doubly Linked List", "Circular Linked List", "Middle of Linked List", "Linked List Reversal", "Cycle Detection", "Merge Two Sorted Lists"],
    totalAlgorithms: 7,
    subtopics: [
      { id: "singly-linked-list", title: "Singly Linked List", slug: "singly-linked-list", description: "Node class design, head/tail insertion, deletion, and traversal." },
      { id: "doubly-linked-list", title: "Doubly Linked List", slug: "doubly-linked-list", description: "Bidirectional `prev` and `next` references for O(1) node removal." },
      { id: "circular-linked-list", title: "Circular Linked List", slug: "circular-linked-list", description: "Ring topologies where the tail references the head." },
      { id: "middle-linked-list", title: "Middle of Linked List", slug: "middle-linked-list", description: "Slow and fast object references in a single O(n) pass." },
      { id: "linked-list-reversal", title: "Linked List Reversal", slug: "linked-list-reversal", description: "Iterative 3-reference reversal (`prev`, `curr`, `next`) in O(1) space." },
      { id: "cycle-detection", title: "Floyd's Cycle Detection", slug: "cycle-detection", description: "Detecting cycles and locating cycle entry points in O(1) space." },
      { id: "merge-sorted-lists", title: "Merge Two Sorted Lists", slug: "merge-sorted-lists", description: "Splicing sorted node chains using a dummy sentinel node." }
    ]
  },
  {
    id: "stacks",
    number: "07",
    title: "Stacks",
    slug: "stacks",
    icon: "Layers",
    description: "LIFO (Last-In-First-Out) structures using `ArrayDeque`, delimiter matching, and O(n) monotonic stacks.",
    importance: "Stacks model nested scopes, expression parsing, and next-greater/smaller queries in strictly linear time.",
    applications: "JVM call stack, undo/redo history, bracket validation, and histogram/temperature span queries.",
    prerequisites: ["Arrays or Linked Lists"],
    coreIntuition: "Whenever you need to remember the *most recent unresolved item* or maintain a monotonic frontier, a LIFO stack gives O(1) push/pop.",
    learningRoadmap: ["Stack Implementation", "Balanced Parentheses", "Next Greater Element", "Monotonic Stack Pattern"],
    totalAlgorithms: 4,
    subtopics: [
      { id: "stack-implementation", title: "Stack Implementation", slug: "stack-implementation", description: "LIFO push, pop, peek mechanics with arrays and `ArrayDeque`." },
      { id: "balanced-parentheses", title: "Balanced Parentheses", slug: "balanced-parentheses", description: "Validating nested brackets and scopes in O(n)." },
      { id: "next-greater-element", title: "Next Greater Element", slug: "next-greater-element", description: "Finding the next larger value for every element in O(n)." },
      { id: "monotonic-stack", title: "Monotonic Stack Pattern", slug: "monotonic-stack", description: "Daily Temperatures & Histogram problems using index stacks." }
    ]
  },
  {
    id: "queues",
    number: "08",
    title: "Queues",
    slug: "queues",
    icon: "ListOrdered",
    description: "FIFO (First-In-First-Out) structures, circular ring buffers, double-ended queues (`Deque`), and sliding window maximum.",
    importance: "Queues power Breadth-First Search (BFS), level-order tree traversal, and monotonic-deque sliding window queries.",
    applications: "OS task scheduling, printer/message queues, rate limiters, and BFS shortest paths.",
    prerequisites: ["Arrays or Linked Lists"],
    coreIntuition: "FIFO ordering processes items fairly in arrival order, while a circular index `(idx + 1) % capacity` reuses fixed buffer slots in O(1).",
    learningRoadmap: ["Queue Implementation", "Circular Queue", "Priority Queue Overview", "Double-Ended Queue (Deque)"],
    totalAlgorithms: 4,
    subtopics: [
      { id: "queue-implementation", title: "Queue Implementation", slug: "queue-implementation", description: "FIFO enqueue, dequeue, and `ArrayDeque` in Java." },
      { id: "circular-queue", title: "Circular Queue", slug: "circular-queue", description: "Fixed-capacity ring buffer with modulo wraparound." },
      { id: "priority-queue", title: "Priority Queue", slug: "priority-queue", description: "Ordering elements by priority rather than arrival time." },
      { id: "deque", title: "Double-Ended Queue (Deque)", slug: "deque", description: "O(1) front/back operations and Monotonic Deque for Sliding Window Max." }
    ]
  },
  {
    id: "hashing",
    number: "09",
    title: "Hashing",
    slug: "hashing",
    icon: "Hash",
    description: "Hash functions, collision resolution (chaining & open addressing), and O(1) average-time lookup patterns (`HashMap` & `HashSet`).",
    importance: "Hashing is the fastest way to trade O(n) space to drop O(n²) brute-force searches down to O(n) time.",
    applications: "Database hash indexes, caches, deduplication, frequency maps, and Two Sum / Subarray Sum patterns.",
    prerequisites: ["Arrays"],
    coreIntuition: "A hash function maps keys to bucket indices in O(1) average time, turning 'have I seen the complement before?' into an instant lookup.",
    learningRoadmap: ["Hash Table Mechanics", "Collision Handling", "Two Sum Pattern", "Subarray Sum Equals K"],
    totalAlgorithms: 4,
    subtopics: [
      { id: "hash-tables", title: "Hash Table Mechanics", slug: "hash-tables", description: "Hashing, buckets, load factor, and resizing." },
      { id: "collision-handling", title: "Collision Handling", slug: "collision-handling", description: "Separate chaining vs. open addressing (linear probing)." },
      { id: "two-sum", title: "Two Sum Pattern", slug: "two-sum", description: "Complement lookup with `HashMap` in O(n) time." },
      { id: "subarray-sum-zero", title: "Subarray Sum Equals K", slug: "subarray-sum-zero", description: "Combining Prefix Sum with a `HashMap` of prefix counts." }
    ]
  },
  {
    id: "trees",
    number: "10",
    title: "Trees",
    slug: "trees",
    icon: "GitFork",
    description: "Hierarchical binary trees, recursive DFS traversals, level-order BFS, Binary Search Trees (BST), LCA, and AVL balancing.",
    importance: "Trees model hierarchical data and are a staple of intermediate interviews—testing recursion, BFS, and BST invariants.",
    applications: "File systems, HTML DOM, database B-trees, expression ASTs, and `TreeMap` / `TreeSet`.",
    prerequisites: ["Recursion", "Queues"],
    coreIntuition: "Almost every binary tree problem decomposes cleanly into: compute an answer for `root.left`, compute for `root.right`, and combine at `root`.",
    learningRoadmap: ["Binary Tree Traversals", "Height & Diameter", "Binary Search Tree (BST)", "Lowest Common Ancestor (LCA)", "AVL Trees"],
    totalAlgorithms: 5,
    subtopics: [
      { id: "binary-tree-traversals", title: "Binary Tree Traversals", slug: "binary-tree-traversals", description: "Inorder, Preorder, Postorder DFS and Level-Order BFS." },
      { id: "tree-height-diameter", title: "Height & Diameter of Tree", slug: "tree-height-diameter", description: "Computing depth and longest path in O(n) single-pass DFS." },
      { id: "binary-search-tree", title: "Binary Search Tree (BST)", slug: "binary-search-tree", description: "Search, insert, delete, and validation using the BST invariant." },
      { id: "lowest-common-ancestor", title: "Lowest Common Ancestor (LCA)", slug: "lowest-common-ancestor", description: "Finding the deepest shared ancestor in Binary Trees and BSTs." },
      { id: "avl-trees", title: "Self-Balancing AVL Trees", slug: "avl-trees", description: "Balance factors and LL/RR/LR/RL rotations guaranteeing O(log n) height." }
    ]
  },
  {
    id: "heaps",
    number: "11",
    title: "Heaps",
    slug: "heaps",
    icon: "TreePine",
    description: "Array-backed complete binary heaps, `siftUp`/`siftDown`, Java `PriorityQueue`, Top-K elements, and K-way merging.",
    importance: "Heaps are essential for Top-K, K-way merge, streaming median, and Dijkstra's shortest path.",
    applications: "Job schedulers, top-K leaderboards, external multi-way merge, and network routing.",
    prerequisites: ["Arrays", "Trees"],
    coreIntuition: "A heap maintains only the parent-child inequality, storing a complete tree in a flat array for O(1) extreme lookup and O(log n) updates.",
    learningRoadmap: ["Min-Heap & Max-Heap Mechanics", "Top K Elements Pattern", "Merge K Sorted Lists / Arrays"],
    totalAlgorithms: 3,
    subtopics: [
      { id: "heap-basics", title: "Min-Heap & Max-Heap Mechanics", slug: "heap-basics", description: "Array representation, `siftUp`, `siftDown`, and Java `PriorityQueue`." },
      { id: "top-k-elements", title: "Top K Elements Pattern", slug: "top-k-elements", description: "Finding K largest/frequent items in O(n log k) with a Min-Heap." },
      { id: "merge-k-sorted", title: "Merge K Sorted Lists / Arrays", slug: "merge-k-sorted", description: "K-way merge in O(N log k) using a frontier Min-Heap." }
    ]
  },
  {
    id: "tries",
    number: "12",
    title: "Tries",
    slug: "tries",
    icon: "BookOpen",
    description: "Prefix trees (`TrieNode[26]`) for O(L) dictionary lookup, prefix matching, autocomplete, and DFS word search.",
    importance: "Tries solve prefix-matching and multi-word dictionary problems that HashSets cannot handle efficiently.",
    applications: "Search autocomplete, spell checkers, IP longest-prefix routing, and Word Search II.",
    prerequisites: ["Strings", "Trees"],
    coreIntuition: "Sharing common character prefixes along tree paths makes lookup proportional only to the query string length L.",
    learningRoadmap: ["Trie (Prefix Tree) Implementation", "Autocomplete & Wildcard Search"],
    totalAlgorithms: 2,
    subtopics: [
      { id: "trie-implementation", title: "Trie (Prefix Tree) Implementation", slug: "trie-implementation", description: "Insert, exact search, and `startsWith` prefix queries in O(L)." },
      { id: "word-search-trie", title: "Autocomplete & Wildcard Search", slug: "word-search-trie", description: "DFS prefix traversal for sorted suggestions and pattern matching." }
    ]
  },
  {
    id: "graphs",
    number: "13",
    title: "Graphs",
    slug: "graphs",
    icon: "Network",
    description: "Adjacency lists vs. matrices, BFS shortest unweighted paths, DFS cycle/component detection, Topological Sort, Dijkstra, and MST.",
    importance: "Graphs generalize trees to arbitrary networks and represent a huge share of medium/hard interview problems.",
    applications: "Maps/GPS routing, dependency resolution, social networks, and network reliability.",
    prerequisites: ["Trees", "Stacks", "Queues", "Heaps"],
    coreIntuition: "Represent sparse graphs with adjacency lists, traverse level-by-level with a Queue (BFS) or deep with recursion/Stack (DFS), and use a Min-Heap for weighted shortest paths.",
    learningRoadmap: ["Graph Representation", "BFS Traversal", "DFS Traversal", "Topological Sorting", "Dijkstra's Algorithm", "Minimum Spanning Tree"],
    totalAlgorithms: 6,
    subtopics: [
      { id: "graph-representation", title: "Graph Representation", slug: "graph-representation", description: "Adjacency list vs. adjacency matrix trade-offs in Java." },
      { id: "bfs-traversal", title: "Breadth-First Search (BFS)", slug: "bfs-traversal", description: "Level-by-level exploration and shortest path in unweighted graphs." },
      { id: "dfs-traversal", title: "Depth-First Search (DFS)", slug: "dfs-traversal", description: "Connected components, cycle detection, and path exploration." },
      { id: "topological-sorting", title: "Topological Sorting (Kahn's)", slug: "topological-sorting", description: "Ordering DAG dependencies with in-degree BFS and cycle detection." },
      { id: "dijkstras-algorithm", title: "Dijkstra's Shortest Path", slug: "dijkstras-algorithm", description: "Overflow-safe `long` distance relaxation with a Min-Heap." },
      { id: "minimum-spanning-tree", title: "Minimum Spanning Tree (MST)", slug: "minimum-spanning-tree", description: "Prim's and Kruskal's (Union-Find) algorithms for minimum-cost connectivity." }
    ]
  },
  {
    id: "recursion",
    number: "14",
    title: "Recursion",
    slug: "recursion",
    icon: "Repeat",
    description: "Base cases, recursive leaps of faith, JVM call-stack frames, recursion trees, and Divide & Conquer recurrences.",
    importance: "Recursion is the prerequisite mental model for Trees, Graphs, Backtracking, and Dynamic Programming.",
    applications: "Tree/graph traversals, Merge/Quick Sort, binary exponentiation, and expression evaluators.",
    prerequisites: ["DSA Foundations"],
    coreIntuition: "Assume the smaller subproblem `f(n - 1)` already works, handle the base case so recursion terminates, and combine the result for `n`.",
    learningRoadmap: ["Recursion Basics", "Iteration vs. Recursion", "Recursion Tree & Call Stack", "Divide and Conquer Recurrences"],
    totalAlgorithms: 4,
    subtopics: [
      { id: "recursion-basics", title: "Recursion Basics", slug: "recursion-basics", description: "Base cases, recursive steps, and call stack frames." },
      { id: "iteration-vs-recursion", title: "Iteration vs. Recursion", slug: "iteration-vs-recursion", description: "Stack overhead trade-offs and converting recursion to loops." },
      { id: "recursion-tree", title: "Recursion Tree & Call Stack", slug: "recursion-tree", description: "Tracing branching factor, total work, and max stack depth." },
      { id: "divide-and-conquer", title: "Divide and Conquer", slug: "divide-and-conquer", description: "Splitting independent subproblems and O(log n) binary exponentiation." }
    ]
  },
  {
    id: "backtracking",
    number: "15",
    title: "Backtracking",
    slug: "backtracking",
    icon: "RotateCcw",
    description: "Systematic choose-explore-unchoose search over decision trees with pruning for subsets, permutations, combinations, and constraints.",
    importance: "Backtracking is the standard pattern for combinatorial generation and constraint satisfaction problems.",
    applications: "Constraint solvers, puzzle solvers (N-Queens, Sudoku), regex engines, and configuration search.",
    prerequisites: ["Recursion"],
    coreIntuition: "Build a partial candidate step-by-step; if it violates a constraint, prune immediately; otherwise undo your last choice (`removeLast`) after exploring.",
    learningRoadmap: ["Subsets (Power Set)", "Permutations", "Combination Sum", "N-Queens Puzzle", "Sudoku Solver"],
    totalAlgorithms: 5,
    subtopics: [
      { id: "subsets-power-set", title: "Subsets & Power Set", slug: "subsets-power-set", description: "Generating all 2^n subsets via include/exclude recursion." },
      { id: "permutations", title: "Permutations", slug: "permutations", description: "Generating all n! orderings with visited tracking or swapping." },
      { id: "combination-sum", title: "Combination Sum", slug: "combination-sum", description: "Target-sum combinations with candidate reuse and sorting pruning." },
      { id: "n-queens", title: "N-Queens Puzzle", slug: "n-queens", description: "Row-by-row placement with column and diagonal conflict pruning." },
      { id: "sudoku-solver", title: "Sudoku Solver", slug: "sudoku-solver", description: "Grid constraint propagation and backtracking." }
    ]
  },
  {
    id: "greedy",
    number: "16",
    title: "Greedy Algorithms",
    slug: "greedy",
    icon: "Zap",
    description: "Making locally optimal choices at each step—activity selection, fractional knapsack, jump reachability, and Huffman coding.",
    importance: "Greedy solutions are often O(n log n) or O(n) with O(1) space when an exchange argument proves local choices are safe.",
    applications: "Interval scheduling, data compression (Huffman), MSTs, and Dijkstra's algorithm.",
    prerequisites: ["Sorting", "Heaps"],
    coreIntuition: "Sort by the right key (e.g., earliest finish time or value/weight ratio) and commit to the best immediate choice without revisiting past decisions.",
    learningRoadmap: ["Activity Selection", "Fractional Knapsack", "Jump Game I & II", "Huffman Coding"],
    totalAlgorithms: 4,
    subtopics: [
      { id: "activity-selection", title: "Activity Selection Problem", slug: "activity-selection", description: "Maximizing non-overlapping intervals by sorting on end time." },
      { id: "fractional-knapsack", title: "Fractional Knapsack", slug: "fractional-knapsack", description: "Maximizing value by sorting on value-to-weight ratio." },
      { id: "jump-game", title: "Jump Game (I & II)", slug: "jump-game", description: "Reachability and minimum jumps with unreachable `-1` handling." },
      { id: "huffman-coding", title: "Huffman Coding", slug: "huffman-coding", description: "Optimal prefix-free binary tree compression using a Min-Heap." }
    ]
  },
  {
    id: "dynamic-programming",
    number: "17",
    title: "Dynamic Programming",
    slug: "dynamic-programming",
    icon: "Cpu",
    description: "Solving optimization and counting problems with overlapping subproblems via Top-Down Memoization, Bottom-Up Tabulation, and space optimization.",
    importance: "Dynamic Programming is one of the highest-signal topics in technical interviews for turning exponential recursion into polynomial time.",
    applications: "Sequence alignment (LCS/diff), resource allocation (Knapsack), routing, and text justification.",
    prerequisites: ["Recursion", "Arrays"],
    coreIntuition: "Define a clear `dp` state and recurrence transition, then cache results (Memoization) or fill a table iteratively from base cases (Tabulation).",
    learningRoadmap: ["Memoization vs. Tabulation", "Climbing Stairs (1D DP)", "0/1 Knapsack", "Coin Change", "Longest Common Subsequence", "Longest Increasing Subsequence"],
    totalAlgorithms: 6,
    subtopics: [
      { id: "dp-introduction", title: "Memoization vs. Tabulation", slug: "dp-introduction", description: "Overlapping subproblems, optimal substructure, and Top-Down vs. Bottom-Up." },
      { id: "climbing-stairs", title: "Climbing Stairs (1D DP)", slug: "climbing-stairs", description: "Fibonacci-style 1D recurrence and O(1) rolling-variable optimization." },
      { id: "knapsack-01", title: "0/1 Knapsack Problem", slug: "knapsack-01", description: "2D DP table and 1D reverse-capacity space optimization." },
      { id: "coin-change", title: "Coin Change Problem", slug: "coin-change", description: "Unbounded knapsack minimum-coin DP." },
      { id: "longest-common-subsequence", title: "Longest Common Subsequence", slug: "longest-common-subsequence", description: "2D string comparison DP grid." },
      { id: "longest-increasing-subsequence", title: "Longest Increasing Subsequence", slug: "longest-increasing-subsequence", description: "O(n²) DP and O(n log n) patience-sorting binary search." }
    ]
  },
  {
    id: "bit-manipulation",
    number: "18",
    title: "Bit Manipulation",
    slug: "bit-manipulation",
    icon: "Binary",
    description: "Bitwise operators (`&`, `|`, `^`, `<<`, `>>>`), bitmasks, `n & (n - 1)` tricks, XOR cancellation, and iterative subset masks.",
    importance: "Bit manipulation yields O(1)-space solutions for duplicate/missing number problems and powers bitmask DP.",
    applications: "Permission flags, Bloom filters, parity/error detection, and state compression.",
    prerequisites: ["DSA Foundations"],
    coreIntuition: "Every integer is a 32-bit boolean array; XOR cancels identical pairs (`a ^ a = 0`) and `n & (n - 1)` clears the lowest set bit.",
    learningRoadmap: ["Bitwise Operators & Bitmasks", "XOR Patterns", "Iterative Subsets via Bitmasking"],
    totalAlgorithms: 3,
    subtopics: [
      { id: "bitwise-operators", title: "Bitwise Operators & Bitmasks", slug: "bitwise-operators", description: "Testing/setting/clearing bits, Power of Two, and Kernighan's bit count." },
      { id: "xor-patterns", title: "XOR Patterns", slug: "xor-patterns", description: "Finding single and missing numbers in O(n) time and O(1) space." },
      { id: "bitmask-subsets", title: "Iterative Subsets via Bitmasking", slug: "bitmask-subsets", description: "Enumerating all 2^n subsets without recursion." }
    ]
  }
];

export const TOTAL_STATS = {
  topicsCount: DSA_TOPICS.length,
  algorithmsCount: DSA_TOPICS.reduce((sum, t) => sum + (t.subtopics?.length || 0), 0),
  visualizersCount: 34,
  practiceProblemsCount: 26
};
