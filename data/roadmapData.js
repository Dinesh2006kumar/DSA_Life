// DSA Explorer - Interactive Learning Roadmap Graph Data

export const ROADMAP_STAGES = [
  {
    id: 1,
    number: "01",
    title: "Programming & DSA Foundations",
    subtitle: "Core syntax, variables, loops, memory layout, Big O notation and recursion basics.",
    color: "#E87945", // Terracotta
    badgeClass: "bg-terracotta-50 text-terracotta border-terracotta-200 dark:bg-[#38281F] dark:border-[#5C321C]",
    yRange: [40, 320]
  },
  {
    id: 2,
    number: "02",
    title: "Basic Data Structures",
    subtitle: "Linear memory, pointers, two-pointer paradigms, stacks, queues, and constant-time hashing.",
    color: "#EBC1C5", // Dusty Rose
    badgeClass: "bg-[#FDF3F4] text-[#BD7A82] border-[#F5D5D9] dark:bg-[#3A2427] dark:border-[#5A3338]",
    yRange: [380, 740]
  },
  {
    id: 3,
    number: "03",
    title: "Intermediate Algorithms & Trees",
    subtitle: "Logarithmic search spaces, backtracking, hierarchical trees, traversals, and greedy choices.",
    color: "#B5CBA5", // Sage Green
    badgeClass: "bg-[#F4F8F1] text-[#5B754A] border-[#D9E6D1] dark:bg-[#25331E] dark:border-[#3E5232]",
    yRange: [800, 1180]
  },
  {
    id: 4,
    number: "04",
    title: "Advanced Data Structures & DP",
    subtitle: "Graph networks, shortest paths, minimum spanning trees, and multi-dimensional dynamic programming.",
    color: "#B8CBE0", // Powder Blue
    badgeClass: "bg-[#F2F6FA] text-[#506B89] border-[#D5E1EE] dark:bg-[#202E3D] dark:border-[#34475D]",
    yRange: [1240, 1680]
  }
];

