// Comprehensive Step Generators for Advanced DSA Concepts

// ==========================================
// ARRAYS & SEARCHING
// ==========================================

export function generateTwoPointersSteps(initialArray = [1, 2, 4, 7, 11, 15], target = 15) {
  const steps = [];
  if (!initialArray || initialArray.length === 0) {
    return [{ stepIndex: 0, title: "Empty Array", explanation: "Provide at least 2 numbers for Two Pointers.", data: [], highlights: {}, pointers: {}, stats: { comparisons: 0, target, currentSum: 0 } }];
  }
  const original = [...initialArray];
  const arr = [...initialArray].sort((a, b) => a - b);
  const wasSorted = original.every((v, idx) => idx === 0 || original[idx - 1] <= v);
  let left = 0;
  let right = arr.length - 1;
  let ops = 0;

  steps.push({
    stepIndex: 0,
    title: wasSorted
      ? "Initialize Two Pointers"
      : "Auto-Sorted Input & Initialize Two Pointers",
    explanation: `${
      wasSorted
        ? `Array [${arr.join(", ")}] is already sorted.`
        : `Original input [${original.join(", ")}] was automatically sorted to [${arr.join(", ")}] because converging Two Pointers requires monotonic order to know which pointer to move.`
    } Target pair sum = ${target}. Left = 0 (${arr[0]}), Right = ${right} (${arr[right]}).`,
    codeLine: 2,
    data: [...arr],
    originalInput: original,
    sortedInput: [...arr],
    wasAutoSorted: !wasSorted,
    highlights: { [left]: "active", [right]: "pivot" },
    pointers: { left, right },
    stats: { comparisons: 0, target, currentSum: arr[left] + arr[right] }
  });

  while (left < right) {
    ops++;
    const currentSum = arr[left] + arr[right];
    const isMatch = currentSum === target;

    steps.push({
      stepIndex: steps.length,
      title: isMatch
        ? `Target Pair Found: arr[${left}] + arr[${right}] = ${currentSum}`
        : `Compare Sum: arr[${left}] + arr[${right}] = ${currentSum}`,
      explanation: `Current sum = ${arr[left]} + ${arr[right]} = ${currentSum}. Target is ${target}. ${
        isMatch
          ? "Target pair found!"
          : currentSum < target
          ? "Sum < Target: increment left pointer to increase sum."
          : "Sum > Target: decrement right pointer to decrease sum."
      }`,
      codeLine: 5,
      data: [...arr],
      highlights: {
        [left]: isMatch ? "found" : "active",
        [right]: isMatch ? "found" : "pivot"
      },
      pointers: { left, right },
      stats: { comparisons: ops, target, currentSum },
      foundIndex: isMatch ? left : -1
    });

    if (isMatch) return steps;
    if (currentSum < target) left++;
    else right--;
  }

  steps.push({
    stepIndex: steps.length,
    title: "No Pair Found",
    explanation: `Left and right pointers crossed without finding any pair summing to ${target}.`,
    codeLine: 12,
    data: [...arr],
    highlights: {},
    pointers: { left, right },
    stats: { comparisons: ops, target, currentSum: 0 }
  });

  return steps;
}

