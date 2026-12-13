// Data Structures Step Generators (Linked List, Stack, Queue, Tree, Graph, DP)

export function generateLinkedListSteps(initialValues = [10, 20, 30, 40], deleteTarget = null) {
  const steps = [];
  let nodes = (initialValues || []).map((val, idx) => ({
    id: `node-${idx}-${val}`,
    val,
    highlight: "default"
  }));

  if (nodes.length === 0) {
    return [{
      stepIndex: 0,
      title: "Empty Linked List",
      explanation: "List is empty (head = null).",
      nodes: [],
      pointers: {},
      stats: { size: 0 }
    }];
  }

  steps.push({
    stepIndex: 0,
    title: "Initial Linked List",
    explanation: `Singly linked list with ${nodes.length} nodes. Head points to node ${nodes[0]?.val}.`,
    nodes: JSON.parse(JSON.stringify(nodes)),
    pointers: { head: 0 },
    stats: { size: nodes.length }
  });

  // Action: Traverse list
  for (let i = 0; i < nodes.length; i++) {
    const currentNodes = JSON.parse(JSON.stringify(nodes));
    currentNodes[i].highlight = "active";
    steps.push({
      stepIndex: steps.length,
      title: `Traverse Node: ${nodes[i].val}`,
      explanation: `Current pointer at index ${i} with value ${nodes[i].val}. Following next pointer -> ${i < nodes.length - 1 ? nodes[i + 1].val : 'null'}.`,
      nodes: currentNodes,
      pointers: { head: 0, curr: i },
      stats: { size: nodes.length }
    });
  }

  // Action: Insert node at head
  const newNodeHead = { id: `node-new-5`, val: 5, highlight: "pivot" };
  nodes.unshift(newNodeHead);
  steps.push({
    stepIndex: steps.length,
    title: "Insert New Node at Head (val = 5)",
    explanation: `Created new node(5). Rewired newNode.next = head, then head = newNode. Operation completes in O(1) time.`,
    nodes: JSON.parse(JSON.stringify(nodes)),
    pointers: { head: 0, newNode: 0 },
    stats: { size: nodes.length }
  });

  // Action: Insert node at tail
  const newNodeTail = { id: `node-new-50`, val: 50, highlight: "pivot" };
  nodes.push(newNodeTail);
  steps.push({
    stepIndex: steps.length,
    title: "Insert New Node at Tail (val = 50)",
    explanation: `Traversed to last node and set lastNode.next = newNode(50). List now has ${nodes.length} nodes.`,
    nodes: JSON.parse(JSON.stringify(nodes)),
    pointers: { head: 0, tail: nodes.length - 1 },
    stats: { size: nodes.length }
  });

  // Action: Delete target node (pick an existing node if 20 is absent)
  const targetVal = deleteTarget !== null
    ? deleteTarget
    : nodes.some((n) => n.val === 20)
    ? 20
    : nodes[Math.floor(nodes.length / 2)].val;

  appendLinkedListDeletionSteps(steps, nodes, targetVal);

  return steps;
}

export function generateLinkedListDeletionSteps(initialValues = [10, 20, 30, 40], targetVal = 20) {
  const steps = [];
  const nodes = (initialValues || []).map((val, idx) => ({
    id: `node-${idx}-${val}`,
    val,
    highlight: "default",
  }));

  if (nodes.length === 0) {
    return [{
      stepIndex: 0,
      title: "Empty Linked List",
      explanation: `Cannot delete ${targetVal}: list is empty (head = null).`,
      nodes: [],
      pointers: {},
      stats: { size: 0 },
    }];
  }

  steps.push({
    stepIndex: 0,
    title: "Initial Linked List",
    explanation: `Preparing to delete value ${targetVal} from list of size ${nodes.length}.`,
    nodes: JSON.parse(JSON.stringify(nodes)),
    pointers: { head: 0 },
    stats: { size: nodes.length },
  });

  appendLinkedListDeletionSteps(steps, nodes, targetVal);
  return steps;
}

