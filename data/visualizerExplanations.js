// Comprehensive structured explanations for each algorithm visualizer

import { ALGORITHMS } from "./algorithms.js";

export const VISUALIZER_EXPLANATIONS = {
  "linear-search": {
    what: "Linear Search sequentially inspects each element in an array from index 0 to the end until it finds the target value or exhausts all elements.",
    why: "It works on any unsorted collection or data stream without requiring preprocessing or extra memory.",
    how: "1. Start at index i = 0.\n2. Compare arr[i] with the target value.\n3. If arr[i] == target, return i immediately.\n4. Otherwise increment i and repeat until the end of the array; return -1 if not found.",
    walkthrough: "Each step highlights the current index being checked. If it does not match the target, the pointer advances by 1 until either the target turns green (found) or all elements are checked.",
    whenToUse: "When the array is small, unsorted, or only searched once (so sorting beforehand would cost more than a linear scan).",
    edgeCases: [
      "Empty array returns -1 immediately.",
      "Target at index 0 finishes in O(1) time.",
      "Unsorted inputs and duplicate values are supported (returns the first match)."
    ],
    timeComplexity: {
      best: "O(1) — Target is at index 0.",
      average: "O(n) — Target is near the middle.",
      worst: "O(n) — Target is at the last index or absent."
    },
    spaceComplexity: "O(1) — Constant auxiliary space; uses only a loop index variable.",
    advantages: [
      "Does not require sorted input.",
      "Zero extra memory (O(1) auxiliary space) and works on linked lists or streams."
    ],
    limitations: [
      "O(n) worst-case time makes it slower than Binary Search on large sorted datasets."
    ]
  },
  "binary-search": {
    what: "Binary Search is an optimal divide-and-conquer algorithm designed to locate a specific target element within a sorted array in logarithmic time.",
    why: "Unlike linear search which inspects elements sequentially in O(n) time, binary search halves the remaining search interval in every step. For 1,000,000 elements, linear search takes up to 1,000,000 checks, while binary search takes at most 20 checks.",
    how: "1. Maintain two pointer indices: low = 0 and high = length - 1.\n2. Compute the midpoint safely: mid = low + (high - low) / 2.\n3. If arr[mid] == target, return mid immediately.\n4. If arr[mid] < target, discard the left half by setting low = mid + 1.\n5. If arr[mid] > target, discard the right half by setting high = mid - 1.\n6. Repeat until low > high (target not present, return -1).",
    walkthrough: "In our sample array [8, 10, 13, 14, 29, 37, 42] searching for 37: First mid is index 3 (value 14). Since 14 < 37, low shifts to index 4. Next mid is index 5 (value 37), which matches the target immediately in just 2 comparisons.",
    whenToUse: "When searching in sorted linear memory, implementing lower/upper bounds, querying database B-tree indexes, or optimizing continuous monotonic answer spaces.",
    edgeCases: [
      "Empty array: check length == 0 upfront.",
      "Single element array: low == high on first iteration.",
      "Target smaller than first element or larger than last element.",
      "Integer overflow bug in mid calculation: always use low + (high - low) / 2 instead of (low + high) / 2."
    ],
    timeComplexity: {
      best: "O(1) - Target is located at the initial midpoint.",
      average: "O(log n) - Search space is halved on every comparison.",
      worst: "O(log n) - Search space reduced to 1 element before match or termination."
    },
    spaceComplexity: "O(1) auxiliary space for iterative binary search; O(log n) stack memory for recursive implementation.",
    advantages: [
      "Extremely fast logarithmic runtime.",
      "Requires constant O(1) auxiliary memory.",
      "Foundation for advanced algorithms (binary search on answer, exponential search)."
    ],
    limitations: [
      "Requires data to be strictly sorted beforehand (sorting takes O(n log n)).",
      "Requires random access memory (arrays/vectors); inefficient on linked lists."
    ]
  },
  "two-pointers": {
    what: "The Two Pointers technique uses two distinct index pointers that move through a linear data structure simultaneously (either converging or parallel) to solve problems in O(n) time.",
    why: "Brute-force pair searching checks every pair combination in O(n^2) quadratic time. Two pointers exploit sorted order or directional invariants to eliminate impossible combinations, reducing complexity to linear O(n).",
    how: "1. Start left pointer at index 0 and right pointer at length - 1.\n2. Compute currentSum = arr[left] + arr[right].\n3. If currentSum == target, pair is found.\n4. If currentSum < target, we need a larger value, so increment left.\n5. If currentSum > target, we need a smaller value, so decrement right.\n6. Terminate when left >= right.",
    walkthrough: "For [1, 2, 4, 7, 11, 15] and target 15: left starts at 0 (1) and right at 5 (15), sum = 16 > 15 -> right moves to 4 (11). Next sum = 1 + 11 = 12 < 15 -> left moves to 1 (2). Next sum = 2 + 11 = 13 < 15 -> left moves to 2 (4). Next sum = 4 + 11 = 15 == 15 -> target pair found in 4 operations!",
    whenToUse: "Sorted pair sums, palindrome checking, Dutch National Flag partitioning, trapped rain water, and container with most water.",
    edgeCases: [
      "No valid pair exists: left crosses right gracefully.",
      "Duplicate elements summing to target.",
      "Arrays with negative numbers or zero."
    ],
    timeComplexity: {
      best: "O(1) - Opposing outer pair immediately sums to target.",
      average: "O(n) - At most n total pointer increments/decrements.",
      worst: "O(n) - Pointers scan inward until meeting at middle."
    },
    spaceComplexity: "O(1) auxiliary space (only 2 integer index variables maintained).",
    advantages: [
      "Reduces time complexity from O(n^2) to O(n).",
      "In-place processing with zero auxiliary heap allocations.",
      "Intuitive geometric reasoning."
    ],
    limitations: [
      "Generally requires sorted order or specific monotonic invariants.",
      "Does not directly handle arbitrary 3+ element combinations without nesting."
    ]
  },
  "sliding-window": {
    what: "The Sliding Window technique maintains a contiguous subsegment (window) over sequential elements, expanding and contracting boundaries to compute running statistics without recalculating overlapping items.",
    why: "Computing statistics across all subarrays of size K naively takes O(n * k) time. Sliding window adds the incoming right item and subtracts the outgoing left item in O(1) per step, achieving O(n) total time.",
    how: "1. Calculate initial window statistic for the first K elements.\n2. Loop index i from K to length - 1.\n3. Subtract arr[i - K] (leftmost item leaving window).\n4. Add arr[i] (new item entering window).\n5. Update maximum or target property with current window state.",
    walkthrough: "For [2, 1, 5, 1, 3, 2] with K = 3: Initial window [2, 1, 5] sum = 8. Slide right: remove 2, add 1 -> [1, 5, 1] sum = 7. Slide right: remove 1, add 3 -> [5, 1, 3] sum = 9 (new max!). Slide right: remove 5, add 2 -> [1, 3, 2] sum = 6. Maximum sum = 9.",
    whenToUse: "Fixed-size subarray sums, longest substring with K distinct characters, minimum size subarray sum, and sliding window maximum.",
    edgeCases: [
      "Array length less than window size K.",
      "K = 1 (every element is its own window).",
      "All negative numbers in array."
    ],
    timeComplexity: {
      best: "O(n) - Single linear pass over array.",
      average: "O(n) - Each element enters and leaves window exactly once.",
      worst: "O(n) - Guaranteed linear bound."
    },
    spaceComplexity: "O(1) for fixed size window sums; O(K) when using a hash map or deque for character frequency or min/max tracking.",
    advantages: [
      "Eliminates redundant inner loops completely.",
      "Extremely cache-friendly contiguous access pattern.",
      "Easily adaptable to dynamic window sizes."
    ],
    limitations: [
      "Requires problem to satisfy contiguous subsegment properties.",
      "Cannot be applied to non-contiguous subsequences."
    ]
  },
  "dutch-national-flag": {
    what: "The Dutch National Flag algorithm (invented by Edsger Dijkstra) partitions an array of three distinct values (typically 0, 1, and 2) in-place in a single linear pass.",
    why: "Standard sorting takes O(n log n) comparisons or two-pass counting. Dutch National Flag sorts the array in guaranteed O(n) time and strictly O(1) space with at most n swaps.",
    how: "1. Maintain three pointers: low = 0 (boundary for 0s), mid = 0 (current item), high = n - 1 (boundary for 2s).\n2. If arr[mid] == 0: swap arr[low] with arr[mid], low++, mid++.\n3. If arr[mid] == 1: item is in middle section, mid++.\n4. If arr[mid] == 2: swap arr[mid] with arr[high], high-- (do not increment mid yet).",
    walkthrough: "For [2, 0, 2, 1, 1, 0]: arr[mid]=2 -> swap with high(0) -> [0, 0, 2, 1, 1, 2], high=4. Next arr[mid]=0 -> swap with low(0), low=1, mid=1. Process continues until mid > high, partitioning 0s to left, 1s in middle, and 2s to right.",
    whenToUse: "Sort Colors (LeetCode 75), 3-way QuickSort partitioning (handling massive duplicate keys), and classifying tripartite states.",
    edgeCases: [
      "Array with only one distinct value (all 0s, all 1s, or all 2s).",
      "Already sorted array.",
      "Array with only 2 distinct values."
    ],
    timeComplexity: {
      best: "O(n) - Single pass through all elements.",
      average: "O(n) - At most n comparisons.",
      worst: "O(n) - Linear time regardless of input ordering."
    },
    spaceComplexity: "O(1) strictly in-place with zero auxiliary heap allocations.",
    advantages: [
      "Strictly single-pass in-place sorting.",
      "Zero extra memory overhead.",
      "Drastically improves QuickSort on arrays with heavy key duplicates."
    ],
    limitations: [
      "Specifically engineered for 3 discrete partitions.",
      "Swaps may not preserve stability of original identical keys."
    ]
  },
  "balanced-parentheses": {
    what: "The Balanced Parentheses algorithm verifies whether bracket expressions (containing (), {}, []) are properly nested and closed using a Last-In-First-Out (LIFO) Stack.",
    why: "Brute-force string scanning cannot track nested scopes. A stack ensures that the most recently opened bracket is always closed first before any outer brackets.",
    how: "1. Initialize an empty stack.\n2. Iterate through each character in the expression.\n3. If character is opening '(', '{', or '[', push it onto stack.\n4. If character is closing, pop from stack and check if it matches the closing bracket type.\n5. If mismatch or stack is empty when closing bracket arrives, return false.\n6. After scanning, return true if stack is completely empty.",
    walkthrough: "For '{[()]}': Push '{', push '[', push '(', push ')'. Now closing ')' arrives: pop '(' -> matches! Next ']' arrives: pop '[' -> matches! Next '}' arrives: pop '{' -> matches! Stack empty -> Valid!",
    whenToUse: "Compiler syntax analysis, code IDE bracket matching, HTML/XML tag validation, and math expression parsing.",
    edgeCases: [
      "Closing bracket appears first: stack underflow.",
      "Opening bracket never closed: stack non-empty at end.",
      "Mismatched bracket types like '(]' or '([)]'."
    ],
    timeComplexity: {
      best: "O(1) - Immediate mismatch on first character.",
      average: "O(n) - Single pass pushing and popping each character once.",
      worst: "O(n) - Process entire string of length n."
    },
    spaceComplexity: "O(n) auxiliary stack space in worst case (e.g. all opening brackets '(((((').",
    advantages: [
      "Guaranteed linear time O(n).",
      "Handles arbitrary nesting depths cleanly.",
      "Industry standard approach for syntax parsing."
    ],
    limitations: [
      "Stack memory grows proportional to maximum bracket nesting depth."
    ]
  },
  "n-queens": {
    what: "The N-Queens problem is a classic constraint satisfaction and backtracking challenge: place N non-attacking queens on an N×N chessboard.",
    why: "Testing all possible queen arrangements naively requires checking C(N^2, N) combinations (for N=8, that is ~4.4 billion boards!). Backtracking prunes invalid branches immediately as soon as a queen conflicts with another, reducing checks to a tiny fraction.",
    how: "1. Place queens row by row from row 0 to N - 1.\n2. For current row, attempt placing queen at column 0 to N - 1.\n3. Validate whether cell is safe (no queen in same column, upper-left diagonal, or upper-right diagonal).\n4. If safe, place queen and recursively move to next row.\n5. If recursion succeeds, record solution; if conflicts prevent completion, remove queen (backtrack) and try next column.",
    walkthrough: "For 4-Queens: Try row 0 col 0. Row 1: col 0 & 1 threatened, col 2 safe -> place queen. Row 2: all cols threatened -> backtrack! Remove queen from (1, 2), try (1, 3). Continue until valid non-conflicting placements [(0, 1), (1, 3), (2, 0), (3, 2)] are found.",
    whenToUse: "Constraint satisfaction problems, circuit routing, task scheduling with non-interference guarantees, and puzzle solvers (Sudoku).",
    edgeCases: [
      "N = 1: 1 trivial solution.",
      "N = 2 and N = 3: 0 valid solutions exist.",
      "N = 4: exactly 2 distinct solutions."
    ],
    timeComplexity: {
      best: "O(1) for N=2, 3 where no solutions exist early.",
      average: "O(N!) - Vastly faster than naive combinations due to early pruning.",
      worst: "O(N!) - Upper bound on exploring candidate row states."
    },
    spaceComplexity: "O(N) for board representation and recursion stack frames.",
    advantages: [
      "Demonstrates fundamental backtracking: choose, explore, unchoose.",
      "Drastic pruning compared to brute force.",
      "Finds all valid permutations satisfying multi-axis constraints."
    ],
    limitations: [
      "Still fundamentally NP-hard; for N > 25, requires specialized heuristics or SAT solvers."
    ]
  },
  "knapsack-01": {
    what: "The 0/1 Knapsack Problem determines the maximum total value of items you can pack into a knapsack of capacity W, where each item can either be taken (1) or left (0).",
    why: "Greedy approaches fail because taking the highest value density item can leave awkward remaining space. Dynamic programming explores overlapping subproblems to find the mathematically guaranteed optimal combination.",
    how: "1. Create DP table dp[N + 1][W + 1].\n2. dp[i][w] represents max value considering first i items with capacity w.\n3. Base case: dp[0][w] = 0 and dp[i][0] = 0.\n4. If weight[i-1] <= w:\n   dp[i][w] = max(val[i-1] + dp[i-1][w - weight[i-1]], dp[i-1][w])\n5. Else:\n   dp[i][w] = dp[i-1][w] (item too heavy, must exclude).\n6. Answer is at dp[N][W].",
    walkthrough: "With items [(wt: 2, val: 3), (wt: 3, val: 4), (wt: 4, val: 5)] and capacity 5: At capacity 5, item 3 can be included with remaining capacity 1 (val: 5 + dp[2][1] = 5) or excluded (val: dp[2][5] = 7 from items 1 & 2). Max(5, 7) = 7. Optimal payload achieves value 7.",
    whenToUse: "Resource allocation, budget optimization, payload packaging, and investment portfolio selection under capacity limits.",
    edgeCases: [
      "Capacity W = 0: return 0.",
      "All item weights greater than capacity W: return 0.",
      "Single item with weight <= W: return item value."
    ],
    timeComplexity: {
      best: "O(N * W) - Fills (N+1) x (W+1) table cells.",
      average: "O(N * W) - Pseudo-polynomial runtime.",
      worst: "O(N * W) - Evaluates every state cell once."
    },
    spaceComplexity: "O(N * W) for 2D DP table; can be space-optimized to O(W) using a single 1D rolling array traversing right to left.",
    advantages: [
      "Guarantees mathematically optimal solution.",
      "Avoids exponential O(2^N) recursion via table memoization.",
      "Can reconstruct the exact items selected via table backtracking."
    ],
    limitations: [
      "Pseudo-polynomial: if capacity W is extremely large (e.g. 10^9), table DP becomes memory/time prohibitive."
    ]
  }
};

