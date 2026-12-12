"use client";

import { useState, useMemo, useEffect } from "react";
import dynamic from "next/dynamic";
import VisualizerShell from "./VisualizerShell";
import VisualizerExplanation from "./VisualizerExplanation";
import { usePlayback } from "@/hooks/usePlayback";

const ArrayVisualizer = dynamic(() => import("./ArrayVisualizer"), { ssr: false });
const LinkedListVisualizer = dynamic(() => import("./LinkedListVisualizer"), { ssr: false });
const StackVisualizer = dynamic(() => import("./StackVisualizer"), { ssr: false });
const QueueVisualizer = dynamic(() => import("./QueueVisualizer"), { ssr: false });
const TreeVisualizer = dynamic(() => import("./TreeVisualizer"), { ssr: false });
const GraphVisualizer = dynamic(() => import("./GraphVisualizer"), { ssr: false });
const DPVisualizer = dynamic(() => import("./DPVisualizer"), { ssr: false });
import {
  generateLinearSearchSteps,
  generateBinarySearchSteps,
  generateBubbleSortSteps,
  generateSelectionSortSteps,
  generateInsertionSortSteps,
  generateMergeSortSteps,
  generateQuickSortSteps,
  generateHeapSortSteps,
  generateKadaneSteps
} from "@/lib/visualization-engine/arrayGenerators";
import {
  generateLinkedListSteps,
  generateStackSteps,
  generateQueueSteps,
  generateTreeTraversalSteps,
  generateGraphSteps,
  generateDPKnapsackSteps
} from "@/lib/visualization-engine/dsGenerators";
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
  generateLCSSteps
} from "@/lib/visualization-engine/extendedGenerators";
import { Shuffle } from "lucide-react";

