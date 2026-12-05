export const EXTRA_PRACTICE_PROBLEMS = [
  // ARRAYS
  {
    id: "p7",
    title: "Best Time to Buy and Sell Stock",
    difficulty: "Easy",
    category: "Arrays",
    topicId: "arrays",
    pattern: "Greedy / Running Minimum",
    prerequisites: ["Array Traversal"],
    description: "Given an array `prices` where `prices[i]` is the price of a given stock on the i-th day, return the maximum profit you can achieve from a single buy and a later sell. If no profit is possible, return 0.",
    examples: [
      { input: "prices = [7,1,5,3,6,4]", output: "5", explanation: "Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6 - 1 = 5." }
    ],
    constraints: ["1 <= prices.length <= 10^5", "0 <= prices[i] <= 10^4"],
    hints: ["Track the lowest price seen so far as you scan left to right.", "At each day, compute `price - minPrice` and update `maxProfit`."],
    bruteForce: "Check all pairs (i < j) and track max(prices[j] - prices[i]) in O(n²) time.",
    solutionExplanation: "Maintain `minPrice` seen so far and `maxProfit`. In a single pass, update `minPrice = Math.min(minPrice, price)` and `maxProfit = Math.max(maxProfit, price - minPrice)`.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    javaSolution: `class Solution {
    public int maxProfit(int[] prices) {
        int minPrice = Integer.MAX_VALUE;
        int maxProfit = 0;
        for (int price : prices) {
            minPrice = Math.min(minPrice, price);
            maxProfit = Math.max(maxProfit, price - minPrice);
        }
        return maxProfit;
    }
}`
  },
  {
    id: "p8",
    title: "Product of Array Except Self",
    difficulty: "Medium",
    category: "Arrays",
    topicId: "arrays",
    pattern: "Prefix & Suffix Products",
    prerequisites: ["Prefix Sum"],
    description: "Given an integer array `nums`, return an array `answer` such that `answer[i]` is equal to the product of all the elements of `nums` except `nums[i]`, without using division and in O(n) time.",
    examples: [
      { input: "nums = [1,2,3,4]", output: "[24,12,8,6]", explanation: "For index 0: 2*3*4 = 24." }
    ],
    constraints: ["2 <= nums.length <= 10^5", "-30 <= nums[i] <= 30"],
    hints: ["Product except self = (product of elements to the left) × (product of elements to the right).", "Store left products in `answer`, then multiply by a running `rightProduct` backwards."],
    bruteForce: "For each index i, multiply all j != i in O(n²) time.",
    solutionExplanation: "First pass fills `ans[i]` with the prefix product before `i`. Second pass walks backwards with a `suffix` accumulator and multiplies `ans[i] *= suffix`.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1) auxiliary (excluding output array)",
    javaSolution: `class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] ans = new int[n];
        ans[0] = 1;
        for (int i = 1; i < n; i++) {
            ans[i] = ans[i - 1] * nums[i - 1];
        }
        int suffix = 1;
        for (int i = n - 1; i >= 0; i--) {
            ans[i] *= suffix;
            suffix *= nums[i];
        }
        return ans;
    }
}`
  },
  {
    id: "p9",
    title: "Container With Most Water",
    difficulty: "Medium",
    category: "Arrays",
    topicId: "arrays",
    pattern: "Two Pointers",
    prerequisites: ["Two Pointers Technique"],
    description: "Given an integer array `height` of length n, find two lines that together with the x-axis form a container that holds the most water.",
    examples: [
      { input: "height = [1,8,6,2,5,4,8,3,7]", output: "49", explanation: "Lines at index 1 (height 8) and index 8 (height 7): min(8,7) * (8-1) = 49." }
    ],
    constraints: ["2 <= height.length <= 10^5", "0 <= height[i] <= 10^4"],
    hints: ["Start with the widest container (left = 0, right = n - 1).", "Moving the taller line inward can only decrease or keep the same height while shrinking width, so always move the shorter line."],
    bruteForce: "Check all pairs (i, j) in O(n²) time.",
    solutionExplanation: "Two pointers at both ends: compute area `Math.min(height[l], height[r]) * (r - l)` and advance whichever pointer has the smaller height.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    javaSolution: `class Solution {
    public int maxArea(int[] height) {
        int l = 0, r = height.length - 1, max = 0;
        while (l < r) {
            int area = Math.min(height[l], height[r]) * (r - l);
            max = Math.max(max, area);
            if (height[l] < height[r]) l++;
            else r--;
        }
        return max;
    }
}`
  },
  {
    id: "p10",
    title: "Subarray Sum Equals K",
    difficulty: "Medium",
    category: "Arrays",
    topicId: "arrays",
    pattern: "Prefix Sum + HashMap",
    prerequisites: ["Prefix Sum", "Hash Table"],
    description: "Given an array of integers `nums` and an integer `k`, return the total number of contiguous subarrays whose sum equals `k`.",
    examples: [
      { input: "nums = [1,1,1], k = 2", output: "2", explanation: "[1,1] at indices [0..1] and [1..2]." }
    ],
    constraints: ["1 <= nums.length <= 2 * 10^4", "-1000 <= nums[i] <= 1000"],
    hints: ["If `prefixSum[j] - prefixSum[i] == k`, then subarray `[i+1..j]` sums to `k`.", "Store frequency of each `prefixSum` seen so far in a HashMap (initialize `map.put(0, 1)`)."],
    bruteForce: "Check all subarrays (i, j) in O(n²) time.",
    solutionExplanation: "Maintain running `sum` and a `HashMap<Integer, Integer>` of prefix sum frequencies. Add `map.getOrDefault(sum - k, 0)` to count, then increment `map.put(sum, ...)`.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    javaSolution: `import java.util.HashMap;
