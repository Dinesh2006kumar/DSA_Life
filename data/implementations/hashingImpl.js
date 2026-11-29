// Java Implementations and Complete Content for Hashing Module

export const HASHING_IMPLEMENTATIONS = {
  "hash-tables": {
    id: "hash-tables",
    title: "Hash Table Mechanics & Hash Functions",
    category: "hashing",
    categoryTitle: "Hashing",
    subcategory: "Key-Value Mapping",
    slug: "hash-tables",
    difficulty: "Easy",
    hasVisualizer: false,
    shortDescription: "Direct memory mapping using hash codes, modulo compression, separate chaining, and load factor threshold rehashing in average O(1) time.",
    problemStatement: "Implement a custom HashMap from scratch in Java with separate chaining bucket arrays supporting `put(key, val)`, `get(key)`, `remove(key)`, and dynamic rehashing when load factor > 0.75.",
    realWorldApplication: "Database indexing, redis in-memory caching, compiler symbol table lookups, DNS resolution caching.",
    prerequisites: ["Arrays", "Linked Lists", "Hash codes & Modulo"],
    stepByStepExplanation: [
      "Compute raw hash code for key: `key.hashCode()`.",
      "Compress to bucket index: `index = Math.abs(hashCode) % numBuckets`.",
      "Separate Chaining: each bucket holds a linked list of Entry(key, value) pairs to handle collisions.",
      "If size / capacity > 0.75, double capacity and rehash all keys to maintain O(1) average lookup."
    ],
    pseudocode: `class HashMap:
    buckets = array of LinkedLists
    function put(k, v):
        idx = hash(k) % buckets.length
        if k exists in buckets[idx]: update
        else: add new Entry(k, v)
        if size / capacity > 0.75: rehash()`,
    javaImplementation: `import java.util.LinkedList;

public class CustomHashMapDemo {
    static class Entry {
        String key;
        int value;

        Entry(String key, int value) {
            this.key = key;
            this.value = value;
        }
    }

    static class SimpleHashMap {
        private static final double LOAD_FACTOR = 0.75;
        private LinkedList<Entry>[] buckets;
        private int size;
        private int capacity;

        @SuppressWarnings("unchecked")
        public SimpleHashMap(int initialCapacity) {
            this.capacity = initialCapacity;
            this.buckets = new LinkedList[capacity];
            for (int i = 0; i < capacity; i++) {
                this.buckets[i] = new LinkedList<>();
            }
            this.size = 0;
        }

        private int getBucketIndex(String key) {
            return Math.abs(key.hashCode()) % capacity;
        }

        public void put(String key, int value) {
            int idx = getBucketIndex(key);
            for (Entry entry : buckets[idx]) {
                if (entry.key.equals(key)) {
                    entry.value = value; // Update existing
                    return;
                }
            }

            // Key does not exist, insert
            buckets[idx].add(new Entry(key, value));
            size++;

            // Rehash if load factor threshold breached
            if ((1.0 * size) / capacity > LOAD_FACTOR) {
                rehash();
            }
        }

        public Integer get(String key) {
            int idx = getBucketIndex(key);
            for (Entry entry : buckets[idx]) {
                if (entry.key.equals(key)) {
                    return entry.value;
                }
            }
            return null; // Key absent
        }

        @SuppressWarnings("unchecked")
        private void rehash() {
            int oldCapacity = capacity;
            capacity *= 2;
            LinkedList<Entry>[] oldBuckets = buckets;

            buckets = new LinkedList[capacity];
            for (int i = 0; i < capacity; i++) {
                buckets[i] = new LinkedList<>();
            }
            size = 0;

            for (int i = 0; i < oldCapacity; i++) {
                for (Entry entry : oldBuckets[i]) {
                    put(entry.key, entry.value);
                }
            }
        }

        public int size() {
            return size;
        }
    }

    public static void main(String[] args) {
        SimpleHashMap map = new SimpleHashMap(4);
        map.put("apple", 100);
        map.put("banana", 200);
        map.put("cherry", 300);
        map.put("apple", 150); // Overwrite

        System.out.println("Value for 'apple':  " + map.get("apple"));  // 150
        System.out.println("Value for 'banana': " + map.get("banana")); // 200
        System.out.println("Value for 'mango':  " + map.get("mango"));  // null
        System.out.println("Total Map Size:     " + map.size());        // 3
    }
}`,
    sampleInput: "put(apple, 100), put(banana, 200), put(cherry, 300), put(apple, 150)",
    expectedOutput: "Value for 'apple':  150\nValue for 'banana': 200\nValue for 'mango':  null\nTotal Map Size:     3",
    codeExplanation: "1. Uses polynomial hash code modulo compressed into bucket indices.\n2. Separate chaining chains colliding entries in `LinkedList<Entry>`.\n3. Automatic doubling rehashing ensures bucket chains remain near constant length ~1, preserving O(1) average lookup.",
    timeComplexity: {
      best: "O(1) - Average case for put, get, and remove.",
      average: "O(1) - Under uniform distribution.",
      worst: "O(n) - Pathological collisions where all keys hash to the same bucket.",
      note: "Constant-time dictionary operations."
    },
    spaceComplexity: {
      value: "O(n)",
      note: "Memory proportional to number of entries plus bucket array."
    },
    advantages: [
      "Ultra-fast average constant time lookup and insertion.",
      "Arbitrary key type support (strings, integers, objects)."
    ],
    limitations: [
      "Unordered: keys are not stored in sorted or insertion order (use LinkedHashMap or TreeMap for order).",
      "Memory overhead for empty bucket array slots."
    ],
    edgeCases: [
      "Hash code collisions (resolved by equals() matching).",
      "Rehashing during large bulk insertions."
    ],
    practiceProblems: [
      { title: "706. Design HashMap", difficulty: "Easy", link: "https://leetcode.com/problems/design-hashmap/" },
      { title: "705. Design HashSet", difficulty: "Easy", link: "https://leetcode.com/problems/design-hashset/" }
    ]
  },

  "collision-handling": {
    id: "collision-handling",
    title: "Collision Handling: Chaining vs Open Addressing",
    category: "hashing",
    categoryTitle: "Hashing",
    subcategory: "Key-Value Mapping",
    slug: "collision-handling",
    difficulty: "Medium",
    hasVisualizer: false,
    shortDescription: "Comparing hash collision strategies: Separate Chaining (linked buckets) vs Open Addressing (Linear Probing, Quadratic Probing, Double Hashing).",
    problemStatement: "Implement Open Addressing with Linear Probing in Java to resolve collisions, supporting insertion, search, and lazy deletion with tombstone markers.",
    realWorldApplication: "High-performance low-memory caching (e.g. Java FastUtil primitive hash maps), hardware TLB cache lookups.",
    prerequisites: ["Hash Tables", "Array probing arithmetic"],
    stepByStepExplanation: [
      "Open Addressing stores all entries directly inside the table array without linked lists.",
      "Linear Probing: on collision at index `h`, probe `(h + 1) % capacity`, `(h + 2) % capacity`, etc.",
      "Search: start at `h`, probe until matching key is found or empty slot `null` is reached.",
      "Deletion requires a Tombstone sentinel (`DELETED`) to prevent breaking subsequent probe chains."
    ],
    pseudocode: `function probe(key):
    idx = hash(key) % capacity
    while table[idx] is occupied and table[idx] != key:
        idx = (idx + 1) % capacity
    return idx`,
    javaImplementation: `public class LinearProbingHashMap {
    private static final String DELETED = new String("DELETED"); // Tombstone
    private String[] keys;
    private Integer[] values;
    private int capacity;
    private int size;

    public LinearProbingHashMap(int capacity) {
        this.capacity = capacity;
        this.keys = new String[capacity];
        this.values = new Integer[capacity];
        this.size = 0;
    }

    private int hash(String key) {
        return Math.abs(key.hashCode()) % capacity;
    }

    public void put(String key, int val) {
        if (size >= capacity / 2) {
            System.out.println("Load factor threshold reached for linear probing!");
        }

        int idx = hash(key);
        while (keys[idx] != null && !keys[idx].equals(DELETED) && !keys[idx].equals(key)) {
            idx = (idx + 1) % capacity; // Linear probe forward
        }

        if (keys[idx] == null || keys[idx].equals(DELETED)) {
            size++;
        }
        keys[idx] = key;
        values[idx] = val;
    }

    public Integer get(String key) {
        int idx = hash(key);
        int startIdx = idx;

        while (keys[idx] != null) {
            if (keys[idx].equals(key)) {
                return values[idx];
            }
            idx = (idx + 1) % capacity;
            if (idx == startIdx) break; // Traversed full circle
        }
        return null; // Not found
    }

    public boolean remove(String key) {
        int idx = hash(key);
        int startIdx = idx;

        while (keys[idx] != null) {
            if (keys[idx].equals(key)) {
                keys[idx] = DELETED; // Place tombstone marker
                values[idx] = null;
                size--;
                return true;
            }
            idx = (idx + 1) % capacity;
            if (idx == startIdx) break;
        }
        return false;
    }

    public static void main(String[] args) {
        LinearProbingHashMap map = new LinearProbingHashMap(7);
        map.put("A", 1);
        map.put("B", 2);
        map.put("H", 8); // Causes collision with A if hash collides!

        System.out.println("Get A: " + map.get("A"));
        System.out.println("Get B: " + map.get("B"));
        map.remove("A");
        System.out.println("After removing A, Get H still succeeds: " + map.get("H"));
    }
}`,
    sampleInput: "Insert keys A, B, H into table of capacity 7; remove A; query H",
    expectedOutput: "Get A: 1\nGet B: 2\nAfter removing A, Get H still succeeds: 8",
    codeExplanation: "1. Linear Probing inspects subsequent contiguous slots on collision.\n2. Deleting an element inserts a `DELETED` tombstone rather than `null` so that future queries probing for keys past the deleted slot do not terminate prematurely.\n3. Maximizes CPU cache line efficiency.",
    timeComplexity: {
      best: "O(1) - No collision.",
      average: "O(1) - When load factor < 0.5.",
      worst: "O(n) - Primary clustering when keys clump into long contiguous blocks.",
      note: "Performance degrades sharply if load factor exceeds 0.7."
    },
    spaceComplexity: {
      value: "O(n)",
      note: "Compact contiguous memory with zero linked list pointers."
    },
    advantages: [
      "Superior cache locality: entries stored contiguously in memory arrays.",
      "Zero pointer overhead."
    ],
    limitations: [
      "Primary Clustering: consecutive occupied slots merge into giant clusters.",
      "Requires aggressive resizing when load factor exceeds ~0.5."
    ],
    edgeCases: [
      "Full table search terminates via cycle check `idx == startIdx`.",
      "Tombstones recycled during insertion."
    ],
    practiceProblems: [
      { title: "706. Design HashMap", difficulty: "Easy", link: "https://leetcode.com/problems/design-hashmap/" }
    ]
  },

  "two-sum": {
    id: "two-sum",
    title: "Two Sum Pattern (HashMap Complement)",
    category: "hashing",
    categoryTitle: "Hashing",
    subcategory: "Key-Value Mapping",
    slug: "two-sum",
    difficulty: "Easy",
    hasVisualizer: true,
    shortDescription: "Reducing brute-force pair searching from O(n^2) to linear O(n) by caching previous numbers and their indices in a HashMap complement table.",
    problemStatement: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to target. You may assume each input has exactly one solution, and you may not use the same element twice.",
    realWorldApplication: "Transaction reconciliation balancing debits and credits, trading arbitrage pair identification, inventory bundle pricing.",
    prerequisites: ["HashMap get and put", "Arrays"],
    stepByStepExplanation: [
      "Initialize `Map<Integer, Integer> map = new HashMap<>()` mapping value -> index.",
      "For each element at index i:",
      "Compute needed complement: `complement = target - nums[i]`.",
      "If `map.containsKey(complement)`, return `[map.get(complement), i]`.",
      "Else, insert current element `map.put(nums[i], i)`.",
      "Completes in a single pass."
    ],
    pseudocode: `function twoSum(nums, target):
    map = new HashMap()
    for i from 0 to nums.length - 1:
        comp = target - nums[i]
        if map.containsKey(comp):
            return [map.get(comp), i]
        map.put(nums[i], i)
    return []`,
    javaImplementation: `import java.util.HashMap;
import java.util.Map;

public class TwoSumHashMap {
    public static int[] twoSum(int[] nums, int target) {
        if (nums == null || nums.length < 2) return new int[0];

        // Maps value -> index in array
        Map<Integer, Integer> complementMap = new HashMap<>();

        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];

            // If complement exists in map, we have our answer
            if (complementMap.containsKey(complement)) {
                return new int[]{complementMap.get(complement), i};
            }

            // Otherwise cache current value and index for future elements
            complementMap.put(nums[i], i);
        }

        return new int[0]; // No solution found
    }

    public static void main(String[] args) {
        int[] nums = {2, 7, 11, 15};
        int target = 9;

        int[] result = twoSum(nums, target);
        System.out.println("Array: " + java.util.Arrays.toString(nums) + ", Target = " + target);
        System.out.println("Indices: [" + result[0] + ", " + result[1] + "]");
        System.out.println("Values:  " + nums[result[0]] + " + " + nums[result[1]] + " = " + target);
    }
}`,
    sampleInput: "nums = [2, 7, 11, 15], target = 9",
    expectedOutput: "Array: [2, 7, 11, 15], Target = 9\nIndices: [0, 1]\nValues:  2 + 7 = 9",
    codeExplanation: "1. Rather than checking all pairs (O(n^2)), the HashMap stores previously seen elements.\n2. Looking up `complement` takes O(1) average time.\n3. The entire problem is solved in a single O(n) pass.",
    timeComplexity: {
      best: "O(1) - Complement found on second element.",
      average: "O(n) - Single pass through array.",
      worst: "O(n) - Linear pass.",
      note: "Standard LeetCode benchmark pattern."
    },
    spaceComplexity: {
      value: "O(n)",
      note: "Stores at most n elements in HashMap."
    },
    advantages: [
      "Does not require the array to be sorted.",
      "Drastic reduction from quadratic O(n^2) to linear O(n)."
    ],
    limitations: [
      "Consumes O(n) auxiliary heap memory."
    ],
    edgeCases: [
      "Negative numbers.",
      "Complement equals the number itself (prevented by only checking previously added items)."
    ],
    practiceProblems: [
      { title: "1. Two Sum", difficulty: "Easy", link: "https://leetcode.com/problems/two-sum/" },
      { title: "167. Two Sum II - Input Array Is Sorted", difficulty: "Medium", link: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/" }
    ]
  },

  "subarray-sum-zero": {
    id: "subarray-sum-zero",
    title: "Subarray Sum Equals K (Prefix Sum + HashMap)",
    category: "hashing",
    categoryTitle: "Hashing",
    subcategory: "Key-Value Mapping",
    slug: "subarray-sum-zero",
    difficulty: "Medium",
    hasVisualizer: true,
    shortDescription: "Counting contiguous subarrays summing to target K in linear O(n) time by combining running prefix sums with frequency hash maps.",
    problemStatement: "Given an array of integers `nums` and an integer `k`, return the total number of subarrays whose sum equals to `k`.",
    realWorldApplication: "Detecting balanced financial accounts, identifying zero-sum game states, audio noise cancellation slice analysis.",
    prerequisites: ["Prefix Sum", "Two Sum HashMap Pattern"],
    stepByStepExplanation: [
      "Maintain a running sum `prefixSum`.",
      "Maintain `Map<Integer, Integer> map` storing frequency of each prefix sum seen so far.",
      "Base case: `map.put(0, 1)` to account for subarrays starting at index 0.",
      "For each element: `prefixSum += nums[i]`.",
      "If `map.containsKey(prefixSum - k)`, add its frequency count to total answer.",
      "Record/update `map.put(prefixSum, map.getOrDefault(prefixSum, 0) + 1)`."
    ],
    pseudocode: `function subarraySum(nums, k):
    map = {0: 1}
    prefix = 0, count = 0
    for num in nums:
        prefix += num
        if (prefix - k) in map:
            count += map[prefix - k]
        map[prefix] = map.get(prefix, 0) + 1
    return count`,
    javaImplementation: `import java.util.HashMap;
import java.util.Map;

public class SubarraySumEqualsK {
    public static int subarraySum(int[] nums, int k) {
        if (nums == null || nums.length == 0) return 0;

        // Maps prefixSum -> count of occurrences
        Map<Integer, Integer> prefixCount = new HashMap<>();

        // Base case: prefix sum of 0 has occurred once (empty prefix)
        prefixCount.put(0, 1);

        int currentPrefixSum = 0;
        int totalSubarrays = 0;

        for (int num : nums) {
            currentPrefixSum += num;

            // If (currentPrefixSum - k) exists, there is a contiguous subarray summing to k!
            int neededPrefix = currentPrefixSum - k;
            if (prefixCount.containsKey(neededPrefix)) {
                totalSubarrays += prefixCount.get(neededPrefix);
            }

            // Record current prefix sum
            prefixCount.put(currentPrefixSum, prefixCount.getOrDefault(currentPrefixSum, 0) + 1);
        }

        return totalSubarrays;
    }

    public static void main(String[] args) {
        int[] nums = {1, 2, 3, -3, 1, 1, 1, 4, 2, -3};
        int k = 3;

        int count = subarraySum(nums, k);
        System.out.println("Array: " + java.util.Arrays.toString(nums) + ", Target K = " + k);
        System.out.println("Total Subarrays summing to K: " + count);
    }
}`,
    sampleInput: "nums = [1, 2, 3, -3, 1, 1, 1, 4, 2, -3], k = 3",
    expectedOutput: "Array: [1, 2, 3, -3, 1, 1, 1, 4, 2, -3], Target K = 3\nTotal Subarrays summing to K: 8",
    codeExplanation: "1. Mathematical principle: if `prefix[j] - prefix[i] = k`, then elements from index `i + 1` to `j` sum to `k`.\n2. Rearranging gives: `prefix[i] = prefix[j] - k`.\n3. By querying the frequency map for `prefix[j] - k`, all valid starting points `i` are counted in O(1) time without nested scanning.",
    timeComplexity: {
      best: "O(n) - Single pass over array.",
      average: "O(n) - Hash lookups take O(1) average time.",
      worst: "O(n) - Linear runtime guaranteed.",
      note: "Optimal solution for subarray sum equals k."
    },
    spaceComplexity: {
      value: "O(n)",
      note: "Stores at most n prefix sums in map."
    },
    advantages: [
      "Works with positive, negative, and zero values.",
      "Reduces naive O(n^2) prefix search to strictly linear O(n)."
    ],
    limitations: [
      "Does not directly work with two pointers because negative numbers break monotonicity."
    ],
    edgeCases: [
      "Subarrays starting at index 0 (handled by `prefixCount.put(0, 1)`).",
      "Array with all 0s and k = 0."
    ],
    practiceProblems: [
      { title: "560. Subarray Sum Equals K", difficulty: "Medium", link: "https://leetcode.com/problems/subarray-sum-equals-k/" },
      { title: "525. Contiguous Array", difficulty: "Medium", link: "https://leetcode.com/problems/contiguous-array/" }
    ]
  }
};
