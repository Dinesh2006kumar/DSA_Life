import { DSA_TOPICS } from "@/data/topics";

const BASE_URL = "https://dsa-learnit.vercel.app";

export default function sitemap() {
  const staticRoutes = ["", "/explore", "/roadmap", "/practice", "/visualizers"].map(
    (route) => ({
      url: `${BASE_URL}${route}`,
      changeFrequency: "weekly",
      priority: route === "" ? 1.0 : 0.8,
    })
  );

  const categoryRoutes = DSA_TOPICS.map((topic) => ({
    url: `${BASE_URL}/${topic.slug}`,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const lessonRoutes = DSA_TOPICS.flatMap((topic) =>
    (topic.subtopics || []).map((sub) => ({
      url: `${BASE_URL}/${topic.slug}/${sub.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
    }))
  );

  return [...staticRoutes, ...categoryRoutes, ...lessonRoutes];
}
