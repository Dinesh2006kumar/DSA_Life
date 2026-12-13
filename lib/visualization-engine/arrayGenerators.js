// Array Algorithm Step Generators for Visualizer

export function generateLinearSearchSteps(initialArray, target) {
  const steps = [];
  const arr = [...initialArray];
  let comparisons = 0;

  steps.push({
    stepIndex: 0,
    title: "Start Linear Search",
    explanation: `Starting sequential search for target value ${target} in array of size ${arr.length}.`,
    codeLine: 4,
    data: [...arr],
    highlights: {},
    pointers: { i: 0 },
    stats: { comparisons: 0, swaps: 0, operations: 0 },
    foundIndex: -1
  });

  for (let i = 0; i < arr.length; i++) {
    comparisons++;
    const isMatch = arr[i] === target;

    // Highlight current comparison
    steps.push({
      stepIndex: steps.length,
      title: `Compare element at index ${i}`,
      explanation: `Inspecting arr[${i}] = ${arr[i]}. Comparing with target ${target}. ${isMatch ? "Match found!" : "Not a match, continuing to next index."}`,
      codeLine: 5,
      data: [...arr],
      highlights: { [i]: isMatch ? "found" : "comparing" },
      pointers: { i },
      stats: { comparisons, swaps: 0, operations: comparisons },
      foundIndex: isMatch ? i : -1
    });

    if (isMatch) {
      steps.push({
        stepIndex: steps.length,
        title: `Target Found!`,
        explanation: `Target value ${target} successfully located at index ${i} after ${comparisons} comparisons.`,
        codeLine: 6,
        data: [...arr],
        highlights: { [i]: "found" },
        pointers: { i },
        stats: { comparisons, swaps: 0, operations: comparisons },
        foundIndex: i
      });
      return steps;
    }
  }

  // Not found
  steps.push({
    stepIndex: steps.length,
    title: `Target Not Found`,
    explanation: `Reached end of array after inspecting all ${arr.length} elements. Target ${target} is not present in array. Returning -1.`,
    codeLine: 8,
    data: [...arr],
    highlights: {},
    pointers: { i: arr.length },
    stats: { comparisons, swaps: 0, operations: comparisons },
    foundIndex: -1
  });

  return steps;
}

