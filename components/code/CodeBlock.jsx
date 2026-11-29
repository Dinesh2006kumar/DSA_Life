"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

export default function CodeBlock({
  // New caller pattern: code + language + title
  code,
  language,
  title,
  // Legacy caller pattern: javaCode + jsCode + javaExplanation
  javaCode,
  jsCode,
  javaExplanation,
  activeLine = null
}) {
  // Determine whether we're using the new single-code pattern or the old dual-code pattern
  const isLegacyMode = !code && (javaCode || jsCode);

  const [selectedLang, setSelectedLang] = useState(
    isLegacyMode ? "java" : (language || "java")
  );
  const [copied, setCopied] = useState(false);

  // Resolve the actual code to display
  let currentCode;
  if (isLegacyMode) {
    // Old pattern: switch between javaCode and jsCode
    currentCode = selectedLang === "java" ? javaCode : (jsCode || javaCode);
  } else {
    // New pattern: use the code prop directly
    currentCode = code || "";
  }

  const handleCopy = () => {
    if (!currentCode) return;
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = currentCode ? currentCode.split("\n") : [];

  // Determine display language label
  const langLabel =
    language === "javascript" || selectedLang === "javascript"
      ? "JavaScript"
      : "Java (Primary)";

  // Show language toggle only in legacy mode when both java and js code exist
  const showLangToggle = isLegacyMode && jsCode;

  return (
    <div className="w-full rounded-2xl bg-[#211F1C] border border-[#3E3831] overflow-hidden shadow-warm-lg">
      {/* Header Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#292622] border-b border-[#3E3831]">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-terracotta" />
          {showLangToggle ? (
            <div className="flex gap-1 bg-[#211F1C] p-0.5 rounded-lg border border-[#3E3831]">
              <button
                onClick={() => setSelectedLang("java")}
                className={`px-3 py-1 text-xs font-mono font-medium rounded-md transition ${
                  selectedLang === "java"
                    ? "bg-terracotta text-white shadow-sm"
                    : "text-[#A69B8D] hover:text-[#FAF7F0]"
                }`}
              >
                Java (Primary)
              </button>
              <button
                onClick={() => setSelectedLang("javascript")}
                className={`px-3 py-1 text-xs font-mono font-medium rounded-md transition ${
                  selectedLang === "javascript"
                    ? "bg-terracotta text-white shadow-sm"
                    : "text-[#A69B8D] hover:text-[#FAF7F0]"
                }`}
              >
                JavaScript
              </button>
            </div>
          ) : (
            <span className="px-3 py-1 text-xs font-mono font-medium text-[#FAF7F0]">
              {title || langLabel}
            </span>
          )}
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1 text-xs font-mono rounded-lg bg-[#34302B] hover:bg-[#3D3831] text-[#D8D0C3] hover:text-white border border-[#484139] transition"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-sage" />
              <span className="text-sage">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code Display */}
      <div className="p-4 overflow-x-auto bg-[#211F1C] text-sm font-mono leading-relaxed max-h-[500px]">
        {lines.length > 0 ? (
          <table className="w-full border-collapse">
            <tbody>
              {lines.map((line, idx) => {
                const lineNum = idx + 1;
                const isHighlighted = activeLine && activeLine === lineNum;

                return (
                  <tr
                    key={idx}
                    className={`transition-colors ${
                      isHighlighted
                        ? "bg-terracotta/20 border-l-2 border-terracotta"
                        : "hover:bg-[#292622]/60"
                    }`}
                  >
                    <td className="w-10 pr-4 select-none text-right text-xs text-[#6F675C] font-mono align-top">
                      {lineNum}
                    </td>
                    <td className="text-[#EFEBE4] whitespace-pre font-mono">
                      {line}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <div className="text-center py-6 text-[#6F675C] text-xs font-mono">
            No implementation available for this language.
          </div>
        )}
      </div>

      {/* Explanation Footer */}
      {javaExplanation && (
        <div className="px-5 py-3 border-t border-[#3E3831] bg-[#292622] text-xs text-[#B8AEA2] leading-relaxed font-sans">
          <span className="font-semibold text-[#FAF7F0] font-mono">Editorial Note: </span>
          {javaExplanation}
        </div>
      )}
    </div>
  );
}
