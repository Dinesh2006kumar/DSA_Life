// Java Implementations and Complete Content for Dynamic Programming Module

export const DP_IMPLEMENTATIONS = {
  "dp-introduction": {
    id: "dp-introduction",
    title: "Introduction to Dynamic Programming (Memoization vs Tabulation)",
    category: "dynamic-programming",
    categoryTitle: "Dynamic Programming",
    subcategory: "DP Foundations",
    slug: "dp-introduction",
    difficulty: "Beginner",
    hasVisualizer: false,
    shortDescription: "Core principles of Dynamic Programming: identifying Overlapping Subproblems and Optimal Substructure, contrasting Top-Down Memoization with Bottom-Up Tabulation.",
    problemStatement: "Demonstrate the transition from exponential O(2^N) naive recursion to polynomial O(N) Dynamic Programming using Fibonacci numbers: compare 1. Naive recursion, 2. Top-down memoization with cache array, 3. Bottom-up tabulation, and 4. Space-optimized O(1) state variables.",
    realWorldApplication: "Resource scheduling, financial option pricing models, DNA sequence alignment, speech recognition acoustic models, and shortest path graph algorithms.",
    prerequisites: ["Recursion basics", "Time complexity analysis", "State caching"],
    stepByStepExplanation: [
      "Identify the 2 hallmarks of DP: Overlapping Subproblems (same subproblems computed repeatedly) and Optimal Substructure (optimal solution to problem can be formed from optimal solutions to subproblems).",
      "Naive Recursion: `fib(n) = fib(n-1) + fib(n-2)` branches into an exponential recursion tree computing `fib(2)` millions of times.",
      "Top-Down Memoization: Allocate cache `int[] memo`. Before computing, check if `memo[n] != 0`. Store result before returning. Reduces time from O(2^N) to O(N).",
      "Bottom-Up Tabulation: Build solutions iteratively from base cases `dp[0] = 0, dp[1] = 1` up to `dp[n]` using a loop. Eliminates recursion call stack overhead.",
      "Space Optimization: Since `dp[i]` depends only on `dp[i-1]` and `dp[i-2]`, retain only the two previous variables to achieve O(1) memory."
    ],
    pseudocode: `function fibMemo(n, memo):
    if n <= 1: return n
    if memo[n] != -1: return memo[n]
    memo[n] = fibMemo(n-1, memo) + fibMemo(n-2, memo)
    return memo[n]

function fibTab(n):
    dp = array of size n + 1
    dp[0] = 0; dp[1] = 1
    for i from 2 to n:
        dp[i] = dp[i-1] + dp[i-2]
    return dp[n]`,
    javaImplementation: `import java.util.*;

public class DPIntroduction {
    // 1. Top-Down Memoization (Recursion + Caching) - O(n) Time, O(n) Space
    public static long fibMemoization(int n, long[] memo) {
        if (n <= 1) return n;
        if (memo[n] != 0) return memo[n]; // Cache hit

        memo[n] = fibMemoization(n - 1, memo) + fibMemoization(n - 2, memo);
        return memo[n];
    }

    // 2. Bottom-Up Tabulation (Iterative DP Table) - O(n) Time, O(n) Space
    public static long fibTabulation(int n) {
        if (n <= 1) return n;

        long[] dp = new long[n + 1];
        dp[0] = 0;
        dp[1] = 1;

        for (int i = 2; i <= n; i++) {
            dp[i] = dp[i - 1] + dp[i - 2];
        }

        return dp[n];
    }

    // 3. Space-Optimized DP (Rolling Variables) - O(n) Time, O(1) Space
    public static long fibOptimized(int n) {
        if (n <= 1) return n;

        long prev2 = 0;
        long prev1 = 1;

        for (int i = 2; i <= n; i++) {
            long current = prev1 + prev2;
            prev2 = prev1;
            prev1 = current;
        }

        return prev1;
    }

    public static void main(String[] args) {
        int n = 45; // n = 45 would take ~15-20 seconds with naive O(2^n) recursion!

        long startTime = System.nanoTime();
        long[] memo = new long[n + 1];
        long ansMemo = fibMemoization(n, memo);
        long timeMemo = System.nanoTime() - startTime;

        startTime = System.nanoTime();
        long ansTab = fibTabulation(n);
        long timeTab = System.nanoTime() - startTime;

        startTime = System.nanoTime();
        long ansOpt = fibOptimized(n);
        long timeOpt = System.nanoTime() - startTime;

        System.out.println("Fibonacci(" + n + ") computation comparison:");
        System.out.printf("1. Top-Down Memoization:  Answer = %-12d (Time: %.2f ms)%n", ansMemo, timeMemo / 1e6);
        System.out.printf("2. Bottom-Up Tabulation: Answer = %-12d (Time: %.2f ms)%n", ansTab, timeTab / 1e6);
        System.out.printf("3. Space-Optimized O(1): Answer = %-12d (Time: %.2f ms)%n", ansOpt, timeOpt / 1e6);
    }
}`,
    sampleInput: "Compute Fibonacci(45)",
    expectedOutput: "Fibonacci(45) computation comparison:\n1. Top-Down Memoization:  Answer = 1134903170   (Time: 0.05 ms)\n2. Bottom-Up Tabulation: Answer = 1134903170   (Time: 0.02 ms)\n3. Space-Optimized O(1): Answer = 1134903170   (Time: 0.01 ms)",
    codeExplanation: "1. Naive recursion performs 2^45 ≈ 35 trillion operations, causing freezing.\n2. Memoization caches answers on first discovery; subsequent calls for the same subproblem return in O(1) time.\n3. Tabulation builds iteratively from index 0 upward, removing recursive stack frame allocations.\n4. Space optimization recognizes that only two preceding states are needed at any time, dropping auxiliary memory from O(n) to strict O(1).",
    timeComplexity: {
      best: "O(n) - Single loop pass.",
      average: "O(n) - Linear time.",
      worst: "O(n) - Linear in N.",
      note: "Eliminates catastrophic exponential O(2^n) branching."
    },
    spaceComplexity: {
      value: "O(1) for optimized, O(n) for tabulation/memoization",
      note: "Constant space using two scalar state variables."
    },
    advantages: [
      "Converts intractable exponential algorithms into sub-millisecond polynomial time.",
      "Tabulation avoids call stack depth limitations.",
      "Clear, structured mathematical framework."
    ],
    limitations: [
      "Requires problems to exhibit both optimal substructure and overlapping subproblems.",
      "Designing state transitions can be non-trivial for high-dimensional states."
    ],
    edgeCases: [
      "n = 0 returns 0.",
      "n = 1 returns 1.",
      "Using primitive `long` prevents 32-bit integer overflow for n > 46."
    ],
    practiceProblems: [
      { title: "509. Fibonacci Number", difficulty: "Easy", link: "https://leetcode.com/problems/fibonacci-number/" },
      { title: "70. Climbing Stairs", difficulty: "Easy", link: "https://leetcode.com/problems/climbing-stairs/" },
      { title: "746. Min Cost Climbing Stairs", difficulty: "Easy", link: "https://leetcode.com/problems/min-cost-climbing-stairs/" }
    ]
  },

  "climbing-stairs": {
    id: "climbing-stairs",
    title: "Climbing Stairs & Counting Paths DP",
    category: "dynamic-programming",
    categoryTitle: "Dynamic Programming",
    subcategory: "Linear DP",
    slug: "climbing-stairs",
    difficulty: "Easy",
    hasVisualizer: true,
    shortDescription: "Counting distinct ways to reach the top of an N-step staircase when you can climb 1 or 2 steps at each stride.",
    problemStatement: "You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
    realWorldApplication: "Grid walkway path counting, robot stride planning, financial compound step interest periods, and combinatorial tiling problems.",
    prerequisites: ["Recursion", "State transition equation formulation"],
    stepByStepExplanation: [
      "Define state: `dp[i]` = number of distinct ways to reach step i.",
      "To reach step i, you could have arrived from step `i - 1` (by taking 1 step) or from step `i - 2` (by taking 2 steps).",
      "Recurrence relation: `dp[i] = dp[i - 1] + dp[i - 2]`.",
      "Base cases: `dp[1] = 1` (1 way: [1]), `dp[2] = 2` (2 ways: [1+1, 2]).",
      "Compute iteratively up to n using rolling variables.",
      "Extendable to variable step sizes (1, 2, or 3 steps: Tribonacci)."
    ],
    pseudocode: `function climbStairs(n):
    if n <= 2: return n
    first = 1
    second = 2
    for i from 3 to n:
        third = first + second
        first = second
        second = third
    return second`,
    javaImplementation: `public class ClimbingStairs {
    // Space-Optimized O(n) Time, O(1) Space
    public static int climbStairs(int n) {
        if (n <= 2) return n;

        int first = 1;  // Ways to reach step 1
        int second = 2; // Ways to reach step 2

        for (int i = 3; i <= n; i++) {
            int third = first + second;
            first = second;
            second = third;
        }

        return second;
    }

    // Extended version: Variable step choices (e.g. 1, 2, or 3 steps at a time)
    public static int climbStairsWithSteps(int n, int[] stepSizes) {
        int[] dp = new int[n + 1];
        dp[0] = 1; // Base case: 1 way to stay at ground (take 0 steps)

        for (int i = 1; i <= n; i++) {
            for (int step : stepSizes) {
                if (i - step >= 0) {
                    dp[i] += dp[i - step];
                }
            }
        }

        return dp[n];
    }

    public static void main(String[] args) {
        int n = 5;
        System.out.println("Distinct ways to climb " + n + " stairs (1 or 2 steps): " + climbStairs(n));

        int[] multiSteps = {1, 2, 3};
        System.out.println("Ways to climb " + n + " stairs allowing steps {1, 2, 3}: " +
            climbStairsWithSteps(n, multiSteps));
    }
}`,
    sampleInput: "n = 5 stairs; allowed steps: [1, 2]",
    expectedOutput: "Distinct ways to climb 5 stairs (1 or 2 steps): 8\nWays to climb 5 stairs allowing steps {1, 2, 3}: 13",
    codeExplanation: "1. For n = 5, the ways are: 1+1+1+1+1, 1+1+1+2, 1+1+2+1, 1+2+1+1, 2+1+1+1, 1+2+2, 2+1+2, 2+2+1 -> Total 8 ways.\n2. Rolling integer variables `first` and `second` prevent allocating an unnecessary array.\n3. `climbStairsWithSteps` generalizes the algorithm into the standard Unbounded Knapsack / Coin Change pattern.",
    timeComplexity: {
      best: "O(n) - Single loop.",
      average: "O(n) - Linear time.",
      worst: "O(n) - Linear in step count.",
      note: "Standard optimal complexity."
    },
    spaceComplexity: {
      value: "O(1)",
      note: "Two integer variables maintain running state."
    },
    advantages: [
      "Constant O(1) space footprint.",
      "Clear foundation for all 1D linear DP problems.",
      "Instantly generalizable to variable step sizes."
    ],
    limitations: [
      "For massive n (n > 10^9), matrix exponentiation O(log n) is needed."
    ],
    edgeCases: [
      "n = 1: 1 way.",
      "n = 2: 2 ways.",
      "n = 0: 0 or 1 depending on convention."
    ],
    practiceProblems: [
      { title: "70. Climbing Stairs", difficulty: "Easy", link: "https://leetcode.com/problems/climbing-stairs/" },
      { title: "746. Min Cost Climbing Stairs", difficulty: "Easy", link: "https://leetcode.com/problems/min-cost-climbing-stairs/" },
      { title: "1137. N-th Tribonacci Number", difficulty: "Easy", link: "https://leetcode.com/problems/n-th-tribonacci-number/" }
    ]
  },

  "knapsack-01": {
    id: "knapsack-01",
    title: "0/1 Knapsack Problem (Bounded Choice DP)",
    category: "dynamic-programming",
    categoryTitle: "Dynamic Programming",
    subcategory: "Knapsack Variants",
    slug: "knapsack-01",
    difficulty: "Medium",
    hasVisualizer: true,
    shortDescription: "Maximizing total value of items placed in a weight-constrained knapsack where each item can either be taken once or skipped entirely.",
    problemStatement: "Given N items with weights and values, and a maximum weight capacity W, find the maximum value subset of items such that the total weight does not exceed W. Unlike Fractional Knapsack, items cannot be divided: you either take an item (1) or leave it (0).",
    realWorldApplication: "Capital budgeting investment portfolios, cargo aircraft payload weight distribution, server cloud VM provisioning under RAM/CPU limits, and feature selection under latency budgets.",
    prerequisites: ["Dynamic programming foundations", "2D table transitions", "Decision tree logic"],
    stepByStepExplanation: [
      "Define state: `dp[i][w]` = maximum value achievable using a subset of the first i items with knapsack capacity w.",
      "For item i (having weight `wt[i-1]` and value `val[i-1]`):",
      "Case 1 (Item too heavy): if `wt[i-1] > w`, we cannot take it: `dp[i][w] = dp[i-1][w]`.",
      "Case 2 (Can take): we can either exclude it (`dp[i-1][w]`) or include it (`val[i-1] + dp[i-1][w - wt[i-1]]`).",
      "Recurrence: `dp[i][w] = max(dp[i-1][w], val[i-1] + dp[i-1][w - wt[i-1]])`.",
      "Space Optimization: notice each row only depends on the row directly above it; iterating capacity w backwards from W down to `wt[i-1]` compresses the table into a single 1D array `dp[w]`."
    ],
    pseudocode: `function knapsack(W, wt, val, n):
    dp = array of size (W + 1) initialized to 0
    for i from 0 to n - 1:
        for w from W down to wt[i]:
            dp[w] = max(dp[w], val[i] + dp[w - wt[i]])
    return dp[W]`,
    javaImplementation: `import java.util.*;

public class Knapsack01 {
    // 1. Standard 2D DP Table (Intuitive + Allows Path Reconstruction)
    public static int knapsack2D(int W, int[] wt, int[] val, int n) {
        int[][] dp = new int[n + 1][W + 1];

        for (int i = 1; i <= n; i++) {
            for (int w = 1; w <= W; w++) {
                if (wt[i - 1] <= w) {
                    // Maximum of including item (i-1) vs excluding item (i-1)
                    dp[i][w] = Math.max(
                        val[i - 1] + dp[i - 1][w - wt[i - 1]],
                        dp[i - 1][w]
                    );
                } else {
                    // Item too heavy for current sub-capacity
                    dp[i][w] = dp[i - 1][w];
                }
            }
        }

        return dp[n][W];
    }

    // 2. Space-Optimized 1D DP Array - O(n * W) Time, O(W) Space
    public static int knapsack1D(int W, int[] wt, int[] val, int n) {
        int[] dp = new int[W + 1];

        for (int i = 0; i < n; i++) {
            // Traverse backwards so previous states from current item are not overwritten
            for (int w = W; w >= wt[i]; w--) {
                dp[w] = Math.max(dp[w], val[i] + dp[w - wt[i]]);
            }
        }

        return dp[W];
    }

    public static void main(String[] args) {
        int[] val = {60, 100, 120};
        int[] wt = {10, 20, 30};
        int W = 50;
        int n = val.length;

        System.out.println("Items: (wt:10, val:60), (wt:20, val:100), (wt:30, val:120)");
        System.out.println("Capacity: " + W);

        int maxVal2D = knapsack2D(W, wt, val, n);
        int maxVal1D = knapsack1D(W, wt, val, n);

        System.out.println("Maximum Value (2D DP): " + maxVal2D);
        System.out.println("Maximum Value (1D Optimized): " + maxVal1D);
        System.out.println("Optimal selection is item 2 (wt 20) + item 3 (wt 30) = wt 50, val 220.");
    }
}`,
    sampleInput: "Capacity W = 50. Items: [wt:10, val:60], [wt:20, val:100], [wt:30, val:120]",
    expectedOutput: "Items: (wt:10, val:60), (wt:20, val:100), (wt:30, val:120)\nCapacity: 50\nMaximum Value (2D DP): 220\nMaximum Value (1D Optimized): 220\nOptimal selection is item 2 (wt 20) + item 3 (wt 30) = wt 50, val 220.",
    codeExplanation: "1. Notice that taking items 2 and 3 gives total weight 20 + 30 = 50 and value 100 + 120 = 220, beating item 1 + 3 (wt 40, val 180).\n2. The backwards iteration `for (int w = W; w >= wt[i]; w--)` in 1D DP prevents reusing the same item multiple times, enforcing the strict 0/1 invariant.\n3. Space requirement drops from O(n * W) to just O(W).",
    timeComplexity: {
      best: "O(n * W) - Pseudo-polynomial runtime.",
      average: "O(n * W) - Nested loops through items and weight capacities.",
      worst: "O(n * W) - Table fill.",
      note: "Pseudo-polynomial because runtime depends on numeric capacity W."
    },
    spaceComplexity: {
      value: "O(W) for 1D optimized; O(n * W) for 2D table",
      note: "Single array of size W + 1 suffices."
    },
    advantages: [
      "Guarantees globally optimal discrete selection where greedy fails.",
      "1D space optimization makes memory footprint negligible.",
      "Standard template for subset sum, partition equal subset, and target sum."
    ],
    limitations: [
      "Pseudo-polynomial: if capacity W is extremely large (e.g. 10^9), table allocation fails (requires meet-in-the-middle or branch-and-bound)."
    ],
    edgeCases: [
      "Capacity W = 0: returns 0.",
      "Zero items (n = 0): returns 0.",
      "All item weights greater than W: returns 0 safely."
    ],
    practiceProblems: [
      { title: "416. Partition Equal Subset Sum", difficulty: "Medium", link: "https://leetcode.com/problems/partition-equal-subset-sum/" },
      { title: "494. Target Sum", difficulty: "Medium", link: "https://leetcode.com/problems/target-sum/" },
      { title: "1049. Last Stone Weight II", difficulty: "Medium", link: "https://leetcode.com/problems/last-stone-weight-ii/" }
    ]
  },

  "longest-common-subsequence": {
    id: "longest-common-subsequence",
    title: "Longest Common Subsequence (LCS & String Alignment)",
    category: "dynamic-programming",
    categoryTitle: "Dynamic Programming",
    subcategory: "2D String DP",
    slug: "longest-common-subsequence",
    difficulty: "Medium",
    hasVisualizer: true,
    shortDescription: "Finding the length of the longest subsequence present in both strings in the same relative order (not necessarily contiguous).",
    problemStatement: "Given two strings text1 and text2, return the length of their longest common subsequence. A subsequence is a new string generated from the original string with some characters deleted without changing the relative order of remaining characters.",
    realWorldApplication: "Git diff and merge-conflict resolution, bioinformatics DNA/RNA similarity scoring (BLAST, Smith-Waterman), plagiarism detection, and spell checker autocorrection.",
    prerequisites: ["2D grid DP table", "String character indexing", "Optimal substructure"],
    stepByStepExplanation: [
      "Let `dp[i][j]` be the length of the LCS of `text1[0..i-1]` and `text2[0..j-1]`.",
      "Base cases: `dp[0][j] = 0` and `dp[i][0] = 0` (empty string has LCS 0 with any string).",
      "Character match: if `text1.charAt(i - 1) == text2.charAt(j - 1)`, the character contributes 1 to the LCS: `dp[i][j] = 1 + dp[i - 1][j - 1]`.",
      "Character mismatch: if characters differ, take the best of skipping from text1 or skipping from text2: `dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])`.",
      "After table fill, `dp[m][n]` holds the maximum LCS length.",
      "Backtrack from `(m, n)` to `(0, 0)` following the matched choices to reconstruct the exact LCS string."
    ],
    pseudocode: `function LCS(s1, s2):
    m = length(s1), n = length(s2)
    dp = 2D array of size (m+1) x (n+1)
    for i from 1 to m:
        for j from 1 to n:
            if s1[i-1] == s2[j-1]:
                dp[i][j] = 1 + dp[i-1][j-1]
            else:
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])
    return dp[m][n]`,
    javaImplementation: `public class LongestCommonSubsequence {
    // Compute length and reconstruct actual LCS string
    public static class LCSResult {
        public int length;
        public String sequence;

        public LCSResult(int length, String sequence) {
            this.length = length;
            this.sequence = sequence;
        }
    }

    public static LCSResult findLCS(String text1, String text2) {
        int m = text1.length();
        int n = text2.length();
        int[][] dp = new int[m + 1][n + 1];

        // 1. Build DP Table
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                    dp[i][j] = 1 + dp[i - 1][j - 1];
                } else {
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
                }
            }
        }

        // 2. Reconstruct LCS String via Backtracking
        StringBuilder sb = new StringBuilder();
        int i = m, j = n;
        while (i > 0 && j > 0) {
            if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                sb.append(text1.charAt(i - 1));
                i--;
                j--;
            } else if (dp[i - 1][j] > dp[i][j - 1]) {
                i--;
            } else {
                j--;
            }
        }

        return new LCSResult(dp[m][n], sb.reverse().toString());
    }

    public static void main(String[] args) {
        String s1 = "abcde";
        String s2 = "ace";

        LCSResult res = findLCS(s1, s2);
        System.out.println("String 1: " + s1);
        System.out.println("String 2: " + s2);
        System.out.println("LCS Length: " + res.length);
        System.out.println("Reconstructed LCS String: \\\"" + res.sequence + "\\\"");

        System.out.println();
        String dna1 = "AGGTAB";
        String dna2 = "GXTXAYB";
        LCSResult dnaRes = findLCS(dna1, dna2);
        System.out.println("DNA 1: " + dna1 + " | DNA 2: " + dna2);
        System.out.println("LCS Length: " + dnaRes.length + " | Sequence: \\\"" + dnaRes.sequence + "\\\"");
    }
}`,
    sampleInput: "text1 = \"abcde\", text2 = \"ace\"; text1 = \"AGGTAB\", text2 = \"GXTXAYB\"",
    expectedOutput: "String 1: abcde\nString 2: ace\nLCS Length: 3\nReconstructed LCS String: \"ace\"\n\nDNA 1: AGGTAB | DNA 2: GXTXAYB\nLCS Length: 4 | Sequence: \"GTAB\"",
    codeExplanation: "1. For 'abcde' and 'ace', characters 'a', 'c', and 'e' match sequentially, yielding length 3.\n2. For 'AGGTAB' and 'GXTXAYB', matching 'G', 'T', 'A', 'B' produces LCS 'GTAB' with length 4.\n3. Reconstructing the sequence backtracks through the grid: matches take diagonal steps, mismatches move towards the larger adjacent cell.",
    timeComplexity: {
      best: "O(m * n) - All grid cells populated.",
      average: "O(m * n) - Quadratic in string lengths.",
      worst: "O(m * n) - Standard 2D table fill.",
      note: "m and n are string lengths."
    },
    spaceComplexity: {
      value: "O(m * n) for 2D reconstruction, O(min(m, n)) for length only.",
      note: "Length calculation only requires 2 rows."
    },
    advantages: [
      "Robust mathematical foundation for diff engines and alignment.",
      "Easily reconstructed into actual matching characters.",
      "Foundation for Edit Distance (Levenshtein) and Shortest Common Supersequence."
    ],
    limitations: [
      "Quadratic time O(m * n) can be slow for massive chromosome sequences (Hirschberg's algorithm reduces memory)."
    ],
    edgeCases: [
      "Completely identical strings: LCS length equals string length.",
      "Completely disjoint strings (no common chars): LCS length is 0.",
      "Empty string input: length is 0."
    ],
    practiceProblems: [
      { title: "1143. Longest Common Subsequence", difficulty: "Medium", link: "https://leetcode.com/problems/longest-common-subsequence/" },
      { title: "583. Delete Operation for Two Strings", difficulty: "Medium", link: "https://leetcode.com/problems/delete-operation-for-two-strings/" },
      { title: "72. Edit Distance", difficulty: "Medium", link: "https://leetcode.com/problems/edit-distance/" }
    ]
  },

  "longest-increasing-subsequence": {
    id: "longest-increasing-subsequence",
    title: "Longest Increasing Subsequence (LIS - O(N^2) DP vs O(N log N) Patience Sorting)",
    category: "dynamic-programming",
    categoryTitle: "Dynamic Programming",
    subcategory: "Subsequence DP",
    slug: "longest-increasing-subsequence",
    difficulty: "Medium",
    hasVisualizer: false,
    shortDescription: "Finding the length of the longest strictly increasing subsequence in an array, contrasting O(N^2) dynamic programming with optimal O(N log N) binary search patience sorting.",
    problemStatement: "Given an integer array nums, return the length of the longest strictly increasing subsequence. Implement both the standard O(N^2) Dynamic Programming approach and the optimal O(N log N) Patience Sorting / Binary Search algorithm.",
    realWorldApplication: "Card solitaire game algorithms (Patience sorting), stock market longest bull run trends, highway vehicle speed radar sequence analysis, and box nesting stack scheduling.",
    prerequisites: ["Binary search (lower bound)", "Subsequence concepts", "DP state transitions"],
    stepByStepExplanation: [
      "Approach 1 (O(N^2) DP):",
      "Let `dp[i]` be the length of the LIS ending at index i.",
      "Initialize all `dp[i] = 1` (single element is LIS of length 1).",
      "For each i from 1 to N-1, check all previous indices j from 0 to i-1: if `nums[j] < nums[i]`, update `dp[i] = max(dp[i], dp[j] + 1)`.",
      "Approach 2 (O(N log N) Patience Sorting / Binary Search):",
      "Maintain a list `tails` where `tails[k]` stores the smallest tail of all increasing subsequences of length `k + 1` found so far.",
      "For each num in nums: binary search in `tails` for the first element >= num.",
      "If num is larger than all elements in `tails`, append it (extends LIS).",
      "Otherwise, replace that element with num (tightens tail for future potential extensions).",
      "Final length of `tails` IS the length of the LIS!"
    ],
    pseudocode: `function lengthOfLIS_BinarySearch(nums):
    tails = []
    for x in nums:
        idx = binarySearchLowerBound(tails, x)
        if idx == length(tails):
            tails.append(x)
        else:
            tails[idx] = x
    return length(tails)`,
    javaImplementation: `import java.util.*;

public class LongestIncreasingSubsequence {
    // 1. Standard O(n^2) Dynamic Programming
    public static int lengthOfLIS_DP(int[] nums) {
        if (nums == null || nums.length == 0) return 0;

        int n = nums.length;
        int[] dp = new int[n];
        Arrays.fill(dp, 1);
        int maxLIS = 1;

        for (int i = 1; i < n; i++) {
            for (int j = 0; j < i; j++) {
                if (nums[j] < nums[i]) {
                    dp[i] = Math.max(dp[i], dp[j] + 1);
                }
            }
            maxLIS = Math.max(maxLIS, dp[i]);
        }

        return maxLIS;
    }

    // 2. Optimal O(n log n) Patience Sorting with Binary Search
    public static int lengthOfLIS_BinarySearch(int[] nums) {
        if (nums == null || nums.length == 0) return 0;

        List<Integer> tails = new ArrayList<>();

        for (int num : nums) {
            // Binary search for position in tails
            int left = 0, right = tails.size() - 1;
            int pos = tails.size();

            while (left <= right) {
                int mid = left + (right - left) / 2;
                if (tails.get(mid) >= num) {
                    pos = mid;
                    right = mid - 1;
                } else {
                    left = mid + 1;
                }
            }

            if (pos == tails.size()) {
                tails.add(num);
            } else {
                tails.set(pos, num);
            }
        }

        return tails.size();
    }

    public static void main(String[] args) {
        int[] nums = {10, 9, 2, 5, 3, 7, 101, 18};

        System.out.println("Array: " + Arrays.toString(nums));
        System.out.println("LIS Length (O(n^2) DP):            " + lengthOfLIS_DP(nums));
        System.out.println("LIS Length (O(n log n) Binary Search): " + lengthOfLIS_BinarySearch(nums));
        System.out.println("One valid LIS is [2, 3, 7, 101] or [2, 3, 7, 18], both having length 4.");
    }
}`,
    sampleInput: "nums = [10, 9, 2, 5, 3, 7, 101, 18]",
    expectedOutput: "Array: [10, 9, 2, 5, 3, 7, 101, 18]\nLIS Length (O(n^2) DP):            4\nLIS Length (O(n log n) Binary Search): 4\nOne valid LIS is [2, 3, 7, 101] or [2, 3, 7, 18], both having length 4.",
    codeExplanation: "1. For the sample array, an increasing subsequence is [2, 3, 7, 18] with length 4.\n2. In the binary search approach, `tails` evolves as:\n   num 10: [10]\n   num 9:  [9]\n   num 2:  [2]\n   num 5:  [2, 5]\n   num 3:  [2, 3] (replaces 5 to keep smaller tail)\n   num 7:  [2, 3, 7]\n   num 101:[2, 3, 7, 101]\n   num 18: [2, 3, 7, 18] (replaces 101)\n3. Length of tails is 4, achieving optimal O(n log n) runtime.",
    timeComplexity: {
      best: "O(n log n) - Binary search takes log(tails.size()) for each of the N elements.",
      average: "O(n log n) - Optimal patience sorting.",
      worst: "O(n log n) - Even for strictly decreasing array.",
      note: "Standard DP takes O(n^2); binary search reduces to O(n log n)."
    },
    spaceComplexity: {
      value: "O(n)",
      note: "Tails list contains at most N elements."
    },
    advantages: [
      "O(n log n) execution easily handles N = 100,000.",
      "Patience sorting is an elegant card trick connection to combinatorics.",
      "Extends directly to 2D Russian Doll Envelopes problem."
    ],
    limitations: [
      "The `tails` array in O(n log n) stores smallest tails, not the exact elements of the actual subsequence (reconstruction requires parent pointer array)."
    ],
    edgeCases: [
      "Strictly decreasing array [5, 4, 3, 2, 1]: LIS length is 1.",
      "Already strictly increasing array [1, 2, 3, 4, 5]: LIS length is N.",
      "Single element array: LIS length is 1."
    ],
    practiceProblems: [
      { title: "300. Longest Increasing Subsequence", difficulty: "Medium", link: "https://leetcode.com/problems/longest-increasing-subsequence/" },
      { title: "354. Russian Doll Envelopes", difficulty: "Hard", link: "https://leetcode.com/problems/russian-doll-envelopes/" },
      { title: "673. Number of Longest Increasing Subsequence", difficulty: "Medium", link: "https://leetcode.com/problems/number-of-longest-increasing-subsequence/" }
    ]
  },

  "coin-change": {
    id: "coin-change",
    title: "Coin Change (Fewest Coins & Number of Combinations)",
    category: "dynamic-programming",
    categoryTitle: "Dynamic Programming",
    subcategory: "Unbounded Knapsack",
    slug: "coin-change",
    difficulty: "Medium",
    hasVisualizer: false,
    shortDescription: "Solving both Coin Change variants using Unbounded Knapsack DP: 1. Fewest coins needed to make amount, and 2. Total distinct coin combinations.",
    problemStatement: "Given an integer array of coin denominations coins and an integer amount representing a total sum: 1. Calculate the fewest number of coins needed to make up that amount (return -1 if impossible). 2. Calculate the number of distinct combinations that make up that amount.",
    realWorldApplication: "ATM automated teller cash dispenser denominations, currency change dispensing in vending machines, and optimal packet fragmentation across network MTUs.",
    prerequisites: ["Dynamic programming memoization & tabulation", "Unbounded knapsack concept"],
    stepByStepExplanation: [
      "Coin Change 1 (Minimum Coins):",
      "Let `dp[i]` = minimum coins needed to make amount i.",
      "Initialize `dp[0] = 0` and all other entries to `amount + 1` (representing infinity).",
      "For each amount i from 1 to target amount, and for each coin c:",
      "If `i >= c`: `dp[i] = min(dp[i], 1 + dp[i - c])`.",
      "If `dp[amount] > amount`, return -1; otherwise return `dp[amount]`.",
      "Coin Change 2 (Number of Ways):",
      "Let `ways[i]` = total distinct ways to form amount i.",
      "Outer loop iterates through coins; inner loop iterates amount from coin to target amount: `ways[i] += ways[i - coin]`.",
      "Iterating coins on the outer loop guarantees combination order (prevents permutation duplicates like {1, 2} and {2, 1})."
    ],
    pseudocode: `function minCoins(coins, amount):
    dp = array of size (amount + 1) filled with (amount + 1)
    dp[0] = 0
    for i from 1 to amount:
        for c in coins:
            if i >= c:
                dp[i] = min(dp[i], 1 + dp[i - c])
    return dp[amount] > amount ? -1 : dp[amount]`,
    javaImplementation: `import java.util.*;

public class CoinChange {
    // 1. Coin Change I: Minimum Coins to Make Amount - O(amount * n)
    public static int coinChangeMin(int[] coins, int amount) {
        int max = amount + 1;
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, max);
        dp[0] = 0; // 0 coins needed for amount 0

        for (int i = 1; i <= amount; i++) {
            for (int coin : coins) {
                if (i >= coin) {
                    dp[i] = Math.min(dp[i], 1 + dp[i - coin]);
                }
            }
        }

        return dp[amount] > amount ? -1 : dp[amount];
    }

    // 2. Coin Change II: Number of Combinations to Make Amount - O(amount * n)
    public static int changeWays(int amount, int[] coins) {
        int[] dp = new int[amount + 1];
        dp[0] = 1; // 1 way to make amount 0 (choose no coins)

        // Outer loop by coins ensures combinations (not permutations)
        for (int coin : coins) {
            for (int i = coin; i <= amount; i++) {
                dp[i] += dp[i - coin];
            }
        }

        return dp[amount];
    }

    public static void main(String[] args) {
        int[] coins = {1, 2, 5};
        int amount = 11;

        System.out.println("Coins available: " + Arrays.toString(coins));
        System.out.println("Target Amount: " + amount);

        int minCoins = coinChangeMin(coins, amount);
        System.out.println("1. Minimum Coins Required: " + minCoins); // 5 + 5 + 1 = 3 coins

        int ways = changeWays(5, coins);
        System.out.println("2. Total Combinations to form Amount 5: " + ways); // 4 combinations: [5], [2,2,1], [2,1,1,1], [1,1,1,1,1]

        int[] impossibleCoins = {2};
        int impossibleAmount = 3;
        System.out.println("\\nCoins: [2], Target: 3 -> Result: " +
            coinChangeMin(impossibleCoins, impossibleAmount) + " (Impossible)");
    }
}`,
    sampleInput: "Coins = [1, 2, 5], Amount = 11; Coins = [1, 2, 5], Amount = 5; Coins = [2], Amount = 3",
    expectedOutput: "Coins available: [1, 2, 5]\nTarget Amount: 11\n1. Minimum Coins Required: 3\n2. Total Combinations to form Amount 5: 4\n\nCoins: [2], Target: 3 -> Result: -1 (Impossible)",
    codeExplanation: "1. For Amount 11 with [1, 2, 5], greedy choice of 5 + 5 + 1 = 3 coins is optimal.\n2. For Amount 5 combinations, using coin on outer loop prevents counting [1, 2, 2] and [2, 1, 2] separately.\n3. Initializing with `amount + 1` acts as a sentinel for infinity without risk of 32-bit integer addition overflow.\n4. Clean 1D array DP space complexity.",
    timeComplexity: {
      best: "O(amount * n) - Nested loops through amount and coin denominations.",
      average: "O(amount * n) - Standard unbounded knapsack complexity.",
      worst: "O(amount * n) - All transitions evaluated.",
      note: "n is number of coin denominations."
    },
    spaceComplexity: {
      value: "O(amount)",
      note: "Single 1D array of size amount + 1."
    },
    advantages: [
      "Avoids integer overflow issues using sentinel `amount + 1` instead of `Integer.MAX_VALUE`.",
      "Clear distinction between combinations (outer coin loop) and permutations (inner coin loop).",
      "Handles infinite supply of each coin type cleanly."
    ],
    limitations: [
      "If amount is huge (e.g. 10^9), linear DP in amount is not feasible."
    ],
    edgeCases: [
      "Amount = 0: 0 coins needed, 1 combination.",
      "Target amount cannot be formed: returns -1 cleanly.",
      "Coin larger than amount: skipped safely by `i >= coin` condition."
    ],
    practiceProblems: [
      { title: "322. Coin Change", difficulty: "Medium", link: "https://leetcode.com/problems/coin-change/" },
      { title: "518. Coin Change II", difficulty: "Medium", link: "https://leetcode.com/problems/coin-change-ii/" },
      { title: "279. Perfect Squares", difficulty: "Medium", link: "https://leetcode.com/problems/perfect-squares/" }
    ]
  }
};