export function generateBinarySearchSteps(initialArray, target) {
  const steps = [];
  const original = [...initialArray];
  const arr = [...initialArray].sort((a, b) => a - b);
  const wasSorted = original.every((v, idx) => idx === 0 || original[idx - 1] <= v);
  let low = 0;
  let high = arr.length - 1;
  let comparisons = 0;

  steps.push({
    stepIndex: 0,
    title: wasSorted
      ? "Initialize Binary Search Interval"
      : "Auto-Sorted Input & Initialize Binary Search",
    explanation: `${
      wasSorted
        ? `Array [${arr.join(", ")}] is already sorted.`
        : `Original input [${original.join(", ")}] was automatically sorted to [${arr.join(", ")}] because Binary Search requires sorted order to safely discard half the search space each step.`
    } Search interval: low = 0, high = ${high}. Target = ${target}.`,
    codeLine: 4,
    data: [...arr],
    originalInput: original,
    sortedInput: [...arr],
    wasAutoSorted: !wasSorted,
    highlights: {},
    pointers: { low, high, mid: arr.length > 0 ? Math.floor((low + high) / 2) : 0 },
    stats: { comparisons: 0, swaps: 0, operations: 0 },
    foundIndex: -1
  });

  while (low <= high) {
    const mid = Math.floor(low + (high - low) / 2);
    comparisons++;

    // Mark active search range and mid
    const rangeHighlights = {};
    for (let idx = 0; idx < arr.length; idx++) {
      if (idx < low || idx > high) {
        rangeHighlights[idx] = "discarded";
      } else if (idx === mid) {
        rangeHighlights[idx] = "comparing";
      } else {
        rangeHighlights[idx] = "active";
      }
    }

    steps.push({
      stepIndex: steps.length,
      title: `Evaluate Middle Element at index ${mid}`,
      explanation: `Calculated mid = ${mid}. Comparing arr[mid] = ${arr[mid]} against target ${target}.`,
      codeLine: 8,
      data: [...arr],
      highlights: rangeHighlights,
      pointers: { low, high, mid },
      stats: { comparisons, swaps: 0, operations: comparisons },
      foundIndex: -1
    });

    if (arr[mid] === target) {
      const matchHighlights = { ...rangeHighlights, [mid]: "found" };
      steps.push({
        stepIndex: steps.length,
        title: `Target Found at index ${mid}!`,
        explanation: `Target ${target} matches arr[${mid}]! Search completed in ${comparisons} comparison(s).`,
        codeLine: 10,
        data: [...arr],
        highlights: matchHighlights,
        pointers: { low, high, mid },
        stats: { comparisons, swaps: 0, operations: comparisons },
        foundIndex: mid
      });
      return steps;
    } else if (arr[mid] < target) {
      steps.push({
        stepIndex: steps.length,
        title: `arr[mid] < target: Discard Left Half`,
        explanation: `arr[${mid}] (${arr[mid]}) < ${target}. Since the array is sorted, target must be in right half. Adjusting low = ${mid + 1}.`,
        codeLine: 12,
        data: [...arr],
        highlights: rangeHighlights,
        pointers: { low, high, mid },
        stats: { comparisons, swaps: 0, operations: comparisons },
        foundIndex: -1
      });
      low = mid + 1;
    } else {
      steps.push({
        stepIndex: steps.length,
        title: `arr[mid] > target: Discard Right Half`,
        explanation: `arr[${mid}] (${arr[mid]}) > ${target}. Target must be in left half. Adjusting high = ${mid - 1}.`,
        codeLine: 14,
        data: [...arr],
        highlights: rangeHighlights,
        pointers: { low, high, mid },
        stats: { comparisons, swaps: 0, operations: comparisons },
        foundIndex: -1
      });
      high = mid - 1;
    }
  }

  // Target not found
  const finalHighlights = {};
  for (let idx = 0; idx < arr.length; idx++) finalHighlights[idx] = "discarded";

  steps.push({
    stepIndex: steps.length,
    title: `Search Interval Exhausted (Not Found)`,
    explanation: `low (${low}) > high (${high}). Search interval is empty. Target ${target} does not exist in array. Return -1.`,
    codeLine: 17,
    data: [...arr],
    highlights: finalHighlights,
    pointers: { low, high },
    stats: { comparisons, swaps: 0, operations: comparisons },
    foundIndex: -1
  });

  return steps;
}

export function generateBubbleSortSteps(initialArray) {
  const steps = [];
  const arr = [...initialArray];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  const sortedIndices = new Set();

  steps.push({
    stepIndex: 0,
    title: "Initial Unsorted Array",
    explanation: `Array of size ${n} ready for Bubble Sort. Adjacent items will be compared and swapped if out of order.`,
    codeLine: 2,
    data: [...arr],
    highlights: {},
    pointers: {},
    stats: { comparisons: 0, swaps: 0, operations: 0 }
  });

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;

    for (let j = 0; j < n - i - 1; j++) {
      comparisons++;
      const currentHighlights = {};
      sortedIndices.forEach(idx => currentHighlights[idx] = "sorted");
      currentHighlights[j] = "comparing";
      currentHighlights[j + 1] = "comparing";

      steps.push({
        stepIndex: steps.length,
        title: `Compare adjacent elements at index ${j} and ${j + 1}`,
        explanation: `Comparing arr[${j}] (${arr[j]}) and arr[${j + 1}] (${arr[j + 1]}). ${arr[j] > arr[j + 1] ? "Left > Right: Swap needed!" : "Already in order: No swap needed."}`,
        codeLine: 6,
        data: [...arr],
        highlights: currentHighlights,
        pointers: { j, "j+1": j + 1 },
        stats: { comparisons, swaps, operations: comparisons + swaps }
      });

      if (arr[j] > arr[j + 1]) {
        // Swap
        const temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
        swaps++;
        swapped = true;

        const swapHighlights = { ...currentHighlights };
        swapHighlights[j] = "swapping";
        swapHighlights[j + 1] = "swapping";

        steps.push({
          stepIndex: steps.length,
          title: `Swapped elements at index ${j} and ${j + 1}`,
          explanation: `Swapped ${arr[j + 1]} and ${arr[j]} into ascending relative order.`,
          codeLine: 8,
          data: [...arr],
          highlights: swapHighlights,
          pointers: { j, "j+1": j + 1 },
          stats: { comparisons, swaps, operations: comparisons + swaps }
        });
      }
    }

    sortedIndices.add(n - i - 1);
    const passHighlights = {};
    sortedIndices.forEach(idx => passHighlights[idx] = "sorted");

    steps.push({
      stepIndex: steps.length,
      title: `Pass ${i + 1} Complete`,
      explanation: `Element at index ${n - i - 1} (${arr[n - i - 1]}) bubbled to its permanent sorted position.`,
      codeLine: 12,
      data: [...arr],
      highlights: passHighlights,
      pointers: {},
      stats: { comparisons, swaps, operations: comparisons + swaps }
    });

    if (!swapped) {
      steps.push({
        stepIndex: steps.length,
        title: "Early Termination Optimization",
        explanation: `No swaps occurred during pass ${i + 1}. Array is already fully sorted! Terminating early in O(n) time.`,
        codeLine: 13,
        data: [...arr],
        highlights: Object.fromEntries(arr.map((_, idx) => [idx, "sorted"])),
        pointers: {},
        stats: { comparisons, swaps, operations: comparisons + swaps }
      });
      break;
    }
  }

  // Final sorted state
  const finalSorted = {};
  for (let idx = 0; idx < arr.length; idx++) finalSorted[idx] = "sorted";

  steps.push({
    stepIndex: steps.length,
    title: "Bubble Sort Completed",
    explanation: `Array is fully sorted with ${comparisons} comparisons and ${swaps} swaps.`,
    codeLine: 15,
    data: [...arr],
    highlights: finalSorted,
    pointers: {},
    stats: { comparisons, swaps, operations: comparisons + swaps }
  });

  return steps;
}

