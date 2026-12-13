import test from "node:test";
import assert from "node:assert/strict";
import * as arr from "../lib/visualization-engine/arrayGenerators.js";
import * as ds from "../lib/visualization-engine/dsGenerators.js";
import * as ext from "../lib/visualization-engine/extendedGenerators.js";
import {
  VISUALIZER_REGISTRY,
  getVisualizerConfig,
  generateVisualizerSteps,
} from "../lib/visualization-engine/visualizerRegistry.js";

test("All 6 sorting visualizers sort unsorted, negative, duplicate, single, and empty arrays", () => {
  const fns = [
    ["bubble", arr.generateBubbleSortSteps],
    ["selection", arr.generateSelectionSortSteps],
    ["insertion", arr.generateInsertionSortSteps],
    ["merge", arr.generateMergeSortSteps],
    ["quick", arr.generateQuickSortSteps],
    ["heap", arr.generateHeapSortSteps],
  ];
  const inputs = [
    [38, 27, 43, 3, 9, 82, 10],
    [-5, 3, -1, 0, 2],
    [4, 2, 4, 1, 2],
    [7],
    [],
  ];

  for (const [name, fn] of fns) {
    for (const input of inputs) {
      const steps = fn([...input]);
      assert.ok(steps.length >= 1, `${name} produced 0 steps for [${input}]`);
      const finalData = steps[steps.length - 1].data;
      const expected = [...input].sort((a, b) => a - b);
      assert.deepEqual(
        finalData,
        expected,
        `${name} sort mismatch on [${input}]: got [${finalData}]`
      );
    }
  }
});

test("Searching and Kadane visualizers handle found, missing, and empty inputs", () => {
  const linFound = arr.generateLinearSearchSteps([10, 20, 30, 40], 30);
  assert.ok(linFound.some((s) => s.title?.toLowerCase().includes("found")));

  const linMiss = arr.generateLinearSearchSteps([10, 20, 30, 40], 99);
  assert.ok(linMiss[linMiss.length - 1].title?.toLowerCase().includes("not found"));

  const binFound = arr.generateBinarySearchSteps([2, 5, 8, 12, 16, 23], 16);
  assert.ok(binFound.some((s) => s.title?.toLowerCase().includes("found")));

  const binEmpty = arr.generateBinarySearchSteps([], 5);
  assert.ok(binEmpty.length >= 1);

  const kadane = arr.generateKadaneSteps([-2, 1, -3, 4, -1, 2, 1, -5, 4]);
  assert.ok(kadane.length >= 5);
});

test("Data structure, tree, graph (BFS/DFS/Dijkstra), and DP visualizers produce valid steps", () => {
  assert.ok(ds.generateLinkedListSteps().length >= 3);
  assert.ok(ds.generateStackSteps().length >= 3);
  assert.ok(ds.generateQueueSteps().length >= 3);

  for (const order of ["inorder", "preorder", "postorder", "levelorder"]) {
    assert.ok(ds.generateTreeTraversalSteps(order).length >= 3, `Tree ${order} failed`);
  }

  assert.ok(ds.generateGraphSteps("bfs", "A").length >= 5);
  const dfs = ds.generateGraphSteps("dfs", "A");
  assert.ok(dfs.length >= 6);
  assert.equal(dfs[dfs.length - 1].visited.length, 6);
  assert.ok(ds.generateGraphSteps("dijkstra", "A").length >= 5);
  assert.ok(ds.generateDPKnapsackSteps().length >= 5);
});

test("Extended visualizers handle default and edge-case inputs", () => {
  const tpEmpty = ext.generateTwoPointersSteps([], 10);
  assert.equal(tpEmpty.length, 1);
  assert.equal(tpEmpty[0].title, "Empty Array");

  const tpFound = ext.generateTwoPointersSteps([2, 4, 7, 11, 15, 18], 18);
  assert.ok(tpFound[tpFound.length - 1].title.includes("Target Pair Found"));

  for (const [name, fn] of Object.entries(ext)) {
    const steps = fn();
    assert.ok(Array.isArray(steps) && steps.length >= 3, `${name} failed on default input`);
  }
});

test("Visualizer registry resolves all canonical entries and rejects unsupported IDs safely", () => {
  for (const id of Object.keys(VISUALIZER_REGISTRY)) {
    const steps = generateVisualizerSteps(id, { safeArr: [12, 5, 8, 19, 3], target: 8 });
    assert.ok(
      Array.isArray(steps) && steps.length >= 1,
      `Registry entry '${id}' failed to generate steps`
    );
  }

  assert.equal(getVisualizerConfig("unknown-nonexistent-algo"), null);
  assert.equal(generateVisualizerSteps("unknown-nonexistent-algo"), null);
  assert.ok(!getVisualizerConfig("climbing-stairs").controls?.array);
});

