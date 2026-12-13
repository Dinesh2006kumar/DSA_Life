"use client";

import { useRef, useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import {
  Check,
  Clock,
  Lock,
  Sparkles,
  Star,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize2,
  ArrowRight,
  X,
} from "lucide-react";
import { ROADMAP_STAGES, ROADMAP_NODES, ROADMAP_EDGES } from "@/data/roadmapData";
import {
  GRAPH_CANVAS_WIDTH,
  GRAPH_CANVAS_HEIGHT,
  MIN_GRAPH_ZOOM,
  MAX_GRAPH_ZOOM,
  BUTTON_ZOOM_STEP,
  clampPan,
  zoomAroundPoint,
  computeResetView,
  computeFitView,
} from "@/lib/graphViewport";

const NODE_WIDTH = 220;
const NODE_HEIGHT = 104;
const DRAG_THRESHOLD_PX = 5;

export default function RoadmapGraph({
  nodes = ROADMAP_NODES,
  edges = ROADMAP_EDGES,
  selectedNodeId: controlledSelectedId,
  onSelectNode,
  highlightedPath = { nodeIds: [], edgeKeys: [] },
  showOnlyRecommended = false,
  userProgress = {},
  recommendedNodeIds = ["prog-basics"],
  zoomLevel: controlledZoom,
  onZoomChange,
}) {
  const containerRef = useRef(null);
  const [viewport, setViewport] = useState({ zoom: 0.78, pan: { x: 0, y: 16 } });
  const viewportRef = useRef(viewport);
  const [internalSelectedId, setInternalSelectedId] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const dragOriginRef = useRef({ clientX: 0, clientY: 0, panX: 0, panY: 0 });
  const didDragRef = useRef(false);

  const effectiveZoom =
    typeof controlledZoom === "number" ? controlledZoom : viewport.zoom;
  const selectedNodeId =
    controlledSelectedId !== undefined ? controlledSelectedId : internalSelectedId;

  const commitViewport = useCallback(
    (next) => {
      viewportRef.current = next;
      setViewport(next);
      if (onZoomChange) onZoomChange(next.zoom);
    },
    [onZoomChange]
  );

  const getContainerSize = useCallback(() => {
    const el = containerRef.current;
    return {
      width: el?.clientWidth || 1024,
      height: el?.clientHeight || 680,
    };
  }, []);

  const resetView = useCallback(() => {
    const { width, height } = getContainerSize();
    commitViewport(computeResetView(width, height));
  }, [getContainerSize, commitViewport]);

  const fitToScreen = useCallback(() => {
    const { width, height } = getContainerSize();
    commitViewport(computeFitView(width, height));
  }, [getContainerSize, commitViewport]);

  // Initialize centered view on mount & clamp pan on container resize
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const initial = computeResetView(el.clientWidth, el.clientHeight);
    commitViewport(initial);

    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width <= 0 || height <= 0) continue;
        const curr = viewportRef.current;
        const clamped = clampPan(curr.pan, curr.zoom, width, height);
        if (clamped.x !== curr.pan.x || clamped.y !== curr.pan.y) {
          commitViewport({ zoom: curr.zoom, pan: clamped });
        }
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [commitViewport]);

  // Button zoom around viewport center
  const handleButtonZoom = useCallback(
    (delta) => {
      const { width, height } = getContainerSize();
      const curr = viewportRef.current;
      const currentZoom =
        typeof controlledZoom === "number" ? controlledZoom : curr.zoom;
      const next = zoomAroundPoint({
        currentZoom,
        nextZoom: currentZoom + delta,
        pan: curr.pan,
        focalX: width / 2,
        focalY: height / 2,
        containerWidth: width,
        containerHeight: height,
      });
      commitViewport(next);
    },
    [controlledZoom, getContainerSize, commitViewport]
  );

  // Native wheel / touchpad zoom around pointer position (never stale, never re-registered per tick)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (e) => {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const focalX = e.clientX - rect.left;
      const focalY = e.clientY - rect.top;

      // Touchpad pinch sets ctrlKey; regular wheel/trackpad scroll uses deltaY
      const sensitivity = e.ctrlKey ? 0.008 : 0.0018;
      const factor = Math.min(1.18, Math.max(0.84, Math.exp(-e.deltaY * sensitivity)));

      const curr = viewportRef.current;
      const next = zoomAroundPoint({
        currentZoom: curr.zoom,
        nextZoom: curr.zoom * factor,
        pan: curr.pan,
        focalX,
        focalY,
        containerWidth: rect.width,
        containerHeight: rect.height,
      });
      commitViewport(next);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [commitViewport]);

  // Mouse drag panning
  const handleMouseDown = (e) => {
    if (e.button !== 0) return;
    setIsDragging(true);
    didDragRef.current = false;
    dragOriginRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      panX: viewportRef.current.pan.x,
      panY: viewportRef.current.pan.y,
    };
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragOriginRef.current.clientX;
    const dy = e.clientY - dragOriginRef.current.clientY;
    if (Math.hypot(dx, dy) > DRAG_THRESHOLD_PX) {
      didDragRef.current = true;
    }
    const { width, height } = getContainerSize();
    const curr = viewportRef.current;
    const nextPan = clampPan(
      {
        x: dragOriginRef.current.panX + dx,
        y: dragOriginRef.current.panY + dy,
      },
      curr.zoom,
      width,
      height
    );
    commitViewport({ zoom: curr.zoom, pan: nextPan });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch drag panning (mobile/tablet)
  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    setIsDragging(true);
    didDragRef.current = false;
    dragOriginRef.current = {
      clientX: t.clientX,
      clientY: t.clientY,
      panX: viewportRef.current.pan.x,
      panY: viewportRef.current.pan.y,
    };
  };

  const handleTouchMove = (e) => {
    if (!isDragging || e.touches.length !== 1) return;
    const t = e.touches[0];
    const dx = t.clientX - dragOriginRef.current.clientX;
    const dy = t.clientY - dragOriginRef.current.clientY;
    if (Math.hypot(dx, dy) > DRAG_THRESHOLD_PX) {
      didDragRef.current = true;
    }
    const { width, height } = getContainerSize();
    const curr = viewportRef.current;
    const nextPan = clampPan(
      {
        x: dragOriginRef.current.panX + dx,
        y: dragOriginRef.current.panY + dy,
      },
      curr.zoom,
      width,
      height
    );
    commitViewport({ zoom: curr.zoom, pan: nextPan });
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const nodeMap = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);

  const getCurvePath = useCallback(
    (fromNode, toNode, edgeIdx) => {
      const fromX = fromNode.x + NODE_WIDTH / 2;
      const fromY = fromNode.y + NODE_HEIGHT;
      const toX = toNode.x + NODE_WIDTH / 2;
      const toY = toNode.y;

      const dy = toY - fromY;
      const dx = toX - fromX;

      if (dy <= 0) {
        const arcOffset = 90 + (edgeIdx % 3) * 24;
        return `M ${fromX} ${fromY} C ${fromX + arcOffset} ${fromY + 60}, ${toX + arcOffset} ${toY - 60}, ${toX} ${toY}`;
      }

      let blocked = false;
      if (dy > 140) {
        const minX = Math.min(fromX, toX) - NODE_WIDTH / 2 - 12;
        const maxX = Math.max(fromX, toX) + NODE_WIDTH / 2 + 12;
        for (const n of nodes) {
          if (n.id === fromNode.id || n.id === toNode.id) continue;
          if (n.y + NODE_HEIGHT > fromY && n.y < toY && n.x + NODE_WIDTH > minX && n.x < maxX) {
            blocked = true;
            break;
          }
        }
      }

      const curvature = Math.max(40, Math.min(180, dy * 0.45));
      if (!blocked) {
        return `M ${fromX} ${fromY} C ${fromX} ${fromY + curvature}, ${toX} ${toY - curvature}, ${toX} ${toY}`;
      }

      const side = dx >= 0 ? 1 : -1;
      const bow = side * (95 + (edgeIdx % 3) * 22);
      return `M ${fromX} ${fromY} C ${fromX + bow} ${fromY + curvature}, ${toX + bow} ${toY - curvature}, ${toX} ${toY}`;
    },
    [nodes]
  );

  const selectedNode = selectedNodeId ? nodeMap.get(selectedNodeId) : null;

  const handleNodeClick = (e, node) => {
    e.stopPropagation();
    if (didDragRef.current) return;
    setInternalSelectedId(node.id);
    if (onSelectNode) onSelectNode(node);
  };

  return (
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-[560px] sm:h-[680px] lg:h-[740px] rounded-3xl bg-cream dark:bg-[#0F1F1D] border border-cream-border dark:border-zinc-800 shadow-sm overflow-hidden select-none touch-none overscroll-contain cursor-grab active:cursor-grabbing"
    >
      {/* Floating Zoom, Fit & Reset Controls */}
      <div
        onMouseDown={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
        className="absolute top-4 right-4 z-30 flex items-center gap-1 px-2.5 py-1.5 rounded-2xl bg-white/95 dark:bg-[#152E2A]/95 backdrop-blur border border-cream-border dark:border-zinc-700 shadow-md"
      >
        <button
          type="button"
          onClick={() => handleButtonZoom(-BUTTON_ZOOM_STEP)}
          disabled={effectiveZoom <= MIN_GRAPH_ZOOM}
          aria-label="Zoom out"
          title="Zoom out"
          className="p-1.5 rounded-xl text-ink dark:text-zinc-200 hover:bg-cream-dark dark:hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <span className="min-w-[44px] text-center font-mono text-xs font-semibold text-ink dark:text-zinc-200">
          {Math.round(effectiveZoom * 100)}%
        </span>
        <button
          type="button"
          onClick={() => handleButtonZoom(BUTTON_ZOOM_STEP)}
          disabled={effectiveZoom >= MAX_GRAPH_ZOOM}
          aria-label="Zoom in"
          title="Zoom in"
          className="p-1.5 rounded-xl text-ink dark:text-zinc-200 hover:bg-cream-dark dark:hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <div className="w-px h-4 bg-cream-border dark:bg-zinc-700 mx-0.5" />
        <button
          type="button"
          onClick={fitToScreen}
          aria-label="Fit graph to screen"
          title="Fit to screen"
          className="flex items-center gap-1 px-2 py-1 rounded-xl font-mono text-[11px] font-semibold text-ink-muted dark:text-zinc-300 hover:text-ink dark:hover:text-white hover:bg-cream-dark dark:hover:bg-zinc-800 transition-colors cursor-pointer"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Fit</span>
        </button>
        <button
          type="button"
          onClick={resetView}
          aria-label="Reset graph view"
          title="Reset view"
          className="flex items-center gap-1 px-2 py-1 rounded-xl font-mono text-[11px] font-semibold text-ink-muted dark:text-zinc-300 hover:text-ink dark:hover:text-white hover:bg-cream-dark dark:hover:bg-zinc-800 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>

      {/* Pan / Zoom Hint Pill */}
      <div className="absolute top-4 left-4 z-20 pointer-events-none hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/85 dark:bg-[#152E2A]/85 backdrop-blur border border-cream-border dark:border-zinc-700 text-[11px] font-mono text-ink-muted dark:text-zinc-400">
        Drag to pan • Scroll or +/- to zoom • Click any topic
      </div>

      {/* Zoomable & Pannable Graph World */}
      <div
        className="absolute origin-top-left will-change-transform"
        style={{
          transform: `translate3d(${viewport.pan.x}px, ${viewport.pan.y}px, 0) scale(${effectiveZoom})`,
          width: `${GRAPH_CANVAS_WIDTH}px`,
          height: `${GRAPH_CANVAS_HEIGHT}px`,
        }}
      >
        {/* Background Stage Band Dividers */}
        {ROADMAP_STAGES.map((stage) => {
          const height = stage.yRange[1] - stage.yRange[0];
          return (
            <div
              key={stage.id}
              className="absolute left-8 right-8 rounded-3xl border border-dashed border-cream-border dark:border-zinc-700 bg-white/45 dark:bg-[#152E2A]/30 pointer-events-none p-5"
              style={{
                top: `${stage.yRange[0]}px`,
                height: `${height}px`,
              }}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`px-2.5 py-0.5 rounded-md font-mono text-[11px] font-bold uppercase border ${stage.badgeClass}`}
                >
                  Stage {stage.number}
                </span>
                <span className="font-display font-bold text-sm text-ink dark:text-white">
                  {stage.title}
                </span>
                <span className="text-xs font-sans text-ink-muted dark:text-zinc-400 hidden sm:inline">
                  — {stage.subtitle}
                </span>
              </div>
            </div>
          );
        })}

        {/* SVG Directed Edge Lines */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
          viewBox={`0 0 ${GRAPH_CANVAS_WIDTH} ${GRAPH_CANVAS_HEIGHT}`}
        >
          <defs>
            <marker
              id="arrowhead-default"
              markerWidth="8"
              markerHeight="6"
              refX="7"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 8 3, 0 6" fill="#A99F90" />
            </marker>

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
            const isConnectedToSelected =
              selectedNodeId && (edge.from === selectedNodeId || edge.to === selectedNodeId);
            const isHighlighted =
              highlightedPath.edgeKeys.includes(edgeKey) || isConnectedToSelected;
            const isRecommended = edge.isRecommended;

            if (showOnlyRecommended && !isRecommended && !isHighlighted) {
              return null;
            }

            const isFromCompleted = userProgress[fromNode.id] === "completed";
            const isToCompleted = userProgress[toNode.id] === "completed";
            const isCompletedEdge = isFromCompleted && isToCompleted;

            let strokeColor = "#C4BAAB";
            let strokeWidth = "2";
            let strokeDash = isRecommended ? "5 4" : "none";
            let strokeOpacity = selectedNodeId && !isHighlighted ? "0.35" : "0.85";
            let marker = "url(#arrowhead-default)";

            if (isHighlighted) {
              strokeColor = "#34908B";
              strokeWidth = "3";
              strokeDash = isConnectedToSelected ? "none" : "6 3";
              strokeOpacity = "1";
              marker = "url(#arrowhead-highlight)";
            } else if (isCompletedEdge) {
              strokeColor = "#10B981";
              strokeWidth = "2.5";
              strokeOpacity = "0.95";
              marker = "url(#arrowhead-completed)";
            }

            return (
              <g key={`edge-${idx}`}>
                <path
                  d={getCurvePath(fromNode, toNode, idx)}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={strokeWidth}
                  strokeDasharray={strokeDash}
                  strokeOpacity={strokeOpacity}
                  markerEnd={marker}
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
          const isRecommendedNext =
            recommendedNodeIds.includes(node.id) && status !== "completed";
          const isStart = !!node.isStart;

          const prereqsPending =
            node.prerequisites &&
            node.prerequisites.length > 0 &&
            node.prerequisites.some((pid) => userProgress[pid] !== "completed");

          return (
            <div
              key={node.id}
              onClick={(e) => handleNodeClick(e, node)}
              className={`absolute w-[220px] min-h-[104px] p-3.5 rounded-2xl cursor-pointer transition-shadow duration-200 shadow-sm hover:shadow-md flex flex-col justify-between ${
                isSelected
                  ? "bg-lavender-50 dark:bg-lavender-950/60 border-2 border-lavender-600 ring-2 ring-lavender-500/40 scale-[1.03] z-20"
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
                top: `${node.y}px`,
              }}
            >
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
                <span className="font-mono text-[10px] text-ink-muted dark:text-zinc-400 uppercase font-semibold">
                  Stage 0{node.stage}
                </span>

                {status === "completed" ? (
                  <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200 text-[9px] font-mono font-bold">
                    <Check className="w-2.5 h-2.5 stroke-[3]" /> Done
                  </span>
                ) : status === "in_progress" ? (
                  <span className="px-1.5 py-0.5 rounded-md bg-lavender-100 dark:bg-lavender-900/60 text-lavender-700 dark:text-lavender-300 text-[9px] font-mono font-bold">
                    Learning
                  </span>
                ) : prereqsPending ? (
                  <span
                    className="flex items-center gap-0.5 text-[9px] font-mono text-ink-muted dark:text-zinc-400"
                    title="Prerequisites pending"
                  >
                    <Lock className="w-2.5 h-2.5 opacity-60" />
                  </span>
                ) : (
                  <span className="text-[10px] font-mono text-ink-muted dark:text-zinc-400">
                    {node.difficulty}
                  </span>
                )}
              </div>

              {/* Title */}
              <h4 className="font-display font-bold text-[13px] text-ink dark:text-white line-clamp-2 leading-snug">
                {node.title}
              </h4>

              {/* Footer info */}
              <div className="mt-2 pt-1.5 border-t border-cream-border/80 dark:border-zinc-700/80 flex items-center justify-between text-[10px] font-mono text-ink-muted dark:text-zinc-400">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-lavender-600 dark:text-lavender-400" />{" "}
                  {node.estimatedTime || "3 days"}
                </span>
                <span className="text-lavender-600 dark:text-lavender-400 font-semibold">
                  {node.concepts?.length || 0} topics
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Node Floating Quick-Action Card */}
      {selectedNode && (
        <div
          onMouseDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
          className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-30 p-4 rounded-2xl bg-white/95 dark:bg-[#152E2A]/95 backdrop-blur border border-lavender-300 dark:border-lavender-800 shadow-lg"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="font-mono text-[10px] uppercase font-bold text-lavender-600 dark:text-lavender-400">
                Stage 0{selectedNode.stage} • {selectedNode.difficulty}
              </span>
              <h3 className="font-display font-bold text-base text-ink dark:text-white mt-0.5">
                {selectedNode.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setInternalSelectedId(null)}
              aria-label="Close topic details"
              className="p-1 rounded-lg text-ink-muted hover:text-ink dark:text-zinc-400 dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="font-sans text-xs text-ink-muted dark:text-zinc-300 mt-1.5 line-clamp-2">
            {selectedNode.description}
          </p>
          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] text-ink-muted dark:text-zinc-400">
              {selectedNode.prerequisites?.length
                ? `${selectedNode.prerequisites.length} prerequisite(s)`
                : "Starting node"}
            </span>
            {selectedNode.href && (
              <Link
                href={selectedNode.href}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-lavender-600 hover:bg-lavender-700 text-white font-mono text-xs font-semibold transition-colors"
              >
                Open Lesson <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