export function generateSlidingWindowSteps(initialArray = [2, 1, 5, 1, 3, 2], k = 3) {
  const steps = [];
  const arr = [...initialArray];
  const windowSize = Math.min(k, arr.length);
  let windowSum = 0;
  let maxSum = 0;
  let maxStart = 0;

  for (let i = 0; i < windowSize; i++) {
    windowSum += arr[i];
  }
  maxSum = windowSum;

  const initHighlights = {};
  for (let i = 0; i < windowSize; i++) initHighlights[i] = "active";

  steps.push({
    stepIndex: 0,
    title: `Compute Initial Window of Size K = ${windowSize}`,
    explanation: `Sum of first ${windowSize} elements [${arr.slice(0, windowSize).join(", ")}] = ${windowSum}. Initial maxSum = ${maxSum}.`,
    codeLine: 3,
    data: [...arr],
    highlights: initHighlights,
    pointers: { left: 0, right: windowSize - 1 },
    stats: { windowSum, maxSum, windowSize }
  });

  for (let i = windowSize; i < arr.length; i++) {
    const outgoing = arr[i - windowSize];
    const incoming = arr[i];
    windowSum = windowSum - outgoing + incoming;
    const isNewMax = windowSum > maxSum;
    if (isNewMax) {
      maxSum = windowSum;
      maxStart = i - windowSize + 1;
    }

    const winHighlights = {};
    for (let j = i - windowSize + 1; j <= i; j++) winHighlights[j] = "active";
    winHighlights[i] = "pivot";

    steps.push({
      stepIndex: steps.length,
      title: `Slide Window: Remove ${outgoing}, Add ${incoming}`,
      explanation: `Subtracted outgoing arr[${i - windowSize}] (${outgoing}) and added incoming arr[${i}] (${incoming}). New windowSum = ${windowSum}. ${
        isNewMax ? `New maximum sum of size ${windowSize}: ${maxSum}!` : `Max sum remains ${maxSum}.`
      }`,
      codeLine: 6,
      data: [...arr],
      highlights: winHighlights,
      pointers: { left: i - windowSize + 1, right: i },
      stats: { windowSum, maxSum, windowSize }
    });
  }

  const finalHighlights = {};
  for (let j = maxStart; j < maxStart + windowSize; j++) finalHighlights[j] = "found";

  steps.push({
    stepIndex: steps.length,
    title: "Sliding Window Complete",
    explanation: `Optimal window of size ${windowSize} is at indices [${maxStart}...${maxStart + windowSize - 1}] with maximum sum = ${maxSum}.`,
    codeLine: 10,
    data: [...arr],
    highlights: finalHighlights,
    pointers: { left: maxStart, right: maxStart + windowSize - 1 },
    stats: { windowSum: maxSum, maxSum, windowSize }
  });

  return steps;
}

export function generatePrefixSumSteps(initialArray = [3, 1, 4, 1, 5, 9, 2], queryL = null, queryR = null) {
  const steps = [];
  const arr = Array.isArray(initialArray) ? [...initialArray] : [];

  if (arr.length === 0) {
    return [
      {
        stepIndex: 0,
        title: "Empty Array",
        explanation: "Cannot build a Prefix Sum array or run a range query on an empty array.",
        codeLine: 1,
        data: [],
        highlights: {},
        pointers: {},
        stats: { runningSum: 0, queriesReady: false },
      },
    ];
  }

  const prefix = new Array(arr.length);
  let runningSum = 0;

  steps.push({
    stepIndex: 0,
    title: "Initialize Prefix Sum Array",
    explanation: `Given array of size ${arr.length}. Prefix sum array stores prefix[i] = sum(arr[0]...arr[i]), enabling O(1) range sum queries.`,
    codeLine: 2,
    data: [...arr],
    highlights: {},
    pointers: { i: 0 },
    stats: { runningSum: 0, queriesReady: false }
  });

  for (let i = 0; i < arr.length; i++) {
    runningSum += arr[i];
    prefix[i] = runningSum;

    const highlights = {};
    for (let k = 0; k <= i; k++) highlights[k] = "sorted";
    highlights[i] = "found";

    steps.push({
      stepIndex: steps.length,
      title: `Compute prefix[${i}] = ${runningSum}`,
      explanation: `prefix[${i}] = ${i === 0 ? "0" : `prefix[${i - 1}] (${prefix[i - 1]})`} + arr[${i}] (${arr[i]}) = ${runningSum}.`,
      codeLine: 4,
      data: [...prefix],
      highlights,
      pointers: { i },
      stats: { runningSum, prefixValue: runningSum }
    });
  }

  // Determine range [l, r]: use caller bounds if provided, else safe default within [0, arr.length - 1]
  const defaultL = arr.length > 3 ? 2 : 0;
  const defaultR = arr.length > 5 ? 5 : arr.length - 1;
  const l = queryL !== null ? queryL : defaultL;
  const r = queryR !== null ? queryR : defaultR;

  if (!Number.isInteger(l) || !Number.isInteger(r) || l < 0 || r >= arr.length || l > r) {
    steps.push({
      stepIndex: steps.length,
      title: `Invalid Range Query [${l}...${r}]`,
      explanation: `Range [${l}...${r}] is out of bounds for array length ${arr.length} (valid indices: 0 to ${arr.length - 1}, with L <= R).`,
      codeLine: 8,
      data: [...prefix],
      highlights: {},
      pointers: {},
      stats: { error: "Out of bounds range query" },
    });
    return steps;
  }

  const rangeSum = l === 0 ? prefix[r] : prefix[r] - prefix[l - 1];
  const formula = l === 0 ? `prefix[${r}]` : `prefix[${r}] - prefix[${l - 1}]`;
  const formulaDetail =
    l === 0
      ? `prefix[${r}] (${prefix[r]}) = ${rangeSum}`
      : `prefix[${r}] (${prefix[r]}) - prefix[${l - 1}] (${prefix[l - 1]}) = ${rangeSum}`;

  const qHighlights = {};
  for (let k = l; k <= r; k++) qHighlights[k] = "found";

  steps.push({
    stepIndex: steps.length,
    title: `O(1) Range Query: sum(index ${l} to ${r})`,
    explanation: `Query range [${l}...${r}] computed in O(1): ${formulaDetail}.`,
    codeLine: 8,
    data: [...prefix],
    highlights: qHighlights,
    pointers: { L: l, R: r },
    stats: { queryResult: rangeSum, formula }
  });

  return steps;
}

