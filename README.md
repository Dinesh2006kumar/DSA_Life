# DSA Explorer – Interactive Data Structures and Algorithms Learning Platform

**DSA Explorer** is a modern, developer-oriented interactive educational web platform designed to help students and software engineers truly understand Data Structures & Algorithms through live step-by-step visualizations, playback controls, code walkthroughs, Java implementations, and curated practice problems.

---

## 🚀 Key Features

### 1. Interactive Algorithm Visualization Engine
- **Step-by-Step State Generation**: Algorithm executions generate a sequence of immutable discrete states without arbitrary `setTimeout` delays.
- **Full Playback Controls**: Play, Pause, Resume, Step Next, Step Previous, Reset, and scrubbable progress bar.
- **Speed Customization**: Toggle between `0.5x`, `1.0x`, `1.5x`, and `2.0x` animation speeds.
- **Custom Inputs**: Test search algorithms and sorting algorithms with custom arrays or one-click random array generators.
- **Real-Time Visual Indicators**: Color-coded highlights for `Comparing` (amber), `Swapping` (rose), `Sorted/Found` (emerald), `Pivot` (purple), and `Discarded` (opacity 0.4).

### 2. Supported Visualizations
- **Arrays & Searching**:
  - Linear Search (Sequential scanning with match highlights)
  - Binary Search (Low/High/Mid boundary shrink and logarithmic search space halving)
- **Arrays & Sorting**:
  - Bubble Sort (Adjacent comparison bubbling and O(n) early termination flag)
  - Selection Sort (Minimum index search and element swapping)
  - Insertion Sort (Key selection, shifted elements, and in-place insertion)
  - Merge Sort (Recursive divide-and-conquer splitting and buffer merging)
  - Quick Sort (Lomuto partitioning around pivot element)
  - Heap Sort (Max-Heap creation and O(n log n) root extraction)
  - Kadane's Algorithm (Contiguous maximum subarray sum tracker)
- **Linear Data Structures**:
  - Singly Linked List (Node insertion at head/tail, deletion, and pointer traversal)
  - Stack (LIFO container with push, pop, peek, overflow, and underflow protections)
  - Queue (FIFO pipeline with Front and Rear pointer tracking and circular wrapping)
- **Hierarchical & Non-Linear**:
  - Binary Tree Traversals (Inorder, Preorder, Postorder, and Level Order traversals with active node glow)
  - Graph BFS & Shortest Path (Layered queue discovery and Dijkstra's edge relaxation)
- **Dynamic Programming**:
  - 0/1 Knapsack Problem (Interactive 2D DP Table with active recurrence formula highlight)

### 3. Comprehensive 12-Module DSA Architecture
1. **DSA Foundations**: Big O notation, Asymptotic bounds, Time & Space complexity, Recursion basics
2. **Arrays**: Searching, Sorting, Two Pointers, Sliding Window, Kadane's, Dutch National Flag
3. **Strings**: Traversal, Palindrome, Anagram, Frequency Counting, Pattern Matching
4. **Linked Lists**: Singly, Doubly, Circular, Reversal, Cycle Detection, Merge Two Sorted Lists
5. **Stacks**: Implementation, Balanced Parentheses, Next Greater Element, Monotonic Stack
6. **Queues**: Implementation, Circular Queue, Deque, Priority Queue
7. **Hashing**: Hash Tables, Collision Handling, Two Sum, Subarray Sum Equals K
8. **Trees**: Binary Trees, BST, Traversals, Height, Diameter, LCA, AVL Trees
9. **Graphs**: Matrix vs List, BFS, DFS, Dijkstra's Shortest Path, Topological Sort, MST
10. **Recursion & Backtracking**: Subsets, Permutations, N-Queens, Sudoku Solver
11. **Greedy Algorithms**: Activity Selection, Fractional Knapsack, Jump Game, Huffman Coding
12. **Dynamic Programming**: Memoization vs Tabulation, 0/1 Knapsack, Coin Change, LCS, LIS

### 4. Code Implementation & Analysis
- **Java as Primary Language**: Complete, clean Java implementations with syntax-highlighted line numbers.
- **JavaScript Support**: Multi-language tab switcher to view equivalent JavaScript code.
- **Copy to Clipboard**: Quick one-click copy with feedback icon.
- **Complexity Analysis**: Big O breakdown for Best, Average, and Worst cases, plus Auxiliary Space notes.
- **Edge Cases & Trade-offs**: Real-world considerations and boundary tests.

### 5. Practice & Interview Section
- Filter by topic, algorithm pattern, or difficulty (**Easy**, **Medium**, **Hard**).
- Includes problem descriptions, example inputs/outputs, constraints, hints, solution explanations, and complete Java solutions.

### 6. Client-Side Features & Zero Backend Requirement
- **No external API or database required**: All learning content is structured locally.
- **Local Bookmarks**: Save topics and algorithms for rapid access via local browser storage.
- **Global Search**: Command palette (`Ctrl + K` / `Cmd + K`) for instant instant querying across all topics, algorithms, and practice questions.
- **Dark & Light Mode**: Default dark developer theme with light mode toggle.

---

## 🛠️ Technology Stack
- **Framework**: Next.js 14 (App Router)
- **UI Library**: React 18
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **State**: React hooks & browser LocalStorage

---

## 🏃 Running the Application Locally

1. **Install dependencies**:
   \`\`\`bash
   npm install
   \`\`\`

2. **Run development server**:
   \`\`\`bash
   npm run dev
   \`\`\`
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build for production**:
   \`\`\`bash
   npm run build
   \`\`\`

4. **Start production server**:
   \`\`\`bash
   npm start
   \`\`\`
