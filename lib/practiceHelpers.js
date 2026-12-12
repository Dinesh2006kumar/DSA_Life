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
