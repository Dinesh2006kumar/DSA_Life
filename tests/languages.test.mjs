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

test("normalizeImplementations and resolveCodeForLanguage preserve all 85 Java lessons and handle missing languages", () => {
  const lessons = Object.values(ALGORITHMS);
  assert.equal(lessons.length, 85);

  for (const lesson of lessons) {
    const resolvedJava = resolveCodeForLanguage(lesson, "java");
    assert.equal(resolvedJava.isAvailable, true, `Java missing for ${lesson.slug}`);
    assert.equal(resolvedJava.code, lesson.javaImplementation);

    const resolvedPython = resolveCodeForLanguage(lesson, "python");
    assert.equal(typeof resolvedPython.code, "string");
    assert.equal(resolvedPython.language.id, "python");
  }

  const custom = normalizeImplementations({
    implementations: {
      java: "class A {}",
      python: "def solve(): pass",
    },
  });
  assert.equal(custom.java, "class A {}");
  assert.equal(custom.python, "def solve(): pass");
  assert.equal(custom.cpp, "");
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