export function generateSelectionSortSteps(initialArray) {
  const steps = [];
  const arr = [...initialArray];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  const sortedIndices = new Set();

  steps.push({
    stepIndex: 0,
    title: "Start Selection Sort",
    explanation: `Unsorted array of size ${n}. The algorithm repeatedly locates the minimum element in unsorted segment and moves it to the front.`,
    codeLine: 2,
    data: [...arr],
    highlights: {},
    pointers: {},
    stats: { comparisons: 0, swaps: 0, operations: 0 }
  });

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;

    const baseHighlights = {};
    sortedIndices.forEach(idx => baseHighlights[idx] = "sorted");
    baseHighlights[minIdx] = "pivot";

    steps.push({
      stepIndex: steps.length,
      title: `Pass ${i + 1}: Initialize Minimum`,
      explanation: `Set initial candidate minimum minIdx = ${i} (value = ${arr[i]}). Scanning remaining unsorted subarray...`,
      codeLine: 4,
      data: [...arr],
      highlights: baseHighlights,
      pointers: { i, minIdx },
      stats: { comparisons, swaps, operations: comparisons + swaps }
    });

    for (let j = i + 1; j < n; j++) {
      comparisons++;
      const compHighlights = { ...baseHighlights, [minIdx]: "pivot", [j]: "comparing" };

      steps.push({
        stepIndex: steps.length,
        title: `Compare candidate minimum with arr[${j}]`,
        explanation: `Comparing current min arr[${minIdx}] (${arr[minIdx]}) with arr[${j}] (${arr[j]}). ${arr[j] < arr[minIdx] ? "New minimum found!" : "Current min is still smaller."}`,
        codeLine: 6,
        data: [...arr],
        highlights: compHighlights,
        pointers: { i, minIdx, j },
        stats: { comparisons, swaps, operations: comparisons + swaps }
      });

      if (arr[j] < arr[minIdx]) {
        minIdx = j;
        baseHighlights[minIdx] = "pivot";
      }
    }

    if (minIdx !== i) {
      const temp = arr[i];
      arr[i] = arr[minIdx];
      arr[minIdx] = temp;
      swaps++;

      const swapHighlights = {};
      sortedIndices.forEach(idx => swapHighlights[idx] = "sorted");
      swapHighlights[i] = "swapping";
      swapHighlights[minIdx] = "swapping";

      steps.push({
        stepIndex: steps.length,
        title: `Swap Minimum into Position ${i}`,
        explanation: `Swapped minimum element ${arr[i]} into its final position at index ${i}.`,
        codeLine: 11,
        data: [...arr],
        highlights: swapHighlights,
        pointers: { i, minIdx },
        stats: { comparisons, swaps, operations: comparisons + swaps }
      });
    }

    sortedIndices.add(i);
  }

  sortedIndices.add(n - 1);
  const finalHighlights = {};
  sortedIndices.forEach(idx => finalHighlights[idx] = "sorted");

  steps.push({
    stepIndex: steps.length,
    title: "Selection Sort Completed",
    explanation: `Array sorted successfully with ${comparisons} comparisons and ${swaps} swaps.`,
    codeLine: 14,
    data: [...arr],
    highlights: finalHighlights,
    pointers: {},
    stats: { comparisons, swaps, operations: comparisons + swaps }
  });

  return steps;
}

