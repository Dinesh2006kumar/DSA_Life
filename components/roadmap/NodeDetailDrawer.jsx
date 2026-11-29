"use client";

import Link from "next/link";
import {
  X,
  Clock,
  ArrowRight,
  CheckCircle2,
  Lock,
  Sparkles,
  ExternalLink,
  BookOpen,
  Layers,
  ArrowUpRight,
  GitFork
} from "lucide-react";
import { ROADMAP_NODES } from "@/data/roadmapData";

export default function NodeDetailDrawer({
  node,
  onClose,
  userStatus = "not_started",
  onStatusChange,
  onSelectPrereq,
  onHighlightPath,
  isPathHighlighted = false
}) {
  if (!node) return null;

  const nodeMap = new Map(ROADMAP_NODES.map((n) => [n.id, n]));

  // Retrieve actual prerequisite and next node objects
  const prereqNodes = (node.prerequisites || [])
    .map((id) => nodeMap.get(id))
    .filter(Boolean);

  const nextNodes = (node.recommendedNext || [])
    .map((id) => nodeMap.get(id))
    .filter(Boolean);

  const statusOptions = [
    { id: "not_started", label: "Not Started", color: "bg-espresso-muted/20 text-espresso-secondary" },
    { id: "in_progress", label: "Currently Learning", color: "bg-terracotta-100 text-terracotta border-terracotta" },
    { id: "completed", label: "Completed", color: "bg-[#D8E6CE] text-[#334629] border-[#A8C69A]" }
  ];

  return (
    <div
      className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-[#FAF7F0] dark:bg-[#292622] border-l border-[#E6DED3] dark:border-[#484139] shadow-warm-lg flex flex-col animate-fade-in"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Top Header */}
      <div className="flex items-center justify-between p-5 border-b border-[#E6DED3] dark:border-[#484139] bg-white dark:bg-[#211F1C]">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs uppercase px-2.5 py-0.5 rounded-md bg-[#F2EDE4] dark:bg-[#34302B] text-terracotta border border-[#E6DED3] dark:border-[#484139] font-bold">
            Stage 0{node.stage}
          </span>
          <span className="text-xs font-mono text-espresso-muted">
            {node.difficulty}
          </span>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg text-espresso-muted hover:text-espresso-primary dark:hover:text-white hover:bg-[#F2EDE4] dark:hover:bg-[#34302B] transition"
          title="Close panel"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Title & Description */}
        <div>
          <h2 className="font-display text-2xl font-extrabold text-espresso-primary dark:text-[#FAF7F0] leading-tight">
            {node.title}
          </h2>
          <p className="mt-2 text-sm text-espresso-secondary leading-relaxed font-sans">
            {node.description}
          </p>

          <div className="mt-3 flex items-center gap-3 text-xs font-mono text-espresso-muted">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-terracotta" /> Est. Time: {node.estimatedTime}
            </span>
          </div>
        </div>

        {/* Status Tracker */}
        <div className="p-4 rounded-2xl bg-white dark:bg-[#211F1C] border border-[#E6DED3] dark:border-[#484139] shadow-warm-sm">
          <label className="text-xs font-mono uppercase tracking-wider text-espresso-muted font-bold block mb-2">
            Your Progress Status
          </label>
          <div className="grid grid-cols-3 gap-2">
            {statusOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => onStatusChange(node.id, opt.id)}
                className={`px-2 py-2 rounded-xl text-xs font-mono transition border text-center ${
                  userStatus === opt.id
                    ? "bg-terracotta text-white font-bold border-terracotta shadow-citrus"
                    : "bg-[#FAF7F0] dark:bg-[#292622] text-espresso-secondary border-[#E6DED3] dark:border-[#484139] hover:border-terracotta/50"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Path Highlight Interaction */}
        <button
          onClick={() => onHighlightPath(node.id)}
          className={`w-full flex items-center justify-center gap-2 p-3 rounded-2xl text-xs font-mono font-semibold border transition ${
            isPathHighlighted
              ? "bg-terracotta text-white border-terracotta shadow-citrus"
              : "bg-white dark:bg-[#211F1C] text-espresso-primary dark:text-[#FAF7F0] border-[#E6DED3] dark:border-[#484139] hover:border-terracotta"
          }`}
        >
          <GitFork className="w-4 h-4" />
          <span>{isPathHighlighted ? "Hide Prerequisite Path" : "Show Learning Path to This Topic"}</span>
        </button>

        {/* Concepts Covered */}
        {node.concepts && (
          <div>
            <h4 className="text-xs font-mono uppercase text-espresso-muted font-bold mb-2.5 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-terracotta" /> Concepts Included
            </h4>
            <div className="space-y-1.5">
              {node.concepts.map((c, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-xl bg-white dark:bg-[#211F1C] border border-[#E6DED3] dark:border-[#484139] text-xs font-sans text-espresso-primary dark:text-[#FAF7F0] flex items-center gap-2 shadow-warm-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-terracotta shrink-0" />
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Prerequisites */}
        <div>
          <h4 className="text-xs font-mono uppercase text-espresso-muted font-bold mb-2.5 flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-espresso-secondary" /> Prerequisite Topics
          </h4>
          {prereqNodes.length === 0 ? (
            <div className="p-3 rounded-xl bg-[#F2EDE4]/50 dark:bg-[#211F1C] text-xs font-mono text-terracotta font-semibold">
              ★ None (Starting Point for Beginners)
            </div>
          ) : (
            <div className="space-y-1.5">
              {prereqNodes.map((p) => (
                <button
                  key={p.id}
                  onClick={() => onSelectPrereq(p)}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-[#211F1C] border border-[#E6DED3] dark:border-[#484139] hover:border-terracotta text-left transition text-xs shadow-warm-sm group"
                >
                  <span className="font-sans font-medium text-espresso-primary dark:text-[#FAF7F0] group-hover:text-terracotta">
                    {p.title}
                  </span>
                  <span className="text-[10px] font-mono text-terracotta">Inspect ➔</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Recommended Next Topics */}
        {nextNodes.length > 0 && (
          <div>
            <h4 className="text-xs font-mono uppercase text-espresso-muted font-bold mb-2.5 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-sage" /> Recommended Next Topics
            </h4>
            <div className="space-y-1.5">
              {nextNodes.map((nxt) => (
                <button
                  key={nxt.id}
                  onClick={() => onSelectPrereq(nxt)}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-[#211F1C] border border-[#E6DED3] dark:border-[#484139] hover:border-sage text-left transition text-xs shadow-warm-sm group"
                >
                  <span className="font-sans font-medium text-espresso-primary dark:text-[#FAF7F0] group-hover:text-sage">
                    {nxt.title}
                  </span>
                  <span className="text-[10px] font-mono text-sage">Next ➔</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer Navigation Button to actual Topic Page */}
      <div className="p-5 border-t border-[#E6DED3] dark:border-[#484139] bg-white dark:bg-[#211F1C]">
        <Link
          href={node.href || "/explore"}
          className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-terracotta hover:bg-terracotta-600 text-white font-semibold text-sm shadow-citrus transition-all"
        >
          <span>Open Topic Page & Visualizer</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
