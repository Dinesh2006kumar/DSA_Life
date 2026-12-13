import {
  generateLinearSearchSteps,
  generateBinarySearchSteps,
  generateBubbleSortSteps,
  generateSelectionSortSteps,
  generateInsertionSortSteps,
  generateMergeSortSteps,
  generateQuickSortSteps,
  generateHeapSortSteps,
  generateKadaneSteps,
} from "./arrayGenerators.js";
import {
  generateLinkedListSteps,
  generateStackSteps,
  generateQueueSteps,
  generateCircularQueueSteps,
  generateTreeTraversalSteps,
  generateGraphSteps,
  generateDPKnapsackSteps,
} from "./dsGenerators.js";
import {
  generateTwoPointersSteps,
  generateSlidingWindowSteps,
  generatePrefixSumSteps,
  generateDutchNationalFlagSteps,
  generateLowerUpperBoundSteps,
  generatePalindromeSteps,
  generateKMPSteps,
  generateBalancedParenthesesSteps,
  generateNextGreaterElementSteps,
  generateRecursionTreeSteps,
  generateNQueensSteps,
  generateClimbingStairsSteps,
  generateLCSSteps,
} from "./extendedGenerators.js";

/**
 * Declarative registry mapping algorithm slugs/aliases to pure step generators,
 * renderer types, and supported input controls.
 */
export const VISUALIZER_REGISTRY = {
  "linear-search": {
    type: "cells",
    controls: { array: true, target: true },
    generate: ({ safeArr, target }) => generateLinearSearchSteps(safeArr, target),
  },
  "binary-search": {
    type: "cells",
    controls: { array: true, target: true },
    generate: ({ safeArr, target }) => generateBinarySearchSteps(safeArr, target),
  },
  "lower-upper-bound": {
    type: "cells",
    controls: { array: true, target: true },
    generate: ({ safeArr, target }) => generateLowerUpperBoundSteps(safeArr, target),
  },
  "two-pointers": {
    type: "cells",
    controls: { array: true, target: true },
    generate: ({ safeArr, target }) => generateTwoPointersSteps(safeArr, target),
  },
  "sliding-window": {
    type: "cells",
    controls: { array: true },
    generate: ({ safeArr }) => generateSlidingWindowSteps(safeArr, 3),
  },
  "prefix-sum": {
    type: "cells",
    controls: { array: true },
    generate: ({ safeArr }) => generatePrefixSumSteps(safeArr),
  },
  "dutch-national-flag": {
    type: "cells",
    controls: {},
    generate: () => generateDutchNationalFlagSteps([2, 0, 2, 1, 1, 0, 2, 1]),
  },
  "bubble-sort": {
    type: "bars",
    controls: { array: true },
    generate: ({ safeArr }) => generateBubbleSortSteps(safeArr),
  },
  "selection-sort": {
    type: "bars",
    controls: { array: true },
    generate: ({ safeArr }) => generateSelectionSortSteps(safeArr),
  },
  "insertion-sort": {
    type: "bars",
    controls: { array: true },
    generate: ({ safeArr }) => generateInsertionSortSteps(safeArr),
  },
  "merge-sort": {
    type: "bars",
    controls: { array: true },
    generate: ({ safeArr }) => generateMergeSortSteps(safeArr),
  },
  "quick-sort": {
    type: "bars",
    controls: { array: true },
    generate: ({ safeArr }) => generateQuickSortSteps(safeArr),
  },
  "heap-sort": {
    type: "bars",
    controls: { array: true },
    generate: ({ safeArr }) => generateHeapSortSteps(safeArr),
  },
  "kadanes-algorithm": {
    type: "bars",
    controls: { array: true },
    generate: ({ safeArr }) => generateKadaneSteps(safeArr),
  },
  "palindrome-checking": {
    type: "cells",
    controls: {},
    generate: () => generatePalindromeSteps("racecar"),
  },
  "kmp-algorithm": {
    type: "cells",
    controls: {},
    generate: () => generateKMPSteps("ABABCABAB"),
  },
  "singly-linked-list": {
    type: "linked-list",
    controls: {},
    generate: ({ safeArr }) => generateLinkedListSteps(safeArr.slice(0, 5)),
  },
  "stack-implementation": {
    type: "stack",
    controls: {},
    generate: () => generateStackSteps(),
  },
  "balanced-parentheses": {
    type: "stack",
    controls: {},
    generate: () => generateBalancedParenthesesSteps("{[()]}"),
  },
  "next-greater-element": {
    type: "cells",
    controls: { array: true },
    generate: ({ safeArr }) => generateNextGreaterElementSteps(safeArr.slice(0, 6)),
  },
  "recursion-tree": {
    type: "stack",
    controls: {},
    generate: () => generateRecursionTreeSteps(4),
  },
  "n-queens": {
    type: "cells",
    controls: {},
    generate: () => generateNQueensSteps(4),
  },
  "queue-implementation": {
    type: "queue",
    controls: {},
    generate: () => generateQueueSteps(),
  },
  "circular-queue": {
    type: "queue",
    controls: {},
    generate: () => generateCircularQueueSteps(5),
  },
  "binary-tree-traversals": {
    type: "tree",
    controls: { tree: true },
    generate: ({ treeTraversal }) => generateTreeTraversalSteps(treeTraversal || "inorder"),
  },
  "bfs-traversal": {
    type: "graph",
    controls: { graph: true },
    generate: ({ graphAlgorithm }) => generateGraphSteps(graphAlgorithm || "bfs", "A"),
  },
  "dijkstras-algorithm": {
    type: "graph",
    controls: { graph: true },
    generate: () => generateGraphSteps("dijkstra", "A"),
  },
  "knapsack-01": {
    type: "dp",
    controls: {},
    generate: () => generateDPKnapsackSteps([2, 3, 4], [3, 4, 5], 5),
  },
  "climbing-stairs": {
    type: "cells",
    controls: {},
    generate: () => generateClimbingStairsSteps(5),
  },
  "longest-common-subsequence": {
    type: "dp",
    controls: {},
    generate: () => generateLCSSteps("ABCDE", "ACE"),
  },
};