import java.util.Map;

class Solution {
    public int subarraySum(int[] nums, int k) {
        Map<Integer, Integer> map = new HashMap<>();
        map.put(0, 1);
        int sum = 0, count = 0;
        for (int num : nums) {
            sum += num;
            count += map.getOrDefault(sum - k, 0);
            map.put(sum, map.getOrDefault(sum, 0) + 1);
        }
        return count;
    }
}`
  },

  // STRINGS
  {
    id: "p11",
    title: "Valid Anagram",
    difficulty: "Easy",
    category: "Strings",
    topicId: "strings",
    pattern: "Character Frequency Counting",
    prerequisites: ["Character Frequency Counting"],
    description: "Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise.",
    examples: [
      { input: "s = \"anagram\", t = \"nagaram\"", output: "true", explanation: "Both contain three 'a's, one 'n', 'g', 'r', 'm'." }
    ],
    constraints: ["1 <= s.length, t.length <= 5 * 10^4", "s and t consist of lowercase English letters."],
    hints: ["Use an `int[26]` array to count character differences."],
    bruteForce: "Sort both strings and compare in O(n log n) time.",
    solutionExplanation: "Increment `freq[s.charAt(i) - 'a']` and decrement `freq[t.charAt(i) - 'a']`; verify all 26 counts are 0.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    javaSolution: `class Solution {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        int[] freq = new int[26];
        for (int i = 0; i < s.length(); i++) {
            freq[s.charAt(i) - 'a']++;
            freq[t.charAt(i) - 'a']--;
        }
        for (int c : freq) if (c != 0) return false;
        return true;
    }
}`
  },
  {
    id: "p12",
    title: "Longest Substring Without Repeating Characters",
    difficulty: "Medium",
    category: "Strings",
    topicId: "strings",
    pattern: "Sliding Window",
    prerequisites: ["Sliding Window", "Hash Table"],
    description: "Given a string `s`, find the length of the longest substring without repeating characters.",
    examples: [
      { input: "s = \"abcabcbb\"", output: "3", explanation: "The answer is \"abc\", with length 3." }
    ],
    constraints: ["0 <= s.length <= 5 * 10^4", "s consists of English letters, digits, symbols and spaces."],
    hints: ["Use a variable-size sliding window `[left, right]` and track the last seen index of each character."],
    bruteForce: "Check all O(n²) substrings for uniqueness.",
    solutionExplanation: "Maintain `lastSeen[128]` initialized to `-1`. When `s.charAt(r)` was seen at `>= left`, jump `left = lastSeen[ch] + 1`.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1) (fixed ASCII array of size 128)",
    javaSolution: `import java.util.Arrays;

