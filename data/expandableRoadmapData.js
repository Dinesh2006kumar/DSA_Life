// Expandable Tree Roadmap Data - 15 Main DSA Topics in Logical Learning Order

export const EXPANDABLE_ROADMAP_TOPICS = [
  {
    id: "foundations",
    order: 1,
    title: "DSA Foundations",
    shortTitle: "Foundations",
    slug: "foundations",
    isStart: true,
    estimatedTime: "1-2 weeks",
    prerequisites: [],
    prereqLabels: ["None (Absolute Beginner Starting Point)"],
    description: "Computational foundations, asymptotic analysis, memory layout, Big O notation, and recursion basics.",
    icon: "Compass",
    accentColor: "#898AC4", // Deep Lavender
    subtopics: [
      {
        id: "intro-dsa",
        title: "Introduction to DSA",
        order: 1,
        slug: "intro-dsa",
        href: "/foundations/intro-dsa",
        description: "What are data structures and algorithms, why efficiency matters, and how they power modern software.",
        hasVisualizer: false,
        estimatedMinutes: 25,
        difficulty: "Easy"
      },
      {
        id: "time-complexity",
        title: "Time Complexity",
        order: 2,
        slug: "time-complexity",
        href: "/foundations/time-complexity",
        description: "Counting operations, understanding best, worst, and average runtime bounds.",
        hasVisualizer: false,
        estimatedMinutes: 35,
        difficulty: "Easy"
      },
      {
        id: "space-complexity",
        title: "Space Complexity",
        order: 3,
        slug: "space-complexity",
        href: "/foundations/space-complexity",
        description: "Auxiliary memory versus input memory, and call stack overhead in recursive functions.",
        hasVisualizer: false,
        estimatedMinutes: 30,
        difficulty: "Easy"
      },
      {
        id: "big-o-notation",
        title: "Big O Notation",
        order: 4,
        slug: "big-o-notation",
        href: "/foundations/big-o-notation",
        description: "Formal asymptotic bounds: O, Ω, and Θ notation, comparing growth rates from O(1) to O(2^n).",
        hasVisualizer: false,
        estimatedMinutes: 40,
        difficulty: "Easy"
      },
      {
        id: "recursion-basics",
        title: "Recursion Fundamentals",
        order: 5,
        slug: "recursion-basics",
        href: "/recursion/recursion-basics",
        description: "Mathematical induction, base cases, recurrence relations, and call stack frames.",
        hasVisualizer: true,
        estimatedMinutes: 45,
        difficulty: "Medium"
      },
      {
        id: "iteration-vs-recursion",
        title: "Iteration vs Recursion",
        order: 6,
        slug: "iteration-vs-recursion",
        href: "/recursion/iteration-vs-recursion",
        description: "Trade-offs between iterative loops and recursive calls, stack overflows, and tail call optimization.",
        hasVisualizer: false,
        estimatedMinutes: 25,
        difficulty: "Easy"
      }
    ]
  },
  {
    id: "arrays",
    order: 2,
    title: "Arrays",
    shortTitle: "Arrays",
    slug: "arrays",
    isStart: false,
    estimatedTime: "2-3 weeks",
    prerequisites: ["foundations"],
    prereqLabels: ["DSA Foundations", "Big O Notation"],
    description: "Contiguous memory layout, indexed access, two-pointer paradigms, sliding window, and prefix sums.",
    icon: "LayoutGrid",
    accentColor: "#A2AADB", // Medium Lavender
    subtopics: [
      {
        id: "array-basics",
        title: "Array Basics & Memory Model",
        order: 1,
        slug: "array-basics",
        href: "/arrays/array-basics",
        description: "Contiguous allocation, direct index arithmetic, and static vs dynamic resizing.",
        hasVisualizer: true,
        estimatedMinutes: 20,
        difficulty: "Easy"
      },
      {
        id: "array-traversal",
        title: "Array Traversal",
        order: 2,
        slug: "array-traversal",
        href: "/arrays/array-traversal",
        description: "Linear scans, multi-pointer traversal, and boundary checks.",
        hasVisualizer: true,
        estimatedMinutes: 20,
        difficulty: "Easy"
      },
      {
        id: "array-insert-delete",
        title: "Insertion and Deletion",
        order: 3,
        slug: "array-insert-delete",
        href: "/arrays/array-insert-delete",
        description: "Element shifting costs, amortized O(1) dynamic array capacity doubling.",
        hasVisualizer: true,
        estimatedMinutes: 30,
        difficulty: "Easy"
      },
      {
        id: "two-pointers",
        title: "Two Pointers Technique",
        order: 4,
        slug: "two-pointers",
        href: "/arrays/two-pointers",
        description: "Converging left/right pointers to solve pair sum, reversal, and trapping rain water in O(n).",
        hasVisualizer: true,
        estimatedMinutes: 45,
        difficulty: "Medium"
      },
      {
        id: "sliding-window",
        title: "Sliding Window",
        order: 5,
        slug: "sliding-window",
        href: "/arrays/sliding-window",
        description: "Fixed and dynamic contiguous subarray window optimization for max sum and longest substring.",
        hasVisualizer: true,
        estimatedMinutes: 50,
        difficulty: "Medium"
      },
      {
        id: "prefix-sum",
        title: "Prefix Sum",
        order: 6,
        slug: "prefix-sum",
        href: "/arrays/prefix-sum",
        description: "Preprocessing running sums for O(1) range sum queries and 2D submatrix computations.",
        hasVisualizer: true,
        estimatedMinutes: 35,
        difficulty: "Medium"
      },
      {
        id: "kadanes-algorithm",
        title: "Kadane's Algorithm",
        order: 7,
        slug: "kadanes-algorithm",
        href: "/arrays/kadanes-algorithm",
        description: "Maximum subarray sum in single O(n) pass by discarding negative running sums.",
        hasVisualizer: true,
        estimatedMinutes: 35,
        difficulty: "Medium"
      },
      {
        id: "dutch-national-flag",
        title: "Dutch National Flag",
        order: 8,
        slug: "dutch-national-flag",
        href: "/arrays/dutch-national-flag",
        description: "Three-way partitioning in a single pass using low, mid, and high pointers.",
        hasVisualizer: true,
        estimatedMinutes: 40,
        difficulty: "Medium"
      }
    ]
  },
  {
    id: "strings",
    order: 3,
    title: "Strings",
    shortTitle: "Strings",
    slug: "strings",
    isStart: false,
    estimatedTime: "1-2 weeks",
    prerequisites: ["arrays"],
    prereqLabels: ["Array Indexing", "Character Sequences"],
    description: "Character sequences, ASCII/Unicode representation, palindrome checks, anagrams, and string matching.",
    icon: "Type",
    accentColor: "#898AC4",
    subtopics: [
      {
        id: "string-traversal",
        title: "String Traversal & Invariants",
        order: 1,
        slug: "string-traversal",
        href: "/strings/string-traversal",
        description: "Immutability in Java, StringBuilder memory allocation, and linear scans.",
        hasVisualizer: true,
        estimatedMinutes: 20,
        difficulty: "Easy"
      },
      {
        id: "palindrome-checking",
        title: "Palindrome Checking",
        order: 2,
        slug: "palindrome-checking",
        href: "/strings/palindrome-checking",
        description: "Two-pointer validation ignoring non-alphanumeric characters in O(n) time.",
        hasVisualizer: true,
        estimatedMinutes: 25,
        difficulty: "Easy"
      },
      {
        id: "anagram-checking",
        title: "Anagram Checking",
        order: 3,
        slug: "anagram-checking",
        href: "/strings/anagram-checking",
        description: "Frequency bucket arrays and HashMap matching to check character equality.",
        hasVisualizer: true,
        estimatedMinutes: 30,
        difficulty: "Easy"
      },
      {
        id: "anagram-checking",
        title: "Anagram & Frequency Counting",
        order: 4,
        slug: "anagram-checking",
        href: "/strings/anagram-checking",
        description: "Fixed 26-element array buckets for optimal constant-space frequency analysis.",
        hasVisualizer: true,
        estimatedMinutes: 25,
        difficulty: "Easy"
      },
      {
        id: "longest-common-prefix",
        title: "Longest Common Prefix",
        order: 5,
        slug: "longest-common-prefix",
        href: "/strings/longest-common-prefix",
        description: "Horizontal scanning and divide-and-conquer to find matching prefix across words.",
        hasVisualizer: true,
        estimatedMinutes: 35,
        difficulty: "Easy"
      },
      {
        id: "kmp-algorithm",
        title: "KMP Algorithm (LPS Array)",
        order: 6,
        slug: "kmp-algorithm",
        href: "/strings/kmp-algorithm",
        description: "Knuth-Morris-Pratt linear O(n+m) pattern searching using the Longest Proper Prefix which is also Suffix array.",
        hasVisualizer: true,
        estimatedMinutes: 60,
        difficulty: "Hard"
      },
      {
        id: "rabin-karp",
        title: "Rabin-Karp Rolling Hash",
        order: 7,
        slug: "rabin-karp",
        href: "/strings/rabin-karp",
        description: "Rolling-hash string matching in O(n+m) average time.",
        hasVisualizer: false,
        estimatedMinutes: 40,
        difficulty: "Medium"
      }
    ]
  },
  {
    id: "searching",
    order: 4,
    title: "Searching",
    shortTitle: "Searching",
    slug: "searching",
    isStart: false,
    estimatedTime: "1-2 weeks",
    prerequisites: ["arrays"],
    prereqLabels: ["Arrays Fundamentals"],
    description: "Linear search, binary search mechanics, bounds, rotated arrays, and binary search on monotonic answer spaces.",
    icon: "Search",
    accentColor: "#A2AADB",
    subtopics: [
      {
        id: "linear-search",
        title: "Linear Search",
        order: 1,
        slug: "linear-search",
        href: "/searching/linear-search",
        description: "Sequential search checking every element from left to right in O(n) time.",
        hasVisualizer: true,
        estimatedMinutes: 20,
        difficulty: "Easy"
      },
      {
        id: "binary-search",
        title: "Binary Search",
        order: 2,
        slug: "binary-search",
        href: "/searching/binary-search",
        description: "Divide-and-conquer halving search space on sorted sequences in O(log n) time.",
        hasVisualizer: true,
        estimatedMinutes: 45,
        difficulty: "Easy"
      },
      {
        id: "lower-upper-bound",
        title: "Lower Bound and Upper Bound",
        order: 3,
        slug: "lower-upper-bound",
        href: "/searching/lower-upper-bound",
        description: "Finding the first index >= target (lower) and first index > target (upper) via binary search.",
        hasVisualizer: true,
        estimatedMinutes: 40,
        difficulty: "Medium"
      },
      {
        id: "binary-search-answer",
        title: "Binary Search on Answer Space",
        order: 4,
        slug: "binary-search-answer",
        href: "/searching/binary-search-answer",
        description: "Searching continuous or monotonic answer ranges for optimization problems (e.g., Koko eating bananas).",
        hasVisualizer: true,
        estimatedMinutes: 55,
        difficulty: "Medium"
      }
    ]
  },
  {
    id: "sorting",
    order: 5,
    title: "Sorting",
    shortTitle: "Sorting",
    slug: "sorting",
    isStart: false,
    estimatedTime: "2 weeks",
    prerequisites: ["arrays", "recursion"],
    prereqLabels: ["Arrays", "Recursion Fundamentals"],
    description: "Comparison and non-comparison sorting: quadratic baseline sorts, O(n log n) divide-and-conquer, and heap sort.",
    icon: "ArrowUpDown",
    accentColor: "#898AC4",
    subtopics: [
      {
        id: "bubble-sort",
        title: "Bubble Sort",
        order: 1,
        slug: "bubble-sort",
        href: "/sorting/bubble-sort",
        description: "Repeatedly swapping adjacent out-of-order elements with early stopping flag.",
        hasVisualizer: true,
        estimatedMinutes: 25,
        difficulty: "Easy"
      },
      {
        id: "selection-sort",
        title: "Selection Sort",
        order: 2,
        slug: "selection-sort",
        href: "/sorting/selection-sort",
        description: "Finding the minimum unsorted item and placing it at the front in each pass.",
        hasVisualizer: true,
        estimatedMinutes: 25,
        difficulty: "Easy"
      },
      {
        id: "insertion-sort",
        title: "Insertion Sort",
        order: 3,
        slug: "insertion-sort",
        href: "/sorting/insertion-sort",
        description: "Building sorted prefix incrementally; optimal O(n) for nearly sorted inputs.",
        hasVisualizer: true,
        estimatedMinutes: 30,
        difficulty: "Easy"
      },
      {
        id: "merge-sort",
        title: "Merge Sort",
        order: 4,
        slug: "merge-sort",
        href: "/sorting/merge-sort",
        description: "Stable divide-and-conquer splitting and merging in guaranteed O(n log n) time.",
        hasVisualizer: true,
        estimatedMinutes: 50,
        difficulty: "Medium"
      },
      {
        id: "quick-sort",
        title: "Quick Sort",
        order: 5,
        slug: "quick-sort",
        href: "/sorting/quick-sort",
        description: "In-place partitioning around a pivot with O(n log n) average runtime.",
        hasVisualizer: true,
        estimatedMinutes: 55,
        difficulty: "Medium"
      },
      {
        id: "heap-sort",
        title: "Heap Sort",
        order: 6,
        slug: "heap-sort",
        href: "/sorting/heap-sort",
        description: "In-place O(n log n) sort using max-heap construction and root extraction.",
        hasVisualizer: true,
        estimatedMinutes: 50,
        difficulty: "Medium"
      }
    ]
  },
  {
    id: "linked-lists",
    order: 6,
    title: "Linked Lists",
    shortTitle: "Linked Lists",
    slug: "linked-lists",
    isStart: false,
    estimatedTime: "2 weeks",
    prerequisites: ["foundations", "arrays"],
    prereqLabels: ["Java Object References", "Basic Iteration"],
    description: "Dynamic node chains connected via Java object references (`node.next`), reversal, and cycle detection.",
    icon: "Link2",
    accentColor: "#A2AADB",
    subtopics: [
      {
        id: "singly-linked-list",
        title: "Singly Linked List Traversal & Mutation",
        order: 1,
        slug: "singly-linked-list",
        href: "/linked-lists/singly-linked-list",
        description: "Dynamic nodes with value and next references; head and tail insertions.",
        hasVisualizer: true,
        estimatedMinutes: 35,
        difficulty: "Easy"
      },
      {
        id: "doubly-linked-list",
        title: "Doubly Linked List",
        order: 2,
        slug: "doubly-linked-list",
        href: "/linked-lists/doubly-linked-list",
        description: "Bidirectional pointers (prev and next) enabling O(1) removals given node pointer.",
        hasVisualizer: true,
        estimatedMinutes: 35,
        difficulty: "Medium"
      },
      {
        id: "linked-list-reversal",
        title: "Linked List Reversal",
        order: 3,
        slug: "linked-list-reversal",
        href: "/linked-lists/linked-list-reversal",
        description: "Iterative 3-pointer manipulation (prev, curr, next) and recursive reversal.",
        hasVisualizer: true,
        estimatedMinutes: 40,
        difficulty: "Medium"
      },
      {
        id: "middle-linked-list",
        title: "Middle of Linked List",
        order: 4,
        slug: "middle-linked-list",
        href: "/linked-lists/middle-linked-list",
        description: "Fast and slow pointer traversal finding middle in a single pass without length precomputation.",
        hasVisualizer: true,
        estimatedMinutes: 30,
        difficulty: "Easy"
      },
      {
        id: "cycle-detection",
        title: "Fast and Slow Pointers (Cycle Detection)",
        order: 5,
        slug: "cycle-detection",
        href: "/linked-lists/cycle-detection",
        description: "Floyd's Tortoise and Hare algorithm for detecting cycles and finding cycle start.",
        hasVisualizer: true,
        estimatedMinutes: 45,
        difficulty: "Medium"
      },
      {
        id: "merge-sorted-lists",
        title: "Merge Two Sorted Lists",
        order: 6,
        slug: "merge-sorted-lists",
        href: "/linked-lists/merge-sorted-lists",
        description: "Splice nodes in-place using dummy head pointer in O(n+m) time.",
        hasVisualizer: true,
        estimatedMinutes: 35,
        difficulty: "Easy"
      },
      {
        id: "circular-linked-list",
        title: "Circular Linked List",
        order: 7,
        slug: "circular-linked-list",
        href: "/linked-lists/circular-linked-list",
        description: "Ring topologies where the tail node references the head.",
        hasVisualizer: false,
        estimatedMinutes: 25,
        difficulty: "Easy"
      }
    ]
  },
  {
    id: "stacks",
    order: 7,
    title: "Stacks",
    shortTitle: "Stacks",
    slug: "stacks",
    isStart: false,
    estimatedTime: "1-2 weeks",
    prerequisites: ["arrays", "linked-lists"],
    prereqLabels: ["Arrays or Linked Lists"],
    description: "LIFO (Last-In-First-Out) operations, expression evaluation, parenthesis validation, and monotonic stacks.",
    icon: "Layers",
    accentColor: "#898AC4",
    subtopics: [
      {
        id: "stack-implementation",
        title: "Stack Push, Pop and Peek",
        order: 1,
        slug: "stack-implementation",
        href: "/stacks/stack-implementation",
        description: "Array and linked list backing for constant time O(1) top access and mutation.",
        hasVisualizer: true,
        estimatedMinutes: 25,
        difficulty: "Easy"
      },
      {
        id: "balanced-parentheses",
        title: "Balanced Parentheses",
        order: 2,
        slug: "balanced-parentheses",
        href: "/stacks/balanced-parentheses",
        description: "Validating matching brackets () [] {} using stack push and pop checks.",
        hasVisualizer: true,
        estimatedMinutes: 35,
        difficulty: "Easy"
      },
      {
        id: "next-greater-element",
        title: "Next Greater Element",
        order: 3,
        slug: "next-greater-element",
        href: "/stacks/next-greater-element",
        description: "Resolving next larger elements using monotonic decreasing stack in linear O(n) total time.",
        hasVisualizer: true,
        estimatedMinutes: 45,
        difficulty: "Medium"
      },
      {
        id: "monotonic-stack",
        title: "Monotonic Stack",
        order: 4,
        slug: "monotonic-stack",
        href: "/stacks/monotonic-stack",
        description: "Maintaining strictly increasing or decreasing elements to solve histogram areas and daily temperatures.",
        hasVisualizer: true,
        estimatedMinutes: 50,
        difficulty: "Medium"
      }
    ]
  },
  {
    id: "queues",
    order: 8,
    title: "Queues",
    shortTitle: "Queues",
    slug: "queues",
    isStart: false,
    estimatedTime: "1-2 weeks",
    prerequisites: ["arrays", "linked-lists"],
    prereqLabels: ["Arrays or Linked Lists", "Array Indexing"],
    description: "FIFO (First-In-First-Out) structures, ring buffers, circular queues, deques, and priority queues.",
    icon: "ListOrdered",
    accentColor: "#A2AADB",
    subtopics: [
      {
        id: "queue-implementation",
        title: "Queue Enqueue and Dequeue",
        order: 1,
        slug: "queue-implementation",
        href: "/queues/queue-implementation",
        description: "FIFO ordering with front and rear pointers using array or linked nodes.",
        hasVisualizer: true,
        estimatedMinutes: 25,
        difficulty: "Easy"
      },
      {
        id: "circular-queue",
        title: "Circular Queue (Ring Buffer)",
        order: 2,
        slug: "circular-queue",
        href: "/queues/circular-queue",
        description: "Modulo arithmetic wrap-around preventing wasted capacity in fixed-size arrays.",
        hasVisualizer: true,
        estimatedMinutes: 35,
        difficulty: "Medium"
      },
      {
        id: "deque",
        title: "Double-Ended Queue (Deque)",
        order: 3,
        slug: "deque",
        href: "/queues/deque",
        description: "Inserting and deleting at both ends in O(1) time; backbone of sliding window maximum.",
        hasVisualizer: true,
        estimatedMinutes: 35,
        difficulty: "Medium"
      },
      {
        id: "priority-queue",
        title: "Priority Queue",
        order: 4,
        slug: "priority-queue",
        href: "/queues/priority-queue",
        description: "Ordering elements by custom priority rather than arrival time; heap backing.",
        hasVisualizer: true,
        estimatedMinutes: 40,
        difficulty: "Medium"
      }
    ]
  },
  {
    id: "hashing",
    order: 9,
    title: "Hashing",
    shortTitle: "Hashing",
    slug: "hashing",
    isStart: false,
    estimatedTime: "1-2 weeks",
    prerequisites: ["arrays"],
    prereqLabels: ["Array Indexing", "Modulo Operations"],
    description: "Direct addressing, hash functions, collision handling via separate chaining, and constant-time lookups.",
    icon: "Hash",
    accentColor: "#898AC4",
    subtopics: [
      {
        id: "hash-tables",
        title: "Hash Table Mechanics & Functions",
        order: 1,
        slug: "hash-tables",
        href: "/hashing/hash-tables",
        description: "Key-value indexing, hash codes, modulo compression, and load factor rehashing.",
        hasVisualizer: true,
        estimatedMinutes: 30,
        difficulty: "Easy"
      },
      {
        id: "collision-handling",
        title: "Collision Handling (Chaining vs Open Addressing)",
        order: 2,
        slug: "collision-handling",
        href: "/hashing/collision-handling",
        description: "Linked list bucket chains versus linear probing and quadratic probing.",
        hasVisualizer: true,
        estimatedMinutes: 40,
        difficulty: "Medium"
      },
      {
        id: "two-sum",
        title: "Two Sum Pattern",
        order: 3,
        slug: "two-sum",
        href: "/hashing/two-sum",
        description: "Complement caching in HashMap to reduce quadratic O(n^2) brute force to linear O(n).",
        hasVisualizer: true,
        estimatedMinutes: 35,
        difficulty: "Easy"
      },
      {
        id: "subarray-sum-zero",
        title: "Subarray Sum Equals K",
        order: 4,
        slug: "subarray-sum-zero",
        href: "/hashing/subarray-sum-zero",
        description: "Prefix sums combined with frequency map to count subarrays summing to target K in O(n).",
        hasVisualizer: true,
        estimatedMinutes: 45,
        difficulty: "Medium"
      }
    ]
  },
  {
    id: "recursion",
    order: 10,
    title: "Recursion",
    shortTitle: "Recursion",
    slug: "recursion",
    isStart: false,
    estimatedTime: "2 weeks",
    prerequisites: ["foundations", "stacks"],
    prereqLabels: ["Call Stack Mechanics", "Mathematical Induction"],
    description: "Self-calling functions, base condition design, stack frame execution, and recursion tree tracing.",
    icon: "RotateCcw",
    accentColor: "#A2AADB",
    subtopics: [
      {
        id: "recursion-tree",
        title: "Recursion Tree / Call Stack Execution",
        order: 1,
        slug: "recursion-tree",
        href: "/recursion/recursion-tree",
        description: "Visualizing activation records, push/pop of stack frames, and recursive branching.",
        hasVisualizer: true,
        estimatedMinutes: 40,
        difficulty: "Medium"
      },
      {
        id: "subsets-power-set",
        title: "Subsets Generation (Power Set)",
        order: 2,
        slug: "subsets-power-set",
        href: "/backtracking/subsets-power-set",
        description: "Binary include/exclude decision tree generating all 2^n subsets.",
        hasVisualizer: true,
        estimatedMinutes: 45,
        difficulty: "Medium"
      },
      {
        id: "divide-and-conquer",
        title: "Divide and Conquer Recurrences",
        order: 3,
        slug: "divide-and-conquer",
        href: "/recursion/divide-and-conquer",
        description: "Master Theorem, recurrence analysis, and halving problem spaces.",
        hasVisualizer: true,
        estimatedMinutes: 40,
        difficulty: "Medium"
      }
    ]
  },
  {
    id: "backtracking",
    order: 11,
    title: "Backtracking",
    shortTitle: "Backtracking",
    slug: "backtracking",
    isStart: false,
    estimatedTime: "2 weeks",
    prerequisites: ["recursion"],
    prereqLabels: ["Recursion Trees", "State Reversion"],
    description: "Systematic exploration of candidate solution trees with pruning and state undoing.",
    icon: "Workflow",
    accentColor: "#898AC4",
    subtopics: [
      {
        id: "permutations",
        title: "Permutations Generation",
        order: 1,
        slug: "permutations",
        href: "/backtracking/permutations",
        description: "Generating all n! permutations using boolean visited flags and element swaps.",
        hasVisualizer: true,
        estimatedMinutes: 45,
        difficulty: "Medium"
      },
      {
        id: "combination-sum",
        title: "Combination Sum",
        order: 2,
        slug: "combination-sum",
        href: "/backtracking/combination-sum",
        description: "Target value decomposition with unlimited or single candidate reuse.",
        hasVisualizer: true,
        estimatedMinutes: 50,
        difficulty: "Medium"
      },
      {
        id: "n-queens",
        title: "N-Queens Problem",
        order: 3,
        slug: "n-queens",
        href: "/backtracking/n-queens",
        description: "Placing N non-attacking queens on an N×N board using row/column/diagonal conflict tracking.",
        hasVisualizer: true,
        estimatedMinutes: 60,
        difficulty: "Hard"
      },
      {
        id: "sudoku-solver",
        title: "Sudoku Solver",
        order: 4,
        slug: "sudoku-solver",
        href: "/backtracking/sudoku-solver",
        description: "Grid constraints validation and early state pruning to solve 9x9 puzzles.",
        hasVisualizer: true,
        estimatedMinutes: 60,
        difficulty: "Hard"
      }
    ]
  },
  {
    id: "trees",
    order: 12,
    title: "Trees",
    shortTitle: "Trees",
    slug: "trees",
    isStart: false,
    estimatedTime: "2-3 weeks",
    prerequisites: ["recursion", "queues"],
    prereqLabels: ["Recursion", "Queue (for BFS)"],
    description: "Hierarchical non-linear nodes, Binary Search Trees (BST), recursive traversals, and balance factors.",
    icon: "GitFork",
    accentColor: "#A2AADB",
    subtopics: [
      {
        id: "binary-tree-traversals",
        title: "Binary Tree Traversals (Inorder, Preorder, Postorder)",
        order: 1,
        slug: "binary-tree-traversals",
        href: "/trees/binary-tree-traversals",
        description: "Depth-first recursive visiting patterns (L-Root-R, Root-L-R, L-R-Root) and level-order BFS.",
        hasVisualizer: true,
        estimatedMinutes: 45,
        difficulty: "Medium"
      },
      {
        id: "binary-search-tree",
        title: "BST Insertion and Search",
        order: 2,
        slug: "binary-search-tree",
        href: "/trees/binary-search-tree",
        description: "BST invariant (left < root < right) enabling O(h) searches, insertions, and deletions.",
        hasVisualizer: true,
        estimatedMinutes: 50,
        difficulty: "Medium"
      },
      {
        id: "tree-height-diameter",
        title: "Height & Diameter of Tree",
        order: 3,
        slug: "tree-height-diameter",
        href: "/trees/tree-height-diameter",
        description: "Computing max path length between any two nodes via bottom-up postorder pass.",
        hasVisualizer: true,
        estimatedMinutes: 40,
        difficulty: "Medium"
      },
      {
        id: "lowest-common-ancestor",
        title: "Lowest Common Ancestor (LCA)",
        order: 4,
        slug: "lowest-common-ancestor",
        href: "/trees/lowest-common-ancestor",
        description: "Finding closest shared parent node in BST and general Binary Trees.",
        hasVisualizer: true,
        estimatedMinutes: 45,
        difficulty: "Medium"
      },
      {
        id: "avl-trees",
        title: "Self-Balancing AVL Trees",
        order: 5,
        slug: "avl-trees",
        href: "/trees/avl-trees",
        description: "Balance factors and LL/RR/LR/RL rotations guaranteeing O(log n) height.",
        hasVisualizer: false,
        estimatedMinutes: 50,
        difficulty: "Hard"
      }
    ]
  },
  {
    id: "graphs",
    order: 13,
    title: "Graphs",
    shortTitle: "Graphs",
    slug: "graphs",
    isStart: false,
    estimatedTime: "3 weeks",
    prerequisites: ["trees", "queues", "stacks"],
    prereqLabels: ["Tree Traversals", "Queue & Stack Data Structures"],
    description: "Adjacency lists, Breadth-First & Depth-First Search, topological orderings, Dijkstra, and Minimum Spanning Trees.",
    icon: "Network",
    accentColor: "#898AC4",
    subtopics: [
      {
        id: "graph-representation",
        title: "Graph Representation",
        order: 0,
        slug: "graph-representation",
        href: "/graphs/graph-representation",
        description: "Adjacency list vs. adjacency matrix representations in Java.",
        hasVisualizer: false,
        estimatedMinutes: 25,
        difficulty: "Easy"
      },
      {
        id: "bfs-traversal",
        title: "Graph BFS (Breadth-First Search)",
        order: 1,
        slug: "bfs-traversal",
        href: "/graphs/bfs-traversal",
        description: "Layer-by-layer exploration using a queue and visited set to compute unweighted shortest paths.",
        hasVisualizer: true,
        estimatedMinutes: 45,
        difficulty: "Medium"
      },
      {
        id: "dfs-traversal",
        title: "Graph DFS (Depth-First Search)",
        order: 2,
        slug: "dfs-traversal",
        href: "/graphs/dfs-traversal",
        description: "Recursive backtracking graph traversal identifying connected components and cycle paths.",
        hasVisualizer: true,
        estimatedMinutes: 45,
        difficulty: "Medium"
      },
      {
        id: "topological-sorting",
        title: "Topological Sort (Kahn's Algorithm)",
        order: 3,
        slug: "topological-sorting",
        href: "/graphs/topological-sorting",
        description: "Linear dependency ordering of Directed Acyclic Graphs (DAGs) using in-degrees.",
        hasVisualizer: true,
        estimatedMinutes: 50,
        difficulty: "Medium"
      },
      {
        id: "dijkstras-algorithm",
        title: "Dijkstra's Shortest Path",
        order: 4,
        slug: "dijkstras-algorithm",
        href: "/graphs/dijkstras-algorithm",
        description: "Greedy single-source shortest path algorithm using a min-priority queue on non-negative edge weights.",
        hasVisualizer: true,
        estimatedMinutes: 60,
        difficulty: "Hard"
      },
      {
        id: "minimum-spanning-tree",
        title: "Minimum Spanning Tree (Kruskal & Prim)",
        order: 5,
        slug: "minimum-spanning-tree",
        href: "/graphs/minimum-spanning-tree",
        description: "Connecting all vertices with minimum total edge weight using Disjoint Set Union (DSU) or priority queues.",
        hasVisualizer: true,
        estimatedMinutes: 60,
        difficulty: "Hard"
      }
    ]
  },
  {
    id: "greedy",
    order: 14,
    title: "Greedy Algorithms",
    shortTitle: "Greedy",
    slug: "greedy",
    isStart: false,
    estimatedTime: "1-2 weeks",
    prerequisites: ["sorting", "arrays"],
    prereqLabels: ["Sorting Techniques", "Array Manipulation"],
    description: "Locally optimal choices that lead to globally optimal solutions; exchange arguments and interval scheduling.",
    icon: "Target",
    accentColor: "#A2AADB",
    subtopics: [
      {
        id: "activity-selection",
        title: "Activity Selection & Interval Scheduling",
        order: 1,
        slug: "activity-selection",
        href: "/greedy/activity-selection",
        description: "Sorting intervals by finish time to greedily select maximum mutually compatible events.",
        hasVisualizer: true,
        estimatedMinutes: 35,
        difficulty: "Medium"
      },
      {
        id: "fractional-knapsack",
        title: "Fractional Knapsack",
        order: 2,
        slug: "fractional-knapsack",
        href: "/greedy/fractional-knapsack",
        description: "Sorting items by value-to-weight density to maximize payload under weight constraints.",
        hasVisualizer: true,
        estimatedMinutes: 35,
        difficulty: "Medium"
      },
      {
        id: "jump-game",
        title: "Jump Game (I & II)",
        order: 3,
        slug: "jump-game",
        href: "/greedy/jump-game",
        description: "Greedy reachability and minimum jumps with unreachable -1 detection.",
        hasVisualizer: false,
        estimatedMinutes: 35,
        difficulty: "Medium"
      },
      {
        id: "huffman-coding",
        title: "Huffman Coding",
        order: 3,
        slug: "huffman-coding",
        href: "/greedy/huffman-coding",
        description: "Prefix-free lossless data compression tree built with a min-priority queue.",
        hasVisualizer: true,
        estimatedMinutes: 50,
        difficulty: "Hard"
      }
    ]
  },
  {
    id: "dynamic-programming",
    order: 15,
    title: "Dynamic Programming",
    shortTitle: "Dynamic Programming",
    slug: "dynamic-programming",
    isStart: false,
    estimatedTime: "3-4 weeks",
    prerequisites: ["recursion", "arrays"],
    prereqLabels: ["Recursion Trees", "2D Arrays / Matrices"],
    description: "Breaking complex optimization problems into overlapping subproblems with optimal substructure: memoization vs tabulation.",
    icon: "Boxes",
    accentColor: "#898AC4",
    subtopics: [
      {
        id: "dp-introduction",
        title: "Memoization vs Tabulation (DP Intro)",
        order: 1,
        slug: "dp-introduction",
        href: "/dynamic-programming/dp-introduction",
        description: "Transforming exponential O(2^n) recursion into linear O(n) via top-down memo and bottom-up tabulation.",
        hasVisualizer: true,
        estimatedMinutes: 35,
        difficulty: "Easy"
      },
      {
        id: "climbing-stairs",
        title: "Climbing Stairs",
        order: 2,
        slug: "climbing-stairs",
        href: "/dynamic-programming/climbing-stairs",
        description: "1D state transitions dp[i] = dp[i-1] + dp[i-2] with O(1) space optimization.",
        hasVisualizer: true,
        estimatedMinutes: 30,
        difficulty: "Easy"
      },
      {
        id: "knapsack-01",
        title: "0/1 Knapsack Problem",
        order: 3,
        slug: "knapsack-01",
        href: "/dynamic-programming/knapsack-01",
        description: "2D table dynamic programming making take/leave decisions for weight-capacity constraints.",
        hasVisualizer: true,
        estimatedMinutes: 60,
        difficulty: "Medium"
      },
      {
        id: "longest-common-subsequence",
        title: "Longest Common Subsequence (LCS)",
        order: 4,
        slug: "longest-common-subsequence",
        href: "/dynamic-programming/longest-common-subsequence",
        description: "2D DP grid matching characters between two sequences to find longest shared subsequence.",
        hasVisualizer: true,
        estimatedMinutes: 60,
        difficulty: "Medium"
      },
      {
        id: "coin-change",
        title: "Coin Change Problem",
        order: 5,
        slug: "coin-change",
        href: "/dynamic-programming/coin-change",
        description: "Unbounded knapsack minimum-coin dynamic programming.",
        hasVisualizer: false,
        estimatedMinutes: 40,
        difficulty: "Medium"
      },
      {
        id: "longest-increasing-subsequence",
        title: "Longest Increasing Subsequence (LIS)",
        order: 6,
        slug: "longest-increasing-subsequence",
        href: "/dynamic-programming/longest-increasing-subsequence",
        description: "O(n^2) DP and O(n log n) patience-sorting binary search.",
        hasVisualizer: false,
        estimatedMinutes: 50,
        difficulty: "Medium"
      }
    ]
  },
  {
    id: "heaps",
    order: 16,
    title: "Heaps",
    shortTitle: "Heaps",
    slug: "heaps",
    isStart: false,
    estimatedTime: "1 week",
    prerequisites: ["arrays", "trees"],
    prereqLabels: ["Arrays", "Trees"],
    description: "Array-backed Min-Heap/Max-Heap mechanics, Top-K patterns, and K-way merging.",
    icon: "GitFork",
    accentColor: "#34908B",
    subtopics: [
      { id: "heap-basics", title: "Min-Heap & Max-Heap Mechanics", order: 1, slug: "heap-basics", href: "/heaps/heap-basics", description: "Array representation, siftUp, siftDown, and PriorityQueue.", hasVisualizer: false, estimatedMinutes: 35, difficulty: "Medium" },
      { id: "top-k-elements", title: "Top K Elements Pattern", order: 2, slug: "top-k-elements", href: "/heaps/top-k-elements", description: "Finding K largest/frequent items in O(n log k).", hasVisualizer: false, estimatedMinutes: 30, difficulty: "Medium" },
      { id: "merge-k-sorted", title: "Merge K Sorted Lists / Arrays", order: 3, slug: "merge-k-sorted", href: "/heaps/merge-k-sorted", description: "K-way merge in O(N log k) using a Min-Heap.", hasVisualizer: false, estimatedMinutes: 40, difficulty: "Hard" }
    ]
  },
  {
    id: "tries",
    order: 17,
    title: "Tries",
    shortTitle: "Tries",
    slug: "tries",
    isStart: false,
    estimatedTime: "1 week",
    prerequisites: ["strings", "trees"],
    prereqLabels: ["Strings", "Trees"],
    description: "Prefix trees for O(L) dictionary lookup, autocomplete, and DFS word search.",
    icon: "Boxes",
    accentColor: "#34908B",
    subtopics: [
      { id: "trie-implementation", title: "Trie (Prefix Tree) Implementation", order: 1, slug: "trie-implementation", href: "/tries/trie-implementation", description: "Insert, exact search, and startsWith in O(L).", hasVisualizer: false, estimatedMinutes: 35, difficulty: "Medium" },
      { id: "word-search-trie", title: "Autocomplete & Wildcard Search", order: 2, slug: "word-search-trie", href: "/tries/word-search-trie", description: "DFS prefix traversal for sorted suggestions.", hasVisualizer: false, estimatedMinutes: 35, difficulty: "Medium" }
    ]
  },
  {
    id: "bit-manipulation",
    order: 18,
    title: "Bit Manipulation",
    shortTitle: "Bit Manipulation",
    slug: "bit-manipulation",
    isStart: false,
    estimatedTime: "1 week",
    prerequisites: ["foundations"],
    prereqLabels: ["DSA Foundations"],
    description: "Bitwise operators, bitmasks, XOR cancellation, and iterative subset enumeration.",
    icon: "Compass",
    accentColor: "#34908B",
    subtopics: [
      { id: "bitwise-operators", title: "Bitwise Operators & Bitmasks", order: 1, slug: "bitwise-operators", href: "/bit-manipulation/bitwise-operators", description: "Bit checks, Power of Two, and Kernighan's bit count.", hasVisualizer: false, estimatedMinutes: 30, difficulty: "Easy" },
      { id: "xor-patterns", title: "XOR Patterns", order: 2, slug: "xor-patterns", href: "/bit-manipulation/xor-patterns", description: "Single number & missing number in O(1) space.", hasVisualizer: false, estimatedMinutes: 25, difficulty: "Easy" },
      { id: "bitmask-subsets", title: "Iterative Subsets via Bitmasking", order: 3, slug: "bitmask-subsets", href: "/bit-manipulation/bitmask-subsets", description: "Enumerating 2^n subsets without recursion.", hasVisualizer: false, estimatedMinutes: 30, difficulty: "Medium" }
    ]
  }
];
