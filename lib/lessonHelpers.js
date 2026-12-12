/**
 * Helpers for consistent lesson structure, related navigation, and quick revision.
 */

export function getWhyNeeded(algo) {
  if (algo.whyNeeded) return algo.whyNeeded;
  return {
    problem: algo.problemStatement,
    whenToUse:
      algo.whenToUse?.[0] ||
      algo.advantages?.[0] ||
      algo.realWorldApplication,
    alternatives: algo.limitations?.[0] || null,
  };
}

export function getDryRun(algo) {
  if (algo.dryRun) return algo.dryRun;
  if (!algo.sampleInput && !algo.expectedOutput) return null;

  const steps = (algo.stepByStepExplanation || []).slice(0, 3).map((text, idx) => ({
    step: `Step ${idx + 1}`,
    note: text,
  }));

  return {
    input: algo.sampleInput,
    steps,
    finalOutput: algo.expectedOutput,
  };
}

export function getRelatedLessons(algo, currentTopic, ALGORITHMS, DSA_TOPICS) {
  const seen = new Set([algo.slug]);
  const resolved = [];

  for (const rel of algo.relatedAlgorithms || []) {
    const target = typeof rel === "string" ? ALGORITHMS[rel] : rel;
    if (target && !seen.has(target.slug)) {
      seen.add(target.slug);
      resolved.push({
        slug: target.slug,
        category: target.category,
        title: target.title,
      });
    }
  }

  if (resolved.length >= 2) return resolved;

  // Fill remaining slots with logical next lessons in current topic, then next topic
  const subs = currentTopic?.subtopics || [];
  const idx = subs.findIndex((s) => s.slug === algo.slug);
  for (let i = idx + 1; i < subs.length && resolved.length < 3; i++) {
    const next = ALGORITHMS[subs[i].slug];
    if (next && !seen.has(next.slug)) {
      seen.add(next.slug);
      resolved.push({ slug: next.slug, category: next.category, title: next.title });
    }
  }

  if (resolved.length < 2) {
    const topicIdx = DSA_TOPICS.findIndex((t) => t.slug === currentTopic?.slug);
    const nextTopic = topicIdx >= 0 && topicIdx + 1 < DSA_TOPICS.length ? DSA_TOPICS[topicIdx + 1] : null;
    const firstNext = nextTopic?.subtopics?.[0] ? ALGORITHMS[nextTopic.subtopics[0].slug] : null;
    if (firstNext && !seen.has(firstNext.slug)) {
      resolved.push({
        slug: firstNext.slug,
        category: firstNext.category,
        title: `${firstNext.title} (${nextTopic.title})`,
      });
    }
  }

  return resolved;
}

export function getKeyTakeaways(algo) {
  const firstEdge = algo.edgeCases?.[0];
  const edgeText = firstEdge
    ? typeof firstEdge === "string"
      ? firstEdge
      : `${firstEdge.case}: ${firstEdge.handling}`
    : null;

  return {
    pattern: algo.subcategory || algo.categoryTitle,
    bestTime: algo.timeComplexity?.best || algo.timeComplexity?.average || "—",
    worstTime: algo.timeComplexity?.worst || algo.timeComplexity?.average || "—",
    space: algo.spaceComplexity?.value || "—",
    keyIdea:
      algo.invariants?.[0] ||
      algo.stepByStepExplanation?.[0] ||
      algo.shortDescription,
    javaNote: algo.syntaxNotes?.[0] || algo.codeExplanation || null,
    edgeReminder: edgeText,
  };
}
