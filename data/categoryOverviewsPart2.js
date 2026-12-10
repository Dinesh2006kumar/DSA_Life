export const CATEGORY_OVERVIEWS_PART2 = {
  trees: {
    coreConcepts: [
      { title: "DFS Traversals (Inorder, Preorder, Postorder)", detail: "Inorder visits Left-Root-Right (sorted on BST); Preorder visits Root first; Postorder visits Root last (bottom-up height/diameter)." },
      { title: "Level-Order Traversal (BFS)", detail: "Uses a Queue and `queue.size()` per level to process nodes depth-by-depth." },
      { title: "BST Invariant", detail: "All keys in `root.left` are strictly `< root.val` and all keys in `root.right` are `> root.val`." },
      { title: "Height-Balanced Trees (AVL)", detail: "Rotations keep height O(log n) so search/insert never degrade to O(n) skewed chains." }
    ],
    howItWorks: {
      explanation: "Most binary tree problems solve the left and right subtrees recursively (`root == null` base case) and combine their results at `root`.",
      exampleTitle: "O(n) Recursive Tree Height",
      code: `public int maxDepth(TreeNode root) {
    if (root == null) return 0;
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`
    },
    complexityTable: [
      { operation: "DFS / BFS Traversal", time: "O(n)", space: "O(h) DFS / O(w) BFS", note: "h = tree height (O(log n) balanced, O(n) skewed); w = max width." },
      { operation: "BST Search / Insert (Balanced)", time: "O(log n)", space: "O(log n) rec / O(1) iter", note: "Degrades to O(n) on skewed BST without balancing." },
      { operation: "AVL Search / Insert", time: "O(log n)", space: "O(log n)", note: "Guaranteed logarithmic height via rotations." }
    ],
    commonMistakes: [
      { mistake: "Validating a BST by only checking `left.val < root.val < right.val`.", fix: "You must pass `[min, max]` bounds down the recursion because every node in the entire left subtree must be `< root.val`." },
      { mistake: "Forgetting `root == null` base case.", fix: "Causes `NullPointerException` on leaf children." }
    ]
  },

  heaps: {
    coreConcepts: [
      { title: "Complete Binary Tree in an Array", detail: "Parent is at `(i - 1) / 2`, left child at `2 * i + 1`, right child at `2 * i + 2` with zero node pointers." },
      { title: "SiftUp & SiftDown", detail: "`offer` appends and sifts up; `poll` replaces root with last element and sifts down in O(log n)." },
      { title: "Top-K Pattern (Min-Heap of Size K)", detail: "Keep a Min-Heap capped at K to find the K largest elements in O(n log k) time and O(k) space." },
      { title: "K-Way Merge", detail: "Merge K sorted lists in O(N log k) by holding one frontier element per list." }
    ],
    howItWorks: {
      explanation: "Java's `PriorityQueue<Integer>` is a Min-Heap by default. To find the K largest elements, keep a Min-Heap of size K so the smallest candidate is always evicted first.",
      exampleTitle: "K-th Largest Element with Min-Heap",
      code: `PriorityQueue<Integer> minHeap = new PriorityQueue<>();
for (int num : nums) {
    minHeap.offer(num);
    if (minHeap.size() > k) minHeap.poll();
}
return minHeap.peek();`
    },
    complexityTable: [
      { operation: "peek() min/max", time: "O(1)", space: "O(1)", note: "Root is always at index 0." },
      { operation: "offer() / poll()", time: "O(log n)", space: "O(1)", note: "At most tree height swaps." },
      { operation: "Bottom-up buildHeap", time: "O(n)", space: "O(1)", note: "Faster than n repeated insertions O(n log n)." },
      { operation: "Top-K / K-Way Merge", time: "O(n log k)", space: "O(k)", note: "Heap never exceeds size k." }
    ],
    commonMistakes: [
      { mistake: "Using `(a, b) -> b - a` as a Max-Heap comparator.", fix: "Subtraction overflows for extreme ints; always use `Integer.compare(b, a)` or `Collections.reverseOrder()`." },
      { mistake: "Using a Max-Heap of size n for Top-K Largest.", fix: "A Min-Heap of size k uses O(k) space and O(n log k) time." }
    ]
  },

  tries: {
    coreConcepts: [
      { title: "Shared Prefix Paths", detail: "Each edge represents a character, so words sharing a prefix share the same path from `root`." },
      { title: "`isEnd` Word Marker", detail: "Distinguishes a complete inserted word (`search`) from a mere prefix (`startsWith`)." },
      { title: "TrieNode[26] vs. HashMap", detail: "`TrieNode[26]` gives O(1) array indexing for lowercase ASCII; `HashMap<Character, TrieNode>` saves memory for sparse/Unicode alphabets." },
      { title: "Trie + DFS", detail: "Collects autocomplete suggestions or matches `.` wildcards and 2D board words." }
    ],
    howItWorks: {
      explanation: "Walk character by character from `root` using `c - 'a'`. Creating missing nodes inserts in O(L), and checking `node != null && node.isEnd` searches in O(L).",
      exampleTitle: "Trie Prefix Traversal",
      code: `TrieNode curr = root;
for (char c : prefix.toCharArray()) {
    int idx = c - 'a';
    if (curr.children[idx] == null) return false;
    curr = curr.children[idx];
}
return true;`
    },
    complexityTable: [
      { operation: "insert(word)", time: "O(L)", space: "O(L)", note: "L = word length; independent of total words N." },
      { operation: "search(word) / startsWith(prefix)", time: "O(L)", space: "O(1)", note: "Walks at most L character edges." },
      { operation: "Autocomplete DFS", time: "O(P + M)", space: "O(L_max)", note: "P = prefix length, M = chars in matching subtree." }
    ],
    commonMistakes: [
      { mistake: "Returning `true` in `search(word)` without checking `curr.isEnd`.", fix: "Without `isEnd`, searching a prefix like `\"app\"` falsely returns true after inserting `\"apple\"`." },
      { mistake: "Stopping DFS early in autocomplete when `node.isEnd` is true.", fix: "Keep recursing after recording `isEnd` words so longer words with the same prefix are found." }
    ]
  },

  graphs: {
    coreConcepts: [
      { title: "Adjacency List vs. Matrix", detail: "Adjacency lists (`List<List<Integer>>`) use O(V + E) space and are preferred for sparse graphs." },
      { title: "BFS & Unweighted Shortest Path", detail: "Queue-based BFS explores layer by layer, guaranteeing the shortest path (fewest edges) in unweighted graphs." },
      { title: "DFS & Cycle / Component Detection", detail: "Explores deep along paths; tracks `visited[]` (and `inPath[]` / 3-color states for directed cycles)." },
      { title: "Topological Sort & Dijkstra", detail: "Kahn's BFS orders DAG dependencies; Dijkstra's Min-Heap finds shortest paths with non-negative `long` distances." }
    ],
    howItWorks: {
      explanation: "Always mark nodes `visited` **when pushing onto the Queue** (in BFS) rather than when popping, so the same node is not queued multiple times.",
      exampleTitle: "Standard Queue BFS",
      code: `Queue<Integer> q = new ArrayDeque<>();
visited[start] = true;
q.offer(start);
while (!q.isEmpty()) {
    int u = q.poll();
    for (int v : adj.get(u)) {
        if (!visited[v]) { visited[v] = true; q.offer(v); }
    }
}`
    },
    complexityTable: [
      { operation: "BFS / DFS (Adjacency List)", time: "O(V + E)", space: "O(V)", note: "Visits every vertex and edge once." },
      { operation: "Topological Sort (Kahn's)", time: "O(V + E)", space: "O(V)", note: "Uses indegree[] and Queue." },
      { operation: "Dijkstra's Algorithm (Min-Heap)", time: "O((V + E) log V)", space: "O(V + E)", note: "Requires non-negative edge weights; use `long` distances." },
      { operation: "Kruskal's MST (Union-Find)", time: "O(E log E)", space: "O(V)", note: "Dominated by sorting edges." }
    ],
    commonMistakes: [
      { mistake: "Marking `visited[v] = true` after `q.poll()` instead of before `q.offer()`.", fix: "Causes duplicate queue entries and TLE on dense grids/graphs." },
      { mistake: "Using `int` distances in Dijkstra.", fix: "Large weights can overflow 32-bit `int`; use `long[]` distances." }
    ]
  },

  recursion: {
    coreConcepts: [
      { title: "Base Case & Termination", detail: "Every recursive function needs a base condition that returns without recursing, plus progress toward it." },
      { title: "JVM Call Stack Frames", detail: "Each active call pushes local variables and a return address onto the thread stack (max depth = stack space)." },
      { title: "Recursion Tree Analysis", detail: "Time = total work across all tree nodes; Space = maximum tree height (not total nodes!)." },
      { title: "Divide & Conquer", detail: "Split into independent subproblems and reuse results (e.g., `half * half` in O(log n) `myPow`)." }
    ],
    howItWorks: {
      explanation: "Trust the recursive leap of faith: solve the base case, assume the recursive call solves the smaller subproblem, and combine the result cleanly.",
      exampleTitle: "O(log n) Divide & Conquer Power",
      code: `double fastPow(double x, long n) {
    if (n == 0) return 1.0;
    double half = fastPow(x, n / 2); // Compute ONCE!
    return (n % 2 == 0) ? half * half : half * half * x;
}`
    },
    complexityTable: [
      { operation: "Linear Recursion (1 branch)", time: "O(n)", space: "O(n) stack", note: "e.g., factorial, recursive array sum." },
      { operation: "Binary Halving (T(n/2) + O(1))", time: "O(log n)", space: "O(log n) stack", note: "e.g., fastPow, recursive binary search." },
      { operation: "Naive 2-Branching (T(n-1)+T(n-2))", time: "O(2^n)", space: "O(n) stack", note: "Overlapping subproblems -> use DP." }
    ],
    commonMistakes: [
      { mistake: "Calling `fastPow(x, n/2) * fastPow(x, n/2)` twice.", fix: "Cache `half` in a variable; calling it twice turns O(log n) into O(n)." },
      { mistake: "Using deep recursion for `n > 10,000` in Java.", fix: "Can throw `StackOverflowError`; convert linear recursion to an iterative loop." }
    ]
  },

  backtracking: {
    coreConcepts: [
      { title: "Choose – Explore – Unchoose", detail: "Append a choice to `path`, recurse deeper, then remove the last choice (`path.remove(path.size() - 1)`) to restore state." },
      { title: "Snapshot Copying", detail: "Always add `new ArrayList<>(path)` to `result`, never `path` itself (which continues mutating)." },
      { title: "Start Index vs. Used Array", detail: "Use `start` index for subsets/combinations (order doesn't matter); use `boolean[] used` for permutations (order matters)." },
      { title: "Pruning Invalid Branches", detail: "Skip or break early when a partial candidate violates constraints (e.g., N-Queens diagonals or `candidate > remain`)." }
    ],
    howItWorks: {
      explanation: "Backtracking builds solutions incrementally as a search tree, undoing each choice upon returning so one mutable `path` list can explore all valid branches.",
      exampleTitle: "Backtracking Subsets Template",
      code: `void backtrack(int[] nums, int start, List<Integer> path, List<List<Integer>> res) {
    res.add(new ArrayList<>(path)); // Snapshot copy
    for (int i = start; i < nums.length; i++) {
        path.add(nums[i]);
        backtrack(nums, i + 1, path, res);
        path.remove(path.size() - 1); // Undo choice
    }
}`
    },
    complexityTable: [
      { operation: "Subsets (Power Set)", time: "O(n × 2^n)", space: "O(n) stack/path", note: "2^n subsets, O(n) copy per subset." },
      { operation: "Permutations", time: "O(n × n!)", space: "O(n) stack/used", note: "n! orderings." },
      { operation: "N-Queens", time: "O(n!)", space: "O(n)", note: "Column & diagonal boolean arrays prune invalid rows in O(1)." }
    ],
    commonMistakes: [
      { mistake: "Calling `res.add(path)` without `new ArrayList<>(path)`.", fix: "Every entry in `res` would reference the same list and end up empty `[]`." },
      { mistake: "Looping from `0` instead of `start` in combinations.", fix: "Generates duplicate permutations like `[2, 3]` and `[3, 2]`." }
    ]
  },

  greedy: {
    coreConcepts: [
      { title: "Greedy Choice Property", detail: "A locally optimal choice (e.g., earliest finishing activity) must be provably safe to extend into a global optimum." },
      { title: "Sorting by the Right Key", detail: "Most interval and scheduling greedy algorithms start by sorting on end time, start time, or value/weight ratio." },
      { title: "Reachability Frontier (Jump Game)", detail: "Track `maxReach` and `currentJumpEnd`, returning `-1` in Jump Game II if `farthest <= currentJumpEnd`." },
      { title: "Greedy vs. Dynamic Programming", detail: "Greedy commits to one choice without backtracking; DP evaluates all choices when local choices can fail (e.g., 0/1 Knapsack)." }
    ],
    howItWorks: {
      explanation: "Sort candidates by the greedy criterion, then sweep once while maintaining the current boundary or remaining capacity.",
      exampleTitle: "Activity Selection (Sort by End Time)",
      code: `Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1]));
int count = 1, lastEnd = intervals[0][1];
for (int i = 1; i < intervals.length; i++) {
    if (intervals[i][0] >= lastEnd) {
        count++;
        lastEnd = intervals[i][1];
    }
}`
    },
    complexityTable: [
      { operation: "Activity Selection / Fractional Knapsack", time: "O(n log n)", space: "O(1) / O(n)", note: "Dominated by sorting." },
      { operation: "Jump Game I & II", time: "O(n)", space: "O(1)", note: "Single greedy horizon pass." },
      { operation: "Huffman Coding", time: "O(n log n)", space: "O(n)", note: "Min-Heap merges two lowest-frequency nodes." }
    ],
    commonMistakes: [
      { mistake: "Applying Greedy to 0/1 Knapsack or arbitrary Coin Change.", fix: "When items cannot be split or coin denominations aren't canonical, Greedy fails—use Dynamic Programming." },
      { mistake: "Not checking for unreachable destinations in Jump Game II.", fix: "Return `-1` if `farthest <= currentJumpEnd`." }
    ]
  },

  "dynamic-programming": {
    coreConcepts: [
      { title: "Overlapping Subproblems & Optimal Substructure", detail: "DP applies when the same subproblems repeat (unlike Merge Sort) and optimal solutions build from optimal sub-solutions." },
      { title: "Top-Down Memoization", detail: "Write the natural recursion and cache results in a `memo` array/map so each state is computed once." },
      { title: "Bottom-Up Tabulation", detail: "Fill a `dp` table iteratively from base cases, avoiding recursion stack overhead." },
      { title: "Space Optimization", detail: "When `dp[i]` only depends on `dp[i - 1]` and `dp[i - 2]` (or previous row), compress O(n) or O(n × W) space down to O(1) or O(W)." }
    ],
    howItWorks: {
      explanation: "1) Define what `dp[i]` means in plain English. 2) Write the recurrence transition. 3) Set base cases. 4) Compute in dependency order.",
      exampleTitle: "0/1 Knapsack 1D Space-Optimized Transition",
      code: `int[] dp = new int[W + 1];
for (int i = 0; i < n; i++) {
    // Reverse w loop prevents reusing the same item twice in 0/1 Knapsack!
    for (int w = W; w >= wt[i]; w--) {
        dp[w] = Math.max(dp[w], val[i] + dp[w - wt[i]]);
    }
}`
    },
    complexityTable: [
      { operation: "1D DP (Climbing Stairs / House Robber)", time: "O(n)", space: "O(1) optimized", note: "Rolling variables replace dp[n]." },
      { operation: "0/1 Knapsack", time: "O(n × W)", space: "O(W) optimized", note: "Pseudo-polynomial in capacity W." },
      { operation: "LCS (2D String DP)", time: "O(m × n)", space: "O(min(m, n)) opt", note: "2D grid of prefix lengths." },
      { operation: "LIS (Patience Sorting)", time: "O(n log n)", space: "O(n)", note: "Improves over O(n²) DP using Binary Search." }
    ],
    commonMistakes: [
      { mistake: "Iterating capacity `w` forward (`wt[i]..W`) in 1D 0/1 Knapsack.", fix: "Forward iteration turns 0/1 Knapsack into Unbounded Knapsack (reusing the same item). Loop `w` backwards!" },
      { mistake: "Using DP `amount + 1` sentinel without checking `dp[amount] > amount` at the end.", fix: "Always convert unreachable states back to `-1`." }
    ]
  },

  "bit-manipulation": {
    coreConcepts: [
      { title: "Bitwise Operators (`&`, `|`, `^`, `~`, `<<`, `>>>`)", detail: "Operate directly on 32-bit `int` representations in single CPU cycles." },
      { title: "XOR Self-Inverse (`a ^ a = 0`)", detail: "Cancels paired numbers in O(n) time and O(1) space without overflow." },
      { title: "Lowest Set Bit Trick (`n & (n - 1)`)", detail: "Clears the rightmost `1` bit, solving both Power of Two and Kernighan's bit count." },
      { title: "Bitmask Subsets", detail: "Integers `0..(1 << n) - 1` encode all `2^n` subsets iteratively." }
    ],
    howItWorks: {
      explanation: "Think of an `int` as 32 boolean flags packed together. `(mask & (1 << k)) != 0` tests bit k, and `n & (n - 1)` strips the lowest 1-bit.",
      exampleTitle: "Single Number via XOR Cancellation",
      code: `int ans = 0;
for (int num : nums) {
    ans ^= num; // Pairs cancel (x ^ x == 0), leaving the unique number
}
return ans;`
    },
    complexityTable: [
      { operation: "Bit test / set / clear / power-of-2", time: "O(1)", space: "O(1)", note: "Single CPU instruction." },
      { operation: "Count set bits (Kernighan)", time: "O(k) <= O(1) for 32-bit", space: "O(1)", note: "k = number of 1 bits." },
      { operation: "XOR Single / Missing Number", time: "O(n)", space: "O(1)", note: "Immune to sum overflow." },
      { operation: "Bitmask Subsets", time: "O(n × 2^n)", space: "O(1) aux", note: "Purely iterative, no recursion stack." }
    ],
    commonMistakes: [
      { mistake: "Writing `mask & (1 << k) != 0` without parentheses.", fix: "`!=` has higher precedence than `&` in Java! Always write `(mask & (1 << k)) != 0`." },
      { mistake: "Using `n & (n - 1) == 0` for Power of Two without `n > 0`.", fix: "`0 & -1 == 0`, so `n <= 0` must be rejected explicitly." }
    ]
  }
};
