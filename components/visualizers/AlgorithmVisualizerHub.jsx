"use client";

import { useState, useMemo, useEffect } from "react";
import dynamic from "next/dynamic";
import VisualizerShell from "./VisualizerShell";
import VisualizerExplanation from "./VisualizerExplanation";
import { usePlayback } from "@/hooks/usePlayback";
import {
  getVisualizerConfig,
  generateVisualizerSteps,
  parseVisualizerArray,
} from "@/lib/visualization-engine/visualizerRegistry";
import { Shuffle } from "lucide-react";

const ArrayVisualizer = dynamic(() => import("./ArrayVisualizer"), { ssr: false });
const LinkedListVisualizer = dynamic(() => import("./LinkedListVisualizer"), { ssr: false });
const StackVisualizer = dynamic(() => import("./StackVisualizer"), { ssr: false });
const QueueVisualizer = dynamic(() => import("./QueueVisualizer"), { ssr: false });
const TreeVisualizer = dynamic(() => import("./TreeVisualizer"), { ssr: false });
const GraphVisualizer = dynamic(() => import("./GraphVisualizer"), { ssr: false });
const DPVisualizer = dynamic(() => import("./DPVisualizer"), { ssr: false });

export default function AlgorithmVisualizerHub({
  algorithmId = "binary-search",
  title = "Algorithm Visualizer",
  initialData = null,
  explanation = null,
}) {
  const [arrayInput, setArrayInput] = useState(
    Array.isArray(initialData) && initialData.length > 0
      ? initialData.join(", ")
      : "29, 10, 14, 37, 13, 42, 8"
  );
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
    else if (
      algorithmId === "dijkstras-algorithm" ||
      algorithmId === "minimum-spanning-tree" ||
      algorithmId === "dijkstra"
    ) {
      setGraphAlgorithm("dijkstra");
    } else if (
      algorithmId === "bfs-traversal" ||
      algorithmId === "topological-sorting"
    ) {
      setGraphAlgorithm("bfs");
    }
  }, [algorithmId]);

  const parsedArray = useMemo(() => parseVisualizerArray(arrayInput), [arrayInput]);

  const isArrayInvalid = arrayInput.trim() !== "" && parsedArray.length === 0;
  const isArrayEmpty = arrayInput.trim() === "";
  const parsedTarget = parseInt(targetInput, 10);
  const isTargetInvalid = targetInput.trim() !== "" && Number.isNaN(parsedTarget);

  const config = getVisualizerConfig(algorithmId);
  const steps = useMemo(
    () =>
      generateVisualizerSteps(algorithmId, {
        safeArr: parsedArray,
        target: parsedTarget,
        treeTraversal,
        graphAlgorithm,
        reloadTrigger,
      }),
    [algorithmId, parsedArray, parsedTarget, treeTraversal, graphAlgorithm, reloadTrigger]
  );

  const playback = usePlayback(steps || [], 1);
  const currentStep = playback.currentStep;

  if (!config || !steps) {
    return (
      <div className="p-6 rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-zinc-800 text-center text-xs font-mono text-ink-muted dark:text-zinc-400">
        Interactive step visualizer is not available for{" "}
        <span className="font-bold text-ink dark:text-white">{algorithmId}</span>.
      </div>
    );
  }

  const handleRandomize = () => {
    const randomVals = Array.from({ length: 7 }, () => Math.floor(Math.random() * 85) + 10);
    setArrayInput(randomVals.join(", "));
    setReloadTrigger((prev) => prev + 1);
  };

  const controls = config.controls || {};
  const customInputControls = (
    <div className="flex flex-wrap items-center gap-3 text-xs w-full">
      {controls.array && (
        <div className="flex items-center gap-2 flex-1 min-w-[200px]">
          <span className="text-ink-muted dark:text-zinc-400 font-mono">Array:</span>
          <input
            type="text"
            value={arrayInput}
            onChange={(e) => setArrayInput(e.target.value)}
            aria-label="Custom array input"
            className="flex-1 px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-800 border border-lavender-200 dark:border-zinc-700 text-ink dark:text-zinc-100 font-mono text-xs focus:outline-none focus:border-lavender-500"
            placeholder="e.g. 10, 20, 30"
          />
          <button
            type="button"
            onClick={handleRandomize}
            aria-label="Randomize input array"
            className="p-1.5 rounded-lg bg-cream dark:bg-zinc-800 text-ink-muted dark:text-zinc-400 hover:text-lavender-600 dark:hover:text-lavender-300 border border-lavender-200/60 dark:border-zinc-700 transition cursor-pointer"
            title="Randomize data"
          >
            <Shuffle className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {controls.target && (
        <div className="flex items-center gap-1.5">
          <span className="text-ink-muted dark:text-zinc-400 font-mono">Target:</span>
          <input
            type="number"
            value={targetInput}
            onChange={(e) => setTargetInput(e.target.value)}
            aria-label="Search target value"
            className="px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-800 border border-lavender-200 dark:border-zinc-700 text-ink dark:text-zinc-100 font-mono text-xs w-20 focus:outline-none focus:border-lavender-500"
          />
        </div>
      )}

      {controls.tree && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-ink-muted dark:text-zinc-400 font-mono">Traversal:</span>
          {["inorder", "preorder", "postorder", "levelorder"].map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setTreeTraversal(mode)}
              aria-pressed={treeTraversal === mode}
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

      {controls.graph && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-ink-muted dark:text-zinc-400 font-mono">Algorithm:</span>
          {["bfs", "dfs", "dijkstra"].map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setGraphAlgorithm(mode)}
              aria-pressed={graphAlgorithm === mode}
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

      {controls.array && (isArrayInvalid || isArrayEmpty || isTargetInvalid) && (
        <span className="text-[11px] font-mono text-amber-600 dark:text-amber-400">
          {isArrayInvalid || isArrayEmpty
            ? "Enter comma-separated integers (using default sample until valid)."
            : "Enter a valid integer target."}
        </span>
      )}

      {currentStep?.wasAutoSorted && (
        <span className="text-[11px] font-mono text-lavender-700 dark:text-lavender-300 bg-lavender-50 dark:bg-lavender-950/40 px-2.5 py-1 rounded-lg border border-lavender-200 dark:border-lavender-800">
          Auto-sorted [{currentStep.originalInput?.join(", ")}] → [{currentStep.sortedInput?.join(", ")}] (sorted order required)
        </span>
      )}
    </div>
  );

  const renderVisualizer = () => {
    switch (config.type) {
      case "cells":
      case "bars":
        return (
          <ArrayVisualizer
            data={currentStep?.data || []}
            highlights={currentStep?.highlights || {}}
            pointers={currentStep?.pointers || {}}
            mode={config.type}
          />
        );
      case "linked-list":
        return (
          <LinkedListVisualizer
            nodes={currentStep?.nodes || []}
            pointers={currentStep?.pointers || {}}
          />
        );
      case "stack":
        return (
          <StackVisualizer
            items={currentStep?.items || []}
            top={currentStep?.top}
            maxCapacity={currentStep?.maxCapacity}
            action={currentStep?.action}
            highlightItem={currentStep?.highlightItem}
            poppedVal={currentStep?.poppedVal}
          />
        );
      case "queue":
        return (
          <QueueVisualizer
            items={currentStep?.items || []}
            slots={currentStep?.slots || null}
            isCircular={Boolean(currentStep?.isCircular)}
            front={currentStep?.front}
            rear={currentStep?.rear}
            maxCapacity={currentStep?.maxCapacity}
            highlightItem={currentStep?.highlightItem}
            dequeuedVal={currentStep?.dequeuedVal}
          />
        );
      case "tree":
        return (
          <TreeVisualizer
            nodes={currentStep?.nodes || []}
            currentNodeId={currentStep?.currentNodeId}
            visitedNodes={currentStep?.visitedNodes || []}
            traversalType={treeTraversal}
          />
        );
      case "graph":
        return (
          <GraphVisualizer
            nodes={currentStep?.nodes || []}
            edges={currentStep?.edges || []}
            visited={currentStep?.visited || []}
            currentNode={currentStep?.currentNode}
            activeEdge={currentStep?.activeEdge}
            queue={currentStep?.queue || []}
            distances={currentStep?.distances}
          />
        );
      case "dp":
        return (
          <DPVisualizer
            dpTable={currentStep?.dpTable || []}
            weights={currentStep?.weights || []}
            values={currentStep?.values || []}
            capacity={currentStep?.capacity}
            rowLabels={currentStep?.rowLabels || null}
            colLabels={currentStep?.colLabels || null}
            cornerLabel={currentStep?.cornerLabel || "Item / W"}
            currentCell={currentStep?.currentCell}
            formula={currentStep?.formula}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full">
      <VisualizerShell
        title={title}
        subtitle="Step-by-step interactive algorithm engine with live state machine transitions"
        playback={playback}
        customInputControls={customInputControls}
        stats={currentStep?.stats}
      >
        {renderVisualizer()}
      </VisualizerShell>

      <VisualizerExplanation
        algorithmId={algorithmId}
        title={title}
        explanation={explanation}
      />
    </div>
  );
}
