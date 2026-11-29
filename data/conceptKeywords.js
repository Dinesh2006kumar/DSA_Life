// Concept Keywords and Topic Tags with rich definitions, Java syntax, and executable examples

export const CONCEPT_KEYWORDS = {
  "arrays-sort": {
    id: "arrays-sort",
    name: "Arrays.sort()",
    category: "Arrays & Sorting",
    definition: "A standard Java utility method in java.util.Arrays that sorts primitive arrays using Dual-Pivot Quicksort and object arrays using TimSort.",
    whyUsed: "Provides an ultra-optimized, production-grade O(n log n) sorting routine without requiring developers to write complex in-place partitioning or merge buffers manually.",
    javaSyntax: "public static void sort(int[] a)\npublic static <T> void sort(T[] a, Comparator<? super T> c)",
    javaExample: `import java.util.Arrays;

public class SortDemo {
    public static void main(String[] args) {
        int[] nums = {5, 2, 9, 1, 5, 6};
        
        // In-place dual-pivot quicksort
        Arrays.sort(nums);
        
        System.out.println("Sorted: " + Arrays.toString(nums));
    }
}`,
    expectedOutput: "Sorted: [1, 2, 5, 5, 6, 9]",
    relatedTopic: {
      title: "Sorting Algorithms",
      href: "/arrays/quick-sort"
    }
  },
  "hashmap-put": {
    id: "hashmap-put",
    name: "HashMap.put()",
    category: "Hashing",
    definition: "Associates the specified value with the specified key in a java.util.HashMap in O(1) average time complexity.",
    whyUsed: "Enables instant key-value association, complement caching (such as Two Sum), and frequency counting by hashing the key's hashCode().",
    javaSyntax: "public V put(K key, V value)",
    javaExample: `import java.util.HashMap;
import java.util.Map;

public class MapDemo {
    public static void main(String[] args) {
        Map<String, Integer> freq = new HashMap<>();
        
        String[] words = {"apple", "banana", "apple"};
        for (String w : words) {
            freq.put(w, freq.getOrDefault(w, 0) + 1);
        }
        
        System.out.println("Frequencies: " + freq);
    }
}`,
    expectedOutput: "Frequencies: {banana=1, apple=2}",
    relatedTopic: {
      title: "Hashing & Hash Tables",
      href: "/hashing/hash-tables"
    }
  },
  "two-pointers": {
    id: "two-pointers",
    name: "Two Pointers",
    category: "Arrays & Strings",
    definition: "An algorithmic paradigm where two index pointers traverse a sequence simultaneously (converging inward or advancing in parallel).",
    whyUsed: "Reduces quadratic O(n^2) nested pair comparisons to linear O(n) runtime by leveraging sorted order or sequence invariants.",
    javaSyntax: "int left = 0, right = nums.length - 1;\nwhile (left < right) { ... }",
    javaExample: `public class TwoSumSorted {
    public static int[] findPair(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left < right) {
            int sum = nums[left] + nums[right];
            if (sum == target) return new int[]{left, right};
            else if (sum < target) left++;
            else right--;
        }
        return new int[]{-1, -1};
    }

    public static void main(String[] args) {
        int[] res = findPair(new int[]{2, 7, 11, 15}, 9);
        System.out.println("Pair indices: " + res[0] + ", " + res[1]);
    }
}`,
    expectedOutput: "Pair indices: 0, 1",
    relatedTopic: {
      title: "Two Pointers Technique",
      href: "/arrays/two-pointers"
    }
  },
  "sliding-window": {
    id: "sliding-window",
    name: "Sliding Window",
    category: "Arrays & Strings",
    definition: "A technique that maintains a contiguous subsegment window, sliding boundaries across the dataset to compute running statistics in O(n) total time.",
    whyUsed: "Avoids re-summing or rescanning elements from scratch for every subarray, updating the window by subtracting the departing item and adding the arriving item in O(1).",
    javaSyntax: "int windowSum = 0;\nfor (int i = 0; i < k; i++) windowSum += arr[i];\nfor (int i = k; i < n; i++) windowSum += arr[i] - arr[i-k];",
    javaExample: `public class MaxSubarrayK {
    public static int maxSum(int[] arr, int k) {
        int win = 0;
        for (int i = 0; i < k; i++) win += arr[i];
        int max = win;
        for (int i = k; i < arr.length; i++) {
            win += arr[i] - arr[i - k];
            max = Math.max(max, win);
        }
        return max;
    }

    public static void main(String[] args) {
        System.out.println("Max Sum: " + maxSum(new int[]{2, 1, 5, 1, 3, 2}, 3));
    }
}`,
    expectedOutput: "Max Sum: 9",
    relatedTopic: {
      title: "Sliding Window",
      href: "/arrays/sliding-window"
    }
  },
  "prefix-sum": {
    id: "prefix-sum",
    name: "Prefix Sum",
    category: "Arrays",
    definition: "A precomputed cumulative array where prefix[i] stores the sum of elements from index 0 to i, enabling range queries in constant O(1) time.",
    whyUsed: "Eliminates repetitive O(n) summations for repeated interval queries sum(L, R) by evaluating prefix[R] - prefix[L - 1] in O(1).",
    javaSyntax: "prefix[i] = prefix[i - 1] + arr[i];\nint rangeSum = prefix[R] - (L > 0 ? prefix[L - 1] : 0);",
    javaExample: `public class PrefixSumDemo {
    public static void main(String[] args) {
        int[] arr = {3, 1, 4, 1, 5};
        int[] prefix = new int[arr.length];
        prefix[0] = arr[0];
        for (int i = 1; i < arr.length; i++) prefix[i] = prefix[i - 1] + arr[i];
        
        // Query sum from index 1 to 3: (1 + 4 + 1 = 6)
        int query = prefix[3] - prefix[0];
        System.out.println("Range Sum (1 to 3): " + query);
    }
}`,
    expectedOutput: "Range Sum (1 to 3): 6",
    relatedTopic: {
      title: "Prefix Sum",
      href: "/arrays/prefix-sum"
    }
  },
  "binary-search": {
    id: "binary-search",
    name: "Binary Search",
    category: "Searching",
    definition: "A divide-and-conquer search algorithm that repeatedly halves the search interval on sorted data.",
    whyUsed: "Achieves logarithmic O(log n) search performance. Ideal for massive datasets and continuous answer spaces.",
    javaSyntax: "int mid = low + (high - low) / 2;",
    javaExample: `public class BSDemo {
    public static int search(int[] nums, int target) {
        int low = 0, high = nums.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (nums[mid] == target) return mid;
            else if (nums[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        System.out.println("Index of 14: " + search(new int[]{8, 10, 14, 29, 37}, 14));
    }
}`,
    expectedOutput: "Index of 14: 2",
    relatedTopic: {
      title: "Binary Search",
      href: "/arrays/binary-search"
    }
  },
  "monotonic-stack": {
    id: "monotonic-stack",
    name: "Monotonic Stack",
    category: "Stacks",
    definition: "A stack data structure where elements are maintained in strictly increasing or decreasing order.",
    whyUsed: "Finds the Next Greater or Previous Smaller element for all elements in an array in linear O(n) total amortized time.",
    javaSyntax: "Deque<Integer> stack = new ArrayDeque<>();\nwhile (!stack.isEmpty() && arr[stack.peek()] < arr[i]) { stack.pop(); }",
    javaExample: `import java.util.ArrayDeque;
import java.util.Arrays;
import java.util.Deque;

public class NextGreaterDemo {
    public static void main(String[] args) {
        int[] arr = {4, 5, 2, 25};
        int[] res = new int[arr.length];
        Arrays.fill(res, -1);
        Deque<Integer> stack = new ArrayDeque<>();
        
        for (int i = 0; i < arr.length; i++) {
            while (!stack.isEmpty() && arr[stack.peek()] < arr[i]) {
                res[stack.pop()] = arr[i];
            }
            stack.push(i);
        }
        System.out.println("Next Greater: " + Arrays.toString(res));
    }
}`,
    expectedOutput: "Next Greater: [5, 25, 25, -1]",
    relatedTopic: {
      title: "Monotonic Stack",
      href: "/stacks/next-greater-element"
    }
  },
  "memoization": {
    id: "memoization",
    name: "Memoization (Top-Down DP)",
    category: "Dynamic Programming",
    definition: "An optimization technique where the results of expensive recursive function calls are cached in a lookup table or array.",
    whyUsed: "Transforms exponential O(2^n) recursion trees into linear O(n) or polynomial runtimes by eliminating overlapping redundant subproblems.",
    javaSyntax: "if (memo[n] != -1) return memo[n];\nreturn memo[n] = solve(n - 1) + solve(n - 2);",
    javaExample: `import java.util.Arrays;

public class FibMemo {
    static int[] memo;
    public static int fib(int n) {
        if (n <= 1) return n;
        if (memo[n] != -1) return memo[n];
        return memo[n] = fib(n - 1) + fib(n - 2);
    }

    public static void main(String[] args) {
        int n = 10;
        memo = new int[n + 1];
        Arrays.fill(memo, -1);
        System.out.println("Fib(10) = " + fib(n));
    }
}`,
    expectedOutput: "Fib(10) = 55",
    relatedTopic: {
      title: "Fibonacci DP & Memoization",
      href: "/dynamic-programming/fibonacci-dp"
    }
  }
};