// Derive accurate fallback from canonical ALGORITHMS data when no custom visualizer explanation exists
export function getExplanationForAlgorithm(algoId, title) {
  if (VISUALIZER_EXPLANATIONS[algoId]) {
    return VISUALIZER_EXPLANATIONS[algoId];
  }

  const lesson = ALGORITHMS[algoId];
  if (lesson) {
    return {
      what: lesson.shortDescription || lesson.problemStatement,
      why: lesson.whyNeeded?.whyIntroduced || lesson.realWorldApplication || `${title} solves ${lesson.subcategory} problems systematically.`,
      how: (lesson.stepByStepExplanation || []).map((s, i) => `${i + 1}. ${s}`).join("\n"),
      walkthrough: lesson.dryRun?.steps?.map((s) => `${s.step}: ${s.note}`).join(" ") || `Step through the visualization controls above to inspect ${title} state transitions.`,
      whenToUse: lesson.whenToUse?.[0] || lesson.whyNeeded?.whenToUse || lesson.realWorldApplication,
      edgeCases: (lesson.edgeCases || []).map((e) => (typeof e === "string" ? e : `${e.case}: ${e.handling}`)),
      timeComplexity: {
        best: lesson.timeComplexity?.best || "See Complexity",
        average: lesson.timeComplexity?.average || "See Complexity",
        worst: lesson.timeComplexity?.worst || "See Complexity",
      },
      spaceComplexity: lesson.spaceComplexity?.value || "O(1)",
      advantages: lesson.advantages || ["Clear algorithmic invariants"],
      limitations: lesson.limitations || ["Review time/space trade-offs for large inputs"],
    };
  }

  return {
    what: `${title} is a Data Structures and Algorithms technique demonstrated step-by-step above.`,
    why: `Use the playback controls to inspect how ${title} updates its internal state at each step.`,
    how: "Use Play, Next Step, or Previous Step to observe each state transition.",
    walkthrough: "Active elements, pointers, and state changes are highlighted at every step.",
    whenToUse: "Use when the problem matches this algorithm's invariants and constraints.",
    edgeCases: ["Empty or single-element inputs.", "Boundary indices."],
    timeComplexity: { best: "Varies", average: "Varies", worst: "Varies" },
    spaceComplexity: "See lesson complexity breakdown.",
    advantages: ["Step-by-step visual clarity."],
    limitations: ["Check problem constraints before applying."],
  };
}
