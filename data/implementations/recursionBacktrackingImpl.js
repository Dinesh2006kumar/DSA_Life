// Java Implementations and Complete Content for Recursion & Backtracking Module

export const RECURSION_BACKTRACKING_IMPLEMENTATIONS = {
  "subsets-power-set": {
    id: "subsets-power-set",
    title: "Subsets & Power Set Generation (Include / Exclude Backtracking)",
    category: "recursion-backtracking",
    categoryTitle: "Recursion & Backtracking",
    subcategory: "Subsets & Combinations",
    slug: "subsets-power-set",
    difficulty: "Medium",
    hasVisualizer: false,
    shortDescription: "Generating all 2^N subsets of a given set using binary decision-tree backtracking and bit manipulation.",
    problemStatement: "Given an integer array nums of unique elements, return all possible subsets (the power set) containing no duplicate subsets in any order. Formulate both the state-space backtracking recursion and the iterative bitmask approach.",
    realWorldApplication: "Feature selection in machine learning, combinatorial optimization, knapsack exploration, security permission permission-set evaluation, and circuit test-pattern generation.",
    prerequisites: ["Recursion fundamentals", "Backtracking choice/undo pattern", "Bitwise operators (AND, Shift)"],
    stepByStepExplanation: [
      "Decision Tree (Include / Exclude): At each index i from 0 to N-1, there are two distinct choices: include nums[i] in the current subset, or exclude it.",
      "Backtracking: Add `new ArrayList<>(current)` to global result list.",
      "Iterate `for j from index to N-1`: append nums[j] to current subset, recursively call for next index `j + 1`, and then backtrack by removing the last element.",
      "Bitmask Approach: An array of size N has exactly 2^N subsets. Iterate integer mask from 0 to (1 << N) - 1: if j-th bit is set, include nums[j].",
      "Both methods yield all 2^N subsets."
    ],
    pseudocode: `function backtrack(start, current, nums, result):
    result.append(copy of current)
    for i from start to length(nums) - 1:
        current.append(nums[i])
        backtrack(i + 1, current, nums, result)
        current.pop() // undo choice`,
    javaImplementation: `import java.util.*;

public class SubsetsPowerSet {
    // 1. Backtracking State-Space Tree Exploration
    public static List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        backtrack(0, nums, new ArrayList<>(), result);
        return result;
    }

    private static void backtrack(int start, int[] nums, List<Integer> current, List<List<Integer>> result) {
        // Every state in the decision tree represents a valid subset
        result.add(new ArrayList<>(current));

        for (int i = start; i < nums.length; i++) {
            // Choice: Include nums[i]
            current.add(nums[i]);
            // Recurse to next index
            backtrack(i + 1, nums, current, result);
            // Undo choice (Backtrack)
            current.remove(current.size() - 1);
        }
    }

    // 2. Bit Manipulation Approach: 0 to 2^N - 1
    public static List<List<Integer>> subsetsBitmask(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        int n = nums.length;
        int totalSubsets = 1 << n; // 2^n

        for (int mask = 0; mask < totalSubsets; mask++) {
            List<Integer> subset = new ArrayList<>();
            for (int i = 0; i < n; i++) {
                if ((mask & (1 << i)) != 0) {
                    subset.add(nums[i]);
                }
            }
            result.add(subset);
        }
        return result;
    }

    public static void main(String[] args) {
        int[] nums = {1, 2, 3};

        List<List<Integer>> backtrackResult = subsets(nums);
        System.out.println("Subsets generated via Backtracking (Count: " + backtrackResult.size() + "):");
        System.out.println(backtrackResult);

        List<List<Integer>> bitmaskResult = subsetsBitmask(nums);
        System.out.println("\\nSubsets generated via Bitmask (Count: " + bitmaskResult.size() + "):");
        System.out.println(bitmaskResult);
    }
}`,
    sampleInput: "nums = [1, 2, 3]",
    expectedOutput: "Subsets generated via Backtracking (Count: 8):\n[[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]\n\nSubsets generated via Bitmask (Count: 8):\n[[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]",
    codeExplanation: "1. The state-space decision tree branches for each element. Notice `result.add(new ArrayList<>(current))` creates a snapshot copy because `current` is mutated in place.\n2. `current.remove(current.size() - 1)` restores state when ascending back up the recursive call stack.\n3. The bitmask method maps every integer from 0 to 7 to its binary representation: 000=[], 001=[1], 010=[2], 011=[1,2], etc.\n4. Total subsets is mathematically guaranteed to be exactly 2^n.",
    timeComplexity: {
      best: "O(n * 2^n) - Must construct all 2^n subsets of average length n/2.",
      average: "O(n * 2^n) - Standard exponential subset bound.",
      worst: "O(n * 2^n) - Copies each subset to result list.",
      note: "There are 2^n subsets; copying each takes up to O(n) operations."
    },
    spaceComplexity: {
      value: "O(n)",
      note: "Auxiliary recursion call stack bounded by depth n."
    },
    advantages: [
      "Systematic backtracking avoids missing any subset.",
      "Bitmask alternative requires zero recursion stack memory.",
      "Easily modified to handle subsets with duplicates (using sorting and duplicate skipping)."
    ],
    limitations: [
      "Exponential growth 2^n limits practical computation to n <= 22."
    ],
    edgeCases: [
      "Empty input array returns single empty subset [[]].",
      "Single element array returns [[], [element]].",
      "Negative numbers and zeros handled without discrepancy."
    ],
    practiceProblems: [
      { title: "78. Subsets", difficulty: "Medium", link: "https://leetcode.com/problems/subsets/" },
      { title: "90. Subsets II", difficulty: "Medium", link: "https://leetcode.com/problems/subsets-ii/" },
      { title: "77. Combinations", difficulty: "Medium", link: "https://leetcode.com/problems/combinations/" }
    ]
  },

  "permutations": {
    id: "permutations",
    title: "Permutations of an Array (Backtracking & Swapping)",
    category: "recursion-backtracking",
    categoryTitle: "Recursion & Backtracking",
    subcategory: "Permutations",
    slug: "permutations",
    difficulty: "Medium",
    hasVisualizer: false,
    shortDescription: "Generating all N! distinct orderings of an array using backtracking with visited state tracking or in-place element swapping.",
    problemStatement: "Given an array nums of distinct integers, return all possible permutations (all N! arrangements) in any order using a recursive backtracking algorithm.",
    realWorldApplication: "Traveling Salesperson Problem brute force testing, cryptography anagram solving, genetic sequence reordering, and routing path combinatorial benchmarking.",
    prerequisites: ["Recursion", "Backtracking undo mechanics", "Factorial growth rates"],
    stepByStepExplanation: [
      "At depth 0, choose any of the N elements for the first slot.",
      "At depth 1, choose any of the remaining N-1 elements for the second slot.",
      "Continue recursively until the current permutation reaches length N, then record it.",
      "State tracking: use a `boolean[] used` array to record which numbers are already in the current branch.",
      "After the recursive call returns, unmark `used[i] = false` and pop the element from `current` to explore alternative paths."
    ],
    pseudocode: `function backtrack(current, used, nums, result):
    if length(current) == length(nums):
        result.append(copy of current)
        return
    for i from 0 to length(nums) - 1:
        if used[i]: continue
        used[i] = true
        current.append(nums[i])
        backtrack(current, used, nums, result)
        current.pop()
        used[i] = false`,
    javaImplementation: `import java.util.*;

public class Permutations {
    // 1. Permutations using Boolean Visited Array
    public static List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        boolean[] used = new boolean[nums.length];
        backtrack(nums, new ArrayList<>(), used, result);
        return result;
    }

    private static void backtrack(int[] nums, List<Integer> current, boolean[] used, List<List<Integer>> result) {
        if (current.size() == nums.length) {
            result.add(new ArrayList<>(current));
            return;
        }

        for (int i = 0; i < nums.length; i++) {
            if (!used[i]) {
                used[i] = true;
                current.add(nums[i]);

                backtrack(nums, current, used, result);

                // Backtrack
                current.remove(current.size() - 1);
                used[i] = false;
            }
        }
    }

    // 2. In-Place Swapping (O(1) Auxiliary Space besides recursion stack)
    public static List<List<Integer>> permuteSwap(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        backtrackSwap(0, nums, result);
        return result;
    }

    private static void backtrackSwap(int index, int[] nums, List<List<Integer>> result) {
        if (index == nums.length) {
            List<Integer> list = new ArrayList<>();
            for (int num : nums) list.add(num);
            result.add(list);
            return;
        }

        for (int i = index; i < nums.length; i++) {
            swap(nums, index, i);
            backtrackSwap(index + 1, nums, result);
            swap(nums, index, i); // Backtrack swap
        }
    }

    private static void swap(int[] arr, int i, int j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }

    public static void main(String[] args) {
        int[] nums = {1, 2, 3};

        List<List<Integer>> res = permute(nums);
        System.out.println("Permutations of [1, 2, 3] (Total: " + res.size() + " = 3!):");
        for (List<Integer> p : res) {
            System.out.println("  " + p);
        }

        System.out.println("\\nPermute In-Place Swap verification matches size: " + permuteSwap(nums).size());
    }
}`,
    sampleInput: "nums = [1, 2, 3]",
    expectedOutput: "Permutations of [1, 2, 3] (Total: 6 = 3!):\n  [1, 2, 3]\n  [1, 3, 2]\n  [2, 1, 3]\n  [2, 3, 1]\n  [3, 1, 2]\n  [3, 2, 1]\n\nPermute In-Place Swap verification matches size: 6",
    codeExplanation: "1. Total branches equal N! = 3 * 2 * 1 = 6 leaf states.\n2. The `used` boolean array prevents placing the same element multiple times into a single permutation ordering.\n3. The swap technique achieves the exact same result in-place by swapping candidates into the active index, eliminating the auxiliary `List` and `used` array.\n4. Both approaches correctly unwind mutations upon backtracking.",
    timeComplexity: {
      best: "O(n * n!) - Must construct all n! permutations.",
      average: "O(n * n!) - Factorial complexity.",
      worst: "O(n * n!) - Copies each permutation of length n to result.",
      note: "n! leaves in the recursion tree; each leaf does O(n) copying."
    },
    spaceComplexity: {
      value: "O(n)",
      note: "Recursion depth is n; used boolean array is size n."
    },
    advantages: [
      "In-place swap method uses zero auxiliary data structures.",
      "Clean backtracking template easily adapted to permutations with duplicates (LeetCode 47).",
      "Guarantees all permutations without omission."
    ],
    limitations: [
      "Combinatorial explosion: N = 12 already exceeds 479 million permutations."
    ],
    edgeCases: [
      "Single element array returns [[element]].",
      "Two elements returns [[a, b], [b, a]]."
    ],
    practiceProblems: [
      { title: "46. Permutations", difficulty: "Medium", link: "https://leetcode.com/problems/permutations/" },
      { title: "47. Permutations II", difficulty: "Medium", link: "https://leetcode.com/problems/permutations-ii/" },
      { title: "31. Next Permutation", difficulty: "Medium", link: "https://leetcode.com/problems/next-permutation/" }
    ]
  },

  "n-queens": {
    id: "n-queens",
    title: "N-Queens Puzzle (Classic Constraint Satisfaction Backtracking)",
    category: "recursion-backtracking",
    categoryTitle: "Recursion & Backtracking",
    subcategory: "Constraint Backtracking",
    slug: "n-queens",
    difficulty: "Hard",
    hasVisualizer: true,
    shortDescription: "Placing N chess queens on an N×N chessboard such that no two queens attack each other (no shared row, column, or diagonal).",
    problemStatement: "The n-queens puzzle is the problem of placing n queens on an n x n chessboard such that no two queens attack each other. Given an integer n, return all distinct board configurations.",
    realWorldApplication: "VLSI chip circuit layout routing without cross-talk interference, radar beam directional frequency assignment, parallel job scheduling without resource contention, and constraint satisfaction problems (CSPs).",
    prerequisites: ["2D coordinate geometry", "Diagonals invariant mathematics", "Backtracking recursion"],
    stepByStepExplanation: [
      "Since every row must contain exactly one queen, place queens row by row from row 0 to n - 1.",
      "For row r, try placing a queen in column c from 0 to n - 1.",
      "Check safety in O(1):",
      "- Column constraint: no queen already in column c.",
      "- Main diagonal (\\): `row - col` is constant for all cells on the same top-left to bottom-right diagonal.",
      "- Anti-diagonal (/): `row + col` is constant for all cells on the same top-right to bottom-left diagonal.",
      "Use three boolean arrays (`cols`, `diag1`, `diag2`) to test validity in O(1) time.",
      "If safe, place queen, mark constraints, recurse to `row + 1`, and then unmark constraints (backtrack)."
    ],
    pseudocode: `function solveNQueens(row):
    if row == n:
        addBoardToResult()
        return
    for col from 0 to n - 1:
        if col in cols or (row - col) in diag1 or (row + col) in diag2:
            continue
        place queen at (row, col)
        mark col, diag1, diag2
        solveNQueens(row + 1)
        unmark and remove queen`,
    javaImplementation: `import java.util.*;

public class NQueens {
    private static List<List<String>> result;
    private static boolean[] cols;
    private static boolean[] diag1; // row - col + (n - 1)
    private static boolean[] diag2; // row + col
    private static char[][] board;

    public static List<List<String>> solveNQueens(int n) {
        result = new ArrayList<>();
        cols = new boolean[n];
        diag1 = new boolean[2 * n];
        diag2 = new boolean[2 * n];

        board = new char[n][n];
        for (int i = 0; i < n; i++) {
            Arrays.fill(board[i], '.');
        }

        solve(0, n);
        return result;
    }

    private static void solve(int row, int n) {
        if (row == n) {
            result.add(constructBoard(n));
            return;
        }

        for (int col = 0; col < n; col++) {
            int d1 = row - col + (n - 1);
            int d2 = row + col;

            // O(1) conflict check
            if (cols[col] || diag1[d1] || diag2[d2]) {
                continue;
            }

            // Place Queen
            board[row][col] = 'Q';
            cols[col] = true;
            diag1[d1] = true;
            diag2[d2] = true;

            // Recurse to next row
            solve(row + 1, n);

            // Backtrack: Remove Queen and clear constraints
            board[row][col] = '.';
            cols[col] = false;
            diag1[d1] = false;
            diag2[d2] = false;
        }
    }

    private static List<String> constructBoard(int n) {
        List<String> list = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            list.add(new String(board[i]));
        }
        return list;
    }

    public static void main(String[] args) {
        int n = 4;
        List<List<String>> solutions = solveNQueens(n);

        System.out.println("Total distinct solutions for " + n + "-Queens: " + solutions.size());
        for (int idx = 0; idx < solutions.size(); idx++) {
            System.out.println("\\nSolution #" + (idx + 1) + ":");
            for (String row : solutions.get(idx)) {
                System.out.println("  " + row);
            }
        }
    }
}`,
    sampleInput: "n = 4",
    expectedOutput: "Total distinct solutions for 4-Queens: 2\n\nSolution #1:\n  . Q . .\n  . . . Q\n  Q . . .\n  . . Q .\n\nSolution #2:\n  . . Q .\n  Q . . .\n  . . . Q\n  . Q . .",
    codeExplanation: "1. Placing row-by-row inherently eliminates row conflicts; only columns and diagonals require verification.\n2. Diagonals are tracked in O(1) time: major diagonal key is `row - col + (n - 1)` (offset by n-1 to prevent negative array indexing); minor diagonal key is `row + col`.\n3. When `row == n`, all n queens are safely placed, and the board configuration is recorded.\n4. Pruning cuts down search from n^n naive placements to valid branch permutations.",
    timeComplexity: {
      best: "O(n!) - Strong diagonal pruning eliminates invalid branches rapidly.",
      average: "O(n!) - Upper bounded by N! permutations.",
      worst: "O(n!) - Combinatorial branch exploration.",
      note: "Significantly faster than brute force O(n^n) due to early branch abandonment."
    },
    spaceComplexity: {
      value: "O(n^2) for board storage, O(n) for constraint arrays and recursion stack.",
      note: "Total auxiliary memory is linear in board dimension."
    },
    advantages: [
      "O(1) diagonal lookup arrays eliminate expensive board scans.",
      "Finds all valid configurations without duplicate representations.",
      "Classic template for constraint satisfaction problems (CSPs)."
    ],
    limitations: [
      "Still exponential time complexity; n > 16 becomes computationally heavy for exhaustive generation."
    ],
    edgeCases: [
      "n = 1: exactly 1 solution ['Q'].",
      "n = 2 and n = 3: mathematically 0 valid solutions.",
      "n = 4: first non-trivial board with 2 solutions."
    ],
    practiceProblems: [
      { title: "51. N-Queens", difficulty: "Hard", link: "https://leetcode.com/problems/n-queens/" },
      { title: "52. N-Queens II", difficulty: "Hard", link: "https://leetcode.com/problems/n-queens-ii/" },
      { title: "37. Sudoku Solver", difficulty: "Hard", link: "https://leetcode.com/problems/sudoku-solver/" }
    ]
  },

  "sudoku-solver": {
    id: "sudoku-solver",
    title: "Sudoku Solver (Exact Cover & Grid Backtracking)",
    category: "recursion-backtracking",
    categoryTitle: "Recursion & Backtracking",
    subcategory: "Grid Backtracking",
    slug: "sudoku-solver",
    difficulty: "Hard",
    hasVisualizer: false,
    shortDescription: "Solving 9×9 Sudoku puzzles using recursive backtracking with row, column, and 3×3 subgrid constraint propagation.",
    problemStatement: "Write a program to solve a Sudoku puzzle by filling the empty cells (marked with '.'). A valid solution must satisfy: each digit 1-9 must appear exactly once in each row, each column, and each of the nine 3x3 sub-boxes.",
    realWorldApplication: "Timetable scheduling engines, exam proctor allocations, compiler register allocation constraints, and puzzle game automated generation.",
    prerequisites: ["2D array traversal", "Sudoku game rules", "Recursive backtracking"],
    stepByStepExplanation: [
      "Traverse the 9x9 grid from row 0, col 0 to find the first empty cell ('.').",
      "If no empty cell is found, the entire board is solved! Return true.",
      "For the empty cell, iterate digits '1' through '9':",
      "Validate candidate digit: check that the digit does NOT already appear in the same row, in the same column, or in the current 3x3 block (`3 * (row / 3) + i / 3` and `3 * (col / 3) + i % 3`).",
      "If valid, place the digit, then recursively call `solve(board)`.",
      "If the recursive call returns true, keep the digit and propagate true upwards.",
      "If the recursive call leads to a dead end, backtrack: reset cell back to '.' and try the next digit.",
      "If all digits 1-9 fail, return false to trigger backtracking in the parent caller."
    ],
    pseudocode: `function solve(board):
    for r from 0 to 8:
        for c from 0 to 8:
            if board[r][c] == '.':
                for num from '1' to '9':
                    if isValid(board, r, c, num):
                        board[r][c] = num
                        if solve(board): return true
                        board[r][c] = '.' // backtrack
                return false // no valid digit
    return true // completely solved`,
    javaImplementation: `public class SudokuSolver {
    public static boolean solveSudoku(char[][] board) {
        for (int r = 0; r < 9; r++) {
            for (int c = 0; c < 9; c++) {
                if (board[r][c] == '.') {
                    for (char num = '1'; num <= '9'; num++) {
                        if (isValid(board, r, c, num)) {
                            board[r][c] = num;

                            if (solveSudoku(board)) {
                                return true; // Successfully solved
                            }

                            // Backtrack
                            board[r][c] = '.';
                        }
                    }
                    return false; // No number 1-9 works here, trigger backtrack
                }
            }
        }
        return true; // All 81 cells filled correctly
    }

    private static boolean isValid(char[][] board, int row, int col, char c) {
        for (int i = 0; i < 9; i++) {
            // Check row
            if (board[row][i] == c) return false;

            // Check column
            if (board[i][col] == c) return false;

            // Check 3x3 sub-box
            int subRow = 3 * (row / 3) + i / 3;
            int subCol = 3 * (col / 3) + i % 3;
            if (board[subRow][subCol] == c) return false;
        }
        return true;
    }

    public static void printBoard(char[][] board) {
        for (int r = 0; r < 9; r++) {
            if (r % 3 == 0 && r != 0) {
                System.out.println("------+-------+------");
            }
            for (int c = 0; c < 9; c++) {
                if (c % 3 == 0 && c != 0) {
                    System.out.print("| ");
                }
                System.out.print(board[r][c] + " ");
            }
            System.out.println();
        }
    }

    public static void main(String[] args) {
        char[][] puzzle = {
            {'5', '3', '.', '.', '7', '.', '.', '.', '.'},
            {'6', '.', '.', '1', '9', '5', '.', '.', '.'},
            {'.', '9', '8', '.', '.', '.', '.', '6', '.'},
            {'8', '.', '.', '.', '6', '.', '.', '.', '3'},
            {'4', '.', '.', '8', '.', '3', '.', '.', '1'},
            {'7', '.', '.', '.', '2', '.', '.', '.', '6'},
            {'.', '6', '.', '.', '.', '.', '2', '8', '.'},
            {'.', '.', '.', '4', '1', '9', '.', '.', '5'},
            {'.', '.', '.', '.', '8', '.', '.', '7', '9'}
        };

        System.out.println("Initial Unsolved Sudoku Board:");
        printBoard(puzzle);

        solveSudoku(puzzle);

        System.out.println("\\nSolved Sudoku Board:");
        printBoard(puzzle);
    }
}`,
    sampleInput: "Standard 9x9 Sudoku grid with initial clue numbers and empty '.' cells.",
    expectedOutput: "Solved Sudoku Board:\n5 3 4 | 6 7 8 | 9 1 2 \n6 7 2 | 1 9 5 | 3 4 8 \n1 9 8 | 3 4 2 | 5 6 7 \n------+-------+------\n8 5 9 | 7 6 1 | 4 2 3 \n4 2 6 | 8 5 3 | 7 9 1 \n7 1 3 | 9 2 4 | 8 5 6 \n------+-------+------\n9 6 1 | 5 3 7 | 2 8 4 \n2 8 7 | 4 1 9 | 6 3 5 \n3 4 5 | 2 8 6 | 1 7 9 ",
    codeExplanation: "1. The algorithm scans for the next unassigned cell ('.').\n2. `isValid` verifies row, column, and 3x3 block in a single loop from i = 0 to 8 using arithmetic coordinate indexing.\n3. Recursive backtracking fills cells sequentially; whenever a conflict arises further down, previous choices are reverted by resetting to '.'.\n4. Modifies the 2D grid in-place.",
    timeComplexity: {
      best: "O(1) - Fast constraint propagation on easy puzzles.",
      average: "O(9^m) - m is the number of empty cells.",
      worst: "O(9^81) - Theoretical upper bound without constraints, drastically reduced in practice by isValid pruning.",
      note: "Valid Sudoku puzzles have unique solutions and solve in milliseconds."
    },
    spaceComplexity: {
      value: "O(1) / O(81)",
      note: "Grid is 9x9 fixed size; recursion stack at most 81 calls deep."
    },
    advantages: [
      "Guaranteed to find the solution if one exists.",
      "Operates directly in-place without extra board copies.",
      "Compact, clean recursive formulation."
    ],
    limitations: [
      "Can suffer worst-case slow down on specially crafted adversarial 'hardest Sudoku' puzzles (Dancing Links / Algorithm X solves faster)."
    ],
    edgeCases: [
      "Already fully solved board: terminates immediately returning true.",
      "Board with single valid configuration fills without infinite loop."
    ],
    practiceProblems: [
      { title: "37. Sudoku Solver", difficulty: "Hard", link: "https://leetcode.com/problems/sudoku-solver/" },
      { title: "36. Valid Sudoku", difficulty: "Medium", link: "https://leetcode.com/problems/valid-sudoku/" }
    ]
  }
};
