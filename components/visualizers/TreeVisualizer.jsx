"use client";

import { motion } from "framer-motion";

export default function TreeVisualizer({
  nodes = [],
  currentNodeId = null,
  visitedNodes = [],
  traversalType = "inorder"
}) {
  if (!nodes || nodes.length === 0) return null;

  const nodeMap = {};
  nodes.forEach((n) => (nodeMap[n.id] = n));

  return (
    <div className="flex flex-col items-center justify-center py-4 w-full">
      {/* Traversal Output Sequence */}
      <div className="flex items-center gap-2 mb-4 px-4 py-2 rounded-xl bg-white dark:bg-[#152E2A] border border-slate-200 dark:border-zinc-700 text-xs font-mono max-w-full overflow-x-auto shadow-sm">
        <span className="text-ink-muted dark:text-zinc-400 uppercase font-bold">{traversalType} Path:</span>
        {visitedNodes.length === 0 ? (
          <span className="text-ink-muted dark:text-zinc-400">Waiting to traverse...</span>
        ) : (
          <div className="flex items-center gap-1.5">
            {visitedNodes.map((val, idx) => (
              <span key={idx} className="flex items-center gap-1">
                <span className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold border border-emerald-300 dark:border-emerald-700">
                  {val}
                </span>
                {idx < visitedNodes.length - 1 && <span className="text-ink-muted dark:text-zinc-400">➔</span>}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* SVG Tree Canvas */}
      <div className="relative w-full max-w-[420px] h-[220px]">
        <svg className="w-full h-full overflow-visible" viewBox="0 0 400 210">
          {/* Render connecting branches */}
          {nodes.map((node) => {
            const leftChild = node.left ? nodeMap[node.left] : null;
            const rightChild = node.right ? nodeMap[node.right] : null;

            return (
              <g key={`lines-${node.id}`}>
                {leftChild && (
                  <line
                    x1={node.x}
                    y1={node.y}
                    x2={leftChild.x}
                    y2={leftChild.y}
                    className="stroke-slate-300 dark:stroke-[#D8D0C3]"
                    strokeWidth="2.5"
                  />
                )}
                {rightChild && (
                  <line
                    x1={node.x}
                    y1={node.y}
                    x2={rightChild.x}
                    y2={rightChild.y}
                    className="stroke-slate-300 dark:stroke-[#D8D0C3]"
                    strokeWidth="2.5"
                  />
                )}
              </g>
            );
          })}

          {/* Render tree node circles */}
          {nodes.map((node) => {
            const isCurrent = node.id === currentNodeId;
            const isVisited = visitedNodes.includes(node.val);

            let circleFill = "#FFFFFF";
            let circleStroke = "#94A3B8";
            let textColor = "#0F172A";

            if (isCurrent) {
              circleFill = "#34908B"; // Teal for current active node
              circleStroke = "#246B67";
              textColor = "#FFFFFF";
            } else if (isVisited) {
              circleFill = "#A7F3D0"; // Emerald for visited nodes
              circleStroke = "#059669";
              textColor = "#064E3B";
            }

            return (
              <g key={`node-${node.id}`} className="cursor-pointer transition-all">
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isCurrent ? "20" : "18"}
                  fill={circleFill}
                  stroke={circleStroke}
                  strokeWidth="2.5"
                  className={isCurrent ? "filter drop-shadow-[0_4px_8px_rgba(232,121,69,0.35)]" : ""}
                />
                <text
                  x={node.x}
                  y={node.y + 4}
                  textAnchor="middle"
                  fill={textColor}
                  fontSize="12"
                  fontWeight="bold"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {node.val}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
