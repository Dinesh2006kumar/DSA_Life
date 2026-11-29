export const DSA_TOPICS = [
  {
    id: "foundations",
    number: "01",
    title: "DSA Foundations",
    slug: "foundations",
    icon: "Compass",
    accentColor: "#E87945",
    colorName: "terracotta",
    accentBg: "bg-terracotta-50 dark:bg-terracotta-900/20",
    accentText: "text-terracotta-600 dark:text-terracotta-400",
    accentBorder: "border-terracotta-200 dark:border-terracotta-800",
    badgeBg: "bg-[#FDF7F4] dark:bg-[#38281F] text-[#E87945] border-[#F4DACB] dark:border-[#5C321C]",
    description: "Core principles of computational efficiency, asymptotic analysis, and foundational problem-solving strategies.",
    totalAlgorithms: 6,
    subtopics: [
      {
        id: "intro-dsa",
        title: "Introduction to DSA",
        slug: "intro-dsa",
        description: "What are data structures and algorithms, why efficiency matters, and how they power modern software."
      },
      {
        id: "time-complexity",
        title: "Time Complexity",
        slug: "time-complexity",
        description: "Counting operations, understanding best, worst, and average runtime bounds."
      },
      {
        id: "space-complexity",
        title: "Space Complexity",
        slug: "space-complexity",
        description: "Auxiliary memory versus input memory, recursive call stack overhead."
      },
      {
        id: "big-o-notation",
        title: "Big O Notation",
        slug: "big-o-notation",
        description: "Formal asymptotic bounds: O, Ω, and Θ notation, comparing growth rates from O(1) to O(2^n)."
      },
      {
        id: "recursion-basics",
        title: "Recursion Basics",
        slug: "recursion-basics",
        description: "Mathematical induction, base cases, recurrence relations, and the call stack."
      },
      {
        id: "iteration-vs-recursion",
        title: "Iteration vs Recursion",
        slug: "iteration-vs-recursion",
        description: "Trade-offs between iterative loops and recursive calls, stack overflows, and tail call optimization."
      }
    ]
  },
  {
    id: "arrays",
    number: "02",
    title: "Arrays",
    slug: "arrays",
    icon: "LayoutGrid",
    accentColor: "#E87945",
    colorName: "terracotta",
    accentBg: "bg-terracotta-50 dark:bg-terracotta-900/20",
    accentText: "text-terracotta-600 dark:text-terracotta-400",
    accentBorder: "border-terracotta-200 dark:border-terracotta-800",
    badgeBg: "bg-[#FDF7F4] dark:bg-[#38281F] text-[#E87945] border-[#F4DACB] dark:border-[#5C321C]",
    description: "Contiguous memory structures, multi-dimensional grids, searching, sorting, and two-pointer paradigms.",
    totalAlgorithms: 20,
    subtopics: [
      {
        id: "linear-search",
        title: "Linear Search",
        slug: "linear-search",
        category: "Searching",
        description: "Sequential search checking every element from left to right."
      },
      {
        id: "binary-search",
        title: "Binary Search",
        slug: "binary-search",
        category: "Searching",
        description: "Divide-and-conquer search on sorted arrays in logarithmic time."
      },
      {
        id: "bubble-sort",
        title: "Bubble Sort",
        slug: "bubble-sort",
        category: "Sorting",
        description: "Repeatedly swapping adjacent elements if they are in the wrong order."
      },
      {
        id: "selection-sort",
        title: "Selection Sort",
        slug: "selection-sort",
        category: "Sorting",
        description: "Finding the minimum element in unsorted portion and placing at the beginning."
      },
      {
        id: "insertion-sort",
        title: "Insertion Sort",
        slug: "insertion-sort",
        category: "Sorting",
        description: "Building the sorted array one element at a time by shifting elements."
      },
      {
        id: "merge-sort",
        title: "Merge Sort",
        slug: "merge-sort",
        category: "Sorting",
        description: "Divide and conquer algorithm splitting arrays and merging sorted halves in O(n log n)."
      },
      {
        id: "quick-sort",
        title: "Quick Sort",
        slug: "quick-sort",
        category: "Sorting",
        description: "In-place partitioning around a pivot element achieving O(n log n) average time."
      },
      {
        id: "heap-sort",
        title: "Heap Sort",
        slug: "heap-sort",
        category: "Sorting",
        description: "Comparison-based sorting utilizing a binary heap data structure."
      },
      {
        id: "two-pointers",
        title: "Two Pointers Technique",
        slug: "two-pointers",
        category: "Techniques",
        description: "Using converging or parallel pointers to solve array problems in linear time."
      },
      {
        id: "sliding-window",
        title: "Sliding Window",
        slug: "sliding-window",
        category: "Techniques",
        description: "Maintaining a subsegment window over sequential data to compute optimal ranges."
      },
      {
        id: "kadanes-algorithm",
        title: "Kadane's Algorithm",
        slug: "kadanes-algorithm",
        category: "Techniques",
        description: "Finding the maximum subarray sum in a single pass in O(n) time."
      },
      {
        id: "dutch-national-flag",
        title: "Dutch National Flag",
        slug: "dutch-national-flag",
        category: "Techniques",
        description: "Three-way partitioning to sort arrays of 0s, 1s, and 2s in linear time."
      }
    ]
  },
  {
    id: "strings",
    number: "03",
    title: "Strings",
    slug: "strings",
    icon: "Type",
    accentColor: "#EBC1C5",
    colorName: "dusty",
    accentBg: "bg-[#FDF3F4] dark:bg-[#3A2427]",
    accentText: "text-[#BD7A82] dark:text-[#EBC1C5]",
    accentBorder: "border-[#F5D5D9] dark:border-[#5A3338]",
    badgeBg: "bg-[#FDF3F4] dark:bg-[#3A2427] text-[#9E4B55] dark:text-[#EBC1C5] border-[#F5D5D9] dark:border-[#5A3338]",
    description: "Character sequences, pattern matching, palindrome validation, anagram detection, and substring algorithms.",
    totalAlgorithms: 10,
    subtopics: [
      { id: "string-traversal", title: "String Traversal & Reversal", slug: "string-traversal" },
      { id: "palindrome-checking", title: "Palindrome Checking", slug: "palindrome-checking" },
      { id: "anagram-checking", title: "Anagram Checking", slug: "anagram-checking" },
      { id: "kmp-algorithm", title: "KMP Algorithm", slug: "kmp-algorithm" },
      { id: "rabin-karp", title: "Rabin-Karp Algorithm", slug: "rabin-karp" },
      { id: "longest-common-prefix", title: "Longest Common Prefix", slug: "longest-common-prefix" }
    ]
  },
  {
    id: "linked-lists",
    number: "04",
    title: "Linked Lists",
    slug: "linked-lists",
    icon: "Link2",
    accentColor: "#B5CBA5",
    colorName: "sage",
    accentBg: "bg-[#F4F8F1] dark:bg-[#25331E]",
    accentText: "text-[#5B754A] dark:text-[#B5CBA5]",
    accentBorder: "border-[#D9E6D1] dark:border-[#3E5232]",
    badgeBg: "bg-[#F4F8F1] dark:bg-[#25331E] text-[#476038] dark:text-[#B5CBA5] border-[#D9E6D1] dark:border-[#3E5232]",
    description: "Linear nodes connected via explicit pointer references, dynamic sizing, cycle detection, and list reversal.",
    totalAlgorithms: 10,
    subtopics: [
      { id: "singly-linked-list", title: "Singly Linked List", slug: "singly-linked-list" },
      { id: "doubly-linked-list", title: "Doubly Linked List", slug: "doubly-linked-list" },
      { id: "circular-linked-list", title: "Circular Linked List", slug: "circular-linked-list" },
      { id: "linked-list-reversal", title: "Linked List Reversal", slug: "linked-list-reversal" },
      { id: "cycle-detection", title: "Floyd's Cycle Detection", slug: "cycle-detection" },
      { id: "merge-sorted-lists", title: "Merge Two Sorted Lists", slug: "merge-sorted-lists" }
    ]
  },
  {
    id: "stacks",
    number: "05",
    title: "Stacks",
    slug: "stacks",
    icon: "Layers",
    accentColor: "#B8CBE0",
    colorName: "powder",
    accentBg: "bg-[#F2F6FA] dark:bg-[#202E3D]",
    accentText: "text-[#506B89] dark:text-[#B8CBE0]",
    accentBorder: "border-[#D5E1EE] dark:border-[#34475D]",
    badgeBg: "bg-[#F2F6FA] dark:bg-[#202E3D] text-[#3A526E] dark:text-[#B8CBE0] border-[#D5E1EE] dark:border-[#34475D]",
    description: "LIFO (Last-In-First-Out) structures, function call tracking, expression parsing, and monotonic stacks.",
    totalAlgorithms: 7,
    subtopics: [
      { id: "stack-implementation", title: "Stack Implementation", slug: "stack-implementation" },
      { id: "balanced-parentheses", title: "Balanced Parentheses", slug: "balanced-parentheses" },
      { id: "next-greater-element", title: "Next Greater Element", slug: "next-greater-element" },
      { id: "monotonic-stack", title: "Monotonic Stack", slug: "monotonic-stack" }
    ]
  },
  {
    id: "queues",
    number: "06",
    title: "Queues",
    slug: "queues",
    icon: "ListOrdered",
    accentColor: "#B5CBA5",
    colorName: "sage",
    accentBg: "bg-[#F4F8F1] dark:bg-[#25331E]",
    accentText: "text-[#5B754A] dark:text-[#B5CBA5]",
    accentBorder: "border-[#D9E6D1] dark:border-[#3E5232]",
    badgeBg: "bg-[#F4F8F1] dark:bg-[#25331E] text-[#476038] dark:text-[#B5CBA5] border-[#D9E6D1] dark:border-[#3E5232]",
    description: "FIFO (First-In-First-Out) collections, breadth-first scheduling, circular buffers, and priority queues.",
    totalAlgorithms: 5,
    subtopics: [
      { id: "queue-implementation", title: "Queue Implementation", slug: "queue-implementation" },
      { id: "circular-queue", title: "Circular Queue", slug: "circular-queue" },
      { id: "priority-queue", title: "Priority Queue", slug: "priority-queue" },
      { id: "deque", title: "Double-Ended Queue (Deque)", slug: "deque" }
    ]
  },
  {
    id: "hashing",
    number: "07",
    title: "Hashing",
    slug: "hashing",
    icon: "Hash",
    accentColor: "#E87945",
    colorName: "terracotta",
    accentBg: "bg-terracotta-50 dark:bg-terracotta-900/20",
    accentText: "text-terracotta-600 dark:text-terracotta-400",
    accentBorder: "border-terracotta-200 dark:border-terracotta-800",
    badgeBg: "bg-[#FDF7F4] dark:bg-[#38281F] text-[#E87945] border-[#F4DACB] dark:border-[#5C321C]",
    description: "Constant-time key-value mapping, hash functions, collision resolution strategies, and frequency tracking.",
    totalAlgorithms: 7,
    subtopics: [
      { id: "hash-tables", title: "Hash Table Mechanics", slug: "hash-tables" },
      { id: "collision-handling", title: "Collision Handling (Chaining & Open Addressing)", slug: "collision-handling" },
      { id: "two-sum", title: "Two Sum Pattern", slug: "two-sum" },
      { id: "subarray-sum-zero", title: "Subarray Sum Equals K", slug: "subarray-sum-zero" }
    ]
  },
  {
    id: "trees",
    number: "08",
    title: "Trees",
    slug: "trees",
    icon: "GitFork",
    accentColor: "#B5CBA5",
    colorName: "sage",
    accentBg: "bg-[#F4F8F1] dark:bg-[#25331E]",
    accentText: "text-[#5B754A] dark:text-[#B5CBA5]",
    accentBorder: "border-[#D9E6D1] dark:border-[#3E5232]",
    badgeBg: "bg-[#F4F8F1] dark:bg-[#25331E] text-[#476038] dark:text-[#B5CBA5] border-[#D9E6D1] dark:border-[#3E5232]",
    description: "Hierarchical non-linear structures, Binary Search Trees, traversal orders, and self-balancing trees.",
    totalAlgorithms: 11,
    subtopics: [
      { id: "binary-tree-traversals", title: "Tree Traversals (Inorder, Preorder, Postorder, Level)", slug: "binary-tree-traversals" },
      { id: "binary-search-tree", title: "Binary Search Tree (BST)", slug: "binary-search-tree" },
      { id: "tree-height-diameter", title: "Height & Diameter of Tree", slug: "tree-height-diameter" },
      { id: "lowest-common-ancestor", title: "Lowest Common Ancestor (LCA)", slug: "lowest-common-ancestor" },
      { id: "avl-trees", title: "Self-Balancing AVL Trees", slug: "avl-trees" }
    ]
  },
  {
    id: "graphs",
    number: "09",
    title: "Graphs",
    slug: "graphs",
    icon: "Network",
    accentColor: "#B8CBE0",
    colorName: "powder",
    accentBg: "bg-[#F2F6FA] dark:bg-[#202E3D]",
    accentText: "text-[#506B89] dark:text-[#B8CBE0]",
    accentBorder: "border-[#D5E1EE] dark:border-[#34475D]",
    badgeBg: "bg-[#F2F6FA] dark:bg-[#202E3D] text-[#3A526E] dark:text-[#B8CBE0] border-[#D5E1EE] dark:border-[#34475D]",
    description: "Networks of vertices and edges, BFS/DFS explorations, shortest paths, and topological orderings.",
    totalAlgorithms: 13,
    subtopics: [
      { id: "graph-representation", title: "Graph Representation (Matrix vs List)", slug: "graph-representation" },
      { id: "bfs-traversal", title: "Breadth-First Search (BFS)", slug: "bfs-traversal" },
      { id: "dfs-traversal", title: "Depth-First Search (DFS)", slug: "dfs-traversal" },
      { id: "dijkstras-algorithm", title: "Dijkstra's Shortest Path", slug: "dijkstras-algorithm" },
      { id: "topological-sorting", title: "Topological Sort (Kahn's Algorithm)", slug: "topological-sorting" },
      { id: "minimum-spanning-tree", title: "Prim's & Kruskal's MST", slug: "minimum-spanning-tree" }
    ]
  },
  {
    id: "recursion-backtracking",
    number: "10",
    title: "Recursion & Backtracking",
    slug: "recursion-backtracking",
    icon: "RotateCcw",
    accentColor: "#EBC1C5",
    colorName: "dusty",
    accentBg: "bg-[#FDF3F4] dark:bg-[#3A2427]",
    accentText: "text-[#BD7A82] dark:text-[#EBC1C5]",
    accentBorder: "border-[#F5D5D9] dark:border-[#5A3338]",
    badgeBg: "bg-[#FDF3F4] dark:bg-[#3A2427] text-[#9E4B55] dark:text-[#EBC1C5] border-[#F5D5D9] dark:border-[#5A3338]",
    description: "Exploring combinatorial state spaces, search pruning, constraint satisfaction, and subsets.",
    totalAlgorithms: 10,
    subtopics: [
      { id: "subsets-power-set", title: "Subsets & Power Set Generation", slug: "subsets-power-set" },
      { id: "permutations", title: "Permutations of Arrays", slug: "permutations" },
      { id: "n-queens", title: "N-Queens Puzzle", slug: "n-queens" },
      { id: "sudoku-solver", title: "Sudoku Solver", slug: "sudoku-solver" }
    ]
  },
  {
    id: "greedy",
    number: "11",
    title: "Greedy Algorithms",
    slug: "greedy",
    icon: "Zap",
    accentColor: "#E87945",
    colorName: "terracotta",
    accentBg: "bg-terracotta-50 dark:bg-terracotta-900/20",
    accentText: "text-terracotta-600 dark:text-terracotta-400",
    accentBorder: "border-terracotta-200 dark:border-terracotta-800",
    badgeBg: "bg-[#FDF7F4] dark:bg-[#38281F] text-[#E87945] border-[#F4DACB] dark:border-[#5C321C]",
    description: "Making locally optimal choices at each stage with the goal of reaching global optimality.",
    totalAlgorithms: 7,
    subtopics: [
      { id: "activity-selection", title: "Activity Selection Problem", slug: "activity-selection" },
      { id: "fractional-knapsack", title: "Fractional Knapsack", slug: "fractional-knapsack" },
      { id: "jump-game", title: "Jump Game", slug: "jump-game" },
      { id: "huffman-coding", title: "Huffman Coding", slug: "huffman-coding" }
    ]
  },
  {
    id: "dynamic-programming",
    number: "12",
    title: "Dynamic Programming",
    slug: "dynamic-programming",
    icon: "Cpu",
    accentColor: "#B5CBA5",
    colorName: "sage",
    accentBg: "bg-[#F4F8F1] dark:bg-[#25331E]",
    accentText: "text-[#5B754A] dark:text-[#B5CBA5]",
    accentBorder: "border-[#D9E6D1] dark:border-[#3E5232]",
    badgeBg: "bg-[#F4F8F1] dark:bg-[#25331E] text-[#476038] dark:text-[#B5CBA5] border-[#D9E6D1] dark:border-[#3E5232]",
    description: "Breaking complex optimization problems into overlapping subproblems with memoization and tabulation.",
    totalAlgorithms: 14,
    subtopics: [
      { id: "dp-introduction", title: "Memoization vs Tabulation", slug: "dp-introduction" },
      { id: "climbing-stairs", title: "Climbing Stairs (Fibonacci DP)", slug: "climbing-stairs" },
      { id: "knapsack-01", title: "0/1 Knapsack Problem", slug: "knapsack-01" },
      { id: "longest-common-subsequence", title: "Longest Common Subsequence (LCS)", slug: "longest-common-subsequence" },
      { id: "longest-increasing-subsequence", title: "Longest Increasing Subsequence (LIS)", slug: "longest-increasing-subsequence" },
      { id: "coin-change", title: "Coin Change Problem", slug: "coin-change" }
    ]
  }
];

export const TOTAL_STATS = {
  topicsCount: DSA_TOPICS.length,
  algorithmsCount: 112,
  visualizersCount: 16,
  practiceProblemsCount: 42
};
