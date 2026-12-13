"use client";

import { motion } from "framer-motion";

export default function DPVisualizer({
  dpTable = [],
  weights = [],
  values = [],
  capacity = 5,
  rowLabels = null,
  colLabels = null,
  cornerLabel = "Item / W",
  currentCell = null,
  formula = ""
}) {
  if (!dpTable || dpTable.length === 0) return null;

  const colCount = dpTable[0]?.length || capacity + 1;
  const resolvedColLabels =
    colLabels || Array.from({ length: colCount }, (_, w) => `w=${w}`);

  return (
    <div className="flex flex-col items-center justify-center py-4 w-full max-w-2xl">
      {/* Current Formula Overlay */}
      {formula && (
        <div className="mb-4 px-4 py-2 rounded-xl bg-white dark:bg-[#152E2A] border border-lavender-200 dark:border-zinc-700 text-xs font-mono text-lavender-700 dark:text-lavender-300 shadow-xs">
          <span className="text-ink-muted dark:text-zinc-400">Recurrence:</span> {formula}
        </div>
      )}

      {/* DP Table Grid */}
      <div className="overflow-x-auto max-w-full p-2 border border-cream-border dark:border-zinc-700 rounded-2xl bg-white dark:bg-[#152E2A] shadow-sm">
        <table className="border-collapse text-xs font-mono text-center">
          <thead>
            <tr>
              <th className="p-2 border border-cream-border dark:border-zinc-700 bg-cream-surface dark:bg-zinc-900 text-ink-muted dark:text-zinc-400">
                {cornerLabel}
              </th>
              {resolvedColLabels.map((label, w) => (
                <th
                  key={w}
                  className="p-2 border border-cream-border dark:border-zinc-700 bg-cream-surface dark:bg-zinc-900 text-ink-primary dark:text-zinc-100 min-w-[42px]"
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dpTable.map((row, i) => {
              const itemLabel = rowLabels
                ? rowLabels[i] ?? `Row ${i}`
                : i === 0
                ? "0 (None)"
                : `Item ${i} (w=${weights[i - 1]}, v=${values[i - 1]})`;

              return (
                <tr key={i}>
                  <td className="p-2 border border-cream-border dark:border-zinc-700 bg-cream-surface/60 dark:bg-zinc-900/60 text-left font-medium text-ink-secondary dark:text-zinc-300 whitespace-nowrap">
                    {itemLabel}
                  </td>
                  {row.map((val, w) => {
                    const isCurrent = currentCell && currentCell.i === i && currentCell.w === w;

                    return (
                      <td
                        key={w}
                        className={`p-2 border border-cream-border dark:border-zinc-700 transition-all font-semibold ${
                          isCurrent
                            ? "bg-lavender-600 text-white scale-105 shadow-sm font-bold"
                            : val > 0
                            ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200"
                            : "text-ink-muted dark:text-zinc-400"
                        }`}
                      >
                        {val}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
