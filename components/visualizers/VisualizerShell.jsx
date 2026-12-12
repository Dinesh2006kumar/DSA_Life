"use client";

import { Play, Pause, SkipBack, SkipForward, RotateCcw, FastForward, Info } from "lucide-react";

export default function VisualizerShell({
  title,
  subtitle,
  playback,
  customInputControls,
  stats,
  children
}) {
  const {
    currentStepIndex,
    currentStep,
    totalSteps,
    isPlaying,
    speed,
    setSpeed,
    togglePlay,
    stepForward,
    stepBackward,
    reset,
    jumpToStep,
    progressPercentage
  } = playback;

  const speedOptions = [0.5, 1, 1.5, 2];

  const handleKeyDown = (e) => {
    const tag = e.target?.tagName?.toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (e.key === " " || e.key === "k") {
      e.preventDefault();
      togglePlay();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepForward();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepBackward();
    }
  };

  return (
    <div
      role="region"
      aria-label={title}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="w-full rounded-3xl bg-white dark:bg-[#152E2A] border border-lavender-200/60 dark:border-lavender-900/40 shadow-sm overflow-hidden transition-all duration-200"
    >
      {/* Top Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-4 border-b border-lavender-200/50 dark:border-zinc-800 bg-cream-dark/40 dark:bg-zinc-800/60">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-lavender-500 animate-pulse" />
            <h3 className="font-display text-base font-bold text-ink dark:text-white">
              {title}
            </h3>
            <span className="px-2 py-0.5 text-[10px] font-mono font-semibold rounded-md bg-lavender-100 dark:bg-lavender-900/50 text-lavender-700 dark:text-lavender-200 border border-lavender-200 dark:border-lavender-800">
              Interactive Engine
            </span>
          </div>
          {subtitle && (
            <p className="text-xs text-ink-muted dark:text-zinc-400 mt-0.5 font-sans">
              {subtitle}
            </p>
          )}
        </div>

        {/* Stats & Step count */}
        <div className="flex items-center gap-3">
          {stats && (
            <div className="flex items-center gap-2.5 text-xs font-mono text-ink dark:text-zinc-200 bg-white dark:bg-zinc-800 px-3 py-1.5 rounded-xl border border-lavender-200/60 dark:border-zinc-700 shadow-xs">
              {Object.entries(stats).map(([k, v]) => (
                <span key={k} className="capitalize">
                  <span className="text-ink-muted dark:text-zinc-400">{k}:</span>{" "}
                  <span className="text-lavender-600 dark:text-lavender-300 font-semibold">{v}</span>
                </span>
              ))}
            </div>
          )}

          <div className="text-xs font-mono text-ink-muted dark:text-zinc-300 bg-white dark:bg-zinc-800 px-3 py-1.5 rounded-xl border border-lavender-200/60 dark:border-zinc-700 shadow-xs">
            Step <span className="text-lavender-600 dark:text-lavender-300 font-bold">{currentStepIndex + 1}</span> / {totalSteps || 1}
          </div>
        </div>
      </div>

      {/* Custom Inputs Toolbar */}
      {customInputControls && (
        <div className="px-4 sm:px-6 py-3 border-b border-lavender-200/50 dark:border-zinc-800 bg-cream/40 dark:bg-zinc-900/40 flex flex-wrap items-center gap-3">
          {customInputControls}
        </div>
      )}

      {/* Main Visualizer Viewport */}
      <div className="relative min-h-[300px] p-4 sm:p-6 flex flex-col items-center justify-center bg-cream/20 dark:bg-zinc-900/20 overflow-x-auto">
        {children}
      </div>

      {/* Step Explanation Banner */}
      <div className="px-4 sm:px-6 py-4 border-t border-lavender-200/50 dark:border-zinc-800 bg-white dark:bg-[#152E2A]">
        <div className="flex items-start gap-3">
          <div className="p-1.5 rounded-lg bg-lavender-100 dark:bg-lavender-900/50 text-lavender-700 dark:text-lavender-300 mt-0.5 border border-lavender-200 dark:border-lavender-800">
            <Info className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="text-sm font-bold font-display text-ink dark:text-white">
                {currentStep?.title || "Ready to execute"}
              </h4>
              {totalSteps > 1 && currentStepIndex === totalSteps - 1 && (
                <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  Final State
                </span>
              )}
            </div>
            <p className="text-xs text-ink-muted dark:text-zinc-300 mt-0.5 leading-relaxed font-sans">
              {currentStep?.explanation || "Press Play or use Next Step to follow each algorithm state transition."}
            </p>
          </div>
        </div>

        {/* Scrubber Progress Bar */}
        <div className="mt-4">
          <div className="relative w-full h-2 rounded-full bg-cream-dark dark:bg-zinc-800 overflow-hidden cursor-pointer">
            <div
              className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-lavender-400 to-lavender-600 transition-all duration-150 rounded-full"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <input
            type="range"
            min="0"
            max={Math.max(0, totalSteps - 1)}
            value={currentStepIndex}
            onChange={(e) => jumpToStep(Number(e.target.value))}
            className="w-full opacity-0 -mt-2 cursor-pointer relative z-10"
            aria-label="Algorithm progress timeline scrubber"
          />
        </div>
      </div>

      {/* Playback Controls Footer */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-t border-lavender-200/50 dark:border-zinc-800 bg-cream-dark/30 dark:bg-zinc-800/40">
        {/* Left: Speed Selector */}
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-mono text-ink-muted dark:text-zinc-400 mr-1 flex items-center gap-1">
            <FastForward className="w-3.5 h-3.5" /> Speed:
          </span>
          {speedOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setSpeed(opt)}
              aria-pressed={speed === opt}
              aria-label={`Set playback speed to ${opt}x`}
              className={`px-2 py-0.5 text-xs font-mono rounded-md transition cursor-pointer ${
                speed === opt
                  ? "bg-lavender-600 text-white font-semibold shadow-xs"
                  : "bg-white dark:bg-zinc-800 text-ink-muted dark:text-zinc-300 hover:text-ink border border-lavender-200/60 dark:border-zinc-700"
              }`}
            >
              {opt}x
            </button>
          ))}
        </div>

        {/* Center: Play / Pause / Step buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={reset}
            title="Reset to beginning"
            aria-label="Reset visualizer to beginning"
            className="p-2 rounded-xl bg-white dark:bg-zinc-800 text-ink-muted hover:text-lavender-600 dark:hover:text-lavender-300 border border-lavender-200/60 dark:border-zinc-700 transition shadow-xs cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={stepBackward}
            disabled={currentStepIndex === 0}
            title="Previous Step"
            aria-label="Previous step"
            className="p-2 rounded-xl bg-white dark:bg-zinc-800 text-ink-muted hover:text-lavender-600 dark:hover:text-lavender-300 border border-lavender-200/60 dark:border-zinc-700 disabled:opacity-30 disabled:cursor-not-allowed transition shadow-xs cursor-pointer"
          >
            <SkipBack className="w-4 h-4" />
          </button>
          <button
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause animation" : "Play animation"}
            className={`flex items-center gap-2 px-5 py-2 rounded-xl font-semibold text-xs transition shadow-sm cursor-pointer ${
              isPlaying
                ? "bg-white dark:bg-zinc-800 text-lavender-600 border border-lavender-400"
                : "bg-lavender-600 hover:bg-lavender-700 text-white"
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4" /> Pause
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" /> Play
              </>
            )}
          </button>
          <button
            onClick={stepForward}
            disabled={currentStepIndex >= totalSteps - 1}
            title="Next Step"
            aria-label="Next step"
            className="p-2 rounded-xl bg-white dark:bg-zinc-800 text-ink-muted hover:text-lavender-600 dark:hover:text-lavender-300 border border-lavender-200/60 dark:border-zinc-700 disabled:opacity-30 disabled:cursor-not-allowed transition shadow-xs cursor-pointer"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        {/* Right: Color Legend */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-ink-muted dark:text-zinc-400">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-lavender-600" /> Active
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-amber-400" /> Comparing
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" /> Sorted/Found
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-lavender-300" /> Pointer
          </span>
        </div>
      </div>
    </div>
  );
}
