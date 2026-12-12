// Complete, verified Java lessons for all 13 roadmap subtopics previously missing from ALGORITHMS

export const ROADMAP_SUPPLEMENT_IMPL = {
  "array-basics": {
    id: "array-basics",
    title: "Array Basics & Memory Model",
    category: "arrays",
    categoryTitle: "Arrays",
    subcategory: "Fundamentals",
    slug: "array-basics",
    difficulty: "Easy",
    hasVisualizer: false,
    conceptTags: ["Arrays", "Contiguous Memory", "O(1) Indexing", "JVM Heap"],
    shortDescription: "An array is a fixed-size, contiguous block of memory storing elements of the same type, allowing O(1) random access by index.",
    problemStatement: "Declare, initialize, read, and update 1D arrays in Java while understanding how 0-based indexing maps to contiguous memory addresses.",
    realWorldApplication: "Image pixel buffers, audio sample arrays, lookup tables, and the backing storage inside Java's `ArrayList` and `HashMap`.",
    prerequisites: ["Introduction to DSA", "Variables and loops"],
    whyNeeded: {
      problem: "Storing 1,000 scores in separate variables (`score1`, `score2`, ...) is unmaintainable and cannot be looped over.",
      whyIntroduced: "Arrays group homogeneous elements under one name in contiguous memory so any element `arr[i]` is reachable in a single arithmetic offset.",
      whenToUse: "When the size is known upfront and you need fast O(1) index-based reads and writes.",
      alternatives: "`ArrayList<Integer>` in Java when dynamic resizing is needed."
    },
    intuition: {
      analogy: "Think of a row of numbered lockers (0, 1, 2, ...). Knowing the locker number lets you walk straight to locker #42 without checking lockers 0 through 41.",
      keyInsight: "Address of `arr[i]` = `baseAddress + i × elementSize` (4 bytes per `int` in Java). That single multiplication + addition is why indexing is O(1)."
    },
    dryRun: {
      input: "int[] scores = {10, 20, 30, 40}",
      steps: [
        { step: "Allocate", state: "Heap allocates 4 contiguous ints: [10, 20, 30, 40] at indices 0..3", note: "Valid indices are always 0 to length - 1." },
        { step: "Read", state: "scores[2] -> 30", note: "Jumps directly to index 2 in O(1)." },
        { step: "Update", state: "scores[1] = 25 -> [10, 25, 30, 40]", note: "Overwrites index 1 in O(1)." }
      ],
      finalOutput: "[10, 25, 30, 40]"
    },
    stepByStepExplanation: [
      "Declare an array reference (`int[] arr`) and allocate it on the JVM heap (`new int[n]` or `{...}`).",
      "Access elements with `arr[i]` where `0 <= i < arr.length`.",
      "Update elements directly in-place using `arr[i] = newValue`."
    ],
    pseudocode: `arr = new array of size n
arr[0] = 10
print(arr[0])`,
    javaImplementation: `import java.util.Arrays;

public class ArrayBasics {
    public static void main(String[] args) {
        // 1. Static initialization
        int[] scores = {10, 20, 30, 40};

        // 2. Dynamic allocation (defaults to 0 for int[])
        int[] zeros = new int[4];

        // 3. O(1) random access and update
        System.out.println("Element at index 2: " + scores[2]);
        scores[1] = 25;

        System.out.println("Updated scores: " + Arrays.toString(scores));
        System.out.println("Default zeros:  " + Arrays.toString(zeros));
    }
}`,
    sampleInput: "scores = {10, 20, 30, 40}",
    expectedOutput: "Element at index 2: 30\nUpdated scores: [10, 25, 30, 40]\nDefault zeros:  [0, 0, 0, 0]",
    codeExplanation: "`new int[4]` initializes every slot to `0` automatically in Java. `scores.length` gives the fixed capacity.",
    timeComplexity: {
      best: "O(1)",
      bestReason: "Index access `arr[i]` is a direct memory offset.",
      average: "O(1)",
      averageReason: "Index access is constant time.",
      worst: "O(1)",
      worstReason: "Index access is always constant time (allocating `new int[n]` is O(n) to zero-fill).",
      note: "Random access is O(1); searching an unsorted array is O(n)."
    },
    spaceComplexity: {
      value: "O(n)",
      inputSpace: "O(n) for n contiguous elements",
      auxiliarySpace: "O(1) for reading/updating",
      recursionStack: "O(1)",
      note: "Array capacity is fixed once allocated."
    },
    advantages: ["O(1) random access", "Excellent CPU cache locality"],
    limitations: ["Fixed size after creation", "O(n) middle insertion/deletion"],
    edgeCases: [
      { case: "Index out of bounds (`i < 0` or `i >= arr.length`)", handling: "Java throws `ArrayIndexOutOfBoundsException`." },
      { case: "Empty array (`new int[0]`)", handling: "Valid in Java with `arr.length == 0`; always check length before reading `arr[0]`." }
    ],
    commonMistakes: [
      { mistake: "Accessing `arr[arr.length]`.", fix: "Last valid index is always `arr.length - 1`." }
    ],
    relatedAlgorithms: ["array-traversal", "array-insert-delete", "linear-search"],
    practiceProblems: [
      { title: "1929. Concatenation of Array", difficulty: "Easy", link: "https://leetcode.com/problems/concatenation-of-array/" },
      { title: "1480. Running Sum of 1d Array", difficulty: "Easy", link: "https://leetcode.com/problems/running-sum-of-1d-array/" }
    ]
  },

  "array-traversal": {
    id: "array-traversal",
    title: "Array Traversal",
    category: "arrays",
    categoryTitle: "Arrays",
    subcategory: "Fundamentals",
    slug: "array-traversal",
    difficulty: "Easy",
    hasVisualizer: false,
    conceptTags: ["Arrays", "Iteration", "Linear Scan"],
    shortDescription: "Visiting each element of an array sequentially from start to end (or in reverse) to inspect, aggregate, or transform values in O(n) time.",
    problemStatement: "Given an integer array `nums`, compute its sum, minimum, and maximum in a single linear traversal.",
    realWorldApplication: "Computing sensor averages, scanning log entries, and aggregating shopping cart totals.",
    prerequisites: ["Array Basics & Memory Model"],
    stepByStepExplanation: [
      "Guard against null or empty arrays.",
      "Initialize accumulator variables (`sum = 0`, `min = nums[0]`, `max = nums[0]`).",
      "Loop `i` from `0` to `nums.length - 1`, updating accumulators with `nums[i]`."
    ],
    pseudocode: `function stats(nums):
    sum = 0, minVal = nums[0], maxVal = nums[0]
    for x in nums:
        sum += x
        minVal = min(minVal, x)
        maxVal = max(maxVal, x)
    return (sum, minVal, maxVal)`,
    javaImplementation: `public class ArrayTraversal {
    public static void printStats(int[] nums) {
        if (nums == null || nums.length == 0) {
            System.out.println("Empty array");
            return;
        }
        long sum = 0;
        int min = nums[0];
        int max = nums[0];

        for (int i = 0; i < nums.length; i++) {
            sum += nums[i];
            if (nums[i] < min) min = nums[i];
            if (nums[i] > max) max = nums[i];
        }
        System.out.println("Sum=" + sum + ", Min=" + min + ", Max=" + max);
    }

    public static void main(String[] args) {
        int[] nums = {12, -4, 27, 9, 15};
        printStats(nums);
    }
}`,
    sampleInput: "nums = [12, -4, 27, 9, 15]",
    expectedOutput: "Sum=59, Min=-4, Max=27",
    codeExplanation: "Using `long sum` prevents integer overflow when summing large arrays. Initializing `min` and `max` to `nums[0]` handles negative numbers safely.",
    timeComplexity: {
      best: "O(n)",
      bestReason: "Every element must be visited at least once to compute sum/min/max.",
      average: "O(n)",
      averageReason: "Single pass of n iterations.",
      worst: "O(n)",
      worstReason: "Single pass of n iterations.",
      note: "Optimal since every element can affect the answer."
    },
    spaceComplexity: {
      value: "O(1)",
      inputSpace: "O(n)",
      auxiliarySpace: "O(1) — scalar variables `sum`, `min`, `max`, `i`",
      recursionStack: "O(1)",
      note: "Constant extra memory."
    },
    advantages: ["Simple, cache-friendly sequential memory access"],
    limitations: ["Must inspect all n elements"],
    edgeCases: [
      { case: "All negative numbers", handling: "Initialize `max = nums[0]` (not `0`!) so negative maximums work." },
      { case: "Integer overflow in sum", handling: "Use `long` for `sum`." }
    ],
    commonMistakes: [
      { mistake: "Initializing `max = 0` instead of `nums[0]` or `Integer.MIN_VALUE`.", fix: "If all numbers are negative (e.g. `[-5, -2]`), `max = 0` returns wrong `0`." }
    ],
    relatedAlgorithms: ["array-basics", "linear-search", "prefix-sum"],
    practiceProblems: [
      { title: "1480. Running Sum of 1d Array", difficulty: "Easy", link: "https://leetcode.com/problems/running-sum-of-1d-array/" }
    ]
  },

  "array-insert-delete": {
    id: "array-insert-delete",
    title: "Array Insertion & Deletion",
    category: "arrays",
    categoryTitle: "Arrays",
    subcategory: "Fundamentals",
    slug: "array-insert-delete",
    difficulty: "Easy",
    hasVisualizer: false,
    conceptTags: ["Arrays", "Element Shifting", "In-Place Mutation"],
    shortDescription: "Inserting or deleting at an arbitrary index in a fixed array requires shifting subsequent elements right or left to keep elements contiguous, costing O(n) worst-case time.",
    problemStatement: "Insert a value at index `pos` and delete an element at index `pos` in a logical-size `size` array while maintaining contiguous order.",
    realWorldApplication: "Understanding why `ArrayList.add(0, x)` is O(n) while `ArrayList.add(x)` at the end is amortized O(1).",
    prerequisites: ["Array Basics & Memory Model", "Array Traversal"],
    stepByStepExplanation: [
      "To insert at `pos`: shift elements `[pos .. size - 1]` one step right (iterate backwards from `size - 1` down to `pos` to avoid overwriting!).",
      "Write `arr[pos] = value` and increment `size`.",
      "To delete at `pos`: shift elements `[pos + 1 .. size - 1]` one step left and decrement `size`."
    ],
    pseudocode: `function insertAt(arr, size, pos, val):
    for i = size - 1 down to pos:
        arr[i + 1] = arr[i]
    arr[pos] = val
    return size + 1`,
    javaImplementation: `import java.util.Arrays;

public class ArrayInsertDelete {
    public static int insertAt(int[] arr, int size, int pos, int val) {
        if (size >= arr.length || pos < 0 || pos > size) return size;
        // Shift right from the back to avoid overwriting elements
        for (int i = size - 1; i >= pos; i--) {
            arr[i + 1] = arr[i];
        }
        arr[pos] = val;
        return size + 1;
    }

    public static int deleteAt(int[] arr, int size, int pos) {
        if (pos < 0 || pos >= size) return size;
        // Shift left from pos + 1
        for (int i = pos; i < size - 1; i++) {
            arr[i] = arr[i + 1];
        }
        arr[size - 1] = 0; // Optional cleanup
        return size - 1;
    }

    public static void main(String[] args) {
        int[] arr = new int[6];
        arr[0] = 10; arr[1] = 20; arr[2] = 30; arr[3] = 40;
        int size = 4;

        size = insertAt(arr, size, 1, 15);
        System.out.println("After insert 15 at idx 1: " + Arrays.toString(Arrays.copyOf(arr, size)));

        size = deleteAt(arr, size, 2);
        System.out.println("After delete at idx 2:    " + Arrays.toString(Arrays.copyOf(arr, size)));
    }
}`,
    sampleInput: "arr = [10, 20, 30, 40], insert 15 at index 1, then delete index 2",
    expectedOutput: "After insert 15 at idx 1: [10, 15, 20, 30, 40]\nAfter delete at idx 2:    [10, 15, 30, 40]",
    codeExplanation: "Inserting shifts right starting from the end (`size - 1` down to `pos`). Deleting shifts left starting from `pos` up to `size - 2`.",
    timeComplexity: {
      best: "O(1)",
      bestReason: "Inserting or deleting at the very end (`pos == size` or `size - 1`) requires zero shifts.",
      average: "O(n)",
      averageReason: "On average, half of the elements (n/2) are shifted.",
      worst: "O(n)",
      worstReason: "Inserting or deleting at index 0 shifts all n elements.",
      note: "Frequent front/middle insertions favor LinkedList or Deque over arrays."
    },
    spaceComplexity: {
      value: "O(1)",
      inputSpace: "O(n)",
      auxiliarySpace: "O(1) — shifts happen in-place",
      recursionStack: "O(1)",
      note: "Requires pre-allocated capacity for insertion."
    },
    advantages: ["O(1) at the end when capacity is available"],
    limitations: ["O(n) shifting at the front or middle"],
    edgeCases: [
      { case: "Array at full capacity (`size == arr.length`)", handling: "Cannot insert without allocating a larger array." },
      { case: "Invalid index (`pos < 0` or `pos > size`)", handling: "Guard bounds before shifting." }
    ],
    commonMistakes: [
      { mistake: "Shifting left-to-right during insertion.", fix: "Always shift right-to-left (`i = size - 1` down to `pos`) so you don't overwrite `arr[i+1]`." }
    ],
    relatedAlgorithms: ["array-basics", "singly-linked-list"],
    practiceProblems: [
      { title: "27. Remove Element", difficulty: "Easy", link: "https://leetcode.com/problems/remove-element/" },
      { title: "26. Remove Duplicates from Sorted Array", difficulty: "Easy", link: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/" }
    ]
  },

  "prefix-sum": {
    id: "prefix-sum",
    title: "Prefix Sum",
    category: "arrays",
    categoryTitle: "Arrays",
    subcategory: "Techniques",
    slug: "prefix-sum",
    difficulty: "Easy",
    hasVisualizer: true,
    conceptTags: ["Prefix Sum", "Range Queries", "O(1) Query", "Precomputation"],
    shortDescription: "Precomputing a cumulative sum array `pref[i]` so that the sum of any subarray `[L, R]` can be answered in O(1) time via `pref[R + 1] - pref[L]`.",
    problemStatement: "Given an integer array `nums` and multiple range queries `[L, R]`, answer each range sum `nums[L] + ... + nums[R]` in O(1) time after O(n) preprocessing.",
    realWorldApplication: "2D image integral tables, financial cumulative revenue charts, and histogram range queries.",
    prerequisites: ["Array Traversal"],
    whyNeeded: {
      problem: "Answering Q range sum queries by looping from L to R takes O(Q × n) time.",
      whyIntroduced: "Storing cumulative totals lets us subtract the prefix before L from the prefix up to R in a single subtraction.",
      whenToUse: "Static arrays with many range sum queries or subarray sum problems (often paired with HashMap for Subarray Sum Equals K).",
      alternatives: "Fenwick Tree / Segment Tree if array values are frequently updated."
    },
    intuition: {
      analogy: "Think of mile markers on a highway. To find the distance between Mile 30 and Mile 85, you don't measure every mile again—you just compute `85 - 30 = 55`.",
      keyInsight: "Using a 1-indexed `pref` array of size `n + 1` with `pref[0] = 0` eliminates `L == 0` special cases: `sum(L, R) = pref[R + 1] - pref[L]`."
    },
    dryRun: {
      input: "nums = [2, 4, 1, 7, 3], query L=1, R=3",
      steps: [
        { step: "Build pref", state: "pref = [0, 2, 6, 7, 14, 17]", note: "pref[i+1] = pref[i] + nums[i]." },
        { step: "Query [1, 3]", state: "pref[4] - pref[1] = 14 - 2 = 12", note: "Matches nums[1]+nums[2]+nums[3] = 4 + 1 + 7 = 12!" }
      ],
      finalOutput: "12"
    },
    stepByStepExplanation: [
      "Allocate `int[] pref = new int[n + 1]` with `pref[0] = 0`.",
      "Build prefix sums: for `i = 0..n-1`, `pref[i + 1] = pref[i] + nums[i]`.",
      "Answer any query `[L, R]` in O(1) with `pref[R + 1] - pref[L]`."
    ],
    pseudocode: `pref = array of size n + 1, pref[0] = 0
for i = 0 to n - 1:
    pref[i + 1] = pref[i] + nums[i]
rangeSum(L, R) = pref[R + 1] - pref[L]`,
    javaImplementation: `import java.util.Arrays;

public class PrefixSum {
    public static int[] buildPrefix(int[] nums) {
        int[] pref = new int[nums.length + 1];
        for (int i = 0; i < nums.length; i++) {
            pref[i + 1] = pref[i] + nums[i];
        }
        return pref;
    }

    public static int rangeSum(int[] pref, int left, int right) {
        return pref[right + 1] - pref[left];
    }

    public static void main(String[] args) {
        int[] nums = {2, 4, 1, 7, 3};
        int[] pref = buildPrefix(nums);
        System.out.println("Prefix Array: " + Arrays.toString(pref));
        System.out.println("Sum[1..3]:    " + rangeSum(pref, 1, 3));
    }
}`,
    sampleInput: "nums = [2, 4, 1, 7, 3], query [1, 3]",
    expectedOutput: "Prefix Array: [0, 2, 6, 7, 14, 17]\nSum[1..3]:    12",
    codeExplanation: "`pref[0] = 0` acts as a sentinel so `rangeSum(0, R)` works identically to `rangeSum(L, R)` without an `if (left == 0)` branch.",
    timeComplexity: {
      best: "O(n) build, O(1) per query",
      bestReason: "Single pass builds `pref`; each query is one subtraction.",
      average: "O(n + Q)",
      averageReason: "O(n) preprocessing + O(1) × Q queries.",
      worst: "O(n + Q)",
      worstReason: "Linear preprocessing and constant-time queries.",
      note: "Use `long[]` for `pref` if array elements can sum beyond `Integer.MAX_VALUE`."
    },
    spaceComplexity: {
      value: "O(n)",
      inputSpace: "O(n)",
      auxiliarySpace: "O(n) for `pref` array of length n + 1",
      recursionStack: "O(1)",
      note: "Can be O(1) if overwriting `nums` in-place is permitted."
    },
    advantages: ["Turns O(n) range sum queries into O(1)"],
    limitations: ["Updates to `nums[i]` require O(n) rebuild (use Fenwick/Segment Tree for frequent updates)"],
    edgeCases: [
      { case: "Query starting at index 0 (`L = 0`)", handling: "`pref[R + 1] - pref[0]` works seamlessly because `pref[0] = 0`." },
      { case: "Negative numbers", handling: "Prefix sums still work accurately for sums, though `pref` is no longer monotonic." }
    ],
    commonMistakes: [
      { mistake: "Off-by-one error `pref[R] - pref[L]` instead of `pref[R + 1] - pref[L]`.", fix: "Remember `pref[i]` stores the sum of the first `i` elements (`0..i-1`)." }
    ],
    relatedAlgorithms: ["sliding-window", "kadanes-algorithm"],
    practiceProblems: [
      { title: "303. Range Sum Query - Immutable", difficulty: "Easy", link: "https://leetcode.com/problems/range-sum-query-immutable/" },
      { title: "560. Subarray Sum Equals K", difficulty: "Medium", link: "https://leetcode.com/problems/subarray-sum-equals-k/" }
    ]
  },

  "character-frequency": {
    id: "character-frequency",
    title: "Character Frequency Counting",
    category: "strings",
    categoryTitle: "Strings",
    subcategory: "String Basics",
    slug: "character-frequency",
    difficulty: "Easy",
    hasVisualizer: false,
    conceptTags: ["Strings", "Frequency Array", "Anagrams", "O(1) Space"],
    shortDescription: "Counting occurrences of each character using a fixed-size `int[26]` (for lowercase ASCII) or `int[128]` array, enabling O(n) anagram and uniqueness checks.",
    problemStatement: "Given two lowercase strings `s` and `t`, determine whether `t` is an anagram of `s` in O(n) time and O(1) auxiliary space.",
    realWorldApplication: "Spell checkers, DNA base-pair counting, and sliding window substring matching.",
    prerequisites: ["Strings & ASCII encoding"],
    stepByStepExplanation: [
      "If `s.length() != t.length()`, return `false` immediately.",
      "Create `int[] freq = new int[26]`.",
      "Increment `freq[s.charAt(i) - 'a']` and decrement `freq[t.charAt(i) - 'a']`.",
      "Verify every entry in `freq` is `0`."
    ],
    pseudocode: `function isAnagram(s, t):
    if len(s) != len(t): return false
    freq = array[26] of 0
    for i = 0 to len(s) - 1:
        freq[s[i] - 'a']++
        freq[t[i] - 'a']--
    return all(f == 0 for f in freq)`,
    javaImplementation: `public class CharacterFrequency {
    public static boolean isAnagram(String s, String t) {
        if (s == null || t == null || s.length() != t.length()) return false;
        int[] freq = new int[26];
        for (int i = 0; i < s.length(); i++) {
            freq[s.charAt(i) - 'a']++;
            freq[t.charAt(i) - 'a']--;
        }
        for (int count : freq) {
            if (count != 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println("listen vs silent: " + isAnagram("listen", "silent"));
        System.out.println("rat vs car:       " + isAnagram("rat", "car"));
    }
}`,
    sampleInput: "s = \"listen\", t = \"silent\"",
    expectedOutput: "listen vs silent: true\nrat vs car:       false",
    codeExplanation: "Subtracting `'a'` maps `'a'..'z'` to indices `0..25`. Using a single array with `+` for `s` and `-` for `t` avoids needing two separate frequency arrays.",
    timeComplexity: {
      best: "O(1) if lengths differ",
      bestReason: "Length check fails immediately.",
      average: "O(n)",
      averageReason: "Single pass over n characters plus constant 26-element check.",
      worst: "O(n)",
      worstReason: "Linear scan over string length n.",
      note: "Faster than sorting both strings in O(n log n)."
    },
    spaceComplexity: {
      value: "O(1)",
      inputSpace: "O(n)",
      auxiliarySpace: "O(1) — fixed `int[26]` array regardless of string length",
      recursionStack: "O(1)",
      note: "For arbitrary Unicode characters, use `HashMap<Character, Integer>` (O(k) where k is distinct characters)."
    },
    advantages: ["O(n) time and O(1) space for fixed alphabets"],
    limitations: ["Fixed `int[26]` assumes lowercase English letters `'a'-'z'`"],
    edgeCases: [
      { case: "Different string lengths", handling: "Return `false` immediately." },
      { case: "Unicode / uppercase characters", handling: "Use `HashMap<Character, Integer>` instead of `int[26]`." }
    ],
    commonMistakes: [
      { mistake: "Using `int[26]` when input can contain spaces, digits, or uppercase letters.", fix: "Check constraints: use `int[128]` for ASCII or `HashMap` for Unicode." }
    ],
    relatedAlgorithms: ["palindrome-checking", "sliding-window"],
    practiceProblems: [
      { title: "242. Valid Anagram", difficulty: "Easy", link: "https://leetcode.com/problems/valid-anagram/" },
      { title: "387. First Unique Character in a String", difficulty: "Easy", link: "https://leetcode.com/problems/first-unique-character-in-a-string/" }
    ]
  },

  "lower-upper-bound": {
    id: "lower-upper-bound",
    title: "Lower Bound & Upper Bound",
    category: "arrays",
    categoryTitle: "Arrays",
    subcategory: "Searching",
    slug: "lower-upper-bound",
    difficulty: "Medium",
    hasVisualizer: true,
    conceptTags: ["Binary Search", "Lower Bound", "Upper Bound", "Duplicates"],
    shortDescription: "Lower Bound finds the first index where `nums[i] >= target`; Upper Bound finds the first index where `nums[i] > target`, letting us handle duplicates and insertion positions in O(log n).",
    problemStatement: "Given a sorted array `nums` (which may contain duplicates) and an integer `target`, find the Lower Bound (first index `>= target`) and Upper Bound (first index `> target`).",
    realWorldApplication: "Counting occurrences in sorted logs (`upperBound - lowerBound`), finding insertion index (`Arrays.binarySearch` insertion point).",
    prerequisites: ["Binary Search"],
    whyNeeded: {
      problem: "Standard Binary Search stops at whichever duplicate it hits first, not the leftmost or rightmost occurrence.",
      whyIntroduced: "Lower and Upper Bound never stop early on equality—they keep narrowing to find the exact boundary.",
      whenToUse: "Finding first/last occurrence, counting frequency in a sorted array, or finding the insertion index.",
      alternatives: "Linear scan from match index (degrades to O(n) when all elements are equal!)."
    },
    intuition: {
      analogy: "In a sorted list `[2, 5, 5, 5, 9]`, Lower Bound of `5` asks: 'Where does the 5-section *start*?' (index 1). Upper Bound asks: 'Where does the 5-section *end* (first element strictly after 5)?' (index 4). Count of 5s = `4 - 1 = 3`.",
      keyInsight: "Initialize `ans = nums.length` (the end of the array if all elements are smaller). Whenever `nums[mid] >= target` (for Lower Bound), `mid` is a valid candidate, so save `ans = mid` and keep searching left (`high = mid - 1`)."
    },
    dryRun: {
      input: "nums = [2, 5, 5, 5, 9], target = 5",
      steps: [
        { step: "Lower Bound Init", state: "low=0, high=4, ans=5", note: "Default ans is n=5." },
        { step: "Step 1", state: "mid=2, nums[2]=5 >= 5 -> ans=2, high=1", note: "Save 2, keep looking left for an earlier 5." },
        { step: "Step 2", state: "low=0, high=1, mid=0, nums[0]=2 < 5 -> low=1", note: "2 is too small, move right." },
        { step: "Step 3", state: "low=1, high=1, mid=1, nums[1]=5 >= 5 -> ans=1, high=0", note: "Loop ends (low > high). Lower Bound = 1." }
      ],
      finalOutput: "Lower Bound = 1, Upper Bound = 4, Count = 4 - 1 = 3"
    },
    stepByStepExplanation: [
      "Initialize `low = 0`, `high = n - 1`, `ans = n`.",
      "For Lower Bound: while `low <= high`, if `nums[mid] >= target`, record `ans = mid` and set `high = mid - 1`; else `low = mid + 1`.",
      "For Upper Bound: change the condition to `nums[mid] > target`."
    ],
    pseudocode: `function lowerBound(nums, target):
    low = 0, high = n - 1, ans = n
    while low <= high:
        mid = low + (high - low) / 2
        if nums[mid] >= target:
            ans = mid
            high = mid - 1
        else:
            low = mid + 1
    return ans`,
    javaImplementation: `public class LowerUpperBound {
    // First index i such that nums[i] >= target (returns n if all < target)
    public static int lowerBound(int[] nums, int target) {
        int low = 0, high = nums.length - 1, ans = nums.length;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (nums[mid] >= target) {
                ans = mid;
                high = mid - 1;
            } else {
                low = mid + 1;
            }
        }
        return ans;
    }

    // First index i such that nums[i] > target (returns n if all <= target)
    public static int upperBound(int[] nums, int target) {
        int low = 0, high = nums.length - 1, ans = nums.length;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (nums[mid] > target) {
                ans = mid;
                high = mid - 1;
            } else {
                low = mid + 1;
            }
        }
        return ans;
    }

    public static void main(String[] args) {
        int[] nums = {2, 5, 5, 5, 9};
        int lb = lowerBound(nums, 5);
        int ub = upperBound(nums, 5);
        System.out.println("Lower Bound of 5: " + lb);
        System.out.println("Upper Bound of 5: " + ub);
        System.out.println("Count of 5s:      " + (ub - lb));
    }
}`,
    sampleInput: "nums = [2, 5, 5, 5, 9], target = 5",
    expectedOutput: "Lower Bound of 5: 1\nUpper Bound of 5: 4\nCount of 5s:      3",
    codeExplanation: "Notice the only difference between `lowerBound` and `upperBound` is `>=` vs `>`. First occurrence is `lb` (if `lb < n && nums[lb] == target`), and last occurrence is `ub - 1`.",
    timeComplexity: {
      best: "O(log n)",
      bestReason: "Even if the boundary is at mid, we still narrow down to confirm no earlier valid index exists.",
      average: "O(log n)",
      averageReason: "Halves search space every iteration.",
      worst: "O(log n)",
      worstReason: "Strictly logarithmic comparisons.",
      note: "Guaranteed O(log n) even when all n elements are duplicates."
    },
    spaceComplexity: {
      value: "O(1)",
      inputSpace: "O(n)",
      auxiliarySpace: "O(1)",
      recursionStack: "O(1)",
      note: "Constant extra variables."
    },
    advantages: ["Handles duplicates cleanly in O(log n)"],
    limitations: ["Requires sorted array"],
    edgeCases: [
      { case: "Target greater than all elements", handling: "Returns `nums.length`." },
      { case: "Target smaller than all elements", handling: "Returns `0`." }
    ],
    commonMistakes: [
      { mistake: "Returning `mid` immediately when `nums[mid] == target`.", fix: "Save `ans = mid` and continue searching left (`high = mid - 1`)." }
    ],
    relatedAlgorithms: ["binary-search", "binary-search-answer"],
    practiceProblems: [
      { title: "35. Search Insert Position", difficulty: "Easy", link: "https://leetcode.com/problems/search-insert-position/" },
      { title: "34. Find First and Last Position of Element in Sorted Array", difficulty: "Medium", link: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/" }
    ]
  },

  "binary-search-answer": {
    id: "binary-search-answer",
    title: "Binary Search on Answer Space",
    category: "arrays",
    categoryTitle: "Arrays",
    subcategory: "Searching",
    slug: "binary-search-answer",
    difficulty: "Medium",
    hasVisualizer: false,
    conceptTags: ["Binary Search", "Monotonic Predicate", "Optimization"],
    shortDescription: "Applying Binary Search not on an array of indices, but on the range `[minAns, maxAns]` of possible answers whenever a monotonic `canAchieve(candidate)` check exists.",
    problemStatement: "Koko Eating Bananas: given banana piles `piles` and `h` hours, find the minimum integer eating speed `k` such that Koko can eat all bananas within `h` hours.",
    realWorldApplication: "Capacity planning, load-balancer throttling, and minimizing maximum latency across servers.",
    prerequisites: ["Binary Search", "Lower Bound & Upper Bound"],
    whyNeeded: {
      problem: "Trying every possible speed `k = 1, 2, 3, ...` until `canFinish(k)` is true takes O(maxPile × n) time.",
      whyIntroduced: "If speed `k` works, every speed `> k` also works (monotonicity!). So we can binary search `k` in O(n log(maxPile)).",
      whenToUse: "Problems asking for 'minimum possible maximum' or 'maximum possible minimum' with a feasible-check helper.",
      alternatives: "Linear brute force over answer range (too slow) or DP (often unnecessary)."
    },
    intuition: {
      analogy: "Suppose you're guessing the minimum water pressure needed to reach the 10th floor. If 50 PSI works, 60 PSI also works. If 30 PSI fails, 20 PSI also fails. You binary search the pressure gauge!",
      keyInsight: "Binary search works on ANY monotonic `false, false, ..., true, true` sequence—you don't need an explicit sorted array in memory."
    },
    dryRun: {
      input: "piles = [3, 6, 7, 11], h = 8",
      steps: [
        { step: "Range", state: "low = 1, high = 11", note: "Minimum speed is 1, max needed is max(piles) = 11." },
        { step: "mid = 6", state: "hours(6) = 1 + 1 + 2 + 2 = 6 <= 8 (Valid!)", note: "Save ans = 6, try slower: high = 5." },
        { step: "mid = 3", state: "hours(3) = 1 + 2 + 3 + 4 = 10 > 8 (Too slow)", note: "Need faster: low = 4." },
        { step: "mid = 4", state: "hours(4) = 1 + 2 + 2 + 3 = 8 <= 8 (Valid!)", note: "Save ans = 4, high = 3 -> loop ends." }
      ],
      finalOutput: "Minimum speed k = 4"
    },
    stepByStepExplanation: [
      "Identify the answer bounds `[low, high]` (e.g., `[1, max(piles)]`).",
      "Write a helper `canFinish(mid)` that checks feasibility in O(n) time.",
      "Binary search: if `canFinish(mid)` is true, record `ans = mid` and tighten `high = mid - 1` (for minimization); otherwise `low = mid + 1`."
    ],
    pseudocode: `low = 1, high = max(piles), ans = high
while low <= high:
    mid = low + (high - low) / 2
    if canFinish(piles, h, mid):
        ans = mid
        high = mid - 1
    else:
        low = mid + 1
return ans`,
    javaImplementation: `public class BinarySearchOnAnswer {
    public static int minEatingSpeed(int[] piles, int h) {
        int low = 1, high = 0;
        for (int p : piles) high = Math.max(high, p);
        int ans = high;

        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (canFinish(piles, h, mid)) {
                ans = mid;
                high = mid - 1;
            } else {
                low = mid + 1;
            }
        }
        return ans;
    }

    private static boolean canFinish(int[] piles, int h, int speed) {
        long hours = 0;
        for (int p : piles) {
            hours += (p + speed - 1) / speed; // Ceiling division
        }
        return hours <= h;
    }

    public static void main(String[] args) {
        int[] piles = {3, 6, 7, 11};
        System.out.println("Min speed for h=8: " + minEatingSpeed(piles, 8));
    }
}`,
    sampleInput: "piles = [3, 6, 7, 11], h = 8",
    expectedOutput: "Min speed for h=8: 4",
    codeExplanation: "`(p + speed - 1) / speed` computes `ceil(p / speed)` using integer arithmetic. Using `long hours` prevents overflow when `piles.length` is large.",
    timeComplexity: {
      best: "O(n log M)",
      bestReason: "M = max(piles); each of log(M) steps scans n piles.",
      average: "O(n log M)",
      averageReason: "O(log M) binary search iterations × O(n) feasibility check.",
      worst: "O(n log M)",
      worstReason: "Strictly bounded by O(n log M).",
      note: "Far faster than O(n × M) when M is up to 10^9."
    },
    spaceComplexity: {
      value: "O(1)",
      inputSpace: "O(n)",
      auxiliarySpace: "O(1)",
      recursionStack: "O(1)",
      note: "No extra arrays allocated."
    },
    advantages: ["Turns hard optimization problems into simple feasibility checks"],
    limitations: ["Only valid when the feasibility function is monotonic"],
    edgeCases: [
      { case: "Large sum of hours", handling: "Use `long` for `hours` accumulator." }
    ],
    commonMistakes: [
      { mistake: "Setting `low = 0` when dividing by `mid`.", fix: "Speed cannot be 0 (`ArithmeticException: / by zero`). Start `low = 1`." }
    ],
    relatedAlgorithms: ["binary-search", "lower-upper-bound"],
    practiceProblems: [
      { title: "875. Koko Eating Bananas", difficulty: "Medium", link: "https://leetcode.com/problems/koko-eating-bananas/" },
      { title: "1011. Capacity To Ship Packages Within D Days", difficulty: "Medium", link: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/" }
    ]
  },

  "middle-linked-list": {
    id: "middle-linked-list",
    title: "Middle of Linked List (Slow & Fast Pointers)",
    category: "linked-lists",
    categoryTitle: "Linked Lists",
    subcategory: "Techniques",
    slug: "middle-linked-list",
    difficulty: "Easy",
    hasVisualizer: true,
    conceptTags: ["Linked List", "Slow & Fast Pointers", "One Pass", "Java References"],
    shortDescription: "Using two object references (`slow` moving 1 node per step, `fast` moving 2 nodes per step) to locate the middle node of a singly linked list in a single O(n) pass.",
    problemStatement: "Given the `head` reference of a singly linked list, return the middle `ListNode` (if there are two middle nodes, return the second middle node).",
    realWorldApplication: "Splitting a linked list in half for O(n log n) Merge Sort (`Sort List`) and palindrome linked list checks.",
    prerequisites: ["Singly Linked List"],
    stepByStepExplanation: [
      "Initialize `ListNode slow = head` and `ListNode fast = head`.",
      "While `fast != null && fast.next != null`: advance `slow = slow.next` and `fast = fast.next.next`.",
      "When `fast` reaches the end, `slow` is at the exact middle node."
    ],
    pseudocode: `slow = head, fast = head
while fast != null and fast.next != null:
    slow = slow.next
    fast = fast.next.next
return slow`,
    javaImplementation: `public class MiddleLinkedList {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) { this.val = val; }
    }

    public static ListNode findMiddle(ListNode head) {
        ListNode slow = head;
        ListNode fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        return slow;
    }

    public static void main(String[] args) {
        ListNode head = new ListNode(10);
        head.next = new ListNode(20);
        head.next.next = new ListNode(30);
        head.next.next.next = new ListNode(40);
        head.next.next.next.next = new ListNode(50);

        System.out.println("Middle Node Value: " + findMiddle(head).val);
    }
}`,
    sampleInput: "10 -> 20 -> 30 -> 40 -> 50 -> null",
    expectedOutput: "Middle Node Value: 30",
    codeExplanation: "`fast` travels twice as fast as `slow`, so when `fast` covers `n` nodes, `slow` has covered `n/2` nodes.",
    timeComplexity: {
      best: "O(1) for 0 or 1 node",
      bestReason: "Loop condition fails immediately.",
      average: "O(n)",
      averageReason: "Traverses n/2 steps.",
      worst: "O(n)",
      worstReason: "Single pass without needing a separate length-counting pass.",
      note: "Finds middle in 1 pass instead of 2."
    },
    spaceComplexity: {
      value: "O(1)",
      inputSpace: "O(n) linked nodes",
      auxiliarySpace: "O(1) — only two `ListNode` references",
      recursionStack: "O(1)",
      note: "Constant extra memory."
    },
    advantages: ["Single-pass O(1) space"],
    limitations: ["Cannot index arbitrarily like arrays"],
    edgeCases: [
      { case: "Null or 1-node list", handling: "Returns `head` safely." },
      { case: "Even length (e.g. 4 nodes)", handling: "Returns the 3rd node (second middle)." }
    ],
    commonMistakes: [
      { mistake: "Checking only `fast.next != null` without `fast != null`.", fix: "Throws `NullPointerException` when `fast` becomes `null` on even-length lists." }
    ],
    relatedAlgorithms: ["singly-linked-list", "cycle-detection", "linked-list-reversal"],
    practiceProblems: [
      { title: "876. Middle of the Linked List", difficulty: "Easy", link: "https://leetcode.com/problems/middle-of-the-linked-list/" }
    ]
  },

  "recursion-tree": {
    id: "recursion-tree",
    title: "Recursion Tree & Call Stack Execution",
    category: "recursion-backtracking",
    categoryTitle: "Recursion & Backtracking",
    subcategory: "Recursion",
    slug: "recursion-tree",
    difficulty: "Medium",
    hasVisualizer: true,
    conceptTags: ["Recursion Tree", "Call Stack", "Branching Factor"],
    shortDescription: "Visualizing recursive calls as a tree of subproblems and understanding how the JVM Call Stack executes them depth-first, one branch at a time.",
    problemStatement: "Trace the recursion tree of `fib(n)` and see why exponential branching `O(2^n)` occurs when overlapping subproblems are recomputed.",
    realWorldApplication: "Analyzing Divide & Conquer recurrences, backtracking search trees, and identifying overlapping subproblems for Dynamic Programming.",
    prerequisites: ["Recursion Basics"],
    stepByStepExplanation: [
      "Draw each recursive call as a tree node with its arguments.",
      "Trace execution depth-first (left child finishes completely before right child starts).",
      "Count total nodes for time complexity and maximum tree height for stack space."
    ],
    pseudocode: `function fib(n):
    if n <= 1: return n
    return fib(n - 1) + fib(n - 2)`,
    javaImplementation: `public class RecursionTreeTrace {
    public static int fib(int n, int depth) {
        System.out.println("  ".repeat(depth) + "fib(" + n + ")");
        if (n <= 1) return n;
        return fib(n - 1, depth + 1) + fib(n - 2, depth + 1);
    }

    public static void main(String[] args) {
        int res = fib(4, 0);
        System.out.println("Result: " + res);
    }
}`,
    sampleInput: "n = 4",
    expectedOutput: "fib(4)\n  fib(3)\n    fib(2)\n      fib(1)\n      fib(0)\n    fib(1)\n  fib(2)\n    fib(1)\n    fib(0)\nResult: 3",
    codeExplanation: "Indentation shows the live JVM Call Stack depth: `fib(2)` is computed twice, motivating memoization.",
    timeComplexity: {
      best: "O(1) for n <= 1",
      bestReason: "Base case returns immediately.",
      average: "O(2^n)",
      averageReason: "Each call branches into 2 subcalls.",
      worst: "O(2^n)",
      worstReason: "Roughly 2^n nodes in the recursion tree.",
      note: "Tree height is n, so stack space is O(n) while time is O(2^n)."
    },
    spaceComplexity: {
      value: "O(n)",
      inputSpace: "O(1)",
      auxiliarySpace: "O(1) heap",
      recursionStack: "O(n) — maximum depth of the recursion tree",
      note: "Stack frames are popped as branches return, so space is height O(n), not total nodes O(2^n)!"
    },
    advantages: ["Reveals overlapping subproblems visually"],
    limitations: ["Naive branching leads to exponential time"],
    edgeCases: [{ case: "n = 0 or n = 1", handling: "Returns n immediately." }],
    commonMistakes: [
      { mistake: "Confusing total tree nodes (time) with tree height (stack space).", fix: "Time = total nodes O(2^n); Space = max depth O(n)." }
    ],
    relatedAlgorithms: ["recursion-basics", "climbing-stairs", "subsets-power-set"],
    practiceProblems: [
      { title: "509. Fibonacci Number", difficulty: "Easy", link: "https://leetcode.com/problems/fibonacci-number/" }
    ]
  },

  "subsets": {
    id: "subsets",
    title: "Subsets Generation (Power Set)",
    category: "recursion-backtracking",
    categoryTitle: "Recursion & Backtracking",
    subcategory: "Backtracking",
    slug: "subsets",
    difficulty: "Medium",
    hasVisualizer: false,
    conceptTags: ["Backtracking", "Power Set", "Include/Exclude"],
    shortDescription: "Generating all 2^n possible subsets of a distinct integer array by making a binary include-or-exclude decision at every element.",
    problemStatement: "Given an integer array `nums` of unique elements, return all possible subsets (the power set) without duplicates.",
    realWorldApplication: "Feature-flag combinations, knapsack state enumeration, and combinatorial search.",
    prerequisites: ["Recursion Tree / Call Stack Execution"],
    stepByStepExplanation: [
      "At index `i`, record the current subset `path` (every partial path is a valid subset).",
      "Loop `j` from `i` to `n - 1`: add `nums[j]` to `path`, recurse `backtrack(j + 1)`, then remove `nums[j]` (undo choice)."
    ],
    pseudocode: `function backtrack(start, path):
    result.add(copy(path))
    for i = start to n - 1:
        path.add(nums[i])
        backtrack(i + 1, path)
        path.removeLast()`,
    javaImplementation: `import java.util.ArrayList;
import java.util.List;

public class SubsetsPowerSet {
    public static List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        backtrack(nums, 0, new ArrayList<>(), result);
        return result;
    }

    private static void backtrack(int[] nums, int start, List<Integer> path, List<List<Integer>> result) {
        result.add(new ArrayList<>(path)); // Snapshot current subset
        for (int i = start; i < nums.length; i++) {
            path.add(nums[i]);
            backtrack(nums, i + 1, path, result);
            path.remove(path.size() - 1); // Backtrack
        }
    }

    public static void main(String[] args) {
        System.out.println(subsets(new int[]{1, 2, 3}));
    }
}`,
    sampleInput: "nums = [1, 2, 3]",
    expectedOutput: "[[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]",
    codeExplanation: "`new ArrayList<>(path)` creates a copy when adding to `result`, because `path` is mutated in-place during backtracking.",
    timeComplexity: {
      best: "O(n × 2^n)",
      bestReason: "There are 2^n subsets and copying each takes up to O(n).",
      average: "O(n × 2^n)",
      averageReason: "2^n total subsets.",
      worst: "O(n × 2^n)",
      worstReason: "2^n subsets × O(n) copy cost.",
      note: "Optimal since the output itself has 2^n subsets."
    },
    spaceComplexity: {
      value: "O(n) auxiliary (excluding output)",
      inputSpace: "O(n)",
      auxiliarySpace: "O(n) for `path`",
      recursionStack: "O(n) max depth",
      note: "Output list itself holds O(n × 2^n) elements."
    },
    advantages: ["Clean template adaptable to Combinations and Combination Sum"],
    limitations: ["Exponential output size limits n to ~20"],
    edgeCases: [{ case: "Empty array", handling: "Returns `[[]]`." }],
    commonMistakes: [
      { mistake: "Calling `result.add(path)` without copying.", fix: "All entries in `result` would point to the same empty `path`! Always use `new ArrayList<>(path)`." }
    ],
    relatedAlgorithms: ["permutations", "combination-sum", "n-queens"],
    practiceProblems: [
      { title: "78. Subsets", difficulty: "Medium", link: "https://leetcode.com/problems/subsets/" }
    ]
  },

  "divide-and-conquer": {
    id: "divide-and-conquer",
    title: "Divide and Conquer Recurrences",
    category: "recursion-backtracking",
    categoryTitle: "Recursion & Backtracking",
    subcategory: "Recursion",
    slug: "divide-and-conquer",
    difficulty: "Medium",
    hasVisualizer: false,
    conceptTags: ["Divide & Conquer", "Master Theorem", "Fast Power"],
    shortDescription: "Breaking a problem into smaller independent subproblems, solving them recursively, and combining their results—exemplified by O(log n) Binary Exponentiation.",
    problemStatement: "Compute `x^n` (pow(x, n)) in O(log n) multiplications using Divide and Conquer instead of O(n) repeated multiplication.",
    realWorldApplication: "RSA modular exponentiation, Merge Sort, Quick Sort, and Strassen's matrix multiplication.",
    prerequisites: ["Recursion Basics"],
    stepByStepExplanation: [
      "Base case: `x^0 = 1`.",
      "Divide: compute `half = fastPow(x, n / 2)` once.",
      "Combine: if `n` is even return `half * half`; if odd return `half * half * x`."
    ],
    pseudocode: `function fastPow(x, n):
    if n == 0: return 1
    half = fastPow(x, n / 2)
    if n % 2 == 0: return half * half
    return half * half * x`,
    javaImplementation: `public class DivideAndConquerPower {
    public static double myPow(double x, int n) {
        long exp = n;
        if (exp < 0) {
            x = 1.0 / x;
            exp = -exp;
        }
        return fastPow(x, exp);
    }

    private static double fastPow(double x, long n) {
        if (n == 0) return 1.0;
        double half = fastPow(x, n / 2);
        return (n % 2 == 0) ? half * half : half * half * x;
    }

    public static void main(String[] args) {
        System.out.println("2^10 = " + myPow(2.0, 10));
        System.out.println("2^-2 = " + myPow(2.0, -2));
    }
}`,
    sampleInput: "x = 2.0, n = 10 and n = -2",
    expectedOutput: "2^10 = 1024.0\n2^-2 = 0.25",
    codeExplanation: "Promoting `int n` to `long exp` avoids overflow when `n == Integer.MIN_VALUE` (`-2147483648`).",
    timeComplexity: {
      best: "O(1) if n == 0",
      bestReason: "Immediate base case.",
      average: "O(log n)",
      averageReason: "Exponent `n` is halved every recursive call.",
      worst: "O(log n)",
      worstReason: "At most `log2(n)` calls.",
      note: "Recurrence T(n) = T(n/2) + O(1) = O(log n)."
    },
    spaceComplexity: {
      value: "O(log n)",
      inputSpace: "O(1)",
      auxiliarySpace: "O(1) heap",
      recursionStack: "O(log n) call frames",
      note: "Can be made O(1) space using iterative binary exponentiation."
    },
    advantages: ["Reduces O(n) work to O(log n)"],
    limitations: ["Uses O(log n) stack frames if recursive"],
    edgeCases: [{ case: "n = Integer.MIN_VALUE", handling: "Cast to `long` before negating." }],
    commonMistakes: [
      { mistake: "Calling `fastPow(x, n/2) * fastPow(x, n/2)` twice.", fix: "Store `half` in a variable! Calling it twice turns O(log n) back into O(n)." }
    ],
    relatedAlgorithms: ["merge-sort", "binary-search"],
    practiceProblems: [
      { title: "50. Pow(x, n)", difficulty: "Medium", link: "https://leetcode.com/problems/powx-n/" }
    ]
  },

  "combination-sum": {
    id: "combination-sum",
    title: "Combination Sum",
    category: "recursion-backtracking",
    categoryTitle: "Recursion & Backtracking",
    subcategory: "Backtracking",
    slug: "combination-sum",
    difficulty: "Medium",
    hasVisualizer: false,
    conceptTags: ["Backtracking", "Pruning", "Unbounded Choice"],
    shortDescription: "Finding all unique combinations of candidates that sum to a target by exploring choices recursively, allowing reuse of the same candidate and pruning when remaining sum < 0.",
    problemStatement: "Given an array of distinct positive integers `candidates` and a `target`, return all unique combinations where chosen numbers sum to `target` (each number may be chosen unlimited times).",
    realWorldApplication: "Coin change combinations, resource allocation under budget constraints.",
    prerequisites: ["Subsets Generation (Power Set)"],
    stepByStepExplanation: [
      "Sort `candidates` (optional, enables early break pruning when `candidates[i] > remain`).",
      "If `remain == 0`, add a copy of `path` to `result`.",
      "Loop `i` from `start` to `n - 1`: if `candidates[i] > remain`, break; otherwise pick `candidates[i]`, recurse with `i` (allowing reuse) and `remain - candidates[i]`, then pop."
    ],
    pseudocode: `function backtrack(start, remain, path):
    if remain == 0: result.add(copy(path)); return
    for i = start to n - 1:
        if candidates[i] > remain: break
        path.add(candidates[i])
        backtrack(i, remain - candidates[i], path)
        path.removeLast()`,
    javaImplementation: `import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class CombinationSum {
    public static List<List<Integer>> combinationSum(int[] candidates, int target) {
        Arrays.sort(candidates);
        List<List<Integer>> result = new ArrayList<>();
        backtrack(candidates, 0, target, new ArrayList<>(), result);
        return result;
    }

    private static void backtrack(int[] nums, int start, int remain, List<Integer> path, List<List<Integer>> res) {
        if (remain == 0) {
            res.add(new ArrayList<>(path));
            return;
        }
        for (int i = start; i < nums.length; i++) {
            if (nums[i] > remain) break; // Prune impossible branches
            path.add(nums[i]);
            backtrack(nums, i, remain - nums[i], path, res); // Pass i (not i+1) to allow reuse
            path.remove(path.size() - 1);
        }
    }

    public static void main(String[] args) {
        System.out.println(combinationSum(new int[]{2, 3, 6, 7}, 7));
    }
}`,
    sampleInput: "candidates = [2, 3, 6, 7], target = 7",
    expectedOutput: "[[2, 2, 3], [7]]",
    codeExplanation: "Passing `start = i` (not `0`) prevents duplicate permutations like `[2, 3, 2]` and `[3, 2, 2]`, while still allowing `nums[i]` to be reused.",
    timeComplexity: {
      best: "O(1) if smallest candidate > target",
      bestReason: "Pruned immediately.",
      average: "O(N^(T/M))",
      averageReason: "Exponential in target T divided by minimum candidate M.",
      worst: "O(N^(T/M + 1))",
      worstReason: "Max recursion depth is T/M.",
      note: "Sorting + early `break` prunes dead branches."
    },
    spaceComplexity: {
      value: "O(T/M)",
      inputSpace: "O(N)",
      auxiliarySpace: "O(T/M) for `path`",
      recursionStack: "O(T/M) max depth",
      note: "Excludes output storage."
    },
    advantages: ["Avoids duplicate combinations via `start` index"],
    limitations: ["Exponential search space for large targets"],
    edgeCases: [{ case: "No combination sums to target", handling: "Returns `[]`." }],
    commonMistakes: [
      { mistake: "Looping from `0` instead of `start`.", fix: "Looping from `0` generates duplicate permutations `[2,2,3]` and `[2,3,2]`." }
    ],
    relatedAlgorithms: ["subsets-power-set", "permutations", "coin-change"],
    practiceProblems: [
      { title: "39. Combination Sum", difficulty: "Medium", link: "https://leetcode.com/problems/combination-sum/" },
      { title: "40. Combination Sum II", difficulty: "Medium", link: "https://leetcode.com/problems/combination-sum-ii/" }
    ]
  },

  "fibonacci-dp": {
    id: "fibonacci-dp",
    title: "Fibonacci DP (Memoization vs Tabulation)",
    category: "dynamic-programming",
    categoryTitle: "Dynamic Programming",
    subcategory: "1D DP",
    slug: "fibonacci-dp",
    difficulty: "Easy",
    hasVisualizer: false,
    conceptTags: ["Dynamic Programming", "Memoization", "Tabulation", "Space Optimization"],
    shortDescription: "Transforming O(2^n) recursive Fibonacci into O(n) time using Top-Down Memoization (caching) and Bottom-Up Tabulation (iterative DP table), and finally O(1) space.",
    problemStatement: "Compute the n-th Fibonacci number `F(n)` where `F(0)=0, F(1)=1, F(n)=F(n-1)+F(n-2)` efficiently in O(n) time.",
    realWorldApplication: "Core pattern behind Climbing Stairs, House Robber, and all 1D Dynamic Programming problems.",
    prerequisites: ["Recursion Tree / Call Stack Execution"],
    stepByStepExplanation: [
      "Top-Down Memoization: keep a `memo[n+1]` array initialized to `-1`; before computing `fib(n)`, return `memo[n]` if cached.",
      "Bottom-Up Tabulation: fill `dp[0] = 0, dp[1] = 1`, then `dp[i] = dp[i-1] + dp[i-2]` for `i = 2..n`.",
      "Space Optimization: keep only `prev2` and `prev1` variables in O(1) space."
    ],
    pseudocode: `// Bottom-Up O(1) Space
if n <= 1: return n
prev2 = 0, prev1 = 1
for i = 2 to n:
    curr = prev1 + prev2
    prev2 = prev1
    prev1 = curr
return prev1`,
    javaImplementation: `import java.util.Arrays;

public class FibonacciDP {
    // 1. Top-Down Memoization: O(n) time, O(n) space
    public static int fibMemo(int n, int[] memo) {
        if (n <= 1) return n;
        if (memo[n] != -1) return memo[n];
        return memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
    }

    // 2. Bottom-Up Space-Optimized Tabulation: O(n) time, O(1) space
    public static int fibOptimal(int n) {
        if (n <= 1) return n;
        int prev2 = 0, prev1 = 1;
        for (int i = 2; i <= n; i++) {
            int curr = prev1 + prev2;
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }

    public static void main(String[] args) {
        int n = 10;
        int[] memo = new int[n + 1];
        Arrays.fill(memo, -1);
        System.out.println("Memoization F(10): " + fibMemo(n, memo));
        System.out.println("Optimal O(1) F(10): " + fibOptimal(n));
    }
}`,
    sampleInput: "n = 10",
    expectedOutput: "Memoization F(10): 55\nOptimal O(1) F(10): 55",
    codeExplanation: "Each state `0..n` is computed at most once, reducing O(2^n) exponential work to O(n) linear time.",
    timeComplexity: {
      best: "O(1) for n <= 1",
      bestReason: "Base case.",
      average: "O(n)",
      averageReason: "Computes each state `2..n` once.",
      worst: "O(n)",
      worstReason: "Linear number of additions.",
      note: "Eliminates redundant overlapping subproblems."
    },
    spaceComplexity: {
      value: "O(1) optimal (vs O(n) memo)",
      inputSpace: "O(1)",
      auxiliarySpace: "O(1) for `fibOptimal`; O(n) `memo` array for `fibMemo`",
      recursionStack: "O(1) for `fibOptimal`; O(n) for `fibMemo`",
      note: "Bottom-up rolling variables remove both the DP array and recursion stack."
    },
    advantages: ["Exponential O(2^n) -> Linear O(n) speedup"],
    limitations: ["Use `long` or `BigInteger` for n > 46 to avoid 32-bit int overflow"],
    edgeCases: [{ case: "n = 0", handling: "Returns 0 immediately." }],
    commonMistakes: [
      { mistake: "Not checking `n <= 1` before creating `dp[1]`.", fix: "Accessing `dp[1]` when `n == 0` throws `ArrayIndexOutOfBoundsException`." }
    ],
    relatedAlgorithms: ["climbing-stairs", "recursion-tree", "knapsack-01"],
    practiceProblems: [
      { title: "509. Fibonacci Number", difficulty: "Easy", link: "https://leetcode.com/problems/fibonacci-number/" },
      { title: "70. Climbing Stairs", difficulty: "Easy", link: "https://leetcode.com/problems/climbing-stairs/" }
    ]
  }
};