function appendLinkedListDeletionSteps(steps, nodes, targetVal) {
  const targetIdx = nodes.findIndex((n) => n.val === targetVal);

  if (targetIdx === -1) {
    steps.push({
      stepIndex: steps.length,
      title: `Delete Node (${targetVal}): Not Found`,
      explanation: `Traversed list; value ${targetVal} was not found. Linked list remains unchanged.`,
      nodes: JSON.parse(JSON.stringify(nodes)),
      pointers: { head: 0 },
      stats: { size: nodes.length },
    });
    return;
  }

  // Highlight node to delete BEFORE unlinking
  const locateNodes = JSON.parse(JSON.stringify(nodes));
  locateNodes[targetIdx].highlight = "active";
  const locatePointers = targetIdx > 0 ? { prev: targetIdx - 1, curr: targetIdx } : { head: 0, curr: 0 };
  steps.push({
    stepIndex: steps.length,
    title: `Locate Node to Delete (${targetVal})`,
    explanation:
      targetIdx === 0
        ? `Target ${targetVal} is at the head (index 0). Prepare to advance head = head.next.`
        : `Found target ${targetVal} at index ${targetIdx} (after prev = ${nodes[targetIdx - 1].val}).`,
    nodes: locateNodes,
    pointers: locatePointers,
    stats: { size: nodes.length },
  });

  const wasOnlyNode = nodes.length === 1;
  const wasHead = targetIdx === 0;
  const wasTail = targetIdx === nodes.length - 1;
  nodes.splice(targetIdx, 1);

  let explanation = "";
  let pointers = {};
  if (wasOnlyNode) {
    explanation = `Deleted only remaining node (${targetVal}). Set head = null; list is now empty.`;
  } else if (wasHead) {
    explanation = `Deleted head node (${targetVal}). Updated head to point to ${nodes[0].val}.`;
    pointers = { head: 0 };
  } else if (wasTail) {
    explanation = `Deleted tail node (${targetVal}). Updated prev (${nodes[nodes.length - 1].val}).next = null.`;
    pointers = { head: 0, tail: nodes.length - 1 };
  } else {
    explanation = `Deleted middle node (${targetVal}). Pointed prev (${nodes[targetIdx - 1].val}).next to ${nodes[targetIdx].val}.`;
    pointers = { head: 0, prev: targetIdx - 1 };
  }

  steps.push({
    stepIndex: steps.length,
    title: `Delete Node (${targetVal}) Complete`,
    explanation,
    nodes: JSON.parse(JSON.stringify(nodes)),
    pointers,
    stats: { size: nodes.length },
  });
}

export function generateStackSteps() {
  const steps = [];
  const maxCap = 6;
  const stack = [];

  steps.push({
    stepIndex: 0,
    title: "Initialize Empty Stack",
    explanation: `Created array-backed stack with capacity = ${maxCap}. Top pointer = -1 (empty).`,
    items: [...stack],
    top: -1,
    maxCapacity: maxCap,
    action: "init"
  });

  const pushes = [15, 30, 45, 60];
  for (const val of pushes) {
    stack.push(val);
    steps.push({
      stepIndex: steps.length,
      title: `Push: ${val}`,
      explanation: `Incremented top = ${stack.length - 1}. Placed element ${val} at the top of the stack. O(1) time.`,
      items: [...stack],
      top: stack.length - 1,
      maxCapacity: maxCap,
      action: "push",
      highlightItem: val
    });
  }

  // Peek
  steps.push({
    stepIndex: steps.length,
    title: `Peek: Inspect Top Element (${stack[stack.length - 1]})`,
    explanation: `Peek reads top element without removing it. Value is ${stack[stack.length - 1]}.`,
    items: [...stack],
    top: stack.length - 1,
    maxCapacity: maxCap,
    action: "peek",
    highlightItem: stack[stack.length - 1]
  });

  // Pop
  const popped1 = stack.pop();
  steps.push({
    stepIndex: steps.length,
    title: `Pop: Removed ${popped1}`,
    explanation: `Popped top element ${popped1}. Top pointer decremented to index ${stack.length - 1}. O(1) time.`,
    items: [...stack],
    top: stack.length - 1,
    maxCapacity: maxCap,
    action: "pop",
    poppedVal: popped1
  });

  const popped2 = stack.pop();
  steps.push({
    stepIndex: steps.length,
    title: `Pop: Removed ${popped2}`,
    explanation: `Popped top element ${popped2}. Stack size is now ${stack.length}.`,
    items: [...stack],
    top: stack.length - 1,
    maxCapacity: maxCap,
    action: "pop",
    poppedVal: popped2
  });

  return steps;
}