export const ROADMAP_NODES = [
  // ==========================================
  // STAGE 1: Foundations (y: 60 - 280)
  // ==========================================
  {
    id: "prog-basics",
    title: "Programming Basics",
    stage: 1,
    stageName: "Programming & DSA Foundations",
    difficulty: "Beginner",
    estimatedTime: "2-3 days",
    category: "foundations",
    href: "/foundations/intro-dsa",
    isStart: true,
    x: 480,
    y: 60,
    description: "The starting point for every computer science student. Understand compiler execution, syntax structure, and how code instructs computer hardware.",
    concepts: [
      "Syntax & Structure",
      "Source Code to Machine Code",
      "Standard I/O Streams",
      "Debugging & Error Handling"
    ],
    prerequisites: [],
    recommendedNext: ["variables-types"]
  },
  {
    id: "variables-types",
    title: "Variables & Data Types",
    stage: 1,
    stageName: "Programming & DSA Foundations",
    difficulty: "Beginner",
    estimatedTime: "2 days",
    category: "foundations",
    href: "/foundations/intro-dsa",
    x: 480,
    y: 130,
    description: "How computers allocate and store information in memory: bits, bytes, primitive data types (integers, floats, booleans) and memory addresses.",
    concepts: [
      "Primitive vs Reference Types",
      "Stack Memory & Addresses",
      "Type Casting & Limits",
      "Floating Point Precision"
    ],
    prerequisites: ["prog-basics"],
    recommendedNext: ["conditions-loops"]
  },
  {
    id: "conditions-loops",
    title: "Conditions & Loops",
    stage: 1,
    stageName: "Programming & DSA Foundations",
    difficulty: "Beginner",
    estimatedTime: "3-4 days",
    category: "foundations",
    href: "/foundations/intro-dsa",
    x: 480,
    y: 200,
    description: "Branching decisions (if/else, switch) and repetition controls (for, while, do-while). Foundation for iterative algorithmic thinking.",
    concepts: [
      "Boolean Logic & Operators",
      "For & While Loops",
      "Nested Loops & Iterations",
      "Break & Continue Flow"
    ],
    prerequisites: ["variables-types"],
    recommendedNext: ["functions", "arrays-fund"]
  },
  {
    id: "functions",
    title: "Functions & Call Stack",
    stage: 1,
    stageName: "Programming & DSA Foundations",
    difficulty: "Beginner",
    estimatedTime: "3 days",
    category: "foundations",
    href: "/foundations/intro-dsa",
    x: 320,
    y: 270,
    description: "Modular code encapsulation, parameter passing (by value vs by reference), return values, and how the call stack executes function frames.",
    concepts: [
      "Function Signatures & Scope",
      "Call Stack Frames",
      "Pass by Value vs Reference",
      "Pure Functions & Side Effects"
    ],
    prerequisites: ["conditions-loops"],
    recommendedNext: ["recursion-fund", "linked-lists"]
  },
  {
    id: "arrays-fund",
    title: "Arrays Fundamentals",
    stage: 1,
    stageName: "Programming & DSA Foundations",
    difficulty: "Beginner",
    estimatedTime: "3 days",
    category: "arrays",
    href: "/arrays/linear-search",
    x: 640,
    y: 270,
    description: "The simplest and most fundamental contiguous data structure. Direct indexing in O(1) time and sequential memory layouts.",
    concepts: [
      "Contiguous Memory Layout",
      "Zero-based Indexing Formula",
      "Static vs Dynamic Arrays",
      "Boundary Checks & Off-by-one"
    ],
    prerequisites: ["conditions-loops"],
    recommendedNext: ["complexity-analysis", "arrays"]
  },
  {
    id: "complexity-analysis",
    title: "Time & Space Complexity",
    stage: 1,
    stageName: "Programming & DSA Foundations",
    difficulty: "Beginner",
    estimatedTime: "4 days",
    category: "foundations",
    href: "/foundations/time-complexity",
    x: 780,
    y: 270,
    description: "Quantifying how computation time and memory usage scale as input size grows toward infinity. Crucial for passing technical interviews.",
    concepts: [
      "Counting Elementary Steps",
      "Auxiliary Space vs Input Space",
      "Best, Average, Worst Cases",
      "Amortized Complexity Analysis"
    ],
    prerequisites: ["arrays-fund"],
    recommendedNext: ["big-o"]
  },
  {
    id: "big-o",
    title: "Big O Notation",
    stage: 1,
    stageName: "Programming & DSA Foundations",
    difficulty: "Beginner",
    estimatedTime: "3 days",
    category: "foundations",
    href: "/foundations/big-o-notation",
    x: 780,
    y: 340,
    description: "Formal asymptotic bounds: O (Upper bound), Ω (Lower bound), and Θ (Tight bound). Comparing rates of growth from O(1) to O(2^n).",
    concepts: [
      "Asymptotic Growth Curves",
      "Dropping Constants & Non-Dominants",
      "Logarithmic vs Linear Scaling",
      "Polynomial vs Exponential Limits"
    ],
    prerequisites: ["complexity-analysis"],
    recommendedNext: ["searching", "sorting", "hashing"]
  },
  {
    id: "recursion-fund",
    title: "Recursion Fundamentals",
    stage: 1,
    stageName: "Programming & DSA Foundations",
    difficulty: "Intermediate",
    estimatedTime: "5 days",
    category: "foundations",
    href: "/foundations/recursion-basics",
    x: 180,
    y: 340,
    description: "Functions that call themselves to solve smaller instances of the same problem. Base condition design and stack unwinding.",
    concepts: [
      "Base Case vs Recursive Case",
      "Call Stack Unwinding",
      "Stack Overflow Exception",
      "Head vs Tail Recursion"
    ],
    prerequisites: ["functions"],
    recommendedNext: ["recursion-patterns", "trees"]
  },

  // ==========================================
  // STAGE 2: Basic Data Structures (y: 420 - 720)
  // ==========================================
  {
    id: "arrays",
    title: "Arrays & Dynamic Vectors",
    stage: 2,
    stageName: "Basic Data Structures",
    difficulty: "Beginner",
    estimatedTime: "4-5 days",
    category: "arrays",
    href: "/arrays",
    x: 480,
    y: 430,
    description: "Mastering array manipulation, in-place swaps, rotation, prefix transformations, and multi-dimensional matrices.",
    concepts: [
      "In-place Array Mutations",
      "Dynamic Array Capacity Doubling",
      "2D Matrices & Grid Traversal",
      "Subarrays vs Subsequences"
    ],
    prerequisites: ["arrays-fund", "big-o"],
    recommendedNext: ["strings", "searching", "sorting", "prefix-sum"]
  },
  {
    id: "strings",
    title: "Strings & Character Arrays",
    stage: 2,
    stageName: "Basic Data Structures",
    difficulty: "Beginner",
    estimatedTime: "4 days",
    category: "strings",
    href: "/strings",
    x: 280,
    y: 430,
    description: "Character sequences, ASCII manipulation, palindrome validation, anagram checking, and string builder patterns.",
    concepts: [
      "String Immutability & Buffers",
      "ASCII Character Counting",
      "Palindrome Verification",
      "Anagram Hash Signatures"
    ],
    prerequisites: ["arrays"],
    recommendedNext: ["two-pointers", "sliding-window"]
  },
  {
    id: "searching",
    title: "Searching (Linear & Binary)",
    stage: 2,
    stageName: "Basic Data Structures",
    difficulty: "Beginner",
    estimatedTime: "4 days",
    category: "arrays",
    href: "/arrays/binary-search",
    x: 680,
    y: 430,
    description: "Sequential linear scans versus logarithmic divide-and-conquer binary search on sorted intervals.",
    concepts: [
      "Linear Search in O(n)",
      "Binary Search in O(log n)",
      "Sorted Array Invariant",
      "Midpoint Overflow Prevention"
    ],
    prerequisites: ["arrays", "big-o"],
    recommendedNext: ["binary-search-patterns", "two-pointers"]
  },
  {
    id: "sorting",
    title: "Elementary Sorting",
    stage: 2,
    stageName: "Basic Data Structures",
    difficulty: "Beginner",
    estimatedTime: "5 days",
    category: "arrays",
    href: "/arrays/bubble-sort",
    x: 880,
    y: 430,
    description: "Comparison-based sorting: Bubble Sort, Selection Sort, and Insertion Sort. Analyzing swap efficiency and stability.",
    concepts: [
      "Bubble Sort & Early Exit",
      "Selection Sort Minimum Swaps",
      "Insertion Sort In-Place Shifting",
      "Sorting Stability Invariant"
    ],
    prerequisites: ["arrays", "big-o"],
    recommendedNext: ["greedy", "heaps-pq"]
  },
  {
    id: "two-pointers",
    title: "Two Pointers Technique",
    stage: 2,
    stageName: "Basic Data Structures",
    difficulty: "Intermediate",
    estimatedTime: "4 days",
    category: "arrays",
    href: "/arrays/two-pointers",
    x: 480,
    y: 520,
    description: "Using converging or parallel pointers to reduce quadratic O(n²) pair problems down to linear O(n) runtime.",
    concepts: [
      "Converging Opposite Pointers",
      "Same-Direction Slow & Fast Pointers",
      "Two Sum on Sorted Arrays",
      "In-place Element Removal"
    ],
    prerequisites: ["arrays", "searching"],
    recommendedNext: ["sliding-window", "fast-slow-pointers"]
  },
  {
    id: "sliding-window",
    title: "Sliding Window",
    stage: 2,
    stageName: "Basic Data Structures",
    difficulty: "Intermediate",
    estimatedTime: "4 days",
    category: "arrays",
    href: "/arrays/sliding-window",
    x: 320,
    y: 520,
    description: "Maintaining a contiguous subsegment window to compute optimal subarrays without recalculating from scratch.",
    concepts: [
      "Fixed-Size Sliding Window",
      "Dynamic / Flexible Window",
      "Auxiliary Frequency Tracking",
      "Longest Substring Without Repeats"
    ],
    prerequisites: ["arrays", "two-pointers"],
    recommendedNext: ["monotonic-queue"]
  },
  {
    id: "prefix-sum",
    title: "Prefix Sum & Kadane's",
    stage: 2,
    stageName: "Basic Data Structures",
    difficulty: "Intermediate",
    estimatedTime: "4 days",
    category: "arrays",
    href: "/arrays/kadanes-algorithm",
    x: 640,
    y: 520,
    description: "Cumulative precomputed sum arrays enabling O(1) range sum queries, combined with Kadane's maximum subarray algorithm.",
    concepts: [
      "Prefix Sum Array Construction",
      "Range Sum Query in O(1)",
      "Kadane's Dynamic Max Subarray",
      "Difference Array for Range Updates"
    ],
    prerequisites: ["arrays"],
    recommendedNext: ["hashmap-set"]
  },
  {
    id: "linked-lists",
    title: "Linked Lists (Singly & Doubly)",
    stage: 2,
    stageName: "Basic Data Structures",
    difficulty: "Beginner",
    estimatedTime: "5 days",
    category: "linked-lists",
    href: "/linked-lists/singly-linked-list",
    x: 160,
    y: 520,
    description: "Linear nodes connected via pointer references. Dynamic memory sizing without reallocation or contiguous requirements.",
    concepts: [
      "Node & Reference Structure",
      "Head & Tail Insertions in O(1)",
      "In-place List Reversal",
      "Doubly Linked List Prev/Next"
    ],
    prerequisites: ["functions", "arrays-fund"],
    recommendedNext: ["stacks", "queues", "fast-slow-pointers"]
  },
  {
    id: "stacks",
    title: "Stacks (LIFO)",
    stage: 2,
    stageName: "Basic Data Structures",
    difficulty: "Beginner",
    estimatedTime: "4 days",
    category: "stacks",
    href: "/stacks/stack-implementation",
    x: 160,
    y: 620,
    description: "Last-In-First-Out collection. Push, pop, and peek in O(1). Backbone of parser validation, browser history, and undo stacks.",
    concepts: [
      "LIFO Access Pattern",
      "Push, Pop, Peek in O(1)",
      "Valid Parentheses Matching",
      "Call Stack Simulation"
    ],
    prerequisites: ["linked-lists", "arrays"],
    recommendedNext: ["monotonic-stack", "tree-traversals"]
  },
  {
    id: "queues",
    title: "Queues & Circular Buffers",
    stage: 2,
    stageName: "Basic Data Structures",
    difficulty: "Beginner",
    estimatedTime: "4 days",
    category: "queues",
    href: "/queues/queue-implementation",
    x: 340,
    y: 620,
    description: "First-In-First-Out collection. Essential for Breadth-First Search (BFS), print spoolers, and message queues.",
    concepts: [
      "FIFO Access Pattern",
      "Enqueue & Dequeue in O(1)",
      "Circular Array Wrapping",
      "Double-Ended Queue (Deque)"
    ],
    prerequisites: ["linked-lists", "arrays"],
    recommendedNext: ["tree-traversals", "graph-traversal"]
  },
  {
    id: "hashing",
    title: "Hashing & Hash Tables",
    stage: 2,
    stageName: "Basic Data Structures",
    difficulty: "Intermediate",
    estimatedTime: "4 days",
    category: "hashing",
    href: "/hashing/hash-tables",
    x: 740,
    y: 620,
    description: "Constant-time key-value mapping. Hash code generation, bucket indexing, and collision resolution strategies.",
    concepts: [
      "Hash Functions & Distribution",
      "Separate Chaining with Lists",
      "Open Addressing & Probing",
      "Load Factor & Rehashing"
    ],
    prerequisites: ["arrays", "big-o"],
    recommendedNext: ["hashmap-set"]
  },
  {
    id: "hashmap-set",
    title: "HashMap & HashSet",
    stage: 2,
    stageName: "Basic Data Structures",
    difficulty: "Intermediate",
    estimatedTime: "4 days",
    category: "hashing",
    href: "/hashing/two-sum",
    x: 740,
    y: 710,
    description: "Practical usage of HashMaps and HashSets for constant-time lookups, frequency counting, and duplicate detection.",
    concepts: [
      "Key Uniqueness & Set Operations",
      "Two Sum in O(n) Time",
      "Character & Value Frequency Maps",
      "Subarray Sum Equals K"
    ],
    prerequisites: ["hashing", "prefix-sum"],
    recommendedNext: ["graph-fund"]
  },

  // ==========================================
  // STAGE 3: Intermediate Algorithms & Trees (y: 820 - 1160)
  // ==========================================
  {
    id: "binary-search-patterns",
    title: "Binary Search Patterns",
    stage: 3,
    stageName: "Intermediate Algorithms & Trees",
    difficulty: "Intermediate",
    estimatedTime: "5 days",
    category: "arrays",
    href: "/arrays/binary-search",
    x: 640,
    y: 830,
    description: "Advanced binary search: Lower bound, upper bound, search in rotated arrays, and binary search on monotonic answer spaces.",
    concepts: [
      "Lower Bound & Upper Bound",
      "Rotated Sorted Array Search",
      "Binary Search on Answer Space",
      "Predicate Function Monotonicity"
    ],
    prerequisites: ["searching"],
    recommendedNext: ["bst", "segment-trees"]
  },
  {
    id: "fast-slow-pointers",
    title: "Fast & Slow Pointers",
    stage: 3,
    stageName: "Intermediate Algorithms & Trees",
    difficulty: "Intermediate",
    estimatedTime: "3 days",
    category: "linked-lists",
    href: "/linked-lists/cycle-detection",
    x: 180,
    y: 830,
    description: "Floyd's Tortoise and Hare cycle-detection algorithm for finding loops, middle nodes, and cycle start points in O(1) space.",
    concepts: [
      "Floyd's Cycle Detection",
      "Cycle Entry Point Math",
      "Middle of Linked List",
      "Palindrome Linked List"
    ],
    prerequisites: ["linked-lists", "two-pointers"],
    recommendedNext: ["trees"]
  },
  {
    id: "monotonic-stack",
    title: "Monotonic Stack",
    stage: 3,
    stageName: "Intermediate Algorithms & Trees",
    difficulty: "Intermediate",
    estimatedTime: "4 days",
    category: "stacks",
    href: "/stacks/monotonic-stack",
    x: 360,
    y: 830,
    description: "Maintaining elements in strictly increasing or decreasing order inside a stack to solve range-boundary lookups in O(n).",
    concepts: [
      "Next Greater Element (NGE)",
      "Next Smaller Element (NSE)",
      "Largest Rectangle in Histogram",
      "Daily Temperatures Problem"
    ],
    prerequisites: ["stacks"],
    recommendedNext: ["monotonic-queue"]
  },
  {
    id: "monotonic-queue",
    title: "Monotonic Queue & Deque",
    stage: 3,
    stageName: "Intermediate Algorithms & Trees",
    difficulty: "Intermediate",
    estimatedTime: "4 days",
    category: "queues",
    href: "/queues/deque",
    x: 360,
    y: 920,
    description: "Double-ended queues maintaining monotonic order to find sliding window maximums and minimums in amortized O(1).",
    concepts: [
      "Sliding Window Maximum",
      "Double-Ended Queue (Deque)",
      "Amortized O(1) Operations",
      "Window Boundary Maintenance"
    ],
    prerequisites: ["queues", "monotonic-stack", "sliding-window"],
    recommendedNext: ["trees"]
  },
  {
    id: "recursion-patterns",
    title: "Recursion Patterns",
    stage: 3,
    stageName: "Intermediate Algorithms & Trees",
    difficulty: "Intermediate",
    estimatedTime: "4 days",
    category: "recursion-backtracking",
    href: "/recursion-backtracking/subsets-power-set",
    x: 820,
    y: 830,
    description: "Tree of recursive calls, multiple recursive branches, return value aggregation, and mathematical recurrence trees.",
    concepts: [
      "Binary Recursion Trees",
      "State Branching & Unfolding",
      "Divide & Conquer Paradigm",
      "Subsets & Power Set"
    ],
    prerequisites: ["recursion-fund"],
    recommendedNext: ["backtracking", "dp-intro"]
  },
  {
    id: "backtracking",
    title: "Backtracking",
    stage: 3,
    stageName: "Intermediate Algorithms & Trees",
    difficulty: "Intermediate",
    estimatedTime: "6 days",
    category: "recursion-backtracking",
    href: "/recursion-backtracking/n-queens",
    x: 820,
    y: 920,
    description: "Exhaustive combinatorial search with pruning. Exploring choices, validating constraints, and undoing choices.",
    concepts: [
      "Choice, Constraint & Goal",
      "Search Space Pruning",
      "Permutations & Combinations",
      "N-Queens & Sudoku Solver"
    ],
    prerequisites: ["recursion-patterns"],
    recommendedNext: ["dp-intro"]
  },
  {
    id: "trees",
    title: "Binary Trees Fundamentals",
    stage: 3,
    stageName: "Intermediate Algorithms & Trees",
    difficulty: "Intermediate",
    estimatedTime: "5 days",
    category: "trees",
    href: "/trees/binary-tree-traversals",
    x: 520,
    y: 920,
    description: "Non-linear hierarchical data structures. Root, parent, children, leaves, subtrees, height, and depth metrics.",
    concepts: [
      "Hierarchical Node Relations",
      "Tree Height & Depth Recursion",
      "Full, Complete & Perfect Trees",
      "Diameter of Binary Tree"
    ],
    prerequisites: ["recursion-fund", "linked-lists"],
    recommendedNext: ["tree-traversals", "bst", "heaps-pq"]
  },
  {
    id: "tree-traversals",
    title: "Tree Traversals (DFS & BFS)",
    stage: 3,
    stageName: "Intermediate Algorithms & Trees",
    difficulty: "Intermediate",
    estimatedTime: "5 days",
    category: "trees",
    href: "/trees/binary-tree-traversals",
    x: 520,
    y: 1010,
    description: "Visiting every node: Inorder (LNR), Preorder (NLR), Postorder (LRN), and Level-Order Breadth-First Search (BFS).",
    concepts: [
      "Inorder Traversal (LNR)",
      "Preorder & Tree Cloning",
      "Postorder & Bottom-up Computation",
      "Level-Order BFS with Queue"
    ],
    prerequisites: ["trees", "stacks", "queues"],
    recommendedNext: ["bst", "graph-fund"]
  },
  {
    id: "bst",
    title: "Binary Search Trees (BST)",
    stage: 3,
    stageName: "Intermediate Algorithms & Trees",
    difficulty: "Intermediate",
    estimatedTime: "5 days",
    category: "trees",
    href: "/trees/binary-search-tree",
    x: 680,
    y: 1010,
    description: "Ordered binary tree where left < root < right. Search, insert, and delete operations in O(h) logarithmic height.",
    concepts: [
      "BST Ordering Property",
      "O(log n) Search & Insertion",
      "Node Deletion (3 Cases)",
      "Sorted Inorder Property"
    ],
    prerequisites: ["trees", "tree-traversals", "searching"],
    recommendedNext: ["graph-fund", "segment-trees"]
  },
  {
    id: "heaps-pq",
    title: "Heaps & Priority Queues",
    stage: 3,
    stageName: "Intermediate Algorithms & Trees",
    difficulty: "Intermediate",
    estimatedTime: "5 days",
    category: "arrays",
    href: "/arrays/heap-sort",
    x: 340,
    y: 1010,
    description: "Complete binary tree stored as an array. Max-Heap & Min-Heap properties, bottom-up Heapify in O(n), and Priority Queues.",
    concepts: [
      "Max-Heap & Min-Heap Invariant",
      "Array Indexing (2*i+1, 2*i+2)",
      "Bottom-up O(n) Heapify",
      "Top-K Elements & Heap Sort"
    ],
    prerequisites: ["trees", "arrays"],
    recommendedNext: ["greedy", "shortest-path", "mst"]
  },
  {
    id: "greedy",
    title: "Greedy Algorithms",
    stage: 3,
    stageName: "Intermediate Algorithms & Trees",
    difficulty: "Intermediate",
    estimatedTime: "5 days",
    category: "greedy",
    href: "/greedy/activity-selection",
    x: 180,
    y: 1010,
    description: "Making the locally optimal choice at each step to reach a global optimum. Proving correctness and exchange arguments.",
    concepts: [
      "Greedy Choice Property",
      "Activity Selection & Intervals",
      "Fractional Knapsack",
      "Huffman Coding Trees"
    ],
    prerequisites: ["sorting", "heaps-pq"],
    recommendedNext: ["mst", "shortest-path"]
  },

  // ==========================================
  // STAGE 4: Advanced Algorithms & DP (y: 1260 - 1640)
  // ==========================================
  {
    id: "graph-fund",
    title: "Graph Fundamentals",
    stage: 4,
    stageName: "Advanced Data Structures & Algorithms",
    difficulty: "Advanced",
    estimatedTime: "5 days",
    category: "graphs",
    href: "/graphs/graph-representation",
    x: 420,
    y: 1260,
    description: "Vertices and edges modeling real-world networks. Adjacency Matrix vs Adjacency List representations and trade-offs.",
    concepts: [
      "Directed vs Undirected Graphs",
      "Adjacency Matrix vs List",
      "Edge Weights & Degrees",
      "Connected Components"
    ],
    prerequisites: ["trees", "hashmap-set"],
    recommendedNext: ["graph-traversal"]
  },
  {
    id: "graph-traversal",
    title: "Graph BFS & DFS",
    stage: 4,
    stageName: "Advanced Data Structures & Algorithms",
    difficulty: "Advanced",
    estimatedTime: "6 days",
    category: "graphs",
    href: "/graphs/bfs-traversal",
    x: 420,
    y: 1350,
    description: "Exploring connected networks. Layered Breadth-First Search with a Queue and Depth-First Search with recursion and visited trackers.",
    concepts: [
      "Breadth-First Search (Queue)",
      "Depth-First Search (Call Stack)",
      "Cycle Detection in Directed Graphs",
      "Number of Islands / Grid Graphs"
    ],
    prerequisites: ["graph-fund", "queues", "recursion-fund"],
    recommendedNext: ["topological-sort", "shortest-path", "mst"]
  },
  {
    id: "topological-sort",
    title: "Topological Sorting",
    stage: 4,
    stageName: "Advanced Data Structures & Algorithms",
    difficulty: "Advanced",
    estimatedTime: "4 days",
    category: "graphs",
    href: "/graphs/topological-sorting",
    x: 260,
    y: 1440,
    description: "Linear ordering of vertices in Directed Acyclic Graphs (DAG). Kahn's BFS in-degree algorithm and DFS finish-time order.",
    concepts: [
      "Directed Acyclic Graph (DAG)",
      "Kahn's In-degree Algorithm",
      "Dependency Resolution (Build systems)",
      "Cycle Detection in Pre-requisites"
    ],
    prerequisites: ["graph-traversal"],
    recommendedNext: ["shortest-path"]
  },
  {
    id: "shortest-path",
    title: "Shortest Path (Dijkstra)",
    stage: 4,
    stageName: "Advanced Data Structures & Algorithms",
    difficulty: "Advanced",
    estimatedTime: "6 days",
    category: "graphs",
    href: "/graphs/dijkstras-algorithm",
    x: 420,
    y: 1440,
    description: "Finding shortest path in weighted graphs. Dijkstra's algorithm with Min-Heap, Bellman-Ford for negative cycles.",
    concepts: [
      "Dijkstra's Min-Priority Queue",
      "Edge Relaxation Math",
      "Non-negative Weight Invariant",
      "Bellman-Ford & Negative Cycles"
    ],
    prerequisites: ["graph-traversal", "heaps-pq"],
    recommendedNext: ["mst"]
  },
  {
    id: "mst",
    title: "Minimum Spanning Tree (MST)",
    stage: 4,
    stageName: "Advanced Data Structures & Algorithms",
    difficulty: "Advanced",
    estimatedTime: "5 days",
    category: "graphs",
    href: "/graphs/minimum-spanning-tree",
    x: 180,
    y: 1530,
    description: "Connecting all vertices with minimum total edge weight. Prim's greedy priority queue algorithm and Kruskal's algorithm.",
    concepts: [
      "Spanning Tree Cut Property",
      "Kruskal's Edge Sorting",
      "Prim's Growing Cut Algorithm",
      "Network Infrastructure Design"
    ],
    prerequisites: ["graph-traversal", "greedy", "heaps-pq"],
    recommendedNext: ["dsu"]
  },
  {
    id: "dsu",
    title: "Disjoint Set Union (Union-Find)",
    stage: 4,
    stageName: "Advanced Data Structures & Algorithms",
    difficulty: "Advanced",
    estimatedTime: "4 days",
    category: "graphs",
    href: "/graphs/minimum-spanning-tree",
    x: 180,
    y: 1620,
    description: "Near-constant time partition tracking. Find with Path Compression and Union by Rank/Size in O(α(n)) inverse Ackermann time.",
    concepts: [
      "Disjoint Sets Partitioning",
      "Path Compression Optimization",
      "Union by Rank / Size",
      "Kruskal's Algorithm Integration"
    ],
    prerequisites: ["trees", "mst"],
    recommendedNext: []
  },
  {
    id: "dp-intro",
    title: "Dynamic Programming Intro",
    stage: 4,
    stageName: "Advanced Data Structures & Algorithms",
    difficulty: "Advanced",
    estimatedTime: "5 days",
    category: "dynamic-programming",
    href: "/dynamic-programming/dp-introduction",
    x: 740,
    y: 1260,
    description: "Breaking complex optimization problems into overlapping subproblems. Top-down memoization vs bottom-up tabulation.",
    concepts: [
      "Overlapping Subproblems",
      "Optimal Substructure Property",
      "Top-Down Memoization (Cache)",
      "Bottom-Up Tabulation"
    ],
    prerequisites: ["recursion-patterns", "big-o"],
    recommendedNext: ["dp-1d-2d"]
  },
  {
    id: "dp-1d-2d",
    title: "1D & 2D Dynamic Programming",
    stage: 4,
    stageName: "Advanced Data Structures & Algorithms",
    difficulty: "Advanced",
    estimatedTime: "6 days",
    category: "dynamic-programming",
    href: "/dynamic-programming/climbing-stairs",
    x: 740,
    y: 1350,
    description: "State definitions, transitions, and memory space optimization from O(n) or O(n*m) down to O(1) or O(m) arrays.",
    concepts: [
      "State Definition & Transition",
      "Climbing Stairs & House Robber",
      "2D Grid Paths & Minimum Path Sum",
      "Space Optimization Rolling Variables"
    ],
    prerequisites: ["dp-intro", "arrays"],
    recommendedNext: ["dp-subsequences", "dp-trees"]
  },
  {
    id: "dp-subsequences",
    title: "DP on Subsequences & Knapsack",
    stage: 4,
    stageName: "Advanced Data Structures & Algorithms",
    difficulty: "Advanced",
    estimatedTime: "7 days",
    category: "dynamic-programming",
    href: "/dynamic-programming/knapsack-01",
    x: 640,
    y: 1440,
    description: "Classic optimization: 0/1 Knapsack, Coin Change, Longest Common Subsequence (LCS), and Longest Increasing Subsequence (LIS).",
    concepts: [
      "0/1 Knapsack Decision Tree",
      "Unbounded Knapsack & Coin Change",
      "Longest Common Subsequence (LCS)",
      "Longest Increasing Subsequence (LIS)"
    ],
    prerequisites: ["dp-1d-2d"],
    recommendedNext: []
  },
  {
    id: "dp-trees",
    title: "DP on Trees",
    stage: 4,
    stageName: "Advanced Data Structures & Algorithms",
    difficulty: "Advanced",
    estimatedTime: "6 days",
    category: "dynamic-programming",
    href: "/trees/tree-height-diameter",
    x: 840,
    y: 1440,
    description: "Computing optimal values on tree hierarchies using postorder traversal returns and root-re-rooting techniques.",
    concepts: [
      "Postorder Subtree DP",
      "Tree Diameter & Maximum Path Sum",
      "Re-rooting DP Technique",
      "Binary Lifting for LCA"
    ],
    prerequisites: ["dp-1d-2d", "trees", "graph-traversal"],
    recommendedNext: []
  },
  {
    id: "segment-trees",
    title: "Segment Trees & Fenwick Trees",
    stage: 4,
    stageName: "Advanced Data Structures & Algorithms",
    difficulty: "Advanced",
    estimatedTime: "7 days",
    category: "trees",
    href: "/trees/avl-trees",
    x: 940,
    y: 1260,
    description: "Binary tree structures supporting range queries and point/range updates in O(log n) time with Lazy Propagation.",
    concepts: [
      "Segment Tree Array Representation",
      "Range Sum / Min / Max in O(log n)",
      "Lazy Propagation for Range Updates",
      "Binary Indexed Tree (Fenwick)"
    ],
    prerequisites: ["trees", "binary-search-patterns"],
    recommendedNext: []
  }
];

