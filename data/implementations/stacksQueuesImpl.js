// Java Implementations and Complete Content for Stacks & Queues Modules

export const STACKS_QUEUES_IMPLEMENTATIONS = {
  // ==========================================
  // STACKS
  // ==========================================

  "stack-implementation": {
    id: "stack-implementation",
    title: "Stack Implementation (Array & Linked List Backing)",
    category: "stacks",
    categoryTitle: "Stacks",
    subcategory: "LIFO Structures",
    slug: "stack-implementation",
    difficulty: "Easy",
    hasVisualizer: true,
    shortDescription: "Last-In-First-Out (LIFO) abstract data type supporting constant O(1) push, pop, and peek operations.",
    problemStatement: "Implement a generic Stack class in Java from scratch using an array with dynamic resizing and overflow/underflow handling, and demonstrate LIFO behavior.",
    realWorldApplication: "JVM execution call stack frames, browser page backwards navigation, syntax parser matching, undo/redo buffers in text editors.",
    prerequisites: ["Array indexing", "LIFO principle"],
    stepByStepExplanation: [
      "Maintain integer `top = -1` tracking index of current topmost element.",
      "Push: increment top, insert element `arr[++top] = val` (O(1)).",
      "Pop: check underflow (`top == -1`), return `arr[top--]` (O(1)).",
      "Peek: return `arr[top]` without removing it (O(1)).",
      "IsEmpty: return `top == -1`."
    ],
    pseudocode: `class Stack:
    arr = array of size capacity
    top = -1
    function push(val):
        arr[++top] = val
    function pop():
        if top == -1: error
        return arr[top--]
    function peek():
        return arr[top]`,
    javaImplementation: `import java.util.EmptyStackException;

public class CustomStackDemo {
    static class ArrayStack {
        private int[] data;
        private int top;
        private int capacity;

        public ArrayStack(int capacity) {
            this.capacity = capacity;
            this.data = new int[capacity];
            this.top = -1; // -1 represents empty stack
        }

        public void push(int val) {
            if (top == capacity - 1) {
                // Resize array: double capacity
                int[] newData = new int[capacity * 2];
                System.arraycopy(data, 0, newData, 0, capacity);
                data = newData;
                capacity *= 2;
            }
            data[++top] = val;
        }

        public int pop() {
            if (isEmpty()) {
                throw new EmptyStackException();
            }
            return data[top--];
        }

        public int peek() {
            if (isEmpty()) {
                throw new EmptyStackException();
            }
            return data[top];
        }

        public boolean isEmpty() {
            return top == -1;
        }

        public int size() {
            return top + 1;
        }
    }

    public static void main(String[] args) {
        ArrayStack stack = new ArrayStack(3);

        System.out.println("Pushing elements: 10, 20, 30");
        stack.push(10);
        stack.push(20);
        stack.push(30);

        System.out.println("Peek top: " + stack.peek()); // 30
        System.out.println("Pop:      " + stack.pop());  // 30
        System.out.println("Pop:      " + stack.pop());  // 20

        System.out.println("Stack size remaining: " + stack.size()); // 1
    }
}`,
    sampleInput: "Push: 10, 20, 30; Peek; Pop; Pop",
    expectedOutput: "Pushing elements: 10, 20, 30\nPeek top: 30\nPop:      30\nPop:      20\nStack size remaining: 1",
    codeExplanation: "1. `top` pointer tracks the active top element in contiguous memory.\n2. All three core operations (`push`, `pop`, `peek`) run in strictly constant O(1) time.\n3. Automatic doubling resizing handles overflow seamlessly.",
    timeComplexity: {
      best: "O(1) - Push, Pop, and Peek.",
      average: "O(1) - Amortized constant time.",
      worst: "O(n) - When capacity doubles on push.",
      note: "Standard LIFO operational complexity."
    },
    spaceComplexity: {
      value: "O(n)",
      note: "Memory proportional to number of active elements."
    },
    advantages: [
      "Strictly O(1) operations.",
      "Cache-friendly array backing.",
      "Prevents arbitrary random access errors."
    ],
    limitations: [
      "Restricted access: cannot inspect middle elements without popping."
    ],
    edgeCases: [
      "Pop on empty stack (underflow exception).",
      "Pushing beyond initial capacity triggers dynamic resizing."
    ],
    practiceProblems: [
      { title: "155. Min Stack", difficulty: "Medium", link: "https://leetcode.com/problems/min-stack/" },
      { title: "232. Implement Queue using Stacks", difficulty: "Easy", link: "https://leetcode.com/problems/implement-queue-using-stacks/" }
    ]
  },

  "balanced-parentheses": {
    id: "balanced-parentheses",
    title: "Balanced Parentheses (Valid Parentheses)",
    category: "stacks",
    categoryTitle: "Stacks",
    subcategory: "LIFO Structures",
    slug: "balanced-parentheses",
    difficulty: "Easy",
    hasVisualizer: true,
    shortDescription: "Validating balanced bracket expressions containing (), {}, [] using a LIFO Stack to guarantee proper nesting and closing order.",
    problemStatement: "Given a string `s` containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid. An input string is valid if open brackets are closed by the same type of brackets in the correct order.",
    realWorldApplication: "IDE syntax highlighting, compiler syntax tree parsing, HTML/XML tag validation, mathematical formula parsing.",
    prerequisites: ["Stack implementation", "Character matching"],
    stepByStepExplanation: [
      "Initialize an empty stack of characters.",
      "Iterate through string s:",
      "If opening bracket ('(', '{', '['), push onto stack.",
      "If closing bracket, verify stack is not empty and popped character matches corresponding opening bracket.",
      "After scanning, return true if and only if stack is completely empty."
    ],
    pseudocode: `function isValid(s):
    stack = new Stack()
    for char in s:
        if char in '({[':
            stack.push(char)
        else:
            if stack.isEmpty(): return false
            top = stack.pop()
            if not matches(top, char): return false
    return stack.isEmpty()`,
    javaImplementation: `import java.util.ArrayDeque;
import java.util.Deque;

public class ValidParentheses {
    public static boolean isValid(String s) {
        if (s == null || s.length() % 2 != 0) {
            return false; // Odd length can never be balanced
        }

        Deque<Character> stack = new ArrayDeque<>();

        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);

            // Push expected matching closing bracket
            if (ch == '(') {
                stack.push(')');
            } else if (ch == '{') {
                stack.push('}');
            } else if (ch == '[') {
                stack.push(']');
            } else {
                // If closing bracket arrives but stack is empty or mismatch
                if (stack.isEmpty() || stack.pop() != ch) {
                    return false;
                }
            }
        }

        // Valid only if all opened brackets were successfully closed
        return stack.isEmpty();
    }

    public static void main(String[] args) {
        String test1 = "()[]{}";
        String test2 = "([)]";
        String test3 = "{[]}";

        System.out.println("\\\"" + test1 + "\\\" -> " + isValid(test1)); // true
        System.out.println("\\\"" + test2 + "\\\" -> " + isValid(test2)); // false
        System.out.println("\\\"" + test3 + "\\\" -> " + isValid(test3)); // true
    }
}`,
    sampleInput: "s = '()[]{}', '([)]', '{[]}'",
    expectedOutput: "\"()[]{}\" -> true\n\"([)]\" -> false\n\"{[]}\" -> true",
    codeExplanation: "1. Rather than pushing opening brackets, pushing the expected closing bracket (`ch == '(' -> stack.push(')')`) simplifies the check to `stack.pop() != ch`.\n2. Uses `ArrayDeque` instead of legacy `java.util.Stack` for maximum performance.\n3. Guarantees linear O(n) runtime and O(n) space.",
    timeComplexity: {
      best: "O(1) - When string length is odd or immediate mismatch occurs.",
      average: "O(n) - Single pass pushing and popping each character once.",
      worst: "O(n) - Full valid string processing.",
      note: "Strictly linear time."
    },
    spaceComplexity: {
      value: "O(n)",
      note: "At most n/2 characters stored in stack for valid expressions."
    },
    advantages: [
      "Linear time O(n).",
      "Handles arbitrary nesting depths cleanly.",
      "Industry standard syntax analysis pattern."
    ],
    limitations: [
      "Consumes O(n) memory on deeply nested expressions."
    ],
    edgeCases: [
      "Closing bracket appears first: stack is empty on check.",
      "Opening bracket never closed: stack non-empty at end.",
      "Interleaved mismatched brackets e.g. '([)]'."
    ],
    practiceProblems: [
      { title: "20. Valid Parentheses", difficulty: "Easy", link: "https://leetcode.com/problems/valid-parentheses/" },
      { title: "32. Longest Valid Parentheses", difficulty: "Hard", link: "https://leetcode.com/problems/longest-valid-parentheses/" }
    ]
  },

  "next-greater-element": {
    id: "next-greater-element",
    title: "Next Greater Element",
    category: "stacks",
    categoryTitle: "Stacks",
    subcategory: "LIFO Structures",
    slug: "next-greater-element",
    difficulty: "Medium",
    hasVisualizer: true,
    shortDescription: "Finding the first element to the right that is strictly greater than the current element using a Monotonic Decreasing Stack in linear O(n) total time.",
    problemStatement: "Given an array `nums`, find the Next Greater Element for every element. The Next Greater Element of a number x is the first greater number to its right. If it does not exist, output -1 for this number.",
    realWorldApplication: "Weather forecasting (daily temperatures until warmer day), stock market spike analysis, histogram geometric area calculations.",
    prerequisites: ["Stack implementation", "Monotonic invariants"],
    stepByStepExplanation: [
      "Initialize result array with -1.",
      "Maintain a stack of indices.",
      "Iterate through array with index i:",
      "While stack is not empty and arr[stack.peek()] < arr[i]:",
      "Pop index from stack: its next greater element is arr[i].",
      "Push current index i onto stack.",
      "Return result array."
    ],
    pseudocode: `function nextGreater(nums):
    result = array filled with -1
    stack = new Stack()
    for i from 0 to nums.length - 1:
        while not stack.isEmpty() and nums[stack.peek()] < nums[i]:
            result[stack.pop()] = nums[i]
        stack.push(i)
    return result`,
    javaImplementation: `import java.util.ArrayDeque;
import java.util.Arrays;
import java.util.Deque;

public class NextGreaterElementSolution {
    public static int[] nextGreaterElements(int[] nums) {
        if (nums == null) return new int[0];

        int n = nums.length;
        int[] result = new int[n];
        Arrays.fill(result, -1); // Default to -1

        // Monotonic decreasing stack storing indices
        Deque<Integer> stack = new ArrayDeque<>();

        for (int i = 0; i < n; i++) {
            // While current element is greater than stack's top element
            while (!stack.isEmpty() && nums[stack.peek()] < nums[i]) {
                int resolvedIndex = stack.pop();
                result[resolvedIndex] = nums[i]; // Resolved!
            }
            stack.push(i); // Push current index
        }

        return result;
    }

    public static void main(String[] args) {
        int[] nums = {4, 5, 2, 25};
        int[] nextGreater = nextGreaterElements(nums);

        System.out.println("Original Array:       " + Arrays.toString(nums));
        System.out.println("Next Greater Element: " + Arrays.toString(nextGreater));
        // Expected: [5, 25, 25, -1]
    }
}`,
    sampleInput: "nums = [4, 5, 2, 25]",
    expectedOutput: "Original Array:       [4, 5, 2, 25]\nNext Greater Element: [5, 25, 25, -1]",
    codeExplanation: "1. The stack maintains indices whose next greater element has not yet been found in monotonic decreasing order.\n2. When a larger number `nums[i]` arrives, it resolves all smaller pending elements on the stack in O(1) amortized time per element.\n3. Each index is pushed and popped at most once, guaranteeing O(n) total time.",
    timeComplexity: {
      best: "O(n) - Single pass.",
      average: "O(n) - Each element pushed and popped at most once.",
      worst: "O(n) - Strictly linear total runtime.",
      note: "Amortized linear time."
    },
    spaceComplexity: {
      value: "O(n)",
      note: "Auxiliary stack space for indices."
    },
    advantages: [
      "Reduces quadratic O(n^2) nested scan to strictly linear O(n).",
      "Template for monotonic stack problems."
    ],
    limitations: [
      "Requires understanding amortized stack analysis."
    ],
    edgeCases: [
      "Strictly decreasing array (e.g. [5, 4, 3, 2, 1] returns all -1).",
      "Strictly increasing array (every element resolved immediately)."
    ],
    practiceProblems: [
      { title: "496. Next Greater Element I", difficulty: "Easy", link: "https://leetcode.com/problems/next-greater-element-i/" },
      { title: "739. Daily Temperatures", difficulty: "Medium", link: "https://leetcode.com/problems/daily-temperatures/" },
      { title: "84. Largest Rectangle in Histogram", difficulty: "Hard", link: "https://leetcode.com/problems/largest-rectangle-in-histogram/" }
    ]
  },

  "monotonic-stack": {
    id: "monotonic-stack",
    title: "Monotonic Stack Pattern",
    category: "stacks",
    categoryTitle: "Stacks",
    subcategory: "LIFO Structures",
    slug: "monotonic-stack",
    difficulty: "Medium",
    hasVisualizer: true,
    conceptTags: ["Monotonic Stack", "Next Greater Element", "Daily Temperatures", "Amortized O(n)", "LIFO"],
    shortDescription: "A stack whose elements are kept in strictly increasing or decreasing order by popping violating elements before pushing, allowing next-greater/smaller queries in O(n) time.",
    problemStatement: "Using Daily Temperatures as our core example: given an integer array `temperatures`, return an array `answer` where `answer[i]` is the number of days you must wait after day `i` to see a warmer temperature (or `0` if no warmer future day exists).",
    realWorldApplication: "Stock span analysis, histogram largest rectangle in layout engines, and skyline/visibility range queries.",
    prerequisites: ["Stack Implementation", "Array indexing"],
    whyNeeded: {
      problem: "For each day `i`, scanning forward (`j = i + 1 .. n - 1`) to find the first warmer day takes O(n²) worst-case time (e.g., on decreasing temperatures).",
      whyIntroduced: "A monotonic stack remembers unresolved colder days in decreasing order. The moment a warmer day arrives, it resolves all colder days waiting on top of the stack in one sweep.",
      whenToUse: "Whenever a problem asks for the Next Greater, Next Smaller, Previous Greater, or Previous Smaller element for every index.",
      alternatives: "Nested loops O(n²) brute force, or segment tree O(n log n) when dynamic updates are required."
    },
    intuition: {
      analogy: "Think of people standing in a line facing forward, looking for the first taller person ahead of them. While shorter people wait, they form a decreasing line of heights. As soon as a very tall person steps in, everyone shorter than them immediately sees their answer and steps out of the waiting line!",
      keyInsight: "We store **indices** (not temperatures) on the stack so we can both look up `temperatures[stack.peek()]` AND compute the day distance `i - prevDay` when popping."
    },
    dryRun: {
      input: "temperatures = [73, 74, 75, 71, 69, 72, 76, 73]",
      steps: [
        { step: "i=0 (73)", state: "Stack(indices): [0(73)] | ans = [0,0,0,0,0,0,0,0]", note: "Stack empty -> push index 0." },
        { step: "i=1 (74)", state: "74 > 73 -> pop 0, ans[0]=1-0=1 | Stack: [1(74)]", note: "Day 1 is warmer than Day 0." },
        { step: "i=2 (75)", state: "75 > 74 -> pop 1, ans[1]=2-1=1 | Stack: [2(75)]", note: "Day 2 resolves Day 1." },
        { step: "i=3,4 (71,69)", state: "71 <= 75, 69 <= 71 -> push 3, push 4 | Stack: [2(75), 3(71), 4(69)]", note: "Decreasing order maintained! All three wait for a warmer day." },
        { step: "i=5 (72)", state: "72 > 69 -> pop 4 (ans[4]=1); 72 > 71 -> pop 3 (ans[3]=2); 72 <= 75 -> stop | Stack: [2(75), 5(72)]", note: "Day 5 resolves both Day 4 and Day 3!" },
        { step: "i=6 (76)", state: "76 > 72 -> pop 5 (ans[5]=1); 76 > 75 -> pop 2 (ans[2]=4) | Stack: [6(76)]", note: "Day 6 resolves Day 5 and Day 2 (6 - 2 = 4 days wait)." },
        { step: "i=7 (73)", state: "73 <= 76 -> push 7 | Stack: [6(76), 7(73)]", note: "Loop ends. Remaining indices 6, 7 stay 0." }
      ],
      finalOutput: "[1, 1, 4, 2, 1, 1, 0, 0]"
    },
    stepByStepExplanation: [
      "Create `answer` of size `n` initialized to `0`, and an empty `Deque<Integer>` stack to hold **indices**.",
      "Choose stack type: for **Next Greater**, maintain a **monotonic decreasing** stack (temperatures on stack go down from bottom to top). For **Next Smaller**, maintain a **monotonic increasing** stack.",
      "Iterate `i` from `0` to `n - 1`.",
      "While stack is non-empty and `temperatures[i] > temperatures[stack.peek()]`, pop `prevDay` and set `answer[prevDay] = i - prevDay`.",
      "Push `i` onto the stack. Any indices still on the stack at the end have no warmer future day, so their `answer` stays `0`."
    ],
    invariants: [
      "From bottom to top, the stack always stores indices whose values are in non-increasing order: `T[s[0]] >= T[s[1]] >= ... >= T[s[top]]`.",
      "Each index `0..n-1` is pushed onto the stack **exactly once** and popped **at most once**."
    ],
    pseudocode: `function dailyTemperatures(T):
    ans = array of size n filled with 0
    stack = empty stack of indices
    for i = 0 to n - 1:
        while not stack.isEmpty() and T[i] > T[stack.peek()]:
            prevDay = stack.pop()
            ans[prevDay] = i - prevDay
        stack.push(i)
    return ans`,
    javaImplementation: `import java.util.ArrayDeque;
import java.util.Arrays;
import java.util.Deque;

public class DailyTemperaturesMonotonicStack {
    public static int[] dailyTemperatures(int[] temperatures) {
        if (temperatures == null || temperatures.length == 0) return new int[0];

        int n = temperatures.length;
        int[] answer = new int[n];
        // Store INDICES in monotonic decreasing order of temperature
        Deque<Integer> stack = new ArrayDeque<>();

        for (int i = 0; i < n; i++) {
            while (!stack.isEmpty() && temperatures[i] > temperatures[stack.peek()]) {
                int prevDay = stack.pop();
                answer[prevDay] = i - prevDay;
            }
            stack.push(i);
        }
        return answer;
    }

    public static void main(String[] args) {
        int[] temps = {73, 74, 75, 71, 69, 72, 76, 73};
        int[] result = dailyTemperatures(temps);
        System.out.println("Temperatures: " + Arrays.toString(temps));
        System.out.println("Days to Wait: " + Arrays.toString(result));
    }
}`,
    sampleInput: "temperatures = [73, 74, 75, 71, 69, 72, 76, 73]",
    expectedOutput: "Temperatures: [73, 74, 75, 71, 69, 72, 76, 73]\nDays to Wait: [1, 1, 4, 2, 1, 1, 0, 0]",
    codeExplanation: "1. Storing indices instead of temperatures gives us both the temperature (`temperatures[idx]`) and the wait distance (`i - prevDay`).\n2. Although there is a `while` loop inside the `for` loop, total `pop()` calls across the entire run cannot exceed `n` because each index is pushed once.",
    syntaxNotes: [
      "`Deque<Integer> stack = new ArrayDeque<>()` is preferred over legacy `java.util.Stack` (which is synchronized and slower)."
    ],
    timeComplexity: {
      best: "O(n)",
      bestReason: "On strictly decreasing temperatures, the inner `while` loop never runs, so we do n pushes.",
      average: "O(n)",
      averageReason: "Each of the n indices is pushed once and popped at most once -> at most 2n stack operations total.",
      worst: "O(n)",
      worstReason: "Even if one large element pops all n-1 previous elements, those elements can never be popped again, bounding total work to 2n = O(n).",
      note: "A nested `while` inside `for` does NOT mean O(n²) here because total pops are amortized across all iterations."
    },
    spaceComplexity: {
      value: "O(n)",
      inputSpace: "O(n) for `temperatures`",
      auxiliarySpace: "O(n) for `answer` output + up to O(n) for `stack` (worst case: strictly decreasing temperatures)",
      recursionStack: "O(1) iterative",
      note: "Worst-case stack size occurs when no warmer day ever arrives."
    },
    whenToUse: {
      suitable: "Finding the nearest greater or smaller element to the left or right in O(n) time (Daily Temperatures, Stock Span, Largest Rectangle in Histogram).",
      notSuitable: "Finding the *maximum* over a fixed-size sliding window without popping smaller elements in front—use a Monotonic Deque instead.",
      alternatives: "Brute-force nested loops O(n²) or Monotonic Deque for sliding window max/min."
    },
    advantages: [
      "Reduces O(n²) next-greater/smaller scans to strictly O(n) time.",
      "Single-pass algorithm with clean invariant."
    ],
    limitations: [
      "Requires O(n) extra stack memory in worst-case decreasing sequences."
    ],
    edgeCases: [
      { case: "Strictly decreasing temperatures (e.g. [80, 70, 60])", handling: "Nothing is ever popped; all answers remain 0." },
      { case: "Equal temperatures (e.g. [70, 70, 75])", handling: "Use strict `>` (not `>=`) because equal temperature is NOT warmer." },
      { case: "Empty or single-element array", handling: "Returns `[]` or `[0]`." }
    ],
    commonMistakes: [
      { mistake: "Pushing temperature values instead of indices.", fix: "You lose the day index needed to compute `i - prevDay`. Always push indices." },
      { mistake: "Using `>=` instead of `>` for Daily Temperatures.", fix: "Equal temperatures do not count as warmer—popping on `>=` would give wrong wait days for duplicates." },
      { mistake: "Thinking `for` + `while` is O(n²).", fix: "Count total pushes and pops across the entire array: at most n pushes + n pops = O(n)." }
    ],
    relatedAlgorithms: ["next-greater-element", "stack-implementation", "balanced-parentheses"],
    practiceProblems: [
      {
        title: "739. Daily Temperatures",
        difficulty: "Medium",
        pattern: "Monotonic Decreasing Stack",
        link: "https://leetcode.com/problems/daily-temperatures/",
        statement: "Given an array of integers `temperatures`, return an array `answer` such that `answer[i]` is the number of days you have to wait after the `i`-th day to get a warmer temperature.",
        constraints: ["1 <= temperatures.length <= 10^5", "30 <= temperatures[i] <= 100"],
        hints: ["Push indices onto a stack.", "Pop while current temperature > temperatures[stack.peek()]."],
        bruteForce: "For each index i, scan j > i until temperatures[j] > temperatures[i] in O(n²) time.",
        optimized: "Monotonic decreasing stack storing indices.",
        complexity: "Time: O(n) | Space: O(n)",
        javaSolution: `class Solution {
    public int[] dailyTemperatures(int[] temperatures) {
        int n = temperatures.length;
        int[] ans = new int[n];
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!stack.isEmpty() && temperatures[i] > temperatures[stack.peek()]) {
                int prev = stack.pop();
                ans[prev] = i - prev;
            }
            stack.push(i);
        }
        return ans;
    }
}`
      },
      {
        title: "84. Largest Rectangle in Histogram",
        difficulty: "Hard",
        pattern: "Monotonic Increasing Stack",
        link: "https://leetcode.com/problems/largest-rectangle-in-histogram/",
        statement: "Given an array of integers `heights` representing the histogram's bar height where the width of each bar is 1, return the area of the largest rectangle in the histogram.",
        constraints: ["1 <= heights.length <= 10^5", "0 <= heights[i] <= 10^4"],
        hints: ["For each bar, find the first smaller bar on the left and right using a monotonic increasing stack."],
        bruteForce: "For every bar, expand left and right while height >= heights[i] in O(n²) time.",
        optimized: "Single-pass monotonic increasing stack with a sentinel 0 height at the end.",
        complexity: "Time: O(n) | Space: O(n)",
        javaSolution: `class Solution {
    public int largestRectangleArea(int[] heights) {
        int n = heights.length, maxArea = 0;
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i <= n; i++) {
            int h = (i == n) ? 0 : heights[i];
            while (!stack.isEmpty() && h < heights[stack.peek()]) {
                int height = heights[stack.pop()];
                int width = stack.isEmpty() ? i : i - stack.peek() - 1;
                maxArea = Math.max(maxArea, height * width);
            }
            stack.push(i);
        }
        return maxArea;
    }
}`
      }
    ]
  },

  // ==========================================
  // QUEUES
  // ==========================================

  "queue-implementation": {
    id: "queue-implementation",
    title: "Queue Implementation (FIFO: Enqueue & Dequeue)",
    category: "queues",
    categoryTitle: "Queues",
    subcategory: "FIFO Structures",
    slug: "queue-implementation",
    difficulty: "Easy",
    hasVisualizer: true,
    shortDescription: "First-In-First-Out (FIFO) collection supporting constant O(1) enqueue at rear and dequeue at front.",
    problemStatement: "Implement a complete Queue class in Java supporting enqueue, dequeue, peek, and isEmpty operations using linked list nodes.",
    realWorldApplication: "Printer print queues, web server request dispatch thread pools, asynchronous event queues, breadth-first search (BFS).",
    prerequisites: ["FIFO principle", "Linked List pointers"],
    stepByStepExplanation: [
      "Maintain `front` pointer (for dequeue) and `rear` pointer (for enqueue).",
      "Enqueue: create node, attach `rear.next = newNode`, advance `rear = newNode` in O(1).",
      "Dequeue: record `front.val`, advance `front = front.next` in O(1).",
      "If front becomes null, set `rear = null` (empty queue)."
    ],
    pseudocode: `class Queue:
    front = null, rear = null
    function enqueue(val):
        newNode = Node(val)
        if rear == null: front = rear = newNode
        else: rear.next = newNode, rear = newNode
    function dequeue():
        if front == null: error
        val = front.val
        front = front.next
        if front == null: rear = null
        return val`,
    javaImplementation: `import java.util.NoSuchElementException;

public class CustomQueueDemo {
    static class Node {
        int val;
        Node next;
        Node(int val) { this.val = val; }
    }

    static class LinkedQueue {
        private Node front;
        private Node rear;
        private int size;

        public LinkedQueue() {
            this.front = null;
            this.rear = null;
            this.size = 0;
        }

        // O(1) Enqueue at rear
        public void enqueue(int val) {
            Node newNode = new Node(val);
            if (rear == null) {
                front = rear = newNode;
            } else {
                rear.next = newNode;
                rear = newNode;
            }
            size++;
        }

        // O(1) Dequeue from front
        public int dequeue() {
            if (isEmpty()) {
                throw new NoSuchElementException("Queue is empty!");
            }
            int val = front.val;
            front = front.next;
            if (front == null) {
                rear = null; // Queue is now empty
            }
            size--;
            return val;
        }

        public int peek() {
            if (isEmpty()) {
                throw new NoSuchElementException("Queue is empty!");
            }
            return front.val;
        }

        public boolean isEmpty() {
            return front == null;
        }

        public int size() {
            return size;
        }
    }

    public static void main(String[] args) {
        LinkedQueue queue = new LinkedQueue();

        System.out.println("Enqueueing: 10, 20, 30");
        queue.enqueue(10);
        queue.enqueue(20);
        queue.enqueue(30);

        System.out.println("Peek front: " + queue.peek());    // 10
        System.out.println("Dequeue:    " + queue.dequeue()); // 10
        System.out.println("Dequeue:    " + queue.dequeue()); // 20

        System.out.println("Queue size remaining: " + queue.size()); // 1
    }
}`,
    sampleInput: "Enqueue: 10, 20, 30; Peek; Dequeue; Dequeue",
    expectedOutput: "Enqueueing: 10, 20, 30\nPeek front: 10\nDequeue:    10\nDequeue:    20\nQueue size remaining: 1",
    codeExplanation: "1. Front and rear pointers decouple insertion from removal.\n2. Enqueueing touches only `rear`, dequeueing touches only `front`, ensuring strictly O(1) time.\n3. Memory is dynamically allocated and freed per node.",
    timeComplexity: {
      best: "O(1) - Enqueue, Dequeue, Peek.",
      average: "O(1) - Strictly constant time.",
      worst: "O(1) - Guaranteed constant bound.",
      note: "True O(1) performance."
    },
    spaceComplexity: {
      value: "O(n)",
      note: "Memory proportional to number of active elements in queue."
    },
    advantages: [
      "Strictly O(1) enqueue and dequeue.",
      "Fair First-Come-First-Served ordering."
    ],
    limitations: [
      "No random access."
    ],
    edgeCases: [
      "Dequeue on empty queue (throws exception).",
      "Last element dequeued resets rear to null."
    ],
    practiceProblems: [
      { title: "225. Implement Stack using Queues", difficulty: "Easy", link: "https://leetcode.com/problems/implement-stack-using-queues/" },
      { title: "933. Number of Recent Calls", difficulty: "Easy", link: "https://leetcode.com/problems/number-of-recent-calls/" }
    ]
  },

  "circular-queue": {
    id: "circular-queue",
    title: "Circular Queue (Ring Buffer)",
    category: "queues",
    categoryTitle: "Queues",
    subcategory: "FIFO Structures",
    slug: "circular-queue",
    difficulty: "Medium",
    hasVisualizer: true,
    shortDescription: "A fixed-size array queue using modulo arithmetic wrap-around to reuse empty slots created by dequeuing without shifting elements.",
    problemStatement: "Design your implementation of the circular queue. The circular queue is a linear data structure in which the operations are performed based on FIFO principle and the last position is connected back to the first position to make a circle.",
    realWorldApplication: "Audio output streaming buffers, ring buffers in device drivers, high-speed network socket packet queues.",
    prerequisites: ["Modulo operator", "Array queue"],
    stepByStepExplanation: [
      "Initialize array of fixed `capacity`, with `front = 0`, `rear = -1`, and `count = 0`.",
      "Enqueue: check full (`count == capacity`). Advance rear using modulo: `rear = (rear + 1) % capacity`. Insert value, `count++`.",
      "Dequeue: check empty (`count == 0`). Advance front using modulo: `front = (front + 1) % capacity`. `count--`.",
      "Front element is `arr[front]`, rear element is `arr[rear]`."
    ],
    pseudocode: `class MyCircularQueue:
    rear = (rear + 1) % capacity
    data[rear] = val
    front = (front + 1) % capacity`,
    javaImplementation: `public class MyCircularQueue {
    private int[] data;
    private int front;
    private int rear;
    private int count;
    private int capacity;

    public MyCircularQueue(int k) {
        this.capacity = k;
        this.data = new int[k];
        this.front = 0;
        this.rear = -1;
        this.count = 0;
    }

    public boolean enQueue(int value) {
        if (isFull()) return false;
        rear = (rear + 1) % capacity; // Modulo wrap-around
        data[rear] = value;
        count++;
        return true;
    }

    public boolean deQueue() {
        if (isEmpty()) return false;
        front = (front + 1) % capacity; // Modulo wrap-around
        count--;
        return true;
    }

    public int Front() {
        if (isEmpty()) return -1;
        return data[front];
    }

    public int Rear() {
        if (isEmpty()) return -1;
        return data[rear];
    }

    public boolean isEmpty() {
        return count == 0;
    }

    public boolean isFull() {
        return count == capacity;
    }

    public static void main(String[] args) {
        MyCircularQueue cq = new MyCircularQueue(3);

        System.out.println("Enqueue 1: " + cq.enQueue(1)); // true
        System.out.println("Enqueue 2: " + cq.enQueue(2)); // true
        System.out.println("Enqueue 3: " + cq.enQueue(3)); // true
        System.out.println("Enqueue 4: " + cq.enQueue(4)); // false (Full!)

        System.out.println("Rear element:  " + cq.Rear());  // 3
        System.out.println("Dequeue:       " + cq.deQueue()); // true
        System.out.println("Enqueue 4 now: " + cq.enQueue(4)); // true (Reuses wrapped slot!)
        System.out.println("Rear element:  " + cq.Rear());  // 4
    }
}`,
    sampleInput: "Queue capacity = 3. Operations: enQueue(1, 2, 3), enQueue(4), deQueue(), enQueue(4)",
    expectedOutput: "Enqueue 1: true\nEnqueue 2: true\nEnqueue 3: true\nEnqueue 4: false\nRear element:  3\nDequeue:       true\nEnqueue 4 now: true\nRear element:  4",
    codeExplanation: "1. Modulo `(index + 1) % capacity` wraps pointers back to index 0 when they reach capacity - 1.\n2. Reuses vacated slots without needing expensive O(n) element shifting.\n3. Eliminates false overflow bugs of naive array queues.",
    timeComplexity: {
      best: "O(1) - All operations.",
      average: "O(1) - Strictly constant.",
      worst: "O(1) - Guaranteed.",
      note: "Constant-time buffer manipulation."
    },
    spaceComplexity: {
      value: "O(k)",
      note: "Preallocated fixed capacity k."
    },
    advantages: [
      "Zero dynamic memory reallocation.",
      "Prevents memory fragmentation in long-running streaming loops."
    ],
    limitations: [
      "Fixed capacity cannot dynamically grow without reallocation."
    ],
    edgeCases: [
      "Enqueueing when full returns false.",
      "Front/Rear queries on empty queue return -1."
    ],
    practiceProblems: [
      { title: "622. Design Circular Queue", difficulty: "Medium", link: "https://leetcode.com/problems/design-circular-queue/" },
      { title: "641. Design Circular Deque", difficulty: "Medium", link: "https://leetcode.com/problems/design-circular-deque/" }
    ]
  },

  "priority-queue": {
    id: "priority-queue",
    title: "Priority Queue & Binary Heap Basics",
    category: "queues",
    categoryTitle: "Queues",
    subcategory: "FIFO Structures",
    slug: "priority-queue",
    difficulty: "Medium",
    hasVisualizer: false,
    shortDescription: "An abstract queue where elements are served based on priority rather than arrival time, backed by a Binary Heap.",
    problemStatement: "Given an array of integers and an integer k, find the k-th largest element in the array using a Min-PriorityQueue.",
    realWorldApplication: "Dijkstra's shortest path algorithm, Huffman data compression, hospital emergency triage scheduling, OS process priority scheduler.",
    prerequisites: ["Binary Heap", "Comparable and Comparator"],
    stepByStepExplanation: [
      "Maintain a Min-Heap of size k.",
      "For each element in array: add to heap.",
      "If heap size exceeds k: remove the minimum root (`heap.poll()`).",
      "After scanning all elements, the root of the heap holds the k-th largest element."
    ],
    pseudocode: `function findKthLargest(nums, k):
    minHeap = PriorityQueue()
    for num in nums:
        minHeap.add(num)
        if minHeap.size() > k:
            minHeap.poll()
    return minHeap.peek()`,
    javaImplementation: `import java.util.PriorityQueue;

public class PriorityQueueDemo {
    public static int findKthLargest(int[] nums, int k) {
        // Min-Heap: smallest element is always at root
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();

        for (int num : nums) {
            minHeap.offer(num);
            // If heap grows beyond k, discard smallest element
            if (minHeap.size() > k) {
                minHeap.poll();
            }
        }

        // Root of size-k min-heap is the k-th largest overall
        return minHeap.peek();
    }

    public static void main(String[] args) {
        int[] nums = {3, 2, 1, 5, 6, 4};
        int k = 2;

        int kthLargest = findKthLargest(nums, k);
        System.out.println("Array: " + java.util.Arrays.toString(nums));
        System.out.println("K = " + k);
        System.out.println("The " + k + "-th largest element is: " + kthLargest); // 5
    }
}`,
    sampleInput: "nums = [3, 2, 1, 5, 6, 4], k = 2",
    expectedOutput: "Array: [3, 2, 1, 5, 6, 4]\nK = 2\nThe 2-th largest element is: 5",
    codeExplanation: "1. `PriorityQueue<Integer>` in Java is by default a Min-Heap.\n2. By keeping only the k largest elements seen so far, heap size never exceeds k + 1.\n3. Insertion and deletion cost O(log k) rather than O(log n), producing O(n log k) overall time.",
    timeComplexity: {
      best: "O(n log k) - Optimal top-k extraction.",
      average: "O(n log k) - Vastly faster than O(n log n) full sorting when k << n.",
      worst: "O(n log k) - Guaranteed logarithmic heap bound.",
      note: "Optimal bounded memory processing."
    },
    spaceComplexity: {
      value: "O(k)",
      note: "Heap retains at most k + 1 elements at any instant."
    },
    advantages: [
      "Processes infinite streaming data with strictly O(k) memory.",
      "Does not require storing the full dataset in memory."
    ],
    limitations: [
      "Heap elements are partially ordered; finding the median requires two balanced heaps."
    ],
    edgeCases: [
      "k = 1 (finds max element).",
      "k = nums.length (finds min element)."
    ],
    practiceProblems: [
      { title: "215. Kth Largest Element in an Array", difficulty: "Medium", link: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
      { title: "703. Kth Largest Element in a Stream", difficulty: "Easy", link: "https://leetcode.com/problems/kth-largest-element-in-a-stream/" }
    ]
  },

  "deque": {
    id: "deque",
    title: "Double-Ended Queue (Deque)",
    category: "queues",
    categoryTitle: "Queues",
    subcategory: "FIFO Structures",
    slug: "deque",
    difficulty: "Medium",
    hasVisualizer: false,
    shortDescription: "A generalized queue supporting constant O(1) element insertion and removal at both the front and rear endpoints.",
    problemStatement: "Solve the Sliding Window Maximum problem in linear O(n) time using a Monotonic Double-Ended Queue (Deque).",
    realWorldApplication: "Sliding window maximum/minimum algorithms, work-stealing thread schedulers (Java ForkJoinPool), undo/redo history buffers.",
    prerequisites: ["Queue Implementation", "Monotonic Invariant"],
    stepByStepExplanation: [
      "Maintain a Deque storing indices in monotonically decreasing value order.",
      "For each element at index i:",
      "Remove indices from front if they have fallen outside the current window (`deque.peekFirst() <= i - k`).",
      "Remove indices from back if their values are smaller than nums[i] (`nums[deque.peekLast()] <= nums[i]`).",
      "Add current index i to back.",
      "Window maximum is always at `nums[deque.peekFirst()]` for i >= k - 1."
    ],
    pseudocode: `function maxSlidingWindow(nums, k):
    deque = new ArrayDeque()
    res = []
    for i from 0 to n - 1:
        if not deque.isEmpty() and deque.peekFirst() <= i - k:
            deque.pollFirst()
        while not deque.isEmpty() and nums[deque.peekLast()] <= nums[i]:
            deque.pollLast()
        deque.offerLast(i)
        if i >= k - 1:
            res.add(nums[deque.peekFirst()])
    return res`,
    javaImplementation: `import java.util.ArrayDeque;
import java.util.Arrays;
import java.util.Deque;

public class SlidingWindowMaximumDeque {
    public static int[] maxSlidingWindow(int[] nums, int k) {
        if (nums == null || nums.length == 0 || k <= 0) return new int[0];

        int n = nums.length;
        int[] result = new int[n - k + 1];
        int resultIndex = 0;

        // Monotonic decreasing deque storing indices
        Deque<Integer> deque = new ArrayDeque<>();

        for (int i = 0; i < n; i++) {
            // 1. Remove elements outside current sliding window [i - k + 1 ... i]
            if (!deque.isEmpty() && deque.peekFirst() <= i - k) {
                deque.pollFirst();
            }

            // 2. Remove smaller elements from rear as they can never be window maximum
            while (!deque.isEmpty() && nums[deque.peekLast()] <= nums[i]) {
                deque.pollLast();
            }

            // 3. Add current index to rear
            deque.offerLast(i);

            // 4. Record current window maximum once first window of size k is formed
            if (i >= k - 1) {
                result[resultIndex++] = nums[deque.peekFirst()];
            }
        }

        return result;
    }

    public static void main(String[] args) {
        int[] nums = {1, 3, -1, -3, 5, 3, 6, 7};
        int k = 3;

        int[] maxes = maxSlidingWindow(nums, k);
        System.out.println("Array: " + Arrays.toString(nums) + ", Window K = " + k);
        System.out.println("Sliding Window Maximums: " + Arrays.toString(maxes));
        // Expected: [3, 3, 5, 5, 6, 7]
    }
}`,
    sampleInput: "nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3",
    expectedOutput: "Array: [1, 3, -1, -3, 5, 3, 6, 7], Window K = 3\nSliding Window Maximums: [3, 3, 5, 5, 6, 7]",
    codeExplanation: "1. The Deque stores indices in decreasing order of element values: `deque.peekFirst()` is always the maximum.\n2. Elements smaller than incoming `nums[i]` are purged from the back in O(1) amortized time.\n3. Each element is added to and removed from the deque at most once, achieving O(n) total time.",
    timeComplexity: {
      best: "O(n) - Single linear sweep.",
      average: "O(n) - Amortized constant time per element.",
      worst: "O(n) - Guaranteed linear bound.",
      note: "Vastly outperforms naive O(n * k) window scan."
    },
    spaceComplexity: {
      value: "O(k)",
      note: "Deque contains at most k indices."
    },
    advantages: [
      "Strictly linear O(n) solution for sliding window maximum.",
      "Operates efficiently at both ends."
    ],
    limitations: [
      "Requires tracking indices rather than values to maintain window boundaries."
    ],
    edgeCases: [
      "k = 1 (result is identical to original array).",
      "k = nums.length (single maximum returned)."
    ],
    practiceProblems: [
      { title: "239. Sliding Window Maximum", difficulty: "Hard", link: "https://leetcode.com/problems/sliding-window-maximum/" },
      { title: "641. Design Circular Deque", difficulty: "Medium", link: "https://leetcode.com/problems/design-circular-deque/" }
    ]
  }
};