export function generateDutchNationalFlagSteps(initialArray = [2, 0, 2, 1, 1, 0]) {
  const steps = [];
  const arr = [...initialArray];
  let low = 0;
  let mid = 0;
  let high = arr.length - 1;
  let swaps = 0;

  steps.push({
    stepIndex: 0,
    title: "Initialize Dutch National Flag (3-Way Partition)",
    explanation: `Sort array of 0s, 1s, and 2s in single pass O(n) time and O(1) space. Initialized low = 0, mid = 0, high = ${high}.`,
    codeLine: 2,
    data: [...arr],
    highlights: { [low]: "active", [mid]: "active", [high]: "pivot" },
    pointers: { low, mid, high },
    stats: { low, mid, high, swaps: 0 }
  });

  while (mid <= high) {
    const val = arr[mid];
    const stepHighlights = { [mid]: "comparing" };

    if (val === 0) {
      swaps++;
      [arr[low], arr[mid]] = [arr[mid], arr[low]];
      stepHighlights[low] = "swapping";
      stepHighlights[mid] = "swapping";

      steps.push({
        stepIndex: steps.length,
        title: `arr[mid] == 0: Swap arr[${low}] and arr[${mid}]`,
        explanation: `Encountered 0 at mid (${mid}). Swapped with arr[low] (${low}). Incremented low and mid.`,
        codeLine: 6,
        data: [...arr],
        highlights: stepHighlights,
        pointers: { low, mid, high },
        stats: { low: low + 1, mid: mid + 1, high, swaps }
      });
      low++;
      mid++;
    } else if (val === 1) {
      stepHighlights[mid] = "sorted";
      steps.push({
        stepIndex: steps.length,
        title: `arr[mid] == 1: Keep in place`,
        explanation: `Element 1 is already in middle partition. Incremented mid to ${mid + 1}.`,
        codeLine: 9,
        data: [...arr],
        highlights: stepHighlights,
        pointers: { low, mid, high },
        stats: { low, mid: mid + 1, high, swaps }
      });
      mid++;
    } else {
      swaps++;
      [arr[mid], arr[high]] = [arr[high], arr[mid]];
      stepHighlights[mid] = "swapping";
      stepHighlights[high] = "swapping";

      steps.push({
        stepIndex: steps.length,
        title: `arr[mid] == 2: Swap arr[${mid}] and arr[${high}]`,
        explanation: `Encountered 2 at mid (${mid}). Swapped with arr[high] (${high}). Decremented high to ${high - 1}.`,
        codeLine: 12,
        data: [...arr],
        highlights: stepHighlights,
        pointers: { low, mid, high },
        stats: { low, mid, high: high - 1, swaps }
      });
      high--;
    }
  }

  const finalHighlights = {};
  for (let i = 0; i < arr.length; i++) finalHighlights[i] = "found";

  steps.push({
    stepIndex: steps.length,
    title: "Dutch National Flag Partition Complete",
    explanation: `Array completely partitioned into 0s, 1s, and 2s in ${swaps} swaps!`,
    codeLine: 16,
    data: [...arr],
    highlights: finalHighlights,
    pointers: {},
    stats: { low, mid, high, swaps }
  });

  return steps;
}