export function generateInsertionSortSteps(initialArray) {
  const steps = [];
  const arr = [...initialArray];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;

  steps.push({
    stepIndex: 0,
    title: "Start Insertion Sort",
    explanation: `First element arr[0] = ${arr[0]} is trivially sorted. Will insert each subsequent element into its sorted position.`,
    codeLine: 2,
    data: [...arr],
    highlights: { 0: "sorted" },
    pointers: { i: 0 },
    stats: { comparisons: 0, swaps: 0, operations: 0 }
  });

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;

    steps.push({
      stepIndex: steps.length,
      title: `Pick Key: arr[${i}] = ${key}`,
      explanation: `Selected key = ${key}. Shifting elements in sorted prefix arr[0...${i-1}] that are greater than ${key} to the right.`,
      codeLine: 4,
      data: [...arr],
      highlights: { [i]: "pivot" },
      pointers: { i, keyIndex: i },
      stats: { comparisons, swaps, operations: comparisons + swaps }
    });

    while (j >= 0) {
      comparisons++;
      if (arr[j] > key) {
        arr[j + 1] = arr[j];
        swaps++;

        steps.push({
          stepIndex: steps.length,
          title: `Shift arr[${j}] to the right`,
          explanation: `arr[${j}] (${arr[j]}) > key (${key}). Shifted ${arr[j]} one spot right to index ${j + 1}.`,
          codeLine: 8,
          data: [...arr],
          highlights: { [j]: "swapping", [j + 1]: "swapping" },
          pointers: { i, j },
          stats: { comparisons, swaps, operations: comparisons + swaps }
        });
        j--;
      } else {
        break;
      }
    }

    arr[j + 1] = key;
    const sortedPrefix = {};
    for (let k = 0; k <= i; k++) sortedPrefix[k] = "sorted";

    steps.push({
      stepIndex: steps.length,
      title: `Insert Key into Position ${j + 1}`,
      explanation: `Inserted key = ${key} at index ${j + 1}. Prefix arr[0...${i}] is now sorted.`,
      codeLine: 10,
      data: [...arr],
      highlights: sortedPrefix,
      pointers: { insertedAt: j + 1 },
      stats: { comparisons, swaps, operations: comparisons + swaps }
    });
  }

  const finalHighlights = {};
  for (let k = 0; k < n; k++) finalHighlights[k] = "sorted";

  steps.push({
    stepIndex: steps.length,
    title: "Insertion Sort Complete",
    explanation: `Array is fully sorted with ${comparisons} comparisons and ${swaps} shifts.`,
    codeLine: 12,
    data: [...arr],
    highlights: finalHighlights,
    pointers: {},
    stats: { comparisons, swaps, operations: comparisons + swaps }
  });

  return steps;
}

