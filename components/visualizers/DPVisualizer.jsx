"use client";

import { motion } from "framer-motion";

export default function DPVisualizer({
  dpTable = [],
  weights = [],
  values = [],
  capacity = 5,
  currentCell = null,
  formula = ""
}) {
  if (!dpTable || dpTable.length === 0) return null;

  return (
    <div className="flex flex-col items-center justify-center py-4 w-full max-w-2xl">
      {/* Current Formula Overlay */}
      {formula && (
        <div className="mb-4 px-4 py-2 rounded-xl bg-white dark:bg-[#292622] border border-[#E6DED3] dark:border-[#484139] text-xs font-mono text-terracotta shadow-warm-sm">
          <span className="text-espresso-muted">Recurrence:</span> {formula}
        </div>
      )}

      {/* DP Table Grid */}
      <div className="overflow-x-auto max-w-full p-2 border border-[#E6DED3] dark:border-[#484139] rounded-2xl bg-white dark:bg-[#292622] shadow-warm-sm">
        <table className="border-collapse text-xs font-mono text-center">
          <thead>
            <tr>
              <th className="p-2 border border-[#E6DED3] dark:border-[#484139] bg-[#FAF7F0] dark:bg-[#211F1C] text-espresso-muted">
                Item / W
              </th>
              {Array.from({ length: capacity + 1 }).map((_, w) => (
                <th
                  key={w}
                  className="p-2 border border-[#E6DED3] dark:border-[#484139] bg-[#FAF7F0] dark:bg-[#211F1C] text-espresso-primary dark:text-[#FAF7F0] min-w-[42px]"
                >
                  w={w}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dpTable.map((row, i) => {
              const itemLabel = i === 0 ? "0 (None)" : `Item ${i} (w=${weights[i - 1]}, v=${values[i - 1]})`;

              return (
                <tr key={i}>
                  <td className="p-2 border border-[#E6DED3] dark:border-[#484139] bg-[#FAF7F0]/60 dark:bg-[#211F1C]/60 text-left font-medium text-espresso-secondary whitespace-nowrap">
                    {itemLabel}
                  </td>
                  {row.map((val, w) => {
                    const isCurrent = currentCell && currentCell.i === i && currentCell.w === w;

                    return (
                      <td
                        key={w}
                        className={`p-2 border border-[#E6DED3] dark:border-[#484139] transition-all font-semibold ${
                          isCurrent
                            ? "bg-terracotta text-white scale-105 shadow-citrus font-bold"
                            : val > 0
                            ? "bg-[#D8E6CE] dark:bg-[#25331E] text-sage-darkText dark:text-sage"
                            : "text-espresso-muted"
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