export function generateLowerUpperBoundSteps(initialArray = [1, 2, 4, 4, 4, 6, 8], target = 4) {
  const steps = [];
  const arr = [...initialArray].sort((a, b) => a - b);
  let low = 0;
  let high = arr.length - 1;
  let lowerBound = arr.length;

  steps.push({
    stepIndex: 0,
    title: `Find Lower Bound for target ${target}`,
    explanation: `Lower Bound: smallest index i where arr[i] >= ${target}. Initialized low = 0, high = ${high}.`,
    codeLine: 2,
    data: [...arr],
    highlights: {},
    pointers: { low, high },
    stats: { target, lowerBound: -1 }
  });

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const rangeHighlights = {};
    for (let i = low; i <= high; i++) rangeHighlights[i] = "active";
    rangeHighlights[mid] = "pivot";

    if (arr[mid] >= target) {
      lowerBound = mid;
      steps.push({
        stepIndex: steps.length,
        title: `arr[${mid}] = ${arr[mid]} >= ${target}: Candidate Found`,
        explanation: `arr[${mid}] >= ${target}. Candidate index = ${mid}. Narrowing search to left half (high = ${mid - 1}) to find first occurrence.`,
        codeLine: 6,
        data: [...arr],
        highlights: rangeHighlights,
        pointers: { low, high, mid },
        stats: { target, lowerBound }
      });
      high = mid - 1;
    } else {
      steps.push({
        stepIndex: steps.length,
        title: `arr[${mid}] = ${arr[mid]} < ${target}: Discard Left`,
        explanation: `arr[${mid}] < ${target}. Target lower bound must be to the right. Adjusting low = ${mid + 1}.`,
        codeLine: 9,
        data: [...arr],
        highlights: rangeHighlights,
        pointers: { low, high, mid },
        stats: { target, lowerBound }
      });
      low = mid + 1;
    }
  }

  // Compute actual Upper Bound (first index where arr[i] > target)
  let uLow = 0;
  let uHigh = arr.length - 1;
  let upperBound = arr.length;
  while (uLow <= uHigh) {
    const mid = Math.floor((uLow + uHigh) / 2);
    if (arr[mid] > target) {
      upperBound = mid;
      uHigh = mid - 1;
    } else {
      uLow = mid + 1;
    }
  }

  const hasLower = lowerBound < arr.length;
  const finalHighlights = hasLower ? { [lowerBound]: "found" } : {};
  steps.push({
    stepIndex: steps.length,
    title: hasLower
      ? `Lower Bound Result: index ${lowerBound}`
      : `Lower Bound: ${arr.length} (All elements < ${target})`,
    explanation: hasLower
      ? `First element >= ${target} is arr[${lowerBound}] = ${arr[lowerBound]}. Upper bound (first > ${target}) is index ${upperBound}.`
      : `No element is >= ${target}, so Lower Bound = ${arr.length} and Upper Bound = ${upperBound}.`,
    codeLine: 12,
    data: [...arr],
    highlights: finalHighlights,
    pointers: hasLower ? { lowerBound } : {},
    stats: {
      target,
      lowerBound,
      upperBound,
      value: hasLower ? arr[lowerBound] : "N/A",
    },
  });

  return steps;
}

// ==========================================
// STRINGS
// ==========================================

export function generatePalindromeSteps(str = "racecar") {
  const steps = [];
  const chars = str.split("");
  let left = 0;
  let right = chars.length - 1;
  let isPal = true;

  steps.push({
    stepIndex: 0,
    title: `Initialize Palindrome Check on "${str}"`,
    explanation: `Compare characters inward from both ends using left (index 0) and right (index ${right}) pointers.`,
    codeLine: 2,
    data: chars.map((c) => c.charCodeAt(0)),
    highlights: { [left]: "active", [right]: "pivot" },
    pointers: { left, right },
    stats: { leftChar: chars[left], rightChar: chars[right] }
  });

  while (left < right) {
    const match = chars[left] === chars[right];
    steps.push({
      stepIndex: steps.length,
      title: `Compare "${chars[left]}" (index ${left}) and "${chars[right]}" (index ${right})`,
      explanation: `Comparing chars[${left}] ('${chars[left]}') with chars[${right}] ('${chars[right]}'): ${
        match ? "Characters match! Move inward." : "Mismatch! Not a palindrome."
      }`,
      codeLine: 5,
      data: chars.map((c) => c.charCodeAt(0)),
      highlights: {
        [left]: match ? "found" : "swapping",
        [right]: match ? "found" : "swapping"
      },
      pointers: { left, right },
      stats: { leftChar: chars[left], rightChar: chars[right], match: String(match) }
    });

    if (!match) {
      isPal = false;
      break;
    }
    left++;
    right--;
  }

  const finalHighlights = {};
  chars.forEach((_, i) => (finalHighlights[i] = isPal ? "found" : "comparing"));

  steps.push({
    stepIndex: steps.length,
    title: isPal ? `"${str}" is a Valid Palindrome!` : `"${str}" is NOT a Palindrome`,
    explanation: isPal
      ? `All opposing characters matched symmetrically in O(n/2) time.`
      : `Mismatch found. String is not equal to its reversal.`,
    codeLine: 10,
    data: chars.map((c) => c.charCodeAt(0)),
    highlights: finalHighlights,
    pointers: {},
    stats: { isPalindrome: String(isPal) }
  });

  return steps;
}