class Solution {
    public int lengthOfLongestSubstring(String s) {
        int[] lastSeen = new int[128];
        Arrays.fill(lastSeen, -1);
        int left = 0, best = 0;
        for (int right = 0; right < s.length(); right++) {
            char ch = s.charAt(right);
            if (lastSeen[ch] >= left) {
                left = lastSeen[ch] + 1;
            }
            lastSeen[ch] = right;
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}`
  },
  {
    id: "p13",
    title: "Minimum Window Substring",
    difficulty: "Hard",
    category: "Strings",
    topicId: "strings",
    pattern: "Sliding Window",
    prerequisites: ["Sliding Window", "Character Frequency Counting"],
    description: "Given two strings `s` and `t`, return the minimum window substring of `s` such that every character in `t` (including duplicates) is included in the window.",
    examples: [
      { input: "s = \"ADOBECODEBANC\", t = \"ABC\"", output: "\"BANC\"", explanation: "\"BANC\" is the shortest substring containing A, B, and C." }
    ],
    constraints: ["1 <= s.length, t.length <= 10^5"],
    hints: ["Expand `right` until all required characters are satisfied (`formed == required`), then shrink `left` to minimize window length."],
    bruteForce: "Check all O(n²) substrings and validate character counts.",
    solutionExplanation: "Track needed counts in `need[128]` and `missing = t.length()`. Expand right (decrementing `missing` when `need[c] > 0`), and when `missing == 0`, shrink left while updating best window.",
    timeComplexity: "O(|s| + |t|)",
    spaceComplexity: "O(1) (128 ASCII array)",
    javaSolution: `class Solution {
    public String minWindow(String s, String t) {
        int[] need = new int[128];
        for (char c : t.toCharArray()) need[c]++;
        int left = 0, missing = t.length(), bestStart = 0, bestLen = Integer.MAX_VALUE;
        for (int right = 0; right < s.length(); right++) {
            char rc = s.charAt(right);
            if (need[rc] > 0) missing--;
            need[rc]--;
            while (missing == 0) {
                if (right - left + 1 < bestLen) {
                    bestLen = right - left + 1;
                    bestStart = left;
                }
                char lc = s.charAt(left++);
                need[lc]++;
                if (need[lc] > 0) missing++;
            }
        }
        return bestLen == Integer.MAX_VALUE ? "" : s.substring(bestStart, bestStart + bestLen);
    }
}`
  },

  // BINARY SEARCH
  {
    id: "p14",
    title: "Binary Search",
    difficulty: "Easy",
    category: "Binary Search",
    topicId: "arrays",
    pattern: "Standard Binary Search",
    prerequisites: ["Binary Search"],
    description: "Given a sorted integer array `nums` and an integer `target`, return its index if found, otherwise return -1.",
    examples: [
      { input: "nums = [-1,0,3,5,9,12], target = 9", output: "4", explanation: "9 exists at index 4." }
    ],
    constraints: ["1 <= nums.length <= 10^4", "All elements are unique and sorted."],
    hints: ["Use `mid = low + (high - low) / 2`."],
    bruteForce: "Linear scan in O(n) time.",
    solutionExplanation: "Standard closed-interval `[low, high]` binary search.",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    javaSolution: `class Solution {
    public int search(int[] nums, int target) {
        int low = 0, high = nums.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }
}`
  },
  {
    id: "p15",
    title: "Search in Rotated Sorted Array",
    difficulty: "Medium",
    category: "Binary Search",
    topicId: "arrays",
    pattern: "Modified Binary Search",
    prerequisites: ["Binary Search"],
    description: "Given a rotated sorted array of distinct integers `nums` and a `target`, return the index of `target` in O(log n) time or -1.",
    examples: [
      { input: "nums = [4,5,6,7,0,1,2], target = 0", output: "4", explanation: "0 is at index 4." }
    ],
    constraints: ["1 <= nums.length <= 5000", "All values are unique."],
    hints: ["At least one half (`[low..mid]` or `[mid..high]`) is always sorted!", "Check if `target` lies inside the sorted half to decide which half to discard."],
    bruteForce: "Linear scan in O(n) time.",
    solutionExplanation: "If `nums[low] <= nums[mid]`, left half is sorted; check if `nums[low] <= target < nums[mid]` to go left, else go right. Otherwise right half is sorted.",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    javaSolution: `class Solution {
    public int search(int[] nums, int target) {
        int low = 0, high = nums.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (nums[mid] == target) return mid;
            if (nums[low] <= nums[mid]) {
                if (nums[low] <= target && target < nums[mid]) high = mid - 1;
                else low = mid + 1;
            } else {
                if (nums[mid] < target && target <= nums[high]) low = mid + 1;
                else high = mid - 1;
            }
        }
        return -1;
    }
}`
  },
  {
    id: "p16",
    title: "Koko Eating Bananas",
    difficulty: "Medium",
    category: "Binary Search",
    topicId: "arrays",
    pattern: "Binary Search on Answer",
    prerequisites: ["Binary Search on Answer Space"],
    description: "Find the minimum integer eating speed `k` so Koko can eat all banana piles within `h` hours.",
    examples: [
      { input: "piles = [3,6,7,11], h = 8", output: "4", explanation: "At speed 4: 1+2+2+3 = 8 hours." }
    ],
    constraints: ["1 <= piles.length <= 10^4", "piles.length <= h <= 10^9"],
    hints: ["Binary search speed `k` in `[1, max(piles)]`."],
    bruteForce: "Try every speed k = 1, 2, ... in O(n × max(piles)).",
    solutionExplanation: "Binary search the monotonic `canFinish(k)` predicate.",
    timeComplexity: "O(n log M)",
    spaceComplexity: "O(1)",
    javaSolution: `class Solution {
    public int minEatingSpeed(int[] piles, int h) {
        int low = 1, high = 0;
        for (int p : piles) high = Math.max(high, p);
        int ans = high;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            long hours = 0;
            for (int p : piles) hours += (p + mid - 1) / mid;
            if (hours <= h) { ans = mid; high = mid - 1; }
            else low = mid + 1;
        }
        return ans;
    }
}`
  },

  // LINKED LISTS
  {
    id: "p17",
    title: "Linked List Cycle",
    difficulty: "Easy",
    category: "Linked Lists",
    topicId: "linked-lists",
    pattern: "Slow & Fast Pointers",
    prerequisites: ["Singly Linked List"],
    description: "Given `head` of a linked list, determine if the linked list has a cycle in it.",
    examples: [
      { input: "head = [3,2,0,-4], pos = 1", output: "true", explanation: "Tail connects to node index 1." }
    ],
    constraints: ["0 <= nodes <= 10^4"],
    hints: ["Move `slow` by 1 step and `fast` by 2 steps. If a cycle exists, `fast` will lap `slow`."],
    bruteForce: "Store visited `ListNode` references in a `HashSet` using O(n) space.",
    solutionExplanation: "Floyd's Tortoise and Hare algorithm detects a cycle in O(1) auxiliary space.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    javaSolution: `public class Solution {
    public boolean hasCycle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }
}`
  },
  {
    id: "p18",
    title: "Merge Two Sorted Lists",
    difficulty: "Easy",
    category: "Linked Lists",
    topicId: "linked-lists",
    pattern: "Dummy Head / Two Pointers",
    prerequisites: ["Singly Linked List"],
    description: "Merge two sorted linked lists and return it as a new sorted list by splicing together the nodes.",
    examples: [
      { input: "list1 = [1,2,4], list2 = [1,3,4]", output: "[1,1,2,3,4,4]", explanation: "Nodes linked in non-decreasing order." }
    ],
    constraints: ["0 <= length <= 50"],
    hints: ["Create a dummy head node to avoid special-casing the first node."],
    bruteForce: "Collect values into a list, sort, and build a new linked list in O((n+m) log(n+m)).",
    solutionExplanation: "Attach smaller of `list1` and `list2` to `tail.next` until one list is exhausted, then attach the remaining list.",
    timeComplexity: "O(n + m)",
    spaceComplexity: "O(1)",
    javaSolution: `class Solution {
    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
        ListNode dummy = new ListNode(0), tail = dummy;
        while (list1 != null && list2 != null) {
            if (list1.val <= list2.val) { tail.next = list1; list1 = list1.next; }
            else { tail.next = list2; list2 = list2.next; }
            tail = tail.next;
        }
        tail.next = (list1 != null) ? list1 : list2;
        return dummy.next;
    }
}`
  },

  // STACKS & QUEUES
  {
    id: "p19",
    title: "Daily Temperatures",
    difficulty: "Medium",
    category: "Stacks & Queues",
    topicId: "stacks",
    pattern: "Monotonic Decreasing Stack",
    prerequisites: ["Monotonic Stack Pattern"],
    description: "Given daily `temperatures`, return `answer[i]` = number of days until a warmer temperature, or 0 if none.",
    examples: [
      { input: "temperatures = [73,74,75,71,69,72,76,73]", output: "[1,1,4,2,1,1,0,0]", explanation: "Day 2 (75) waits 4 days for Day 6 (76)." }
    ],
    constraints: ["1 <= temperatures.length <= 10^5"],
    hints: ["Store indices on a monotonic decreasing stack."],
    bruteForce: "Nested loop scanning forward in O(n²).",
    solutionExplanation: "Pop colder indices whenever `temperatures[i] > temperatures[stack.peek()]` and set `ans[prev] = i - prev`.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    javaSolution: `import java.util.ArrayDeque;