export function generateQueueSteps() {
  const steps = [];
  const maxCap = 6;
  let queue = [];
  let front = 0;
  let rear = -1;

  steps.push({
    stepIndex: 0,
    title: "Initialize Queue",
    explanation: `FIFO Queue with max capacity = ${maxCap}. Elements enter from rear, exit from front.`,
    items: [...queue],
    front: 0,
    rear: -1,
    maxCapacity: maxCap,
    action: "init"
  });

  const enqueues = [10, 25, 40, 55];
  for (const val of enqueues) {
    queue.push(val);
    rear++;
    steps.push({
      stepIndex: steps.length,
      title: `Enqueue: ${val}`,
      explanation: `Added element ${val} to rear of queue at index ${rear}. Size = ${queue.length}.`,
      items: [...queue],
      front: 0,
      rear,
      maxCapacity: maxCap,
      action: "enqueue",
      highlightItem: val
    });
  }

  // Dequeue
  const dequeued1 = queue.shift();
  rear--;
  steps.push({
    stepIndex: steps.length,
    title: `Dequeue: Removed ${dequeued1}`,
    explanation: `Removed oldest element ${dequeued1} from front of queue. FIFO invariant maintained.`,
    items: [...queue],
    front: 0,
    rear,
    maxCapacity: maxCap,
    action: "dequeue",
    dequeuedVal: dequeued1
  });

  // Enqueue another
  queue.push(70);
  rear++;
  steps.push({
    stepIndex: steps.length,
    title: `Enqueue: 70`,
    explanation: `Appended 70 at the rear of queue. Current front is ${queue[0]}.`,
    items: [...queue],
    front: 0,
    rear,
    maxCapacity: maxCap,
    action: "enqueue",
    highlightItem: 70
  });

  return steps;
}

