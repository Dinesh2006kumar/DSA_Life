import { DSA_TOPICS } from "../data/topics.js";
import { ALGORITHMS } from "../data/algorithms.js";
import { PRACTICE_PROBLEMS } from "../data/practiceProblems.js";

export function runGlobalSearch(rawQuery) {
  const normalizedQuery = (rawQuery || "").toLowerCase().trim();
  if (!normalizedQuery) {
    return {
      matchingAlgorithms: [],
      matchingTopics: [],
      matchingProblems: [],
      flatResults: [],
      totalResults: 0,
    };
  }

  const matchingAlgorithms = Object.values(ALGORITHMS).filter(
    (algo) =>
      algo.title.toLowerCase().includes(normalizedQuery) ||
      algo.subcategory.toLowerCase().includes(normalizedQuery) ||
      algo.categoryTitle.toLowerCase().includes(normalizedQuery) ||
      algo.shortDescription.toLowerCase().includes(normalizedQuery) ||
      (algo.conceptTags || []).some((tag) =>
        tag.toLowerCase().includes(normalizedQuery)
      )
  );

  const matchingTopics = [];
  for (const topic of DSA_TOPICS) {
    if (
      topic.title.toLowerCase().includes(normalizedQuery) ||
      topic.description.toLowerCase().includes(normalizedQuery)
    ) {
      matchingTopics.push({
        title: topic.title,
        href: `/${topic.slug}`,
        type: "Category",
      });
    }
    for (const sub of topic.subtopics || []) {
      if (sub.title.toLowerCase().includes(normalizedQuery)) {
        matchingTopics.push({
          title: `${sub.title} (${topic.title})`,
          href: `/${topic.slug}/${sub.slug}`,
          type: "Topic",
        });
      }
    }
  }

  const matchingProblems = PRACTICE_PROBLEMS.filter(
    (p) =>
      p.title.toLowerCase().includes(normalizedQuery) ||
      p.category.toLowerCase().includes(normalizedQuery) ||
      p.pattern.toLowerCase().includes(normalizedQuery)
  );

  const flatResults = [
    ...matchingAlgorithms.map((a) => `/${a.category}/${a.slug}`),
    ...matchingTopics.slice(0, 5).map((t) => t.href),
    ...matchingProblems.map((p) => `/practice?problem=${p.id}`),
  ];

  return {
    matchingAlgorithms,
    matchingTopics,
    matchingProblems,
    flatResults,
    totalResults:
      matchingAlgorithms.length + matchingTopics.length + matchingProblems.length,
  };
}

export function filterPracticeProblems(
  problems,
  { difficulty = "all", category = "all", query = "" } = {}
) {
  const normalizedQuery = (query || "").trim().toLowerCase();
  return (problems || []).filter((p) => {
    const matchesDiff =
      difficulty === "all" ||
      p.difficulty.toLowerCase() === difficulty.toLowerCase();
    const matchesCat =
      category === "all" ||
      p.category.toLowerCase() === category.toLowerCase();
    const matchesQuery =
      normalizedQuery === "" ||
      p.title.toLowerCase().includes(normalizedQuery) ||
      p.pattern.toLowerCase().includes(normalizedQuery) ||
      p.category.toLowerCase().includes(normalizedQuery);
    return matchesDiff && matchesCat && matchesQuery;
  });
}
