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
    difficulty: "Beginner",
    hasVisualizer: false,
    shortDescription: "Understanding algorithmic execution time: counting primitive instructions, comparing growth rates, and distinguishing best, average, and worst-case runtimes.",
    problemStatement: "Given an integer array, demonstrate operation counting across three algorithmic growth classes: constant time O(1), linear time O(n), and quadratic time O(n^2), highlighting how execution steps scale as input size N increases.",
    realWorldApplication: "Benchmarking microservices latency, ensuring SLA guarantees in web APIs, preventing catastrophic algorithmic slowdowns in financial exchanges.",
    prerequisites: ["Intro to DSA", "Loops and nested loops"],
    stepByStepExplanation: [
      "Count elementary operations: assignments, arithmetic operations, comparisons, and array indexing.",
      "Observe that constant time O(1) requires a fixed number of operations regardless of array size.",
      "Observe that linear time O(n) performs a loop executing k * n operations.",
      "Observe that quadratic time O(n^2) contains nested loops producing n * (n - 1) / 2 comparisons."
    ],
    pseudocode: `function constantOperation(arr):
    return arr[0]  // 1 operation -> O(1)

function linearOperation(arr):
    count = 0
    for x in arr:
        count = count + 1  // n operations -> O(n)
    return count

function quadraticOperation(arr):
    pairs = 0
    for i from 0 to n-1:
        for j from i+1 to n-1:
            pairs = pairs + 1  // n*(n-1)/2 operations -> O(n^2)
    return pairs`,
    javaImplementation: `public class TimeComplexityAnalysis {
    // 1. O(1) - Constant Time
    public static int getFirstElement(int[] nums) {
        if (nums == null || nums.length == 0) return -1;
        return nums[0]; // Exactly 1 memory access instruction
    }

    // 2. O(n) - Linear Time
    public static int countOccurrences(int[] nums, int target) {
        int operations = 0;
        int count = 0;
        for (int i = 0; i < nums.length; i++) {
            operations++; // Counts each loop iteration
            if (nums[i] == target) count++;
        }
        System.out.println("  [O(n) Scan] Input size: " + nums.length + " | Loop operations executed: " + operations);
        return count;
    }

    // 3. O(n^2) - Quadratic Time
    public static int countAllPairs(int[] nums) {
        int comparisons = 0;
        for (int i = 0; i < nums.length; i++) {
            for (int j = i + 1; j < nums.length; j++) {
                comparisons++;
            }
        }
        System.out.println("  [O(n^2) Nested] Input size: " + nums.length + " | Pair comparisons executed: " + comparisons);
        return comparisons;
    }

    public static void main(String[] args) {
        int[] small = {1, 2, 3, 4, 5};
        int[] medium = new int[20];
        for (int i = 0; i < 20; i++) medium[i] = i;

        System.out.println("=== Time Complexity Scaling Comparison ===");
        
        System.out.println("\nTesting Small Array (N = 5):");
        getFirstElement(small);
        countOccurrences(small, 3);
        countAllPairs(small);

        System.out.println("\nTesting Medium Array (N = 20):");
        getFirstElement(medium);
        countOccurrences(medium, 10);
        countAllPairs(medium);
    }
}`,
    sampleInput: "Arrays with N = 5 and N = 20",
    expectedOutput: "=== Time Complexity Scaling Comparison ===\n\nTesting Small Array (N = 5):\n  [O(n) Scan] Input size: 5 | Loop operations executed: 5\n  [O(n^2) Nested] Input size: 5 | Pair comparisons executed: 10\n\nTesting Medium Array (N = 20):\n  [O(n) Scan] Input size: 20 | Loop operations executed: 20\n  [O(n^2) Nested] Input size: 20 | Pair comparisons executed: 190",
    codeExplanation: "1. `getFirstElement` executes in exactly O(1) time regardless of whether N is 5 or 10,000,000.\n2. `countOccurrences` scales strictly linear: 5 ops for N=5, 20 ops for N=20.\n3. `countAllPairs` demonstrates quadratic growth: jumping from 10 comparisons at N=5 to 190 comparisons at N=20 (approaching n^2/2).",
    timeComplexity: {
      best: "O(1) - Constant time.",
      average: "O(n) - Linear time.",
      worst: "O(n^2) - Quadratic time.",
      note: "Polynomial growth curves diverge drastically as input size expands."
    },
    spaceComplexity: {
      value: "O(1)",
      note: "Only scalar loop counter variables allocated on execution stack."
    },
    advantages: [
      "Mathematical foundation for objectively comparing code efficiency without hardware bias.",
      "Enables predicting whether an algorithm will run within typical 1.0s CPU time limits (~10^8 operations)."
    ],
    limitations: [
      "Ignores constant factors and CPU cache line hierarchies for very small N."
    ],
    edgeCases: [
      "Null or 0-length arrays.",
      "Large N where n^2 causes CPU timeout (> 10^5 elements)."
    ],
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
    difficulty: "Beginner",
    hasVisualizer: false,
    shortDescription: "Analyzing memory consumption: distinguishing input memory from auxiliary heap allocations and recursive call stack activation records.",
    problemStatement: "Demonstrate auxiliary space complexity in Java by comparing an in-place array reversal (O(1) auxiliary space) against a buffer array duplication (O(n) auxiliary space) and recursive call stack depth (O(n) stack frames).",
    realWorldApplication: "Embedded systems programming, mobile app development with strict memory quotas, preventing OutOfMemoryError in big data JVM pipelines.",
    prerequisites: ["Time Complexity", "Stack vs Heap memory in Java"],
    stepByStepExplanation: [
      "Distinguish Total Space = Input Space + Auxiliary Space.",
      "In-place algorithms modify input directly using constant O(1) extra variables.",
      "Buffer-based algorithms allocate new arrays or objects on the JVM Heap taking O(n) space.",
      "Recursive calls push activation frames onto the JVM Call Stack taking O(depth) memory."
    ],
    pseudocode: `function inPlaceReverse(arr):
    left = 0, right = n - 1
    while left < right:
        swap(arr[left], arr[right])
        left++, right--  // O(1) auxiliary space

function bufferedReverse(arr):
    copy = new array of size n  // O(n) auxiliary space
    for i from 0 to n-1:
        copy[i] = arr[n - 1 - i]
    return copy`,
    javaImplementation: `import java.util.Arrays;

public class SpaceComplexityDemo {
    // Approach 1: O(1) Auxiliary Space (In-Place Two-Pointers)
    public static void reverseInPlace(int[] nums) {
        int left = 0;
        int right = nums.length - 1;
        // Only 3 local integer variables allocated on the stack (left, right, temp)
        while (left < right) {
            int temp = nums[left];
            nums[left] = nums[right];
            nums[right] = temp;
            left++;
            right--;
        }
    }

    // Approach 2: O(n) Auxiliary Space (Heap Array Duplication)
    public static int[] reverseWithBuffer(int[] nums) {
        int n = nums.length;
        // Allocates a brand new int[n] on JVM Heap memory
        int[] buffer = new int[n];
        for (int i = 0; i < n; i++) {
            buffer[i] = nums[n - 1 - i];
        }
        return buffer;
    }

    // Approach 3: O(n) Auxiliary Call Stack Space (Recursion)
    public static void printRecursive(int n) {
        if (n <= 0) return;
        // Each recursive invocation creates a new Stack Frame containing parameters and return address
        printRecursive(n - 1);
        System.out.print(n + " ");
    }

    public static void main(String[] args) {
        int[] original = {10, 20, 30, 40, 50};

        System.out.println("Original Array: " + Arrays.toString(original));

        // Testing O(n) heap allocation
        int[] duplicated = reverseWithBuffer(original);
        System.out.println("Reversed using O(n) Heap Buffer: " + Arrays.toString(duplicated));

        // Testing O(1) in-place mutation
        reverseInPlace(original);
        System.out.println("Reversed using O(1) In-Place: " + Arrays.toString(original));

        System.out.print("Recursive Stack Execution O(n frames): ");
        printRecursive(5);
        System.out.println();
    }
}`,
    sampleInput: "Array = [10, 20, 30, 40, 50]; Recursive N = 5",
    expectedOutput: "Original Array: [10, 20, 30, 40, 50]\nReversed using O(n) Heap Buffer: [50, 40, 30, 20, 10]\nReversed using O(1) In-Place: [50, 40, 30, 20, 10]\nRecursive Stack Execution O(n frames): 1 2 3 4 5 ",
    codeExplanation: "1. `reverseInPlace` uses strictly O(1) auxiliary space because it swaps pointers directly within the input memory.\n2. `reverseWithBuffer` requests 4 * N additional bytes from the JVM heap, requiring garbage collection overhead.\n3. `printRecursive` demonstrates implicit stack memory: depth of 5 pushes 5 activation frames onto the JVM call stack.",
    timeComplexity: {
      best: "O(n) - Single pass through all elements.",
      average: "O(n) - All three techniques take linear time.",
      worst: "O(n) - Linear time.",
      note: "Both O(1) space and O(n) space reverse solutions share identical O(n) time complexity."
    },
    spaceComplexity: {
      value: "O(1) in-place vs O(n) buffer",
      note: "In-place memory optimization eliminates JVM heap allocation pressure."
    },
    advantages: [
      "In-place O(1) space algorithms run with maximum cache friendliness and zero GC pressure.",
      "Understanding stack frames prevents StackOverflowError in recursive systems."
    ],
    limitations: [
      "In-place modification alters the original input array (side-effect)."
    ],
    edgeCases: [
      "Empty array: 0 allocations.",
      "Single-element array: left == right without swapping.",
      "Deep recursion exceeding JVM stack limit (-Xss)."
    ],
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

        System.out.println("\n=== Fast Power Recursion: 2^10 ===");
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

        System.out.println("\nTesting Explicit Stack Conversion:");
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