export function generateCircularQueueSteps(capacity = 5, ops = null) {
  const cap = Math.max(2, capacity);
  const slots = new Array(cap).fill(null);
  let front = -1;
  let rear = -1;
  let size = 0;
  const steps = [];

  const snap = (title, explanation, action, extra = {}) => {
    steps.push({
      stepIndex: steps.length,
      title,
      explanation,
      isCircular: true,
      slots: [...slots],
      items: slots.filter((v) => v !== null),
      front,
      rear,
      size,
      maxCapacity: cap,
      action,
      ...extra,
    });
  };

  snap(
    "Initialize Circular Queue",
    `Fixed-capacity (${cap}) circular buffer initialized. front = -1, rear = -1, size = 0.`,
    "init"
  );

  const operations = ops || [
    { type: "dequeue" },
    { type: "enqueue", val: 10 },
    { type: "enqueue", val: 20 },
    { type: "enqueue", val: 30 },
    { type: "enqueue", val: 40 },
    { type: "enqueue", val: 50 },
    { type: "enqueue", val: 60 },
    { type: "dequeue" },
    { type: "dequeue" },
    { type: "enqueue", val: 60 },
    { type: "enqueue", val: 70 },
  ];

  for (const op of operations) {
    if (op.type === "enqueue") {
      if (size === cap) {
        snap(
          `Queue Full: Cannot Enqueue ${op.val}`,
          `Buffer is full (size = ${size}/${cap}, (rear + 1) % ${cap} == front). Enqueue ${op.val} rejected.`,
          "overflow"
        );
        continue;
      }
      if (size === 0) {
        front = 0;
        rear = 0;
      } else {
        rear = (rear + 1) % cap;
      }
      const wrapped = size > 0 && rear === 0;
      slots[rear] = op.val;
      size++;
      snap(
        wrapped ? `Enqueue ${op.val} (Rear Wrapped to 0)` : `Enqueue ${op.val}`,
        `${wrapped ? "Rear wrapped around using (rear + 1) % capacity! " : ""}Placed ${op.val} at slot[${rear}]. front=${front}, rear=${rear}, size=${size}/${cap}.`,
        "enqueue",
        { highlightItem: op.val }
      );
    } else if (op.type === "dequeue") {
      if (size === 0) {
        snap(
          "Queue Empty: Cannot Dequeue",
          "Buffer is empty (front == -1, size = 0). Dequeue underflow prevented.",
          "underflow"
        );
        continue;
      }
      const removed = slots[front];
      const oldFront = front;
      slots[front] = null;
      size--;
      if (size === 0) {
        front = -1;
        rear = -1;
      } else {
        front = (front + 1) % cap;
      }
      snap(
        `Dequeue ${removed} from slot[${oldFront}]`,
        `Removed ${removed} from slot[${oldFront}]. ${size === 0 ? "Queue is now empty (front = -1, rear = -1)." : `Advanced front = (${oldFront} + 1) % ${cap} = ${front}.`}`,
        "dequeue",
        { dequeuedVal: removed }
      );
    }
  }

  return steps;
}

export function generateTreeTraversalSteps(traversalType = "inorder") {
  // Tree structure:
  //         10
  //       /    \
  //      5      15
  //     / \    /  \
  //    2   7  12  18

  const treeNodes = [
    { id: 10, val: 10, left: 5, right: 15, x: 200, y: 30 },
    { id: 5, val: 5, left: 2, right: 7, x: 100, y: 100 },
    { id: 15, val: 15, left: 12, right: 18, x: 300, y: 100 },
    { id: 2, val: 2, left: null, right: null, x: 50, y: 170 },
    { id: 7, val: 7, left: null, right: null, x: 150, y: 170 },
    { id: 12, val: 12, left: null, right: null, x: 250, y: 170 },
    { id: 18, val: 18, left: null, right: null, x: 350, y: 170 },
  ];

  const orderMap = {
    inorder: [2, 5, 7, 10, 12, 15, 18],
    preorder: [10, 5, 2, 7, 15, 12, 18],
    postorder: [2, 7, 5, 12, 18, 15, 10],
    levelorder: [10, 5, 15, 2, 7, 12, 18]
  };

  const targetOrder = orderMap[traversalType] || orderMap.inorder;
  const steps = [];
  const visited = [];

  steps.push({
    stepIndex: 0,
    title: `Start ${traversalType.toUpperCase()} Traversal`,
    explanation: `Beginning ${traversalType} traversal of Binary Search Tree. Root node is 10.`,
    nodes: treeNodes,
    currentNodeId: null,
    visitedNodes: [],
    traversalType
  });

  for (let i = 0; i < targetOrder.length; i++) {
    const currentVal = targetOrder[i];
    visited.push(currentVal);

    steps.push({
      stepIndex: steps.length,
      title: `Visit Node: ${currentVal}`,
      explanation: `${traversalType.toUpperCase()}: Visited node ${currentVal}. Output sequence: [${visited.join(", ")}].`,
      nodes: treeNodes,
      currentNodeId: currentVal,
      visitedNodes: [...visited],
      traversalType
    });
  }

  steps.push({
    stepIndex: steps.length,
    title: `${traversalType.toUpperCase()} Traversal Complete`,
    explanation: `Finished visiting all ${treeNodes.length} nodes in ${traversalType} order: [${visited.join(", ")}].`,
    nodes: treeNodes,
    currentNodeId: null,
    visitedNodes: [...visited],
    traversalType
  });

  return steps;
}

