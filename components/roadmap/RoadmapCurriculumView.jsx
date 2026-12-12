"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  Clock,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Lock,
  Sparkles,
  BookOpen
} from "lucide-react";
import { ROADMAP_STAGES, ROADMAP_NODES } from "@/data/roadmapData";

export default function RoadmapCurriculumView({
  nodes = ROADMAP_NODES,
  userProgress = {},
  onStatusChange,
  onSelectNode
}) {
  const [collapsedStages, setCollapsedStages] = useState({});

  const toggleStage = (stageId) => {
    setCollapsedStages((prev) => ({
      ...prev,
      [stageId]: !prev[stageId]
    }));
  };

  return (
    <div className="w-full space-y-6">
      {ROADMAP_STAGES.map((stage) => {
        const stageNodes = nodes.filter((n) => n.stage === stage.id);
        const isCollapsed = !!collapsedStages[stage.id];

        const completedCount = stageNodes.filter(
          (n) => userProgress[n.id] === "completed"
        ).length;

        return (
          <div
            key={stage.id}
            className="rounded-3xl bg-white dark:bg-[#152E2A] border border-cream-border dark:border-zinc-700 shadow-sm overflow-hidden"
          >
            {/* Stage Accordion Header */}
            <button
              onClick={() => toggleStage(stage.id)}
              aria-expanded={!isCollapsed}
              className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left border-b border-cream-border/80 dark:border-zinc-700/80 bg-cream dark:bg-zinc-900 hover:bg-white dark:hover:bg-[#152E2A] transition"
            >
              <div className="flex items-center gap-3">
                <span className={`px-2.5 py-1 rounded-md font-mono text-xs font-bold uppercase border ${stage.badgeClass}`}>
                  Stage {stage.number}
                </span>
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-ink dark:text-white">
                    {stage.title}
                  </h3>
                  <p className="text-xs text-ink-secondary dark:text-zinc-300 font-sans mt-0.5">
                    {stage.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="text-right text-xs font-mono text-ink-muted dark:text-zinc-400 hidden sm:block">
                  <span className="text-lavender-600 dark:text-lavender-400 font-bold">{completedCount}</span> / {stageNodes.length} Done
                </div>
                {isCollapsed ? (
                  <ChevronRight className="w-5 h-5 text-ink-muted dark:text-zinc-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-ink-muted dark:text-zinc-400" />
                )}
              </div>
            </button>

            {/* Stage Topics List */}
            {!isCollapsed && (
              <div className="p-4 sm:p-6 divide-y divide-cream-border/60 dark:divide-zinc-700/60">
                {stageNodes.map((node) => {
                  const status = userProgress[node.id] || "not_started";
                  const isCompleted = status === "completed";

                  return (
                    <div
                      key={node.id}
                      className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          {node.isStart && (
                            <span className="px-2 py-0.5 rounded-full bg-lavender-600 text-white font-mono text-[9px] font-bold uppercase tracking-wider shadow-sm">
                              ★ Start Here
                            </span>
                          )}
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-cream-surface dark:bg-zinc-900 text-ink-secondary dark:text-zinc-300 border border-cream-border dark:border-zinc-700">
                            {node.difficulty}
                          </span>
                          <span className="text-xs font-mono text-ink-muted dark:text-zinc-400 flex items-center gap-1">
                            <Clock className="w-3 h-3 text-lavender-600 dark:text-lavender-400" /> {node.estimatedTime}
                          </span>
                        </div>

                        <button
                          onClick={() => onSelectNode(node)}
                          className="font-display text-base font-bold text-ink dark:text-white hover:text-lavender-600 dark:hover:text-lavender-400 transition-colors text-left"
                        >
                          {node.title}
                        </button>

                        <p className="text-xs text-ink-secondary dark:text-zinc-300 mt-1 line-clamp-2 leading-relaxed font-sans max-w-3xl">
                          {node.description}
                        </p>

                        {/* Prerequisites badge */}
                        {node.prerequisites && node.prerequisites.length > 0 && (
                          <div className="mt-2 flex items-center gap-1.5 text-[11px] font-mono text-ink-muted dark:text-zinc-400">
                            <span className="font-semibold text-ink-secondary dark:text-zinc-300">Prereqs:</span>
                            <span>{node.prerequisites.join(", ")}</span>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        {/* Progress Checkbox Button */}
                        <button
                          onClick={() =>
                            onStatusChange(node.id, isCompleted ? "not_started" : "completed")
                          }
                          aria-pressed={isCompleted}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition border ${
                            isCompleted
                              ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 border-emerald-300 dark:border-emerald-700"
                              : "bg-cream dark:bg-zinc-900 text-ink-secondary dark:text-zinc-300 hover:text-lavender-600 dark:hover:text-lavender-400 border-cream-border dark:border-zinc-700"
                          }`}
                        >
                          <Check className={`w-3.5 h-3.5 ${isCompleted ? "stroke-[3]" : "opacity-30"}`} />
                          <span>{isCompleted ? "Completed" : "Mark Done"}</span>
                        </button>

                        {/* View Topic Link */}
                        <Link
                          href={node.href || "/explore"}
                          aria-label={`Open ${node.title}`}
                          className="p-2 rounded-xl bg-white dark:bg-[#152E2A] hover:bg-cream-surface dark:hover:bg-zinc-800 border border-cream-border dark:border-zinc-700 text-ink-secondary dark:text-zinc-300 hover:text-lavender-600 dark:hover:text-lavender-400 transition"
                          title="Open Topic"
                        >
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
