"use client";

import { useState, useEffect, useRef, useCallback } from "react";

export function usePlayback(steps = [], initialSpeed = 1) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(initialSpeed);
  const timerRef = useRef(null);

  const totalSteps = Array.isArray(steps) ? steps.length : 0;
  const maxIndex = Math.max(0, totalSteps - 1);
  const currentStep = totalSteps > 0 ? steps[currentStepIndex] || null : null;

  const pause = useCallback(() => {
    setIsPlaying(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const play = useCallback(() => {
    if (totalSteps <= 1) return;
    if (currentStepIndex >= totalSteps - 1) {
      setCurrentStepIndex(0);
    }
    setIsPlaying(true);
  }, [currentStepIndex, totalSteps]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  const stepForward = useCallback(() => {
    pause();
    setCurrentStepIndex((prev) => Math.min(prev + 1, maxIndex));
  }, [pause, maxIndex]);

  const stepBackward = useCallback(() => {
    pause();
    setCurrentStepIndex((prev) => Math.max(prev - 1, 0));
  }, [pause]);

  const reset = useCallback(() => {
    pause();
    setCurrentStepIndex(0);
  }, [pause]);

  const jumpToStep = useCallback((index) => {
    pause();
    const num = Number.isFinite(index) ? index : 0;
    setCurrentStepIndex(Math.max(0, Math.min(num, maxIndex)));
  }, [pause, maxIndex]);

  // Handle auto-playing with variable speed
  useEffect(() => {
    if (!isPlaying) return;

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    // Speed interval: base is 1000ms / speed
    const intervalMs = Math.max(200, Math.round(900 / speed));

    timerRef.current = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev >= totalSteps - 1) {
          setIsPlaying(false);
          clearInterval(timerRef.current);
          return prev;
        }
        return prev + 1;
      });
    }, intervalMs);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isPlaying, speed, totalSteps]);

  // Reset current step if steps array changes
  useEffect(() => {
    setCurrentStepIndex(0);
    setIsPlaying(false);
  }, [steps]);

  return {
    currentStepIndex,
    currentStep,
    totalSteps,
    isPlaying,
    speed,
    setSpeed,
    play,
    pause,
    togglePlay,
    stepForward,
    stepBackward,
    reset,
    jumpToStep,
    isFirstStep: currentStepIndex === 0,
    isLastStep: currentStepIndex >= totalSteps - 1,
    progressPercentage: totalSteps > 1 ? (currentStepIndex / (totalSteps - 1)) * 100 : 0
  };
}