import java.util.Deque;

class Solution {
    public int[] dailyTemperatures(int[] temperatures) {
        int n = temperatures.length;
        int[] ans = new int[n];
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!stack.isEmpty() && temperatures[i] > temperatures[stack.peek()]) {
                int prev = stack.pop();
                ans[prev] = i - prev;
            }
            stack.push(i);
        }
        return ans;
    }
}`
  },
  {
    id: "p20",
    title: "Sliding Window Maximum",
    difficulty: "Hard",
    category: "Stacks & Queues",
    topicId: "queues",
    pattern: "Monotonic Deque",
    prerequisites: ["Queue Implementation", "Sliding Window"],
    description: "Given an array `nums` and window size `k`, return the maximum value in each sliding window of size `k`.",
    examples: [
      { input: "nums = [1,3,-1,-3,5,3,6,7], k = 3", output: "[3,3,5,5,6,7]", explanation: "Max of [1,3,-1] is 3, etc." }
    ],
    constraints: ["1 <= k <= nums.length <= 10^5"],
    hints: ["Maintain a deque of indices whose values are strictly decreasing from front to back.", "Remove indices out of window (`dq.peekFirst() <= i - k`) and smaller elements from back."],
    bruteForce: "Scan each window of size k in O(n × k) time.",
    solutionExplanation: "Monotonic decreasing Deque keeps the current window maximum at `dq.peekFirst()` in amortized O(1) per step.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(k)",
    javaSolution: `import java.util.ArrayDeque;
