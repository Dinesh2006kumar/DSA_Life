# DSA LearnIt — Interactive Data Structures & Algorithms Learning Platform

**DSA LearnIt** is an interactive, zero-backend educational platform built with Next.js 14 (App Router) to help students and interview candidates master Data Structures and Algorithms through step-by-step visualizations, structured explanations, complexity analysis, and Java implementations.

---

## Key Features

- **18 Canonical DSA Categories & 85 Dedicated Lessons:** Structured progression from DSA Foundations, Arrays (including Two Pointers & Sliding Window), Searching, and Sorting through Trees, Heaps, Tries, Graphs, Backtracking, Greedy Algorithms, Dynamic Programming, and Bit Manipulation.
- **Interactive Algorithm Visualizers:** Browser-executed step-by-step visualization engine (`lib/visualization-engine/`) with Play, Pause, Resume, Step Forward/Backward, Reset, Speed controls (`0.5x`–`2x`), timeline scrubber, and custom input validation.
- **Java-First Implementations:** Every lesson includes Java code, sample input/output, dry-run steps, time/space complexity breakdowns, edge cases, common mistakes, and curated practice problems.
- **Expandable Learning Roadmap:** Interactive curriculum tree and dependency view with browser-persisted progress (`localStorage`).
- **Practice Problem Bank:** Filterable by topic, difficulty (`Easy`, `Medium`, `Hard`), and search query with progressive hints and solutions.
- **Zero Backend Required:** All content is stored locally in JavaScript modules; bookmarks, theme preference, and roadmap progress persist in `localStorage`.

---

## Technology Stack

- **Framework:** Next.js `14.2.18` (App Router, SSG + Server Metadata)
- **UI:** React `18.3.1`, Tailwind CSS `3.4.15`, Framer Motion `11.11.17`, Lucide React `0.460.0`
- **Testing:** Node.js built-in test runner (`node --test`)

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Development & Production Commands

```bash
# Start development server at http://localhost:3000
npm run dev

# Run automated curriculum & route integrity tests
npm test

# Run Next.js ESLint checks
npm run lint

# Build production bundle (SSG for all 18 categories & 85 lessons)
npm run build

# Start production server after build
npm start
```

### 3. Automated Test Suite

Run all unit & integration tests with Node's built-in test runner (`node --test`):

```bash
npm test
```

| Test File | Coverage |
| :--- | :--- |
| `tests/curriculum.test.mjs` | Validates all `18` canonical categories, `85` unique lessons, `CATEGORY_OVERVIEWS`, `EXPANDABLE_ROADMAP_TOPICS`, `ROADMAP_NODES`, `relatedAlgorithms`, `hasVisualizer` registry, practice links, and static internal links. |
| `tests/visualizers.test.mjs` | Validates sorting, searching, DS, tree, graph (`bfs`/`dfs`/`dijkstra`), DP, extended generators, and `VISUALIZER_REGISTRY` fallback behavior. |
| `tests/storage.test.mjs` | Validates SSR safety, corrupted JSON, duplicate/invalid bookmarks, progress toggling, cross-component sync, and `QuotaExceededError` handling. |
| `tests/interactions.test.mjs` | Validates global search, combined practice filters, lesson helper fallbacks/navigation, and visualizer array input parsing. |

To extend the test suite, add a `*.test.mjs` file under `tests/` using `node:test` and `node:assert/strict` — `npm test` picks it up automatically.

---

## Project Folder Structure

```text
app/
  layout.js                 # Root layout & global OpenGraph/SEO metadata
  page.js                   # Homepage (18-category grid & topic search)
  not-found.js              # Custom 404 page
  error.js                  # Global error boundary
  sitemap.js / robots.js    # Dynamic sitemap.xml & robots.txt
  explore/page.js           # Full curriculum explorer
  roadmap/page.js           # Expandable learning roadmap
  practice/page.js          # Filterable practice problems
  visualizers/page.js       # Visualizer hub page
  [category]/page.js        # SSG category overview pages (18 routes)
  [category]/[slug]/page.js # SSG lesson pages with generateMetadata (85 routes)
components/
  code/                     # CodeBlock component
  layout/                   # AppWrapper, Footer
  navigation/               # Navbar, Sidebar, GlobalSearchModal, BookmarksDrawer
  roadmap/                  # ExpandableRoadmapTree, RoadmapGraph, drawers & modals
  topics/                   # LessonDetailClient, LessonPracticeSection, CategoryOverviewDetails
  visualizers/              # AlgorithmVisualizerHub, VisualizerShell, data-structure renderers
data/
  topics.js                 # Canonical 18 categories & 85 subtopic definitions (DSA_TOPICS)
  algorithms.js             # Lesson registry (ALGORITHMS) aggregating data/implementations/*
  implementations/          # Java implementations & lesson content grouped by category
  categoryOverviews.js      # Rich overview content for each of the 18 categories
  practiceProblems.js       # Curated practice problems
hooks/
  usePlayback.js            # Animation playback & timer hook
lib/
  visualization-engine/     # Pure step generators (array, DS, and extended algorithms)
tests/
  curriculum.test.mjs       # Automated curriculum, link, and visualizer mapping tests
```

---

## Curriculum Data Structure

`data/topics.js` exports `DSA_TOPICS`, the single source of truth for:
- Category metadata (`id`, `number`, `title`, `slug`, `description`, `icon`, `difficulty`, `estimatedHours`)
- Ordered `subtopics` (`id`, `title`, `slug`, `difficulty`)

`data/algorithms.js` exports `ALGORITHMS`, keyed by `subtopic.slug`, combining metadata and implementation content from `data/implementations/*.js`. Each lesson entry includes `category`, `title`, `shortDescription`, `javaImplementation`, `timeComplexity`, `spaceComplexity`, `hasVisualizer`, and supporting educational sections.

### Adding a New Category, Subtopic, or Lesson

1. **Add or update the category/subtopic** in `data/topics.js` (`DSA_TOPICS`), ensuring a unique `slug` and `id`.
2. **Add the lesson content & Java implementation** in the corresponding `data/implementations/*.js` file and export/register it in `data/algorithms.js` under the exact `subtopic.slug` key with matching `category`.
3. **(Optional) Add a category overview** in `data/categoryOverviews.js` if adding a new category.
4. **(Optional) Add a visualizer** in `lib/visualization-engine/` and map its slug in `components/visualizers/AlgorithmVisualizerHub.jsx` if `hasVisualizer: true`.
5. **Verify integrity and build:**

```bash
npm test
npm run build
```

---

## Deploying to Vercel

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in the [Vercel Dashboard](https://vercel.com/new).
3. Keep the default Next.js framework preset (`Build Command: npm run build`, `Output Directory: .next`).
4. No environment variables or database connections are required.
5. Deploy — Vercel will statically pre-render all category and lesson routes.