test("Dijkstra returns exact shortest distances (D=6) and paths on undirected sample and custom graphs", () => {
  const steps = ds.generateGraphSteps("dijkstra", "A");
  const final = steps[steps.length - 1];
  assert.deepEqual(final.distances, { A: 0, B: 4, C: 2, D: 6, E: 5, F: 7 });
  assert.deepEqual(final.paths.D, ["A", "C", "E", "D"]);

  // Custom weighted graph where later path improves earlier distance
  const customNodes = [{ id: "S" }, { id: "X" }, { id: "Y" }, { id: "T" }];
  const customEdges = [
    { u: "S", v: "T", weight: 10 },
    { u: "S", v: "X", weight: 2 },
    { u: "X", v: "Y", weight: 3 },
    { u: "Y", v: "T", weight: 1 },
  ];
  const customSteps = ds.generateDijkstraSteps(customNodes, customEdges, "S");
  const customFinal = customSteps[customSteps.length - 1];
  assert.equal(customFinal.distances.T, 6);
  assert.deepEqual(customFinal.paths.T, ["S", "X", "Y", "T"]);
});

test("Prefix Sum handles valid, single-element, empty, and out-of-bounds range queries without NaN", () => {
  const emptySteps = ext.generatePrefixSumSteps([]);
  assert.equal(emptySteps[0].title, "Empty Array");

  const fullRange = ext.generatePrefixSumSteps([2, 4, 6, 8], 0, 3);
  assert.equal(fullRange[fullRange.length - 1].stats.queryResult, 20);

  const singleEl = ext.generatePrefixSumSteps([5, 10, 15], 1, 1);
  assert.equal(singleEl[singleEl.length - 1].stats.queryResult, 10);

  for (const [l, r] of [[-1, 1], [0, 5], [2, 1]]) {
    const oob = ext.generatePrefixSumSteps([10, 20, 30], l, r);
    const last = oob[oob.length - 1];
    assert.ok(last.title.includes("Invalid Range Query"));
    assert.ok(!JSON.stringify(oob).includes("NaN"));
    assert.ok(!last.explanation.includes("undefined"));
  }
});

test("LCS generator provides string character labels and accurate DP result", () => {
  const steps = ext.generateLCSSteps("ABCBDAB", "BDCABA");
  const last = steps[steps.length - 1];
  assert.equal(last.cornerLabel, "s1 \\ s2");
  assert.equal(last.rowLabels[1], "s1[0] 'A'");
  assert.equal(last.colLabels[1], "s2[0] 'B'");
  assert.ok(!JSON.stringify(last).includes("undefined"));
  assert.ok(last.title.includes("Length = 4"));
});

test("Binary Search and Two Pointers communicate auto-sorting on unsorted inputs", () => {
  const bsUnsorted = arr.generateBinarySearchSteps([30, 10, 20], 20);
  assert.equal(bsUnsorted[0].wasAutoSorted, true);
  assert.deepEqual(bsUnsorted[0].originalInput, [30, 10, 20]);
  assert.deepEqual(bsUnsorted[0].sortedInput, [10, 20, 30]);
  assert.ok(bsUnsorted[0].explanation.includes("automatically sorted"));

  const tpUnsorted = ext.generateTwoPointersSteps([15, 2, 7, 11], 9);
  assert.equal(tpUnsorted[0].wasAutoSorted, true);
  assert.deepEqual(tpUnsorted[0].sortedInput, [2, 7, 11, 15]);
  assert.ok(tpUnsorted[0].explanation.includes("automatically sorted"));
  assert.ok(tpUnsorted[tpUnsorted.length - 1].title.includes("Target Pair Found"));
});

test("Linear Search visualizer explanation is accurate and omits sorting/recursion/table claims", async () => {
  const { getExplanationForAlgorithm } = await import("../data/visualizerExplanations.js");
  const exp = getExplanationForAlgorithm("linear-search", "Linear Search");
  const text = JSON.stringify(exp).toLowerCase();
  assert.ok(text.includes("does not require sorted input"));
  assert.ok(text.includes("o(1)"));
  assert.ok(text.includes("o(n)"));
  assert.ok(!text.includes("stack frames"));
  assert.ok(!text.includes("auxiliary table"));
  assert.ok(!text.includes("sorting preconditions"));
});

test("Merge Sort and Quick Sort handle sorted, reverse-sorted, duplicate, negative, single, and empty arrays", () => {
  const edgeInputs = [
    [1, 2, 3, 4, 5],
    [5, 4, 3, 2, 1],
    [3, 1, 2, 3, 1, 2],
    [-10, 5, -3, 0, -10, 2],
    [42],
    [],
  ];
  for (const fn of [arr.generateMergeSortSteps, arr.generateQuickSortSteps]) {
    for (const input of edgeInputs) {
      const steps = fn([...input]);
      const finalData = steps[steps.length - 1].data;
      assert.deepEqual(finalData, [...input].sort((a, b) => a - b));
    }
  }
});