import java.util.Deque;

class Solution {
    public int[] maxSlidingWindow(int[] nums, int k) {
        int n = nums.length;
        int[] res = new int[n - k + 1];
        Deque<Integer> dq = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
            while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();
            dq.offerLast(i);
            if (i >= k - 1) res[i - k + 1] = nums[dq.peekFirst()];
        }
        return res;
    }
}`
  },

  // TREES
  {
    id: "p21",
    title: "Maximum Depth of Binary Tree",
    difficulty: "Easy",
    category: "Trees",
    topicId: "trees",
    pattern: "DFS / Recursion",
    prerequisites: ["Binary Tree Traversals"],
    description: "Given the `root` of a binary tree, return its maximum depth (number of nodes along the longest path from root to farthest leaf).",
    examples: [
      { input: "root = [3,9,20,null,null,15,7]", output: "3", explanation: "Longest path 3 -> 20 -> 15 has 3 nodes." }
    ],
    constraints: ["0 <= nodes <= 10^4"],
    hints: ["Depth of a node = 1 + max(depth(left), depth(right))."],
    bruteForce: "Level-order BFS counting levels in O(n) time and O(n) queue space.",
    solutionExplanation: "Recursive DFS returns `0` for `null`, otherwise `1 + Math.max(maxDepth(root.left), maxDepth(root.right))`.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(h) recursion stack (O(log n) balanced, O(n) skewed)",
    javaSolution: `class Solution {
    public int maxDepth(TreeNode root) {
        if (root == null) return 0;
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }
}`
  },
  {
    id: "p22",
    title: "Binary Tree Level Order Traversal",
    difficulty: "Medium",
    category: "Trees",
    topicId: "trees",
    pattern: "BFS Queue",
    prerequisites: ["Queue Implementation", "Binary Tree Traversals"],
    description: "Given the `root` of a binary tree, return the level order traversal of its nodes' values (from left to right, level by level).",
    examples: [
      { input: "root = [3,9,20,null,null,15,7]", output: "[[3],[9,20],[15,7]]", explanation: "Grouped by depth." }
    ],
    constraints: ["0 <= nodes <= 2000"],
    hints: ["At the start of each level, capture `int size = queue.size()` and process exactly `size` nodes."],
    bruteForce: "Compute height h, then run h separate DFS passes.",
    solutionExplanation: "Standard Queue BFS processing `queue.size()` nodes per level.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    javaSolution: `import java.util.*;

