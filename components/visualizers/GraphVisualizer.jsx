"use client";

import { motion } from "framer-motion";

export default function GraphVisualizer({
  nodes = [],
  edges = [],
  visited = [],
  currentNode = null,
  activeEdge = null,
  queue = [],
  distances = null
}) {
  const nodeMap = {};
  nodes.forEach((n) => (nodeMap[n.id] = n));

  return (
    <div className="flex flex-col items-center justify-center py-4 w-full">
      {/* Breadcrumb info bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 w-full max-w-xl mb-4 px-4 py-2.5 rounded-2xl bg-white dark:bg-[#292622] border border-[#E6DED3] dark:border-[#484139] text-xs font-mono shadow-warm-sm">
        {queue.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-espresso-muted font-bold">BFS Queue:</span>
            <div className="flex gap-1">
              {queue.map((q, idx) => (
                <span key={idx} className="px-2 py-0.5 rounded-md bg-[#DEE8F4] dark:bg-[#202E3D] text-powder-darkText dark:text-powder font-bold border border-[#B8CBE0]">
                  {q}
                </span>
              ))}
            </div>
          </div>
        )}

        {distances && (
          <div className="flex items-center gap-2 overflow-x-auto">
            <span className="text-espresso-muted font-bold">Distances:</span>
            <div className="flex gap-1.5">
              {Object.entries(distances).map(([k, d]) => (
                <span key={k} className="px-1.5 py-0.5 rounded-md bg-[#F2EDE4] dark:bg-[#34302B] text-espresso-primary dark:text-[#FAF7F0] border border-[#E6DED3] dark:border-[#484139]">
                  {k}:{d === Infinity ? "∞" : d}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* SVG Graph Viewport */}
      <div className="relative w-full max-w-[500px] h-[230px]">
        <svg className="w-full h-full overflow-visible" viewBox="0 0 480 220">
          {/* Render edges */}
          {edges.map((edge, idx) => {
            const u = nodeMap[edge.u];
            const v = nodeMap[edge.v];
            if (!u || !v) return null;

            const isActive =
              activeEdge &&
              ((activeEdge.u === edge.u && activeEdge.v === edge.v) ||
                (activeEdge.u === edge.v && activeEdge.v === edge.u));

            const midX = (u.x + v.x) / 2;
            const midY = (u.y + v.y) / 2;

            return (
              <g key={`edge-${idx}`}>
                <line
                  x1={u.x}
                  y1={u.y}
                  x2={v.x}
                  y2={v.y}
                  stroke={isActive ? "#E87945" : "#D8D0C3"}
                  strokeWidth={isActive ? "3" : "2"}
                  strokeDasharray={isActive ? "4 2" : "none"}
                />
                {edge.weight !== undefined && (
                  <rect
                    x={midX - 10}
                    y={midY - 8}
                    width="20"
                    height="16"
                    rx="4"
                    fill="#FFFFFF"
                    stroke="#E6DED3"
                  />
                )}
                {edge.weight !== undefined && (
                  <text
                    x={midX}
                    y={midY + 4}
                    textAnchor="middle"
                    fill="#756D64"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {edge.weight}
                  </text>
                )}
              </g>
            );
          })}

          {/* Render nodes */}
          {nodes.map((node) => {
            const isCurrent = node.id === currentNode;
            const isVisited = visited.includes(node.id);

            let fill = "#FFFFFF";
            let stroke = "#E6DED3";
            let textColor = "#302B26";

            if (isCurrent) {
              fill = "#E87945"; // Terracotta for active node
              stroke = "#AE4819";
              textColor = "#FFFFFF";
            } else if (isVisited) {
              fill = "#B5CBA5"; // Sage Green for visited nodes
              stroke = "#6F8C5C";
              textColor = "#2C4020";
            }

            return (
              <g key={`node-${node.id}`} className="cursor-pointer">
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isCurrent ? "20" : "18"}
                  fill={fill}
                  stroke={stroke}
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
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
