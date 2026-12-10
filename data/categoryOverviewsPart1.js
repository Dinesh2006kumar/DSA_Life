export const CATEGORY_OVERVIEWS_PART1 = {
  foundations: {
    coreConcepts: [
      { title: "Operation Counting", detail: "Measure primitive operations (comparisons, reads, writes) as a function of input size n rather than wall-clock milliseconds." },
      { title: "Best, Average & Worst Case", detail: "Describe how ONE algorithm behaves across different input arrangements for a fixed size n." },
      { title: "Input vs. Auxiliary Space", detail: "Distinguish memory already occupied by the input from extra heap allocations and recursion stack frames." },
      { title: "Asymptotic Bounds (O, Ω, Θ)", detail: "Drop constant factors and lower-order terms to compare growth curves as n becomes large." }
    ],
    howItWorks: {
      explanation: "Before coding, count how many times the innermost loop executes relative to n. Sequential loops add (`O(n + n) = O(n)`), while nested loops multiply (`O(n * n) = O(n²)`).",
      exampleTitle: "Sequential O(n) vs. Nested O(n²)",
      code: `// Sequential loops -> O(n)
for (int i = 0; i < n; i++) sum += arr[i];
for (int i = 0; i < n; i++) max = Math.max(max, arr[i]);

// Nested dependent loops -> n*(n-1)/2 -> O(n^2)
for (int i = 0; i < n; i++) {
    for (int j = i + 1; j < n; j++) count++;
}`
    },
    complexityTable: [
      { operation: "Constant O(1)", time: "O(1)", space: "O(1)", note: "Array index lookup arr[i], arithmetic, hash bucket probe." },
      { operation: "Logarithmic O(log n)", time: "O(log n)", space: "O(1)", note: "Binary Search halves the search space each step." },
      { operation: "Linear O(n)", time: "O(n)", space: "O(1)/O(n)", note: "Single pass over n elements." },
      { operation: "Linearithmic O(n log n)", time: "O(n log n)", space: "O(n)/O(log n)", note: "Merge Sort, Quick Sort average, Heap Sort." },
      { operation: "Quadratic O(n²)", time: "O(n²)", space: "O(1)", note: "All-pairs nested loops (typically times out for n > 10^4)." }
    ],
    commonMistakes: [
      { mistake: "Comparing different algorithms as 'best/average/worst case'.", fix: "Best, average, and worst cases always describe the SAME algorithm under different input arrangements." },
      { mistake: "Ignoring hidden O(n) calls inside a loop (such as `String += ch` or `list.contains()`).", fix: "Multiply the loop iterations by the worst-case cost of every operation inside it." }
    ]
  },

  arrays: {
    coreConcepts: [
      { title: "Contiguous Memory & 0-Based Indexing", detail: "Elements sit side-by-side in memory, giving O(1) random access via `base + i × elementSize`." },
      { title: "Fixed int[] vs. Dynamic ArrayList", detail: "Primitive `int[]` has fixed capacity and zero boxing overhead; `ArrayList<Integer>` resizes automatically (amortized O(1) append)." },
      { title: "In-Place O(1) Space Mutations", detail: "Two Pointers and Dutch National Flag rearrange elements directly inside the input array without O(n) copies." },
      { title: "Eliminating O(n²) Nested Loops", detail: "Prefix Sum answers range queries in O(1); Sliding Window tracks contiguous subarrays in O(n)." }
    ],
    howItWorks: {
      explanation: "Because any index `arr[i]` is reachable in O(1), algorithms can maintain two moving indices (`left` and `right`) or a cumulative `pref` array to process subarrays in a single linear pass.",
      exampleTitle: "1D Prefix Sum Range Query in O(1)",
      code: `int[] pref = new int[nums.length + 1];
for (int i = 0; i < nums.length; i++) {
    pref[i + 1] = pref[i] + nums[i];
}
int rangeSum = pref[right + 1] - pref[left]; // O(1) query`
    },
    complexityTable: [
      { operation: "Access / Update arr[i]", time: "O(1)", space: "O(1)", note: "Direct memory offset." },
      { operation: "Append at end (with capacity)", time: "O(1)", space: "O(1)", note: "Amortized O(1) in ArrayList." },
      { operation: "Insert / Delete at front or middle", time: "O(n)", space: "O(1)", note: "Shifts remaining elements to stay contiguous." },
      { operation: "Two Pointers / Sliding Window", time: "O(n)", space: "O(1)", note: "Each pointer moves forward at most n times." }
    ],
    commonMistakes: [
      { mistake: "Accessing `arr[arr.length]`.", fix: "Valid indices are strictly `0` to `arr.length - 1`." },
      { mistake: "Initializing `max = 0` before scanning an array.", fix: "Fails when all elements are negative; initialize to `nums[0]` or `Integer.MIN_VALUE`." }
    ]
  },

  searching: {
    coreConcepts: [
      { title: "Monotonicity Requirement", detail: "Binary Search works whenever a sorted order or monotonic `false...true` predicate lets us discard half the search space." },
      { title: "Overflow-Safe Midpoint", detail: "Always compute `low + (high - low) / 2` to prevent 32-bit signed integer overflow." },
      { title: "Lower Bound vs. Upper Bound", detail: "Lower Bound finds the first index `>= target`; Upper Bound finds the first index `> target` to handle duplicates." },
      { title: "Binary Search on Answer", detail: "Search `[minAns, maxAns]` using an O(n) feasibility check when asked for minimum maximum or maximum minimum." }
    ],
    howItWorks: {
      explanation: "Maintain a closed interval `[low, high]`. Compare `nums[mid]` with `target`: if equal, return `mid`; if smaller, discard `[low..mid]` (`low = mid + 1`); if larger, discard `[mid..high]` (`high = mid - 1`).",
      exampleTitle: "Iterative Binary Search",
      code: `int low = 0, high = nums.length - 1;
while (low <= high) {
    int mid = low + (high - low) / 2;
    if (nums[mid] == target) return mid;
    if (nums[mid] < target) low = mid + 1;
    else high = mid - 1;
}
return -1;`
    },
    complexityTable: [
      { operation: "Linear Search (Unsorted)", time: "O(n)", space: "O(1)", note: "Best O(1) at index 0, Worst O(n) at end or absent." },
      { operation: "Binary Search (Sorted)", time: "O(log n)", space: "O(1)", note: "Iterative uses O(1) space; recursive uses O(log n) stack." },
      { operation: "Lower / Upper Bound", time: "O(log n)", space: "O(1)", note: "Guaranteed O(log n) even with all duplicate elements." },
      { operation: "Binary Search on Answer", time: "O(n log M)", space: "O(1)", note: "M = size of answer range; n = feasibility check cost." }
    ],
    commonMistakes: [
      { mistake: "Using `while (low < high)` with `high = mid - 1`.", fix: "Skips checking when `low == high`; use `while (low <= high)` for standard closed-interval search." },
      { mistake: "Running Binary Search on an unsorted array.", fix: "Always verify sortedness or monotonicity first." }
    ]
  },

  sorting: {
    coreConcepts: [
      { title: "Stability", detail: "A stable sort (Insertion, Merge) preserves the relative order of equal keys; unstable sorts (Quick, Heap, Selection) may reorder them." },
      { title: "In-Place vs. Auxiliary Buffer", detail: "Quick Sort and Heap Sort sort in O(1) extra array space, whereas Merge Sort requires an O(n) temporary buffer." },
      { title: "Worst-Case vs. Average-Case", detail: "Merge Sort and Heap Sort guarantee O(n log n) worst-case; Lomuto Quick Sort averages O(n log n) but can hit O(n²) and O(n) stack." },
      { title: "Adaptive Sorting", detail: "Insertion Sort runs in O(n) on nearly sorted data and has tiny constant factors for small subarrays." }
    ],
    howItWorks: {
      explanation: "Efficient O(n log n) sorts avoid comparing every pair by splitting the problem into `log2(n)` levels—either dividing into halves and merging (Merge Sort) or partitioning around a pivot (Quick Sort).",
      exampleTitle: "Merge Step (Two-Pointer Combine)",
      code: `while (i <= mid && j <= high) {
    if (temp[i] <= temp[j]) nums[k++] = temp[i++]; // <= keeps stability
    else nums[k++] = temp[j++];
}
while (i <= mid) nums[k++] = temp[i++];`
    },
    complexityTable: [
      { operation: "Bubble / Selection / Insertion", time: "O(n²)", space: "O(1)", note: "Insertion & Bubble (with swap flag) achieve O(n) best case on sorted input." },
      { operation: "Merge Sort", time: "O(n log n)", space: "O(n)", note: "Guaranteed O(n log n), stable, O(n) buffer + O(log n) stack." },
      { operation: "Quick Sort (Lomuto)", time: "O(n log n) avg / O(n²) worst", space: "O(log n) avg / O(n) worst stack", note: "In-place O(1) heap space; cache-friendly." },
      { operation: "Heap Sort", time: "O(n log n)", space: "O(1)", note: "Guaranteed O(n log n) and O(1) auxiliary space, unstable." }
    ],
    commonMistakes: [
      { mistake: "Assuming Quick Sort always uses O(log n) space.", fix: "Unbalanced partitions on sorted input with last-element pivot create O(n) recursion stack depth." },
      { mistake: "Using `<` instead of `<=` in Merge Sort.", fix: "Breaks stability when equal elements appear in both halves." }
    ]
  },

  strings: {
    coreConcepts: [
      { title: "Immutability & StringBuilder", detail: "Java `String` objects are immutable; concatenating in a loop (`s += c`) is O(n²). Use `StringBuilder` for O(n) construction." },
      { title: "ASCII Frequency Arrays", detail: "`int[26]` (for `'a'..'z'`) or `int[128]` (for ASCII) tracks character counts in O(1) space." },
      { title: "Two Pointers on Strings", detail: "Check palindromes and reverse characters in O(n) time from both ends." },
      { title: "Linear Pattern Matching (KMP / Rabin-Karp)", detail: "Avoid O(n × m) backtracking by precomputing the LPS prefix table or rolling hashes." }
    ],
    howItWorks: {
      explanation: "Because `charAt(i)` runs in O(1), most string problems convert characters into array indices (`ch - 'a'`) or build modified strings via `StringBuilder`.",
      exampleTitle: "O(n) Character Frequency Anagram Check",
      code: `int[] freq = new int[26];
for (int i = 0; i < s.length(); i++) {
    freq[s.charAt(i) - 'a']++;
    freq[t.charAt(i) - 'a']--;
}
for (int c : freq) if (c != 0) return false;`
    },
    complexityTable: [
      { operation: "charAt(i) / length()", time: "O(1)", space: "O(1)", note: "Backed by internal char/byte array." },
      { operation: "StringBuilder append (n chars)", time: "O(n)", space: "O(n)", note: "Amortized O(1) per append vs O(n²) with `+`." },
      { operation: "Palindrome / Anagram Check", time: "O(n)", space: "O(1)", note: "Two pointers or fixed `int[26]` array." },
      { operation: "KMP Pattern Matching", time: "O(n + m)", space: "O(m)", note: "LPS table of pattern length m." }
    ],
    commonMistakes: [
      { mistake: "Comparing strings with `==` instead of `.equals()`.", fix: "`==` compares object references in Java; always use `.equals()` for content equality." },
      { mistake: "Concatenating `String` inside a `for` loop.", fix: "Use `StringBuilder` to avoid creating n intermediate String objects." }
    ]
  },

  "linked-lists": {
    coreConcepts: [
      { title: "Java Object References (`node.next`)", detail: "Nodes live anywhere on the JVM heap and connect via object references rather than contiguous array indices." },
      { title: "Dummy Sentinel Node", detail: "Prepending a `dummy` node before `head` eliminates special-case `head == null` or head-replacement branches." },
      { title: "Slow & Fast References", detail: "Advancing `slow` by 1 and `fast` by 2 finds the middle node and detects cycles in a single O(n) pass and O(1) space." },
      { title: "In-Place Reference Reversal", detail: "Three references (`prev`, `curr`, `nextTemp`) reverse links without allocating new nodes." }
    ],
    howItWorks: {
      explanation: "Before overwriting `curr.next`, always save `ListNode nextTemp = curr.next` so you don't lose the rest of the chain.",
      exampleTitle: "Iterative Linked List Reversal",
      code: `ListNode prev = null, curr = head;
while (curr != null) {
    ListNode nextTemp = curr.next;
    curr.next = prev;
    prev = curr;
    curr = nextTemp;
}
return prev;`
    },
    complexityTable: [
      { operation: "Access k-th node", time: "O(n)", space: "O(1)", note: "No random access; must walk from `head`." },
      { operation: "Insert / Delete at head", time: "O(1)", space: "O(1)", note: "Update `head` reference directly." },
      { operation: "Insert / Delete given node (Doubly)", time: "O(1)", space: "O(1)", note: "Uses `prev` and `next` references." },
      { operation: "Reversal / Middle / Cycle Detection", time: "O(n)", space: "O(1)", note: "Single pass with constant references." }
    ],
    commonMistakes: [
      { mistake: "Checking `fast.next != null` without `fast != null` first.", fix: "Throws `NullPointerException` when `fast` lands on `null` on even-length lists." },
      { mistake: "Losing the rest of the list by reassigning `curr.next` before saving `curr.next`.", fix: "Always store `nextTemp = curr.next` first." }
    ]
  },

  stacks: {
    coreConcepts: [
      { title: "LIFO (Last-In, First-Out)", detail: "The most recently pushed item is always the first one popped, ideal for nested scopes and undo history." },
      { title: "ArrayDeque over Legacy Stack", detail: "In Java, `Deque<Integer> stack = new ArrayDeque<>()` is faster than `java.util.Stack` (which is synchronized)." },
      { title: "Delimiter & Expression Matching", detail: "Push opening brackets and match/pop on closing brackets in O(n)." },
      { title: "Monotonic Stack (Indices)", detail: "Keep indices in increasing/decreasing order to answer Next Greater / Smaller queries in amortized O(n)." }
    ],
    howItWorks: {
      explanation: "A monotonic decreasing stack stores indices waiting for a larger value. When a larger element arrives, it pops and resolves all smaller waiting indices at once.",
      exampleTitle: "Next Greater / Daily Temperatures Pattern",
      code: `Deque<Integer> stack = new ArrayDeque<>();
for (int i = 0; i < nums.length; i++) {
    while (!stack.isEmpty() && nums[i] > nums[stack.peek()]) {
        int prevIdx = stack.pop();
        ans[prevIdx] = i - prevIdx;
    }
    stack.push(i);
}`
    },
    complexityTable: [
      { operation: "push / pop / peek", time: "O(1)", space: "O(1)", note: "Amortized O(1) on ArrayDeque." },
      { operation: "Balanced Parentheses", time: "O(n)", space: "O(n)", note: "Worst case: all opening brackets." },
      { operation: "Monotonic Stack Sweep", time: "O(n)", space: "O(n)", note: "Each index pushed once and popped at most once." }
    ],
    commonMistakes: [
      { mistake: "Calling `pop()` or `peek()` without checking `isEmpty()`.", fix: "Always guard `!stack.isEmpty()` before reading or popping." },
      { mistake: "Pushing values instead of indices in Monotonic Stack.", fix: "Storing indices lets you compute distances (`i - prevIdx`) and still read `nums[idx]`." }
    ]
  },

  queues: {
    coreConcepts: [
      { title: "FIFO (First-In, First-Out)", detail: "Elements leave in the exact order they arrived—essential for BFS and level-order traversal." },
      { title: "Circular Ring Buffer", detail: "Using `(index + 1) % capacity` wraps `front` and `rear` around a fixed array in O(1) without shifting." },
      { title: "Double-Ended Queue (Deque)", detail: "Supports O(1) insertion and removal at both front and back." },
      { title: "Monotonic Deque", detail: "Maintains window extrema (Sliding Window Maximum) in O(n) total time." }
    ],
    howItWorks: {
      explanation: "In Java, `Queue<Integer> q = new ArrayDeque<>()` uses `offer()` to enqueue at the rear and `poll()` to dequeue from the front in O(1).",
      exampleTitle: "Circular Queue Enqueue Index",
      code: `if (size == capacity) return false; // Queue full
rear = (rear + 1) % capacity;
arr[rear] = value;
size++;`
    },
    complexityTable: [
      { operation: "offer (enqueue) / poll (dequeue) / peek", time: "O(1)", space: "O(1)", note: "Zero element shifting with ArrayDeque or circular array." },
      { operation: "Deque addFirst / addLast / pollFirst / pollLast", time: "O(1)", space: "O(1)", note: "Amortized O(1) on ArrayDeque." },
      { operation: "Monotonic Deque Window Max", time: "O(n)", space: "O(k)", note: "Each index enters and leaves deque at most once." }
    ],
    commonMistakes: [
      { mistake: "Using an array queue without wraparound modulo.", fix: "Without `(rear + 1) % capacity`, repeated enqueue/dequeue wastes front slots." },
      { mistake: "Using `LinkedList` instead of `ArrayDeque` for standard BFS queues.", fix: "`ArrayDeque` has better cache locality and lower per-node allocation overhead." }
    ]
  },

  hashing: {
    coreConcepts: [
      { title: "Hash Function & Buckets", detail: "Maps keys to array bucket indices so lookups average O(1) time." },
      { title: "Collision Handling", detail: "Separate Chaining (linked list/balanced tree per bucket in Java `HashMap`) vs. Open Addressing (probing)." },
      { title: "Complement Lookup (Two Sum)", detail: "Store seen values in a `HashMap` to check `target - x` in O(1) instead of O(n) scanning." },
      { title: "Prefix Sum + HashMap", detail: "Count subarrays summing to K in O(n) by storing prefix sum frequencies." }
    ],
    howItWorks: {
      explanation: "Instead of searching previously visited elements linearly, store each element in a `HashMap` or `HashSet` and query its complement in O(1) average time.",
      exampleTitle: "O(n) HashMap Complement Lookup",
      code: `Map<Integer, Integer> seen = new HashMap<>();
for (int i = 0; i < nums.length; i++) {
    int need = target - nums[i];
    if (seen.containsKey(need)) return new int[]{seen.get(need), i};
    seen.put(nums[i], i);
}`
    },
    complexityTable: [
      { operation: "HashMap put / get / containsKey", time: "O(1) avg / O(n) worst", space: "O(n)", note: "Java 8+ converts large bucket chains to red-black trees (O(log n) worst)." },
      { operation: "Two Sum / Frequency Map", time: "O(n)", space: "O(n)", note: "Trades O(n) space to eliminate O(n²) pair loops." },
      { operation: "Subarray Sum Equals K", time: "O(n)", space: "O(n)", note: "Prefix sum + frequency map." }
    ],
    commonMistakes: [
      { mistake: "Forgetting `map.put(0, 1)` in Subarray Sum Equals K.", fix: "Without `0 -> 1`, subarrays starting at index 0 with sum `k` are missed." },
      { mistake: "Assuming `HashMap` preserves insertion order.", fix: "`HashMap` is unordered; use `LinkedHashMap` for insertion order or `TreeMap` for sorted keys." }
    ]
  }
};
