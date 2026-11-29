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
    shortDescription: "Optimal divide-and-conquer search algorithm halving the search interval on sorted data in logarithmic O(log n) time.",
    problemStatement: "Given a sorted array of distinct integers `nums` and an integer `target`, return the index of `target` if present, or -1 otherwise.",
    realWorldApplication: "Database B-tree index traversal, git bisect commit debugging, standard library lookups (`Arrays.binarySearch`).",
    prerequisites: ["Sorted array invariant", "Integer division"],
    stepByStepExplanation: [
      "Initialize pointers low = 0 and high = nums.length - 1.",
      "While low <= high, compute mid = low + (high - low) / 2.",
      "If nums[mid] == target, return mid.",
      "If nums[mid] < target, discard left half: low = mid + 1.",
      "If nums[mid] > target, discard right half: high = mid - 1.",
      "If low > high, return -1."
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
    javaImplementation: `public class BinarySearch {
    public static int search(int[] nums, int target) {
        if (nums == null || nums.length == 0) return -1;

        int low = 0;
        int high = nums.length - 1;

        while (low <= high) {
            // Prevent integer overflow bug compared to (low + high) / 2
            int mid = low + (high - low) / 2;

            if (nums[mid] == target) {
                return mid; // Target found
            } else if (nums[mid] < target) {
                low = mid + 1; // Search right half
            } else {
                high = mid - 1; // Search left half
            }
        }
        return -1; // Target not found
    }

    public static void main(String[] args) {
        int[] sortedNums = {8, 10, 13, 14, 29, 37, 42};
        int target = 37;

        int result = search(sortedNums, target);
        System.out.println("Sorted Array: " + java.util.Arrays.toString(sortedNums));
        System.out.println("Target: " + target);
        System.out.println("Result Index: " + result);
    }
}`,
    sampleInput: "nums = [8, 10, 13, 14, 29, 37, 42], target = 37",
    expectedOutput: "Sorted Array: [8, 10, 13, 14, 29, 37, 42]\nTarget: 37\nResult Index: 5",
    codeExplanation: "1. Uses `int mid = low + (high - low) / 2` to prevent 32-bit signed integer overflow when `low + high > Integer.MAX_VALUE`.\n2. In each iteration, half of the search interval is pruned based on the sorted invariant.",
    timeComplexity: {
      best: "O(1) - Midpoint matches on first check.",
      average: "O(log n) - Search space halved every step.",
      worst: "O(log n) - When target is at leaf or absent.",
      note: "Only ~20 comparisons needed for 1,000,000 elements."
    },
    spaceComplexity: {
      value: "O(1)",
      note: "Iterative implementation uses constant auxiliary space."
    },
    advantages: [
      "Extremely fast logarithmic performance.",
      "Standard pattern for optimization over monotonic functions."
    ],
    limitations: [
      "Strictly requires input data to be sorted.",
      "Requires random access memory (inefficient on linked lists)."
    ],
    edgeCases: [
      "Target smaller than nums[0] or greater than nums[n-1].",
      "Single-element array.",
      "Array with duplicates (standard binary search returns any valid match)."
    ],
    practiceProblems: [
      { title: "704. Binary Search", difficulty: "Easy", link: "https://leetcode.com/problems/binary-search/" },
      { title: "33. Search in Rotated Sorted Array", difficulty: "Medium", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
      { title: "34. Find First and Last Position of Element in Sorted Array", difficulty: "Medium", link: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/" }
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
    shortDescription: "Divide-and-conquer sorting algorithm recursively splitting the array into halves and merging sorted subsegments in guaranteed O(n log n) time.",
    problemStatement: "Implement Merge Sort in Java to sort an integer array in ascending order with guaranteed O(n log n) stability.",
    realWorldApplication: "External sorting of multi-terabyte files on disk, sorting linked lists, Java Object sorting (TimSort based on Merge Sort).",
    prerequisites: ["Recursion Basics", "Two Pointers merging"],
    stepByStepExplanation: [
      "Base case: If subarray length <= 1, it is already sorted.",
      "Divide: Compute mid = low + (high - low) / 2.",
      "Conquer: Recursively mergeSort left half [low...mid] and right half [mid+1...high].",
      "Combine: Merge the two sorted halves into a temporary buffer and copy back."
    ],
    pseudocode: `function mergeSort(arr, low, high):
    if low < high:
        mid = (low + high) / 2
        mergeSort(arr, low, mid)
        mergeSort(arr, mid + 1, high)
        merge(arr, low, mid, high)`,
    javaImplementation: `public class MergeSort {
    public static void sort(int[] nums) {
        if (nums == null || nums.length <= 1) return;
        int[] temp = new int[nums.length];
        mergeSort(nums, temp, 0, nums.length - 1);
    }

    private static void mergeSort(int[] nums, int[] temp, int low, int high) {
        if (low >= high) return; // Base case

        int mid = low + (high - low) / 2;

        // Recursively sort left and right halves
        mergeSort(nums, temp, low, mid);
        mergeSort(nums, temp, mid + 1, high);

        // Merge two sorted halves
        merge(nums, temp, low, mid, high);
    }

    private static void merge(int[] nums, int[] temp, int low, int mid, int high) {
        // Copy segment to temporary buffer
        for (int k = low; k <= high; k++) {
            temp[k] = nums[k];
        }

        int i = low;      // Pointer for left half
        int j = mid + 1;  // Pointer for right half
        int k = low;      // Destination index in original array

        while (i <= mid && j <= high) {
            // <= ensures stability (preserves original order of equal elements)
            if (temp[i] <= temp[j]) {
                nums[k++] = temp[i++];
            } else {
                nums[k++] = temp[j++];
            }
        }

        // Copy remaining elements of left half (right half elements already in place)
        while (i <= mid) {
            nums[k++] = temp[i++];
        }
    }

    public static void main(String[] args) {
        int[] arr = {38, 27, 43, 3, 9, 82, 10};
        System.out.println("Original: " + java.util.Arrays.toString(arr));
        sort(arr);
        System.out.println("Sorted:   " + java.util.Arrays.toString(arr));
    }
}`,
    sampleInput: "arr = [38, 27, 43, 3, 9, 82, 10]",
    expectedOutput: "Original: [38, 27, 43, 3, 9, 82, 10]\nSorted:   [3, 9, 10, 27, 38, 43, 82]",
    codeExplanation: "1. Recursively divides array log2(n) times.\n2. At each recursion level, merges n total elements in linear O(n) time.\n3. Using `temp[i] <= temp[j]` guarantees stability.",
    timeComplexity: {
      best: "O(n log n) - Guaranteed.",
      average: "O(n log n) - Guaranteed.",
      worst: "O(n log n) - Guaranteed in all cases.",
      note: "Tree depth is log2(n) and work at each level is n."
    },
    spaceComplexity: {
      value: "O(n)",
      note: "Requires auxiliary buffer array of size n to merge halves."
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
      "Empty or single element array.",
      "Array with all identical elements."
    ],
    practiceProblems: [
      { title: "912. Sort an Array", difficulty: "Medium", link: "https://leetcode.com/problems/sort-an-array/" },
      { title: "148. Sort List", difficulty: "Medium", link: "https://leetcode.com/problems/sort-list/" }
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
        int[] arr = {10, 80, 30, 90, 40, 50, 70};
        System.out.println("Original: " + java.util.Arrays.toString(arr));
        sort(arr);
        System.out.println("Sorted:   " + java.util.Arrays.toString(arr));
    }
}`,
    sampleInput: "arr = [10, 80, 30, 90, 40, 50, 70]",
    expectedOutput: "Original: [10, 80, 30, 90, 40, 50, 70]\nSorted:   [10, 30, 40, 50, 70, 80, 90]",
    codeExplanation: "1. `partition` moves all elements <= pivot to the left side using pointer `i`.\n2. In-place swapping requires 0 auxiliary heap allocation.\n3. Excellent CPU cache locality makes QuickSort faster in practice than Merge Sort.",
    timeComplexity: {
      best: "O(n log n) - Balanced partitions.",
      average: "O(n log n) - Standard random input.",
      worst: "O(n^2) - Pathological pivot selection on already-sorted array.",
      note: "Randomizing pivot selection avoids worst-case O(n^2)."
    },
    spaceComplexity: {
      value: "O(log n) stack memory",
      note: "Auxiliary space is limited to recursive call stack depth."
    },
    advantages: [
      "In-place sorting with zero auxiliary buffer arrays.",
      "Extremely fast in real-world benchmarks due to sequential cache line locality."
    ],
    limitations: [
      "Worst-case O(n^2) without randomized or median-of-three pivot.",
      "Unstable sort."
    ],
    edgeCases: [
      "Already sorted array (choose randomized pivot).",
      "Array with identical keys (use 3-way partition)."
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
