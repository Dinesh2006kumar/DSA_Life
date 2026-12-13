import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
  isSupportedLanguage,
  getLanguageConfig,
  normalizeImplementations,
  resolveCodeForLanguage,
} from "../lib/languages.js";
import { tokenizeCodeLine } from "../lib/syntaxHighlight.js";
import { ALGORITHMS } from "../data/algorithms.js";

test("Language configuration defines java, python, and cpp with Java as default", () => {
  assert.equal(DEFAULT_LANGUAGE, "java");
  assert.deepEqual(
    SUPPORTED_LANGUAGES.map((l) => l.id),
    ["java", "python", "cpp"]
  );
  assert.equal(isSupportedLanguage("python"), true);
  assert.equal(isSupportedLanguage("ruby"), false);
  assert.equal(getLanguageConfig("cpp").highlightId, "cpp");
  assert.equal(getLanguageConfig("unknown").id, "java");
});

test("All 85 lessons have complete Java, Python, and C++ implementations without Java fallback", () => {
  const lessons = Object.values(ALGORITHMS);
  assert.equal(lessons.length, 85);

  for (const lesson of lessons) {
    for (const lang of ["java", "python", "cpp"]) {
      const resolved = resolveCodeForLanguage(lesson, lang);
      assert.equal(resolved.isAvailable, true, `${lang} missing for ${lesson.slug}`);
      assert.ok(resolved.code.trim().length > 20, `${lang} code too short for ${lesson.slug}`);
      assert.equal(resolved.language.id, lang);
    }

    assert.equal(lesson.implementations.java, lesson.javaImplementation);
    assert.notEqual(
      lesson.implementations.python,
      lesson.implementations.java,
      `Python fell back to Java for ${lesson.slug}`
    );
    assert.notEqual(
      lesson.implementations.cpp,
      lesson.implementations.java,
      `C++ fell back to Java for ${lesson.slug}`
    );
  }

  const partial = {
    implementations: {
      java: "class A {}",
      python: "def solve(): pass",
    },
  };
  const custom = normalizeImplementations(partial);
  assert.equal(custom.java, "class A {}");
  assert.equal(custom.python, "def solve(): pass");
  assert.equal(custom.cpp, "");

  const missingCpp = resolveCodeForLanguage(partial, "cpp");
  assert.equal(missingCpp.isAvailable, false);
  assert.equal(missingCpp.code, "");
  assert.equal(missingCpp.language.id, "cpp");
});

test("tokenizeCodeLine highlights Java, Python, and C++ syntax deterministically", () => {
  const javaTokens = tokenizeCodeLine('public int sum = 0; // init', "java");
  assert.equal(javaTokens[0].type, "keyword");
  assert.equal(javaTokens[javaTokens.length - 1].type, "comment");

  const pyTokens = tokenizeCodeLine('def search(arr): # python', "python");
  assert.equal(pyTokens[0].type, "keyword");
  assert.equal(pyTokens[pyTokens.length - 1].type, "comment");

  const cppTokens = tokenizeCodeLine('vector<int> v; // cpp', "cpp");
  assert.equal(cppTokens[0].type, "keyword");
  assert.equal(cppTokens[cppTokens.length - 1].type, "comment");
});

test("Manual DSA lessons do not replace core algorithms/structures with built-in libraries", () => {
  const manualSortingSlugs = [
    "bubble-sort",
    "selection-sort",
    "insertion-sort",
    "merge-sort",
    "quick-sort",
    "heap-sort",
  ];
  for (const slug of manualSortingSlugs) {
    const { java, python, cpp } = ALGORITHMS[slug].implementations;
    assert.ok(!java.includes("Arrays.sort") && !java.includes("Collections.sort"), `${slug} Java used built-in sort`);
    assert.ok(!python.includes("sorted(") && !python.includes(".sort("), `${slug} Python used built-in sort`);
    assert.ok(!cpp.includes("std::sort") && !cpp.includes("sort("), `${slug} C++ used built-in sort`);
  }

  const manualDataStructureSlugs = [
    "singly-linked-list",
    "doubly-linked-list",
    "circular-linked-list",
    "stack-implementation",
    "queue-implementation",
    "circular-queue",
    "heap-basics",
    "hash-tables",
    "collision-handling",
    "binary-search-tree",
    "avl-trees",
    "trie-implementation",
  ];
  for (const slug of manualDataStructureSlugs) {
    const { python, cpp } = ALGORITHMS[slug].implementations;
    assert.ok(
      !python.includes("from collections import deque") &&
        !python.includes("import heapq") &&
        !python.includes("from queue import"),
      `${slug} Python used built-in container`
    );
    assert.ok(
      !cpp.includes("<queue>") && !cpp.includes("<stack>") && !cpp.includes("<deque>"),
      `${slug} C++ used built-in STL container`
    );
  }

  // Queue lesson must manually implement Node + LinkedQueue across all 3 languages
  const queueImpl = ALGORITHMS["queue-implementation"].implementations;
  for (const [lang, code] of Object.entries(queueImpl)) {
    assert.ok(code.includes("LinkedQueue"), `queue-implementation ${lang} missing LinkedQueue`);
    assert.ok(code.includes("Node"), `queue-implementation ${lang} missing Node`);
    assert.ok(code.includes("enqueue"), `queue-implementation ${lang} missing enqueue`);
    assert.ok(code.includes("dequeue"), `queue-implementation ${lang} missing dequeue`);
    assert.ok(code.includes("peek"), `queue-implementation ${lang} missing peek`);
    assert.ok(code.includes("isEmpty") || code.includes("is_empty"), `queue-implementation ${lang} missing isEmpty`);
  }

  // LIS should implement manual binary search without bisect / lower_bound
  const lis = ALGORITHMS["longest-increasing-subsequence"].implementations;
  assert.ok(!lis.python.includes("bisect"), "LIS Python should use manual binary search");
  assert.ok(!lis.cpp.includes("lower_bound"), "LIS C++ should use manual binary search");

  // Word Search Trie should implement autocomplete in all 3 languages
  const wst = ALGORITHMS["word-search-trie"].implementations;
  assert.ok(wst.java.includes("autocomplete"), "word-search-trie Java missing autocomplete");
  assert.ok(wst.python.includes("autocomplete"), "word-search-trie Python missing autocomplete");
  assert.ok(wst.cpp.includes("autocomplete"), "word-search-trie C++ missing autocomplete");
});
