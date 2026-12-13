import { notFound } from "next/navigation";
import { ALGORITHMS } from "@/data/algorithms";
import { DSA_TOPICS } from "@/data/topics";
import { getRelatedLessons } from "@/lib/lessonHelpers";
import { getExplanationForAlgorithm } from "@/data/visualizerExplanations";
import LessonDetailClient from "@/components/topics/LessonDetailClient";

export function generateStaticParams() {
  return DSA_TOPICS.flatMap((topic) =>
    (topic.subtopics || []).map((sub) => ({
      category: topic.slug,
      slug: sub.slug,
    }))
  );
}

export function generateMetadata({ params }) {
  const { category, slug } = params;
  const topic = DSA_TOPICS.find((t) => t.slug === category);
  const algo = ALGORITHMS[slug];

  if (!topic || !algo || algo.category !== category) {
    return { title: "Lesson Not Found" };
  }

  const description =
    algo.shortDescription ||
    `Learn ${algo.title} in ${topic.title} with step-by-step explanations, Java implementation, and complexity analysis.`;

  return {
    title: `${algo.title} (${topic.title})`,
    description,
    alternates: {
      canonical: `/${topic.slug}/${algo.slug}`,
    },
    openGraph: {
      title: `${algo.title} – ${topic.title} | DSA LearnIt`,
      description,
      url: `/${topic.slug}/${algo.slug}`,
      type: "article",
    },
  };
}

export default function LessonPage({ params }) {
  const { category, slug } = params;
  const topic = DSA_TOPICS.find((t) => t.slug === category);
  const algo = ALGORITHMS[slug];

  if (!topic || !algo || algo.category !== category) {
    notFound();
  }

  const subtopics = topic.subtopics || [];
  const currentIndex = subtopics.findIndex((s) => s.slug === slug);
  const currentSubtopicId = subtopics[currentIndex]?.id || algo.id;
  const prevAlgo = currentIndex > 0 ? { slug: subtopics[currentIndex - 1].slug, title: subtopics[currentIndex - 1].title } : null;
  const nextAlgo = currentIndex < subtopics.length - 1 ? { slug: subtopics[currentIndex + 1].slug, title: subtopics[currentIndex + 1].title } : null;
  const relatedLinks = getRelatedLessons(algo, topic, ALGORITHMS, DSA_TOPICS);
  const visualizerExplanation = algo.hasVisualizer
    ? getExplanationForAlgorithm(algo.slug, algo.title, algo)
    : null;

  return (
    <LessonDetailClient
      category={category}
      algo={algo}
      currentSubtopicId={currentSubtopicId}
      prevAlgo={prevAlgo}
      nextAlgo={nextAlgo}
      relatedLinks={relatedLinks}
      visualizerExplanation={visualizerExplanation}
    />
  );
}
