// Canonical Algorithm and DSA Lesson Store (85 lessons across 18 categories)
import { FOUNDATIONS_IMPLEMENTATIONS } from "./implementations/foundationsImpl.js";
import { ARRAYS_IMPLEMENTATIONS } from "./implementations/arraysImpl.js";
import { STRINGS_IMPLEMENTATIONS } from "./implementations/stringsImpl.js";
import { LINKED_LISTS_IMPLEMENTATIONS } from "./implementations/linkedListsImpl.js";
import { STACKS_QUEUES_IMPLEMENTATIONS } from "./implementations/stacksQueuesImpl.js";
import { HASHING_IMPLEMENTATIONS } from "./implementations/hashingImpl.js";
import { TREES_IMPLEMENTATIONS } from "./implementations/treesImpl.js";
import { GRAPHS_IMPLEMENTATIONS } from "./implementations/graphsImpl.js";
import { RECURSION_BACKTRACKING_IMPLEMENTATIONS } from "./implementations/recursionBacktrackingImpl.js";
import { GREEDY_IMPLEMENTATIONS } from "./implementations/greedyImpl.js";
import { DP_IMPLEMENTATIONS } from "./implementations/dpImpl.js";
import { ROADMAP_SUPPLEMENT_IMPL } from "./implementations/roadmapSupplementImpl.js";
import { ADVANCED_STRUCTURES_IMPL } from "./implementations/advancedStructuresImpl.js";

const RAW_ALGORITHMS = {
  ...FOUNDATIONS_IMPLEMENTATIONS,
  ...ARRAYS_IMPLEMENTATIONS,
  ...STRINGS_IMPLEMENTATIONS,
  ...LINKED_LISTS_IMPLEMENTATIONS,
  ...STACKS_QUEUES_IMPLEMENTATIONS,
  ...HASHING_IMPLEMENTATIONS,
  ...TREES_IMPLEMENTATIONS,
  ...GRAPHS_IMPLEMENTATIONS,
  ...RECURSION_BACKTRACKING_IMPLEMENTATIONS,
  ...GREEDY_IMPLEMENTATIONS,
  ...DP_IMPLEMENTATIONS,
  ...ROADMAP_SUPPLEMENT_IMPL,
  ...ADVANCED_STRUCTURES_IMPL,
};

// Remove overlapping duplicates superseded by canonical lessons
delete RAW_ALGORITHMS["subsets"];
delete RAW_ALGORITHMS["character-frequency"];
delete RAW_ALGORITHMS["fibonacci-dp"];

// Remap category & categoryTitle to match the 18 canonical categories
const CATEGORY_OVERRIDES = {
  "linear-search": { category: "searching", categoryTitle: "Searching" },
  "binary-search": { category: "searching", categoryTitle: "Searching" },
  "lower-upper-bound": { category: "searching", categoryTitle: "Searching" },
  "binary-search-answer": { category: "searching", categoryTitle: "Searching" },

  "bubble-sort": { category: "sorting", categoryTitle: "Sorting" },
  "selection-sort": { category: "sorting", categoryTitle: "Sorting" },
  "insertion-sort": { category: "sorting", categoryTitle: "Sorting" },
  "merge-sort": { category: "sorting", categoryTitle: "Sorting" },
  "quick-sort": { category: "sorting", categoryTitle: "Sorting" },
  "heap-sort": { category: "sorting", categoryTitle: "Sorting" },

  "recursion-basics": { category: "recursion", categoryTitle: "Recursion" },
  "iteration-vs-recursion": { category: "recursion", categoryTitle: "Recursion" },
  "recursion-tree": { category: "recursion", categoryTitle: "Recursion" },
  "divide-and-conquer": { category: "recursion", categoryTitle: "Recursion" },

  "subsets-power-set": { category: "backtracking", categoryTitle: "Backtracking" },
  "permutations": { category: "backtracking", categoryTitle: "Backtracking" },
  "combination-sum": { category: "backtracking", categoryTitle: "Backtracking" },
  "n-queens": { category: "backtracking", categoryTitle: "Backtracking" },
  "sudoku-solver": { category: "backtracking", categoryTitle: "Backtracking" },
};

// Lessons without a dedicated generator in AlgorithmVisualizerHub must not claim hasVisualizer=true
const NO_VISUALIZER_SLUGS = new Set(["recursion-basics", "two-sum", "subarray-sum-zero"]);

export const ALGORITHMS = Object.fromEntries(
  Object.entries(RAW_ALGORITHMS).map(([slug, algo]) => {
    const override = CATEGORY_OVERRIDES[slug];
    const hasVisualizer = NO_VISUALIZER_SLUGS.has(slug) ? false : Boolean(algo.hasVisualizer);
    return [
      slug,
      {
        ...algo,
        ...(override || {}),
        hasVisualizer,
      },
    ];
  })
);

export default ALGORITHMS;
