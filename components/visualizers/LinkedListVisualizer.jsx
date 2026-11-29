"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function LinkedListVisualizer({
  nodes = [],
  pointers = {}
}) {
  if (!nodes || nodes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-espresso-muted">
        <p className="font-mono text-xs">Linked List is empty (head = null)</p>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
      case "pivot":
        return "bg-terracotta text-white border-terracotta-600 shadow-citrus";
      case "found":
      case "sorted":
        return "bg-sage text-sage-darkText border-sage-dark dark:bg-[#25331E] dark:text-sage dark:border-[#6F8C5C]";
      default:
        return "bg-white dark:bg-[#34302B] text-espresso-primary dark:text-[#FAF7F0] border-[#E6DED3] dark:border-[#484139]";
    }
  };

  const getPointerBadge = (index) => {
    const active = [];
    Object.entries(pointers).forEach(([name, pIndex]) => {
      if (pIndex === index) active.push(name);
    });
    if (active.length === 0) return null;

    return (
      <div className="flex flex-col items-center mt-2 animate-bounce">
        <span className="text-terracotta text-[10px]">▲</span>
        <div className="flex gap-1">
          {active.map((p) => (
            <span
              key={p}
              className="px-1.5 py-0.5 text-[9px] font-mono font-bold uppercase rounded bg-terracotta text-white shadow-sm"
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="w-full flex items-center justify-center py-8 overflow-x-auto">
      <div className="flex items-center gap-3 px-6 min-w-max">
        {nodes.map((node, idx) => {
          const colorClass = getStatusColor(node.highlight);

          return (
            <div key={node.id || idx} className="flex items-center gap-3">
              {/* Linked List Node Component */}
              <div className="flex flex-col items-center">
                <motion.div
                  layout
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  className={`flex rounded-2xl border-2 overflow-hidden shadow-warm-sm ${colorClass}`}
                >
                  {/* Value container */}
                  <div className="w-12 h-14 flex items-center justify-center font-mono font-bold text-base border-r border-[#E6DED3] dark:border-[#484139]">
                    {node.val}
                  </div>
                  {/* Next pointer connector slot */}
                  <div className="w-8 h-14 flex items-center justify-center text-xs font-mono opacity-60">
                    •
                  </div>
                </motion.div>

                {/* Index & Pointers */}
                <span className="text-[10px] font-mono text-espresso-muted mt-1.5">
                  Node [{idx}]
                </span>
                {getPointerBadge(idx)}
              </div>

              {/* Connecting Pointer Arrow */}
              {idx < nodes.length - 1 ? (
                <div className="flex items-center text-terracotta mb-6">
                  <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                </div>
              ) : (
                <div className="flex items-center gap-1.5 text-espresso-muted mb-6">
                  <ArrowRight className="w-4 h-4 text-terracotta" />
                  <span className="px-2 py-0.5 text-xs font-mono rounded-md bg-[#F2EDE4] dark:bg-[#34302B] border border-[#E6DED3] dark:border-[#484139] text-rose-500 font-semibold">
                    null
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
