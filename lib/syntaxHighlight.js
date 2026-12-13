const KEYWORDS = {
  java: new Set([
    "public", "private", "protected", "static", "final", "void", "class", "interface",
    "extends", "implements", "return", "if", "else", "for", "while", "do", "switch",
    "case", "break", "continue", "new", "import", "package", "try", "catch", "throw",
    "throws", "boolean", "int", "long", "double", "float", "char", "byte", "short",
    "true", "false", "null", "this", "super",
  ]),
  python: new Set([
    "def", "class", "return", "if", "elif", "else", "for", "while", "break",
    "continue", "pass", "import", "from", "as", "in", "not", "and", "or", "is",
    "True", "False", "None", "lambda", "with", "try", "except", "raise", "yield",
    "global", "nonlocal", "self",
  ]),
  cpp: new Set([
    "int", "long", "double", "float", "char", "bool", "void", "auto", "const",
    "static", "class", "struct", "public", "private", "protected", "return",
    "if", "else", "for", "while", "do", "switch", "case", "break", "continue",
    "new", "delete", "using", "namespace", "std", "include", "true", "false",
    "nullptr", "template", "typename", "vector", "string",
  ]),
  javascript: new Set([
    "function", "const", "let", "var", "return", "if", "else", "for", "while",
    "do", "switch", "case", "break", "continue", "new", "class", "import",
    "export", "from", "try", "catch", "throw", "true", "false", "null", "undefined",
  ]),
};

/**
 * Lightweight deterministic line tokenizer for Java, Python, C++, and JavaScript.
 * Returns `{ text, type }` segments (`comment` | `string` | `keyword` | `number` | `plain`).
 */
export function tokenizeCodeLine(line, highlightId = "java") {
  if (!line) return [];
  const kwSet = KEYWORDS[highlightId] || KEYWORDS.java;
  const commentPrefix = highlightId === "python" ? "#" : "//";
  const tokens = [];
  let i = 0;

  while (i < line.length) {
    if (line.startsWith(commentPrefix, i)) {
      tokens.push({ text: line.slice(i), type: "comment" });
      break;
    }

    const ch = line[i];
    if (ch === '"' || ch === "'") {
      let j = i + 1;
      while (j < line.length && line[j] !== ch) {
        if (line[j] === "\\") j++;
        j++;
      }
      j = Math.min(line.length, j + 1);
      tokens.push({ text: line.slice(i, j), type: "string" });
      i = j;
      continue;
    }

    if (/[A-Za-z_]/.test(ch)) {
      let j = i + 1;
      while (j < line.length && /[A-Za-z0-9_]/.test(line[j])) j++;
      const word = line.slice(i, j);
      tokens.push({ text: word, type: kwSet.has(word) ? "keyword" : "plain" });
      i = j;
      continue;
    }

    if (/[0-9]/.test(ch)) {
      let j = i + 1;
      while (j < line.length && /[0-9.]/.test(line[j])) j++;
      tokens.push({ text: line.slice(i, j), type: "number" });
      i = j;
      continue;
    }

    let j = i + 1;
    while (
      j < line.length &&
      !line.startsWith(commentPrefix, j) &&
      line[j] !== '"' &&
      line[j] !== "'" &&
      !/[A-Za-z0-9_]/.test(line[j])
    ) {
      j++;
    }
    tokens.push({ text: line.slice(i, j), type: "plain" });
    i = j;
  }

  return tokens;
}