export function generateKMPSteps(pattern = "ABABCABAB") {
  const steps = [];
  const patArr = pattern.split("");

  steps.push({
    stepIndex: 0,
    title: "KMP LPS (Longest Proper Prefix which is also Suffix) Array Construction",
    explanation: `Preprocessing pattern "${pattern}" to skip redundant comparisons. If mismatch occurs, LPS table tells where to restart matching.`,
    codeLine: 2,
    data: patArr.map((c) => c.charCodeAt(0)),
    highlights: { 0: "active" },
    pointers: { i: 0 },
    stats: { patternLength: patArr.length, matchedChars: 0 }
  });

  const lps = new Array(patArr.length).fill(0);
  let len = 0;
  let i = 1;

  while (i < patArr.length) {
    if (patArr[i] === patArr[len]) {
      len++;
      lps[i] = len;
      steps.push({
        stepIndex: steps.length,
        title: `LPS[${i}] = ${len}: Matching char '${patArr[i]}'`,
        explanation: `Prefix '${pattern.slice(0, len)}' matches suffix ending at index ${i}. LPS[${i}] set to ${len}.`,
        codeLine: 6,
        data: patArr.map((c) => c.charCodeAt(0)),
        highlights: { [i]: "found", [len - 1]: "active" },
        pointers: { i, len },
        stats: { lpsValue: len }
      });
      i++;
    } else {
      if (len !== 0) {
        len = lps[len - 1];
      } else {
        lps[i] = 0;
        i++;
      }
    }
  }

  steps.push({
    stepIndex: steps.length,
    title: "LPS Array Complete: Ready for O(N) Text Search",
    explanation: `Constructed LPS table: [${lps.join(", ")}]. Searching text will never backtrack the text pointer. Guaranteed O(N+M) runtime.`,
    codeLine: 12,
    data: patArr.map((c) => c.charCodeAt(0)),
    highlights: patArr.reduce((acc, _, idx) => ({ ...acc, [idx]: "found" }), {}),
    pointers: {},
    stats: { lps: lps.join(", ") }
  });

  return steps;
}

// ==========================================
// STACKS & QUEUES
// ==========================================

export function generateBalancedParenthesesSteps(expr = "{[()]}") {
  const steps = [];
  const chars = expr.split("");
  const stack = [];
  const pairs = { ")": "(", "}": "{", "]": "[" };
  let isValid = true;

  steps.push({
    stepIndex: 0,
    title: `Initialize Parentheses Validation on "${expr}"`,
    explanation: `Validate expression with stack: Push opening brackets, pop and verify on matching closing brackets.`,
    codeLine: 2,
    items: [],
    stats: { totalChars: chars.length, currentStackDepth: 0 }
  });

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (ch === "(" || ch === "{" || ch === "[") {
      stack.push(ch);
      steps.push({
        stepIndex: steps.length,
        title: `Encountered Opening Bracket: '${ch}' -> Push`,
        explanation: `Pushed '${ch}' onto stack. Stack depth now ${stack.length}.`,
        codeLine: 5,
        items: [...stack],
        stats: { inspecting: ch, stackTop: ch, stackDepth: stack.length }
      });
    } else if (ch === ")" || ch === "}" || ch === "]") {
      const top = stack.pop();
      const match = top === pairs[ch];
      steps.push({
        stepIndex: steps.length,
        title: `Encountered Closing Bracket: '${ch}' -> Pop and Compare`,
        explanation: `Popped '${top}' from stack. Expected '${pairs[ch]}': ${match ? "Matched!" : "Mismatch detected!"}`,
        codeLine: 8,
        items: [...stack],
        stats: { inspecting: ch, popped: top, matched: String(match) }
      });

      if (!match) {
        isValid = false;
        break;
      }
    }
  }

  if (stack.length > 0) isValid = false;

  steps.push({
    stepIndex: steps.length,
    title: isValid ? "Parentheses Expression is Valid!" : "Expression is Invalid",
    explanation: isValid
      ? `All opening brackets matched their corresponding closing brackets in proper LIFO order with empty stack.`
      : `Unmatched brackets or unclosed opening brackets remained on the stack.`,
    codeLine: 12,
    items: [...stack],
    stats: { result: isValid ? "Valid" : "Invalid", finalStackDepth: stack.length }
  });

  return steps;
}

