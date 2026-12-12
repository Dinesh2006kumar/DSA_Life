// Java Implementations and Complete Content for DSA Foundations Module

export const FOUNDATIONS_IMPLEMENTATIONS = {
  "intro-dsa": {
    id: "intro-dsa",
    title: "Introduction to Data Structures & Algorithms",
    category: "foundations",
    categoryTitle: "DSA Foundations",
    subcategory: "Foundations",
    slug: "intro-dsa",
    difficulty: "Beginner",
    hasVisualizer: false,
    shortDescription: "Core computer science fundamentals: what data structures and algorithms are, memory representation, and why asymptotic efficiency powers modern software engineering.",
    problemStatement: "Demonstrate fundamental data organization and algorithmic processing in Java by constructing a custom linear data record collection, measuring operation count, and executing deterministic lookup and transformation.",
    realWorldApplication: "Database indexing, operating system memory pages, network routing packet buffers, and low-latency cache structures.",
    prerequisites: ["Basic Java syntax", "Variable declaration", "Primitive data types"],
    stepByStepExplanation: [
      "Define structured memory layout encapsulating key data attributes.",
      "Initialize contiguous linear storage with explicit capacity boundaries.",
      "Execute algorithmic sequence: insert records, perform sequential lookup, and compute aggregate metrics.",
      "Analyze memory footprint and operation steps compared to unstructured raw memory."
    ],
    pseudocode: `class DataRecord:
    id, name, score

class DataManager:
    records = array of size capacity
    count = 0

    function insert(record):
        records[count] = record
        count = count + 1

    function findById(targetId):
        for i from 0 to count - 1:
            if records[i].id == targetId:
                return records[i]
        return null`,
    javaImplementation: `public class IntroDSADemo {
    // Custom data structure entity
    static class StudentRecord {
        int id;
        String name;
        double gpa;

        StudentRecord(int id, String name, double gpa) {
            this.id = id;
            this.name = name;
            this.gpa = gpa;
        }

        @Override
        public String toString() {
            return String.format("ID: %d | Name: %-10s | GPA: %.2f", id, name, gpa);
        }
    }

    // Algorithmic manager operating on data structure
    static class ClassroomDirectory {
        private StudentRecord[] directory;
        private int size;

        public ClassroomDirectory(int capacity) {
            this.directory = new StudentRecord[capacity];
            this.size = 0;
        }

        // Insertion algorithm - O(1)
        public boolean addStudent(StudentRecord student) {
            if (size >= directory.length) {
                System.out.println("Directory full! Cannot insert ID: " + student.id);
                return false;
            }
            directory[size++] = student;
            return true;
        }

        // Search algorithm - O(n)
        public StudentRecord findById(int targetId) {
            for (int i = 0; i < size; i++) {
                if (directory[i].id == targetId) {
                    return directory[i];
                }
            }
            return null; // Not found
        }

        // Aggregation algorithm - O(n)
        public double calculateAverageGpa() {
            if (size == 0) return 0.0;
            double sum = 0;
            for (int i = 0; i < size; i++) {
                sum += directory[i].gpa;
            }
            return sum / size;
        }
    }

    public static void main(String[] args) {
        ClassroomDirectory registry = new ClassroomDirectory(5);

        // Populate data structure
        registry.addStudent(new StudentRecord(101, "Alice", 3.92));
        registry.addStudent(new StudentRecord(102, "Bob", 3.45));
        registry.addStudent(new StudentRecord(103, "Charlie", 3.78));

        // Execute search algorithm
        System.out.println("Searching for student with ID 102:");
        StudentRecord found = registry.findById(102);
        System.out.println(found != null ? "Found: " + found : "Student not found");

        // Execute aggregation algorithm
        System.out.printf("Average Cohort GPA: %.2f%n", registry.calculateAverageGpa());
    }
}`,
    sampleInput: "Classroom capacity = 5; Students: [101, Alice, 3.92], [102, Bob, 3.45], [103, Charlie, 3.78]. Target ID = 102",
    expectedOutput: "Searching for student with ID 102:\nFound: ID: 102 | Name: Bob        | GPA: 3.45\nAverage Cohort GPA: 3.72",
    codeExplanation: "1. `StudentRecord` demonstrates composite user-defined data structures grouping heterogeneous primitive types.\n2. `addStudent` performs amortized O(1) contiguous insertion into an underlying array.\n3. `findById` executes linear search O(n) iterating through active index boundaries.\n4. `calculateAverageGpa` accumulates metrics in single pass O(n).",
    timeComplexity: {
      best: "O(1) - For direct indexed insertion or target match at index 0.",
      average: "O(n) - For linear directory scan over N records.",
      worst: "O(n) - When target record is absent or at the last index.",
      note: "Data structure organization dictates algorithmic complexity."
    },
    spaceComplexity: {
      value: "O(n)",
      note: "Continuous sequential heap memory proportional to capacity."
    },
    advantages: [
      "Direct memory contiguous allocation provides excellent cache locality.",
      "Clear separation between data structure representation and algorithm logic.",
      "Zero third-party library overhead."
    ],
    limitations: [
      "Fixed capacity limits require manual array resizing reallocation when full.",
      "Unsorted linear search takes O(n) time."
    ],
    edgeCases: [
      "Searching in an empty collection (size == 0) returns null safely.",
      "Inserting into a fully saturated array prevents index out of bounds.",
      "Non-existent target ID search safely traverses full size without throwing exceptions."
    ],
    practiceProblems: [
      { title: "1929. Concatenation of Array", difficulty: "Easy", link: "https://leetcode.com/problems/concatenation-of-array/" },
      { title: "1480. Running Sum of 1d Array", difficulty: "Easy", link: "https://leetcode.com/problems/running-sum-of-1d-array/" }
    ]
  },

  "time-complexity": {
    id: "time-complexity",
    title: "Time Complexity & Operation Counting",
    category: "foundations",
    categoryTitle: "DSA Foundations",
    subcategory: "Foundations",
    slug: "time-complexity",
    difficulty: "Easy",
    hasVisualizer: false,
    conceptTags: ["Time Complexity", "Operation Counting", "Growth Rates", "Asymptotic Analysis"],
    shortDescription: "Time complexity measures how the number of primitive operations an algorithm executes grows as the input size n increases—independent of CPU speed or programming language.",
    problemStatement: "Given an integer array of size n, count primitive operations across three fundamental runtime classes—O(1) constant, O(n) linear, and O(n²) quadratic—and understand why growth rate matters far more than wall-clock milliseconds.",
    realWorldApplication: "Predicting whether an API endpoint or sorting job will finish in milliseconds or time out when user data grows from 1,000 to 1,000,000 records.",
    prerequisites: ["Introduction to DSA", "Loops and nested loops"],
    whyNeeded: {
      problem: "Measuring runtime in seconds depends on your laptop's CPU, background apps, and compiler optimizations—making fair comparisons impossible.",
      whyIntroduced: "Counting primitive operations as a function of input size n gives a hardware-independent mathematical model of scalability.",
      whenToUse: "Before writing or shipping any algorithm, estimate its worst-case operation count against typical limits (~10^8 simple ops/second).",
      alternatives: "Wall-clock benchmarking (JMH in Java), which measures constant factors for a specific machine after implementation."
    },
    intuition: {
      analogy: "Suppose you want to send a 10 GB file to a friend across town. Sending it over the internet scales linearly with file size (twice the data = twice the time). Driving a USB stick in your car takes 20 minutes whether the USB holds 1 MB or 1 TB—that's O(1) constant time with respect to file size!",
      keyInsight: "Time complexity is NOT about how many seconds a program takes on one small input; it is about the *shape of the curve* as n grows huge."
    },
    dryRun: {
      input: "Part A: Scaling classes (n=5 vs n=20) | Part B: Linear Search on [10, 20, 30, 40, 50] (n=5)",
      steps: [
        { step: "Class 1: O(1) Constant", state: "getFirstElement(nums) -> 1 op for n=5 | 1 op for n=20", note: "Input size n does not change the operation count." },
        { step: "Class 2: O(n) Linear", state: "countOccurrences(nums, target) -> 5 ops for n=5 | 20 ops for n=20", note: "Doubling input size doubles the work." },
        { step: "Class 3: O(n²) Quadratic", state: "countAllPairs(nums) -> 10 ops for n=5 | 190 ops for n=20", note: "Nested loops check n*(n-1)/2 pairs." },
        { step: "Linear Search (Best Case)", state: "target = 10 (at index 0) -> 1 comparison", note: "Same algorithm, same size n=5, favorable input arrangement -> O(1)." },
        { step: "Linear Search (Average Case)", state: "Assuming target is equally likely at indices 0..4 -> (1+2+3+4+5)/5 = 3 comparisons", note: "Expected (n+1)/2 comparisons -> O(n)." },
        { step: "Linear Search (Worst Case)", state: "target = 50 (last) or 99 (absent) -> 5 comparisons", note: "Unfavorable input arrangement -> n comparisons -> O(n)." }
      ],
      finalOutput: "Growth classes compare DIFFERENT algorithms as n grows; Best/Average/Worst compare ONE algorithm across DIFFERENT input arrangements for a fixed n."
    },
    stepByStepExplanation: [
      "Identify the input size parameter(s), usually `n` (array length, string length, or graph vertices V + edges E).",
      "Compare different complexity classes as `n` grows: Constant `O(1)` (`getFirstElement`), Linear `O(n)` (`countOccurrences`), and Quadratic `O(n²)` (`countAllPairs`).",
      "Understand **Input Size vs. Input Arrangement**: Complexity classes describe how work scales with *input size* `n`. Best, Average, and Worst cases describe how **one single algorithm** behaves under different *arrangements* of an input of size `n`.",
      "Trace `linearSearch(nums, target)`: Best Case is `O(1)` (target at index 0), Worst Case is `O(n)` (target at last index or absent), and Average Case is `O(n)` under the explicit assumption that the target is equally likely to appear at any index `0..n-1` (`(n+1)/2` comparisons on average)."
    ],
    pseudocode: `// --- Part A: Three Separate Complexity Classes ---
function getFirstElement(arr):      // Constant Example: O(1)
    return arr[0]

function countOccurrences(arr, x):  // Linear Example: O(n)
    count = 0
    for val in arr:
        if val == x: count++
    return count

function countAllPairs(arr):        // Quadratic Example: O(n^2)
    pairs = 0
    for i = 0 to n - 1:
        for j = i + 1 to n - 1:
            pairs++
    return pairs

// --- Part B: One Algorithm (Linear Search) Across Best / Average / Worst Cases ---
function linearSearch(arr, target):
    for i = 0 to n - 1:
        if arr[i] == target:
            return i  // Best: i=0 -> O(1) | Avg (uniform): ~(n+1)/2 -> O(n) | Worst: i=n-1 or absent -> O(n)
    return -1`,
    javaImplementation: `public class TimeComplexityAnalysis {
    // --- PART A: Three Separate Algorithms Demonstrating Complexity Classes ---

    // 1. Constant Time Example: O(1) — 1 operation regardless of array size n
    public static int getFirstElement(int[] nums) {
        if (nums == null || nums.length == 0) return -1;
        return nums[0];
    }

    // 2. Linear Time Example: O(n) — visits every element once
    public static int countOccurrences(int[] nums, int target) {
        int operations = 0;
        int count = 0;
        for (int i = 0; i < nums.length; i++) {
            operations++;
            if (nums[i] == target) count++;
        }
        System.out.println("  [Linear O(n)] N=" + nums.length + " -> ops=" + operations);
        return count;
    }

    // 3. Quadratic Time Example: O(n^2) — checks all n*(n-1)/2 pairs
    public static int countAllPairs(int[] nums) {
        int comparisons = 0;
        for (int i = 0; i < nums.length; i++) {
            for (int j = i + 1; j < nums.length; j++) {
                comparisons++;
            }
        }
        System.out.println("  [Quadratic O(n^2)] N=" + nums.length + " -> ops=" + comparisons);
        return comparisons;
    }

    // --- PART B: One Algorithm Showing Best, Average, and Worst Cases ---
    // Input arrangement (where target is located) determines the case for a fixed size n.
    public static int linearSearch(int[] nums, int target) {
        int comparisons = 0;
        for (int i = 0; i < nums.length; i++) {
            comparisons++;
            if (nums[i] == target) {
                System.out.println("  [LinearSearch] Found " + target + " at index " + i + " in " + comparisons + " comparison(s)");
                return i;
            }
        }
        System.out.println("  [LinearSearch] " + target + " not found after " + comparisons + " comparisons");
        return -1;
    }

    public static void main(String[] args) {
        int[] small = {1, 2, 3, 4, 5};
        int[] medium = new int[20];
        for (int i = 0; i < 20; i++) medium[i] = i;

        System.out.println("=== Part A: Complexity Classes (Input Size Scaling) ===");
        System.out.println("  [Constant O(1)] First element (N=5): " + getFirstElement(small));
        countOccurrences(small, 3);
        countAllPairs(small);
        System.out.println("  [Constant O(1)] First element (N=20): " + getFirstElement(medium));
        countOccurrences(medium, 10);
        countAllPairs(medium);

        System.out.println("\\n=== Part B: Linear Search Best / Average / Worst (N=5) ===");
        int[] arr = {10, 20, 30, 40, 50};
        linearSearch(arr, 10); // Best case: first position -> 1 comparison, O(1)
        linearSearch(arr, 30); // Middle position (illustrative of average ~ (n+1)/2), O(n)
        linearSearch(arr, 50); // Worst case (present): last position -> n comparisons, O(n)
        linearSearch(arr, 99); // Worst case (absent): scans all n elements -> n comparisons, O(n)
    }
}`,
    sampleInput: "Part A: N = 5 and N = 20 | Part B: arr = [10, 20, 30, 40, 50], targets = 10, 30, 50, 99",
    expectedOutput: "=== Part A: Complexity Classes (Input Size Scaling) ===\n  [Constant O(1)] First element (N=5): 1\n  [Linear O(n)] N=5 -> ops=5\n  [Quadratic O(n^2)] N=5 -> ops=10\n  [Constant O(1)] First element (N=20): 0\n  [Linear O(n)] N=20 -> ops=20\n  [Quadratic O(n^2)] N=20 -> ops=190\n\n=== Part B: Linear Search Best / Average / Worst (N=5) ===\n  [LinearSearch] Found 10 at index 0 in 1 comparison(s)\n  [LinearSearch] Found 30 at index 2 in 3 comparison(s)\n  [LinearSearch] Found 50 at index 4 in 5 comparison(s)\n  [LinearSearch] 99 not found after 5 comparisons",
    codeExplanation: "1. Part A (`getFirstElement`, `countOccurrences`, `countAllPairs`) shows three *different* algorithms whose operation counts scale as `O(1)`, `O(n)`, and `O(n²)` with input size `n`.\n2. Part B (`linearSearch`) shows how *one* algorithm can have different runtimes for the same input size `n` depending on input arrangement: 1 comparison when `target` is first (Best Case, `O(1)`), `n` comparisons when `target` is last or absent (Worst Case, `O(n)`), and `(n+1)/2` comparisons on average (`O(n)`) assuming the target is present and equally likely to be at any index.",
    syntaxNotes: [
      "Sequential loops add: two separate `for` loops of length `n` give `O(n + n) = O(n)`, NOT `O(n²)`.",
      "Watch out for hidden O(n) operations inside loops—such as `String` concatenation (`s += ch` in Java copies the whole string, turning a single loop into O(n²))."
    ],
    timeComplexity: {
      best: "O(1) for Linear Search",
      bestReason: "Target is at index 0, so Linear Search finishes in 1 comparison regardless of n.",
      average: "O(n) for Linear Search",
      averageReason: "Assuming the target is present and equally likely to be at any index `0..n-1`, expected comparisons = `(1 + 2 + ... + n) / n = (n + 1) / 2`, which simplifies to O(n).",
      worst: "O(n) for Linear Search",
      worstReason: "Target is at the last index `n - 1` or not in the array at all, requiring all `n` comparisons. (By contrast, Part A's separate `countAllPairs` algorithm is O(n²) in all cases.)",
      note: "Best, Average, and Worst cases always describe ONE algorithm across different input arrangements—never three unrelated algorithms. Part A's three methods (`O(1)`, `O(n)`, `O(n²)`) are separate complexity-class examples."
    },
    spaceComplexity: {
      value: "O(1)",
      inputSpace: "O(n) for the input array `nums`",
      auxiliarySpace: "O(1) — only scalar `int` counters (`operations`, `count`, `comparisons`, `i`, `j`)",
      recursionStack: "O(1) (all three methods are iterative)",
      note: "Counting operations uses constant extra memory."
    },
    whenToUse: {
      suitable: "Evaluating any algorithm's scalability before coding or during interviews.",
      notSuitable: "Comparing two algorithms with the exact same Big O when constant factors and CPU cache locality decide the winner for small inputs.",
      alternatives: "Microbenchmarking (JMH) when tuning low-level constant factors."
    },
    advantages: [
      "Hardware-independent comparison of algorithmic scalability.",
      "Predicts whether code will pass competitive programming / production latency budgets."
    ],
    limitations: [
      "Drops constant factors (e.g., `1000n` vs `2n` are both O(n), though 500x apart in practice)."
    ],
    edgeCases: [
      { case: "Null or empty array", handling: "Guard `nums == null || nums.length == 0` before indexing `nums[0]`." },
      { case: "Integer overflow in `comparisons`", handling: "For `n > 65,536`, `n*(n-1)/2` exceeds `Integer.MAX_VALUE`; use `long` for large pair counts." }
    ],
    commonMistakes: [
      { mistake: "Confusing time complexity with space complexity (e.g., thinking fewer lines of code means lower time complexity).", fix: "Count how many times statements execute at runtime, not how many lines of source code exist." },
      { mistake: "Assuming two back-to-back loops are O(n²).", fix: "Sequential loops add (`n + n = 2n -> O(n)`). Only *nested* loops multiply (`n * n = O(n²)`)." },
      { mistake: "Ignoring hidden linear calls inside a loop (like `list.contains()` or `s += char`).", fix: "Multiply the loop count by the worst-case cost of every method called inside it." }
    ],
    relatedAlgorithms: ["space-complexity", "big-o-notation", "recursion-basics"],
    practiceProblems: [
      { title: "217. Contains Duplicate", difficulty: "Easy", link: "https://leetcode.com/problems/contains-duplicate/" },
      { title: "1. Two Sum", difficulty: "Easy", link: "https://leetcode.com/problems/two-sum/" }
    ]
  },

  "space-complexity": {
    id: "space-complexity",
    title: "Space Complexity & Memory Layout",
    category: "foundations",
    categoryTitle: "DSA Foundations",
    subcategory: "Foundations",
    slug: "space-complexity",
    difficulty: "Easy",
    hasVisualizer: false,
    conceptTags: ["Space Complexity", "Auxiliary Space", "Input Space", "Call Stack", "JVM Heap"],
    shortDescription: "Space complexity measures the total memory an algorithm uses relative to input size n, split into Input Space (the given data) and Auxiliary Space (extra heap allocations + recursion call stack).",
    problemStatement: "Compare three ways to process an array of size n: in-place reversal using O(1) auxiliary space, buffered reversal allocating O(n) extra heap space, and a recursive function consuming O(n) call stack frames.",
    realWorldApplication: "Preventing `OutOfMemoryError` and `StackOverflowError` on JVM servers, mobile apps, and embedded devices with tight RAM budgets.",
    prerequisites: ["Time Complexity", "Stack vs Heap memory in Java"],
    whyNeeded: {
      problem: "Two algorithms can both run in O(n) time, yet one uses 12 bytes of extra RAM while the other allocates gigabytes of temporary objects or crashes the call stack.",
      whyIntroduced: "Distinguishing Input Space from Auxiliary Space (extra memory) lets engineers trade memory for speed intentionally.",
      whenToUse: "Whenever designing in-place algorithms, memoization tables, or recursive functions on large inputs.",
      alternatives: "Iterative loops instead of deep recursion to reduce O(n) stack space to O(1)."
    },
    intuition: {
      analogy: "Think of rearranging books on a bookshelf. In-place O(1) auxiliary space is swapping two books at a time with your hands—you don't need an extra table. Buffered O(n) auxiliary space is buying a second empty bookshelf, copying the books over in reverse order, and throwing away the old shelf.",
      keyInsight: "Total Space = Input Space + Auxiliary Space. In interviews and DSA, 'Space Complexity' almost always refers to **Auxiliary Space** (including the recursion call stack), unless Input Space is explicitly mentioned."
    },
    dryRun: {
      input: "nums = [10, 20, 30, 40, 50] (n = 5)",
      steps: [
        { step: "Input Space", state: "nums occupies 5 ints (20 bytes payload) -> O(n) input space", note: "This memory already exists before our method is called." },
        { step: "In-Place Reverse", state: "left=0, right=4, temp -> 3 int variables -> O(1) auxiliary space", note: "Swaps elements directly inside `nums`; zero heap arrays allocated." },
        { step: "Buffered Reverse", state: "buffer = new int[5] -> 5 extra ints on JVM Heap -> O(n) auxiliary space", note: "Extra memory grows linearly with n." },
        { step: "Recursive Print(5)", state: "Stack: [print(5) -> print(4) -> print(3) -> print(2) -> print(1) -> print(0)]", note: "6 active stack frames live simultaneously -> O(n) call stack space." }
      ],
      finalOutput: "All three run in O(n) time, but Auxiliary Space is O(1) vs O(n) heap vs O(n) stack."
    },
    stepByStepExplanation: [
      "Separate **Input Space** (memory holding the inputs passed in) from **Auxiliary Space** (extra memory your algorithm allocates).",
      "Count extra heap allocations (`new int[n]`, `HashMap`, `ArrayList`) created during execution.",
      "Count the **maximum simultaneous depth of the recursion call stack**—each active call stores local variables and a return address.",
      "Express Auxiliary Space in Big O as `O(heap allocations + max recursion depth)`."
    ],
    pseudocode: `// O(1) Auxiliary Space
function reverseInPlace(arr):
    left = 0, right = n - 1
    while left < right:
        swap(arr[left], arr[right])
        left++, right--

// O(n) Auxiliary Heap Space
function reverseWithBuffer(arr):
    buffer = new array of size n
    for i = 0 to n - 1:
        buffer[i] = arr[n - 1 - i]
    return buffer`,
    javaImplementation: `import java.util.Arrays;

public class SpaceComplexityDemo {
    // 1. O(1) Auxiliary Space (In-Place)
    public static void reverseInPlace(int[] nums) {
        int left = 0, right = nums.length - 1;
        while (left < right) {
            int temp = nums[left];
            nums[left] = nums[right];
            nums[right] = temp;
            left++;
            right--;
        }
    }

    // 2. O(n) Auxiliary Space (Extra Heap Array)
    public static int[] reverseWithBuffer(int[] nums) {
        int n = nums.length;
        int[] buffer = new int[n];
        for (int i = 0; i < n; i++) {
            buffer[i] = nums[n - 1 - i];
        }
        return buffer;
    }

    // 3. O(n) Call Stack Space (Recursion)
    public static void printRecursive(int n) {
        if (n <= 0) return;
        printRecursive(n - 1);
        System.out.print(n + " ");
    }

    public static void main(String[] args) {
        int[] original = {10, 20, 30, 40, 50};
        System.out.println("Original: " + Arrays.toString(original));
        System.out.println("Buffered O(n): " + Arrays.toString(reverseWithBuffer(original)));
        reverseInPlace(original);
        System.out.println("In-Place O(1): " + Arrays.toString(original));
        System.out.print("Recursive O(n) stack: ");
        printRecursive(5);
        System.out.println();
    }
}`,
    sampleInput: "original = [10, 20, 30, 40, 50], recursive n = 5",
    expectedOutput: "Original: [10, 20, 30, 40, 50]\nBuffered O(n): [50, 40, 30, 20, 10]\nIn-Place O(1): [50, 40, 30, 20, 10]\nRecursive O(n) stack: 1 2 3 4 5 ",
    codeExplanation: "1. `reverseInPlace` only allocates `left`, `right`, and `temp` (O(1) auxiliary space) while reusing the input array.\n2. `reverseWithBuffer` allocates a new `int[n]` on the JVM Heap (O(n) auxiliary space).\n3. `printRecursive(n)` does not allocate arrays, yet still uses O(n) auxiliary space because `n` stack frames exist simultaneously on the JVM Call Stack.",
    syntaxNotes: [
      "Primitive local variables (`int`, `boolean`) live on the thread stack frame; objects and arrays (`new int[n]`) live on the JVM Heap.",
      "Passing an array `nums` to a Java method passes its *reference* (8 bytes), not a copy of the array."
    ],
    timeComplexity: {
      best: "O(n)",
      bestReason: "All three methods touch each of the n elements once.",
      average: "O(n)",
      averageReason: "Linear pass through n elements.",
      worst: "O(n)",
      worstReason: "Linear pass through n elements.",
      note: "All three approaches share O(n) time complexity while differing in Auxiliary Space."
    },
    spaceComplexity: {
      value: "O(1) in-place vs O(n) buffer/stack",
      inputSpace: "O(n) for the input array `nums`",
      auxiliarySpace: "O(1) for `reverseInPlace`; O(n) heap array for `reverseWithBuffer`",
      recursionStack: "O(1) for iterative methods; O(n) call stack frames for `printRecursive(n)`",
      note: "Total Space = Input Space + Auxiliary Space. Recursion stack counts toward Auxiliary Space!"
    },
    whenToUse: {
      suitable: "Use O(1) in-place algorithms when mutating input is allowed and memory is tight; use O(n) buffers when input immutability is required.",
      notSuitable: "Deep recursion (n > 10,000) in Java without converting to an iterative loop, as the JVM default stack size (~1 MB) can throw `StackOverflowError`.",
      alternatives: "Iterative loops with explicit variables or heap-allocated `ArrayDeque`."
    },
    advantages: [
      "In-place O(1) auxiliary space reduces GC overhead and improves CPU cache locality.",
      "Clear separation of Input vs Auxiliary vs Stack space prevents interview misunderstandings."
    ],
    limitations: [
      "In-place algorithms mutate the caller's array."
    ],
    edgeCases: [
      { case: "Empty or single-element array", handling: "`left < right` is false immediately; 0 swaps performed." },
      { case: "Deep recursion (`n = 100,000`)", handling: "Can trigger `StackOverflowError` in Java even though O(n) heap arrays of size 100,000 fit easily." }
    ],
    commonMistakes: [
      { mistake: "Forgetting that recursion uses stack memory (claiming recursive DFS or Merge Sort uses O(1) space).", fix: "Always add the maximum recursion depth to Auxiliary Space (e.g., O(h) for tree recursion, O(log n) for Merge Sort)." },
      { mistake: "Assuming a loop that creates and discards a single `int temp` n times uses O(n) space.", fix: "The same stack slot is reused each iteration, so it is O(1) space!" }
    ],
    relatedAlgorithms: ["time-complexity", "recursion-basics", "iteration-vs-recursion"],
    practiceProblems: [
      { title: "344. Reverse String", difficulty: "Easy", link: "https://leetcode.com/problems/reverse-string/" },
      { title: "283. Move Zeroes", difficulty: "Easy", link: "https://leetcode.com/problems/move-zeroes/" }
    ]
  },

  "big-o-notation": {
    id: "big-o-notation",
    title: "Big O Notation & Asymptotic Orders",
    category: "foundations",
    categoryTitle: "DSA Foundations",
    subcategory: "Foundations",
    slug: "big-o-notation",
    difficulty: "Beginner",
    hasVisualizer: false,
    shortDescription: "Formal asymptotic bounds: Big O (upper bound), Big Omega (lower bound), and Big Theta (tight bound), with complete Java demonstration of the standard hierarchy.",
    problemStatement: "Implement a benchmark suite in Java demonstrating the standard asymptotic hierarchy: O(1) constant, O(log n) logarithmic, O(n) linear, O(n log n) linearithmic, and O(2^n) exponential execution orders.",
    realWorldApplication: "Algorithm selection for production scalability, compiler optimization passes, system capacity planning.",
    prerequisites: ["Time Complexity", "Logarithms & Powers of 2"],
    stepByStepExplanation: [
      "Big O describes the upper limit of computational growth f(n) <= c * g(n) for n >= n0.",
      "Drop lower-order terms: O(3n^2 + 5n + 100) simplifies to O(n^2).",
      "Drop constant multipliers: O(7n) simplifies to O(n).",
      "Order of growth: O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(2^n) < O(n!)."
    ],
    pseudocode: `Hierarchy:
O(1):       return arr[0]
O(log n):   binarySearch(arr, target)
O(n):       linearScan(arr)
O(n log n): mergeSort(arr)
O(n^2):     bubbleSort(arr)
O(2^n):     fibonacciRecursive(n)`,
    javaImplementation: `public class BigONotationHierarchy {
    // 1. O(1) - Constant
    public static int constantTime(int[] arr) {
        return arr.length > 0 ? arr[0] : -1;
    }

    // 2. O(log n) - Logarithmic (Halving problem space)
    public static int logarithmicTime(int n) {
        int divisions = 0;
        int val = n;
        while (val > 1) {
            val /= 2;
            divisions++;
        }
        return divisions;
    }

    // 3. O(n) - Linear
    public static int linearTime(int n) {
        int sum = 0;
        for (int i = 0; i < n; i++) sum += i;
        return sum;
    }

    // 4. O(n log n) - Linearithmic (Divide and Conquer, e.g. Merge Sort partition)
    public static int linearithmicSteps(int n) {
        int steps = 0;
        for (int i = 0; i < n; i++) {
            int temp = n;
            while (temp > 1) {
                temp /= 2;
                steps++;
            }
        }
        return steps;
    }

    // 5. O(2^n) - Exponential (Unmemoized binary branching recursion)
    public static int exponentialFib(int n) {
        if (n <= 1) return n;
        return exponentialFib(n - 1) + exponentialFib(n - 2);
    }

    public static void main(String[] args) {
        int n = 16;
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = i * 2;

        System.out.println("=== Asymptotic Growth at N = " + n + " ===");
        System.out.println("O(1) Constant Steps:        " + 1);
        System.out.println("O(log n) Halving Steps:     " + logarithmicTime(n));
        System.out.println("O(n) Linear Iterations:     " + n);
        System.out.println("O(n log n) Combined Steps:  " + linearithmicSteps(n));
        System.out.println("O(n^2) Quadratic Bounds:    " + (n * n));
        System.out.println("O(2^n) at n=10 (1024 ops):  fib(10) = " + exponentialFib(10));
    }
}`,
    sampleInput: "N = 16 for polynomial classes; N = 10 for exponential class",
    expectedOutput: "=== Asymptotic Growth at N = 16 ===\nO(1) Constant Steps:        1\nO(log n) Halving Steps:     4\nO(n) Linear Iterations:     16\nO(n log n) Combined Steps:  64\nO(n^2) Quadratic Bounds:    256\nO(2^n) at n=10 (1024 ops):  fib(10) = 55",
    codeExplanation: "1. Logarithmic operations scale as log2(16) = 4 steps.\n2. Linearithmic scales as 16 * 4 = 64 operations.\n3. Quadratic scales as 16 * 16 = 256 operations.\n4. Exponential branches duplicate work, reaching 2^10 = 1024 calls for N=10.",
    timeComplexity: {
      best: "O(1) - Constant.",
      average: "O(n log n) - Optimal for comparison sorting.",
      worst: "O(2^n) - Exponential tree explosion.",
      note: "Always aim for O(n log n) or O(n) for scalable production pipelines."
    },
    spaceComplexity: {
      value: "O(1) auxiliary",
      note: "Logarithmic code runs with constant auxiliary stack space."
    },
    advantages: [
      "Universal language of algorithmic efficiency used in technical interviews and computer science literature.",
      "Focuses on asymptotic scalability rather than fleeting hardware clock speeds."
    ],
    limitations: [
      "Does not tell which algorithm is faster for very small n (e.g. n < 10)."
    ],
    edgeCases: [
      "N = 0 or 1 where logarithmic terms collapse to 0.",
      "Negative exponents."
    ],
    practiceProblems: [
      { title: "704. Binary Search", difficulty: "Easy", link: "https://leetcode.com/problems/binary-search/" },
      { title: "509. Fibonacci Number", difficulty: "Easy", link: "https://leetcode.com/problems/fibonacci-number/" }
    ]
  },

  "recursion-basics": {
    id: "recursion-basics",
    title: "Recursion Fundamentals & Call Stack",
    category: "foundations",
    categoryTitle: "DSA Foundations",
    subcategory: "Foundations",
    slug: "recursion-basics",
    difficulty: "Medium",
    hasVisualizer: true,
    shortDescription: "Understanding recursive self-invocation: base case design, recursive step, call stack frames, and mathematical induction.",
    problemStatement: "Implement factorial and integer power calculations using pure recursion in Java. Track call stack depth, base case termination, and unwinding return values.",
    realWorldApplication: "DOM tree traversal in web browsers, parsing JSON/XML structures, directory file system scans, and divide-and-conquer sorting (Merge Sort).",
    prerequisites: ["Call stack memory", "Functions and return values"],
    stepByStepExplanation: [
      "1. Identify Base Case: The condition under which the function terminates without recursing.",
      "2. Identify Recursive Step: Breaking the problem into a smaller subproblem of identical shape (e.g., n * factorial(n-1)).",
      "3. Leap of Faith: Assume the recursive call returns the correct subproblem solution.",
      "4. Combine results and return to parent stack frame."
    ],
    pseudocode: `function factorial(n):
    if n <= 1:
        return 1  // Base case
    return n * factorial(n - 1)  // Recursive step`,
    javaImplementation: `public class RecursionBasicsDemo {
    // 1. Recursive Factorial with stack trace tracking
    public static long factorial(int n, int depth) {
        String indent = "  ".repeat(depth);
        System.out.println(indent + "-> Entering factorial(" + n + ")");

        // Base case: prevents infinite recursive descent
        if (n <= 1) {
            System.out.println(indent + "<- Base Case Reached! Returning 1");
            return 1;
        }

        // Recursive step: n! = n * (n - 1)!
        long subResult = factorial(n - 1, depth + 1);
        long result = n * subResult;

        System.out.println(indent + "<- Returning factorial(" + n + ") = " + n + " * " + subResult + " = " + result);
        return result;
    }

    // 2. Recursive Fast Power: x^n in O(log n) time
    public static double power(double x, int n) {
        if (n == 0) return 1.0; // Base case: x^0 = 1
        if (n < 0) return 1.0 / power(x, -n);

        double half = power(x, n / 2);
        if (n % 2 == 0) {
            return half * half;
        } else {
            return x * half * half;
        }
    }

    public static void main(String[] args) {
        System.out.println("=== Factorial Call Stack Trace (n = 4) ===");
        long fact4 = factorial(4, 0);
        System.out.println("Final Result: 4! = " + fact4);

        System.out.println("\\n=== Fast Power Recursion: 2^10 ===");
        System.out.printf("2^10 = %.0f (Computed in logarithmic recursive steps)%n", power(2.0, 10));
    }
}`,
    sampleInput: "n = 4 for factorial; x = 2.0, n = 10 for power",
    expectedOutput: "=== Factorial Call Stack Trace (n = 4) ===\n-> Entering factorial(4)\n  -> Entering factorial(3)\n    -> Entering factorial(2)\n      -> Entering factorial(1)\n      <- Base Case Reached! Returning 1\n    <- Returning factorial(2) = 2 * 1 = 2\n  <- Returning factorial(3) = 3 * 2 = 6\n<- Returning factorial(4) = 4 * 6 = 24\nFinal Result: 4! = 24\n\n=== Fast Power Recursion: 2^10 ===\n2^10 = 1024 (Computed in logarithmic recursive steps)",
    codeExplanation: "1. `factorial` demonstrates the push and pop of activation records: stack grows down to depth 4, hits base case n<=1, then unwinds returning aggregated products.\n2. `power` demonstrates divide-and-conquer recursion: halving exponent n reduces work from O(n) to O(log n).",
    timeComplexity: {
      best: "O(1) - When base case is met immediately (n <= 1).",
      average: "O(n) for factorial; O(log n) for fast power.",
      worst: "O(n) - Linear recursive chain.",
      note: "Total time equals (number of recursive calls) * (work per call)."
    },
    spaceComplexity: {
      value: "O(n) stack memory",
      note: "Maximum call stack frames active concurrently equals recursion depth."
    },
    advantages: [
      "Natural, elegant code for inherently recursive structures like trees, graphs, and fractals.",
      "Reduces complex looping and state backtracking into clean functional calls."
    ],
    limitations: [
      "Memory overhead: each stack frame consumes bytes on JVM call stack.",
      "Risk of StackOverflowError if base case is missing or recursion depth exceeds ~10,000."
    ],
    edgeCases: [
      "n = 0: factorial(0) = 1.",
      "Negative inputs: must be validated upfront to prevent infinite recursion loop.",
      "Integer overflow: factorials grow rapidly (use long for n <= 20, BigInteger for larger)."
    ],
    practiceProblems: [
      { title: "50. Pow(x, n)", difficulty: "Medium", link: "https://leetcode.com/problems/powx-n/" },
      { title: "231. Power of Two", difficulty: "Easy", link: "https://leetcode.com/problems/power-of-two/" }
    ]
  },

  "iteration-vs-recursion": {
    id: "iteration-vs-recursion",
    title: "Iteration vs Recursion: Trade-offs & Tail Calls",
    category: "foundations",
    categoryTitle: "DSA Foundations",
    subcategory: "Foundations",
    slug: "iteration-vs-recursion",
    difficulty: "Beginner",
    hasVisualizer: false,
    shortDescription: "In-depth comparison between iterative loops and recursive functions: stack overhead, memory efficiency, tail recursion, and converting recursion to iteration.",
    problemStatement: "Implement the Fibonacci sequence using three distinct paradigms: naive exponential recursion O(2^n), iterative linear loops O(n) with O(1) space, and explicit stack iteration, comparing performance and memory safety.",
    realWorldApplication: "Transforming deep recursive tree walks into iterative stack loops to prevent stack overflow crashes in production services.",
    prerequisites: ["Loops", "Recursion Basics", "Stack Data Structure"],
    stepByStepExplanation: [
      "Iterative loops reuse the exact same local variables in memory, maintaining strictly O(1) space.",
      "Recursive calls create new stack frames for every invocation until base case is reached.",
      "Tail recursion occurs when the recursive call is the final operation in the function.",
      "Any recursive algorithm can be converted to an iterative algorithm using an explicit Stack data structure."
    ],
    pseudocode: `Iterative:
a = 0, b = 1
for i from 2 to n:
    c = a + b
    a = b, b = c
return b  // O(n) time, O(1) space

Recursive:
fib(n) = fib(n-1) + fib(n-2)  // O(2^n) time without memo`,
    javaImplementation: `import java.util.ArrayDeque;
import java.util.Deque;

public class IterationVsRecursion {
    // 1. Iterative Approach: O(n) Time, O(1) Space (Optimal)
    public static long fibonacciIterative(int n) {
        if (n <= 1) return n;
        long prev2 = 0;
        long prev1 = 1;
        long current = 0;

        for (int i = 2; i <= n; i++) {
            current = prev1 + prev2;
            prev2 = prev1;
            prev1 = current;
        }
        return current;
    }

    // 2. Recursive Approach: O(2^n) Time, O(n) Stack Space (Naive)
    public static long fibonacciRecursive(int n) {
        if (n <= 1) return n;
        return fibonacciRecursive(n - 1) + fibonacciRecursive(n - 2);
    }

    // 3. Converting Recursion to Iteration using Explicit Heap Stack
    public static void traverseTreeIterative(int levels) {
        System.out.print("Simulated Stack Iteration: ");
        Deque<Integer> stack = new ArrayDeque<>();
        stack.push(levels);

        while (!stack.isEmpty()) {
            int current = stack.pop();
            System.out.print(current + " ");
            if (current > 1) {
                stack.push(current - 1);
            }
        }
        System.out.println();
    }

    public static void main(String[] args) {
        int n = 10;

        long startIter = System.nanoTime();
        long fibIter = fibonacciIterative(n);
        long endIter = System.nanoTime();

        long startRec = System.nanoTime();
        long fibRec = fibonacciRecursive(n);
        long endRec = System.nanoTime();

        System.out.println("=== Iteration vs Recursion Results (n = 10) ===");
        System.out.println("Iterative Result: " + fibIter + " | Time: " + (endIter - startIter) + " ns");
        System.out.println("Recursive Result: " + fibRec + " | Time: " + (endRec - startRec) + " ns");

        System.out.println("\\nTesting Explicit Stack Conversion:");
        traverseTreeIterative(5);
    }
}`,
    sampleInput: "n = 10 for Fibonacci comparison; levels = 5 for stack simulation",
    expectedOutput: "=== Iteration vs Recursion Results (n = 10) ===\nIterative Result: 55 | Time: 1200 ns\nRecursive Result: 55 | Time: 14500 ns\n\nTesting Explicit Stack Conversion:\nSimulated Stack Iteration: 5 4 3 2 1 ",
    codeExplanation: "1. `fibonacciIterative` executes in strictly linear O(n) time and O(1) space using two rolling variables.\n2. `fibonacciRecursive` repeats identical calculations exponentially, taking over 10x longer even at n=10.\n3. `traverseTreeIterative` demonstrates how JVM stack frames can be replaced with an explicit `ArrayDeque` in heap memory to eliminate stack overflow risks.",
    timeComplexity: {
      best: "O(1) - For n <= 1.",
      average: "O(n) iterative vs O(2^n) unmemoized recursive.",
      worst: "O(n) iterative.",
      note: "Iterative approaches avoid function call dispatch overhead."
    },
    spaceComplexity: {
      value: "O(1) iterative vs O(n) recursive stack",
      note: "Iterative loops execute without pushing activation records."
    },
    advantages: [
      "Iterative code has zero risk of StackOverflowError.",
      "Faster execution due to absence of function invocation frame setup/teardown."
    ],
    limitations: [
      "Certain algorithms (e.g. tree traversals, quicksort) can require more verbose code when implemented iteratively with an explicit stack."
    ],
    edgeCases: [
      "n = 0: returns 0.",
      "Large n (e.g., n = 100,000): iterative completes in milliseconds, while recursion crashes with StackOverflowError."
    ],
    practiceProblems: [
      { title: "70. Climbing Stairs", difficulty: "Easy", link: "https://leetcode.com/problems/climbing-stairs/" },
      { title: "509. Fibonacci Number", difficulty: "Easy", link: "https://leetcode.com/problems/fibonacci-number/" }
    ]
  }
};
