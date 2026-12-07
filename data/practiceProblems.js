import { EXTRA_PRACTICE_PROBLEMS } from "./practiceProblemsExtra.js";

const BASE_PRACTICE_PROBLEMS = [
  {
    id: "p1",
    title: "Two Sum",
    difficulty: "Easy",
    category: "Hashing",
    topicId: "hashing",
    pattern: "Hash Map / Frequency Map",
    description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]."
      },
      {
        input: "nums = [3,2,4], target = 6",
        output: "[1,2]",
        explanation: "nums[1] + nums[2] == 6."
      }
    ],
    constraints: [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9",
      "Only one valid answer exists."
    ],
    hints: [
      "A brute force approach would check all pairs in O(n²). Can we do better with auxiliary space?",
      "For each element x, we need to know if (target - x) exists in the array.",
      "A Hash Map allows O(1) lookup of previously seen elements and their indices."
    ],
    solutionExplanation: "Iterate through the array. For each element, compute `complement = target - nums[i]`. If `complement` exists in our HashMap, return the current index and the stored index. Otherwise, put `nums[i]` and its index into the map.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    javaSolution: `import java.util.HashMap;
import java.util.Map;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (map.containsKey(complement)) {
                return new int[] { map.get(complement), i };
            }
            map.put(nums[i], i);
        }
        return new int[] {};
    }
}`
  },
  {
    id: "p2",
    title: "Valid Parentheses",
    difficulty: "Easy",
    category: "Stacks",
    topicId: "stacks",
    pattern: "LIFO Stack Matching",
    description: "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid. Open brackets must be closed by the same type of brackets in the correct order.",
    examples: [
      {
        input: "s = '()[]{}'",
        output: "true",
        explanation: "All brackets close symmetrically."
      },
      {
        input: "s = '(]'",
        output: "false",
        explanation: "Closing bracket does not match last opened bracket."
      }
    ],
    constraints: [
      "1 <= s.length <= 10^4",
      "s consists of parentheses only '()[]{}'."
    ],
    hints: [
      "Use a stack to remember which opening bracket was encountered most recently.",
      "When encountering a closing bracket, the top of the stack must be its matching open bracket."
    ],
    solutionExplanation: "Push closing characters corresponding to opened brackets onto the stack. When a closing bracket is read, pop from the stack and verify identity. If stack is empty or mismatch occurs, return false.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    javaSolution: `import java.util.Stack;

class Solution {
    public boolean isValid(String s) {
        Stack<Character> stack = new Stack<>();
        for (char c : s.toCharArray()) {
            if (c == '(') stack.push(')');
            else if (c == '{') stack.push('}');
            else if (c == '[') stack.push(']');
            else if (stack.isEmpty() || stack.pop() != c) return false;
        }
        return stack.isEmpty();
    }
}`
  },
  {
    id: "p3",
    title: "Reverse Linked List",
    difficulty: "Easy",
    category: "Linked Lists",
    topicId: "linked-lists",
    pattern: "Three Pointer In-Place Reversal",
    description: "Given the head of a singly linked list, reverse the list, and return the reversed list.",
    examples: [
      {
        input: "head = [1,2,3,4,5]",
        output: "[5,4,3,2,1]",
        explanation: "All next pointers are reversed."
      }
    ],
    constraints: [
      "The number of nodes in the list is the range [0, 5000].",
      "-5000 <= Node.val <= 5000"
    ],
    hints: [
      "Keep track of three pointers: prev, curr, and next.",
      "Before overwriting curr.next, preserve next = curr.next."
    ],
    solutionExplanation: "Iterate through the list. Save `curr.next` in `nextTemp`, point `curr.next` backwards to `prev`, then advance `prev = curr` and `curr = nextTemp`. Return `prev` when `curr` reaches null.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    javaSolution: `class ListNode {
    int val;
    ListNode next;
    ListNode(int val) { this.val = val; }
}