export function generateNextGreaterElementSteps(initialArray = [4, 5, 2, 25]) {
  const steps = [];
  const arr = [...initialArray];
  const result = new Array(arr.length).fill(-1);
  const stack = []; // Stores indices

  steps.push({
    stepIndex: 0,
    title: "Initialize Monotonic Stack for Next Greater Element",
    explanation: `Using a monotonic decreasing stack of indices to resolve next greater elements in linear O(n) total time.`,
    codeLine: 2,
    data: [...arr],
    highlights: {},
    pointers: { i: 0 },
    stats: { stackSize: 0 }
  });

  for (let i = 0; i < arr.length; i++) {
    const val = arr[i];
    while (stack.length > 0 && arr[stack[stack.length - 1]] < val) {
      const poppedIdx = stack.pop();
      result[poppedIdx] = val;

      const highlights = { [poppedIdx]: "found", [i]: "pivot" };
      steps.push({
        stepIndex: steps.length,
        title: `arr[${i}] = ${val} > arr[${poppedIdx}] = ${arr[poppedIdx]}`,
        explanation: `Resolved Next Greater Element: For element at index ${poppedIdx} (${arr[poppedIdx]}), the next greater element is ${val} at index ${i}.`,
        codeLine: 6,
        data: [...arr],
        highlights,
        pointers: { current: i, resolved: poppedIdx },
        stats: { resolvedValue: val, remainingInStack: stack.length }
      });
    }

    stack.push(i);
    steps.push({
      stepIndex: steps.length,
      title: `Push index ${i} (${val}) to Monotonic Stack`,
      explanation: `Stack now holds indices [${stack.join(", ")}]. Elements are strictly monotonic non-increasing.`,
      codeLine: 10,
      data: [...arr],
      highlights: { [i]: "active" },
      pointers: { i },
      stats: { stackIndices: stack.join(", ") }
    });
  }

  const finalHighlights = {};
  result.forEach((_, idx) => (finalHighlights[idx] = "found"));

  steps.push({
    stepIndex: steps.length,
    title: "Next Greater Element Complete",
    explanation: `Result array: [${result.join(", ")}]. Elements without a greater right neighbor remain -1. Computed in O(n) runtime.`,
    codeLine: 14,
    data: [...result],
    highlights: finalHighlights,
    pointers: {},
    stats: { results: result.join(", ") }
  });

  return steps;
}

// ==========================================
// RECURSION & BACKTRACKING
// ==========================================

export function generateRecursionTreeSteps(n = 4) {
  const steps = [];
  const callStack = [];

  steps.push({
    stepIndex: 0,
    title: `Start Fibonacci Recursion Tree for fib(${n})`,
    explanation: `Trace call stack activation records for fib(${n}) = fib(${n-1}) + fib(${n-2}). Base cases: fib(0)=0, fib(1)=1.`,
    codeLine: 2,
    items: [`fib(${n}) [Evaluating]`],
    stats: { activeCall: `fib(${n})`, depth: 1 }
  });

  function fib(num, depth) {
    const frame = `fib(${num}) [depth: ${depth}]`;
    callStack.push(frame);

    steps.push({
      stepIndex: steps.length,
      title: `Push Stack Frame: ${frame}`,
      explanation: `Entering recursive call for n = ${num}. Current stack depth is ${depth}.`,
      codeLine: 4,
      items: [...callStack],
      stats: { activeCall: frame, depth }
    });

    if (num <= 1) {
      steps.push({
        stepIndex: steps.length,
        title: `Base Case Reached: fib(${num}) = ${num}`,
        explanation: `Base condition (n <= 1) met. Returning ${num} and popping activation record from call stack.`,
        codeLine: 6,
        items: [...callStack],
        stats: { baseResult: num, depth }
      });
      callStack.pop();
      return num;
    }

    const left = fib(num - 1, depth + 1);
    const right = fib(num - 2, depth + 1);
    const result = left + right;

    steps.push({
      stepIndex: steps.length,
      title: `Return: fib(${num}) = ${left} + ${right} = ${result}`,
      explanation: `Combined subproblems: fib(${num-1}) (${left}) + fib(${num-2}) (${right}) = ${result}. Popping frame.`,
      codeLine: 9,
      items: [...callStack],
      stats: { returned: result, depth }
    });

    callStack.pop();
    return result;
  }

  const finalResult = fib(Math.min(n, 4), 1);

  steps.push({
    stepIndex: steps.length,
    title: `Recursion Complete: fib(${Math.min(n, 4)}) = ${finalResult}`,
    explanation: `Call stack completely unwound. Without memoization, this binary recursion branch evaluates 2^n calls.`,
    codeLine: 12,
    items: [],
    stats: { finalResult, stackSize: 0 }
  });

  return steps;
}