export function generateGraphSteps(algorithm = "bfs", startNode = "A") {
  const nodes = [
    { id: "A", label: "A", x: 80, y: 100 },
    { id: "B", label: "B", x: 200, y: 50 },
    { id: "C", label: "C", x: 200, y: 150 },
    { id: "D", label: "D", x: 320, y: 70 },
    { id: "E", label: "E", x: 320, y: 170 },
    { id: "F", label: "F", x: 420, y: 110 },
  ];

  const edges = [
    { u: "A", v: "B", weight: 4 },
    { u: "A", v: "C", weight: 2 },
    { u: "B", v: "D", weight: 5 },
    { u: "C", v: "D", weight: 8 },
    { u: "C", v: "E", weight: 3 },
    { u: "D", v: "E", weight: 1 },
    { u: "D", v: "F", weight: 6 },
    { u: "E", v: "F", weight: 2 }
  ];

  const steps = [];

  if (algorithm === "bfs") {
    const visited = new Set();
    const queue = [startNode];
    visited.add(startNode);
    const visitOrder = [];

    steps.push({
      stepIndex: 0,
      title: "Initialize BFS",
      explanation: `Enqueue start node ${startNode}. Marked as visited.`,
      nodes,
      edges,
      visited: Array.from(visited),
      queue: [...queue],
      currentNode: startNode,
      activeEdge: null
    });

    const adj = {
      A: ["B", "C"],
      B: ["A", "D"],
      C: ["A", "D", "E"],
      D: ["B", "C", "E", "F"],
      E: ["C", "D", "F"],
      F: ["D", "E"]
    };

    while (queue.length > 0) {
      const u = queue.shift();
      visitOrder.push(u);

      steps.push({
        stepIndex: steps.length,
        title: `Dequeue & Process Vertex ${u}`,
        explanation: `Popped ${u} from queue. Visiting its unvisited neighbors.`,
        nodes,
        edges,
        visited: Array.from(visited),
        queue: [...queue],
        currentNode: u,
        activeEdge: null
      });

      for (const v of adj[u] || []) {
        if (!visited.has(v)) {
          visited.add(v);
          queue.push(v);

          steps.push({
            stepIndex: steps.length,
            title: `Discover Neighbor ${v}`,
            explanation: `Explored edge (${u} -> ${v}). Node ${v} marked visited and pushed to queue.`,
            nodes,
            edges,
            visited: Array.from(visited),
            queue: [...queue],
            currentNode: u,
            activeEdge: { u, v }
          });
        }
      }
    }

    steps.push({
      stepIndex: steps.length,
      title: "BFS Traversal Finished",
      explanation: `All reachable vertices discovered! Exploration order: [${visitOrder.join(" -> ")}].`,
      nodes,
      edges,
      visited: Array.from(visited),
      queue: [],
      currentNode: null,
      activeEdge: null
    });
  } else if (algorithm === "dfs") {
    const adj = {
      A: ["B", "C"],
      B: ["A", "D"],
      C: ["A", "D", "E"],
      D: ["B", "C", "E", "F"],
      E: ["C", "D", "F"],
      F: ["D", "E"]
    };
    const visited = new Set();
    const visitOrder = [];
    const callStack = [startNode];

    steps.push({
      stepIndex: 0,
      title: "Initialize DFS",
      explanation: `Start Depth-First Search at vertex ${startNode}. Exploring deepest unvisited neighbor first.`,
      nodes,
      edges,
      visited: [],
      queue: [...callStack],
      currentNode: startNode,
      activeEdge: null
    });

    function dfs(u) {
      visited.add(u);
      visitOrder.push(u);

      steps.push({
        stepIndex: steps.length,
        title: `Visit Vertex ${u}`,
        explanation: `Marked ${u} as visited. Current DFS order: [${visitOrder.join(" -> ")}].`,
        nodes,
        edges,
        visited: Array.from(visited),
        queue: [...callStack],
        currentNode: u,
        activeEdge: null
      });

      for (const v of adj[u] || []) {
        if (!visited.has(v)) {
          callStack.push(v);
          steps.push({
            stepIndex: steps.length,
            title: `Traverse Edge (${u} -> ${v})`,
            explanation: `Neighbor ${v} is unvisited. Recursing deeper from ${u} to ${v}.`,
            nodes,
            edges,
            visited: Array.from(visited),
            queue: [...callStack],
            currentNode: u,
            activeEdge: { u, v }
          });

          dfs(v);
          callStack.pop();

          steps.push({
            stepIndex: steps.length,
            title: `Backtrack to ${u}`,
            explanation: `Finished exploring subtree of ${v}; backtracked to ${u}.`,
            nodes,
            edges,
            visited: Array.from(visited),
            queue: [...callStack],
            currentNode: u,
            activeEdge: null
          });
        }
      }
    }

    dfs(startNode);

    steps.push({
      stepIndex: steps.length,
      title: "DFS Traversal Finished",
      explanation: `All reachable vertices visited! DFS order: [${visitOrder.join(" -> ")}].`,
      nodes,
      edges,
      visited: Array.from(visited),
      queue: [],
      currentNode: null,
      activeEdge: null
    });
  } else if (algorithm === "dijkstra") {
    return generateDijkstraSteps(nodes, edges, startNode);
  }

  return steps;
}

