// Python and C++ implementations for Recursion, Backtracking, Greedy, Dynamic Programming, and Bit Manipulation (22 lessons)

export const MULTI_LANG_PART4 = {
  "recursion-basics": {
    python: `def factorial(n):
    if n < 0:
        raise ValueError("Factorial is undefined for negative numbers")
    if n <= 1:
        return 1
    return n * factorial(n - 1)


def power(base, exp):
    if exp == 0:
        return 1.0
    if exp < 0:
        return 1.0 / power(base, -exp)
    half = power(base, exp // 2)
    return half * half if exp % 2 == 0 else half * half * base


if __name__ == "__main__":
    print("5! =", factorial(5))
    print("2^10 =", power(2, 10))`,
    cpp: `#include <iostream>
#include <stdexcept>
using namespace std;

long long factorial(int n) {
    if (n < 0) throw invalid_argument("Negative input");
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

double power(double base, int exp) {
    if (exp == 0) return 1.0;
    if (exp < 0) return 1.0 / power(base, -exp);
    double half = power(base, exp / 2);
    return (exp % 2 == 0) ? half * half : half * half * base;
}

int main() {
    cout << "5! = " << factorial(5) << "\\n";
    cout << "2^10 = " << power(2, 10) << "\\n";
    return 0;
}`,
  },

  "iteration-vs-recursion": {
    python: `def fib_recursive(n):
    if n <= 1:
        return n
    return fib_recursive(n - 1) + fib_recursive(n - 2)


def fib_iterative(n):
    if n <= 1:
        return n
    prev2, prev1 = 0, 1
    for _ in range(2, n + 1):
        prev2, prev1 = prev1, prev2 + prev1
    return prev1


def traverse_tree_iterative(root_values):
    # Iterative pre-order simulation on an array-backed binary tree using an explicit stack
    if not root_values:
        return []
    stack = [0]
    order = []
    while stack:
        idx = stack.pop()
        order.append(root_values[idx])
        right = 2 * idx + 2
        left = 2 * idx + 1
        if right < len(root_values):
            stack.append(right)
        if left < len(root_values):
            stack.append(left)
    return order


if __name__ == "__main__":
    n = 10
    print("Recursive fib(10):", fib_recursive(n))
    print("Iterative fib(10):", fib_iterative(n))
    print("Iterative tree preorder:", traverse_tree_iterative([1, 2, 3, 4, 5]))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int fibRecursive(int n) {
    if (n <= 1) return n;
    return fibRecursive(n - 1) + fibRecursive(n - 2);
}

int fibIterative(int n) {
    if (n <= 1) return n;
    int prev2 = 0, prev1 = 1;
    for (int i = 2; i <= n; ++i) {
        int curr = prev1 + prev2;
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}

vector<int> traverseTreeIterative(const vector<int>& tree) {
    if (tree.empty()) return {};
    vector<int> st = {0};
    vector<int> order;
    while (!st.empty()) {
        int idx = st.back();
        st.pop_back();
        order.push_back(tree[idx]);
        int right = 2 * idx + 2;
        int left = 2 * idx + 1;
        if (right < static_cast<int>(tree.size())) st.push_back(right);
        if (left < static_cast<int>(tree.size())) st.push_back(left);
    }
    return order;
}

int main() {
    cout << "Recursive fib(10): " << fibRecursive(10) << "\\n";
    cout << "Iterative fib(10): " << fibIterative(10) << "\\n";
    auto order = traverseTreeIterative({1, 2, 3, 4, 5});
    cout << "Iterative tree preorder: ";
    for (int v : order) cout << v << " ";
    cout << "\\n";
    return 0;
}`,
  },

  "recursion-tree": {
    python: `def fib_trace(n, depth=0):
    print("  " * depth + f"fib({n})")
    if n <= 1:
        return n
    return fib_trace(n - 1, depth + 1) + fib_trace(n - 2, depth + 1)


if __name__ == "__main__":
    result = fib_trace(4, 0)
    print("Result:", result)`,
    cpp: `#include <iostream>
#include <string>
using namespace std;

int fibTrace(int n, int depth = 0) {
    cout << string(depth * 2, ' ') << "fib(" << n << ")\\n";
    if (n <= 1) return n;
    return fibTrace(n - 1, depth + 1) + fibTrace(n - 2, depth + 1);
}

int main() {
    int res = fibTrace(4, 0);
    cout << "Result: " << res << "\\n";
    return 0;
}`,
  },

  "divide-and-conquer": {
    python: `def fast_pow(x, n):
    if n == 0:
        return 1.0
    half = fast_pow(x, n // 2)
    return half * half if n % 2 == 0 else half * half * x


def my_pow(x, n):
    if n < 0:
        x = 1.0 / x
        n = -n
    return fast_pow(x, n)


if __name__ == "__main__":
    print("2^10 =", my_pow(2.0, 10))
    print("2^-2 =", my_pow(2.0, -2))`,
    cpp: `#include <iostream>
using namespace std;

double fastPow(double x, long long n) {
    if (n == 0) return 1.0;
    double half = fastPow(x, n / 2);
    return (n % 2 == 0) ? half * half : half * half * x;
}

double myPow(double x, int n) {
    long long exp = n;
    if (exp < 0) {
        x = 1.0 / x;
        exp = -exp;
    }
    return fastPow(x, exp);
}

int main() {
    cout << "2^10 = " << myPow(2.0, 10) << "\\n";
    cout << "2^-2 = " << myPow(2.0, -2) << "\\n";
    return 0;
}`,
  },

  "subsets-power-set": {
    python: `def subsets(nums):
    result = []
    path = []

    def backtrack(start):
        result.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            backtrack(i + 1)
            path.pop()

    backtrack(0)
    return result


if __name__ == "__main__":
    print("Subsets of [1, 2, 3]:", subsets([1, 2, 3]))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

void backtrack(int start, const vector<int>& nums, vector<int>& path, vector<vector<int>>& res) {
    res.push_back(path);
    for (int i = start; i < static_cast<int>(nums.size()); ++i) {
        path.push_back(nums[i]);
        backtrack(i + 1, nums, path, res);
        path.pop_back();
    }
}

vector<vector<int>> subsets(const vector<int>& nums) {
    vector<vector<int>> res;
    vector<int> path;
    backtrack(0, nums, path, res);
    return res;
}

int main() {
    auto res = subsets({1, 2, 3});
    cout << "Total subsets: " << res.size() << "\\n";
    return 0;
}`,
  },

  "permutations": {
    python: `def permute(nums):
    result = []
    used = [False] * len(nums)
    path = []

    def backtrack():
        if len(path) == len(nums):
            result.append(path[:])
            return
        for i in range(len(nums)):
            if used[i]:
                continue
            used[i] = True
            path.append(nums[i])
            backtrack()
            path.pop()
            used[i] = False

    backtrack()
    return result


if __name__ == "__main__":
    print("Permutations of [1, 2, 3]:", permute([1, 2, 3]))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

void backtrack(const vector<int>& nums, vector<bool>& used, vector<int>& path, vector<vector<int>>& res) {
    if (path.size() == nums.size()) {
        res.push_back(path);
        return;
    }
    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        if (used[i]) continue;
        used[i] = true;
        path.push_back(nums[i]);
        backtrack(nums, used, path, res);
        path.pop_back();
        used[i] = false;
    }
}

vector<vector<int>> permute(const vector<int>& nums) {
    vector<vector<int>> res;
    vector<int> path;
    vector<bool> used(nums.size(), false);
    backtrack(nums, used, path, res);
    return res;
}

int main() {
    auto res = permute({1, 2, 3});
    cout << "Total permutations: " << res.size() << "\\n";
    return 0;
}`,
  },

  "combination-sum": {
    python: `def combination_sum(candidates, target):
    candidates.sort()
    result = []
    path = []

    def backtrack(start, remaining):
        if remaining == 0:
            result.append(path[:])
            return
        for i in range(start, len(candidates)):
            val = candidates[i]
            if val > remaining:
                break
            path.append(val)
            backtrack(i, remaining - val)
            path.pop()

    backtrack(0, target)
    return result


if __name__ == "__main__":
    print("Combinations for target 7:", combination_sum([2, 3, 6, 7], 7))`,
    cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

void backtrack(int start, int remaining, const vector<int>& candidates,
               vector<int>& path, vector<vector<int>>& res) {
    if (remaining == 0) {
        res.push_back(path);
        return;
    }
    for (int i = start; i < static_cast<int>(candidates.size()); ++i) {
        if (candidates[i] > remaining) break;
        path.push_back(candidates[i]);
        backtrack(i, remaining - candidates[i], candidates, path, res);
        path.pop_back();
    }
}

vector<vector<int>> combinationSum(vector<int> candidates, int target) {
    sort(candidates.begin(), candidates.end());
    vector<vector<int>> res;
    vector<int> path;
    backtrack(0, target, candidates, path, res);
    return res;
}

int main() {
    auto res = combinationSum({2, 3, 6, 7}, 7);
    cout << "Found combinations: " << res.size() << "\\n";
    return 0;
}`,
  },

  "n-queens": {
    python: `def solve_n_queens(n):
    solutions = []
    board = [["."] * n for _ in range(n)]
    cols = set()
    diag1 = set()  # r - c
    diag2 = set()  # r + c

    def backtrack(r):
        if r == n:
            solutions.append(["".join(row) for row in board])
            return
        for c in range(n):
            if c in cols or (r - c) in diag1 or (r + c) in diag2:
                continue
            cols.add(c)
            diag1.add(r - c)
            diag2.add(r + c)
            board[r][c] = "Q"
            backtrack(r + 1)
            board[r][c] = "."
            cols.remove(c)
            diag1.remove(r - c)
            diag2.remove(r + c)

    backtrack(0)
    return solutions


if __name__ == "__main__":
    sols = solve_n_queens(4)
    print("4-Queens solutions count:", len(sols))
    for row in sols[0]:
        print(row)`,
    cpp: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

void backtrack(int r, int n, vector<string>& board, vector<bool>& cols,
               vector<bool>& diag1, vector<bool>& diag2, vector<vector<string>>& sols) {
    if (r == n) {
        sols.push_back(board);
        return;
    }
    for (int c = 0; c < n; ++c) {
        int d1 = r - c + n - 1, d2 = r + c;
        if (cols[c] || diag1[d1] || diag2[d2]) continue;
        cols[c] = diag1[d1] = diag2[d2] = true;
        board[r][c] = 'Q';
        backtrack(r + 1, n, board, cols, diag1, diag2, sols);
        board[r][c] = '.';
        cols[c] = diag1[d1] = diag2[d2] = false;
    }
}

vector<vector<string>> solveNQueens(int n) {
    vector<vector<string>> sols;
    vector<string> board(n, string(n, '.'));
    vector<bool> cols(n, false), diag1(2 * n, false), diag2(2 * n, false);
    backtrack(0, n, board, cols, diag1, diag2, sols);
    return sols;
}

int main() {
    auto sols = solveNQueens(4);
    cout << "4-Queens solutions: " << sols.size() << "\\n";
    return 0;
}`,
  },

  "sudoku-solver": {
    python: `def solve_sudoku(board):
    rows = [set() for _ in range(9)]
    cols = [set() for _ in range(9)]
    boxes = [set() for _ in range(9)]
    empty = []

    for r in range(9):
        for c in range(9):
            ch = board[r][c]
            if ch == ".":
                empty.append((r, c))
            else:
                rows[r].add(ch)
                cols[c].add(ch)
                boxes[(r // 3) * 3 + c // 3].add(ch)

    def backtrack(idx):
        if idx == len(empty):
            return True
        r, c = empty[idx]
        b = (r // 3) * 3 + c // 3
        for ch in "123456789":
            if ch in rows[r] or ch in cols[c] or ch in boxes[b]:
                continue
            board[r][c] = ch
            rows[r].add(ch)
            cols[c].add(ch)
            boxes[b].add(ch)
            if backtrack(idx + 1):
                return True
            board[r][c] = "."
            rows[r].remove(ch)
            cols[c].remove(ch)
            boxes[b].remove(ch)
        return False

    backtrack(0)


if __name__ == "__main__":
    grid = [
        list("53..7...."),
        list("6..195..."),
        list(".98....6."),
        list("8...6...3"),
        list("4..8.3..1"),
        list("7...2...6"),
        list(".6....28."),
        list("...419..5"),
        list("....8..79"),
    ]
    solve_sudoku(grid)
    print("First solved row:", "".join(grid[0]))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

bool isValid(const vector<vector<char>>& board, int r, int c, char ch) {
    for (int i = 0; i < 9; ++i) {
        if (board[r][i] == ch || board[i][c] == ch) return false;
        int br = 3 * (r / 3) + i / 3;
        int bc = 3 * (c / 3) + i % 3;
        if (board[br][bc] == ch) return false;
    }
    return true;
}

bool solveSudoku(vector<vector<char>>& board) {
    for (int r = 0; r < 9; ++r) {
        for (int c = 0; c < 9; ++c) {
            if (board[r][c] == '.') {
                for (char ch = '1'; ch <= '9'; ++ch) {
                    if (isValid(board, r, c, ch)) {
                        board[r][c] = ch;
                        if (solveSudoku(board)) return true;
                        board[r][c] = '.';
                    }
                }
                return false;
            }
        }
    }
    return true;
}

int main() {
    vector<vector<char>> board = {
        {'5','3','.','.','7','.','.','.','.'},
        {'6','.','.','1','9','5','.','.','.'},
        {'.','9','8','.','.','.','.','6','.'},
        {'8','.','.','.','6','.','.','.','3'},
        {'4','.','.','8','.','3','.','.','1'},
        {'7','.','.','.','2','.','.','.','6'},
        {'.','6','.','.','.','.','2','8','.'},
        {'.','.','.','4','1','9','.','.','5'},
        {'.','.','.','.','8','.','.','7','9'}
    };
    solveSudoku(board);
    cout << "First solved cell (0,2): " << board[0][2] << "\\n";
    return 0;
}`,
  },

  "activity-selection": {
    python: `def select_activities(activities):
    # activities: list of (start, end)
    sorted_acts = sorted(activities, key=lambda x: x[1])
    chosen = []
    last_end = float("-inf")
    for start, end in sorted_acts:
        if start >= last_end:
            chosen.append((start, end))
            last_end = end
    return chosen


if __name__ == "__main__":
    acts = [(1, 2), (3, 4), (0, 6), (5, 7), (8, 9), (5, 9)]
    print("Selected activities:", select_activities(acts))`,
    cpp: `#include <algorithm>
#include <iostream>
#include <limits>
#include <utility>
#include <vector>
using namespace std;

vector<pair<int, int>> selectActivities(vector<pair<int, int>> activities) {
    sort(activities.begin(), activities.end(),
         [](const auto& a, const auto& b) { return a.second < b.second; });
    vector<pair<int, int>> chosen;
    int lastEnd = numeric_limits<int>::min();
    for (const auto& act : activities) {
        if (act.first >= lastEnd) {
            chosen.push_back(act);
            lastEnd = act.second;
        }
    }
    return chosen;
}

int main() {
    vector<pair<int, int>> acts = {{1, 2}, {3, 4}, {0, 6}, {5, 7}, {8, 9}, {5, 9}};
    auto chosen = selectActivities(acts);
    cout << "Max non-overlapping activities: " << chosen.size() << "\\n";
    return 0;
}`,
  },

  "fractional-knapsack": {
    python: `def fractional_knapsack(capacity, items):
    # items: list of (value, weight)
    sorted_items = sorted(items, key=lambda item: item[0] / item[1], reverse=True)
    total_value = 0.0
    remaining = capacity

    for value, weight in sorted_items:
        if remaining == 0:
            break
        if weight <= remaining:
            total_value += value
            remaining -= weight
        else:
            total_value += value * (remaining / weight)
            remaining = 0
    return total_value


if __name__ == "__main__":
    items = [(60, 10), (100, 20), (120, 30)]
    print("Max value for capacity 50:", fractional_knapsack(50, items))`,
    cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

struct Item {
    int value;
    int weight;
};

double fractionalKnapsack(int capacity, vector<Item> items) {
    sort(items.begin(), items.end(), [](const Item& a, const Item& b) {
        return static_cast<double>(a.value) / a.weight >
               static_cast<double>(b.value) / b.weight;
    });
    double totalValue = 0.0;
    int remaining = capacity;
    for (const auto& item : items) {
        if (remaining == 0) break;
        if (item.weight <= remaining) {
            totalValue += item.value;
            remaining -= item.weight;
        } else {
            totalValue += item.value * (static_cast<double>(remaining) / item.weight);
            remaining = 0;
        }
    }
    return totalValue;
}

int main() {
    vector<Item> items = {{60, 10}, {100, 20}, {120, 30}};
    cout << "Max value: " << fractionalKnapsack(50, items) << "\\n";
    return 0;
}`,
  },

  "jump-game": {
    python: `def can_jump(nums):
    farthest = 0
    for i, jump in enumerate(nums):
        if i > farthest:
            return False
        farthest = max(farthest, i + jump)
        if farthest >= len(nums) - 1:
            return True
    return True


def min_jumps(nums):
    if len(nums) <= 1:
        return 0
    jumps = 0
    current_end = 0
    farthest = 0
    for i in range(len(nums) - 1):
        farthest = max(farthest, i + nums[i])
        if i == current_end:
            jumps += 1
            current_end = farthest
            if current_end >= len(nums) - 1:
                break
    return jumps


if __name__ == "__main__":
    print("[2, 3, 1, 1, 4] canJump:", can_jump([2, 3, 1, 1, 4]), "minJumps:", min_jumps([2, 3, 1, 1, 4]))
    print("[3, 2, 1, 0, 4] canJump:", can_jump([3, 2, 1, 0, 4]))`,
    cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

bool canJump(const vector<int>& nums) {
    int farthest = 0;
    int n = static_cast<int>(nums.size());
    for (int i = 0; i < n; ++i) {
        if (i > farthest) return false;
        farthest = max(farthest, i + nums[i]);
        if (farthest >= n - 1) return true;
    }
    return true;
}

int minJumps(const vector<int>& nums) {
    int n = static_cast<int>(nums.size());
    if (n <= 1) return 0;
    int jumps = 0, currentEnd = 0, farthest = 0;
    for (int i = 0; i < n - 1; ++i) {
        farthest = max(farthest, i + nums[i]);
        if (i == currentEnd) {
            jumps++;
            currentEnd = farthest;
            if (currentEnd >= n - 1) break;
        }
    }
    return jumps;
}

int main() {
    cout << "[2,3,1,1,4] canJump: " << (canJump({2, 3, 1, 1, 4}) ? "true" : "false")
         << ", minJumps: " << minJumps({2, 3, 1, 1, 4}) << "\\n";
    cout << "[3,2,1,0,4] canJump: " << (canJump({3, 2, 1, 0, 4}) ? "true" : "false") << "\\n";
    return 0;
}`,
  },

  "huffman-coding": {
    python: `import heapq


class HuffmanNode:
    def __init__(self, freq, char=None, left=None, right=None):
        self.freq = freq
        self.char = char
        self.left = left
        self.right = right

    def __lt__(self, other):
        return self.freq < other.freq


def build_huffman_codes(frequencies):
    heap = [HuffmanNode(freq, ch) for ch, freq in frequencies.items()]
    heapq.heapify(heap)

    if len(heap) == 1:
        only = heap[0]
        return {only.char: "0"}

    while len(heap) > 1:
        left = heapq.heappop(heap)
        right = heapq.heappop(heap)
        merged = HuffmanNode(left.freq + right.freq, None, left, right)
        heapq.heappush(heap, merged)

    codes = {}

    def assign(node, prefix):
        if node is None:
            return
        if node.char is not None:
            codes[node.char] = prefix
            return
        assign(node.left, prefix + "0")
        assign(node.right, prefix + "1")

    assign(heap[0], "")
    return codes


if __name__ == "__main__":
    freqs = {"a": 5, "b": 9, "c": 12, "d": 13, "e": 16, "f": 45}
    print("Huffman codes:", build_huffman_codes(freqs))`,
    cpp: `#include <iostream>
#include <queue>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

struct HuffmanNode {
    char ch;
    int freq;
    HuffmanNode *left, *right;
    HuffmanNode(char c, int f, HuffmanNode* l = nullptr, HuffmanNode* r = nullptr)
        : ch(c), freq(f), left(l), right(r) {}
};

struct Compare {
    bool operator()(const HuffmanNode* a, const HuffmanNode* b) const {
        return a->freq > b->freq;
    }
};

void assignCodes(const HuffmanNode* node, const string& prefix, unordered_map<char, string>& codes) {
    if (!node) return;
    if (!node->left && !node->right) {
        codes[node->ch] = prefix.empty() ? "0" : prefix;
        return;
    }
    assignCodes(node->left, prefix + "0", codes);
    assignCodes(node->right, prefix + "1", codes);
}

unordered_map<char, string> buildHuffmanCodes(const vector<pair<char, int>>& freqs) {
    priority_queue<HuffmanNode*, vector<HuffmanNode*>, Compare> pq;
    for (auto [ch, f] : freqs) pq.push(new HuffmanNode(ch, f));

    while (pq.size() > 1) {
        HuffmanNode* left = pq.top(); pq.pop();
        HuffmanNode* right = pq.top(); pq.pop();
        pq.push(new HuffmanNode('\\0', left->freq + right->freq, left, right));
    }
    unordered_map<char, string> codes;
    if (!pq.empty()) assignCodes(pq.top(), "", codes);
    return codes;
}

int main() {
    auto codes = buildHuffmanCodes({{'a', 5}, {'b', 9}, {'c', 12}, {'d', 13}, {'e', 16}, {'f', 45}});
    for (const auto& [ch, code] : codes) {
        cout << ch << ": " << code << "\\n";
    }
    return 0;
}`,
  },

  "dp-introduction": {
    python: `def fib_memo(n, memo=None):
    if memo is None:
        memo = {}
    if n <= 1:
        return n
    if n not in memo:
        memo[n] = fib_memo(n - 1, memo) + fib_memo(n - 2, memo)
    return memo[n]


def fib_tabulation(n):
    if n <= 1:
        return n
    dp = [0] * (n + 1)
    dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]


def fib_optimized(n):
    if n <= 1:
        return n
    prev2, prev1 = 0, 1
    for _ in range(2, n + 1):
        prev2, prev1 = prev1, prev2 + prev1
    return prev1


if __name__ == "__main__":
    print("Memoized fib(10):", fib_memo(10))
    print("Tabulated fib(10):", fib_tabulation(10))
    print("Space-optimized fib(10):", fib_optimized(10))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int fibMemo(int n, vector<int>& memo) {
    if (n <= 1) return n;
    if (memo[n] != -1) return memo[n];
    return memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
}

int fibTabulation(int n) {
    if (n <= 1) return n;
    vector<int> dp(n + 1, 0);
    dp[1] = 1;
    for (int i = 2; i <= n; ++i) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    return dp[n];
}

int fibOptimized(int n) {
    if (n <= 1) return n;
    int prev2 = 0, prev1 = 1;
    for (int i = 2; i <= n; ++i) {
        int curr = prev1 + prev2;
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}

int main() {
    vector<int> memo(11, -1);
    cout << "Memoized fib(10): " << fibMemo(10, memo) << "\\n";
    cout << "Tabulated fib(10): " << fibTabulation(10) << "\\n";
    cout << "Optimized fib(10): " << fibOptimized(10) << "\\n";
    return 0;
}`,
  },

  "climbing-stairs": {
    python: `def climb_stairs(n):
    if n <= 2:
        return max(n, 0)
    prev2, prev1 = 1, 2
    for _ in range(3, n + 1):
        prev2, prev1 = prev1, prev2 + prev1
    return prev1


if __name__ == "__main__":
    for steps in [2, 3, 5]:
        print(f"Ways to climb {steps} stairs:", climb_stairs(steps))`,
    cpp: `#include <iostream>
using namespace std;

int climbStairs(int n) {
    if (n <= 0) return 0;
    if (n <= 2) return n;
    int prev2 = 1, prev1 = 2;
    for (int i = 3; i <= n; ++i) {
        int curr = prev1 + prev2;
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}

int main() {
    cout << "Ways for 5 stairs: " << climbStairs(5) << "\\n";
    return 0;
}`,
  },

  "knapsack-01": {
    python: `def knapsack_2d(weights, values, capacity):
    n = len(weights)
    dp = [[0] * (capacity + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        w, v = weights[i - 1], values[i - 1]
        for c in range(capacity + 1):
            dp[i][c] = dp[i - 1][c]
            if w <= c:
                dp[i][c] = max(dp[i][c], dp[i - 1][c - w] + v)
    return dp[n][capacity]


def knapsack_1d(weights, values, capacity):
    dp = [0] * (capacity + 1)
    for w, v in zip(weights, values):
        for c in range(capacity, w - 1, -1):
            dp[c] = max(dp[c], dp[c - w] + v)
    return dp[capacity]


if __name__ == "__main__":
    weights = [1, 3, 4, 5]
    values = [1, 4, 5, 7]
    print("2D DP max value:", knapsack_2d(weights, values, 7))
    print("1D DP max value:", knapsack_1d(weights, values, 7))`,
    cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int knapsack2D(const vector<int>& weights, const vector<int>& values, int capacity) {
    int n = static_cast<int>(weights.size());
    vector<vector<int>> dp(n + 1, vector<int>(capacity + 1, 0));
    for (int i = 1; i <= n; ++i) {
        for (int c = 0; c <= capacity; ++c) {
            dp[i][c] = dp[i - 1][c];
            if (weights[i - 1] <= c) {
                dp[i][c] = max(dp[i][c], dp[i - 1][c - weights[i - 1]] + values[i - 1]);
            }
        }
    }
    return dp[n][capacity];
}

int knapsack1D(const vector<int>& weights, const vector<int>& values, int capacity) {
    vector<int> dp(capacity + 1, 0);
    for (int i = 0; i < static_cast<int>(weights.size()); ++i) {
        for (int c = capacity; c >= weights[i]; --c) {
            dp[c] = max(dp[c], dp[c - weights[i]] + values[i]);
        }
    }
    return dp[capacity];
}

int main() {
    vector<int> weights = {1, 3, 4, 5};
    vector<int> values = {1, 4, 5, 7};
    cout << "2D DP max value: " << knapsack2D(weights, values, 7) << "\\n";
    cout << "1D DP max value: " << knapsack1D(weights, values, 7) << "\\n";
    return 0;
}`,
  },

  "coin-change": {
    python: `def coin_change_min(coins, amount):
    inf = amount + 1
    dp = [inf] * (amount + 1)
    dp[0] = 0

    for a in range(1, amount + 1):
        for coin in coins:
            if coin <= a:
                dp[a] = min(dp[a], dp[a - coin] + 1)

    return dp[amount] if dp[amount] != inf else -1


def change_ways(coins, amount):
    dp = [0] * (amount + 1)
    dp[0] = 1
    for coin in coins:
        for a in range(coin, amount + 1):
            dp[a] += dp[a - coin]
    return dp[amount]


if __name__ == "__main__":
    print("Min coins for 11:", coin_change_min([1, 2, 5], 11))
    print("Total ways for 5:", change_ways([1, 2, 5], 5))`,
    cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int coinChangeMin(const vector<int>& coins, int amount) {
    const int INF = amount + 1;
    vector<int> dp(amount + 1, INF);
    dp[0] = 0;

    for (int a = 1; a <= amount; ++a) {
        for (int coin : coins) {
            if (coin <= a) {
                dp[a] = min(dp[a], dp[a - coin] + 1);
            }
        }
    }
    return (dp[amount] == INF) ? -1 : dp[amount];
}

int changeWays(const vector<int>& coins, int amount) {
    vector<int> dp(amount + 1, 0);
    dp[0] = 1;
    for (int coin : coins) {
        for (int a = coin; a <= amount; ++a) {
            dp[a] += dp[a - coin];
        }
    }
    return dp[amount];
}

int main() {
    cout << "Min coins for 11: " << coinChangeMin({1, 2, 5}, 11) << "\\n";
    cout << "Total ways for 5: " << changeWays({1, 2, 5}, 5) << "\\n";
    return 0;
}`,
  },

  "longest-common-subsequence": {
    python: `def longest_common_subsequence(text1, text2):
    m, n = len(text1), len(text2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if text1[i - 1] == text2[j - 1]:
                dp[i][j] = 1 + dp[i - 1][j - 1]
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]


if __name__ == "__main__":
    print("LCS('abcde', 'ace'):", longest_common_subsequence("abcde", "ace"))`,
    cpp: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int longestCommonSubsequence(const string& text1, const string& text2) {
    int m = static_cast<int>(text1.size());
    int n = static_cast<int>(text2.size());
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));

    for (int i = 1; i <= m; ++i) {
        for (int j = 1; j <= n; ++j) {
            if (text1[i - 1] == text2[j - 1]) {
                dp[i][j] = 1 + dp[i - 1][j - 1];
            } else {
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }
    return dp[m][n];
}

int main() {
    cout << "LCS(abcde, ace): " << longestCommonSubsequence("abcde", "ace") << "\\n";
    return 0;
}`,
  },

  "longest-increasing-subsequence": {
    python: `def length_of_lis_dp(nums):
    if not nums:
        return 0
    n = len(nums)
    dp = [1] * n
    max_lis = 1
    for i in range(1, n):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
        max_lis = max(max_lis, dp[i])
    return max_lis


def length_of_lis_binary_search(nums):
    tails = []
    for x in nums:
        left, right = 0, len(tails)
        while left < right:
            mid = left + (right - left) // 2
            if tails[mid] < x:
                left = mid + 1
            else:
                right = mid
        if left == len(tails):
            tails.append(x)
        else:
            tails[left] = x
    return len(tails)


if __name__ == "__main__":
    nums = [10, 9, 2, 5, 3, 7, 101, 18]
    print("LIS length (DP):", length_of_lis_dp(nums))
    print("LIS length (Binary Search):", length_of_lis_binary_search(nums))`,
    cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int lengthOfLIS_DP(const vector<int>& nums) {
    if (nums.empty()) return 0;
    int n = static_cast<int>(nums.size());
    vector<int> dp(n, 1);
    int maxLIS = 1;
    for (int i = 1; i < n; ++i) {
        for (int j = 0; j < i; ++j) {
            if (nums[j] < nums[i]) {
                dp[i] = max(dp[i], dp[j] + 1);
            }
        }
        maxLIS = max(maxLIS, dp[i]);
    }
    return maxLIS;
}

int lengthOfLIS_BinarySearch(const vector<int>& nums) {
    vector<int> tails;
    for (int x : nums) {
        int left = 0, right = static_cast<int>(tails.size());
        while (left < right) {
            int mid = left + (right - left) / 2;
            if (tails[mid] < x) left = mid + 1;
            else right = mid;
        }
        if (left == static_cast<int>(tails.size())) tails.push_back(x);
        else tails[left] = x;
    }
    return static_cast<int>(tails.size());
}

int main() {
    vector<int> nums = {10, 9, 2, 5, 3, 7, 101, 18};
    cout << "LIS length (DP): " << lengthOfLIS_DP(nums) << "\\n";
    cout << "LIS length (Binary Search): " << lengthOfLIS_BinarySearch(nums) << "\\n";
    return 0;
}`,
  },

  "bitwise-operators": {
    python: `def is_power_of_two(n):
    return n > 0 and (n & (n - 1)) == 0


def count_set_bits(n):
    count = 0
    while n > 0:
        n &= n - 1  # clears lowest set bit
        count += 1
    return count


def get_bit(n, i):
    return (n >> i) & 1


def set_bit(n, i):
    return n | (1 << i)


if __name__ == "__main__":
    print("Is 16 power of two:", is_power_of_two(16))
    print("Set bits in 29 (11101):", count_set_bits(29))
    print("Bit 2 of 5:", get_bit(5, 2))
    print("Set bit 1 of 5:", set_bit(5, 1))`,
    cpp: `#include <iostream>
using namespace std;

bool isPowerOfTwo(int n) {
    return n > 0 && (n & (n - 1)) == 0;
}

int countSetBits(int n) {
    int count = 0;
    while (n > 0) {
        n &= (n - 1);
        count++;
    }
    return count;
}

int getBit(int n, int i) { return (n >> i) & 1; }
int setBit(int n, int i) { return n | (1 << i); }

int main() {
    cout << "Is 16 power of two: " << (isPowerOfTwo(16) ? "true" : "false") << "\\n";
    cout << "Set bits in 29: " << countSetBits(29) << "\\n";
    cout << "Set bit 1 of 5: " << setBit(5, 1) << "\\n";
    return 0;
}`,
  },

  "xor-patterns": {
    python: `def single_number(nums):
    xor_all = 0
    for num in nums:
        xor_all ^= num
    return xor_all


def find_missing_number(nums):
    n = len(nums)
    xor_val = n
    for i, num in enumerate(nums):
        xor_val ^= i ^ num
    return xor_val


if __name__ == "__main__":
    print("Single number in [4, 1, 2, 1, 2]:", single_number([4, 1, 2, 1, 2]))
    print("Missing in [3, 0, 1]:", find_missing_number([3, 0, 1]))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int singleNumber(const vector<int>& nums) {
    int xorAll = 0;
    for (int num : nums) xorAll ^= num;
    return xorAll;
}

int findMissingNumber(const vector<int>& nums) {
    int xorVal = static_cast<int>(nums.size());
    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        xorVal ^= i ^ nums[i];
    }
    return xorVal;
}

int main() {
    cout << "Single number: " << singleNumber({4, 1, 2, 1, 2}) << "\\n";
    cout << "Missing number: " << findMissingNumber({3, 0, 1}) << "\\n";
    return 0;
}`,
  },

  "bitmask-subsets": {
    python: `def subsets_bitmask(nums):
    n = len(nums)
    result = []
    for mask in range(1 << n):
        subset = [nums[i] for i in range(n) if (mask >> i) & 1]
        result.append(subset)
    return result


if __name__ == "__main__":
    print("Bitmask subsets of [1, 2, 3]:", subsets_bitmask([1, 2, 3]))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

vector<vector<int>> subsetsBitmask(const vector<int>& nums) {
    int n = static_cast<int>(nums.size());
    vector<vector<int>> result;
    for (int mask = 0; mask < (1 << n); ++mask) {
        vector<int> subset;
        for (int i = 0; i < n; ++i) {
            if ((mask >> i) & 1) subset.push_back(nums[i]);
        }
        result.push_back(subset);
    }
    return result;
}

int main() {
    auto res = subsetsBitmask({1, 2, 3});
    cout << "Total bitmask subsets: " << res.size() << "\\n";
    return 0;
}`,
  },
};
