"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";
import LanguageSelector from "@/components/code/LanguageSelector";
import {
  DEFAULT_LANGUAGE,
  getLanguageConfig,
  normalizeImplementations,
} from "@/lib/languages";
import { tokenizeCodeLine } from "@/lib/syntaxHighlight";

const TOKEN_CLASSES = {
  keyword: "text-lavender-300 font-semibold",
  string: "text-emerald-300",
  comment: "text-zinc-500 italic",
  number: "text-amber-300",
  plain: "text-zinc-100",
};

export default function CodeBlock({
  // Single-code or controlled multi-language props
  code,
  language,
  onLanguageChange,
  implementations = null,
  title,
  // Legacy caller props
  javaCode,
  jsCode,
  javaExplanation,
  activeLine = null,
}) {
  const isLegacyMode = !code && !implementations && (javaCode || jsCode);
  const [internalLang, setInternalLang] = useState(language || DEFAULT_LANGUAGE);
  const [copied, setCopied] = useState(false);

  const activeLang = onLanguageChange ? language || DEFAULT_LANGUAGE : internalLang;
  const setActiveLang = onLanguageChange || setInternalLang;

  const normalizedImpl = implementations
    ? normalizeImplementations({ implementations })
    : null;

  let currentCode = "";
  if (normalizedImpl) {
    currentCode = normalizedImpl[activeLang] || "";
  } else if (isLegacyMode) {
    currentCode = activeLang === "javascript" ? jsCode || "" : javaCode || "";
  } else {
    currentCode = typeof code === "string" ? code : "";
  }

  const langConfig =
    activeLang === "javascript"
      ? { id: "javascript", name: "JavaScript", highlightId: "javascript" }
      : getLanguageConfig(activeLang);

  const handleCopy = () => {
    if (!currentCode.trim()) return;
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = currentCode.trim() ? currentCode.split("\n") : [];
  const showMultiSelector = Boolean(normalizedImpl || onLanguageChange);
  const showLegacyToggle = isLegacyMode && jsCode;

  return (
    <div className="w-full rounded-2xl bg-zinc-950 border border-zinc-800 overflow-hidden shadow-lg">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-zinc-900 border-b border-zinc-800">
        <div className="flex flex-wrap items-center gap-2.5 min-w-0">
          <Terminal className="w-4 h-4 text-lavender-400 shrink-0" />
          {showMultiSelector ? (
            <LanguageSelector
              value={activeLang}
              onChange={setActiveLang}
              availableLanguages={normalizedImpl}
              compact
            />
          ) : showLegacyToggle ? (
            <div className="flex gap-1 bg-zinc-950 p-0.5 rounded-lg border border-zinc-800">
              <button
                type="button"
                onClick={() => setActiveLang("java")}
                className={`px-3 py-1 text-xs font-mono font-medium rounded-md transition ${
                  activeLang === "java"
                    ? "bg-lavender-600 text-white shadow-sm"
                    : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                Java (Primary)
              </button>
              <button
                type="button"
                onClick={() => setActiveLang("javascript")}
                className={`px-3 py-1 text-xs font-mono font-medium rounded-md transition ${
                  activeLang === "javascript"
                    ? "bg-lavender-600 text-white shadow-sm"
                    : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                JavaScript
              </button>
            </div>
          ) : (
            <span className="px-2 py-0.5 text-xs font-mono font-medium text-zinc-100 truncate">
              {title || (langConfig.id === "java" ? "Java (Primary)" : langConfig.name)}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          disabled={!currentCode.trim()}
          aria-label="Copy code to clipboard"
          className="flex items-center gap-1.5 px-3 py-1 text-xs font-mono rounded-lg bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 text-zinc-200 hover:text-white border border-zinc-700 transition cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400">Copied!</span>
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
      <div className="p-4 overflow-x-auto bg-zinc-950 text-sm font-mono leading-relaxed max-h-[500px]">
        {lines.length > 0 ? (
          <table className="w-full border-collapse">
            <tbody>
              {lines.map((line, idx) => {
                const lineNum = idx + 1;
                const isHighlighted = activeLine && activeLine === lineNum;
                const tokens = tokenizeCodeLine(line, langConfig.highlightId);

                return (
                  <tr
                    key={idx}
                    className={`transition-colors ${
                      isHighlighted
                        ? "bg-lavender-600/20 border-l-2 border-lavender-400"
                        : "hover:bg-zinc-900/60"
                    }`}
                  >
                    <td className="w-10 pr-4 select-none text-right text-xs text-zinc-500 font-mono align-top">
                      {lineNum}
                    </td>
                    <td className="text-zinc-100 whitespace-pre font-mono">
                      {tokens.length === 0
                        ? " "
                        : tokens.map((tok, tIdx) => (
                            <span key={tIdx} className={TOKEN_CLASSES[tok.type]}>
                              {tok.text}
                            </span>
                          ))}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <div className="text-center py-6 text-zinc-400 text-xs font-mono">
            {langConfig.name} implementation is not available for this entry yet.
          </div>
        )}
      </div>

      {/* Explanation Footer */}
      {javaExplanation && (
        <div className="px-5 py-3 border-t border-zinc-800 bg-zinc-900 text-xs text-zinc-300 leading-relaxed font-sans">
          <span className="font-semibold text-zinc-100 font-mono">Editorial Note: </span>
          {javaExplanation}
        </div>
      )}
    </div>
  );
}
