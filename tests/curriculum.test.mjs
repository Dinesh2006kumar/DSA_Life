import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { DSA_TOPICS } from "../data/topics.js";
import { ALGORITHMS } from "../data/algorithms.js";
import { PRACTICE_PROBLEMS } from "../data/practiceProblems.js";
import { CATEGORY_OVERVIEWS } from "../data/categoryOverviews.js";
import { EXPANDABLE_ROADMAP_TOPICS } from "../data/expandableRoadmapData.js";
import { ROADMAP_NODES } from "../data/roadmapData.js";

const EXPECTED_CATEGORY_SLUGS = [
  "foundations",
  "arrays",
  "searching",
  "sorting",
  "strings",
  "linked-lists",
  "stacks",
  "queues",
  "hashing",
  "trees",
  "heaps",
  "tries",
  "graphs",
  "recursion",
  "backtracking",
  "greedy",
  "dynamic-programming",
  "bit-manipulation",
];

test("Canonical curriculum has exactly 18 categories in expected order with no duplicates", () => {
  assert.equal(
    DSA_TOPICS.length,
    18,
    `Expected 18 categories in DSA_TOPICS, got ${DSA_TOPICS.length}`
  );

  const seenSlugs = new Set();
  for (const cat of DSA_TOPICS) {
    assert.ok(cat.slug, `Category missing slug: ${JSON.stringify(cat)}`);
    assert.ok(
      !seenSlugs.has(cat.slug),
      `Duplicate category slug detected: ${cat.slug}`
    );
    seenSlugs.add(cat.slug);
  }

  assert.deepEqual(
    DSA_TOPICS.map((t) => t.slug),
    EXPECTED_CATEGORY_SLUGS,
    "Category slugs do not match canonical 18-category order"
  );
});

test("Curriculum contains all 85 unique subtopics and every subtopic maps to ALGORITHMS", () => {
  const seenSubSlugs = new Set();
  const seenAlgoIds = new Set();
  let totalSubtopics = 0;

  for (const cat of DSA_TOPICS) {
    assert.ok(
      Array.isArray(cat.subtopics) && cat.subtopics.length > 0,
      `Category '${cat.slug}' has no subtopics`
    );

    for (const sub of cat.subtopics) {
      totalSubtopics++;
      assert.ok(
        !seenSubSlugs.has(sub.slug),
        `Duplicate subtopic slug '${sub.slug}' found under '${cat.slug}'`
      );
      seenSubSlugs.add(sub.slug);

      const algo = ALGORITHMS[sub.slug];
      assert.ok(
        algo,
        `Subtopic '${cat.slug}/${sub.slug}' is missing an entry in ALGORITHMS`
      );
      assert.equal(
        algo.category,
        cat.slug,
        `ALGORITHMS['${sub.slug}'].category is '${algo.category}', expected '${cat.slug}'`
      );
      assert.equal(
        algo.categoryTitle,
        cat.title,
        `ALGORITHMS['${sub.slug}'].categoryTitle is '${algo.categoryTitle}', expected '${cat.title}'`
      );
      assert.ok(
        algo.id && !seenAlgoIds.has(algo.id),
        `Duplicate or missing ALGORITHMS id '${algo.id}' for '${sub.slug}'`
      );
      seenAlgoIds.add(algo.id);

      assert.ok(
        algo.title?.trim(),
        `Lesson '${sub.slug}' is missing a title`
      );
      assert.ok(
        algo.shortDescription?.trim(),
        `Lesson '${sub.slug}' is missing shortDescription`
      );
      assert.ok(
        algo.javaImplementation?.trim(),
        `Lesson '${sub.slug}' is missing javaImplementation`
      );
      assert.ok(
        algo.timeComplexity && algo.spaceComplexity,
        `Lesson '${sub.slug}' is missing timeComplexity or spaceComplexity`
      );
      assert.ok(
        Array.isArray(algo.practiceProblems) && algo.practiceProblems.length > 0,
        `Lesson '${sub.slug}' has no practiceProblems`
      );

      for (const rel of algo.relatedAlgorithms || []) {
        if (typeof rel === "string") {
          assert.ok(
            ALGORITHMS[rel],
            `Lesson '${sub.slug}' has broken relatedAlgorithms reference '${rel}'`
          );
        }
      }
    }
  }

  assert.equal(
    totalSubtopics,
    85,
    `Expected 85 canonical subtopics, got ${totalSubtopics}`
  );
  assert.equal(
    Object.keys(ALGORITHMS).length,
    85,
    `Expected 85 ALGORITHMS entries, got ${Object.keys(ALGORITHMS).length}`
  );
});

test("Two Pointers and Sliding Window remain subtopics under Arrays", () => {
  const arraysCat = DSA_TOPICS.find((t) => t.slug === "arrays");
  assert.ok(arraysCat, "Arrays category missing");

  const arraySubSlugs = arraysCat.subtopics.map((s) => s.slug);
  assert.ok(
    arraySubSlugs.includes("two-pointers"),
    "two-pointers must be a subtopic under arrays"
  );
  assert.ok(
    arraySubSlugs.includes("sliding-window"),
    "sliding-window must be a subtopic under arrays"
  );
});