class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev = null;
        ListNode curr = head;
        while (curr != null) {
            ListNode nextTemp = curr.next;
            curr.next = prev;
            prev = curr;
            curr = nextTemp;
        }
        return prev;
    }
}`
  },
  {
    id: "p4",
    title: "Container With Most Water",
    difficulty: "Medium",
    category: "Arrays",
    topicId: "arrays",
    pattern: "Two Pointers (Converging)",
    prerequisites: ["Two Pointers Technique"],
    description: "You are given an integer array height of length n. Find two lines that together with the x-axis form a container, such that the container contains the most water. Return the maximum amount of water a container can store.",
    examples: [
      {
        input: "height = [1,8,6,2,5,4,8,3,7]",
        output: "49",
        explanation: "The max area is between index 1 and index 8: min(8, 7) * (8 - 1) = 7 * 7 = 49."
      }
    ],
    constraints: [
      "n == height.length",
      "2 <= n <= 10^5",
      "0 <= height[i] <= 10^4"
    ],
    hints: [
      "Start with the widest container: left = 0, right = n - 1.",
      "The height of the water is constrained by the shorter line.",
      "To find a potentially taller container, move the pointer that points to the shorter line."
    ],
    bruteForce: "Check all pairs (i, j) and compute (j - i) * min(height[i], height[j]) in O(n²) time.",
    solutionExplanation: "Using two pointers at opposite ends, compute the area `(right - left) * min(height[left], height[right])`. In each step, advance whichever pointer has the lower height, because keeping the shorter line cannot yield a greater area with a narrower width.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    javaSolution: `class Solution {
    public int maxArea(int[] height) {
        int left = 0, right = height.length - 1;
        int maxArea = 0;
        
        while (left < right) {
            int currentHeight = Math.min(height[left], height[right]);
            int currentArea = currentHeight * (right - left);
            maxArea = Math.max(maxArea, currentArea);
            
            if (height[left] < height[right]) {
                left++;
            } else {
                right--;
            }
        }
        return maxArea;
    }
}`
  },
  {
    id: "p5",
    title: "Lowest Common Ancestor of a Binary Tree",
    difficulty: "Medium",
    category: "Trees",
    topicId: "trees",
    pattern: "Recursive Tree Traversal",
    description: "Given a binary tree, find the lowest common ancestor (LCA) of two given nodes, p and q. The lowest common ancestor is defined between two nodes p and q as the lowest node in T that has both p and q as descendants.",
    examples: [
      {
        input: "root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1",
        output: "3",
        explanation: "The LCA of nodes 5 and 1 is 3."
      }
    ],
    constraints: [
      "The number of nodes in the tree is in the range [2, 10^5].",
      "-10^9 <= Node.val <= 10^9",
      "All Node.val are unique.",
      "p != q and both p and q exist in the tree."
    ],
    hints: [
      "Traverse the tree recursively from root.",
      "If the current node is null, or matches either p or q, return current node.",
      "If both left and right recursive calls return non-null, current node is the LCA."
    ],
    solutionExplanation: "Recurse into left and right subtrees. If root matches p or q, return root. If both left and right subtrees return non-null, root is the LCA. If only one returns non-null, bubble up that non-null node.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(h)",
    javaSolution: `class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int x) { val = x; }
}

class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null || root == p || root == q) return root;
        
        TreeNode left = lowestCommonAncestor(root.left, p, q);
        TreeNode right = lowestCommonAncestor(root.right, p, q);
        
        if (left != null && right != null) return root;
        return left != null ? left : right;
    }
}`
  },
  {
    id: "p6",
    title: "Coin Change",
    difficulty: "Medium",
    category: "Dynamic Programming",
    topicId: "dynamic-programming",
    pattern: "Unbounded Knapsack / Minimum Cost DP",
    description: "You are given an integer array coins representing coins of different denominations and an integer amount. Return the fewest number of coins that you need to make up that amount. If that amount cannot be made up, return -1.",
    examples: [
      {
        input: "coins = [1,2,5], amount = 11",
        output: "3",
        explanation: "11 = 5 + 5 + 1 (3 coins)."
      },
      {
        input: "coins = [2], amount = 3",
        output: "-1",
        explanation: "Amount 3 cannot be formed using coin 2."
      }
    ],
    constraints: [
      "1 <= coins.length <= 12",
      "1 <= coins[i] <= 2^31 - 1",
      "0 <= amount <= 10^4"
    ],
    hints: [
      "Define dp[i] as the minimum coins needed to make amount i.",
      "Initialize dp table with amount + 1 (representing infinity).",
      "For each coin c, dp[i] = min(dp[i], dp[i - c] + 1)."
    ],
    solutionExplanation: "Bottom-up tabulation where `dp[i]` represents min coins for target `i`. Set `dp[0] = 0` and all other slots to `amount + 1`. For each target `i` from 1 to `amount` and each coin, update `dp[i] = min(dp[i], dp[i - coin] + 1)`. If `dp[amount] > amount`, return -1.",
    timeComplexity: "O(amount * coins.length)",
    spaceComplexity: "O(amount)",
    javaSolution: `import java.util.Arrays;

class Solution {
    public int coinChange(int[] coins, int amount) {
        int max = amount + 1;
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, max);
        dp[0] = 0;
        
        for (int i = 1; i <= amount; i++) {
            for (int coin : coins) {
                if (coin <= i) {
                    dp[i] = Math.min(dp[i], dp[i - coin] + 1);
                }
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
}`
  }
];

export const PRACTICE_PROBLEMS = [
  ...BASE_PRACTICE_PROBLEMS,
  ...EXTRA_PRACTICE_PROBLEMS,
];
