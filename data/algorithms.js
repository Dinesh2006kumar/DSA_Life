// Canonical Algorithm and DSA Lesson Store (85 lessons across 18 categories)
import { DSA_TOPICS } from "./topics.js";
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
import { MULTI_LANG_PART1 } from "./implementations/multiLang/part1.js";
import { MULTI_LANG_PART2 } from "./implementations/multiLang/part2.js";
import { MULTI_LANG_PART3 } from "./implementations/multiLang/part3.js";
import { MULTI_LANG_PART4 } from "./implementations/multiLang/part4.js";

const MULTI_LANG_BY_SLUG = {
  ...MULTI_LANG_PART1,
  ...MULTI_LANG_PART2,
  ...MULTI_LANG_PART3,
  ...MULTI_LANG_PART4,
};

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

// Build authoritative category & title lookup directly from DSA_TOPICS
const CANONICAL_SUBTOPIC_META = new Map();
for (const topic of DSA_TOPICS) {
  for (const sub of topic.subtopics || []) {
    CANONICAL_SUBTOPIC_META.set(sub.slug, {
      category: topic.slug,
      categoryTitle: topic.title,
    });
  }
}

// Lessons without a dedicated generator in AlgorithmVisualizerHub must not claim hasVisualizer=true
const NO_VISUALIZER_SLUGS = new Set(["recursion-basics", "two-sum", "subarray-sum-zero"]);

export const ALGORITHMS = Object.fromEntries(
  Object.entries(RAW_ALGORITHMS).map(([slug, algo]) => {
    const canonical = CANONICAL_SUBTOPIC_META.get(slug);
    const hasVisualizer = NO_VISUALIZER_SLUGS.has(slug) ? false : Boolean(algo.hasVisualizer);
    const multi = MULTI_LANG_BY_SLUG[slug] || {};
    const implementations = {
      java: algo.javaImplementation || "",
      python: multi.python || "",
      cpp: multi.cpp || "",
    };

    if (process.env.NODE_ENV !== "production") {
      const missing = ["java", "python", "cpp"].filter(
        (lang) => typeof implementations[lang] !== "string" || !implementations[lang].trim()
      );
      if (missing.length > 0) {
        console.warn(`[ALGORITHMS] Lesson "${slug}" is missing implementations for: ${missing.join(", ")}`);
      }
    }

    return [
      slug,
      {
        ...algo,
        ...(canonical || {}),
        hasVisualizer,
        implementations,
      },
    ];
  })
);

export default ALGORITHMS;
