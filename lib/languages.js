export const DEFAULT_LANGUAGE = "java";

export const SUPPORTED_LANGUAGES = [
  {
    id: "java",
    name: "Java",
    shortName: "Java",
    highlightId: "java",
    fileExtension: "java",
    order: 1,
  },
  {
    id: "python",
    name: "Python",
    shortName: "Python",
    highlightId: "python",
    fileExtension: "py",
    order: 2,
  },
  {
    id: "cpp",
    name: "C++",
    shortName: "C++",
    highlightId: "cpp",
    fileExtension: "cpp",
    order: 3,
  },
];

const LANGUAGE_MAP = new Map(SUPPORTED_LANGUAGES.map((l) => [l.id, l]));

export function isSupportedLanguage(langId) {
  return typeof langId === "string" && LANGUAGE_MAP.has(langId);
}

export function getLanguageConfig(langId) {
  return LANGUAGE_MAP.get(langId) || LANGUAGE_MAP.get(DEFAULT_LANGUAGE);
}

/**
 * Normalizes legacy and multi-language code fields into `{ java, python, cpp }`.
 */
export function normalizeImplementations(entry) {
  if (!entry || typeof entry !== "object") {
    return { java: "", python: "", cpp: "" };
  }

  const impl = entry.implementations && typeof entry.implementations === "object"
    ? entry.implementations
    : {};

  const javaCode =
    typeof impl.java === "string" && impl.java.trim()
      ? impl.java
      : typeof entry.javaImplementation === "string"
      ? entry.javaImplementation
      : typeof entry.javaSolution === "string"
      ? entry.javaSolution
      : "";

  const pythonCode =
    typeof impl.python === "string" && impl.python.trim()
      ? impl.python
      : typeof entry.pythonImplementation === "string"
      ? entry.pythonImplementation
      : typeof entry.pythonSolution === "string"
      ? entry.pythonSolution
      : "";

  const cppCode =
    typeof impl.cpp === "string" && impl.cpp.trim()
      ? impl.cpp
      : typeof entry.cppImplementation === "string"
      ? entry.cppImplementation
      : typeof entry.cppSolution === "string"
      ? entry.cppSolution
      : "";

  return {
    java: javaCode,
    python: pythonCode,
    cpp: cppCode,
  };
}

export function resolveCodeForLanguage(entry, langId = DEFAULT_LANGUAGE) {
  const config = getLanguageConfig(langId);
  const implementations = normalizeImplementations(entry);
  const code = implementations[config.id] || "";

  return {
    language: config,
    code,
    isAvailable: code.trim().length > 0,
    implementations,
  };
}