export default function AlgorithmVisualizerHub({
  algorithmId = "binary-search",
  title = "Algorithm Visualizer",
  initialData = null
}) {
  const [arrayInput, setArrayInput] = useState("29, 10, 14, 37, 13, 42, 8");
  const [targetInput, setTargetInput] = useState("37");
  const [treeTraversal, setTreeTraversal] = useState("inorder");
  const [graphAlgorithm, setGraphAlgorithm] = useState(
    algorithmId === "dfs-traversal"
      ? "dfs"
      : algorithmId === "dijkstras-algorithm" || algorithmId === "dijkstra"
      ? "dijkstra"
      : "bfs"
  );
  const [reloadTrigger, setReloadTrigger] = useState(0);

  useEffect(() => {
    if (algorithmId === "dfs-traversal") setGraphAlgorithm("dfs");
    else if (algorithmId === "dijkstras-algorithm" || algorithmId === "dijkstra") setGraphAlgorithm("dijkstra");
    else if (algorithmId === "bfs-traversal") setGraphAlgorithm("bfs");
  }, [algorithmId]);

  const parsedArray = useMemo(
    () =>
      arrayInput
        .split(",")
        .map((x) => parseInt(x.trim(), 10))
        .filter((x) => !Number.isNaN(x)),
    [arrayInput]
  );
  const isArrayInvalid = arrayInput.trim() !== "" && parsedArray.length === 0;
  const isArrayEmpty = arrayInput.trim() === "";
  const parsedTarget = parseInt(targetInput, 10);
  const isTargetInvalid = targetInput.trim() !== "" && Number.isNaN(parsedTarget);

  const steps = useMemo(() => {
    const safeArr = parsedArray.length > 0 ? parsedArray.slice(0, 14) : [20, 15, 35, 10, 45, 5];
    const target = Number.isNaN(parsedTarget) ? 35 : parsedTarget;

    switch (algorithmId) {
      case "linear-search":
        return generateLinearSearchSteps(safeArr, target);
      case "binary-search":
        return generateBinarySearchSteps(safeArr, target);
      case "lower-upper-bound":
        return generateLowerUpperBoundSteps(safeArr, target);
      case "two-pointers":
        return generateTwoPointersSteps(safeArr, target);
      case "sliding-window":
        return generateSlidingWindowSteps(safeArr, 3);
      case "prefix-sum":
        return generatePrefixSumSteps(safeArr);
      case "dutch-national-flag":
        return generateDutchNationalFlagSteps([2, 0, 2, 1, 1, 0, 2, 1]);
      case "bubble-sort":
        return generateBubbleSortSteps(safeArr);
      case "selection-sort":
        return generateSelectionSortSteps(safeArr);
      case "insertion-sort":
        return generateInsertionSortSteps(safeArr);
      case "merge-sort":
        return generateMergeSortSteps(safeArr);
      case "quick-sort":
        return generateQuickSortSteps(safeArr);
      case "heap-sort":
        return generateHeapSortSteps(safeArr);
      case "kadanes-algorithm":
      case "kadane":
        return generateKadaneSteps(safeArr);
      case "palindrome-checking":
        return generatePalindromeSteps("racecar");
      case "kmp-algorithm":
        return generateKMPSteps("ABABCABAB");
      case "singly-linked-list":
      case "linked-list":
      case "linked-list-reversal":
      case "middle-linked-list":
      case "cycle-detection":
        return generateLinkedListSteps(safeArr.slice(0, 5));
      case "stack-implementation":
      case "stack":
        return generateStackSteps();
      case "balanced-parentheses":
        return generateBalancedParenthesesSteps("{[()]}");
      case "next-greater-element":
      case "monotonic-stack":
        return generateNextGreaterElementSteps(safeArr.slice(0, 6));
      case "recursion-tree":
        return generateRecursionTreeSteps(4);
      case "n-queens":
        return generateNQueensSteps(4);
      case "queue-implementation":
      case "queue":
      case "circular-queue":
        return generateQueueSteps();
      case "binary-tree-traversals":
      case "tree-traversal":
      case "binary-search-tree":
      case "tree":
        return generateTreeTraversalSteps(treeTraversal);
      case "bfs-traversal":
      case "dfs-traversal":
      case "graph-bfs-dfs":
      case "topological-sorting":
        return generateGraphSteps(graphAlgorithm, "A");
      case "dijkstras-algorithm":
      case "minimum-spanning-tree":
      case "dijkstra":
        return generateGraphSteps("dijkstra", "A");
      case "knapsack-01":
      case "dp-knapsack":
        return generateDPKnapsackSteps([2, 3, 4], [3, 4, 5], 5);
      case "climbing-stairs":
        return generateClimbingStairsSteps(5);
      case "longest-common-subsequence":
        return generateLCSSteps("ABCDE", "ACE");
      default:
        return null;
    return null;
    }
  }, [algorithmId, parsedArray, parsedTarget, treeTraversal, graphAlgorithm, reloadTrigger]);

  const playback = usePlayback(steps || [], 1);
  const currentStep = playback.currentStep;

  if (!steps) {
    return (
      <div className="p-6 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800 text-center text-xs font-mono text-ink-muted dark:text-zinc-400">
        Interactive step visualizer is not available for <span className="font-bold text-ink dark:text-white">{algorithmId}</span>.
      </div>
    );
  }

  const handleRandomize = () => {
    const randomVals = Array.from({ length: 7 }, () => Math.floor(Math.random() * 85) + 10);
    setArrayInput(randomVals.join(", "));
    setReloadTrigger((prev) => prev + 1);
  };

  const isSearch = [
    "linear-search",
    "binary-search",
    "lower-upper-bound",
    "two-pointers",
    "sliding-window",
    "prefix-sum",
    "dutch-national-flag",
    "palindrome-checking",
    "kmp-algorithm",
    "climbing-stairs",
    "n-queens",
    "next-greater-element",
    "monotonic-stack"
  ].includes(algorithmId);

  const isSort = [
    "bubble-sort",
    "selection-sort",
    "insertion-sort",
    "merge-sort",
    "quick-sort",
    "heap-sort",
    "kadanes-algorithm",
    "kadane"
  ].includes(algorithmId);

  const isTree = [
    "binary-tree-traversals",
    "tree-traversal",
    "binary-search-tree",
    "tree"
  ].includes(algorithmId);

  const isGraph = [
    "bfs-traversal",
    "dfs-traversal",
    "graph-bfs-dfs",
    "dijkstras-algorithm",
    "dijkstra",
    "topological-sorting",
    "minimum-spanning-tree"
  ].includes(algorithmId);

  const isStack = [
    "stack-implementation",
    "stack",
    "balanced-parentheses",
    "recursion-tree"
  ].includes(algorithmId);

  const isQueue = [
    "queue-implementation",
    "queue",
    "circular-queue"
  ].includes(algorithmId);

  const isDP = [
    "knapsack-01",
    "dp-knapsack",
    "longest-common-subsequence"
  ].includes(algorithmId);

  // Custom Controls Toolbar
  const customInputControls = (
    <div className="flex flex-wrap items-center gap-3 text-xs w-full">
      {(isSearch || isSort) && (
        <div className="flex items-center gap-2 flex-1 min-w-[200px]">
          <span className="text-ink-muted dark:text-zinc-400 font-mono">Array:</span>
          <input
            type="text"
            value={arrayInput}
            onChange={(e) => setArrayInput(e.target.value)}
            className="flex-1 px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-800 border border-lavender-200 dark:border-zinc-700 text-ink dark:text-zinc-100 font-mono text-xs focus:outline-none focus:border-lavender-500"
            placeholder="e.g. 10, 20, 30"
          />
          <button
            onClick={handleRandomize}
            className="p-1.5 rounded-lg bg-cream dark:bg-zinc-800 text-ink-muted dark:text-zinc-400 hover:text-lavender-600 dark:hover:text-lavender-300 border border-lavender-200/60 dark:border-zinc-700 transition"
            title="Randomize data"
          >
            <Shuffle className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {(algorithmId === "linear-search" ||
        algorithmId === "binary-search" ||
        algorithmId === "two-pointers" ||
        algorithmId === "lower-upper-bound") && (
        <div className="flex items-center gap-1.5">
          <span className="text-ink-muted dark:text-zinc-400 font-mono">Target:</span>
          <input
            type="number"
            value={targetInput}
            onChange={(e) => setTargetInput(e.target.value)}
            className="px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-800 border border-lavender-200 dark:border-zinc-700 text-ink dark:text-zinc-100 font-mono text-xs w-20 focus:outline-none focus:border-lavender-500"
          />
        </div>
      )}

      {isTree && (
        <div className="flex items-center gap-2">
          <span className="text-ink-muted dark:text-zinc-400 font-mono">Traversal:</span>
          {["inorder", "preorder", "postorder", "levelorder"].map((mode) => (
            <button
              key={mode}
              onClick={() => setTreeTraversal(mode)}
              className={`px-2.5 py-1 rounded-lg capitalize font-mono text-xs transition cursor-pointer ${
                treeTraversal === mode
                  ? "bg-lavender-600 text-white font-semibold shadow-sm"
                  : "bg-white dark:bg-zinc-800 text-ink-muted dark:text-zinc-300 hover:text-lavender-600 border border-lavender-200 dark:border-zinc-700"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      )}

      {isGraph && (
        <div className="flex items-center gap-2">
          <span className="text-ink-muted dark:text-zinc-400 font-mono">Algorithm:</span>
          {["bfs", "dfs", "dijkstra"].map((mode) => (
            <button
              key={mode}
              onClick={() => setGraphAlgorithm(mode)}
              className={`px-2.5 py-1 rounded-lg uppercase font-mono text-xs transition cursor-pointer ${
                graphAlgorithm === mode
                  ? "bg-lavender-600 text-white font-semibold shadow-sm"
                  : "bg-white dark:bg-zinc-800 text-ink-muted dark:text-zinc-300 hover:text-lavender-600 border border-lavender-200 dark:border-zinc-700"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      )}

      {(isSearch || isSort) && (isArrayInvalid || isArrayEmpty || isTargetInvalid) && (
        <span className="text-[11px] font-mono text-amber-600 dark:text-amber-400">
          {isArrayInvalid || isArrayEmpty
            ? "Enter comma-separated integers (using default sample until valid)."
            : "Enter a valid integer target."}
        </span>
      )}
    </div>
  );

  return (
    <div className="w-full">
      <VisualizerShell
        title={title}
        subtitle="Step-by-step interactive algorithm engine with live state machine transitions"
        playback={playback}
        customInputControls={customInputControls}
        stats={currentStep?.stats}
      >
        {/* Dynamic Visualizer Switch */}
        {isSearch ? (
          <ArrayVisualizer
            data={currentStep?.data || []}
            highlights={currentStep?.highlights || {}}
            pointers={currentStep?.pointers || {}}
            mode="cells"
          />
        ) : isSort ? (
          <ArrayVisualizer
            data={currentStep?.data || []}
            highlights={currentStep?.highlights || {}}
            pointers={currentStep?.pointers || {}}
            mode="bars"
          />
        ) : algorithmId.includes("linked-list") || algorithmId.includes("cycle") ? (
          <LinkedListVisualizer
            nodes={currentStep?.nodes || []}
            pointers={currentStep?.pointers || {}}
          />
        ) : isStack ? (
          <StackVisualizer
            items={currentStep?.items || []}
            top={currentStep?.top}
            maxCapacity={currentStep?.maxCapacity}
            action={currentStep?.action}
            highlightItem={currentStep?.highlightItem}
            poppedVal={currentStep?.poppedVal}
          />
        ) : isQueue ? (
          <QueueVisualizer
            items={currentStep?.items || []}
            front={currentStep?.front}
            rear={currentStep?.rear}
            maxCapacity={currentStep?.maxCapacity}
            highlightItem={currentStep?.highlightItem}
            dequeuedVal={currentStep?.dequeuedVal}
          />
        ) : isTree ? (
          <TreeVisualizer
            nodes={currentStep?.nodes || []}
            currentNodeId={currentStep?.currentNodeId}
            visitedNodes={currentStep?.visitedNodes || []}
            traversalType={treeTraversal}
          />
        ) : isGraph ? (
          <GraphVisualizer
            nodes={currentStep?.nodes || []}
            edges={currentStep?.edges || []}
            visited={currentStep?.visited || []}
            currentNode={currentStep?.currentNode}
            activeEdge={currentStep?.activeEdge}
            queue={currentStep?.queue || []}
            distances={currentStep?.distances}
          />
        ) : isDP ? (
          <DPVisualizer
            dpTable={currentStep?.dpTable || []}
            weights={currentStep?.weights || []}
            values={currentStep?.values || []}
            capacity={currentStep?.capacity}
            currentCell={currentStep?.currentCell}
            formula={currentStep?.formula}
          />
        ) : (
          <ArrayVisualizer
            data={currentStep?.data || []}
            highlights={currentStep?.highlights || {}}
            pointers={currentStep?.pointers || {}}
            mode="cells"
          />
        )}
      </VisualizerShell>

      {/* Structured Theory & Walkthrough Section */}
      <VisualizerExplanation algorithmId={algorithmId} title={title} />
    </div>
  );
}