// Directed Edges connecting nodes
export const ROADMAP_EDGES = [
  // Stage 1
  { from: "prog-basics", to: "variables-types", isRecommended: true },
  { from: "variables-types", to: "conditions-loops", isRecommended: true },
  { from: "conditions-loops", to: "functions", isRecommended: true },
  { from: "conditions-loops", to: "arrays-fund", isRecommended: false },
  { from: "functions", to: "recursion-fund", isRecommended: false },
  { from: "arrays-fund", to: "complexity-analysis", isRecommended: true },
  { from: "complexity-analysis", to: "big-o", isRecommended: true },

  // Stage 1 -> Stage 2
  { from: "arrays-fund", to: "arrays", isRecommended: true },
  { from: "big-o", to: "arrays", isRecommended: false },
  { from: "arrays", to: "strings", isRecommended: false },
  { from: "arrays", to: "searching", isRecommended: true },
  { from: "arrays", to: "sorting", isRecommended: false },
  { from: "arrays", to: "two-pointers", isRecommended: true },
  { from: "searching", to: "two-pointers", isRecommended: false },
  { from: "two-pointers", to: "sliding-window", isRecommended: false },
  { from: "arrays", to: "prefix-sum", isRecommended: false },
  { from: "functions", to: "linked-lists", isRecommended: false },
  { from: "arrays-fund", to: "linked-lists", isRecommended: true },
  { from: "linked-lists", to: "stacks", isRecommended: true },
  { from: "linked-lists", to: "queues", isRecommended: false },
  { from: "arrays", to: "hashing", isRecommended: true },
  { from: "hashing", to: "hashmap-set", isRecommended: true },
  { from: "prefix-sum", to: "hashmap-set", isRecommended: false },

  // Stage 2 -> Stage 3
  { from: "searching", to: "binary-search-patterns", isRecommended: true },
  { from: "linked-lists", to: "fast-slow-pointers", isRecommended: false },
  { from: "two-pointers", to: "fast-slow-pointers", isRecommended: false },
  { from: "stacks", to: "monotonic-stack", isRecommended: false },
  { from: "queues", to: "monotonic-queue", isRecommended: false },
  { from: "monotonic-stack", to: "monotonic-queue", isRecommended: false },
  { from: "recursion-fund", to: "recursion-patterns", isRecommended: true },
  { from: "recursion-patterns", to: "backtracking", isRecommended: false },
  { from: "recursion-fund", to: "trees", isRecommended: true },
  { from: "linked-lists", to: "trees", isRecommended: false },
  { from: "trees", to: "tree-traversals", isRecommended: true },
  { from: "trees", to: "bst", isRecommended: false },
  { from: "trees", to: "heaps-pq", isRecommended: false },
  { from: "sorting", to: "greedy", isRecommended: false },
  { from: "heaps-pq", to: "greedy", isRecommended: false },

  // Stage 3 -> Stage 4
  { from: "trees", to: "graph-fund", isRecommended: true },
  { from: "hashmap-set", to: "graph-fund", isRecommended: false },
  { from: "graph-fund", to: "graph-traversal", isRecommended: true },
  { from: "graph-traversal", to: "topological-sort", isRecommended: false },
  { from: "graph-traversal", to: "shortest-path", isRecommended: true },
  { from: "heaps-pq", to: "shortest-path", isRecommended: false },
  { from: "graph-traversal", to: "mst", isRecommended: false },
  { from: "greedy", to: "mst", isRecommended: false },
  { from: "mst", to: "dsu", isRecommended: false },
  { from: "recursion-patterns", to: "dp-intro", isRecommended: true },
  { from: "dp-intro", to: "dp-1d-2d", isRecommended: true },
  { from: "dp-1d-2d", to: "dp-subsequences", isRecommended: true },
  { from: "dp-1d-2d", to: "dp-trees", isRecommended: false },
  { from: "trees", to: "dp-trees", isRecommended: false },
  { from: "trees", to: "segment-trees", isRecommended: false },
  { from: "binary-search-patterns", to: "segment-trees", isRecommended: false }
];