const ALIAS_MAP = {
  kadane: "kadanes-algorithm",
  "linked-list": "singly-linked-list",
  "linked-list-reversal": "singly-linked-list",
  "middle-linked-list": "singly-linked-list",
  "cycle-detection": "singly-linked-list",
  stack: "stack-implementation",
  "monotonic-stack": "next-greater-element",
  queue: "queue-implementation",
  "tree-traversal": "binary-tree-traversals",
  "binary-search-tree": "binary-tree-traversals",
  tree: "binary-tree-traversals",
  "dfs-traversal": "bfs-traversal",
  "graph-bfs-dfs": "bfs-traversal",
  "topological-sorting": "bfs-traversal",
  "minimum-spanning-tree": "dijkstras-algorithm",
  dijkstra: "dijkstras-algorithm",
  "dp-knapsack": "knapsack-01",
};

export function parseVisualizerArray(rawInput) {
  if (typeof rawInput !== "string") return [];
  return rawInput
    .split(",")
    .map((x) => parseInt(x.trim(), 10))
    .filter((x) => !Number.isNaN(x));
}

export function getVisualizerConfig(algorithmId) {
  const canonicalId = ALIAS_MAP[algorithmId] || algorithmId;
  return VISUALIZER_REGISTRY[canonicalId] || null;
}

export function generateVisualizerSteps(algorithmId, ctx = {}) {
  const config = getVisualizerConfig(algorithmId);
  if (!config) return null;
  const safeArr = Array.isArray(ctx.safeArr) && ctx.safeArr.length > 0
    ? ctx.safeArr.slice(0, 14)
    : [20, 15, 35, 10, 45, 5];
  const target = typeof ctx.target === "number" && !Number.isNaN(ctx.target) ? ctx.target : 35;

  return config.generate({
    safeArr,
    target,
    treeTraversal: ctx.treeTraversal || "inorder",
    graphAlgorithm: ctx.graphAlgorithm || "bfs",
  });
}
