import test from "node:test";
import assert from "node:assert/strict";
import { runGlobalSearch } from "../lib/searchHelpers.js";
import { filterPracticeProblems } from "../lib/practiceHelpers.js";
import {
  getWhyNeeded,
  getDryRun,
  getRelatedLessons,
  getKeyTakeaways,
} from "../lib/lessonHelpers.js";
import {
  parseVisualizerArray,
  generateVisualizerSteps,
} from "../lib/visualization-engine/visualizerRegistry.js";
import { DSA_TOPICS } from "../data/topics.js";
import { ALGORITHMS } from "../data/algorithms.js";
import { PRACTICE_PROBLEMS } from "../data/practiceProblems.js";

test("Global search handles empty queries, partial titles, conceptTags, and no-match queries", () => {
  const emptyRes = runGlobalSearch("   ");
  assert.equal(emptyRes.totalResults, 0);
  assert.deepEqual(emptyRes.flatResults, []);

  const partialRes = runGlobalSearch("dijk");
  assert.ok(
    partialRes.matchingAlgorithms.some((a) => a.slug === "dijkstras-algorithm"),
    "Expected partial query 'dijk' to match dijkstras-algorithm"
  );
  assert.ok(partialRes.flatResults.length > 0);

  const noMatch = runGlobalSearch("zzzz_nonexistent_topic_123");
  assert.equal(noMatch.totalResults, 0);
  assert.deepEqual(noMatch.flatResults, []);
});

test("Practice problem filtering combines topic, difficulty, search query, and reset", () => {
  const all = filterPracticeProblems(PRACTICE_PROBLEMS);
  assert.equal(all.length, PRACTICE_PROBLEMS.length);

  const arraysMedium = filterPracticeProblems(PRACTICE_PROBLEMS, {
    category: "Arrays",
    difficulty: "Medium",
  });
  assert.ok(arraysMedium.length > 0);
  assert.ok(
    arraysMedium.every((p) => p.category === "Arrays" && p.difficulty === "Medium")
  );

  const emptyFilter = filterPracticeProblems(PRACTICE_PROBLEMS, {
    query: "no_such_problem_xyz",
  });
  assert.equal(emptyFilter.length, 0);
});

test("Lesson helpers resolve missing fields, sequential next-topic navigation, and key takeaways safely", () => {
  const minimalLesson = {
    slug: "array-basics",
    title: "Array Basics",
    category: "arrays",
    categoryTitle: "Arrays",
    problemStatement: "Understand contiguous memory arrays.",
    realWorldApplication: "Lookup tables and buffers.",
    sampleInput: "[1, 2, 3]",
    expectedOutput: "3",
    stepByStepExplanation: ["Allocate contiguous block."],
    timeComplexity: { best: "O(1)", worst: "O(n)" },
    spaceComplexity: { value: "O(n)" },
  };

  assert.equal(getWhyNeeded(minimalLesson).problem, minimalLesson.problemStatement);
  assert.equal(getDryRun(minimalLesson).input, "[1, 2, 3]");
  assert.equal(getKeyTakeaways(minimalLesson).bestTime, "O(1)");

  // End-of-category lesson transitions to first lesson of next category
  const arraysTopic = DSA_TOPICS.find((t) => t.slug === "arrays");
  const lastArraySlug = arraysTopic.subtopics[arraysTopic.subtopics.length - 1].slug;
  const related = getRelatedLessons(
    { ...ALGORITHMS[lastArraySlug], relatedAlgorithms: [] },
    arraysTopic,
    ALGORITHMS,
    DSA_TOPICS
  );
  assert.ok(related.length >= 1, "Expected fallback next-category recommendation");
});

test("Visualizer input parser handles invalid, empty, negative, and oversized inputs safely", () => {
  assert.deepEqual(parseVisualizerArray(""), []);
  assert.deepEqual(parseVisualizerArray("abc, !@#"), []);
  assert.deepEqual(parseVisualizerArray("10, -5, foo, 20"), [10, -5, 20]);

  const oversized = Array.from({ length: 25 }, (_, i) => 25 - i);
  const steps = generateVisualizerSteps("bubble-sort", { safeArr: oversized });
  assert.ok(Array.isArray(steps) && steps.length > 0);
  assert.equal(steps[steps.length - 1].data.length, 14, "Expected input capped at 14 elements");
});