export function generateMergeSortSteps(initialArray) {
  const steps = [];
  const arr = [...initialArray];
  let comparisons = 0;
  let swaps = 0;

  steps.push({
    stepIndex: 0,
    title: "Start Merge Sort",
    explanation: `Divide-and-conquer sorting on array of size ${arr.length}. Array will be recursively halved, then merged.`,
    codeLine: 3,
    data: [...arr],
    highlights: {},
    pointers: {},
    stats: { comparisons: 0, swaps: 0, operations: 0 }
  });

  function merge(low, mid, high) {
    const left = arr.slice(low, mid + 1);
    const right = arr.slice(mid + 1, high + 1);
    let i = 0, j = 0, k = low;

    while (i < left.length && j < right.length) {
      comparisons++;
      const currentHighlights = {};
      for (let idx = low; idx <= high; idx++) currentHighlights[idx] = "active";
      currentHighlights[low + i] = "comparing";
      currentHighlights[mid + 1 + j] = "comparing";

      steps.push({
        stepIndex: steps.length,
        title: `Compare left[${i}] (${left[i]}) vs right[${j}] (${right[j]})`,
        explanation: `Merging subarrays [${low}...${mid}] and [${mid+1}...${high}]. Comparing ${left[i]} and ${right[j]}.`,
        codeLine: 18,
        data: [...arr],
        highlights: currentHighlights,
        pointers: { low, mid, high, k },
        stats: { comparisons, swaps, operations: comparisons + swaps }
      });

      if (left[i] <= right[j]) {
        arr[k] = left[i++];
      } else {
        arr[k] = right[j++];
      }
      swaps++;
      k++;
    }

    while (i < left.length) {
      arr[k] = left[i++];
      swaps++;
      k++;
    }
    while (j < right.length) {
      arr[k] = right[j++];
      swaps++;
      k++;
    }

    const mergedHighlights = {};
    for (let idx = low; idx <= high; idx++) mergedHighlights[idx] = "sorted";

    steps.push({
      stepIndex: steps.length,
      title: `Subarray [${low}...${high}] Merged and Sorted`,
      explanation: `Successfully merged and sorted segment from index ${low} to ${high}.`,
      codeLine: 24,
      data: [...arr],
      highlights: mergedHighlights,
      pointers: { low, high },
      stats: { comparisons, swaps, operations: comparisons + swaps }
    });
  }

  function sort(low, high) {
    if (low < high) {
      const mid = Math.floor(low + (high - low) / 2);

      steps.push({
        stepIndex: steps.length,
        title: `Split Subarray [${low}...${high}] at mid ${mid}`,
        explanation: `Dividing segment into left half [${low}...${mid}] and right half [${mid + 1}...${high}].`,
        codeLine: 5,
        data: [...arr],
        highlights: { [mid]: "pivot" },
        pointers: { low, mid, high },
        stats: { comparisons, swaps, operations: comparisons + swaps }
      });

      sort(low, mid);
      sort(mid + 1, high);
      merge(low, mid, high);
    }
  }

  sort(0, arr.length - 1);

  const finalHighlights = {};
  for (let idx = 0; idx < arr.length; idx++) finalHighlights[idx] = "sorted";

  steps.push({
    stepIndex: steps.length,
    title: "Merge Sort Complete",
    explanation: `All halves recursively merged! Array is fully sorted in guaranteed O(n log n) time.`,
    codeLine: 26,
    data: [...arr],
    highlights: finalHighlights,
    pointers: {},
    stats: { comparisons, swaps, operations: comparisons + swaps }
  });

  return steps;
}