class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> res = new ArrayList<>();
        if (root == null) return res;
        Queue<TreeNode> q = new ArrayDeque<>();
        q.offer(root);
        while (!q.isEmpty()) {
            int size = q.size();
            List<Integer> level = new ArrayList<>(size);
            for (int i = 0; i < size; i++) {
                TreeNode node = q.poll();
                level.add(node.val);
                if (node.left != null) q.offer(node.left);
                if (node.right != null) q.offer(node.right);
            }
            res.add(level);
        }
        return res;
    }
}`
  },

  // GRAPHS
  {
    id: "p23",
    title: "Number of Islands",
    difficulty: "Medium",
    category: "Graphs",
    topicId: "graphs",
    pattern: "Grid DFS / BFS",
    prerequisites: ["Graph BFS & DFS"],
    description: "Given an m x n 2D binary grid representing '1's (land) and '0's (water), return the number of islands.",
    examples: [
      { input: "grid = [[1,1,0],[1,1,0],[0,0,1]]", output: "2", explanation: "Two separate connected components of '1's." }
    ],
    constraints: ["1 <= m, n <= 300"],
    hints: ["When you encounter a '1', increment island count and sink the entire connected component to '0' via DFS or BFS."],
    bruteForce: "Repeatedly scan and union components.",
    solutionExplanation: "Flood-fill each unvisited `'1'` cell with DFS to mark its connected component visited.",
    timeComplexity: "O(m × n)",
    spaceComplexity: "O(m × n) worst-case recursion stack",
    javaSolution: `class Solution {
    public int numIslands(char[][] grid) {
        int count = 0;
        for (int r = 0; r < grid.length; r++) {
            for (int c = 0; c < grid[0].length; c++) {
                if (grid[r][c] == '1') {
                    count++;
                    dfs(grid, r, c);
                }
            }
        }
        return count;
    }
    private void dfs(char[][] g, int r, int c) {
        if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != '1') return;
        g[r][c] = '0';
        dfs(g, r + 1, c); dfs(g, r - 1, c);
        dfs(g, r, c + 1); dfs(g, r, c - 1);
    }
}`
  },
  {
    id: "p24",
    title: "Course Schedule",
    difficulty: "Medium",
    category: "Graphs",
    topicId: "graphs",
    pattern: "Topological Sort (Kahn's BFS)",
    prerequisites: ["Topological Sorting"],
    description: "Given `numCourses` and `prerequisites` pairs `[a, b]` (must take b before a), return `true` if you can finish all courses (i.e., no cycle exists).",
    examples: [
      { input: "numCourses = 2, prerequisites = [[1,0]]", output: "true", explanation: "Take 0 then 1." }
    ],
    constraints: ["1 <= numCourses <= 2000"],
    hints: ["Build adjacency list + in-degree array. Start BFS from all nodes with in-degree 0."],
    bruteForce: "Run DFS from every node checking back-edges in O(V × (V + E)).",
    solutionExplanation: "Kahn's BFS Topological Sort: count popped nodes; if `visited == numCourses`, the graph is a DAG (no cycle).",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V + E)",
    javaSolution: `import java.util.*;