// Calculate full prerequisite path for any target node
export function getPrerequisitePathToNode(targetId) {
  const nodeMap = new Map(ROADMAP_NODES.map((n) => [n.id, n]));
  const pathNodeIds = new Set([targetId]);
  const pathEdges = new Set();

  function traverseBack(currentId) {
    const node = nodeMap.get(currentId);
    if (!node || !node.prerequisites) return;

    for (const prereqId of node.prerequisites) {
      pathNodeIds.add(prereqId);
      pathEdges.add(`${prereqId}->${currentId}`);
      traverseBack(prereqId);
    }
  }

  traverseBack(targetId);
  return { nodeIds: Array.from(pathNodeIds), edgeKeys: Array.from(pathEdges) };
}

// Compute dynamic recommended next topics based on completed IDs
export function getNextRecommendedNodes(completedIdsSet) {
  // If user completed nothing, start node is recommended
  if (completedIdsSet.size === 0) {
    return ["prog-basics"];
  }

  const recommended = [];
  for (const node of ROADMAP_NODES) {
    if (completedIdsSet.has(node.id)) continue;

    // Check if all prerequisites are fulfilled
    const allPrereqsDone =
      node.prerequisites.length === 0 ||
      node.prerequisites.every((pid) => completedIdsSet.has(pid));

    if (allPrereqsDone) {
      recommended.push(node.id);
    }
  }

  return recommended.length > 0 ? recommended : ["prog-basics"];
}
