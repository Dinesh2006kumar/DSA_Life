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
            className="rounded-3xl bg-white dark:bg-[#292622] border border-[#E6DED3] dark:border-[#484139] shadow-warm overflow-hidden"
          >
            {/* Stage Accordion Header */}
            <button
              onClick={() => toggleStage(stage.id)}
              className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left border-b border-[#E6DED3]/80 dark:border-[#484139]/80 bg-[#FAF7F0] dark:bg-[#211F1C] hover:bg-white dark:hover:bg-[#292622] transition"
            >
              <div className="flex items-center gap-3">
                <span className={`px-2.5 py-1 rounded-md font-mono text-xs font-bold uppercase border ${stage.badgeClass}`}>
                  Stage {stage.number}
                </span>
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-espresso-primary dark:text-[#FAF7F0]">
                    {stage.title}
                  </h3>
                  <p className="text-xs text-espresso-secondary font-sans mt-0.5">
                    {stage.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="text-right text-xs font-mono text-espresso-muted hidden sm:block">
                  <span className="text-terracotta font-bold">{completedCount}</span> / {stageNodes.length} Done
                </div>
                {isCollapsed ? (
                  <ChevronRight className="w-5 h-5 text-espresso-muted" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-espresso-muted" />
                )}
              </div>
            </button>

            {/* Stage Topics List */}
            {!isCollapsed && (
              <div className="p-4 sm:p-6 divide-y divide-[#E6DED3]/60 dark:divide-[#484139]/60">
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
                            <span className="px-2 py-0.5 rounded-full bg-terracotta text-white font-mono text-[9px] font-bold uppercase tracking-wider shadow-sm">
                              ★ Start Here
                            </span>
                          )}
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#F2EDE4] dark:bg-[#34302B] text-espresso-secondary border border-[#E6DED3] dark:border-[#484139]">
                            {node.difficulty}
                          </span>
                          <span className="text-xs font-mono text-espresso-muted flex items-center gap-1">
                            <Clock className="w-3 h-3 text-terracotta" /> {node.estimatedTime}
                          </span>
                        </div>

                        <button
                          onClick={() => onSelectNode(node)}
                          className="font-display text-base font-bold text-espresso-primary dark:text-[#FAF7F0] hover:text-terracotta transition-colors text-left"
                        >
                          {node.title}
                        </button>

                        <p className="text-xs text-espresso-secondary mt-1 line-clamp-2 leading-relaxed font-sans max-w-3xl">
                          {node.description}
                        </p>

                        {/* Prerequisites badge */}
                        {node.prerequisites && node.prerequisites.length > 0 && (
                          <div className="mt-2 flex items-center gap-1.5 text-[11px] font-mono text-espresso-muted">
                            <span className="font-semibold text-espresso-secondary">Prereqs:</span>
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
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition border ${
                            isCompleted
                              ? "bg-[#D8E6CE] dark:bg-[#25331E] text-sage-darkText dark:text-sage border-[#B5CBA5]"
                              : "bg-[#FAF7F0] dark:bg-[#211F1C] text-espresso-secondary hover:text-terracotta border-[#E6DED3] dark:border-[#484139]"
                          }`}
                        >
                          <Check className={`w-3.5 h-3.5 ${isCompleted ? "stroke-[3]" : "opacity-30"}`} />
                          <span>{isCompleted ? "Completed" : "Mark Done"}</span>
                        </button>

                        {/* View Topic Link */}
                        <Link
                          href={node.href || "/explore"}
                          className="p-2 rounded-xl bg-white dark:bg-[#292622] hover:bg-[#F2EDE4] dark:hover:bg-[#34302B] border border-[#E6DED3] dark:border-[#484139] text-espresso-secondary hover:text-terracotta transition"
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
