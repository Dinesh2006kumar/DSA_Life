"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Check, Clock, ArrowDown, Lock, Sparkles, Star } from "lucide-react";
import { ROADMAP_STAGES, ROADMAP_NODES, ROADMAP_EDGES } from "@/data/roadmapData";

export default function RoadmapGraph({
  nodes = ROADMAP_NODES,
  edges = ROADMAP_EDGES,
  selectedNodeId,
  onSelectNode,
  highlightedPath = { nodeIds: [], edgeKeys: [] },
  showOnlyRecommended = false,
  userProgress = {},
  recommendedNodeIds = ["prog-basics"],
  zoomLevel = 1,
  onZoomChange
}) {
  const containerRef = useRef(null);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // Center the view on initial mount
  useEffect(() => {
    if (containerRef.current) {
      const containerWidth = containerRef.current.clientWidth;
      // Centers roughly on x: 500
      const initialPanX = Math.max(0, (containerWidth - 1100) / 2);
      setPan({ x: initialPanX, y: 20 });
    }
  }, []);

  // Handle Mouse Drag for Panning
  const handleMouseDown = (e) => {
    // Only drag on left click and not on interactive cards
    if (e.button !== 0) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Wheel zoom with passive listener protection
  const handleWheel = useCallback(
    (e) => {
      e.preventDefault();
      const zoomFactor = e.deltaY < 0 ? 1.08 : 0.92;
      const newZoom = Math.min(1.6, Math.max(0.45, zoomLevel * zoomFactor));
      if (onZoomChange) onZoomChange(newZoom);
    },
    [zoomLevel, onZoomChange]
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [handleWheel]);

  // Node Map for fast coordinate lookup
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  // Helper to generate cubic bezier curve between two nodes
  const getCurvePath = (fromNode, toNode) => {
    const fromX = fromNode.x + 95; // center of 190px wide card
    const fromY = fromNode.y + 66; // bottom of card
    const toX = toNode.x + 95;
    const toY = toNode.y; // top of card

    const dy = toY - fromY;
    const curvature = Math.max(30, dy * 0.45);

    const cp1X = fromX;
    const cp1Y = fromY + curvature;
    const cp2X = toX;
    const cp2Y = toY - curvature;

    return `M ${fromX} ${fromY} C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${toX} ${toY}`;
  };

  // Canvas bounds
  const canvasWidth = 1180;
  const canvasHeight = 1740;

  return (
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      className={`relative w-full h-[680px] rounded-3xl bg-cream dark:bg-[#0F1F1D] border border-cream-border dark:border-zinc-800 shadow-sm overflow-hidden select-none cursor-grab active:cursor-grabbing`}
    >
      {/* Zoomable & Pannable Graph World */}
      <div
        className="absolute origin-top-left transition-transform duration-75"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoomLevel})`,
          width: `${canvasWidth}px`,
          height: `${canvasHeight}px`
        }}
      >
        {/* Background Stage Band Dividers */}
        {ROADMAP_STAGES.map((stage) => {
          const height = stage.yRange[1] - stage.yRange[0];
          return (
            <div
              key={stage.id}
              className="absolute left-6 right-6 rounded-3xl border border-dashed border-cream-border dark:border-zinc-700 bg-white/40 dark:bg-[#152E2A]/30 pointer-events-none p-4"
              style={{
                top: `${stage.yRange[0] - 20}px`,
                height: `${height + 50}px`
              }}
            >
              <div className="flex items-center gap-2">
                <span className={`px-2.5 py-0.5 rounded-md font-mono text-[10px] font-bold uppercase border ${stage.badgeClass}`}>
                  Stage {stage.number}
                </span>
                <span className="font-display font-bold text-xs text-ink dark:text-white">
                  {stage.title}
                </span>
                <span className="text-[11px] font-sans text-ink-muted dark:text-zinc-400 hidden sm:inline">
                  — {stage.subtitle}
                </span>
              </div>
            </div>
          );
        })}

        {/* SVG Directed Edge Lines */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
          viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
        >
          <defs>
            {/* Standard arrowhead */}
            <marker
              id="arrowhead-default"
              markerWidth="8"
              markerHeight="6"
              refX="7"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 8 3, 0 6" fill="#C4BAAB" />
            </marker>

            {/* Highlighted arrowhead */}
            <marker
              id="arrowhead-highlight"
              markerWidth="9"
              markerHeight="7"
              refX="8"
              refY="3.5"
              orient="auto"
            >
              <polygon points="0 0, 9 3.5, 0 7" fill="#34908B" />
            </marker>

            {/* Completed arrowhead */}
            <marker
              id="arrowhead-completed"
              markerWidth="8"
              markerHeight="6"
              refX="7"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 8 3, 0 6" fill="#059669" />
            </marker>
          </defs>

          {edges.map((edge, idx) => {
            const fromNode = nodeMap.get(edge.from);
            const toNode = nodeMap.get(edge.to);
            if (!fromNode || !toNode) return null;

            const edgeKey = `${edge.from}->${edge.to}`;
            const isHighlighted = highlightedPath.edgeKeys.includes(edgeKey);
            const isRecommended = edge.isRecommended;

            if (showOnlyRecommended && !isRecommended && !isHighlighted) {
              return null;
            }

            const isFromCompleted = userProgress[fromNode.id] === "completed";
            const isToCompleted = userProgress[toNode.id] === "completed";
            const isCompletedEdge = isFromCompleted && isToCompleted;

            let strokeColor = "#D8D0C3";
            let strokeWidth = "2";
            let strokeDash = isRecommended ? "4 3" : "none";
            let marker = "url(#arrowhead-default)";

            if (isHighlighted) {
              strokeColor = "#34908B";
              strokeWidth = "3.5";
              strokeDash = "6 3";
              marker = "url(#arrowhead-highlight)";
            } else if (isCompletedEdge) {
              strokeColor = "#10B981";
              strokeWidth = "2.5";
              marker = "url(#arrowhead-completed)";
            }

            return (
              <g key={`edge-${idx}`}>
                <path
                  d={getCurvePath(fromNode, toNode)}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={strokeWidth}
                  strokeDasharray={strokeDash}
                  markerEnd={marker}
                  className={isHighlighted ? "animate-pulse" : ""}
                />
              </g>
            );
          })}
        </svg>

        {/* Topic Node Elements */}
        {nodes.map((node) => {
          const status = userProgress[node.id] || "not_started";
          const isSelected = selectedNodeId === node.id;
          const isPathNode = highlightedPath.nodeIds.includes(node.id);
          const isRecommendedNext = recommendedNodeIds.includes(node.id) && status !== "completed";
          const isStart = !!node.isStart;

          // Check if prerequisites are incomplete
          const prereqsPending =
            node.prerequisites &&
            node.prerequisites.length > 0 &&
            node.prerequisites.some((pid) => userProgress[pid] !== "completed");

          return (
            <div
              key={node.id}
              onClick={(e) => {
                e.stopPropagation();
                onSelectNode(node);
              }}
              className={`absolute w-[190px] p-3 rounded-2xl cursor-pointer transition-all duration-200 shadow-sm hover:shadow-md ${
                isSelected
                  ? "bg-lavender-50 dark:bg-lavender-950/60 border-2 border-lavender-600 ring-2 ring-lavender-500/40 scale-105 z-20"
                  : isPathNode
                  ? "bg-white dark:bg-[#152E2A] border-2 border-lavender-600 z-10"
                  : status === "completed"
                  ? "bg-emerald-50 dark:bg-emerald-950/40 border-2 border-emerald-400 dark:border-emerald-700"
                  : status === "in_progress"
                  ? "bg-lavender-50/70 dark:bg-lavender-950/30 border-2 border-lavender-500"
                  : isRecommendedNext
                  ? "bg-white dark:bg-[#152E2A] border-2 border-dashed border-lavender-500 z-10"
                  : "bg-white dark:bg-[#152E2A] border border-cream-border dark:border-zinc-700 hover:border-lavender-500/60"
              }`}
              style={{
                left: `${node.x}px`,
                top: `${node.y}px`
              }}
            >
              {/* Special Badges: START HERE or RECOMMENDED NEXT */}
              {isStart && (
                <div className="absolute -top-3 left-3 px-2 py-0.5 rounded-full bg-lavender-600 text-white font-mono text-[9px] font-bold tracking-wider shadow-sm flex items-center gap-1 uppercase">
                  <Star className="w-2.5 h-2.5 fill-current" /> Start Here
                </div>
              )}

              {isRecommendedNext && !isStart && (
                <div className="absolute -top-2.5 right-2 px-2 py-0.5 rounded-full bg-lavender-600 text-white font-mono text-[8px] font-bold uppercase shadow-sm flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5" /> Next
                </div>
              )}

              {/* Status Header */}
              <div className="flex items-center justify-between gap-1 mb-1.5">
                <span className="font-mono text-[9px] text-ink-muted dark:text-zinc-400 uppercase font-semibold">
                  Stage 0{node.stage}
                </span>

                {status === "completed" ? (
                  <span className="flex items-center gap-0.5 px-1.5 py-0.2 rounded-md bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200 text-[9px] font-mono font-bold">
                    <Check className="w-2.5 h-2.5 stroke-[3]" /> Done
                  </span>
                ) : status === "in_progress" ? (
                  <span className="px-1.5 py-0.2 rounded-md bg-lavender-100 dark:bg-lavender-900/60 text-lavender-700 dark:text-lavender-300 text-[9px] font-mono font-bold">
                    Learning
                  </span>
                ) : prereqsPending ? (
                  <span className="flex items-center gap-0.5 text-[9px] font-mono text-ink-muted dark:text-zinc-400" title="Prerequisites pending">
                    <Lock className="w-2.5 h-2.5 opacity-60" />
                  </span>
                ) : (
                  <span className="text-[9px] font-mono text-ink-muted dark:text-zinc-400">
                    {node.difficulty}
                  </span>
                )}
              </div>

              {/* Title */}
              <h4 className="font-display font-bold text-xs text-ink dark:text-white line-clamp-2 leading-tight">
                {node.title}
              </h4>

              {/* Footer info: Estimated Time */}
              <div className="mt-2 pt-1.5 border-t border-cream-border/80 dark:border-zinc-700/80 flex items-center justify-between text-[10px] font-mono text-ink-muted dark:text-zinc-400">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-lavender-600 dark:text-lavender-400" /> {node.estimatedTime || "3 days"}
                </span>
                <span className="text-lavender-600 dark:text-lavender-400 font-semibold">
                  {node.concepts?.length || 0} topics
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