export function generateDijkstraSteps(nodes, edges, startNode = "A") {
  const steps = [];
  const dist = {};
  const parent = {};
  for (const n of nodes) {
    dist[n.id] = n.id === startNode ? 0 : Infinity;
    parent[n.id] = null;
  }
  const visited = new Set();

  steps.push({
    stepIndex: 0,
    title: "Initialize Dijkstra's Algorithm",
    explanation: `Set dist[${startNode}] = 0, all other distances = ∞. Min-Heap tracks shortest tentative distance.`,
    nodes,
    edges,
    distances: { ...dist },
    visited: [],
    currentNode: startNode,
    activeEdge: null,
  });

  // Build undirected weighted adjacency list directly from edges
  const adjWeighted = {};
  for (const n of nodes) adjWeighted[n.id] = [];
  for (const { u, v, weight } of edges) {
    const w = weight ?? 1;
    if (adjWeighted[u]) adjWeighted[u].push({ v, w });
    if (adjWeighted[v]) adjWeighted[v].push({ v: u, w });
  }

  for (let count = 0; count < nodes.length; count++) {
    let u = null;
    let minD = Infinity;
    for (const node of nodes) {
      if (!visited.has(node.id) && dist[node.id] < minD) {
        minD = dist[node.id];
        u = node.id;
      }
    }

    if (!u || minD === Infinity) break;
    visited.add(u);

    steps.push({
      stepIndex: steps.length,
      title: `Settle Vertex ${u} (Shortest distance: ${dist[u]})`,
      explanation: `Picked vertex ${u} with minimum tentative distance ${dist[u]}. Relaxing adjacent edges...`,
      nodes,
      edges,
      distances: { ...dist },
      visited: Array.from(visited),
      currentNode: u,
      activeEdge: null,
    });

    for (const { v, w } of adjWeighted[u] || []) {
      if (!visited.has(v) && dist[u] + w < dist[v]) {
        const oldDist = dist[v];
        dist[v] = dist[u] + w;
        parent[v] = u;

        steps.push({
          stepIndex: steps.length,
          title: `Relax Edge (${u} -> ${v}, w=${w})`,
          explanation: `Relaxed: dist[${v}] improved from ${oldDist === Infinity ? "∞" : oldDist} to ${dist[v]} (${dist[u]} + ${w}).`,
          nodes,
          edges,
          distances: { ...dist },
          visited: Array.from(visited),
          currentNode: u,
          activeEdge: { u, v },
        });
      }
    }
  }

  // Reconstruct shortest paths from startNode
  const paths = {};
  for (const n of nodes) {
    if (dist[n.id] === Infinity) {
      paths[n.id] = null;
      continue;
    }
    const path = [];
    let cur = n.id;
    while (cur !== null) {
      path.unshift(cur);
      cur = parent[cur];
    }
    paths[n.id] = path;
  }

  steps.push({
    stepIndex: steps.length,
    title: "Dijkstra's Algorithm Complete",
    explanation: `Shortest paths from source ${startNode} finalized: ${Object.entries(dist)
      .map(([k, v]) => `${k}:${v === Infinity ? "∞" : v}`)
      .join(", ")}.`,
    nodes,
    edges,
    distances: { ...dist },
    paths,
    visited: Array.from(visited),
    currentNode: null,
    activeEdge: null,
  });

  return steps;
}

