// Expandable Tree Roadmap Data — Derived directly from the canonical 18-category DSA_TOPICS curriculum
import { DSA_TOPICS } from "./topics.js";
import { ALGORITHMS } from "./algorithms.js";

const ROADMAP_CATEGORY_META = {
  foundations: {
    isStart: true,
    estimatedTime: "1 week",
    prerequisites: [],
    prereqLabels: ["None (Beginner Starting Point)"],
  },
  arrays: {
    estimatedTime: "2 weeks",
    prerequisites: ["foundations"],
    prereqLabels: ["DSA Foundations"],
  },
  searching: {
    estimatedTime: "1 week",
    prerequisites: ["arrays"],
    prereqLabels: ["Arrays"],
  },
  sorting: {
    estimatedTime: "1-2 weeks",
    prerequisites: ["arrays", "recursion"],
    prereqLabels: ["Arrays", "Recursion"],
  },
  strings: {
    estimatedTime: "1-2 weeks",
    prerequisites: ["arrays"],
    prereqLabels: ["Arrays"],
  },
  "linked-lists": {
    estimatedTime: "1-2 weeks",
    prerequisites: ["foundations"],
    prereqLabels: ["DSA Foundations", "Java Object References"],
  },
  stacks: {
    estimatedTime: "1 week",
    prerequisites: ["arrays", "linked-lists"],
    prereqLabels: ["Arrays or Linked Lists"],
  },
  queues: {
    estimatedTime: "1 week",
    prerequisites: ["arrays", "linked-lists"],
    prereqLabels: ["Arrays or Linked Lists"],
  },
  hashing: {
    estimatedTime: "1 week",
    prerequisites: ["arrays"],
    prereqLabels: ["Arrays"],
  },
  trees: {
    estimatedTime: "2 weeks",
    prerequisites: ["recursion", "queues"],
    prereqLabels: ["Recursion", "Queues (for BFS)"],
  },
  heaps: {
    estimatedTime: "1 week",
    prerequisites: ["arrays", "trees"],
    prereqLabels: ["Arrays", "Trees"],
  },
  tries: {
    estimatedTime: "1 week",
    prerequisites: ["strings", "trees"],
    prereqLabels: ["Strings", "Trees"],
  },
  graphs: {
    estimatedTime: "2-3 weeks",
    prerequisites: ["trees", "stacks", "queues", "heaps"],
    prereqLabels: ["Trees", "Stacks & Queues", "Heaps"],
  },
  recursion: {
    estimatedTime: "1 week",
    prerequisites: ["foundations"],
    prereqLabels: ["DSA Foundations"],
  },
  backtracking: {
    estimatedTime: "1-2 weeks",
    prerequisites: ["recursion"],
    prereqLabels: ["Recursion"],
  },
  greedy: {
    estimatedTime: "1 week",
    prerequisites: ["sorting", "heaps"],
    prereqLabels: ["Sorting", "Heaps"],
  },
  "dynamic-programming": {
    estimatedTime: "2-3 weeks",
    prerequisites: ["recursion", "arrays"],
    prereqLabels: ["Recursion", "Arrays"],
  },
  "bit-manipulation": {
    estimatedTime: "1 week",
    prerequisites: ["foundations"],
    prereqLabels: ["DSA Foundations"],
  },
};

export const EXPANDABLE_ROADMAP_TOPICS = DSA_TOPICS.map((topic, index) => {
  const meta = ROADMAP_CATEGORY_META[topic.slug] || {};
  return {
    id: topic.id,
    order: index + 1,
    title: topic.title,
    shortTitle: topic.title,
    slug: topic.slug,
    isStart: Boolean(meta.isStart),
    estimatedTime: meta.estimatedTime || "1 week",
    prerequisites: meta.prerequisites || [],
    prereqLabels: meta.prereqLabels || topic.prerequisites || [],
    description: topic.description,
    icon: topic.icon,
    subtopics: (topic.subtopics || []).map((sub, subIndex) => {
      const algo = ALGORITHMS[sub.slug];
      const difficulty = algo?.difficulty || "Medium";
      const estimatedMinutes =
        difficulty === "Easy" ? 25 : difficulty === "Hard" ? 45 : 35;

      return {
        id: sub.id,
        title: sub.title,
        order: subIndex + 1,
        slug: sub.slug,
        href: `/${topic.slug}/${sub.slug}`,
        description: sub.description,
        hasVisualizer: Boolean(algo?.hasVisualizer),
        estimatedMinutes,
        difficulty,
      };
    }),
  };
});