export function generateNQueensSteps(n = 4) {
  const steps = [];
  const board = Array.from({ length: n }, () => Array(n).fill(0));
  let solutions = 0;

  steps.push({
    stepIndex: 0,
    title: `Initialize ${n}-Queens Problem on ${n}x${n} Chessboard`,
    explanation: `Place ${n} non-attacking queens such that no two queens share the same row, column, or diagonal.`,
    codeLine: 2,
    data: board.flat(),
    stats: { boardSize: `${n}x${n}`, solutions: 0 }
  });

  function isSafe(row, col) {
    for (let i = 0; i < row; i++) {
      if (board[i][col] === 1) return false;
    }
    for (let i = row - 1, j = col - 1; i >= 0 && j >= 0; i--, j--) {
      if (board[i][j] === 1) return false;
    }
    for (let i = row - 1, j = col + 1; i >= 0 && j < n; i--, j++) {
      if (board[i][j] === 1) return false;
    }
    return true;
  }

  function solve(row) {
    if (row === n) {
      solutions++;
      steps.push({
        stepIndex: steps.length,
        title: `Solution ${solutions} Found!`,
        explanation: `All ${n} queens placed successfully without any row, col, or diagonal conflicts.`,
        codeLine: 5,
        data: board.flat(),
        stats: { solutions, placedQueens: n }
      });
      return;
    }

    for (let col = 0; col < n; col++) {
      if (isSafe(row, col)) {
        board[row][col] = 1;
        steps.push({
          stepIndex: steps.length,
          title: `Place Queen at Row ${row}, Col ${col}`,
          explanation: `Position (${row}, ${col}) is safe. Placing queen and exploring row ${row + 1}.`,
          codeLine: 8,
          data: board.flat(),
          stats: { currentRow: row, currentCol: col }
        });

        solve(row + 1);

        // Backtrack
        board[row][col] = 0;
        steps.push({
          stepIndex: steps.length,
          title: `Backtrack: Remove Queen from (${row}, ${col})`,
          explanation: `Explored all configurations under (${row}, ${col}). Undoing placement to try next column.`,
          codeLine: 12,
          data: board.flat(),
          stats: { currentRow: row, currentCol: col, action: "Backtrack" }
        });
      }
    }
  }

  solve(0);

  steps.push({
    stepIndex: steps.length,
    title: `${n}-Queens Search Complete: Found ${solutions} Solution(s)`,
    explanation: `Exhaustive state space tree search pruned non-viable candidate placements in O(N!) time.`,
    codeLine: 15,
    data: board.flat(),
    stats: { totalSolutions: solutions }
  });

  return steps;
}

// ==========================================
// DYNAMIC PROGRAMMING
// ==========================================