export function generateDPKnapsackSteps(weights = [2, 3, 4], values = [3, 4, 5], capacity = 5) {
  const steps = [];
  const n = weights.length;
  const dp = Array.from({ length: n + 1 }, () => Array(capacity + 1).fill(0));

  steps.push({
    stepIndex: 0,
    title: "Initialize 0/1 Knapsack DP Table",
    explanation: `Created table dp[${n + 1}][${capacity + 1}]. Row 0 (0 items) and Col 0 (0 capacity) initialized to 0.`,
    dpTable: JSON.parse(JSON.stringify(dp)),
    weights,
    values,
    capacity,
    currentCell: null,
    formula: "dp[i][w] = max(val[i-1] + dp[i-1][w - wt[i-1]], dp[i-1][w])"
  });

  for (let i = 1; i <= n; i++) {
    const wt = weights[i - 1];
    const val = values[i - 1];

    for (let w = 1; w <= capacity; w++) {
      let explanation = "";
      if (wt <= w) {
        const includeVal = val + dp[i - 1][w - wt];
        const excludeVal = dp[i - 1][w];
        dp[i][w] = Math.max(includeVal, excludeVal);
        explanation = `Item ${i} (wt=${wt}, val=${val}) fits in capacity ${w}. Max(Include: ${val} + dp[${i-1}][${w-wt}] (${includeVal}), Exclude: dp[${i-1}][${w}] (${excludeVal})) = ${dp[i][w]}.`;
      } else {
        dp[i][w] = dp[i - 1][w];
        explanation = `Item ${i} (wt=${wt}) is heavier than current capacity ${w}. Must exclude: dp[${i}][${w}] = dp[${i-1}][${w}] = ${dp[i][w]}.`;
      }

      steps.push({
        stepIndex: steps.length,
        title: `Compute dp[${i}][${w}]`,
        explanation,
        dpTable: JSON.parse(JSON.stringify(dp)),
        weights,
        values,
        capacity,
        currentCell: { i, w },
        formula: wt <= w ? `max(${val} + dp[${i-1}][${w-wt}], dp[${i-1}][${w}]) = ${dp[i][w]}` : `dp[${i-1}][${w}] = ${dp[i][w]}`
      });
    }
  }

  steps.push({
    stepIndex: steps.length,
    title: "Knapsack DP Complete",
    explanation: `Maximum value achievable within capacity ${capacity} is ${dp[n][capacity]} (at dp[${n}][${capacity}]).`,
    dpTable: JSON.parse(JSON.stringify(dp)),
    weights,
    values,
    capacity,
    currentCell: { i: n, w: capacity },
    formula: `Result = ${dp[n][capacity]}`
  });

  return steps;
}
