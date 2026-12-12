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
});
