// Intermediate-level Java lessons for Heaps, Tries, and Bit Manipulation

export const ADVANCED_STRUCTURES_IMPL = {
  // ==========================================
  // HEAPS (PRIORITY QUEUES)
  // ==========================================
  "heap-basics": {
    id: "heap-basics",
    title: "Min-Heap & Max-Heap Mechanics",
    category: "heaps",
    categoryTitle: "Heaps",
    subcategory: "Heap Fundamentals",
    slug: "heap-basics",
    difficulty: "Medium",
    hasVisualizer: false,
    conceptTags: ["Binary Heap", "Min-Heap", "Max-Heap", "PriorityQueue", "Heapify"],
    shortDescription: "A complete binary tree stored compactly in an array where every parent is <= its children (Min-Heap) or >= its children (Max-Heap), giving O(1) access to the extreme element and O(log n) insert/poll.",
    problemStatement: "Implement a Min-Heap from scratch using an array (`siftUp` on insert, `siftDown` on extractMin) and compare it with Java's `PriorityQueue<Integer>`.",
    realWorldApplication: "OS task scheduling, Dijkstra's shortest path, event-driven simulation timers, and streaming median tracking.",
    prerequisites: ["Arrays", "Trees"],
    whyNeeded: {
      problem: "Keeping a sorted array costs O(n) per insertion, while an unsorted array costs O(n) to find the minimum.",
      whyIntroduced: "A Binary Heap maintains partial order (parent vs children only) in O(log n) per insert/extract while keeping the minimum/maximum at index 0.",
      whenToUse: "Whenever you repeatedly need the smallest or largest element from a changing collection.",
      alternatives: "TreeSet / balanced BST (O(log n) for all operations, supports arbitrary search/range queries, higher memory overhead)."
    },
    intuition: {
      analogy: "Think of a corporate hierarchy where every manager earns at least as much as their direct reports (Max-Heap). You don't need to sort all employees by salary to know the CEO at the top earns the most!",
      keyInsight: "Because a heap is a *complete* binary tree, it needs zero `Node` pointers: for index `i`, `parent = (i - 1) / 2`, `left = 2 * i + 1`, `right = 2 * i + 2`."
    },
    dryRun: {
      input: "Insert 30, 10, 20, 5 into Min-Heap, then extractMin()",
      steps: [
        { step: "Insert 30, 10", state: "[30] -> [30, 10] -> siftUp(1): [10, 30]", note: "10 < 30, swap with parent at index 0." },
        { step: "Insert 20, 5", state: "[10, 30, 20] -> [10, 30, 20, 5] -> siftUp(3)->siftUp(1): [5, 10, 20, 30]", note: "5 bubbles up to root." },
        { step: "extractMin()", state: "Pop 5, move 30 to root: [30, 10, 20] -> siftDown(0): [10, 30, 20]", note: "Swap 30 with smaller child 10." }
      ],
      finalOutput: "Extracted: 5 | Remaining Min-Heap: [10, 30, 20]"
    },
    stepByStepExplanation: [
      "Insert (`offer`): append new value at the end of the array and `siftUp` while smaller than parent `(i - 1) / 2`.",
      "Extract Min (`poll`): save `heap[0]`, move the last element to `heap[0]`, shrink size, and `siftDown` by swapping with the smaller child until heap property holds.",
      "Build Heap in-place: run `siftDown` from `(n / 2) - 1` down to `0` in O(n) total time."
    ],
    pseudocode: `function insert(val):
    heap.add(val)
    i = heap.size - 1
    while i > 0 and heap[i] < heap[(i - 1) / 2]:
        swap(heap[i], heap[(i - 1) / 2])
        i = (i - 1) / 2`,
    javaImplementation: `import java.util.*;

public class HeapBasics {
    static class MinHeap {
        private final List<Integer> heap = new ArrayList<>();

        public void offer(int val) {
            heap.add(val);
            siftUp(heap.size() - 1);
        }

        public int poll() {
            if (heap.isEmpty()) throw new NoSuchElementException("Heap is empty");
            int min = heap.get(0);
            int last = heap.remove(heap.size() - 1);
            if (!heap.isEmpty()) {
                heap.set(0, last);
                siftDown(0);
            }
            return min;
        }

        public int peek() {
            if (heap.isEmpty()) throw new NoSuchElementException("Heap is empty");
            return heap.get(0);
        }

        private void siftUp(int i) {
            while (i > 0) {
                int parent = (i - 1) / 2;
                if (heap.get(i) < heap.get(parent)) {
                    Collections.swap(heap, i, parent);
                    i = parent;
                } else break;
            }
        }

        private void siftDown(int i) {
            int n = heap.size();
            while (2 * i + 1 < n) {
                int left = 2 * i + 1, right = 2 * i + 2;
                int smallest = left;
                if (right < n && heap.get(right) < heap.get(left)) {
                    smallest = right;
                }
                if (heap.get(i) <= heap.get(smallest)) break;
                Collections.swap(heap, i, smallest);
                i = smallest;
            }
        }
    }

    public static void main(String[] args) {
        MinHeap minHeap = new MinHeap();
        for (int x : new int[]{30, 10, 20, 5}) minHeap.offer(x);
        System.out.println("Peek Min: " + minHeap.peek());
        System.out.println("Poll Min: " + minHeap.poll());
        System.out.println("Next Min: " + minHeap.peek());

        // Java built-in Max-Heap
        PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
        maxHeap.offer(30); maxHeap.offer(10); maxHeap.offer(20);
        System.out.println("Java Max-Heap Peek: " + maxHeap.peek());
    }
}`,
    sampleInput: "Insert [30, 10, 20, 5] into MinHeap",
    expectedOutput: "Peek Min: 5\nPoll Min: 5\nNext Min: 10\nJava Max-Heap Peek: 30",
    codeExplanation: "`siftUp` restores order bottom-up on insertion; `siftDown` restores order top-down on extraction. Java's `PriorityQueue` is a Min-Heap by default; pass `Collections.reverseOrder()` or `(a, b) -> Integer.compare(b, a)` for a Max-Heap.",
    timeComplexity: {
      best: "O(1) peek / O(1) insert if >= parent",
      bestReason: "Root is always at index 0.",
      average: "O(log n) insert & poll",
      averageReason: "Complete binary tree height is floor(log2(n)).",
      worst: "O(log n) insert & poll | O(n) buildHeap",
      worstReason: "At most tree height swaps.",
      note: "Building a heap from an existing array via bottom-up `siftDown` takes O(n), not O(n log n)."
    },
    spaceComplexity: {
      value: "O(n)",
      inputSpace: "O(n)",
      auxiliarySpace: "O(n) for the backing array/list",
      recursionStack: "O(1) iterative siftUp/siftDown",
      note: "Zero child-pointer overhead compared to linked tree nodes."
    },
    advantages: ["O(1) min/max peek, O(log n) updates, cache-friendly array layout"],
    limitations: ["Searching for an arbitrary element takes O(n)"],
    edgeCases: [{ case: "Empty heap `poll()`/`peek()`", handling: "Throw `NoSuchElementException` or check `isEmpty()`." }],
    commonMistakes: [
      { mistake: "Using `(b - a)` as a PriorityQueue comparator.", fix: "Subtraction can overflow for extreme `int` values! Always use `Integer.compare(b, a)`." }
    ],
    relatedAlgorithms: ["top-k-elements", "merge-k-sorted", "heap-sort"],
    practiceProblems: [
      { title: "703. Kth Largest Element in a Stream", difficulty: "Easy", link: "https://leetcode.com/problems/kth-largest-element-in-a-stream/" },
      { title: "1046. Last Stone Weight", difficulty: "Easy", link: "https://leetcode.com/problems/last-stone-weight/" }
    ]
  },

  "top-k-elements": {
    id: "top-k-elements",
    title: "Top K Elements Pattern (Min-Heap)",
    category: "heaps",
    categoryTitle: "Heaps",
    subcategory: "Interview Patterns",
    slug: "top-k-elements",
    difficulty: "Medium",
    hasVisualizer: false,
    conceptTags: ["Min-Heap", "Top K", "O(n log k)", "PriorityQueue"],
    shortDescription: "Finding the K largest (or most frequent) elements in O(n log k) time and O(k) space by maintaining a Min-Heap capped at size K.",
    problemStatement: "Given an integer array `nums` and an integer `k`, return the `k`-th largest element in the array without sorting the entire array.",
    realWorldApplication: "Trending hashtags, top-K leaderboard queries, and anomaly detection in streaming telemetry.",
    prerequisites: ["Min-Heap & Max-Heap Mechanics"],
    stepByStepExplanation: [
      "Create a Min-Heap `PriorityQueue<Integer>`.",
      "For each number `x` in `nums`: `minHeap.offer(x)`.",
      "If `minHeap.size() > k`, `minHeap.poll()` (evict the smallest—it cannot be in the top K!).",
      "At the end, `minHeap.peek()` is the K-th largest element."
    ],
    pseudocode: `minHeap = new MinHeap()
for x in nums:
    minHeap.offer(x)
    if minHeap.size() > k:
        minHeap.poll()
return minHeap.peek()`,
    javaImplementation: `import java.util.PriorityQueue;

public class TopKElements {
    public static int findKthLargest(int[] nums, int k) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        for (int num : nums) {
            minHeap.offer(num);
            if (minHeap.size() > k) {
                minHeap.poll(); // Remove smallest of the k+1 candidates
            }
        }
        return minHeap.peek();
    }

    public static void main(String[] args) {
        int[] nums = {3, 2, 1, 5, 6, 4};
        System.out.println("2nd Largest: " + findKthLargest(nums, 2));
    }
}`,
    sampleInput: "nums = [3, 2, 1, 5, 6, 4], k = 2",
    expectedOutput: "2nd Largest: 5",
    codeExplanation: "Counterintuitively, finding the **K largest** uses a **Min-Heap** of size K: the root is the smallest of the top K, so any new element larger than it evicts the root.",
    timeComplexity: {
      best: "O(n log k)",
      bestReason: "Each of n elements triggers at most one O(log k) heap push/pop.",
      average: "O(n log k)",
      averageReason: "Heap size never exceeds k + 1.",
      worst: "O(n log k)",
      worstReason: "Strictly bounded regardless of input order.",
      note: "Much faster than O(n log n) sorting when k << n, and works on infinite streams."
    },
    spaceComplexity: {
      value: "O(k)",
      inputSpace: "O(n)",
      auxiliarySpace: "O(k) for the Min-Heap",
      recursionStack: "O(1)",
      note: "Only stores K elements in memory."
    },
    advantages: ["Works on streaming data in O(k) memory"],
    limitations: ["For single static arrays, Quickselect is O(n) average time"],
    edgeCases: [{ case: "k == 1 or k == nums.length", handling: "Works identically; returns max or min." }],
    commonMistakes: [
      { mistake: "Using a Max-Heap of size n instead of a Min-Heap of size k.", fix: "A Max-Heap of size n uses O(n) space and O(n log n) time; a Min-Heap of size k uses O(k) space and O(n log k) time." }
    ],
    relatedAlgorithms: ["heap-basics", "merge-k-sorted"],
    practiceProblems: [
      { title: "215. Kth Largest Element in an Array", difficulty: "Medium", link: "https://leetcode.com/problems/kth-largest-element-in-a-array/" },
      { title: "347. Top K Frequent Elements", difficulty: "Medium", link: "https://leetcode.com/problems/top-k-frequent-elements/" }
    ]
  },

  "merge-k-sorted": {
    id: "merge-k-sorted",
    title: "Merge K Sorted Lists / Arrays",
    category: "heaps",
    categoryTitle: "Heaps",
    subcategory: "Multi-Way Merge",
    slug: "merge-k-sorted",
    difficulty: "Hard",
    hasVisualizer: false,
    conceptTags: ["Min-Heap", "K-Way Merge", "Linked Lists"],
    shortDescription: "Merging K sorted sequences into one sorted sequence in O(N log k) time by keeping one frontier element per sequence inside a Min-Heap of size K.",
    problemStatement: "Given `k` sorted integer arrays (total N elements), merge them into a single sorted array in O(N log k) time.",
    realWorldApplication: "External merge sort on disk chunks, merging time-series logs from K distributed servers.",
    prerequisites: ["Min-Heap & Max-Heap Mechanics"],
    stepByStepExplanation: [
      "Push the first element `(value, arrayIdx, elemIdx)` of each non-empty sorted array into a Min-Heap.",
      "While the heap is not empty: poll the smallest entry, append `value` to output, and if `elemIdx + 1 < arrays[arrayIdx].length`, push the next element from that same array."
    ],
    pseudocode: `for i = 0 to k - 1:
    if len(lists[i]) > 0: pq.offer((lists[i][0], i, 0))
while not pq.isEmpty():
    (val, arrIdx, idx) = pq.poll()
    result.add(val)
    if idx + 1 < len(lists[arrIdx]):
        pq.offer((lists[arrIdx][idx + 1], arrIdx, idx + 1))`,
    javaImplementation: `import java.util.*;

public class MergeKSorted {
    public static int[] mergeKArrays(int[][] arrays) {
        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        int totalLen = 0;
        for (int i = 0; i < arrays.length; i++) {
            if (arrays[i].length > 0) {
                pq.offer(new int[]{arrays[i][0], i, 0});
                totalLen += arrays[i].length;
            }
        }
        int[] result = new int[totalLen];
        int out = 0;
        while (!pq.isEmpty()) {
            int[] curr = pq.poll();
            result[out++] = curr[0];
            int arrIdx = curr[1], elemIdx = curr[2];
            if (elemIdx + 1 < arrays[arrIdx].length) {
                pq.offer(new int[]{arrays[arrIdx][elemIdx + 1], arrIdx, elemIdx + 1});
            }
        }
        return result;
    }

    public static void main(String[] args) {
        int[][] arrays = {{1, 4, 5}, {1, 3, 4}, {2, 6}};
        System.out.println("Merged: " + Arrays.toString(mergeKArrays(arrays)));
    }
}`,
    sampleInput: "arrays = [[1, 4, 5], [1, 3, 4], [2, 6]]",
    expectedOutput: "Merged: [1, 1, 2, 3, 4, 4, 5, 6]",
    codeExplanation: "The Min-Heap always holds at most `k` entries (one active head per array), so each of the `N` total elements costs `O(log k)`.",
    timeComplexity: {
      best: "O(N log k)",
      bestReason: "Every element is pushed and popped once in a heap of size <= k.",
      average: "O(N log k)",
      averageReason: "N total elements × O(log k) heap operations.",
      worst: "O(N log k)",
      worstReason: "Much faster than O(N × k) naive linear scan of k heads.",
      note: "N = total elements across all k lists."
    },
    spaceComplexity: {
      value: "O(k) auxiliary (excluding output)",
      inputSpace: "O(N)",
      auxiliarySpace: "O(k) for the Min-Heap",
      recursionStack: "O(1)",
      note: "Output array takes O(N)."
    },
    advantages: ["Avoids O(N × k) comparisons"],
    limitations: ["Requires O(k) heap memory"],
    edgeCases: [{ case: "Empty arrays inside `arrays`", handling: "Skip `arrays[i].length == 0` when seeding the heap." }],
    commonMistakes: [{ mistake: "Pushing all N elements into the heap upfront.", fix: "Push only the k heads and advance one-by-one to keep heap size O(k)." }],
    relatedAlgorithms: ["heap-basics", "top-k-elements", "merge-sort"],
    practiceProblems: [
      { title: "23. Merge k Sorted Lists", difficulty: "Hard", link: "https://leetcode.com/problems/merge-k-sorted-lists/" },
      { title: "378. Kth Smallest Element in a Sorted Matrix", difficulty: "Medium", link: "https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/" }
    ]
  },

  // ==========================================
  // TRIES (PREFIX TREES)
  // ==========================================
  "trie-implementation": {
    id: "trie-implementation",
    title: "Trie (Prefix Tree) Implementation",
    category: "tries",
    categoryTitle: "Tries",
    subcategory: "Trie Fundamentals",
    slug: "trie-implementation",
    difficulty: "Medium",
    hasVisualizer: false,
    conceptTags: ["Trie", "Prefix Tree", "String Lookup", "O(L) Time"],
    shortDescription: "A tree-like data structure where each edge represents a character, enabling O(L) word insertion, exact search, and prefix matching (`startsWith`) independent of dictionary size.",
    problemStatement: "Design and implement a `Trie` class supporting `insert(word)`, `search(word)`, and `startsWith(prefix)` for lowercase English words.",
    realWorldApplication: "Search-bar autocomplete, IDE symbol completion, IP routing longest-prefix match, and T9 predictive text.",
    prerequisites: ["Strings", "Trees"],
    whyNeeded: {
      problem: "A `HashSet<String>` checks exact words in O(L), but cannot answer `startsWith(\"app\")` without scanning every stored word.",
      whyIntroduced: "Sharing common prefixes in a tree lets prefix queries run in O(L) time where L is the prefix length.",
      whenToUse: "Autocomplete, dictionary prefix checks, and multi-word grid search.",
      alternatives: "Sorted array + Binary Search (O(L log N)) or HashMap of all prefixes (high memory)."
    },
    intuition: {
      analogy: "Think of a physical dictionary's thumb-index tabs: first jump to 'A', then 'P', then 'P'—every word starting with 'APP' shares that exact same path!",
      keyInsight: "Each `TrieNode` has `TrieNode[26] children` and `boolean isEndOfWord`."
    },
    dryRun: {
      input: "insert(\"apple\"), search(\"app\"), startsWith(\"app\"), search(\"apple\")",
      steps: [
        { step: "insert(\"apple\")", state: "root -> 'a' -> 'p' -> 'p' -> 'l' -> 'e' (isEnd=true)", note: "Creates 5 nodes; marks 'e' as word end." },
        { step: "search(\"app\")", state: "Reaches second 'p', isEnd == false -> false", note: "\"app\" is a prefix, not a complete inserted word." },
        { step: "startsWith(\"app\")", state: "Reaches second 'p' -> true", note: "Prefix path exists!" }
      ],
      finalOutput: "search(\"app\")=false, startsWith(\"app\")=true, search(\"apple\")=true"
    },
    stepByStepExplanation: [
      "Define `TrieNode` with `TrieNode[] children = new TrieNode[26]` and `boolean isEnd`.",
      "`insert(word)`: walk characters `c`; create child at `c - 'a'` if null, then mark `curr.isEnd = true`.",
      "`search(word)` / `startsWith(prefix)`: walk characters; return `false` if any child is null. `search` returns `curr.isEnd`, while `startsWith` returns `true`."
    ],
    pseudocode: `insert(word):
    curr = root
    for c in word:
        if curr.children[c] == null: curr.children[c] = new TrieNode()
        curr = curr.children[c]
    curr.isEnd = true`,
    javaImplementation: `public class TrieImplementation {
    static class TrieNode {
        TrieNode[] children = new TrieNode[26];
        boolean isEnd = false;
    }

    private final TrieNode root = new TrieNode();

    public void insert(String word) {
        TrieNode curr = root;
        for (int i = 0; i < word.length(); i++) {
            int idx = word.charAt(i) - 'a';
            if (curr.children[idx] == null) {
                curr.children[idx] = new TrieNode();
            }
            curr = curr.children[idx];
        }
        curr.isEnd = true;
    }

    public boolean search(String word) {
        TrieNode node = findNode(word);
        return node != null && node.isEnd;
    }

    public boolean startsWith(String prefix) {
        return findNode(prefix) != null;
    }

    private TrieNode findNode(String s) {
        TrieNode curr = root;
        for (int i = 0; i < s.length(); i++) {
            int idx = s.charAt(i) - 'a';
            if (curr.children[idx] == null) return null;
            curr = curr.children[idx];
        }
        return curr;
    }

    public static void main(String[] args) {
        TrieImplementation trie = new TrieImplementation();
        trie.insert("apple");
        System.out.println("search(\\"app\\"):       " + trie.search("app"));
        System.out.println("startsWith(\\"app\\"):   " + trie.startsWith("app"));
        System.out.println("search(\\"apple\\"):     " + trie.search("apple"));
    }
}`,
    sampleInput: "insert(\"apple\"), search(\"app\"), startsWith(\"app\"), search(\"apple\")",
    expectedOutput: "search(\"app\"):       false\nstartsWith(\"app\"):   true\nsearch(\"apple\"):     true",
    codeExplanation: "Sharing `findNode(s)` avoids duplicating the character-walking loop between `search` and `startsWith`.",
    timeComplexity: {
      best: "O(L)",
      bestReason: "Walks at most L characters (L = word/prefix length).",
      average: "O(L)",
      averageReason: "Independent of total words N in the Trie.",
      worst: "O(L)",
      worstReason: "Bounded strictly by word length L.",
      note: "O(L) lookup regardless of how many thousands of words are stored."
    },
    spaceComplexity: {
      value: "O(total characters × 26)",
      inputSpace: "O(total characters)",
      auxiliarySpace: "Up to 26 references per TrieNode",
      recursionStack: "O(1) iterative",
      note: "Use `HashMap<Character, TrieNode>` for sparse/Unicode alphabets."
    },
    advantages: ["O(L) prefix queries", "Shares memory for common prefixes"],
    limitations: ["`TrieNode[26]` allocates 26 references per node even when sparse"],
    edgeCases: [{ case: "Prefix of an inserted word", handling: "`startsWith` is `true`, `search` is `false` unless `isEnd` is set." }],
    commonMistakes: [{ mistake: "Forgetting to check `node.isEnd` in `search`.", fix: "Without `node.isEnd`, prefixes return false positives." }],
    relatedAlgorithms: ["word-search-trie", "hash-tables"],
    practiceProblems: [
      { title: "208. Implement Trie (Prefix Tree)", difficulty: "Medium", link: "https://leetcode.com/problems/implement-trie-prefix-tree/" },
      { title: "211. Design Add and Search Words Data Structure", difficulty: "Medium", link: "https://leetcode.com/problems/design-add-and-search-words-data-structure/" }
    ]
  },

  "word-search-trie": {
    id: "word-search-trie",
    title: "Autocomplete & Wildcard Search with Trie",
    category: "tries",
    categoryTitle: "Tries",
    subcategory: "Trie Patterns",
    slug: "word-search-trie",
    difficulty: "Medium",
    hasVisualizer: false,
    conceptTags: ["Trie", "DFS", "Autocomplete", "Wildcard Matching"],
    shortDescription: "Combining a Trie with Depth-First Search (DFS) to collect all words matching a prefix (autocomplete) or match `.` wildcard characters.",
    problemStatement: "Given a dictionary of words, implement `autocomplete(prefix)` returning all stored words that begin with `prefix` in lexicographical order.",
    realWorldApplication: "Google Search autocomplete suggestions, spell-checker fuzzy suggestions, and Boggle/Word Search II.",
    prerequisites: ["Trie (Prefix Tree) Implementation", "DFS / Recursion"],
    stepByStepExplanation: [
      "Walk the Trie to the node matching `prefix`. If missing, return empty list.",
      "Run DFS from that node, appending `'a' + i` to a `StringBuilder` for each non-null child `0..25`.",
      "Whenever `node.isEnd` is true, add `sb.toString()` to results."
    ],
    pseudocode: `node = findNode(prefix)
if node == null: return []
dfs(node, prefix, results)`,
    javaImplementation: `import java.util.*;

public class WordSearchTrie {
    static class TrieNode {
        TrieNode[] children = new TrieNode[26];
        boolean isEnd;
    }

    private final TrieNode root = new TrieNode();

    public void insert(String word) {
        TrieNode curr = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (curr.children[idx] == null) curr.children[idx] = new TrieNode();
            curr = curr.children[idx];
        }
        curr.isEnd = true;
    }

    public List<String> autocomplete(String prefix) {
        List<String> results = new ArrayList<>();
        TrieNode curr = root;
        for (char c : prefix.toCharArray()) {
            int idx = c - 'a';
            if (curr.children[idx] == null) return results;
            curr = curr.children[idx];
        }
        dfs(curr, new StringBuilder(prefix), results);
        return results;
    }

    private void dfs(TrieNode node, StringBuilder path, List<String> results) {
        if (node.isEnd) results.add(path.toString());
        for (int i = 0; i < 26; i++) {
            if (node.children[i] != null) {
                path.append((char) ('a' + i));
                dfs(node.children[i], path, results);
                path.deleteCharAt(path.length() - 1);
            }
        }
    }

    public static void main(String[] args) {
        WordSearchTrie dict = new WordSearchTrie();
        for (String w : new String[]{"app", "apple", "apply", "apt", "bat"}) dict.insert(w);
        System.out.println("Autocomplete \\"app\\": " + dict.autocomplete("app"));
    }
}`,
    sampleInput: "words = [app, apple, apply, apt, bat], prefix = \"app\"",
    expectedOutput: "Autocomplete \"app\": [app, apple, apply]",
    codeExplanation: "Iterating `i` from `0` to `25` naturally visits words in alphabetical order without needing a final sort.",
    timeComplexity: {
      best: "O(P) if prefix absent",
      bestReason: "Stops as soon as prefix path breaks.",
      average: "O(P + M)",
      averageReason: "P = prefix length, M = total characters in the subtree under `prefix`.",
      worst: "O(P + M)",
      worstReason: "Visits every node in the matching subtree once.",
      note: "Only explores words that actually share the prefix."
    },
    spaceComplexity: {
      value: "O(L_max) recursion stack",
      inputSpace: "O(total characters)",
      auxiliarySpace: "O(L_max) for `StringBuilder`",
      recursionStack: "O(L_max) max word length",
      note: "Excludes output list."
    },
    advantages: ["Naturally sorted suggestions without extra sorting"],
    limitations: ["Large subtrees for short prefixes like \"a\" should be capped (e.g. top 10)"],
    edgeCases: [{ case: "Prefix itself is a valid word (\"app\")", handling: "`if (node.isEnd)` at the start of `dfs` captures \"app\" before recursing deeper." }],
    commonMistakes: [{ mistake: "Returning early when `node.isEnd` is true.", fix: "Words like \"app\" can be prefixes of longer words like \"apple\"—never `return` on `isEnd` in autocomplete!" }],
    relatedAlgorithms: ["trie-implementation", "dfs-traversal"],
    practiceProblems: [
      { title: "1268. Search Suggestions System", difficulty: "Medium", link: "https://leetcode.com/problems/search-suggestions-system/" },
      { title: "212. Word Search II", difficulty: "Hard", link: "https://leetcode.com/problems/word-search-ii/" }
    ]
  },

  // ==========================================
  // BIT MANIPULATION
  // ==========================================
  "bitwise-operators": {
    id: "bitwise-operators",
    title: "Bitwise Operators & Bitmasking Basics",
    category: "bit-manipulation",
    categoryTitle: "Bit Manipulation",
    subcategory: "Bit Fundamentals",
    slug: "bitwise-operators",
    difficulty: "Easy",
    hasVisualizer: false,
    conceptTags: ["Bitwise", "AND / OR / XOR", "Bitmask", "Power of Two"],
    shortDescription: "Manipulating individual binary bits of integers using `&`, `|`, `^`, `~`, `<<`, and `>>` to test, set, clear, and count bits in O(1) hardware instructions.",
    problemStatement: "Demonstrate core bit operations in Java: checking even/odd, testing/setting/clearing the k-th bit, checking if `n` is a power of two (`(n & (n - 1)) == 0`), and counting set bits (`n & (n - 1)` Brian Kernighan's trick).",
    realWorldApplication: "Unix file permissions (`rwx` masks), feature flags, Bloom filters, and low-level compression/graphics.",
    prerequisites: ["Binary number representation"],
    stepByStepExplanation: [
      "Get k-th bit: `(n & (1 << k)) != 0`.",
      "Set k-th bit: `n | (1 << k)`.",
      "Clear k-th bit: `n & ~(1 << k)`.",
      "Power of two check (`n > 0`): `(n & (n - 1)) == 0` because powers of two have exactly one `1` bit.",
      "Brian Kernighan's bit count: `n &= (n - 1)` clears the lowest set bit each iteration."
    ],
    pseudocode: `isPowerOfTwo(n): return n > 0 and (n & (n - 1)) == 0
countSetBits(n):
    count = 0
    while n != 0:
        n = n & (n - 1)
        count++
    return count`,
    javaImplementation: `public class BitwiseOperators {
    public static boolean isPowerOfTwo(int n) {
        return n > 0 && (n & (n - 1)) == 0;
    }

    public static int countSetBits(int n) {
        int count = 0;
        while (n != 0) {
            n &= (n - 1); // Clears the lowest set 1-bit
            count++;
        }
        return count;
    }

    public static void main(String[] args) {
        int mask = 0b1010; // 10 in decimal
        System.out.println("Bit 1 is set:    " + ((mask & (1 << 1)) != 0));
        System.out.println("Set bit 0:       " + (mask | (1 << 0)));
        System.out.println("Clear bit 3:     " + (mask & ~(1 << 3)));
        System.out.println("16 power of 2:   " + isPowerOfTwo(16));
        System.out.println("Set bits in 29:  " + countSetBits(29)); // 11101 -> 4
    }
}`,
    sampleInput: "mask = 0b1010 (10), n = 16, n = 29",
    expectedOutput: "Bit 1 is set:    true\nSet bit 0:       11\nClear bit 3:     2\n16 power of 2:   true\nSet bits in 29:  4",
    codeExplanation: "`n & (n - 1)` flips the rightmost `1` bit to `0` and leaves all higher bits untouched—solving both Power of Two and Set Bit Counting cleanly.",
    timeComplexity: {
      best: "O(1)",
      bestReason: "Bitwise operations execute in a single CPU cycle; `countSetBits` runs at most `k` iterations (k = number of set bits <= 32).",
      average: "O(1)",
      averageReason: "Bounded by 32 bits for `int`.",
      worst: "O(1)",
      worstReason: "At most 32 iterations.",
      note: "Java also provides `Integer.bitCount(n)`."
    },
    spaceComplexity: {
      value: "O(1)",
      inputSpace: "O(1)",
      auxiliarySpace: "O(1)",
      recursionStack: "O(1)",
      note: "Pure register arithmetic."
    },
    advantages: ["Fastest possible CPU operations, O(1) space"],
    limitations: ["Java `int` is signed 32-bit; use `>>>` (unsigned right shift) if shifting negative numbers"],
    edgeCases: [{ case: "`n <= 0` in `isPowerOfTwo`", handling: "Must check `n > 0` because `0 & -1 == 0`." }],
    commonMistakes: [{ mistake: "Forgetting parentheses around `(mask & (1 << k))`.", fix: "`==` and `!=` have HIGHER precedence than `&` in Java! Always parenthesize `(mask & bit) != 0`." }],
    relatedAlgorithms: ["xor-patterns", "bitmask-subsets"],
    practiceProblems: [
      { title: "191. Number of 1 Bits", difficulty: "Easy", link: "https://leetcode.com/problems/number-of-1-bits/" },
      { title: "231. Power of Two", difficulty: "Easy", link: "https://leetcode.com/problems/power-of-two/" }
    ]
  },

  "xor-patterns": {
    id: "xor-patterns",
    title: "XOR Patterns (Single & Missing Number)",
    category: "bit-manipulation",
    categoryTitle: "Bit Manipulation",
    subcategory: "XOR Tricks",
    slug: "xor-patterns",
    difficulty: "Easy",
    hasVisualizer: false,
    conceptTags: ["XOR", "Single Number", "O(1) Space"],
    shortDescription: "Exploiting XOR's self-inverse (`a ^ a = 0`) and identity (`a ^ 0 = a`) properties to cancel paired numbers and isolate unique or missing values in O(n) time and O(1) space.",
    problemStatement: "Given an integer array where every element appears twice except for one unique element, find that single element in O(n) time and O(1) space.",
    realWorldApplication: "RAID parity error recovery, checksums, and space-optimal duplicate detection.",
    prerequisites: ["Bitwise Operators & Bitmasking Basics"],
    stepByStepExplanation: [
      "Initialize `int xor = 0`.",
      "XOR every element `num` into `xor`.",
      "Because XOR is commutative and associative, every pair `a ^ a` cancels to `0`, leaving `0 ^ unique = unique`."
    ],
    pseudocode: `ans = 0
for x in nums:
    ans = ans ^ x
return ans`,
    javaImplementation: `public class XorPatterns {
    public static int singleNumber(int[] nums) {
        int ans = 0;
        for (int num : nums) {
            ans ^= num;
        }
        return ans;
    }

    public static int missingNumber(int[] nums) {
        int xor = nums.length;
        for (int i = 0; i < nums.length; i++) {
            xor ^= i ^ nums[i];
        }
        return xor;
    }

    public static void main(String[] args) {
        System.out.println("Single Number:  " + singleNumber(new int[]{4, 1, 2, 1, 2}));
        System.out.println("Missing Number: " + missingNumber(new int[]{3, 0, 1}));
    }
}`,
    sampleInput: "singleNumber([4, 1, 2, 1, 2]), missingNumber([3, 0, 1])",
    expectedOutput: "Single Number:  4\nMissing Number: 2",
    codeExplanation: "In `missingNumber`, XORing all indices `0..n` with all array values cancels every present number and leaves the missing one without any risk of integer overflow (unlike sum formulas).",
    timeComplexity: {
      best: "O(n)",
      bestReason: "Single pass over all elements.",
      average: "O(n)",
      averageReason: "One XOR per element.",
      worst: "O(n)",
      worstReason: "Linear scan.",
      note: "Beats HashSet O(n) space."
    },
    spaceComplexity: {
      value: "O(1)",
      inputSpace: "O(n)",
      auxiliarySpace: "O(1)",
      recursionStack: "O(1)",
      note: "Uses a single `int` accumulator."
    },
    advantages: ["O(1) space and immune to integer overflow"],
    limitations: ["Standard cancellation works when duplicates appear an *even* number of times"],
    edgeCases: [{ case: "Single-element array", handling: "Returns `nums[0]`." }],
    commonMistakes: [{ mistake: "Using XOR when duplicates can appear 3 times.", fix: "For elements appearing 3 times except one, count bits modulo 3 at each of the 32 bit positions." }],
    relatedAlgorithms: ["bitwise-operators", "bitmask-subsets"],
    practiceProblems: [
      { title: "136. Single Number", difficulty: "Easy", link: "https://leetcode.com/problems/single-number/" },
      { title: "268. Missing Number", difficulty: "Easy", link: "https://leetcode.com/problems/missing-number/" }
    ]
  },

  "bitmask-subsets": {
    id: "bitmask-subsets",
    title: "Iterative Subsets via Bitmasking",
    category: "bit-manipulation",
    categoryTitle: "Bit Manipulation",
    subcategory: "Bitmask Enumeration",
    slug: "bitmask-subsets",
    difficulty: "Medium",
    hasVisualizer: false,
    conceptTags: ["Bitmask", "Power Set", "Subsets"],
    shortDescription: "Iterating integers `mask` from `0` to `(1 << n) - 1` so each bit `i` of `mask` decides whether `nums[i]` is included in the subset.",
    problemStatement: "Generate all `2^n` subsets of an integer array iteratively using bitmasks instead of recursion.",
    realWorldApplication: "Bitmask DP (Traveling Salesperson, Subset Sum state compression) and combinatorial testing.",
    prerequisites: ["Bitwise Operators & Bitmasking Basics"],
    stepByStepExplanation: [
      "Loop `mask` from `0` to `(1 << n) - 1`.",
      "For each `i` from `0` to `n - 1`, if `(mask & (1 << i)) != 0`, include `nums[i]` in the current subset."
    ],
    pseudocode: `for mask = 0 to (1 << n) - 1:
    subset = []
    for i = 0 to n - 1:
        if (mask & (1 << i)) != 0: subset.add(nums[i])
    result.add(subset)`,
    javaImplementation: `import java.util.*;

public class BitmaskSubsets {
    public static List<List<Integer>> subsets(int[] nums) {
        int n = nums.length;
        int total = 1 << n;
        List<List<Integer>> result = new ArrayList<>(total);

        for (int mask = 0; mask < total; mask++) {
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
        System.out.println(subsets(new int[]{1, 2, 3}));
    }
}`,
    sampleInput: "nums = [1, 2, 3]",
    expectedOutput: "[[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]",
    codeExplanation: "Each of the `2^n` integers in `[0, 2^n - 1]` corresponds uniquely to one subset of an `n`-element array.",
    timeComplexity: {
      best: "O(n × 2^n)",
      bestReason: "2^n masks × n bit checks each.",
      average: "O(n × 2^n)",
      averageReason: "Generates all 2^n subsets.",
      worst: "O(n × 2^n)",
      worstReason: "Optimal for outputting all 2^n subsets.",
      note: "No recursion stack overhead."
    },
    spaceComplexity: {
      value: "O(1) auxiliary (excluding output)",
      inputSpace: "O(n)",
      auxiliarySpace: "O(1) beyond output list",
      recursionStack: "O(1) iterative",
      note: "Output list itself holds O(n × 2^n) integers."
    },
    advantages: ["Purely iterative, zero recursion stack"],
    limitations: ["Limited to `n <= 30` with 32-bit `int` masks (which is fine since `2^30` is already huge)"],
    edgeCases: [{ case: "Empty array `n = 0`", handling: "`total = 1 << 0 = 1`, returns `[[]]`." }],
    commonMistakes: [{ mistake: "Writing `1 << n` when `n >= 31`.", fix: "In Java `1 << 31` overflows signed `int` to `Integer.MIN_VALUE`; bitmask subset enumeration is only practical for `n <= 20`." }],
    relatedAlgorithms: ["bitwise-operators", "subsets-power-set"],
    practiceProblems: [
      { title: "78. Subsets", difficulty: "Medium", link: "https://leetcode.com/problems/subsets/" }
    ]
  }
};