test("All lessons with hasVisualizer: true are registered in visualizerRegistry", async () => {
  const { getVisualizerConfig } = await import(
    "../lib/visualization-engine/visualizerRegistry.js"
  );
  const withViz = Object.entries(ALGORITHMS).filter(([, a]) => a.hasVisualizer);
  assert.ok(withViz.length > 0, "Expected at least one lesson with hasVisualizer");

  for (const [slug] of withViz) {
    assert.ok(
      getVisualizerConfig(slug),
      `Lesson '${slug}' has hasVisualizer=true but is not registered in visualizerRegistry.js`
    );
  }
});

test("All static internal links in app/ and components/ point to valid routes", () => {
  const validCategories = new Set(DSA_TOPICS.map((t) => t.slug));
  const validLessons = new Set(
    DSA_TOPICS.flatMap((t) => t.subtopics.map((s) => `/${t.slug}/${s.slug}`))
  );
  const staticRoutes = new Set([
    "/",
    "/explore",
    "/roadmap",
    "/practice",
    "/visualizers",
  ]);

  function walk(dir) {
    let files = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) files = files.concat(walk(full));
      else if (entry.name.endsWith(".js") || entry.name.endsWith(".jsx")) {
        files.push(full);
      }
    }
    return files;
  }

  for (const file of [...walk("app"), ...walk("components")]) {
    const src = fs.readFileSync(file, "utf8");
    for (const match of src.matchAll(/href=["'](\/[^"'#?{}]+)["']/g)) {
      const clean = match[1].replace(/\/$/, "") || "/";
      if (staticRoutes.has(clean)) continue;
      const parts = clean.slice(1).split("/");
      const isValidCategory = parts.length === 1 && validCategories.has(parts[0]);
      const isValidLesson = parts.length === 2 && validLessons.has(clean);
      assert.ok(
        isValidCategory || isValidLesson,
        `Broken static internal link '${match[1]}' in ${file}`
      );
    }
  }
});

test("Practice problems have unique IDs/titles, valid categories, and valid LeetCode links", () => {
  const validTitles = new Set(DSA_TOPICS.map((t) => t.title));
  const ids = new Set();
  const titles = new Set();

  for (const p of PRACTICE_PROBLEMS) {
    assert.ok(!ids.has(p.id), `Duplicate practice problem ID: ${p.id}`);
    ids.add(p.id);

    const normTitle = p.title.trim().toLowerCase();
    assert.ok(
      !titles.has(normTitle),
      `Duplicate practice problem title: ${p.title}`
    );
    titles.add(normTitle);

    assert.ok(
      validTitles.has(p.category),
      `Practice problem '${p.id}' (${p.title}) has invalid category '${p.category}'`
    );

    if (p.leetcodeUrl) {
      assert.ok(
        p.leetcodeUrl.startsWith("https://leetcode.com/"),
        `Practice problem '${p.id}' has invalid leetcodeUrl: ${p.leetcodeUrl}`
      );
    }
  }
});

test("CATEGORY_OVERVIEWS, EXPANDABLE_ROADMAP_TOPICS, and ROADMAP_NODES stay aligned with canonical curriculum", () => {
  const canonicalCatSlugs = new Set(DSA_TOPICS.map((t) => t.slug));
  const canonicalSubSlugs = new Set(
    DSA_TOPICS.flatMap((t) => t.subtopics.map((s) => s.slug))
  );

  for (const cat of DSA_TOPICS) {
    assert.ok(
      CATEGORY_OVERVIEWS[cat.slug],
      `CATEGORY_OVERVIEWS is missing entry for canonical category '${cat.slug}'`
    );
  }
  for (const key of Object.keys(CATEGORY_OVERVIEWS)) {
    assert.ok(
      canonicalCatSlugs.has(key),
      `CATEGORY_OVERVIEWS contains non-canonical category key '${key}'`
    );
  }

  assert.equal(
    EXPANDABLE_ROADMAP_TOPICS.length,
    18,
    `Expected 18 categories in EXPANDABLE_ROADMAP_TOPICS, got ${EXPANDABLE_ROADMAP_TOPICS.length}`
  );
  const roadmapSubCount = EXPANDABLE_ROADMAP_TOPICS.reduce(
    (sum, t) => sum + (t.subtopics?.length || 0),
    0
  );
  assert.equal(
    roadmapSubCount,
    85,
    `Expected 85 subtopics in EXPANDABLE_ROADMAP_TOPICS, got ${roadmapSubCount}`
  );

  for (const node of ROADMAP_NODES) {
    if (!node.href) continue;
    const clean = node.href.replace(/^\//, "");
    const parts = clean.split("/");
    const valid =
      (parts.length === 1 &&
        (canonicalCatSlugs.has(parts[0]) ||
          ["explore", "practice", "visualizers", "roadmap"].includes(parts[0]))) ||
      (parts.length === 2 && canonicalSubSlugs.has(parts[1]));
    assert.ok(valid, `ROADMAP_NODES '${node.id}' has invalid href '${node.href}'`);
  }
});