export function generateQuickSortSteps(initialArray) {
  const steps = [];
  const arr = [...initialArray];
  let comparisons = 0;
  let swaps = 0;
  const sortedSet = new Set();

  steps.push({
    stepIndex: 0,
    title: "Start Quick Sort",
    explanation: `Array of size ${arr.length}. Quick Sort partitions elements around a pivot value using Lomuto partition scheme.`,
    codeLine: 2,
    data: [...arr],
    highlights: {},
    pointers: {},
    stats: { comparisons: 0, swaps: 0, operations: 0 }
  });

  function partition(low, high) {
    const pivot = arr[high];
    let i = low - 1;

    steps.push({
      stepIndex: steps.length,
      title: `Select Pivot: arr[${high}] = ${pivot}`,
      explanation: `Chosen pivot = ${pivot} at index ${high}. Boundary pointer i initialized at ${i}.`,
      codeLine: 10,
      data: [...arr],
      highlights: { [high]: "pivot" },
      pointers: { low, high, pivot: high, i },
      stats: { comparisons, swaps, operations: comparisons + swaps }
    });

    for (let j = low; j < high; j++) {
      comparisons++;
      const compHighlights = { [high]: "pivot", [j]: "comparing" };
      if (i >= low) compHighlights[i] = "active";

      steps.push({
        stepIndex: steps.length,
        title: `Compare arr[${j}] (${arr[j]}) with Pivot (${pivot})`,
        explanation: `arr[${j}] = ${arr[j]} <= ${pivot}? ${arr[j] <= pivot ? "Yes: Advance boundary i and swap arr[i] with arr[j]." : "No: Keep in right partition."}`,
        codeLine: 14,
        data: [...arr],
        highlights: compHighlights,
        pointers: { low, high, pivot: high, i, j },
        stats: { comparisons, swaps, operations: comparisons + swaps }
      });

      if (arr[j] <= pivot) {
        i++;
        const prevI = arr[i];
        const prevJ = arr[j];
        arr[i] = prevJ;
        arr[j] = prevI;
        swaps++;

        steps.push({
          stepIndex: steps.length,
          title: `Swap arr[${i}] (${prevI}) and arr[${j}] (${prevJ})`,
          explanation: `Placed ${prevJ} (<= ${pivot}) at index ${i} and ${prevI} at index ${j}.`,
          codeLine: 16,
          data: [...arr],
          highlights: { [i]: "swapping", [j]: "swapping", [high]: "pivot" },
          pointers: { low, high, pivot: high, i, j },
          stats: { comparisons, swaps, operations: comparisons + swaps }
        });
      }
    }

    // Place pivot at i + 1
    const temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;
    swaps++;
    const pi = i + 1;
    sortedSet.add(pi);

    const piHighlights = { [pi]: "sorted" };
    sortedSet.forEach(idx => piHighlights[idx] = "sorted");

    steps.push({
      stepIndex: steps.length,
      title: `Pivot Placed at Permanent Index ${pi}`,
      explanation: `Swapped pivot into position ${pi}. All elements to the left (<= ${arr[pi]}) are partitioned from elements to the right (> ${arr[pi]}).`,
      codeLine: 19,
      data: [...arr],
      highlights: piHighlights,
      pointers: { pi },
      stats: { comparisons, swaps, operations: comparisons + swaps }
    });

    return pi;
  }

  function sort(low, high) {
    if (low < high) {
      const pi = partition(low, high);
      sort(low, pi - 1);
      sort(pi + 1, high);
    } else if (low === high) {
      sortedSet.add(low);
    }
  }

  sort(0, arr.length - 1);

  const finalHighlights = {};
  for (let idx = 0; idx < arr.length; idx++) finalHighlights[idx] = "sorted";

  steps.push({
    stepIndex: steps.length,
    title: "Quick Sort Complete",
    explanation: `All partitions recursively resolved. Array is completely sorted in O(n log n) average time!`,
    codeLine: 21,
    data: [...arr],
    highlights: finalHighlights,
    pointers: {},
    stats: { comparisons, swaps, operations: comparisons + swaps }
  });

  return steps;
}

export function generateHeapSortSteps(initialArray) {
  const steps = [];
  const arr = [...initialArray];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  const sortedSet = new Set();

  steps.push({
    stepIndex: 0,
    title: "Start Heap Sort",
    explanation: `Convert unsorted array of size ${n} into a Max Heap in O(n) time, then repeatedly extract root element.`,
    codeLine: 3,
    data: [...arr],
    highlights: {},
    pointers: {},
    stats: { comparisons: 0, swaps: 0, operations: 0 }
  });

  function heapify(size, root) {
    let largest = root;
    const left = 2 * root + 1;
    const right = 2 * root + 2;

    if (left < size) {
      comparisons++;
      if (arr[left] > arr[largest]) largest = left;
    }
    if (right < size) {
      comparisons++;
      if (arr[right] > arr[largest]) largest = right;
    }

    if (largest !== root) {
      const temp = arr[root];
      arr[root] = arr[largest];
      arr[largest] = temp;
      swaps++;

      steps.push({
        stepIndex: steps.length,
        title: `Heapify Sift Down: Swap index ${root} and ${largest}`,
        explanation: `Violated max-heap property: swapped parent arr[${root}] (${temp}) with larger child arr[${largest}] (${arr[root]}).`,
        codeLine: 18,
        data: [...arr],
        highlights: { [root]: "swapping", [largest]: "swapping" },
        pointers: { root, largest },
        stats: { comparisons, swaps, operations: comparisons + swaps }
      });

      heapify(size, largest);
    }
  }

  // Build max heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i);
  }

  steps.push({
    stepIndex: steps.length,
    title: "Max-Heap Constructed",
    explanation: `Array transformed into Max-Heap! The maximum element (${arr[0]}) is now sitting at root index 0.`,
    codeLine: 6,
    data: [...arr],
    highlights: { 0: "pivot" },
    pointers: { maxRoot: 0 },
    stats: { comparisons, swaps, operations: comparisons + swaps }
  });

  // Extract from heap
  for (let i = n - 1; i > 0; i--) {
    const temp = arr[0];
    arr[0] = arr[i];
    arr[i] = temp;
    swaps++;
    sortedSet.add(i);

    const extHighlights = {};
    sortedSet.forEach(idx => extHighlights[idx] = "sorted");
    extHighlights[0] = "swapping";
    extHighlights[i] = "sorted";

    steps.push({
      stepIndex: steps.length,
      title: `Extract Max to Index ${i}`,
      explanation: `Moved current maximum (${temp}) to sorted index ${i}. Sifting down root to restore max-heap of size ${i}.`,
      codeLine: 11,
      data: [...arr],
      highlights: extHighlights,
      pointers: { sortedIndex: i },
      stats: { comparisons, swaps, operations: comparisons + swaps }
    });

    heapify(i, 0);
  }

  sortedSet.add(0);
  const finalHighlights = {};
  for (let idx = 0; idx < arr.length; idx++) finalHighlights[idx] = "sorted";

  steps.push({
    stepIndex: steps.length,
    title: "Heap Sort Complete",
    explanation: `All elements extracted into sorted order! Guaranteed O(n log n) runtime with O(1) auxiliary space.`,
    codeLine: 14,
    data: [...arr],
    highlights: finalHighlights,
    pointers: {},
    stats: { comparisons, swaps, operations: comparisons + swaps }
  });

  return steps;
}

