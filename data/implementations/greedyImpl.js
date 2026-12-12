// Java Implementations and Complete Content for Greedy Algorithms Module

export const GREEDY_IMPLEMENTATIONS = {
  "activity-selection": {
    id: "activity-selection",
    title: "Activity Selection & Interval Scheduling (Greedy Choice Property)",
    category: "greedy",
    categoryTitle: "Greedy Algorithms",
    subcategory: "Interval Scheduling",
    slug: "activity-selection",
    difficulty: "Medium",
    hasVisualizer: false,
    shortDescription: "Selecting the maximum number of mutually non-overlapping activities sharing a single resource by sorting by earliest finish time.",
    problemStatement: "Given N activities with their start and finish times, select the maximum number of mutually compatible activities that can be performed by a single person or machine, assuming that a person can only work on a single activity at a time.",
    realWorldApplication: "Classroom lecture hall room scheduling, conference room reservation systems, CPU uniprocessor task scheduling, and telescope astronomical observation time slot allocation.",
    prerequisites: ["Greedy choice property", "Array sorting with custom Comparators in Java", "Interval arithmetic"],
    stepByStepExplanation: [
      "Sort all activities in ascending order based on their finish time.",
      "The greedy choice is to always pick the activity that finishes earliest, leaving as much time as possible for subsequent activities.",
      "Select the first activity (index 0).",
      "Iterate through remaining activities: if the start time of the current activity is greater than or equal to the finish time of the previously selected activity, select it.",
      "Update the latest finish time pointer.",
      "Return the total count and list of selected activities."
    ],
    pseudocode: `function activitySelection(activities):
    sort activities by finish_time ascending
    selected = [activities[0]]
    last_finish = activities[0].finish
    for i from 1 to length(activities) - 1:
        if activities[i].start >= last_finish:
            selected.append(activities[i])
            last_finish = activities[i].finish
    return selected`,
    javaImplementation: `import java.util.*;

public class ActivitySelection {
    public static class Activity implements Comparable<Activity> {
        String name;
        int start;
        int finish;

        public Activity(String name, int start, int finish) {
            this.name = name;
            this.start = start;
            this.finish = finish;
        }

        // Sort by finish time ascending (The core Greedy invariant)
        @Override
        public int compareTo(Activity other) {
            return Integer.compare(this.finish, other.finish);
        }

        @Override
        public String toString() {
            return String.format("%s [%d, %d]", name, start, finish);
        }
    }

    public static List<Activity> maxActivities(List<Activity> activities) {
        List<Activity> selected = new ArrayList<>();
        if (activities == null || activities.isEmpty()) return selected;

        // 1. Sort activities by finish time
        Collections.sort(activities);

        // 2. Always pick the first activity (earliest finish time)
        Activity first = activities.get(0);
        selected.add(first);
        int lastFinishTime = first.finish;

        // 3. Greedily select next compatible activities
        for (int i = 1; i < activities.size(); i++) {
            Activity current = activities.get(i);
            if (current.start >= lastFinishTime) {
                selected.add(current);
                lastFinishTime = current.finish;
            }
        }

        return selected;
    }

    public static void main(String[] args) {
        List<Activity> activities = new ArrayList<>();
        activities.add(new Activity("A1", 1, 2));
        activities.add(new Activity("A2", 3, 4));
        activities.add(new Activity("A3", 0, 6));
        activities.add(new Activity("A4", 5, 7));
        activities.add(new Activity("A5", 8, 9));
        activities.add(new Activity("A6", 5, 9));

        List<Activity> result = maxActivities(activities);

        System.out.println("Maximum Compatible Activities Scheduled (Count: " + result.size() + "):");
        for (Activity a : result) {
            System.out.println("  Selected: " + a);
        }
    }
}`,
    sampleInput: "Activities: A1 (1-2), A2 (3-4), A3 (0-6), A4 (5-7), A5 (8-9), A6 (5-9)",
    expectedOutput: "Maximum Compatible Activities Scheduled (Count: 4):\n  Selected: A1 [1, 2]\n  Selected: A2 [3, 4]\n  Selected: A4 [5, 7]\n  Selected: A5 [8, 9]",
    codeExplanation: "1. Sorting by finish time ensures each greedy step maximizes the remaining idle time window for future candidates.\n2. Notice A3 (0-6) overlaps with A1 and A2; by choosing A1 and A2 which finish earlier (2 and 4), we fit 2 activities instead of just 1.\n3. The condition `current.start >= lastFinishTime` verifies mutual independence without conflict.\n4. Mathematically proven to yield the globally optimal solution.",
    timeComplexity: {
      best: "O(n log n) - Dominated by sorting interval finish times.",
      average: "O(n log n) - Standard interval scheduling.",
      worst: "O(n log n) - Sorting step.",
      note: "After O(n log n) sort, the greedy scan takes linear O(n) time."
    },
    spaceComplexity: {
      value: "O(1) auxiliary",
      note: "Excluding the output result list."
    },
    advantages: [
      "Extremely fast and intuitive O(n log n) execution.",
      "Provably optimal using the Greedy Stays Ahead mathematical induction proof.",
      "Minimal memory overhead."
    ],
    limitations: [
      "Assumes activities have equal unit weight/value (weighted interval scheduling requires Dynamic Programming O(n log n))."
    ],
    edgeCases: [
      "All activities mutually overlap: selects exactly 1 activity.",
      "No activities overlap: selects all N activities.",
      "Activities sharing boundary points (start == lastFinish) are accepted."
    ],
    practiceProblems: [
      { title: "435. Non-overlapping Intervals", difficulty: "Medium", link: "https://leetcode.com/problems/non-overlapping-intervals/" },
      { title: "452. Minimum Number of Arrows to Burst Balloons", difficulty: "Medium", link: "https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/" },
      { title: "56. Merge Intervals", difficulty: "Medium", link: "https://leetcode.com/problems/merge-intervals/" }
    ]
  },

  "fractional-knapsack": {
    id: "fractional-knapsack",
    title: "Fractional Knapsack Problem (Value-to-Weight Greedy Density)",
    category: "greedy",
    categoryTitle: "Greedy Algorithms",
    subcategory: "Knapsack Variants",
    slug: "fractional-knapsack",
    difficulty: "Medium",
    hasVisualizer: false,
    shortDescription: "Maximizing the total value of items placed in a weight-constrained knapsack by allowing fractional item division, sorting by value-per-unit-weight density.",
    problemStatement: "Given N items with values and weights, and a knapsack with maximum weight capacity W, calculate the maximum total value possible by taking fractions of items. Unlike 0/1 Knapsack, items can be broken down into continuous fractions.",
    realWorldApplication: "Resource allocation in oil/liquid transport, bandwidth slicing in telecom networks, currency exchange fractional reserves, and raw commodity mining shipments.",
    prerequisites: ["Greedy choice property", "Sorting by ratio", "Floating-point precision in Java"],
    stepByStepExplanation: [
      "For each item, compute its value-to-weight density ratio: `ratio = (double) value / weight`.",
      "Sort all items in descending order of this density ratio.",
      "Initialize current knapsack capacity `remaining = W` and `totalValue = 0.0`.",
      "Iterate through sorted items: if item weight <= remaining capacity, take 100% of the item, add its full value, and decrement capacity.",
      "If item weight > remaining capacity, take the fraction `remaining / weight`, add `value * (remaining / weight)` to total value, and set remaining capacity to 0.",
      "Return the accumulated maximum value."
    ],
    pseudocode: `function fractionalKnapsack(W, items):
    sort items by (value / weight) descending
    totalValue = 0.0
    for item in items:
        if item.weight <= W:
            W -= item.weight
            totalValue += item.value
        else:
            totalValue += item.value * (W / item.weight)
            break
    return totalValue`,
    javaImplementation: `import java.util.*;

public class FractionalKnapsack {
    public static class Item implements Comparable<Item> {
        int weight;
        int value;
        double density;

        public Item(int weight, int value) {
            this.weight = weight;
            this.value = value;
            this.density = (double) value / weight;
        }

        // Sort descending by value density (highest value per unit weight first)
        @Override
        public int compareTo(Item other) {
            return Double.compare(other.density, this.density);
        }

        @Override
        public String toString() {
            return String.format("{val=%d, wt=%d, density=%.2f}", value, weight, density);
        }
    }

    public static double getMaxValue(int capacity, Item[] items) {
        // 1. Sort items descending by value density
        Arrays.sort(items);

        double totalValue = 0.0;
        int currentCapacity = capacity;

        for (Item item : items) {
            if (currentCapacity == 0) break;

            if (item.weight <= currentCapacity) {
                // Take whole item
                currentCapacity -= item.weight;
                totalValue += item.value;
                System.out.printf("Took 100%% of item %s, value added: %d%n", item, item.value);
            } else {
                // Take fraction of item
                double fraction = (double) currentCapacity / item.weight;
                double valueAdded = item.value * fraction;
                totalValue += valueAdded;
                System.out.printf("Took %.1f%% of item %s, value added: %.2f%n",
                    fraction * 100, item, valueAdded);
                currentCapacity = 0; // Knapsack full
            }
        }

        return totalValue;
    }

    public static void main(String[] args) {
        Item[] items = {
            new Item(10, 60),  // density = 6.0
            new Item(20, 100), // density = 5.0
            new Item(30, 120)  // density = 4.0
        };

        int capacity = 50;
        System.out.println("Knapsack Total Capacity: " + capacity);
        double maxVal = getMaxValue(capacity, items);
        System.out.printf("Maximum Total Value in Fractional Knapsack: %.2f%n", maxVal);
    }
}`,
    sampleInput: "Knapsack Capacity W = 50. Items: (wt=10, val=60), (wt=20, val=100), (wt=30, val=120)",
    expectedOutput: "Knapsack Total Capacity: 50\nTook 100% of item {val=60, wt=10, density=6.00}, value added: 60\nTook 100% of item {val=100, wt=20, density=5.00}, value added: 100\nTook 66.7% of item {val=120, wt=30, density=4.00}, value added: 80.00\nMaximum Total Value in Fractional Knapsack: 240.00",
    codeExplanation: "1. Item density: Item 1 has density 6.0, Item 2 has 5.0, Item 3 has 4.0.\n2. Greedy choice picks entire Item 1 (wt 10, val 60; remaining cap = 40).\n3. Picks entire Item 2 (wt 20, val 100; remaining cap = 20).\n4. Knapsack has 20 units left; takes 20/30 (2/3) of Item 3, adding 120 * 2/3 = 80.\n5. Total optimal value = 60 + 100 + 80 = 240.00.",
    timeComplexity: {
      best: "O(n log n) - Sorting items by density ratio.",
      average: "O(n log n) - Dominated by sorting.",
      worst: "O(n log n) - Standard sort bound.",
      note: "Linear O(n) pass after sorting."
    },
    spaceComplexity: {
      value: "O(1) auxiliary",
      note: "Modifies in-place or uses constant extra memory."
    },
    advantages: [
      "Simple, greedy O(n log n) solution works perfectly when fractional split is permitted.",
      "Much faster than 0/1 Knapsack which requires O(n * W) Dynamic Programming."
    ],
    limitations: [
      "Does NOT solve 0/1 Knapsack (where items cannot be divided); greedy approach fails on discrete 0/1 items."
    ],
    edgeCases: [
      "Total item weight is less than knapsack capacity: takes all items.",
      "Capacity is 0: returns 0.0 without errors.",
      "Items with identical density ratios."
    ],
    practiceProblems: [
      { title: "Fractional Knapsack (GeeksforGeeks)", difficulty: "Medium", link: "https://www.geeksforgeeks.org/problems/fractional-knapsack-1587115620/1" },
      { title: "1710. Maximum Units on a Truck", difficulty: "Easy", link: "https://leetcode.com/problems/maximum-units-on-a-truck/" },
      { title: "135. Candy", difficulty: "Hard", link: "https://leetcode.com/problems/candy/" }
    ]
  },

  "jump-game": {
    id: "jump-game",
    title: "Jump Game (Reachability & Minimum Jumps)",
    category: "greedy",
    categoryTitle: "Greedy Algorithms",
    subcategory: "Greedy Traversal",
    slug: "jump-game",
    difficulty: "Medium",
    hasVisualizer: false,
    shortDescription: "Determining whether the final array index can be reached and calculating the minimum number of jumps using greedy horizon expansion.",
    problemStatement: "Given an integer array `nums` where `nums[i]` is the maximum jump length from index `i`: (1) Jump Game I asks *whether* you can reach the last index (`boolean`: `true`/`false`). (2) Jump Game II asks for the *minimum number of jumps* to reach the last index (`int`), returning `0` if `nums.length <= 1` and `-1` if the last index is unreachable.",
    realWorldApplication: "Fuel tank refueling stops on highway routes, wireless mesh router multi-hop relay selection, and packet transmission window optimization.",
    prerequisites: ["Greedy choice property", "Array indexing", "Window interval tracking"],
    stepByStepExplanation: [
      "Jump Game I (`canJump` — Reachability): answers YES/NO.",
      "Maintain `maxReach = 0`. For each index `i`, if `i > maxReach`, return `false`; otherwise update `maxReach = max(maxReach, i + nums[i])`. If `maxReach >= n - 1`, return `true`.",
      "Jump Game II (`minJumps` — Minimum Jumps): answers the minimum jump count (or `-1` if unreachable).",
      "If `nums == null || nums.length <= 1`, return `0` (already at the destination).",
      "Maintain `jumps = 0`, `currentJumpEnd = 0`, and `farthest = 0` while scanning `i` from `0` to `n - 2`.",
      "Update `farthest = max(farthest, i + nums[i])`.",
      "When `i == currentJumpEnd`, we have exhausted the current jump window: if `farthest <= currentJumpEnd`, the boundary cannot advance any further, so return `-1` (unreachable). Otherwise increment `jumps++` and set `currentJumpEnd = farthest`."
    ],
    pseudocode: `function canJump(nums):
    if length(nums) <= 1: return true
    maxReach = 0
    for i from 0 to length(nums) - 1:
        if i > maxReach: return false
        maxReach = max(maxReach, i + nums[i])
        if maxReach >= length(nums) - 1: return true
    return true

function minJumps(nums):
    if length(nums) <= 1: return 0
    jumps = 0, currEnd = 0, farthest = 0
    for i from 0 to length(nums) - 2:
        farthest = max(farthest, i + nums[i])
        if i == currEnd:
            if farthest <= currEnd:
                return -1  // Stuck: cannot advance past current boundary
            jumps++
            currEnd = farthest
            if currEnd >= length(nums) - 1:
                break
    return currEnd >= length(nums) - 1 ? jumps : -1`,
    javaImplementation: `import java.util.Arrays;

public class JumpGame {
    // 1. Jump Game I: Can we reach the last index? (Boolean reachability) - O(n) Time, O(1) Space
    public static boolean canJump(int[] nums) {
        if (nums == null || nums.length <= 1) return true;

        int maxReach = 0;
        for (int i = 0; i < nums.length; i++) {
            if (i > maxReach) {
                return false; // Trapped before reaching index i
            }
            maxReach = Math.max(maxReach, i + nums[i]);
            if (maxReach >= nums.length - 1) {
                return true;
            }
        }
        return true;
    }

    // 2. Jump Game II: Minimum jumps to reach last index (-1 if unreachable) - O(n) Time, O(1) Space
    public static int minJumps(int[] nums) {
        if (nums == null || nums.length <= 1) return 0;

        int jumps = 0;
        int currentJumpEnd = 0;
        int farthest = 0;

        for (int i = 0; i < nums.length - 1; i++) {
            farthest = Math.max(farthest, i + nums[i]);

            // Reached the boundary of the current jump window
            if (i == currentJumpEnd) {
                // If farthest cannot extend past currentJumpEnd, destination is unreachable
                if (farthest <= currentJumpEnd) {
                    return -1;
                }
                jumps++;
                currentJumpEnd = farthest;

                if (currentJumpEnd >= nums.length - 1) {
                    return jumps;
                }
            }
        }

        return currentJumpEnd >= nums.length - 1 ? jumps : -1;
    }

    public static void main(String[] args) {
        int[][] tests = {
            {},                 // 0 jumps (empty)
            {0},                // 0 jumps (single element)
            {2, 3, 1, 1, 4},    // 2 jumps (0 -> 1 -> 4)
            {3, 2, 1, 0, 4},    // -1 (unreachable, trapped at index 3)
            {2, 0, 0},          // 1 jump (0 -> 2)
            {1, 1, 1, 1},       // 3 jumps (0 -> 1 -> 2 -> 3)
            {0, 2}              // -1 (unreachable from index 0)
        };

        for (int[] test : tests) {
            System.out.println(
                Arrays.toString(test) +
                " -> canJump: " + canJump(test) +
                ", minJumps: " + minJumps(test)
            );
        }
    }
}`,
    sampleInput: "[] | [0] | [2, 3, 1, 1, 4] | [3, 2, 1, 0, 4] | [2, 0, 0] | [1, 1, 1, 1] | [0, 2]",
    expectedOutput: "[] -> canJump: true, minJumps: 0\n[0] -> canJump: true, minJumps: 0\n[2, 3, 1, 1, 4] -> canJump: true, minJumps: 2\n[3, 2, 1, 0, 4] -> canJump: false, minJumps: -1\n[2, 0, 0] -> canJump: true, minJumps: 1\n[1, 1, 1, 1] -> canJump: true, minJumps: 3\n[0, 2] -> canJump: false, minJumps: -1",
    codeExplanation: "1. Jump Game I vs Jump Game II: Jump Game I only checks whether the end is reachable (`true`/`false`), whereas Jump Game II finds the minimum number of jumps (or `-1` if unreachable).\n2. Previously, `minJumps` could return a positive number on `[3, 2, 1, 0, 4]` because it incremented `jumps` at `i == currentJumpEnd` without checking if `farthest` actually moved forward.\n3. Checking `if (farthest <= currentJumpEnd) return -1;` guarantees `canJump(nums) == false` and `minJumps(nums) == -1` always agree.",
    timeComplexity: {
      best: "O(1) - When first element reaches target directly or array has <= 1 element.",
      average: "O(n) - Single forward pass.",
      worst: "O(n) - Iterates through array once.",
      note: "Eliminates the naive O(n^2) DP approach."
    },
    spaceComplexity: {
      value: "O(1)",
      note: "Only constant variables maintained (farthest, jumps, currentJumpEnd)."
    },
    advantages: [
      "Optimal O(n) runtime and O(1) space.",
      "Early termination whenever currentJumpEnd reaches the end of the array.",
      "Logically consistent between reachability (canJump) and minimum jumps (minJumps)."
    ],
    limitations: [
      "Assumes forward jumps only (no backward steps)."
    ],
    edgeCases: [
      "Empty array `[]` or single-element array `[0]`: already at destination -> `canJump = true`, `minJumps = 0`.",
      "Unreachable destination like `[3, 2, 1, 0, 4]` or `[0, 2]`: boundary cannot advance -> `canJump = false`, `minJumps = -1`.",
      "Trailing zeros that are jumped over like `[2, 0, 0]`: `canJump = true`, `minJumps = 1`."
    ],
    practiceProblems: [
      { title: "55. Jump Game", difficulty: "Medium", link: "https://leetcode.com/problems/jump-game/" },
      { title: "45. Jump Game II", difficulty: "Medium", link: "https://leetcode.com/problems/jump-game-ii/" },
      { title: "134. Gas Station", difficulty: "Medium", link: "https://leetcode.com/problems/gas-station/" }
    ]
  },

  "huffman-coding": {
    id: "huffman-coding",
    title: "Huffman Coding (Lossless Data Compression Tree)",
    category: "greedy",
    categoryTitle: "Greedy Algorithms",
    subcategory: "Data Compression",
    slug: "huffman-coding",
    difficulty: "Hard",
    hasVisualizer: false,
    shortDescription: "Optimal prefix-free variable-length entropy coding using a min-heap priority queue to compress text based on character frequency.",
    problemStatement: "Given a set of characters and their frequencies of occurrence, construct a Huffman Tree and generate optimal prefix-free binary codes such that the expected message length is minimized.",
    realWorldApplication: "JPEG image encoding, MP3 audio compression, GZIP/ZIP Deflate compression standard, and HTTP/2 HPACK header compression.",
    prerequisites: ["Min-Priority Queue / Binary Heap", "Binary Tree construction", "Prefix-free coding theory"],
    stepByStepExplanation: [
      "Create a leaf node for each unique character with its frequency.",
      "Insert all leaf nodes into a min-priority queue ordered by frequency.",
      "While priority queue has more than 1 node:",
      "- Extract the two nodes with the lowest frequencies (x and y).",
      "- Create a new internal node with frequency `x.freq + y.freq`, setting left child to x and right child to y.",
      "- Insert the new internal node back into the priority queue.",
      "The single remaining node in the priority queue is the root of the Huffman Tree.",
      "Traverse from root to leaves: assign '0' for left branches and '1' for right branches to form prefix codes."
    ],
    pseudocode: `function buildHuffmanTree(chars, freqs):
    pq = MinPriorityQueue()
    for each char c with freq f:
        pq.insert(Node(c, f))
    while pq.size() > 1:
        left = pq.extractMin()
        right = pq.extractMin()
        parent = Node(null, left.freq + right.freq)
        parent.left = left
        parent.right = right
        pq.insert(parent)
    return pq.extractMin()`,
    javaImplementation: `import java.util.*;

public class HuffmanCoding {
    // Huffman Tree Node
    public static class HuffmanNode implements Comparable<HuffmanNode> {
        char data;
        int frequency;
        HuffmanNode left, right;

        public HuffmanNode(char data, int frequency) {
            this.data = data;
            this.frequency = frequency;
            this.left = null;
            this.right = null;
        }

        @Override
        public int compareTo(HuffmanNode other) {
            return Integer.compare(this.frequency, other.frequency);
        }

        public boolean isLeaf() {
            return left == null && right == null;
        }
    }

    // Build Huffman Tree and generate prefix codes
    public static Map<Character, String> generateHuffmanCodes(char[] charArray, int[] charFreq) {
        PriorityQueue<HuffmanNode> pq = new PriorityQueue<>();

        // 1. Add all leaf nodes to min-heap
        for (int i = 0; i < charArray.length; i++) {
            pq.offer(new HuffmanNode(charArray[i], charFreq[i]));
        }

        // 2. Greedily combine two smallest frequency subtrees
        while (pq.size() > 1) {
            HuffmanNode left = pq.poll();
            HuffmanNode right = pq.poll();

            // Internal node has non-character marker '-' and combined frequency
            HuffmanNode combined = new HuffmanNode('-', left.frequency + right.frequency);
            combined.left = left;
            combined.right = right;

            pq.offer(combined);
        }

        // 3. Root of Huffman Tree
        HuffmanNode root = pq.poll();

        // 4. Traverse tree to build prefix code map
        Map<Character, String> codeMap = new TreeMap<>();
        buildCodes(root, "", codeMap);
        return codeMap;
    }

    private static void buildCodes(HuffmanNode node, String code, Map<Character, String> codeMap) {
        if (node == null) return;

        if (node.isLeaf()) {
            codeMap.put(node.data, code.isEmpty() ? "0" : code);
            return;
        }

        buildCodes(node.left, code + "0", codeMap);
        buildCodes(node.right, code + "1", codeMap);
    }

    public static void main(String[] args) {
        char[] chars = {'a', 'b', 'c', 'd', 'e', 'f'};
        int[] freqs = {5, 9, 12, 13, 16, 45};

        System.out.println("Character Frequencies: [a:5, b:9, c:12, d:13, e:16, f:45]");
        Map<Character, String> codes = generateHuffmanCodes(chars, freqs);

        System.out.println("\\nGenerated Variable-Length Prefix Codes:");
        for (Map.Entry<Character, String> entry : codes.entrySet()) {
            System.out.printf("  Char '%c' (Freq: %2d) -> Code: %-6s (Length: %d bits)%n",
                entry.getKey(), getFreq(entry.getKey(), chars, freqs), entry.getValue(), entry.getValue().length());
        }

        System.out.println("\\nNotice that the most frequent character ('f', freq 45) gets the shortest code (1 bit)!");
    }

    private static int getFreq(char c, char[] chars, int[] freqs) {
        for (int i = 0; i < chars.length; i++) {
            if (chars[i] == c) return freqs[i];
        }
        return 0;
    }
}`,
    sampleInput: "Characters: ['a', 'b', 'c', 'd', 'e', 'f']; Frequencies: [5, 9, 12, 13, 16, 45]",
    expectedOutput: "Character Frequencies: [a:5, b:9, c:12, d:13, e:16, f:45]\n\nGenerated Variable-Length Prefix Codes:\n  Char 'a' (Freq:  5) -> Code: 1100   (Length: 4 bits)\n  Char 'b' (Freq:  9) -> Code: 1101   (Length: 4 bits)\n  Char 'c' (Freq: 12) -> Code: 100    (Length: 3 bits)\n  Char 'd' (Freq: 13) -> Code: 101    (Length: 3 bits)\n  Char 'e' (Freq: 16) -> Code: 111    (Length: 3 bits)\n  Char 'f' (Freq: 45) -> Code: 0      (Length: 1 bits)\n\nNotice that the most frequent character ('f', freq 45) gets the shortest code (1 bit)!",
    codeExplanation: "1. The min-heap extracts the two lowest frequencies (5 and 9) first, placing them deep in the tree.\n2. The high frequency character 'f' (freq 45) remains high up near the root, receiving the single bit '0'.\n3. Because every code corresponds to a leaf, no code is a prefix of another code (prefix-free property), allowing unambiguous decompression without separator characters.\n4. Compresses standard 8-bit ASCII down to near-optimal Shannon entropy.",
    timeComplexity: {
      best: "O(n log n) - n insertions and extractions from priority queue.",
      average: "O(n log n) - Priority queue operations dominate.",
      worst: "O(n log n) - Standard time bound.",
      note: "If frequencies are pre-sorted, two queues can construct the tree in linear O(n) time."
    },
    spaceComplexity: {
      value: "O(n)",
      note: "Priority queue and tree nodes bounded by 2n - 1 total nodes."
    },
    advantages: [
      "Provably optimal prefix code for character-by-character encoding.",
      "Lossless compression guarantees exact data reconstruction.",
      "Universal algorithm powering modern file compression formats."
    ],
    limitations: [
      "Requires transmitting or storing the Huffman codebook/tree header with the compressed message.",
      "Does not capture multi-character patterns (LZ77/LZW is superior for text repetition)."
    ],
    edgeCases: [
      "Single unique character text: assigned a 1-bit code '0'.",
      "All characters have identical frequencies: produces a balanced full binary tree."
    ],
    practiceProblems: [
      { title: "Huffman Encoding (GeeksforGeeks)", difficulty: "Medium", link: "https://www.geeksforgeeks.org/problems/huffman-encoding3345/1" },
      { title: "621. Task Scheduler", difficulty: "Medium", link: "https://leetcode.com/problems/task-scheduler/" },
      { title: "767. Reorganize String", difficulty: "Medium", link: "https://leetcode.com/problems/reorganize-string/" }
    ]
  }
};