export function generateClimbingStairsSteps(n = 5) {
  const steps = [];
  const dp = new Array(n + 1).fill(0);
  dp[0] = 1;
  dp[1] = 1;

  steps.push({
    stepIndex: 0,
    title: `Initialize Climbing Stairs DP for N = ${n}`,
    explanation: `Each step you can take 1 or 2 stairs. Base states: dp[0] = 1 (1 way to stay at ground), dp[1] = 1 (1 way to step 1). Transition: dp[i] = dp[i-1] + dp[i-2].`,
    codeLine: 2,
    data: [...dp],
    highlights: { 0: "sorted", 1: "sorted" },
    pointers: { i: 1 },
    stats: { n, dp0: 1, dp1: 1 }
  });

  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
    const highlights = {};
    for (let k = 0; k < i; k++) highlights[k] = "active";
    highlights[i] = "found";
    highlights[i - 1] = "pivot";
    highlights[i - 2] = "pivot";

    steps.push({
      stepIndex: steps.length,
      title: `Compute dp[${i}] = dp[${i-1}] + dp[${i-2}] = ${dp[i]}`,
      explanation: `Ways to reach step ${i}: From step ${i-1} with 1 jump (${dp[i-1]} ways) + from step ${i-2} with 2 jumps (${dp[i-2]} ways) = ${dp[i]} distinct ways.`,
      codeLine: 6,
      data: [...dp],
      highlights,
      pointers: { i },
      stats: { step: i, ways: dp[i], formula: `${dp[i-1]} + ${dp[i-2]}` }
    });
  }

  const finalHighlights = {};
  for (let k = 0; k <= n; k++) finalHighlights[k] = "found";

  steps.push({
    stepIndex: steps.length,
    title: `Result: ${dp[n]} Distinct Ways to Climb ${n} Stairs`,
    explanation: `Total unique combinations computed in O(n) runtime and O(1) auxiliary space (using 2 variables).`,
    codeLine: 10,
    data: [...dp],
    highlights: finalHighlights,
    pointers: { finalAnswer: n },
    stats: { totalWays: dp[n] }
  });

  return steps;
}

export function generateLCSSteps(s1 = "ABCDE", s2 = "ACE") {
  const steps = [];
  const m = s1.length;
  const n = s2.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  const rowLabels = ['"" (0)', ...s1.split("").map((ch, idx) => `s1[${idx}] '${ch}'`)];
  const colLabels = ['"" (0)', ...s2.split("").map((ch, idx) => `s2[${idx}] '${ch}'`)];
  const cornerLabel = "s1 \\ s2";

  steps.push({
    stepIndex: 0,
    title: `Initialize 2D Table for LCS("${s1}", "${s2}")`,
    explanation: `Table size ${m + 1} x ${n + 1}. Base case: Empty string matches with length 0. If s1[i-1] == s2[j-1]: 1 + dp[i-1][j-1], else max(dp[i-1][j], dp[i][j-1]).`,
    codeLine: 2,
    dpTable: JSON.parse(JSON.stringify(dp)),
    rowLabels,
    colLabels,
    cornerLabel,
    currentCell: null,
    formula: "LCS DP Table"
  });

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const match = s1[i - 1] === s2[j - 1];
      if (match) {
        dp[i][j] = 1 + dp[i - 1][j - 1];
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }

      steps.push({
        stepIndex: steps.length,
        title: `Compare s1[${i - 1}] ('${s1[i - 1]}') vs s2[${j - 1}] ('${s2[j - 1]}')`,
        explanation: match
          ? `Characters match! dp[${i}][${j}] = 1 + dp[${i - 1}][${j - 1}] = ${dp[i][j]}.`
          : `Mismatch. dp[${i}][${j}] = max(dp[${i - 1}][${j}] (${dp[i - 1][j]}), dp[${i}][${j - 1}] (${dp[i][j - 1]})) = ${dp[i][j]}.`,
        codeLine: match ? 6 : 9,
        dpTable: JSON.parse(JSON.stringify(dp)),
        rowLabels,
        colLabels,
        cornerLabel,
        currentCell: { i, w: j },
        formula: match ? `1 + dp[${i - 1}][${j - 1}]` : `max(top, left)`
      });
    }
  }

  // Backtrack actual LCS string from dp table
  let bi = m, bj = n;
  const lcsChars = [];
  while (bi > 0 && bj > 0) {
    if (s1[bi - 1] === s2[bj - 1]) {
      lcsChars.unshift(s1[bi - 1]);
      bi--;
      bj--;
    } else if (dp[bi - 1][bj] >= dp[bi][bj - 1]) {
      bi--;
    } else {
      bj--;
    }
  }
  const lcsString = lcsChars.join("");

  steps.push({
    stepIndex: steps.length,
    title: `LCS Complete: Longest Common Subsequence Length = ${dp[m][n]}`,
    explanation: `The LCS between "${s1}" and "${s2}" is "${lcsString}" with length ${dp[m][n]}. Computed in O(M x N) time.`,
    codeLine: 12,
    dpTable: JSON.parse(JSON.stringify(dp)),
    rowLabels,
    colLabels,
    cornerLabel,
    currentCell: { i: m, w: n },
    formula: `Result = ${dp[m][n]} ("${lcsString}")`
  });

  return steps;
}
