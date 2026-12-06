// Java Implementations and Complete Content for Arrays & Sorting Module

export const ARRAYS_IMPLEMENTATIONS = {
  "linear-search": {
    id: "linear-search",
    title: "Linear Search",
    category: "arrays",
    categoryTitle: "Arrays",
    subcategory: "Searching",
    slug: "linear-search",
    difficulty: "Easy",
    hasVisualizer: true,
    shortDescription: "Sequential search checking every element from left to right in contiguous memory until a match is found or end of array is reached.",
    problemStatement: "Given an unsorted integer array `nums` and a target value `target`, search for target. If found, return its 0-based index; otherwise, return -1.",
    realWorldApplication: "Scanning unsorted small collections, validating user form fields, searching in single-pass data streams where sorting is not feasible.",
    prerequisites: ["Array traversal", "Conditional statements"],
    stepByStepExplanation: [
      "Initialize loop index i = 0.",
      "At each index, compare nums[i] with target.",
      "If nums[i] == target, immediately return index i.",
      "If loop terminates without matching, return -1 to signal element absent."
    ],
    pseudocode: `function linearSearch(nums, target):
    for i from 0 to nums.length - 1:
        if nums[i] == target:
            return i
    return -1`,
    javaImplementation: `public class LinearSearch {
    public static int search(int[] nums, int target) {
        if (nums == null || nums.length == 0) return -1;

        for (int i = 0; i < nums.length; i++) {
            if (nums[i] == target) {
                return i; // Target located
            }
        }
        return -1; // Target absent
    }

    public static void main(String[] args) {
        int[] nums = {29, 10, 14, 37, 13, 42, 8};
        int target = 37;

        int index = search(nums, target);
        System.out.println("Array: " + java.util.Arrays.toString(nums));
        System.out.println("Searching for target: " + target);
        System.out.println(index != -1 ? "Target found at index: " + index : "Target not found");
    }
}`,
    sampleInput: "nums = [29, 10, 14, 37, 13, 42, 8], target = 37",
    expectedOutput: "Array: [29, 10, 14, 37, 13, 42, 8]\nSearching for target: 37\nTarget found at index: 3",
    codeExplanation: "1. Checks boundary conditions `nums == null || nums.length == 0` first.\n2. Iterates sequentially from index 0 to length - 1.\n3. Early exit immediately upon finding the target element in best-case O(1) time.",
    timeComplexity: {
      best: "O(1) - Target is at index 0.",
      average: "O(n) - Target located around middle.",
      worst: "O(n) - Target is at last index or absent entirely.",
      note: "Standard sequential comparison model."
    },
    spaceComplexity: {
      value: "O(1)",
      note: "Constant auxiliary memory; only a single loop index integer allocated."
    },
    advantages: [
      "Does not require the array to be sorted.",
      "Works on unsorted arrays, linked lists, and streams.",
      "Extremely simple with minimal branch prediction overhead."
    ],
    limitations: [
      "Slow on large datasets (1,000,000 items requires up to 1,000,000 checks)."
    ],
    edgeCases: [
      "Empty array returns -1.",
      "Target is first element (returns 0).",
      "Multiple occurrences (returns first occurrence)."
    ],
    practiceProblems: [
      { title: "1295. Find Numbers with Even Number of Digits", difficulty: "Easy", link: "https://leetcode.com/problems/find-numbers-with-even-number-of-digits/" },
      { title: "1672. Richest Customer Wealth", difficulty: "Easy", link: "https://leetcode.com/problems/richest-customer-wealth/" }
    ]
  },

  "binary-search": {
    id: "binary-search",
    title: "Binary Search",
    category: "arrays",
    categoryTitle: "Arrays",
    subcategory: "Searching",
    slug: "binary-search",
    difficulty: "Easy",
    hasVisualizer: true,
    conceptTags: ["Binary Search", "Divide & Conquer", "Sorted Array", "Logarithmic Time O(log n)", "Overflow-Safe Midpoint"],
    shortDescription: "A fast searching technique that repeatedly cuts a sorted search space in half by comparing the middle element with the target.",
    problemStatement: "Given a sorted array of integers `nums` (ascending order) and an integer `target`, return the index of `target` if it exists in `nums`, or `-1` otherwise. When duplicates exist, standard binary search returns any matching index, whereas Lower Bound / Upper Bound variants find the first or last occurrence.",
    realWorldApplication: "Database B-tree index lookups, git bisect commit debugging, dictionary word lookup, and Java's `Arrays.binarySearch()`.",
    prerequisites: ["Array indexing", "Sorted order invariant", "Integer division"],
    whyNeeded: {
      problem: "Linear search checks elements one by one, taking up to 1,000,000 comparisons for a million-element array.",
      whyIntroduced: "When data is already sorted, checking the middle element tells us immediately which half cannot possibly contain the target, eliminating 50% of candidates per step.",
      whenToUse: "Whenever the array is sorted (or a monotonic condition holds over an answer range) and you need O(log n) lookups.",
      alternatives: "Linear Search (O(n), works on unsorted data) or HashSet/HashMap (O(1) average lookup, but uses O(n) extra memory and loses order)."
    },
    intuition: {
      analogy: "Imagine looking up the word 'Mango' in a 1,000-page dictionary. You don't read from page 1. You open near the middle (page 500, letter 'M'/'N'), see if 'Mango' comes before or after, and immediately discard the entire irrelevant half.",
      keyInsight: "Because the array is sorted, `nums[mid] < target` guarantees every element at indices `0..mid` is also smaller than `target`, so we safely jump `low = mid + 1`."
    },
    dryRun: {
      input: "nums = [8, 10, 13, 14, 29, 37, 42], target = 37",
      steps: [
        { step: "Init", state: "low = 0, high = 6 | Search range: [8, 10, 13, 14, 29, 37, 42]", note: "Full sorted array is active." },
        { step: "Step 1", state: "mid = 0 + (6 - 0) / 2 = 3 | nums[3] = 14 < 37", note: "14 is smaller than 37, so indices 0..3 cannot hold 37. Set low = mid + 1 = 4." },
        { step: "Step 2", state: "low = 4, high = 6, mid = 4 + (6 - 4) / 2 = 5 | nums[5] = 37 == 37", note: "Midpoint matches target! Return index 5 immediately." }
      ],
      finalOutput: "5 (found in 2 comparisons instead of 6 with Linear Search)"
    },
    stepByStepExplanation: [
      "Verify the array is sorted. Initialize `low = 0` and `high = nums.length - 1`.",
      "Loop while `low <= high` (closed interval `[low, high]` still has at least one element).",
      "Compute `mid = low + (high - low) / 2` to avoid 32-bit integer overflow.",
      "If `nums[mid] == target`, return `mid`.",
      "If `nums[mid] < target`, the target can only be to the right, so set `low = mid + 1`.",
      "If `nums[mid] > target`, the target can only be to the left, so set `high = mid - 1`.",
      "If the loop exits (`low > high`), the search space is empty; return `-1`."
    ],
    invariants: [
      "If `target` exists in `nums`, it is always within the closed interval `[low, high]`.",
      "Every index `< low` has value `< target` (or was already checked); every index `> high` has value `> target`."
    ],
    pseudocode: `function binarySearch(nums, target):
    low = 0, high = nums.length - 1
    while low <= high:
        mid = low + (high - low) / 2
        if nums[mid] == target:
            return mid
        else if nums[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1`,
    javaImplementation: `import java.util.Arrays;

public class BinarySearch {
    public static int search(int[] nums, int target) {
        if (nums == null || nums.length == 0) return -1;

        int low = 0;
        int high = nums.length - 1;

        while (low <= high) {
            // Overflow-safe midpoint: avoids (low + high) exceeding Integer.MAX_VALUE
            int mid = low + (high - low) / 2;

            if (nums[mid] == target) {
                return mid; // Target found
            } else if (nums[mid] < target) {
                low = mid + 1; // Discard left half including mid
            } else {
                high = mid - 1; // Discard right half including mid
            }
        }
        return -1; // Search space exhausted
    }

    public static void main(String[] args) {
        int[] sortedNums = {8, 10, 13, 14, 29, 37, 42};
        int target = 37;

        int result = search(sortedNums, target);
        System.out.println("Sorted Array: " + Arrays.toString(sortedNums));
        System.out.println("Target: " + target);
        System.out.println("Result Index: " + result);
    }
}`,
    sampleInput: "nums = [8, 10, 13, 14, 29, 37, 42], target = 37",
    expectedOutput: "Sorted Array: [8, 10, 13, 14, 29, 37, 42]\nTarget: 37\nResult Index: 5",
    codeExplanation: "1. `low <= high` ensures even a 1-element interval (`low == high`) is checked before concluding absence.\n2. `low + (high - low) / 2` computes the exact floor midpoint without risking signed 32-bit overflow.\n3. Each branch strictly shrinks the interval by at least 1 element (`mid + 1` or `mid - 1`), guaranteeing termination.",
    syntaxNotes: [
      "`nums.length` is a field on Java arrays (no parentheses, unlike `String.length()`).",
      "Integer division `/` in Java truncates toward zero, so `(high - low) / 2` automatically gives the floor.",
      "`Integer.MAX_VALUE` is `2,147,483,647`; `low + high` can overflow on huge arrays, whereas `low + (high - low) / 2` cannot."
    ],
    timeComplexity: {
      best: "O(1)",
      bestReason: "Target happens to sit at the initial midpoint `mid` on the very first comparison.",
      average: "O(log n)",
      averageReason: "Each comparison halves the remaining search space: `n -> n/2 -> n/4 -> ... -> 1`, taking at most `floor(log2(n)) + 1` steps.",
      worst: "O(log n)",
      worstReason: "Target is at a leaf of the binary decision tree or absent from the array (~20 steps for 1,000,000 items).",
      note: "Logarithmic scaling makes Binary Search dramatically faster than O(n) Linear Search for large sorted datasets."
    },
    spaceComplexity: {
      value: "O(1)",
      inputSpace: "O(n) for the input array `nums`",
      auxiliarySpace: "O(1) — only three `int` variables (`low`, `high`, `mid`)",
      recursionStack: "O(1) iterative (note: a recursive implementation would use O(log n) call stack frames)",
      note: "Iterative Binary Search is preferred over recursive in production Java to avoid O(log n) stack overhead."
    },
    whenToUse: {
      suitable: "Sorted arrays, monotonic predicate functions (Binary Search on Answer), and finding boundaries (Lower/Upper Bound, First/Last occurrence).",
      notSuitable: "Unsorted data (sorting first costs O(n log n), slower than one O(n) linear scan) or Linked Lists (no O(1) random indexing).",
      alternatives: "Linear Search for small or unsorted arrays; HashMap/HashSet when O(1) unsorted lookups are needed repeatedly."
    },
    advantages: [
      "O(log n) worst-case lookup with zero extra memory.",
      "Extends cleanly to Lower Bound, Upper Bound, and Binary Search on Answer."
    ],
    limitations: [
      "Strictly requires sorted or monotonic structure.",
      "Standard version returns any matching index when duplicates exist; use Lower/Upper Bound for first/last occurrence."
    ],
    edgeCases: [
      { case: "Empty or null array", handling: "Return -1 immediately before accessing `nums[0]`." },
      { case: "Single-element array", handling: "`low = 0, high = 0`; `low <= high` checks index 0." },
      { case: "Duplicate values", handling: "Standard binary search stops at the first match it hits (not necessarily the leftmost). Use Lower Bound (`high = mid` or record answer and continue left) to find the first occurrence." },
      { case: "Target out of bounds (`< nums[0]` or `> nums[n-1]`)", handling: "Loop shrinks until `low > high` and returns -1 cleanly." },
      { case: "Large indices overflow", handling: "Use `low + (high - low) / 2` instead of `(low + high) / 2`." }
    ],
    commonMistakes: [
      { mistake: "Writing `while (low < high)` when returning inside the loop.", fix: "When `low == high`, that final element won't be checked! Use `while (low <= high)` for closed-interval `[low, high]` search." },
      { mistake: "Writing `low = mid` or `high = mid` with `while (low <= high)`.", fix: "That causes an infinite loop when `low == high == mid`! Always move past `mid` (`low = mid + 1`, `high = mid - 1`) in standard search." },
      { mistake: "Using `(low + high) / 2`.", fix: "Use `low + (high - low) / 2` to prevent integer overflow." }
    ],
    relatedAlgorithms: ["lower-upper-bound", "binary-search-answer", "linear-search"],
    practiceProblems: [
      {
        title: "704. Binary Search",
        difficulty: "Easy",
        pattern: "Standard Binary Search",
        link: "https://leetcode.com/problems/binary-search/",
        statement: "Given an array of integers `nums` sorted in ascending order and an integer `target`, return the index of `target` if it exists, otherwise return `-1`.",
        constraints: ["1 <= nums.length <= 10^4", "All integers in nums are unique", "nums is sorted in ascending order"],
        hints: ["Maintain closed interval [low, high].", "Compare nums[mid] with target and discard the half that cannot contain target."],
        bruteForce: "Scan every element from index 0 to n-1 in O(n) time.",
        optimized: "Use standard iterative Binary Search with overflow-safe midpoint `low + (high - low) / 2`.",
        complexity: "Time: O(log n) | Space: O(1)",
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
        title: "34. Find First and Last Position of Element in Sorted Array",
        difficulty: "Medium",
        pattern: "Lower & Upper Bound",
        link: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/",
        statement: "Given a sorted array with possible duplicates and a target, find the starting and ending index of `target`. Return `[-1, -1]` if not found.",
        constraints: ["0 <= nums.length <= 10^5", "Must run in O(log n) time"],
        hints: ["Run two binary searches: one biased left (when nums[mid] == target, record mid and search high = mid - 1) and one biased right (low = mid + 1)."],
        bruteForce: "Linear scan from both ends in O(n) time.",
        optimized: "Two modified binary searches: findFirst and findLast.",
        complexity: "Time: O(log n) | Space: O(1)",
        javaSolution: `class Solution {
    public int[] searchRange(int[] nums, int target) {
        return new int[] { findBound(nums, target, true), findBound(nums, target, false) };
    }
    private int findBound(int[] nums, int target, boolean first) {
        int low = 0, high = nums.length - 1, ans = -1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (nums[mid] == target) {
                ans = mid;
                if (first) high = mid - 1;
                else low = mid + 1;
            } else if (nums[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return ans;
    }
}`
      },
      {
        title: "4. Median of Two Sorted Arrays",
        difficulty: "Hard",
        pattern: "Binary Search on Partition",
        link: "https://leetcode.com/problems/median-of-two-sorted-arrays/",
        statement: "Given two sorted arrays `nums1` and `nums2` of size m and n respectively, return the median of the two sorted arrays in O(log(min(m, n))) time.",
        constraints: ["0 <= m, n <= 1000", "1 <= m + n <= 2000"],
        hints: ["Binary search how many elements to take from the smaller array so that left halves together equal half the total length."],
        bruteForce: "Merge both arrays in O(m + n) time and pick the middle element(s).",
        optimized: "Binary search the partition index in the smaller array, verifying `maxLeft1 <= minRight2 && maxLeft2 <= minRight1`.",
        complexity: "Time: O(log(min(m, n))) | Space: O(1)",
        javaSolution: `class Solution {
    public double findMedianSortedArrays(int[] nums1, int[] nums2) {
        if (nums1.length > nums2.length) return findMedianSortedArrays(nums2, nums1);
        int m = nums1.length, n = nums2.length;
        int low = 0, high = m;
        while (low <= high) {
            int i = low + (high - low) / 2;
            int j = (m + n + 1) / 2 - i;
            int maxL1 = (i == 0) ? Integer.MIN_VALUE : nums1[i - 1];
            int minR1 = (i == m) ? Integer.MAX_VALUE : nums1[i];
            int maxL2 = (j == 0) ? Integer.MIN_VALUE : nums2[j - 1];
            int minR2 = (j == n) ? Integer.MAX_VALUE : nums2[j];
            if (maxL1 <= minR2 && maxL2 <= minR1) {
                if ((m + n) % 2 == 0) return (Math.max(maxL1, maxL2) + Math.min(minR1, minR2)) / 2.0;
                return Math.max(maxL1, maxL2);
            } else if (maxL1 > minR2) high = i - 1;
            else low = i + 1;
        }
        return 0.0;
    }
}`
      }
    ]
  },

  "two-pointers": {
    id: "two-pointers",
    title: "Two Pointers Technique",
    category: "arrays",
    categoryTitle: "Arrays",
    subcategory: "Techniques",
    slug: "two-pointers",
    difficulty: "Medium",
    hasVisualizer: true,
    shortDescription: "Using two directional index markers that converge inward or advance in parallel to solve array and sequence problems in linear O(n) time.",
    problemStatement: "Given a 1-indexed array of integers `numbers` that is already sorted in non-decreasing order, find two numbers such that they add up to a specific `target` number. Return indices as [index1, index2].",
    realWorldApplication: "Pair matching in sorted financial order books, palindrome verification, trapped rain water calculation, finding optimal payload pairs.",
    prerequisites: ["Sorted array invariant", "Array indexing"],
    stepByStepExplanation: [
      "Place left pointer at index 0 and right pointer at index n - 1.",
      "Compute current sum = nums[left] + nums[right].",
      "If sum == target: return indices [left + 1, right + 1].",
      "If sum < target: increment left to increase sum.",
      "If sum > target: decrement right to decrease sum.",
      "Terminate when left >= right."
    ],
    pseudocode: `function twoSumSorted(nums, target):
    left = 0, right = nums.length - 1
    while left < right:
        sum = nums[left] + nums[right]
        if sum == target:
            return [left + 1, right + 1]
        else if sum < target:
            left = left + 1
        else:
            right = right - 1
    return [-1, -1]`,
    javaImplementation: `public class TwoPointersPairSum {
    public static int[] twoSum(int[] numbers, int target) {
        int left = 0;
        int right = numbers.length - 1;

        while (left < right) {
            int currentSum = numbers[left] + numbers[right];

            if (currentSum == target) {
                // Return 1-based indices per LeetCode 167 convention
                return new int[]{left + 1, right + 1};
            } else if (currentSum < target) {
                left++; // Need a larger sum
            } else {
                right--; // Need a smaller sum
            }
        }
        return new int[]{-1, -1}; // No valid pair
    }

    public static void main(String[] args) {
        int[] numbers = {2, 7, 11, 15};
        int target = 9;

        int[] result = twoSum(numbers, target);
        System.out.println("Input: " + java.util.Arrays.toString(numbers) + ", Target = " + target);
        System.out.println("Pair Indices (1-based): [" + result[0] + ", " + result[1] + "]");
        System.out.println("Values: " + numbers[result[0] - 1] + " + " + numbers[result[1] - 1] + " = " + target);
    }
}`,
    sampleInput: "numbers = [2, 7, 11, 15], target = 9",
    expectedOutput: "Input: [2, 7, 11, 15], Target = 9\nPair Indices (1-based): [1, 2]\nValues: 2 + 7 = 9",
    codeExplanation: "1. `left` starts at lowest value, `right` starts at highest value.\n2. Because the array is sorted, incrementing `left` strictly increases the sum, and decrementing `right` strictly decreases the sum.\n3. Replaces nested O(n^2) loops with a single O(n) inward sweep.",
    timeComplexity: {
      best: "O(1) - Outer pair sums to target.",
      average: "O(n) - Pointers scan inward.",
      worst: "O(n) - At most n pointer moves total.",
      note: "Linear time complexity."
    },
    spaceComplexity: {
      value: "O(1)",
      note: "Requires strictly constant extra memory for two index variables."
    },
    advantages: [
      "Reduces time complexity from quadratic O(n^2) to linear O(n).",
      "Requires strictly O(1) auxiliary heap memory."
    ],
    limitations: [
      "Requires the sequence to be sorted beforehand."
    ],
    edgeCases: [
      "Negative integers in array.",
      "Target cannot be formed (returns [-1, -1]).",
      "Exact duplicate values forming target (e.g. [3, 3], target=6)."
    ],
    practiceProblems: [
      { title: "167. Two Sum II - Input Array Is Sorted", difficulty: "Medium", link: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/" },
      { title: "11. Container With Most Water", difficulty: "Medium", link: "https://leetcode.com/problems/container-with-most-water/" },
      { title: "15. 3Sum", difficulty: "Medium", link: "https://leetcode.com/problems/3sum/" }
    ]
  },

  "sliding-window": {
    id: "sliding-window",
    title: "Sliding Window Technique",
    category: "arrays",
    categoryTitle: "Arrays",
    subcategory: "Techniques",
    slug: "sliding-window",
    difficulty: "Medium",
    hasVisualizer: true,
    shortDescription: "Maintaining a contiguous subsegment window over sequential elements to compute running statistics without redundant recalculations in O(n) total time.",
    problemStatement: "Given an array of integers `nums` and an integer `k`, find the maximum sum of any contiguous subarray of length `k`.",
    realWorldApplication: "Network throughput rate limiting, audio signal moving average smoothing, video frame buffering, financial moving window volatility.",
    prerequisites: ["Contiguous subarrays", "Prefix Sum basics"],
    stepByStepExplanation: [
      "Compute sum of first k elements to initialize window.",
      "Initialize maxSum = currentWindowSum.",
      "Iterate index i from k to nums.length - 1:",
      "Subtract outgoing element nums[i - k] and add incoming element nums[i].",
      "Update maxSum = max(maxSum, currentWindowSum).",
      "Return maxSum."
    ],
    pseudocode: `function maxSubarraySumK(nums, k):
    windowSum = sum of first k elements
    maxSum = windowSum
    for i from k to nums.length - 1:
        windowSum = windowSum - nums[i - k] + nums[i]
        maxSum = max(maxSum, windowSum)
    return maxSum`,
    javaImplementation: `public class SlidingWindowMaxSum {
    public static int findMaxAverageSubarray(int[] nums, int k) {
        if (nums == null || nums.length < k) {
            throw new IllegalArgumentException("Array length must be >= k");
        }

        // 1. Compute sum of initial window of size k
        int currentWindowSum = 0;
        for (int i = 0; i < k; i++) {
            currentWindowSum += nums[i];
        }

        int maxSum = currentWindowSum;
        int maxStartIndex = 0;

        // 2. Slide window across remainder of array
        for (int i = k; i < nums.length; i++) {
            int outgoing = nums[i - k];
            int incoming = nums[i];

            currentWindowSum = currentWindowSum - outgoing + incoming;

            if (currentWindowSum > maxSum) {
                maxSum = currentWindowSum;
                maxStartIndex = i - k + 1;
            }
        }

        System.out.println("Optimal window found at index [" + maxStartIndex + "..." + (maxStartIndex + k - 1) + "]");
        return maxSum;
    }

    public static void main(String[] args) {
        int[] nums = {2, 1, 5, 1, 3, 2};
        int k = 3;

        int maxSum = findMaxAverageSubarray(nums, k);
        System.out.println("Array: " + java.util.Arrays.toString(nums) + ", Window K = " + k);
        System.out.println("Maximum Subarray Sum: " + maxSum);
    }
}`,
    sampleInput: "nums = [2, 1, 5, 1, 3, 2], k = 3",
    expectedOutput: "Optimal window found at index [2...4]\nArray: [2, 1, 5, 1, 3, 2], Window K = 3\nMaximum Subarray Sum: 9",
    codeExplanation: "1. Rather than re-summing k elements in an inner loop (which would cost O(n * k)), sliding window computes state transition in O(1) per step.\n2. Subtracts the departing element `nums[i - k]` and adds the new element `nums[i]`.\n3. Total time is strictly linear O(n).",
    timeComplexity: {
      best: "O(n) - Single pass over input array.",
      average: "O(n) - Each element added and removed once.",
      worst: "O(n) - Linear runtime guaranteed.",
      note: "Drastic optimization from naive O(n * k) approach."
    },
    spaceComplexity: {
      value: "O(1)",
      note: "Constant auxiliary memory; window sums accumulated in scalar variables."
    },
    advantages: [
      "Eliminates nested loops completely.",
      "Easily adaptable to dynamic window sizes (e.g. expanding until condition fails)."
    ],
    limitations: [
      "Only applies to contiguous subarrays or substrings.",
      "Cannot be applied to non-contiguous subsequences."
    ],
    edgeCases: [
      "Array length exactly equal to k.",
      "k = 1 (every element is its own window).",
      "Array contains negative numbers."
    ],
    practiceProblems: [
      { title: "643. Maximum Average Subarray I", difficulty: "Easy", link: "https://leetcode.com/problems/maximum-average-subarray-i/" },
      { title: "3. Longest Substring Without Repeating Characters", difficulty: "Medium", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
      { title: "76. Minimum Window Substring", difficulty: "Hard", link: "https://leetcode.com/problems/minimum-window-substring/" }
    ]
  },

  "kadanes-algorithm": {
    id: "kadanes-algorithm",
    title: "Kadane's Algorithm (Maximum Subarray)",
    category: "arrays",
    categoryTitle: "Arrays",
    subcategory: "Techniques",
    slug: "kadanes-algorithm",
    difficulty: "Medium",
    hasVisualizer: true,
    shortDescription: "Optimal linear algorithm for finding the maximum sum contiguous subarray by discarding negative prefix accumulations.",
    problemStatement: "Given an integer array `nums`, find the subarray with the largest sum, and return its sum.",
    realWorldApplication: "Genomic sequence motif scoring, peak financial profit interval detection, image processing edge contrast filters.",
    prerequisites: ["Contiguous subarrays", "Dynamic Programming intuition"],
    stepByStepExplanation: [
      "Initialize currentMax = nums[0] and maxSoFar = nums[0].",
      "Iterate from index 1 to n - 1.",
      "Decide whether to add nums[i] to existing subarray or start fresh: currentMax = max(nums[i], currentMax + nums[i]).",
      "Update global max: maxSoFar = max(maxSoFar, currentMax).",
      "Return maxSoFar."
    ],
    pseudocode: `function kadane(nums):
    currentMax = nums[0]
    maxSoFar = nums[0]
    for i from 1 to nums.length - 1:
        currentMax = max(nums[i], currentMax + nums[i])
        maxSoFar = max(maxSoFar, currentMax)
    return maxSoFar`,
    javaImplementation: `public class KadaneAlgorithm {
    public static int maxSubArray(int[] nums) {
        if (nums == null || nums.length == 0) return 0;

        int currentMax = nums[0];
        int maxSoFar = nums[0];
        int start = 0, end = 0, tempStart = 0;

        for (int i = 1; i < nums.length; i++) {
            if (nums[i] > currentMax + nums[i]) {
                currentMax = nums[i]; // Start new subarray
                tempStart = i;
            } else {
                currentMax += nums[i]; // Extend current subarray
            }

            if (currentMax > maxSoFar) {
                maxSoFar = currentMax;
                start = tempStart;
                end = i;
            }
        }

        System.out.println("Maximum contiguous subarray spans indices [" + start + "..." + end + "]");
        return maxSoFar;
    }

    public static void main(String[] args) {
        int[] nums = {-2, 1, -3, 4, -1, 2, 1, -5, 4};

        int max = maxSubArray(nums);
        System.out.println("Input: " + java.util.Arrays.toString(nums));
        System.out.println("Maximum Subarray Sum: " + max); // Output 6 (from [4, -1, 2, 1])
    }
}`,
    sampleInput: "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]",
    expectedOutput: "Maximum contiguous subarray spans indices [3...6]\nInput: [-2, 1, -3, 4, -1, 2, 1, -5, 4]\nMaximum Subarray Sum: 6",
    codeExplanation: "1. At each element, Kadane asks: is it better to extend the current running subarray, or restart fresh from `nums[i]`?\n2. Whenever `currentMax` falls below 0, it would only harm subsequent elements, so a negative running sum is discarded.\n3. Computes the globally optimal subarray sum in a single O(n) pass.",
    timeComplexity: {
      best: "O(n) - Single linear pass.",
      average: "O(n) - Inspects each element once.",
      worst: "O(n) - Guaranteed linear bound.",
      note: "Optimal solution for maximum subarray sum."
    },
    spaceComplexity: {
      value: "O(1)",
      note: "Only scalar running sum variables maintained in memory."
    },
    advantages: [
      "Optimal O(n) runtime compared to naive O(n^3) or prefix sum O(n^2).",
      "Strictly O(1) auxiliary space.",
      "Can easily track the exact starting and ending indices."
    ],
    limitations: [
      "Designed specifically for contiguous linear sequences."
    ],
    edgeCases: [
      "All negative numbers: returns the largest single negative element (e.g. [-5, -2, -8] returns -2).",
      "Single element array (returns nums[0])."
    ],
    practiceProblems: [
      { title: "53. Maximum Subarray", difficulty: "Medium", link: "https://leetcode.com/problems/maximum-subarray/" },
      { title: "918. Maximum Sum Circular Subarray", difficulty: "Medium", link: "https://leetcode.com/problems/maximum-sum-circular-subarray/" }
    ]
  },

  "dutch-national-flag": {
    id: "dutch-national-flag",
    title: "Dutch National Flag Algorithm (3-Way Partition)",
    category: "arrays",
    categoryTitle: "Arrays",
    subcategory: "Techniques",
    slug: "dutch-national-flag",
    difficulty: "Medium",
    hasVisualizer: true,
    shortDescription: "Three-way partitioning algorithm sorting an array containing three discrete values (0, 1, 2) in a single pass with O(1) space.",
    problemStatement: "Given an array `nums` with `n` objects colored red, white, or blue, sort them in-place so that objects of the same color are adjacent, with the colors in the order red (0), white (1), and blue (2). Do this without using standard library sort.",
    realWorldApplication: "QuickSort 3-way partitioning to handle duplicate keys, sorting enum statuses (Pending, In-Progress, Done) in database queues.",
    prerequisites: ["Two Pointers", "In-place array swapping"],
    stepByStepExplanation: [
      "Maintain three pointers: low = 0 (boundary for 0s), mid = 0 (scanning pointer), high = n - 1 (boundary for 2s).",
      "While mid <= high:",
      "If nums[mid] == 0: swap(nums[low], nums[mid]), low++, mid++.",
      "If nums[mid] == 1: mid++ (keep in middle partition).",
      "If nums[mid] == 2: swap(nums[mid], nums[high]), high-- (do not advance mid yet, as swapped element must be inspected).",
      "Array is partitioned in a single pass."
    ],
    pseudocode: `function sortColors(nums):
    low = 0, mid = 0, high = nums.length - 1
    while mid <= high:
        if nums[mid] == 0:
            swap(nums[low], nums[mid])
            low++, mid++
        else if nums[mid] == 1:
            mid++
        else:
            swap(nums[mid], nums[high])
            high--`,
    javaImplementation: `public class DutchNationalFlagSort {
    public static void sortColors(int[] nums) {
        if (nums == null || nums.length <= 1) return;

        int low = 0;
        int mid = 0;
        int high = nums.length - 1;

        while (mid <= high) {
            if (nums[mid] == 0) {
                // Swap with low pointer, expand 0-partition
                swap(nums, low, mid);
                low++;
                mid++;
            } else if (nums[mid] == 1) {
                // 1 is in correct central partition
                mid++;
            } else {
                // nums[mid] == 2: Swap with high pointer, shrink 2-partition
                swap(nums, mid, high);
                high--;
                // Note: Do NOT increment mid, as swapped value from high has not been inspected
            }
        }
    }

    private static void swap(int[] nums, int i, int j) {
        int temp = nums[i];
        nums[i] = nums[j];
        nums[j] = temp;
    }

    public static void main(String[] args) {
        int[] nums = {2, 0, 2, 1, 1, 0};

        System.out.println("Before 3-Way Partition: " + java.util.Arrays.toString(nums));
        sortColors(nums);
        System.out.println("After 3-Way Partition:  " + java.util.Arrays.toString(nums));
    }
}`,
    sampleInput: "nums = [2, 0, 2, 1, 1, 0]",
    expectedOutput: "Before 3-Way Partition: [2, 0, 2, 1, 1, 0]\nAfter 3-Way Partition:  [0, 0, 1, 1, 2, 2]",
    codeExplanation: "1. Maintains the 4 invariant regions: [0...low-1] are 0s, [low...mid-1] are 1s, [mid...high] are unexamined, [high+1...n-1] are 2s.\n2. When swapping with `high`, `mid` is not incremented because the element swapped from index `high` might be a 0 or 2 that still needs partitioning.",
    timeComplexity: {
      best: "O(n) - Single pass through all elements.",
      average: "O(n) - Each element examined at most twice.",
      worst: "O(n) - Guaranteed linear bound.",
      note: "Strictly single-pass in-place."
    },
    spaceComplexity: {
      value: "O(1)",
      note: "Zero auxiliary heap space allocated."
    },
    advantages: [
      "In-place sorting with zero extra memory.",
      "Solves the problem in a single pass without two-pass frequency counting."
    ],
    limitations: [
      "Tailored specifically for three discrete category values."
    ],
    edgeCases: [
      "Array with only one value (all 0s, all 1s, or all 2s).",
      "Array already sorted.",
      "Empty array or single element."
    ],
    practiceProblems: [
      { title: "75. Sort Colors", difficulty: "Medium", link: "https://leetcode.com/problems/sort-colors/" },
      { title: "283. Move Zeroes", difficulty: "Easy", link: "https://leetcode.com/problems/move-zeroes/" }
    ]
  },

  "bubble-sort": {
    id: "bubble-sort",
    title: "Bubble Sort",
    category: "arrays",
    categoryTitle: "Arrays",
    subcategory: "Sorting",
    slug: "bubble-sort",
    difficulty: "Easy",
    hasVisualizer: true,
    shortDescription: "Comparison-based quadratic sorting algorithm repeatedly swapping adjacent elements if they are in the wrong order.",
    problemStatement: "Given an unsorted integer array, sort it in ascending order using Bubble Sort with early termination optimization.",
    realWorldApplication: "Educational demonstration of sorting invariants, computer graphics near-sorted polygon ordering.",
    prerequisites: ["Nested loops", "Swapping elements"],
    stepByStepExplanation: [
      "Iterate through array n - 1 times.",
      "In pass i, compare adjacent elements arr[j] and arr[j + 1] up to n - 1 - i.",
      "If arr[j] > arr[j + 1], swap them.",
      "Use boolean flag swapped: if no swaps occurred in a pass, array is already sorted, terminate early."
    ],
    pseudocode: `function bubbleSort(nums):
    for i from 0 to n - 1:
        swapped = false
        for j from 0 to n - 2 - i:
            if nums[j] > nums[j + 1]:
                swap(nums[j], nums[j + 1])
                swapped = true
        if not swapped:
            break`,
    javaImplementation: `public class BubbleSort {
    public static void sort(int[] nums) {
        if (nums == null || nums.length <= 1) return;

        int n = nums.length;
        for (int i = 0; i < n - 1; i++) {
            boolean swapped = false;

            // In each pass, the largest unsorted element bubbles to index n - 1 - i
            for (int j = 0; j < n - 1 - i; j++) {
                if (nums[j] > nums[j + 1]) {
                    int temp = nums[j];
                    nums[j] = nums[j + 1];
                    nums[j + 1] = temp;
                    swapped = true;
                }
            }

            // Early termination optimization
            if (!swapped) {
                break;
            }
        }
    }

    public static void main(String[] args) {
        int[] arr = {64, 34, 25, 12, 22, 11, 90};
        System.out.println("Original: " + java.util.Arrays.toString(arr));
        sort(arr);
        System.out.println("Sorted:   " + java.util.Arrays.toString(arr));
    }
}`,
    sampleInput: "arr = [64, 34, 25, 12, 22, 11, 90]",
    expectedOutput: "Original: [64, 34, 25, 12, 22, 11, 90]\nSorted:   [11, 12, 22, 25, 34, 64, 90]",
    codeExplanation: "1. Outer loop runs up to n - 1 times.\n2. Inner loop bubbles the maximum element of the unsorted segment to its final position.\n3. `swapped` boolean achieves optimal O(n) best-case runtime on already-sorted inputs.",
    timeComplexity: {
      best: "O(n) - When array is already sorted.",
      average: "O(n^2) - Quadratic comparisons and swaps.",
      worst: "O(n^2) - Reverse-sorted array.",
      note: "Stable in-place sorting algorithm."
    },
    spaceComplexity: {
      value: "O(1)",
      note: "Constant auxiliary memory; swaps elements in-place."
    },
    advantages: [
      "Stable sort: preserves relative order of equal elements.",
      "Optimal O(n) best case with boolean flag.",
      "Simple in-place implementation."
    ],
    limitations: [
      "Quadratic O(n^2) performance is impractical for large datasets."
    ],
    edgeCases: [
      "Already sorted array (1 pass O(n)).",
      "Reverse sorted array (worst case O(n^2))."
    ],
    practiceProblems: [
      { title: "912. Sort an Array", difficulty: "Medium", link: "https://leetcode.com/problems/sort-an-array/" }
    ]
  },

  "selection-sort": {
    id: "selection-sort",
    title: "Selection Sort",
    category: "arrays",
    categoryTitle: "Arrays",
    subcategory: "Sorting",
    slug: "selection-sort",
    difficulty: "Easy",
    hasVisualizer: true,
    shortDescription: "In-place comparison sort dividing the array into sorted prefix and unsorted suffix, repeatedly selecting the minimum element.",
    problemStatement: "Given an unsorted array, sort it using Selection Sort by repeatedly finding the minimum element in the unsorted suffix and swapping it to the front.",
    realWorldApplication: "Flash memory writes where writing memory is significantly more expensive than reading (Selection Sort minimizes total writes to at most n swaps).",
    prerequisites: ["Array indexing", "Finding minimum in array"],
    stepByStepExplanation: [
      "Divide array into sorted boundary [0...i-1] and unsorted suffix [i...n-1].",
      "In each pass i from 0 to n - 2, scan unsorted suffix to find minimum index.",
      "Swap arr[i] with arr[minIndex].",
      "Repeat until full array is sorted."
    ],
    pseudocode: `function selectionSort(nums):
    for i from 0 to n - 2:
        minIndex = i
        for j from i + 1 to n - 1:
            if nums[j] < nums[minIndex]:
                minIndex = j
        if minIndex != i:
            swap(nums[i], nums[minIndex])`,
    javaImplementation: `public class SelectionSort {
    public static void sort(int[] nums) {
        if (nums == null || nums.length <= 1) return;

        int n = nums.length;
        for (int i = 0; i < n - 1; i++) {
            int minIndex = i;

            // Find minimum element in unsorted suffix [i + 1...n - 1]
            for (int j = i + 1; j < n; j++) {
                if (nums[j] < nums[minIndex]) {
                    minIndex = j;
                }
            }

            // Swap minimum into position i
            if (minIndex != i) {
                int temp = nums[i];
                nums[i] = nums[minIndex];
                nums[minIndex] = temp;
            }
        }
    }

    public static void main(String[] args) {
        int[] arr = {29, 10, 14, 37, 13};
        System.out.println("Original: " + java.util.Arrays.toString(arr));
        sort(arr);
        System.out.println("Sorted:   " + java.util.Arrays.toString(arr));
    }
}`,
    sampleInput: "arr = [29, 10, 14, 37, 13]",
    expectedOutput: "Original: [29, 10, 14, 37, 13]\nSorted:   [10, 13, 14, 29, 37]",
    codeExplanation: "1. For each slot i, scans the entire remaining unsorted section to find the smallest value.\n2. Performs at most n - 1 swaps total throughout the entire algorithm execution.\n3. Always performs n*(n-1)/2 comparisons regardless of initial order.",
    timeComplexity: {
      best: "O(n^2) - Still checks all pairs to find minimum.",
      average: "O(n^2) - Quadratic comparisons.",
      worst: "O(n^2) - Quadratic comparisons.",
      note: "Guaranteed at most n swaps."
    },
    spaceComplexity: {
      value: "O(1)",
      note: "Strictly in-place."
    },
    advantages: [
      "Minimizes number of write/swap operations (at most n swaps).",
      "Very low memory overhead."
    ],
    limitations: [
      "Always runs in O(n^2) comparisons, even if array is already sorted.",
      "Unstable sort in standard array swap implementation."
    ],
    edgeCases: [
      "Already sorted array (still O(n^2) comparisons).",
      "All duplicate elements."
    ],
    practiceProblems: [
      { title: "912. Sort an Array", difficulty: "Medium", link: "https://leetcode.com/problems/sort-an-array/" }
    ]
  },

  "insertion-sort": {
    id: "insertion-sort",
    title: "Insertion Sort",
    category: "arrays",
    categoryTitle: "Arrays",
    subcategory: "Sorting",
    slug: "insertion-sort",
    difficulty: "Easy",
    hasVisualizer: true,
    shortDescription: "Building sorted array incrementally one element at a time by shifting larger elements right and inserting the key into its correct position.",
    problemStatement: "Sort an integer array using Insertion Sort. Demonstrate its optimal linear O(n) runtime on nearly-sorted data.",
    realWorldApplication: "Hybrid sorting algorithms (TimSort, Dual-Pivot QuickSort) use Insertion Sort as base case for small partitions (n < 32) due to low constant factors.",
    prerequisites: ["Array shifting", "Loops"],
    stepByStepExplanation: [
      "Consider first element sorted.",
      "For each element i from 1 to n - 1, store key = arr[i].",
      "Shift all elements in sorted prefix [0...i-1] that are greater than key one position to the right.",
      "Place key into the vacated hole at index j + 1."
    ],
    pseudocode: `function insertionSort(nums):
    for i from 1 to n - 1:
        key = nums[i]
        j = i - 1
        while j >= 0 and nums[j] > key:
            nums[j + 1] = nums[j]
            j = j - 1
        nums[j + 1] = key`,
    javaImplementation: `public class InsertionSort {
    public static void sort(int[] nums) {
        if (nums == null || nums.length <= 1) return;

        int n = nums.length;
        for (int i = 1; i < n; i++) {
            int key = nums[i];
            int j = i - 1;

            // Shift elements of nums[0..i-1], that are greater than key, to one position ahead
            while (j >= 0 && nums[j] > key) {
                nums[j + 1] = nums[j];
                j--;
            }
            nums[j + 1] = key;
        }
    }

    public static void main(String[] args) {
        int[] arr = {12, 11, 13, 5, 6};
        System.out.println("Original: " + java.util.Arrays.toString(arr));
        sort(arr);
        System.out.println("Sorted:   " + java.util.Arrays.toString(arr));
    }
}`,
    sampleInput: "arr = [12, 11, 13, 5, 6]",
    expectedOutput: "Original: [12, 11, 13, 5, 6]\nSorted:   [5, 6, 11, 12, 13]",
    codeExplanation: "1. Takes element `key` and slides it backward into its sorted position among previously examined elements.\n2. Uses shifts rather than full swaps, saving instruction cycles.\n3. Performs strictly O(n) comparisons on already-sorted arrays.",
    timeComplexity: {
      best: "O(n) - Array is already sorted.",
      average: "O(n^2) - Randomly ordered array.",
      worst: "O(n^2) - Reverse-sorted array.",
      note: "Fastest comparison sort for small or nearly sorted arrays."
    },
    spaceComplexity: {
      value: "O(1)",
      note: "Strictly in-place."
    },
    advantages: [
      "Adaptive: runs in O(n) on nearly-sorted data.",
      "Stable sort.",
      "Minimal overhead; standard threshold sort for n < 32 in JDK TimSort."
    ],
    limitations: [
      "Quadratic O(n^2) on large random datasets."
    ],
    edgeCases: [
      "Already sorted array: 1 comparison per element, 0 shifts.",
      "Reverse-sorted array: maximum shifts."
    ],
    practiceProblems: [
      { title: "147. Insertion Sort List", difficulty: "Medium", link: "https://leetcode.com/problems/insertion-sort-list/" }
    ]
  },

  "merge-sort": {
    id: "merge-sort",
    title: "Merge Sort",
    category: "arrays",
    categoryTitle: "Arrays",
    subcategory: "Sorting",
    slug: "merge-sort",
    difficulty: "Medium",
    hasVisualizer: true,
    conceptTags: ["Merge Sort", "Divide & Conquer", "Stable Sort", "O(n log n) Guaranteed", "Auxiliary Buffer"],
    shortDescription: "A stable divide-and-conquer sorting algorithm that splits an array in half recursively until single elements remain, then merges sorted halves back together in O(n log n) time.",
    problemStatement: "Given an unsorted integer array `nums`, sort it in ascending order using Merge Sort so that worst-case runtime is strictly guaranteed to be O(n log n) and equal elements preserve their relative order (stability).",
    realWorldApplication: "External sorting of massive datasets on disk, sorting Linked Lists in O(1) extra space, and Java's `Arrays.sort(Object[])` (TimSort).",
    prerequisites: ["Recursion Basics", "Merging two sorted arrays"],
    whyNeeded: {
      problem: "Simple sorts like Bubble, Selection, and Insertion Sort degrade to O(n²) on large or reverse-sorted arrays, and Quick Sort can degrade to O(n²) on adversarial pivots.",
      whyIntroduced: "Divide and conquer guarantees balanced splits of size n/2 every time, ensuring log2(n) recursion depth and predictable O(n log n) performance regardless of input order.",
      whenToUse: "When you need guaranteed O(n log n) worst-case time, stability (preserving order of equal keys), or when sorting Linked Lists / external disk files.",
      alternatives: "Quick Sort (faster in-place cache locality on arrays, O(log n) stack space, but unstable and O(n²) worst case) or Heap Sort (O(1) space, unstable)."
    },
    intuition: {
      analogy: "Imagine sorting a messy deck of cards by handing half to a friend, who hands half to another friend, until everyone holds just 1 card (a single card is already sorted!). Then pairs of friends merge their two sorted piles by always picking the smaller top card.",
      keyInsight: "Merging two *already sorted* arrays of total size k takes only O(k) linear time with two pointers. Splitting in half creates only log2(n) levels, so total work is n × log2(n)."
    },
    dryRun: {
      input: "arr = [38, 27, 43, 3]",
      steps: [
        { step: "Split 1", state: "[38, 27, 43, 3]  ->  [38, 27]  and  [43, 3]", note: "mid = 1. Divide array into left [0..1] and right [2..3]." },
        { step: "Split 2", state: "[38, 27] -> [38], [27]  |  [43, 3] -> [43], [3]", note: "Base case reached (length == 1): single-element subarrays are trivially sorted." },
        { step: "Merge Left", state: "merge([38], [27])  ->  [27, 38]", note: "Compare 38 and 27: pick 27, then 38." },
        { step: "Merge Right", state: "merge([43], [3])   ->  [3, 43]", note: "Compare 43 and 3: pick 3, then 43." },
        { step: "Merge Root", state: "merge([27, 38], [3, 43])  ->  i=0(27), j=0(3) -> pick 3 -> pick 27 -> pick 38 -> pick 43", note: "Two-pointer merge compares front elements of both sorted halves in O(4) time." }
      ],
      finalOutput: "[3, 27, 38, 43]"
    },
    stepByStepExplanation: [
      "Base Case: If `low >= high`, the subarray has 0 or 1 element and is already sorted — return immediately.",
      "Divide: Compute midpoint `mid = low + (high - low) / 2`.",
      "Conquer: Recursively sort the left half `[low..mid]` and right half `[mid + 1..high]`.",
      "Combine (Merge): Copy `[low..high]` into a pre-allocated `temp` buffer, then use two pointers `i = low` and `j = mid + 1` to write the smaller element back into `nums[k++]`.",
      "Copy any leftover elements from the left half (leftover right-half elements are already in their final positions)."
    ],
    invariants: [
      "Before `merge(nums, temp, low, mid, high)` runs, `nums[low..mid]` and `nums[mid+1..high]` are each individually sorted.",
      "Using `temp[i] <= temp[j]` (less-than-or-equal) picks from the left half on ties, preserving stability."
    ],
    pseudocode: `function mergeSort(arr, temp, low, high):
    if low >= high:
        return
    mid = low + (high - low) / 2
    mergeSort(arr, temp, low, mid)
    mergeSort(arr, temp, mid + 1, high)
    merge(arr, temp, low, mid, high)`,
    javaImplementation: `import java.util.Arrays;

public class MergeSort {
    public static void sort(int[] nums) {
        if (nums == null || nums.length <= 1) return;
        // Allocate temp buffer ONCE to avoid repeated heap allocations during recursion
        int[] temp = new int[nums.length];
        mergeSort(nums, temp, 0, nums.length - 1);
    }

    private static void mergeSort(int[] nums, int[] temp, int low, int high) {
        if (low >= high) return; // Base case: 1 element is already sorted

        int mid = low + (high - low) / 2;

        mergeSort(nums, temp, low, mid);       // Sort left half
        mergeSort(nums, temp, mid + 1, high);  // Sort right half

        // Optimization: skip merge if already in order
        if (nums[mid] <= nums[mid + 1]) return;

        merge(nums, temp, low, mid, high);
    }

    private static void merge(int[] nums, int[] temp, int low, int mid, int high) {
        for (int k = low; k <= high; k++) {
            temp[k] = nums[k];
        }

        int i = low;      // Left half pointer
        int j = mid + 1;  // Right half pointer
        int k = low;      // Write pointer in nums

        while (i <= mid && j <= high) {
            if (temp[i] <= temp[j]) { // <= preserves stability
                nums[k++] = temp[i++];
            } else {
                nums[k++] = temp[j++];
            }
        }

        // Only left-half leftovers need copying; right-half leftovers are already in place
        while (i <= mid) {
            nums[k++] = temp[i++];
        }
    }

    public static void main(String[] args) {
        int[] arr = {38, 27, 43, 3, 9, 82, 10};
        System.out.println("Original: " + Arrays.toString(arr));
        sort(arr);
        System.out.println("Sorted:   " + Arrays.toString(arr));
    }
}`,
    sampleInput: "arr = [38, 27, 43, 3, 9, 82, 10]",
    expectedOutput: "Original: [38, 27, 43, 3, 9, 82, 10]\nSorted:   [3, 9, 10, 27, 38, 43, 82]",
    codeExplanation: "1. Pre-allocating `int[] temp = new int[nums.length]` once in `sort()` avoids creating O(n log n) tiny garbage arrays.\n2. `if (nums[mid] <= nums[mid + 1]) return;` skips merging when the two halves are already ordered.\n3. `temp[i] <= temp[j]` guarantees stability for equal values.",
    syntaxNotes: [
      "`new int[nums.length]` allocates a contiguous primitive array on the JVM heap.",
      "`nums[k++] = temp[i++]` assigns the value first, then increments both `k` and `i`."
    ],
    timeComplexity: {
      best: "O(n log n) (or O(n) with early-exit check)",
      bestReason: "Even on sorted input, standard Merge Sort splits log2(n) levels; with `nums[mid] <= nums[mid+1]`, merges are skipped in O(n).",
      average: "O(n log n)",
      averageReason: "Recurrence T(n) = 2T(n/2) + O(n). There are log2(n) recursion levels, and merging across all subarrays at each level touches n elements.",
      worst: "O(n log n)",
      worstReason: "Every split is strictly balanced (n/2), so there is no degenerate O(n²) input.",
      note: "By the Master Theorem (a=2, b=2, f(n)=n), T(n) = Θ(n log n)."
    },
    spaceComplexity: {
      value: "O(n)",
      inputSpace: "O(n) for `nums`",
      auxiliarySpace: "O(n) for the temporary merge buffer `temp`",
      recursionStack: "O(log n) active call stack frames at maximum recursion depth",
      note: "Total extra memory is O(n) + O(log n) = O(n)."
    },
    whenToUse: {
      suitable: "When guaranteed O(n log n) worst-case runtime or stability is required, or when sorting Linked Lists / external disk streams.",
      notSuitable: "Memory-constrained environments where O(n) extra buffer cannot be spared.",
      alternatives: "Quick Sort (in-place O(log n) stack, faster cache performance) or Insertion Sort (faster for tiny arrays n < 16)."
    },
    advantages: [
      "Guaranteed O(n log n) worst-case runtime (no pathological inputs).",
      "Stable sorting algorithm.",
      "Ideal for linked lists (O(1) auxiliary space on linked nodes)."
    ],
    limitations: [
      "Requires O(n) auxiliary memory for arrays.",
      "Not strictly in-place."
    ],
    edgeCases: [
      { case: "Empty or single-element array", handling: "Early guard `nums == null || nums.length <= 1` returns immediately." },
      { case: "Already sorted / reverse-sorted array", handling: "Still runs in O(n log n) worst case without degrading to O(n²)." },
      { case: "Duplicate elements", handling: "`temp[i] <= temp[j]` keeps equal elements in their original relative order." }
    ],
    commonMistakes: [
      { mistake: "Allocating `new int[...]` inside every `merge()` call.", fix: "Allocate one `temp` array of size `n` before calling `mergeSort` to reduce GC pressure." },
      { mistake: "Using `<` instead of `<=` during merge.", fix: "Using `<` breaks stability when `temp[i] == temp[j]`." }
    ],
    relatedAlgorithms: ["quick-sort", "insertion-sort", "two-pointers"],
    practiceProblems: [
      {
        title: "912. Sort an Array",
        difficulty: "Medium",
        pattern: "Merge Sort / Divide & Conquer",
        link: "https://leetcode.com/problems/sort-an-array/",
        statement: "Given an array of integers `nums`, sort the array in ascending order without using built-in sort functions in O(n log n) time.",
        constraints: ["1 <= nums.length <= 5 * 10^4", "-5 * 10^4 <= nums[i] <= 5 * 10^4"],
        hints: ["Quick Sort can hit O(n²) on adversarial test cases; Merge Sort guarantees O(n log n)."],
        bruteForce: "Insertion or Selection Sort in O(n²) time (TLE).",
        optimized: "Top-down Merge Sort with a single pre-allocated temp array.",
        complexity: "Time: O(n log n) | Space: O(n)",
        javaSolution: `class Solution {
    public int[] sortArray(int[] nums) {
        int[] temp = new int[nums.length];
        mergeSort(nums, temp, 0, nums.length - 1);
        return nums;
    }
    private void mergeSort(int[] nums, int[] temp, int low, int high) {
        if (low >= high) return;
        int mid = low + (high - low) / 2;
        mergeSort(nums, temp, low, mid);
        mergeSort(nums, temp, mid + 1, high);
        if (nums[mid] <= nums[mid + 1]) return;
        for (int k = low; k <= high; k++) temp[k] = nums[k];
        int i = low, j = mid + 1, k = low;
        while (i <= mid && j <= high) {
            nums[k++] = (temp[i] <= temp[j]) ? temp[i++] : temp[j++];
        }
        while (i <= mid) nums[k++] = temp[i++];
    }
}`
      },
      {
        title: "148. Sort List",
        difficulty: "Medium",
        pattern: "Merge Sort on Linked List",
        link: "https://leetcode.com/problems/sort-list/",
        statement: "Given the `head` of a linked list, return the list after sorting it in ascending order in O(n log n) time.",
        constraints: ["0 <= n <= 5 * 10^4"],
        hints: ["Find the middle node using slow/fast pointers, split the list, sort both halves, and merge."],
        bruteForce: "Copy values into an array, sort, and rewrite list in O(n) space.",
        optimized: "Top-down Merge Sort directly on ListNodes.",
        complexity: "Time: O(n log n) | Space: O(log n) recursion stack",
        javaSolution: `class Solution {
    public ListNode sortList(ListNode head) {
        if (head == null || head.next == null) return head;
        ListNode slow = head, fast = head.next;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        ListNode mid = slow.next;
        slow.next = null;
        return merge(sortList(head), sortList(mid));
    }
    private ListNode merge(ListNode a, ListNode b) {
        ListNode dummy = new ListNode(0), cur = dummy;
        while (a != null && b != null) {
            if (a.val <= b.val) { cur.next = a; a = a.next; }
            else { cur.next = b; b = b.next; }
            cur = cur.next;
        }
        cur.next = (a != null) ? a : b;
        return dummy.next;
    }
}`
      }
    ]
  },

  "quick-sort": {
    id: "quick-sort",
    title: "Quick Sort",
    category: "arrays",
    categoryTitle: "Arrays",
    subcategory: "Sorting",
    slug: "quick-sort",
    difficulty: "Medium",
    hasVisualizer: true,
    shortDescription: "In-place divide-and-conquer sorting algorithm partitioning around a pivot element achieving high cache locality and O(n log n) average runtime.",
    problemStatement: "Implement Quick Sort in Java using Lomuto or Hoare partitioning to sort an integer array in-place.",
    realWorldApplication: "C++ `std::sort`, Java primitive array sort (`Arrays.sort(int[])`), high-performance numeric libraries.",
    prerequisites: ["Divide and conquer", "In-place array swapping"],
    stepByStepExplanation: [
      "Select pivot element (e.g., rightmost element arr[high]).",
      "Partition array: rearrange so all elements <= pivot are left of pivot, and all elements > pivot are right.",
      "Place pivot into its final sorted position index p.",
      "Recursively apply quickSort to left partition [low...p-1] and right partition [p+1...high]."
    ],
    pseudocode: `function quickSort(arr, low, high):
    if low < high:
        p = partition(arr, low, high)
        quickSort(arr, low, p - 1)
        quickSort(arr, p + 1, high)`,
    javaImplementation: `public class QuickSort {
    public static void sort(int[] nums) {
        if (nums == null || nums.length <= 1) return;
        quickSort(nums, 0, nums.length - 1);
    }

    private static void quickSort(int[] nums, int low, int high) {
        if (low < high) {
            int pivotIndex = partition(nums, low, high);

            // Recursively sort left and right partitions
            quickSort(nums, low, pivotIndex - 1);
            quickSort(nums, pivotIndex + 1, high);
        }
    }

    private static int partition(int[] nums, int low, int high) {
        int pivot = nums[high]; // Lomuto pivot selection
        int i = low - 1; // Index of smaller element

        for (int j = low; j < high; j++) {
            if (nums[j] <= pivot) {
                i++;
                swap(nums, i, j);
            }
        }

        // Place pivot at its final sorted position
        swap(nums, i + 1, high);
        return i + 1;
    }

    private static void swap(int[] nums, int i, int j) {
        int temp = nums[i];
        nums[i] = nums[j];
        nums[j] = temp;
    }

    public static void main(String[] args) {
        int[][] testCases = {
            {},                             // Empty array
            {42},                           // Single-element array
            {1, 2, 3, 4, 5},                // Already sorted (worst-case O(n) stack with last-element pivot)
            {5, 4, 3, 2, 1},                // Reverse-sorted (worst-case O(n) stack with last-element pivot)
            {4, 2, 4, 1, 4, 2},             // Duplicates
            {10, 80, 30, 90, 40, 50, 70}    // Random input
        };

        for (int[] test : testCases) {
            int[] arr = java.util.Arrays.copyOf(test, test.length);
            System.out.print("Input: " + java.util.Arrays.toString(test));
            sort(arr);
            System.out.println(" -> Sorted: " + java.util.Arrays.toString(arr));
        }
    }
}`,
    sampleInput: "[] | [42] | [1, 2, 3, 4, 5] | [5, 4, 3, 2, 1] | [4, 2, 4, 1, 4, 2] | [10, 80, 30, 90, 40, 50, 70]",
    expectedOutput: "Input: [] -> Sorted: []\nInput: [42] -> Sorted: [42]\nInput: [1, 2, 3, 4, 5] -> Sorted: [1, 2, 3, 4, 5]\nInput: [5, 4, 3, 2, 1] -> Sorted: [1, 2, 3, 4, 5]\nInput: [4, 2, 4, 1, 4, 2] -> Sorted: [1, 2, 2, 4, 4, 4]\nInput: [10, 80, 30, 90, 40, 50, 70] -> Sorted: [10, 30, 40, 50, 70, 80, 90]",
    codeExplanation: "1. `partition` uses Lomuto partitioning with `nums[high]` as the pivot, moving elements `<= pivot` to the left using pointer `i`.\n2. In-place swapping uses O(1) auxiliary heap memory (no temporary arrays).\n3. Because `nums[high]` is always picked as pivot, already-sorted or reverse-sorted inputs produce unbalanced `(n-1, 0)` splits and `O(n)` recursion-stack depth. Randomized pivot selection reduces the likelihood of unbalanced partitions for ordinary inputs, but with Lomuto partitioning using `<= pivot`, an all-equal array can still produce `O(n^2)` time and `O(n)` recursion depth; three-way partitioning is a better approach for handling many duplicate values.",
    timeComplexity: {
      best: "O(n log n)",
      bestReason: "Every pivot splits the subarray into two nearly equal halves (`n/2` each), giving `log2(n)` recursion levels with `O(n)` work per level.",
      average: "O(n log n)",
      averageReason: "On random inputs, expected partition splits stay balanced on average across `O(log n)` levels.",
      worst: "O(n^2)",
      worstReason: "With last-element Lomuto pivot, already-sorted, reverse-sorted, or all-equal inputs split into `(n-1)` and `0` elements every step.",
      note: "Randomized pivot selection reduces the likelihood of highly unbalanced partitions for ordinary inputs, but with Lomuto `<= pivot`, all-equal arrays still degrade to O(n^2) time; three-way partitioning handles many duplicates cleanly."
    },
    spaceComplexity: {
      value: "O(log n) avg / O(n) worst stack",
      inputSpace: "O(n) for the input array `nums`",
      auxiliarySpace: "O(1) heap/array space — sorting happens strictly in-place via swaps",
      recursionStack: "Best & Average: O(log n) frames (balanced splits). Worst Case: O(n) frames (unbalanced splits on sorted/reverse-sorted input with last-element pivot).",
      note: "Do not confuse auxiliary array space (O(1)) with call-stack space: Quick Sort allocates zero extra arrays, but its recursion stack grows to O(log n) when balanced and O(n) in the worst case. The standard technique to bound stack depth to O(log n) is to recursively process the smaller partition and iteratively process the larger partition in a loop (since Java does not guarantee tail-call optimization)."
    },
    advantages: [
      "In-place sorting with O(1) auxiliary array/heap allocation.",
      "Extremely fast in real-world benchmarks due to sequential cache line locality."
    ],
    limitations: [
      "Worst-case O(n^2) time and O(n) recursion stack depth on sorted/reverse-sorted inputs when picking the last element as pivot.",
      "Randomized pivot selection reduces the likelihood of unbalanced splits on ordinary inputs, but Lomuto partitioning with `<= pivot` still degrades to O(n^2) time and O(n) depth on all-equal arrays (use three-way partitioning for many duplicates).",
      "Unstable sort (equal elements may change relative order)."
    ],
    edgeCases: [
      { case: "Empty or single-element array (`[]`, `[42]`)", handling: "Early guard `nums == null || nums.length <= 1` returns immediately in O(1)." },
      { case: "Already sorted or reverse-sorted array", handling: "Produces unbalanced `(n-1, 0)` partitions with last-element pivot, causing O(n) recursion stack depth." },
      { case: "Array with duplicate values", handling: "All elements `<= pivot` move left; if all values are equal, Lomuto still produces O(n) depth (3-way partitioning handles all-equal inputs in O(n) time)." }
    ],
    practiceProblems: [
      { title: "912. Sort an Array", difficulty: "Medium", link: "https://leetcode.com/problems/sort-an-array/" },
      { title: "215. Kth Largest Element in an Array", difficulty: "Medium", link: "https://leetcode.com/problems/kth-largest-element-in-an-array/" }
    ]
  },

  "heap-sort": {
    id: "heap-sort",
    title: "Heap Sort",
    category: "arrays",
    categoryTitle: "Arrays",
    subcategory: "Sorting",
    slug: "heap-sort",
    difficulty: "Medium",
    hasVisualizer: true,
    shortDescription: "In-place comparison sorting algorithm building a binary max-heap and repeatedly extracting the maximum root in guaranteed O(n log n) time and O(1) space.",
    problemStatement: "Sort an integer array in ascending order using Heap Sort by building a max-heap in O(n) and extracting elements in O(n log n).",
    realWorldApplication: "Systems with hard real-time deadlines requiring guaranteed O(n log n) runtime without O(n) memory overhead (used in Linux kernel sort).",
    prerequisites: ["Binary Heap properties", "Complete binary tree representation in arrays"],
    stepByStepExplanation: [
      "Build a Max-Heap from the unsorted array in O(n) time.",
      "The largest element is now at root (index 0).",
      "Swap root with last element at index i.",
      "Sift down new root to restore max-heap on reduced size [0...i-1].",
      "Repeat until all elements are sorted."
    ],
    pseudocode: `function heapSort(arr):
    buildMaxHeap(arr)
    for i from n - 1 down to 1:
        swap(arr[0], arr[i])
        heapify(arr, i, 0)`,
    javaImplementation: `public class HeapSort {
    public static void sort(int[] nums) {
        if (nums == null || nums.length <= 1) return;
        int n = nums.length;

        // 1. Build max heap: start from last non-leaf node up to root
        for (int i = n / 2 - 1; i >= 0; i--) {
            heapify(nums, n, i);
        }

        // 2. Extract elements one by one from heap
        for (int i = n - 1; i > 0; i--) {
            // Move current root (maximum) to end
            int temp = nums[0];
            nums[0] = nums[i];
            nums[i] = temp;

            // Restore max-heap on reduced heap of size i
            heapify(nums, i, 0);
        }
    }

    private static void heapify(int[] nums, int n, int i) {
        int largest = i;
        int left = 2 * i + 1;
        int right = 2 * i + 2;

        if (left < n && nums[left] > nums[largest]) {
            largest = left;
        }

        if (right < n && nums[right] > nums[largest]) {
            largest = right;
        }

        if (largest != i) {
            int swap = nums[i];
            nums[i] = nums[largest];
            nums[largest] = swap;

            // Recursively heapify affected subtree
            heapify(nums, n, largest);
        }
    }

    public static void main(String[] args) {
        int[] arr = {12, 11, 13, 5, 6, 7};
        System.out.println("Original: " + java.util.Arrays.toString(arr));
        sort(arr);
        System.out.println("Sorted:   " + java.util.Arrays.toString(arr));
    }
}`,
    sampleInput: "arr = [12, 11, 13, 5, 6, 7]",
    expectedOutput: "Original: [12, 11, 13, 5, 6, 7]\nSorted:   [5, 6, 7, 11, 12, 13]",
    codeExplanation: "1. Builds max-heap in-place in linear O(n) time using bottom-up heapification.\n2. Extracts root to the sorted boundary and restores heap property in O(log n) time per extraction.\n3. Combines O(n log n) worst-case time with strictly O(1) auxiliary space.",
    timeComplexity: {
      best: "O(n log n)",
      average: "O(n log n)",
      worst: "O(n log n) - Guaranteed in all cases.",
      note: "Zero pathological O(n^2) worst cases unlike QuickSort."
    },
    spaceComplexity: {
      value: "O(1)",
      note: "In-place heapification with zero auxiliary buffer memory."
    },
    advantages: [
      "Guaranteed O(n log n) time with strictly O(1) auxiliary space.",
      "No risk of quadratic degradation."
    ],
    limitations: [
      "Poor CPU cache locality due to jumping between parent index `i` and children `2i+1, 2i+2`.",
      "Unstable sort."
    ],
    edgeCases: [
      "Already sorted array.",
      "All identical elements."
    ],
    practiceProblems: [
      { title: "912. Sort an Array", difficulty: "Medium", link: "https://leetcode.com/problems/sort-an-array/" },
      { title: "215. Kth Largest Element in an Array", difficulty: "Medium", link: "https://leetcode.com/problems/kth-largest-element-in-an-array/" }
    ]
  }
};
