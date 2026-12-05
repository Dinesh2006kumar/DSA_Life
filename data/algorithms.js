// Unified Algorithm and DSA Data Store for all 67 topics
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

export const ALGORITHMS = {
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
};

export default ALGORITHMS;