test("Linked List deletion synchronizes highlight, explanation, and result for head, middle, tail, and single node", () => {
  // Head deletion
  const headSteps = ds.generateLinkedListDeletionSteps([10, 20, 30], 10);
  assert.equal(headSteps[1].nodes[0].highlight, "active");
  assert.deepEqual(headSteps[2].nodes.map((n) => n.val), [20, 30]);
  assert.ok(headSteps[2].explanation.includes("head node (10)"));

  // Middle deletion
  const midSteps = ds.generateLinkedListDeletionSteps([10, 20, 30], 20);
  assert.equal(midSteps[1].nodes[1].highlight, "active");
  assert.deepEqual(midSteps[2].nodes.map((n) => n.val), [10, 30]);
  assert.ok(midSteps[2].explanation.includes("middle node (20)"));

  // Tail deletion
  const tailSteps = ds.generateLinkedListDeletionSteps([10, 20, 30], 30);
  assert.equal(tailSteps[1].nodes[2].highlight, "active");
  assert.deepEqual(tailSteps[2].nodes.map((n) => n.val), [10, 20]);
  assert.ok(tailSteps[2].explanation.includes("tail node (30)"));

  // Only remaining node deletion
  const singleSteps = ds.generateLinkedListDeletionSteps([99], 99);
  assert.equal(singleSteps[1].nodes[0].highlight, "active");
  assert.deepEqual(singleSteps[2].nodes, []);
  assert.ok(singleSteps[2].explanation.includes("only remaining node (99)"));
});

test("Circular Queue handles empty, full, wraparound, and enqueue-after-dequeue accurately", () => {
  const steps = ds.generateCircularQueueSteps(5);
  assert.ok(steps.some((s) => s.action === "underflow" && s.title.includes("Queue Empty")));
  assert.ok(steps.some((s) => s.action === "overflow" && s.title.includes("Queue Full")));

  const wrapStep = steps.find((s) => s.title.includes("Rear Wrapped to 0"));
  assert.ok(wrapStep, "Expected rear wraparound step");
  assert.equal(wrapStep.rear, 0);
  assert.equal(wrapStep.front, 2);
  assert.equal(wrapStep.slots[0], 60);

  const last = steps[steps.length - 1];
  assert.equal(last.front, 2);
  assert.equal(last.rear, 1);
  assert.deepEqual(last.slots, [60, 70, 30, 40, 50]);
});

test("Non-array visualizers do not expose irrelevant array input controls", () => {
  for (const id of ["dutch-national-flag", "palindrome-checking", "kmp-algorithm", "n-queens", "climbing-stairs"]) {
    assert.ok(!getVisualizerConfig(id).controls?.array, `${id} should not expose controls.array`);
  }
});

test("All 34 registered visualizers resolve accurate non-generic explanations", async () => {
  const { ALGORITHMS } = await import("../data/algorithms.js");
  const { getExplanationForAlgorithm } = await import("../data/visualizerExplanations.js");

  const withViz = Object.values(ALGORITHMS).filter((a) => a.hasVisualizer);
  assert.equal(withViz.length, 34);

  for (const lesson of withViz) {
    const exp = getExplanationForAlgorithm(lesson.slug, lesson.title, lesson);
    assert.ok(exp.what && exp.what.length > 10, `Missing what for ${lesson.slug}`);
    assert.ok(exp.timeComplexity?.worst, `Missing worst timeComplexity for ${lesson.slug}`);
    assert.ok(exp.spaceComplexity, `Missing spaceComplexity for ${lesson.slug}`);
    assert.ok(
      !exp.how.includes("pointers, stack frames, or auxiliary table structures"),
      `Misleading generic fallback for ${lesson.slug}`
    );
  }
});

test("All 34 visualizers handle normal, single-element, and empty inputs without NaN or undefined", async () => {
  const { ALGORITHMS } = await import("../data/algorithms.js");
  const withViz = Object.values(ALGORITHMS).filter((a) => a.hasVisualizer);

  for (const algo of withViz) {
    for (const arrInput of [[15, 3, 9, 3, 22], [7], []]) {
      const steps = generateVisualizerSteps(algo.slug, { safeArr: arrInput, target: 9 });
      assert.ok(Array.isArray(steps) && steps.length >= 1, `${algo.slug} failed on [${arrInput}]`);
      const serialized = JSON.stringify(steps);
      assert.ok(!serialized.includes("NaN"), `${algo.slug} produced NaN on [${arrInput}]`);
      assert.ok(!serialized.includes("undefined"), `${algo.slug} produced undefined on [${arrInput}]`);
    }
  }

  const lub = ext.generateLowerUpperBoundSteps([1, 2, 4, 4, 4, 6, 8], 4);
  const lubLast = lub[lub.length - 1];
  assert.equal(lubLast.stats.lowerBound, 2);
  assert.equal(lubLast.stats.upperBound, 5);
});