export function generateKadaneSteps(initialArray) {
  const steps = [];
  const arr = [...initialArray];
  let currentMax = arr[0];
  let maxSoFar = arr[0];
  let start = 0, end = 0, tempStart = 0;

  steps.push({
    stepIndex: 0,
    title: "Initialize Kadane's Algorithm",
    explanation: `Finding maximum contiguous subarray sum. Initialized currentMax = ${currentMax}, maxSoFar = ${maxSoFar}.`,
    codeLine: 3,
    data: [...arr],
    highlights: { 0: "pivot" },
    pointers: { i: 0 },
    stats: { comparisons: 0, swaps: 0, operations: 0 },
    currentMax,
    maxSoFar
  });

  for (let i = 1; i < arr.length; i++) {
    const prevCurrentMax = currentMax;
    if (arr[i] > currentMax + arr[i]) {
      currentMax = arr[i];
      tempStart = i;
    } else {
      currentMax = currentMax + arr[i];
    }

    const isNewGlobalMax = currentMax > maxSoFar;
    if (isNewGlobalMax) {
      maxSoFar = currentMax;
      start = tempStart;
      end = i;
    }

    const stepHighlights = {};
    for (let k = start; k <= end; k++) stepHighlights[k] = "sorted";
    stepHighlights[i] = isNewGlobalMax ? "found" : "comparing";

    steps.push({
      stepIndex: steps.length,
      title: `Evaluate arr[${i}] = ${arr[i]}`,
      explanation: `At index ${i} (${arr[i]}): max(${arr[i]}, ${prevCurrentMax} + ${arr[i]}) = ${currentMax}. ${isNewGlobalMax ? `New maximum subarray sum found: ${maxSoFar} (indices [${start}...${end}])!` : `Max sum so far remains ${maxSoFar}.`}`,
      codeLine: 6,
      data: [...arr],
      highlights: stepHighlights,
      pointers: { i, start, end },
      stats: { comparisons: i, swaps: 0, operations: i },
      currentMax,
      maxSoFar
    });
  }

  const finalHighlights = {};
  for (let k = start; k <= end; k++) finalHighlights[k] = "found";

  steps.push({
    stepIndex: steps.length,
    title: "Kadane's Algorithm Complete",
    explanation: `Maximum contiguous subarray sum is ${maxSoFar}, spanning indices [${start} to ${end}].`,
    codeLine: 8,
    data: [...arr],
    highlights: finalHighlights,
    pointers: { start, end },
    stats: { comparisons: arr.length - 1, swaps: 0, operations: arr.length - 1 },
    currentMax,
    maxSoFar
  });

  return steps;
}