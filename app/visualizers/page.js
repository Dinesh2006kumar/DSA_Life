import { DSA_TOPICS } from "@/data/topics";
import { ALGORITHMS } from "@/data/algorithms";
import { getVisualizerConfig } from "@/lib/visualization-engine/visualizerRegistry";
import { getExplanationForAlgorithm } from "@/data/visualizerExplanations";
import VisualizersPageClient from "@/components/visualizers/VisualizersPageClient";

export const metadata = {
  title: "Algorithm Visualizers",
  description:
    "Interactive step-by-step DSA visualizers for searching, sorting, linked lists, stacks, queues, trees, graphs, and dynamic programming.",
  alternates: { canonical: "/visualizers" },
};

export default function VisualizersPage() {
  const visualizersList = DSA_TOPICS.flatMap((topic) =>
    (topic.subtopics || [])
      .filter((sub) => Boolean(getVisualizerConfig(sub.slug)))
      .map((sub) => ({
        id: sub.slug,
        title: sub.title,
        category: topic.slug,
        tag: topic.title,
      }))
  );

  const presentCategories = new Set(visualizersList.map((v) => v.category));
  const categories = [
    { id: "all", label: "All Visualizers" },
    ...DSA_TOPICS.filter((t) => presentCategories.has(t.slug)).map((t) => ({
      id: t.slug,
      label: t.title,
    })),
  ];

  const explanationsBySlug = Object.fromEntries(
    visualizersList.map((v) => [
      v.id,
      getExplanationForAlgorithm(v.id, v.title, ALGORITHMS[v.id] || null),
    ])
  );

  return (
    <VisualizersPageClient
      visualizersList={visualizersList}
      categories={categories}
      explanationsBySlug={explanationsBySlug}
    />
  );
}
