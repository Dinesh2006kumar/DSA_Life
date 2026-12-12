import { notFound } from "next/navigation";
import { ALGORITHMS } from "@/data/algorithms";
import { DSA_TOPICS } from "@/data/topics";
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

  return <LessonDetailClient />;
}