class Solution {
    public boolean canFinish(int numCourses, int[][] prerequisites) {
        List<List<Integer>> adj = new ArrayList<>();
        int[] indegree = new int[numCourses];
        for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());
        for (int[] p : prerequisites) {
            adj.get(p[1]).add(p[0]);
            indegree[p[0]]++;
        }
        Queue<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < numCourses; i++) if (indegree[i] == 0) q.offer(i);
        int taken = 0;
        while (!q.isEmpty()) {
            int curr = q.poll();
            taken++;
            for (int next : adj.get(curr)) {
                if (--indegree[next] == 0) q.offer(next);
            }
        }
        return taken == numCourses;
    }
}`
  },

  // DYNAMIC PROGRAMMING
  {
    id: "p25",
    title: "Climbing Stairs",
    difficulty: "Easy",
    category: "Dynamic Programming",
    topicId: "dynamic-programming",
    pattern: "1D DP / Fibonacci",
    prerequisites: ["Fibonacci DP (Memoization vs Tabulation)"],
    description: "You are climbing a staircase of `n` steps. Each time you can climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
    examples: [
      { input: "n = 3", output: "3", explanation: "1+1+1, 1+2, 2+1." }
    ],
    constraints: ["1 <= n <= 45"],
    hints: ["`ways(n) = ways(n - 1) + ways(n - 2)`."],
    bruteForce: "Plain recursion in O(2^n) time.",
    solutionExplanation: "Rolling two-variable DP in O(n) time and O(1) space.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    javaSolution: `class Solution {
    public int climbStairs(int n) {
        if (n <= 2) return n;
        int prev2 = 1, prev1 = 2;
        for (int i = 3; i <= n; i++) {
            int curr = prev1 + prev2;
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
}`
  },
  {
    id: "p26",
    title: "Longest Common Subsequence",
    difficulty: "Medium",
    category: "Dynamic Programming",
    topicId: "dynamic-programming",
    pattern: "2D Grid DP",
    prerequisites: ["Longest Common Subsequence"],
    description: "Given two strings `text1` and `text2`, return the length of their longest common subsequence (a subsequence maintains relative order without requiring contiguity).",
    examples: [
      { input: "text1 = \"abcde\", text2 = \"ace\"", output: "3", explanation: "The longest common subsequence is \"ace\" of length 3." }
    ],
    constraints: ["1 <= text1.length, text2.length <= 1000"],
    hints: ["If `text1[i] == text2[j]`, `dp[i][j] = 1 + dp[i-1][j-1]`; else `max(dp[i-1][j], dp[i][j-1])`."],
    bruteForce: "Generate all 2^m subsequences of text1 and check against text2 in exponential time.",
    solutionExplanation: "2D bottom-up DP table of size `(m+1) x (n+1)`.",
    timeComplexity: "O(m × n)",
    spaceComplexity: "O(m × n)",
    javaSolution: `class Solution {
    public int longestCommonSubsequence(String text1, String text2) {
        int m = text1.length(), n = text2.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                    dp[i][j] = 1 + dp[i - 1][j - 1];
                } else {
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
                }
            }
        }
        return dp[m][n];
    }
}`
  }
];
