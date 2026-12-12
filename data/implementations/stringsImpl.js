// Java Implementations and Complete Content for Strings Module

export const STRINGS_IMPLEMENTATIONS = {
  "string-traversal": {
    id: "string-traversal",
    title: "String Traversal, Manipulation & Immutability",
    category: "strings",
    categoryTitle: "Strings",
    subcategory: "Strings",
    slug: "string-traversal",
    difficulty: "Easy",
    hasVisualizer: false,
    shortDescription: "Understanding Java String immutability, StringBuilder mutable heap buffers, two-pointer character manipulation, and linear traversal.",
    problemStatement: "Given a character string `s`, reverse the string in-place using a mutable char array or StringBuilder, and count vowels and consonants in a single pass without creating O(n^2) immutable String copies.",
    realWorldApplication: "Sanitizing user form inputs, parsing HTTP request headers, tokenizing source code in language compilers.",
    prerequisites: ["Java String pool", "char primitive", "StringBuilder"],
    stepByStepExplanation: [
      "In Java, String objects are immutable; repeated concatenation (+) creates new heap objects in O(n^2) time.",
      "Convert to `char[]` or use `StringBuilder` for O(1) mutations.",
      "Use two pointers (left = 0, right = length - 1) to swap characters inward.",
      "Traverse characters sequentially using `charAt()` or `toCharArray()`."
    ],
    pseudocode: `function reverseString(s):
    chars = s.toCharArray()
    left = 0, right = chars.length - 1
    while left < right:
        swap(chars[left], chars[right])
        left++, right--
    return new String(chars)`,
    javaImplementation: `public class StringTraversalAndReversal {
    // 1. In-place character reversal using two pointers
    public static void reverseString(char[] s) {
        if (s == null || s.length <= 1) return;
        int left = 0;
        int right = s.length - 1;

        while (left < right) {
            char temp = s[left];
            s[left] = s[right];
            s[right] = temp;
            left++;
            right--;
        }
    }

    // 2. Efficient single-pass traversal: count vowels & consonants
    public static int[] countVowelsAndConsonants(String str) {
        int vowels = 0;
        int consonants = 0;

        for (int i = 0; i < str.length(); i++) {
            char ch = Character.toLowerCase(str.charAt(i));
            if (ch >= 'a' && ch <= 'z') {
                if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') {
                    vowels++;
                } else {
                    consonants++;
                }
            }
        }
        return new int[]{vowels, consonants};
    }

    public static void main(String[] args) {
        char[] s = {'h', 'e', 'l', 'l', 'o'};
        System.out.println("Original Chars: " + java.util.Arrays.toString(s));
        reverseString(s);
        System.out.println("Reversed Chars: " + java.util.Arrays.toString(s));

        String sentence = "DSA Explorer Platform";
        int[] counts = countVowelsAndConsonants(sentence);
        System.out.println("Sentence: \\\"" + sentence + "\\\"");
        System.out.println("Vowels: " + counts[0] + " | Consonants: " + counts[1]);
    }
}`,
    sampleInput: "s = ['h', 'e', 'l', 'l', 'o']; sentence = 'DSA Explorer Platform'",
    expectedOutput: "Original Chars: [h, e, l, l, o]\nReversed Chars: [o, l, l, e, h]\nSentence: \"DSA Explorer Platform\"\nVowels: 6 | Consonants: 13",
    codeExplanation: "1. `reverseString` modifies the primitive `char[]` in O(1) space.\n2. Avoids `String s += ch` in loops which incurs O(n^2) garbage collection overhead.\n3. `countVowelsAndConsonants` scans with `charAt()` in single pass O(n).",
    timeComplexity: {
      best: "O(n) - Single pass over string length.",
      average: "O(n) - Linear traversal.",
      worst: "O(n) - Linear traversal.",
      note: "Optimal linear time."
    },
    spaceComplexity: {
      value: "O(1) auxiliary",
      note: "Mutates char array in place."
    },
    advantages: [
      "Zero extra memory allocations.",
      "Prevents memory leaks in string-heavy loops."
    ],
    limitations: [
      "Requires converting Java String to char[] if mutation is required."
    ],
    edgeCases: [
      "Empty string or single character.",
      "Strings containing Unicode surrogate pairs or special symbols."
    ],
    practiceProblems: [
      { title: "344. Reverse String", difficulty: "Easy", link: "https://leetcode.com/problems/reverse-string/" },
      { title: "557. Reverse Words in a String III", difficulty: "Easy", link: "https://leetcode.com/problems/reverse-words-in-a-string-iii/" }
    ]
  },

  "palindrome-checking": {
    id: "palindrome-checking",
    title: "Palindrome Checking (Valid Palindrome)",
    category: "strings",
    categoryTitle: "Strings",
    subcategory: "Strings",
    slug: "palindrome-checking",
    difficulty: "Easy",
    hasVisualizer: true,
    shortDescription: "Validating whether a character sequence reads the same backwards as forwards using two converging pointers, filtering non-alphanumeric characters.",
    problemStatement: "A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Return true if `s` is a palindrome, or false otherwise.",
    realWorldApplication: "DNA sequence palindromic restriction site identification in bioinformatics, input validation, cryptographic hashing checks.",
    prerequisites: ["Two Pointers", "Character ASCII checks"],
    stepByStepExplanation: [
      "Place left pointer at 0 and right pointer at s.length() - 1.",
      "While left < right:",
      "Skip non-alphanumeric characters on the left (left++).",
      "Skip non-alphanumeric characters on the right (right--).",
      "Compare `toLowerCase(charAt(left))` with `toLowerCase(charAt(right))`.",
      "If characters mismatch, return false.",
      "If pointers meet, return true."
    ],
    pseudocode: `function isPalindrome(s):
    left = 0, right = s.length - 1
    while left < right:
        while left < right and not isAlphaNumeric(s[left]): left++
        while left < right and not isAlphaNumeric(s[right]): right--
        if toLower(s[left]) != toLower(s[right]):
            return false
        left++, right--
    return true`,
    javaImplementation: `public class ValidPalindrome {
    public static boolean isPalindrome(String s) {
        if (s == null) return false;

        int left = 0;
        int right = s.length() - 1;

        while (left < right) {
            // Skip non-alphanumeric characters from left
            while (left < right && !Character.isLetterOrDigit(s.charAt(left))) {
                left++;
            }
            // Skip non-alphanumeric characters from right
            while (left < right && !Character.isLetterOrDigit(s.charAt(right))) {
                right--;
            }

            // Compare case-insensitively
            char leftChar = Character.toLowerCase(s.charAt(left));
            char rightChar = Character.toLowerCase(s.charAt(right));

            if (leftChar != rightChar) {
                return false;
            }

            left++;
            right--;
        }

        return true;
    }

    public static void main(String[] args) {
        String test1 = "A man, a plan, a canal: Panama";
        String test2 = "race a car";

        System.out.println("\\\"" + test1 + "\\\" -> " + isPalindrome(test1)); // true
        System.out.println("\\\"" + test2 + "\\\" -> " + isPalindrome(test2)); // false
    }
}`,
    sampleInput: "s = 'A man, a plan, a canal: Panama'",
    expectedOutput: "\"A man, a plan, a canal: Panama\" -> true\n\"race a car\" -> false",
    codeExplanation: "1. Uses two pointers moving toward the center, skipping spaces and punctuation on-the-fly.\n2. Performs zero string regex replacement or new string allocations, maintaining strictly O(1) auxiliary memory.\n3. Early exit on first character mismatch.",
    timeComplexity: {
      best: "O(1) - Mismatch on outermost alphanumeric pair.",
      average: "O(n) - At most n character comparisons.",
      worst: "O(n) - Traverses full string length.",
      note: "Strictly linear time."
    },
    spaceComplexity: {
      value: "O(1)",
      note: "Zero temporary strings or heap buffers allocated."
    },
    advantages: [
      "In-place validation without regex compilation overhead.",
      "Handles mixed casing and punctuation seamlessly."
    ],
    limitations: [
      "Only applies to symmetric sequence validation."
    ],
    edgeCases: [
      "Empty string or string with only spaces/punctuation: returns true.",
      "Single alphanumeric character: returns true."
    ],
    practiceProblems: [
      { title: "125. Valid Palindrome", difficulty: "Easy", link: "https://leetcode.com/problems/valid-palindrome/" },
      { title: "680. Valid Palindrome II", difficulty: "Easy", link: "https://leetcode.com/problems/valid-palindrome-ii/" }
    ]
  },

  "anagram-checking": {
    id: "anagram-checking",
    title: "Anagram Checking (Valid Anagram)",
    category: "strings",
    categoryTitle: "Strings",
    subcategory: "Strings",
    slug: "anagram-checking",
    difficulty: "Easy",
    hasVisualizer: false,
    shortDescription: "Determining whether two strings contain identical character frequency distributions using fixed-size frequency bucket arrays.",
    problemStatement: "Given two strings `s` and `t`, return true if `t` is an anagram of `s`, and false otherwise. An anagram is a word formed by rearranging the letters of another word, using all original letters exactly once.",
    realWorldApplication: "Dictionary search puzzles, plagiarism and duplicate content detection, word game anagram solvers.",
    prerequisites: ["ASCII character arithmetic", "Frequency counting"],
    stepByStepExplanation: [
      "If lengths differ, s and t cannot be anagrams (return false).",
      "Initialize an integer array of size 26 for English lowercase letters.",
      "Iterate through strings: increment frequency for s[i] and decrement frequency for t[i].",
      "Check if all 26 frequency counts return to 0.",
      "If any count is non-zero, return false; otherwise return true."
    ],
    pseudocode: `function isAnagram(s, t):
    if s.length != t.length: return false
    counts = array of size 26
    for i from 0 to s.length - 1:
        counts[s[i] - 'a']++
        counts[t[i] - 'a']--
    for c in counts:
        if c != 0: return false
    return true`,
    javaImplementation: `public class ValidAnagram {
    public static boolean isAnagram(String s, String t) {
        if (s == null || t == null) return false;
        if (s.length() != t.length()) return false;

        // Fixed-size frequency bucket for 26 lowercase English letters
        int[] freq = new int[26];

        for (int i = 0; i < s.length(); i++) {
            freq[s.charAt(i) - 'a']++;
            freq[t.charAt(i) - 'a']--;
        }

        // Verify balance
        for (int count : freq) {
            if (count != 0) {
                return false;
            }
        }

        return true;
    }

    public static void main(String[] args) {
        String s1 = "anagram", t1 = "nagaram";
        String s2 = "rat", t2 = "car";

        System.out.println("isAnagram(\\\"" + s1 + "\\\", \\\"" + t1 + "\\\"): " + isAnagram(s1, t1)); // true
        System.out.println("isAnagram(\\\"" + s2 + "\\\", \\\"" + t2 + "\\\"): " + isAnagram(s2, t2)); // false
    }
}`,
    sampleInput: "s = 'anagram', t = 'nagaram'",
    expectedOutput: "isAnagram(\"anagram\", \"nagaram\"): true\nisAnagram(\"rat\", \"car\"): false",
    codeExplanation: "1. Uses a 26-element array `freq` where index `ch - 'a'` directly maps letters 'a' through 'z' to indices 0 through 25.\n2. In a single loop, increments for `s` and decrements for `t`.\n3. Requires strictly O(1) auxiliary space because the bucket size 26 is independent of string length n.",
    timeComplexity: {
      best: "O(1) - When string lengths differ.",
      average: "O(n) - Single pass through both strings.",
      worst: "O(n) - Linear pass.",
      note: "Vastly faster than O(n log n) sorting."
    },
    spaceComplexity: {
      value: "O(1)",
      note: "Constant space: fixed 26 integers on stack."
    },
    advantages: [
      "Optimal O(n) runtime and O(1) space.",
      "Avoids heavy HashMap boxing and unboxing overhead."
    ],
    limitations: [
      "Fixed 26-size bucket only supports standard lowercase ASCII; Unicode requires a HashMap."
    ],
    edgeCases: [
      "Strings of different lengths return false immediately.",
      "Identical strings return true."
    ],
    practiceProblems: [
      { title: "242. Valid Anagram", difficulty: "Easy", link: "https://leetcode.com/problems/valid-anagram/" },
      { title: "49. Group Anagrams", difficulty: "Medium", link: "https://leetcode.com/problems/group-anagrams/" }
    ]
  },

  "kmp-algorithm": {
    id: "kmp-algorithm",
    title: "KMP Pattern Matching Algorithm & LPS Array",
    category: "strings",
    categoryTitle: "Strings",
    subcategory: "Strings",
    slug: "kmp-algorithm",
    difficulty: "Hard",
    hasVisualizer: true,
    shortDescription: "Knuth-Morris-Pratt linear O(n + m) pattern searching algorithm using the Longest Proper Prefix which is also Suffix (LPS) table to prevent text pointer backtracking.",
    problemStatement: "Given a text string `text` and a pattern string `pattern`, find the first occurrence of `pattern` in `text`, returning its 0-based starting index, or -1 if not found.",
    realWorldApplication: "Intrusion detection systems scanning network packet payloads, DNA genomic sequence search, text editor Ctrl+F implementations.",
    prerequisites: ["String indexing", "Prefixes and Suffixes"],
    stepByStepExplanation: [
      "1. Preprocess pattern to construct LPS array: lps[i] stores the length of the longest proper prefix of pattern[0...i] that is also a suffix of pattern[0...i].",
      "2. Iterate through text with index i and pattern with index j.",
      "3. If text[i] == pattern[j], advance both pointers i++ and j++.",
      "4. If j == pattern.length, pattern found at i - j.",
      "5. On mismatch: if j > 0, fallback j = lps[j - 1] (no text backtracking!); else i++."
    ],
    pseudocode: `function computeLPS(pattern):
    lps[0] = 0, len = 0, i = 1
    while i < pattern.length:
        if pattern[i] == pattern[len]:
            len++, lps[i] = len, i++
        else:
            if len != 0: len = lps[len - 1]
            else: lps[i] = 0, i++
    return lps`,
    javaImplementation: `public class KMPStringMatching {
    public static int strStr(String text, String pattern) {
        if (pattern == null || pattern.isEmpty()) return 0;
        if (text == null || text.length() < pattern.length()) return -1;

        int[] lps = computeLPS(pattern);
        int i = 0; // Text pointer (NEVER backtracks)
        int j = 0; // Pattern pointer

        while (i < text.length()) {
            if (text.charAt(i) == pattern.charAt(j)) {
                i++;
                j++;
            }

            if (j == pattern.length()) {
                return i - j; // Match found at starting index
            } else if (i < text.length() && text.charAt(i) != pattern.charAt(j)) {
                // Mismatch after j matches
                if (j != 0) {
                    j = lps[j - 1]; // Skip known matching prefix
                } else {
                    i++;
                }
            }
        }
        return -1; // Not found
    }

    private static int[] computeLPS(String pattern) {
        int m = pattern.length();
        int[] lps = new int[m];
        int len = 0; // Length of previous longest prefix suffix
        int i = 1;

        while (i < m) {
            if (pattern.charAt(i) == pattern.charAt(len)) {
                len++;
                lps[i] = len;
                i++;
            } else {
                if (len != 0) {
                    len = lps[len - 1]; // Fall back without incrementing i
                } else {
                    lps[i] = 0;
                    i++;
                }
            }
        }
        return lps;
    }

    public static void main(String[] args) {
        String text = "ABABDABACDABABCABAB";
        String pattern = "ABABCABAB";

        int index = strStr(text, pattern);
        System.out.println("Text:    \\\"" + text + "\\\"");
        System.out.println("Pattern: \\\"" + pattern + "\\\"");
        System.out.println("Match found at index: " + index);
    }
}`,
    sampleInput: "text = 'ABABDABACDABABCABAB', pattern = 'ABABCABAB'",
    expectedOutput: "Text:    \"ABABDABACDABABCABAB\"\nPattern: \"ABABCABAB\"\nMatch found at index: 10",
    codeExplanation: "1. `computeLPS` builds the prefix lookup table in O(m) time.\n2. When a mismatch occurs at `j`, KMP knows that characters `pattern[0...j-1]` already matched. The LPS array tells the largest suffix that is also a prefix, allowing `j` to fall back without ever rewinding pointer `i` in the text.\n3. Guarantees linear O(n + m) time where naive search takes O(n * m).",
    timeComplexity: {
      best: "O(m) - Match at beginning.",
      average: "O(n + m) - Linear in text and pattern length.",
      worst: "O(n + m) - Guaranteed linear bound.",
      note: "Preprocessing takes O(m); matching takes O(n)."
    },
    spaceComplexity: {
      value: "O(m)",
      note: "LPS array memory proportional to pattern length."
    },
    advantages: [
      "Pointer `i` never backtracks, making KMP ideal for unseekable streaming text inputs.",
      "Strict linear bound O(n + m)."
    ],
    limitations: [
      "More complex to understand and implement than brute force.",
      "Requires O(m) preprocessing memory."
    ],
    edgeCases: [
      "Pattern is empty string (returns 0).",
      "Pattern longer than text (returns -1).",
      "Repeated characters like 'AAAAAB'."
    ],
    practiceProblems: [
      { title: "28. Find the Index of the First Occurrence in a String", difficulty: "Easy", link: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/" },
      { title: "214. Shortest Palindrome", difficulty: "Hard", link: "https://leetcode.com/problems/shortest-palindrome/" }
    ]
  },

  "rabin-karp": {
    id: "rabin-karp",
    title: "Rabin-Karp Rolling Hash Algorithm",
    category: "strings",
    categoryTitle: "Strings",
    subcategory: "Strings",
    slug: "rabin-karp",
    difficulty: "Medium",
    hasVisualizer: false,
    shortDescription: "String searching algorithm using polynomial rolling hashes to compare pattern matches in average O(n + m) time, ideal for multiple pattern searches.",
    problemStatement: "Implement the Rabin-Karp pattern matching algorithm using rolling hash with modulo arithmetic to prevent integer overflow.",
    realWorldApplication: "Plagiarism detection scanning documents against millions of essays simultaneously, multiple pattern bioinformatics searches.",
    prerequisites: ["Hash functions", "Modulo arithmetic"],
    stepByStepExplanation: [
      "Compute initial polynomial hash of pattern and first window of text.",
      "Slide window one character right: remove leftmost character contribution and add new incoming character in O(1) time.",
      "If text window hash matches pattern hash, perform full character verification to resolve spurious collisions.",
      "Repeat until match found or text exhausted."
    ],
    pseudocode: `function rabinKarp(text, pattern):
    pHash = hash(pattern)
    wHash = hash(text[0...m-1])
    for i from 0 to n - m:
        if pHash == wHash and text[i...i+m-1] == pattern:
            return i
        wHash = rollHash(wHash, text[i], text[i + m])
    return -1`,
    javaImplementation: `public class RabinKarpSearch {
    private static final int BASE = 256;
    private static final int PRIME = 101; // Prime for modulo compression

    public static int search(String text, String pattern) {
        int n = text.length();
        int m = pattern.length();
        if (m > n) return -1;

        int pHash = 0; // Pattern hash
        int tHash = 0; // Current text window hash
        int h = 1;     // Value of BASE^(m-1) % PRIME

        for (int i = 0; i < m - 1; i++) {
            h = (h * BASE) % PRIME;
        }

        // 1. Calculate initial hash for pattern and first window
        for (int i = 0; i < m; i++) {
            pHash = (BASE * pHash + pattern.charAt(i)) % PRIME;
            tHash = (BASE * tHash + text.charAt(i)) % PRIME;
        }

        // 2. Slide window across text
        for (int i = 0; i <= n - m; i++) {
            // Check hash match
            if (pHash == tHash) {
                // Confirm actual characters match to resolve hash collision
                boolean match = true;
                for (int j = 0; j < m; j++) {
                    if (text.charAt(i + j) != pattern.charAt(j)) {
                        match = false;
                        break;
                    }
                }
                if (match) return i; // Found!
            }

            // Calculate rolling hash for next window
            if (i < n - m) {
                tHash = (BASE * (tHash - text.charAt(i) * h) + text.charAt(i + m)) % PRIME;
                if (tHash < 0) {
                    tHash += PRIME; // Keep hash positive
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        String text = "GEEKS FOR GEEKS";
        String pattern = "GEEK";
        int idx = search(text, pattern);
        System.out.println("Pattern found at index: " + idx);
    }
}`,
    sampleInput: "text = 'GEEKS FOR GEEKS', pattern = 'GEEK'",
    expectedOutput: "Pattern found at index: 0",
    codeExplanation: "1. Computes rolling hash in O(1) using `(BASE * (oldHash - outgoing * h) + incoming) % PRIME`.\n2. Verifies actual characters only when hash values match, eliminating false positives caused by modulo collisions.\n3. Easily extends to 2D matrix pattern matching.",
    timeComplexity: {
      best: "O(n + m) - Average case with minimal collisions.",
      average: "O(n + m) - Linear rolling scan.",
      worst: "O(n * m) - Pathological hash collisions on every window.",
      note: "Average runtime is linear O(n + m)."
    },
    spaceComplexity: {
      value: "O(1)",
      note: "Constant auxiliary memory."
    },
    advantages: [
      "Easily generalizes to searching for multiple patterns of length m in a single pass.",
      "Applicable to 2D grid pattern matching."
    ],
    limitations: [
      "Worst-case O(n * m) if poor hash function creates excessive collisions."
    ],
    edgeCases: [
      "Negative modulo results require `+ PRIME`.",
      "Pattern longer than text."
    ],
    practiceProblems: [
      { title: "28. Find the Index of the First Occurrence in a String", difficulty: "Easy", link: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/" },
      { title: "187. Repeated DNA Sequences", difficulty: "Medium", link: "https://leetcode.com/problems/repeated-dna-sequences/" }
    ]
  },

  "longest-common-prefix": {
    id: "longest-common-prefix",
    title: "Longest Common Prefix",
    category: "strings",
    categoryTitle: "Strings",
    subcategory: "Strings",
    slug: "longest-common-prefix",
    difficulty: "Easy",
    hasVisualizer: false,
    shortDescription: "Finding the longest starting character substring shared across an array of strings using horizontal scanning, vertical scanning, or sorting.",
    problemStatement: "Write a function to find the longest common prefix string amongst an array of strings. If there is no common prefix, return an empty string \"\".",
    realWorldApplication: "URL router prefix tree lookups, autocomplete trie node compression, DNS hostname routing.",
    prerequisites: ["String prefix methods", "Array scanning"],
    stepByStepExplanation: [
      "Initialize prefix = strs[0].",
      "For each subsequent string s in array:",
      "While s does not start with prefix: shrink prefix by removing its last character (`prefix.substring(0, prefix.length() - 1)`).",
      "If prefix becomes empty, return \"\".",
      "Return resulting prefix."
    ],
    pseudocode: `function longestCommonPrefix(strs):
    if strs is empty: return ""
    prefix = strs[0]
    for i from 1 to strs.length - 1:
        while strs[i].indexOf(prefix) != 0:
            prefix = prefix.substring(0, prefix.length - 1)
            if prefix.isEmpty(): return ""
    return prefix`,
    javaImplementation: `public class LongestCommonPrefixSolution {
    public static String longestCommonPrefix(String[] strs) {
        if (strs == null || strs.length == 0) return "";

        // Start with first string as candidate prefix
        String prefix = strs[0];

        for (int i = 1; i < strs.length; i++) {
            // Shrink prefix until strs[i] starts with it
            while (strs[i].indexOf(prefix) != 0) {
                prefix = prefix.substring(0, prefix.length() - 1);
                if (prefix.isEmpty()) {
                    return "";
                }
            }
        }

        return prefix;
    }

    public static void main(String[] args) {
        String[] words1 = {"flower", "flow", "flight"};
        String[] words2 = {"dog", "racecar", "car"};

        System.out.println("LCP for [flower, flow, flight]: \\\"" + longestCommonPrefix(words1) + "\\\""); // "fl"
        System.out.println("LCP for [dog, racecar, car]:     \\\"" + longestCommonPrefix(words2) + "\\\""); // ""
    }
}`,
    sampleInput: "strs = ['flower', 'flow', 'flight']",
    expectedOutput: "LCP for [flower, flow, flight]: \"fl\"\nLCP for [dog, racecar, car]:     \"\"",
    codeExplanation: "1. Horizontal scanning assumes the first string is the common prefix.\n2. Iterates across remaining strings, shrinking the candidate prefix until `indexOf(prefix) == 0`.\n3. Early exit returns \"\" immediately if the prefix ever becomes empty.",
    timeComplexity: {
      best: "O(n) - When first two strings have no common prefix.",
      average: "O(S) - Where S is sum of all characters across strings.",
      worst: "O(S) - All strings identical.",
      note: "Linear in total character volume."
    },
    spaceComplexity: {
      value: "O(1)",
      note: "Constant auxiliary memory."
    },
    advantages: [
      "Simple to implement and understand.",
      "Early termination on empty prefix."
    ],
    limitations: [
      "Can also be solved using a Trie for high-volume dynamic query sets."
    ],
    edgeCases: [
      "Single string array returns the string itself.",
      "Array with empty string [\"\", \"b\"] returns \"\"."
    ],
    practiceProblems: [
      { title: "14. Longest Common Prefix", difficulty: "Easy", link: "https://leetcode.com/problems/longest-common-prefix/" }
    ]
  }
};
