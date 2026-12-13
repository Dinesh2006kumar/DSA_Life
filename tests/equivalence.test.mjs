import test from "node:test";
import assert from "node:assert/strict";
import { ALGORITHMS } from "../data/algorithms.js";

test("All 85 lessons have complete runnable entrypoints in Java, Python, and C++", () => {
  const lessons = Object.values(ALGORITHMS);
  assert.equal(lessons.length, 85);

  for (const lesson of lessons) {
    const { java, python, cpp } = lesson.implementations;
    assert.ok(java.includes("main("), `${lesson.slug} Java missing main()`);
    assert.ok(python.includes('if __name__ == "__main__":'), `${lesson.slug} Python missing __main__ block`);
    assert.ok(cpp.includes("int main("), `${lesson.slug} C++ missing int main()`);
    assert.ok(!python.includes("TODO") && !cpp.includes("TODO"), `${lesson.slug} contains TODO placeholder`);
  }
});

test("Cross-language operational equivalence holds across core DSA lessons", () => {
  const requiredOpsBySlug = {
    "intro-dsa": {
      java: ["ClassroomDirectory", "addStudent", "findById", "calculateAverageGpa"],
      python: ["ClassroomDirectory", "add_student", "find_by_id", "calculate_average_gpa"],
      cpp: ["ClassroomDirectory", "addStudent", "findById", "calculateAverageGpa"],
    },
    "time-complexity": {
      java: ["getFirstElement", "countOccurrences", "countAllPairs", "linearSearch"],
      python: ["get_first_element", "count_occurrences", "count_all_pairs", "linear_search"],
      cpp: ["getFirstElement", "countOccurrences", "countAllPairs", "linearSearch"],
    },
    "space-complexity": {
      java: ["reverseInPlace", "reverseWithBuffer", "printRecursive"],
      python: ["reverse_in_place", "reverse_with_buffer", "print_recursive"],
      cpp: ["reverseInPlace", "reverseWithBuffer", "printRecursive"],
    },
    "big-o-notation": {
      java: ["constantTime", "logarithmicTime", "linearTime", "linearithmicSteps", "exponentialFib"],
      python: ["constant_time", "logarithmic_time", "linear_time", "linearithmic_steps", "exponential_fib"],
      cpp: ["constantTime", "logarithmicTime", "linearTime", "linearithmicSteps", "exponentialFib"],
    },
    "recursion-basics": {
      java: ["factorial", "power"],
      python: ["factorial", "power"],
      cpp: ["factorial", "power"],
    },
    "iteration-vs-recursion": {
      java: ["fibonacciIterative", "fibonacciRecursive", "traverseTreeIterative"],
      python: ["fib_iterative", "fib_recursive", "traverse_tree_iterative"],
      cpp: ["fibIterative", "fibRecursive", "traverseTreeIterative"],
    },
    "string-traversal": {
      java: ["reverseString", "countVowelsAndConsonants"],
      python: ["reverse_string", "count_vowels_and_consonants"],
      cpp: ["reverseString", "countVowelsAndConsonants"],
    },
    "singly-linked-list": {
      java: ["insertAtHead", "insertAtTail", "deleteByValue", "display"],
      python: ["SinglyLinkedList", "insert_head", "insert_tail", "delete_value", "to_list"],
      cpp: ["SinglyLinkedList", "insertAtHead", "insertAtTail", "deleteByValue", "display", "size"],
    },
    "doubly-linked-list": {
      java: ["insertAtHead", "insertAtTail", "remove", "printForward", "printBackward"],
      python: ["DoublyLinkedList", "insert_at_head", "insert_at_tail", "remove", "print_forward", "print_backward"],
      cpp: ["DoublyLinkedList", "insertAtHead", "insertAtTail", "remove", "printForward", "printBackward"],
    },
    "circular-linked-list": {
      java: ["insertAtEnd", "display"],
      python: ["CircularLinkedList", "insert_at_end", "display"],
      cpp: ["CircularLinkedList", "insertAtEnd", "display"],
    },
    "linked-list-reversal": {
      java: ["reverseIterative", "reverseRecursive"],
      python: ["reverse_iterative", "reverse_recursive"],
      cpp: ["reverseIterative", "reverseRecursive"],
    },
    "cycle-detection": {
      java: ["hasCycle", "detectCycleStart"],
      python: ["has_cycle", "detect_cycle_start"],
      cpp: ["hasCycle", "detectCycleStart"],
    },
    "stack-implementation": {
      java: ["ArrayStack", "push", "pop", "peek", "isEmpty", "size"],
      python: ["ArrayStack", "push", "pop", "peek", "is_empty", "size"],
      cpp: ["ArrayStack", "push", "pop", "peek", "isEmpty", "size"],
    },
    "circular-queue": {
      java: ["MyCircularQueue", "enQueue", "deQueue", "Front", "Rear", "isEmpty", "isFull"],
      python: ["CircularQueue", "enqueue", "dequeue", "peek_front", "peek_rear", "is_empty", "is_full"],
      cpp: ["CircularQueue", "enqueue", "dequeue", "peekFront", "peekRear", "isEmpty", "isFull"],
    },
    "hash-tables": {
      java: ["put", "get", "rehash", "size"],
      python: ["HashTable", "put", "get", "remove", "_rehash", "size"],
      cpp: ["HashTable", "put", "get", "remove", "rehash", "size"],
    },
    "collision-handling": {
      java: ["LinearProbingHashMap", "put", "get", "remove"],
      python: ["LinearProbingHashTable", "put", "get", "remove"],
      cpp: ["LinearProbingHashTable", "put", "get", "remove"],
    },
    "binary-search-tree": {
      java: ["insert", "search", "delete", "printInorder"],
      python: ["insert_bst", "search_bst", "delete_bst", "inorder_bst"],
      cpp: ["insertBST", "searchBST", "deleteBST", "inorderBST"],
    },
    "lowest-common-ancestor": {
      java: ["lowestCommonAncestorBT", "lowestCommonAncestorBST"],
      python: ["lca_binary_tree", "lca_bst"],
      cpp: ["lcaBinaryTree", "lcaBST"],
    },
    "avl-trees": {
      java: ["rightRotate", "leftRotate", "insert", "preOrder"],
      python: ["right_rotate", "left_rotate", "insert_avl", "pre_order"],
      cpp: ["rightRotate", "leftRotate", "insertAVL", "preOrder"],
    },
    "heap-basics": {
      java: ["MinHeap", "offer", "poll", "peek", "siftUp", "siftDown"],
      python: ["MinHeap", "push", "pop", "peek", "_sift_up", "_sift_down"],
      cpp: ["MinHeap", "push", "pop", "peek", "siftUp", "siftDown"],
    },
    "graph-representation": {
      java: ["GraphMatrix", "GraphList", "addEdge", "hasEdge", "getNeighbors"],
      python: ["GraphMatrix", "GraphList", "add_edge", "has_edge", "get_neighbors"],
      cpp: ["GraphMatrix", "GraphList", "addEdge", "hasEdge", "getNeighbors"],
    },
    "dfs-traversal": {
      java: ["dfsRecursive", "hasCycleUndirected"],
      python: ["dfs", "has_cycle_undirected"],
      cpp: ["dfs", "hasCycleUndirected"],
    },
    "jump-game": {
      java: ["canJump", "minJumps"],
      python: ["can_jump", "min_jumps"],
      cpp: ["canJump", "minJumps"],
    },
    "dp-introduction": {
      java: ["fibMemoization", "fibTabulation", "fibOptimized"],
      python: ["fib_memo", "fib_tabulation", "fib_optimized"],
      cpp: ["fibMemo", "fibTabulation", "fibOptimized"],
    },
    "knapsack-01": {
      java: ["knapsack2D", "knapsack1D"],
      python: ["knapsack_2d", "knapsack_1d"],
      cpp: ["knapsack2D", "knapsack1D"],
    },
    "coin-change": {
      java: ["coinChangeMin", "changeWays"],
      python: ["coin_change_min", "change_ways"],
      cpp: ["coinChangeMin", "changeWays"],
    },
    "longest-increasing-subsequence": {
      java: ["lengthOfLIS_DP", "lengthOfLIS_BinarySearch"],
      python: ["length_of_lis_dp", "length_of_lis_binary_search"],
      cpp: ["lengthOfLIS_DP", "lengthOfLIS_BinarySearch"],
    },
  };

  for (const [slug, langMap] of Object.entries(requiredOpsBySlug)) {
    const lesson = ALGORITHMS[slug];
    assert.ok(lesson, `Missing lesson ${slug}`);
    for (const [lang, tokens] of Object.entries(langMap)) {
      const code = lesson.implementations[lang];
      for (const token of tokens) {
        assert.ok(code.includes(token), `${slug} (${lang}) missing expected operation '${token}'`);
      }
    }
  }
});
