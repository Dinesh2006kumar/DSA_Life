// Java Implementations and Complete Content for Graphs Module

export const GRAPHS_IMPLEMENTATIONS = {
  "graph-representation": {
    id: "graph-representation",
    title: "Graph Representation (Adjacency Matrix vs Adjacency List)",
    category: "graphs",
    categoryTitle: "Graphs",
    subcategory: "Graph Fundamentals",
    slug: "graph-representation",
    difficulty: "Beginner",
    hasVisualizer: false,
    shortDescription: "Foundational techniques for encoding vertices and edges in memory: space-dense 2D Adjacency Matrices vs memory-efficient Adjacency Lists with dynamic neighbor arrays.",
    problemStatement: "Implement a graph data structure supporting addition of directed and undirected edges, querying edge presence between two nodes, and printing all incident neighbors using both Adjacency Matrix and Adjacency List representations.",
    realWorldApplication: "Social network follower graphs (Twitter, LinkedIn), Google Maps road intersection networks, airline flight route matrices, and web link hyperlink crawlers.",
    prerequisites: ["2D arrays in Java", "ArrayList and LinkedList collections", "Graph vertices and edges terminology"],
    stepByStepExplanation: [
      "Adjacency Matrix: Allocate a 2D integer array `matrix[V][V]`. An edge from u to v sets `matrix[u][v] = 1` (or weight).",
      "Adjacency List: Allocate an array or List of Lists `List<List<Integer>> adj = new ArrayList<>(V)`. An edge (u, v) appends v to `adj.get(u)`.",
      "Matrix gives O(1) edge lookup time but consumes O(V^2) memory regardless of edge density.",
      "List consumes O(V + E) memory, making it the industry standard for sparse graphs where E << V^2.",
      "Implement edge addition, neighbor iteration, and edge check in both formats."
    ],
    pseudocode: `class AdjMatrix:
    matrix = 2D array of size V x V
    function addEdge(u, v):
        matrix[u][v] = 1
        matrix[v][u] = 1 // if undirected

class AdjList:
    adj = array of Lists of size V
    function addEdge(u, v):
        adj[u].append(v)
        adj[v].append(u)`,
    javaImplementation: `import java.util.*;

public class GraphRepresentation {
    // 1. Adjacency Matrix Representation
    static class GraphMatrix {
        private int vertices;
        private int[][] matrix;

        public GraphMatrix(int vertices) {
            this.vertices = vertices;
            this.matrix = new int[vertices][vertices];
        }

        public void addEdge(int u, int v, boolean directed) {
            matrix[u][v] = 1;
            if (!directed) {
                matrix[v][u] = 1;
            }
        }

        public boolean hasEdge(int u, int v) {
            return matrix[u][v] == 1;
        }

        public void printMatrix() {
            System.out.println("--- Adjacency Matrix (O(V^2) Space) ---");
            for (int i = 0; i < vertices; i++) {
                for (int j = 0; j < vertices; j++) {
                    System.out.print(matrix[i][j] + " ");
                }
                System.out.println();
            }
        }
    }

    // 2. Adjacency List Representation (Recommended for Sparse Graphs)
    static class GraphList {
        private int vertices;
        private List<List<Integer>> adjList;

        public GraphList(int vertices) {
            this.vertices = vertices;
            adjList = new ArrayList<>(vertices);
            for (int i = 0; i < vertices; i++) {
                adjList.add(new ArrayList<>());
            }
        }

        public void addEdge(int u, int v, boolean directed) {
            adjList.get(u).add(v);
            if (!directed) {
                adjList.get(v).add(u);
            }
        }

        public List<Integer> getNeighbors(int u) {
            return adjList.get(u);
        }

        public void printList() {
            System.out.println("--- Adjacency List (O(V + E) Space) ---");
            for (int i = 0; i < vertices; i++) {
                System.out.println("Node " + i + " -> " + adjList.get(i));
            }
        }
    }

    public static void main(String[] args) {
        int V = 5; // 5 vertices (0 through 4)

        GraphMatrix matrixGraph = new GraphMatrix(V);
        GraphList listGraph = new GraphList(V);

        // Edges: (0-1), (0-4), (1-2), (1-3), (1-4), (2-3), (3-4)
        int[][] edges = {
            {0, 1}, {0, 4}, {1, 2}, {1, 3}, {1, 4}, {2, 3}, {3, 4}
        };

        for (int[] edge : edges) {
            matrixGraph.addEdge(edge[0], edge[1], false);
            listGraph.addEdge(edge[0], edge[1], false);
        }

        matrixGraph.printMatrix();
        System.out.println("Matrix hasEdge(0, 1): " + matrixGraph.hasEdge(0, 1));
        System.out.println("Matrix hasEdge(0, 2): " + matrixGraph.hasEdge(0, 2));

        System.out.println();
        listGraph.printList();
        System.out.println("Neighbors of Node 1: " + listGraph.getNeighbors(1));
    }
}`,
    sampleInput: "V = 5 vertices; Undirected edges: (0, 1), (0, 4), (1, 2), (1, 3), (1, 4), (2, 3), (3, 4)",
    expectedOutput: "--- Adjacency Matrix (O(V^2) Space) ---\n0 1 0 0 1 \n1 0 1 1 1 \n0 1 0 1 0 \n0 1 1 0 1 \n1 1 0 1 0 \nMatrix hasEdge(0, 1): true\nMatrix hasEdge(0, 2): false\n\n--- Adjacency List (O(V + E) Space) ---\nNode 0 -> [1, 4]\nNode 1 -> [0, 2, 3, 4]\nNode 2 -> [1, 3]\nNode 3 -> [1, 2, 4]\nNode 4 -> [0, 1, 3]\nNeighbors of Node 1: [0, 2, 3, 4]",
    codeExplanation: "1. `GraphMatrix` instantiates an integer 2D grid where entry `matrix[u][v] == 1` confirms an edge in O(1) query time.\n2. `GraphList` uses an array of dynamic `ArrayList`s where each node only stores pointers to adjacent active connections.\n3. In real-world graphs (e.g. 1 million users with 200 friends each), Matrix would demand 10^12 integers (~4 TB memory), while List requires only ~200 million integers (~800 MB).",
    timeComplexity: {
      best: "Matrix: O(1) edge lookup, O(V) neighbor scan. List: O(deg(u)) edge lookup, O(deg(u)) neighbor scan.",
      average: "List operations scale with vertex degree; Matrix operations scale with total V.",
      worst: "Matrix construction: O(V^2). List construction: O(V + E).",
      note: "Choose Adjacency List for sparse graphs (E << V^2); choose Matrix for dense graphs (E ≈ V^2)."
    },
    spaceComplexity: {
      value: "Matrix: O(V^2), List: O(V + E)",
      note: "Adjacency List is optimal for memory in 99% of algorithmic problems."
    },
    advantages: [
      "Adjacency Matrix allows O(1) edge existence queries.",
      "Adjacency List uses minimal memory proportional only to actual connections.",
      "Adjacency List allows fast iteration over existing neighbors without iterating empty entries."
    ],
    limitations: [
      "Adjacency Matrix consumes excessive memory for sparse networks.",
      "Adjacency List takes O(degree) to check whether a specific edge (u, v) exists."
    ],
    edgeCases: [
      "Disconnected components with isolated vertices (degree = 0).",
      "Self-loops and multiple parallel edges handled via multigraph representations.",
      "Zero edges in graph: correctly allocates memory with no null pointer exceptions."
    ],
    practiceProblems: [
      { title: "133. Clone Graph", difficulty: "Medium", link: "https://leetcode.com/problems/clone-graph/" },
      { title: "1791. Find Center of Star Graph", difficulty: "Easy", link: "https://leetcode.com/problems/find-center-of-star-graph/" },
      { title: "997. Find the Town Judge", difficulty: "Easy", link: "https://leetcode.com/problems/find-the-town-judge/" }
    ]
  },

  "bfs-traversal": {
    id: "bfs-traversal",
    title: "Breadth-First Search (BFS) & Shortest Path in Unweighted Graphs",
    category: "graphs",
    categoryTitle: "Graphs",
    subcategory: "Graph Traversals",
    slug: "bfs-traversal",
    difficulty: "Medium",
    hasVisualizer: true,
    shortDescription: "Layer-by-layer graph exploration utilizing a FIFO queue, guaranteeing the minimum edge distance / shortest path in unweighted networks.",
    problemStatement: "Given an undirected or directed unweighted graph and a starting vertex S, explore all reachable vertices layer by layer using BFS and calculate the shortest distance (in number of edges) from S to every other reachable node.",
    realWorldApplication: "Social networks (Degrees of Separation / LinkedIn 1st, 2nd, 3rd degree connections), GPS routing on unweighted grids, web scrapers (crawling links depth by depth), and peer-to-peer torrent peer discovery.",
    prerequisites: ["Queue data structure", "Adjacency List graph representation", "Visited tracking sets or arrays"],
    stepByStepExplanation: [
      "Initialize a `boolean[] visited` array of size V and an integer `int[] distance` array filled with -1.",
      "Initialize a FIFO Queue: mark starting vertex S as visited, set `distance[S] = 0`, and enqueue S.",
      "While queue is not empty: dequeue current vertex `curr`.",
      "For each adjacent neighbor `nbr` of `curr`: if `nbr` has not been visited, mark `visited[nbr] = true`, set `distance[nbr] = distance[curr] + 1`, and enqueue `nbr`.",
      "Repeat until all reachable vertices are exhausted. Any vertex with distance -1 is in an unreachable disconnected component."
    ],
    pseudocode: `function BFS(graph, start):
    visited = array of false
    distance = array of -1
    queue = [start]
    visited[start] = true
    distance[start] = 0
    while queue is not empty:
        u = queue.dequeue()
        for v in graph.neighbors(u):
            if not visited[v]:
                visited[v] = true
                distance[v] = distance[u] + 1
                queue.enqueue(v)
    return distance`,
    javaImplementation: `import java.util.*;

public class GraphBFS {
    public static class BFSResult {
        public List<Integer> traversalOrder;
        public int[] distances;

        public BFSResult(List<Integer> order, int[] dist) {
            this.traversalOrder = order;
            this.distances = dist;
        }
    }

    public static BFSResult bfs(int vertices, List<List<Integer>> adj, int source) {
        boolean[] visited = new boolean[vertices];
        int[] distance = new int[vertices];
        Arrays.fill(distance, -1);

        Queue<Integer> queue = new LinkedList<>();
        List<Integer> order = new ArrayList<>();

        // Initialize source
        visited[source] = true;
        distance[source] = 0;
        queue.offer(source);

        while (!queue.isEmpty()) {
            int curr = queue.poll();
            order.add(curr);

            for (int neighbor : adj.get(curr)) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    distance[neighbor] = distance[curr] + 1;
                    queue.offer(neighbor);
                }
            }
        }

        return new BFSResult(order, distance);
    }

    public static void main(String[] args) {
        int V = 6;
        List<List<Integer>> adj = new ArrayList<>(V);
        for (int i = 0; i < V; i++) adj.add(new ArrayList<>());

        // Connect graph edges
        // 0 -- 1 -- 3
        // |    |    |
        // 2 ---+ -- 4
        // (Node 5 is disconnected)
        int[][] edges = {
            {0, 1}, {0, 2}, {1, 2}, {1, 3}, {1, 4}, {2, 4}, {3, 4}
        };

        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }

        int source = 0;
        BFSResult result = bfs(V, adj, source);

        System.out.println("BFS Traversal Order starting at " + source + ": " + result.traversalOrder);
        System.out.println("Shortest Edge Distances from source " + source + ":");
        for (int i = 0; i < V; i++) {
            System.out.println("Node " + i + ": " + (result.distances[i] == -1 ? "Unreachable" : result.distances[i] + " edges"));
        }
    }
}`,
    sampleInput: "6 Vertices; Edges: (0-1), (0-2), (1-2), (1-3), (1-4), (2-4), (3-4); Isolated vertex: 5; Source = 0",
    expectedOutput: "BFS Traversal Order starting at 0: [0, 1, 2, 3, 4]\nShortest Edge Distances from source 0:\nNode 0: 0 edges\nNode 1: 1 edges\nNode 2: 1 edges\nNode 3: 2 edges\nNode 4: 2 edges\nNode 5: Unreachable",
    codeExplanation: "1. `visited` boolean array prevents infinite cycles in cyclical undirected graphs.\n2. FIFO Queue maintains monotonic distance ordering: all distance d nodes are processed before any distance d+1 node.\n3. The distance assignment `distance[neighbor] = distance[curr] + 1` mathematically proves the shortest path in unweighted graphs.\n4. Disconnected nodes (like 5) maintain their initial sentinel distance -1.",
    timeComplexity: {
      best: "O(V + E) - Every vertex and edge inspected at most twice.",
      average: "O(V + E) - Full component exploration.",
      worst: "O(V + E) - Standard linear graph complexity.",
      note: "V vertices are enqueued once; each edge (u, v) is checked once in directed and twice in undirected graphs."
    },
    spaceComplexity: {
      value: "O(V)",
      note: "Queue memory and visited array bounded by total vertex count."
    },
    advantages: [
      "Guarantees shortest path in unweighted graphs.",
      "Never gets trapped in infinite depth loops.",
      "Easily computes level-by-level components."
    ],
    limitations: [
      "Does not compute shortest paths when edges have non-uniform weights (requires Dijkstra).",
      "Higher peak memory overhead than DFS when branching factor is very wide."
    ],
    edgeCases: [
      "Disconnected graphs with isolated vertices remain marked unvisited.",
      "Graphs containing cycles handled without re-enqueueing nodes.",
      "Self-loops ignored since starting node is marked visited immediately."
    ],
    practiceProblems: [
      { title: "1091. Shortest Path in Binary Matrix", difficulty: "Medium", link: "https://leetcode.com/problems/shortest-path-in-binary-matrix/" },
      { title: "200. Number of Islands", difficulty: "Medium", link: "https://leetcode.com/problems/number-of-islands/" },
      { title: "127. Word Ladder", difficulty: "Hard", link: "https://leetcode.com/problems/word-ladder/" }
    ]
  },

  "dfs-traversal": {
    id: "dfs-traversal",
    title: "Depth-First Search (DFS) & Connected Components",
    category: "graphs",
    categoryTitle: "Graphs",
    subcategory: "Graph Traversals",
    slug: "dfs-traversal",
    difficulty: "Medium",
    hasVisualizer: true,
    shortDescription: "Recursive backtracking graph exploration plunging down branch paths as deep as possible before backtracking, used for cycle detection and connectivity.",
    problemStatement: "Given an undirected graph, implement Depth-First Search (DFS) using recursion (or explicit stack) to traverse all reachable vertices, detect cycles, and identify all separate connected components.",
    realWorldApplication: "Maze generation and solving algorithms, dependency resolution in package managers, topological sorting pipelines, and detecting deadlocks in operating system resource allocation graphs.",
    prerequisites: ["Recursion and call stack mechanics", "Adjacency list representation", "Boolean tracking arrays"],
    stepByStepExplanation: [
      "Initialize a `boolean[] visited` array of size V.",
      "Define recursive function `dfs(u)`: mark `visited[u] = true` and process vertex u.",
      "For each adjacent neighbor `v` of `u`: if `v` is unvisited, recursively invoke `dfs(v)`.",
      "Backtrack: once all neighbors of `u` have been visited, the function returns to its caller.",
      "To handle disconnected components, loop `i` from 0 to V-1: if `!visited[i]`, start a new DFS call and increment connected component count."
    ],
    pseudocode: `function DFS(u, visited, graph):
    visited[u] = true
    visit(u)
    for v in graph.neighbors(u):
        if not visited[v]:
            DFS(v, visited, graph)

function countComponents(V, graph):
    visited = array of false
    count = 0
    for i from 0 to V - 1:
        if not visited[i]:
            count = count + 1
            DFS(i, visited, graph)
    return count`,
    javaImplementation: `import java.util.*;

public class GraphDFS {
    public static void dfsRecursive(int u, boolean[] visited, List<List<Integer>> adj, List<Integer> order) {
        visited[u] = true;
        order.add(u);

        for (int neighbor : adj.get(u)) {
            if (!visited[neighbor]) {
                dfsRecursive(neighbor, visited, adj, order);
            }
        }
    }

    // Cycle detection in undirected graph using DFS
    public static boolean hasCycleUndirected(int u, int parent, boolean[] visited, List<List<Integer>> adj) {
        visited[u] = true;

        for (int neighbor : adj.get(u)) {
            if (!visited[neighbor]) {
                if (hasCycleUndirected(neighbor, u, visited, adj)) {
                    return true;
                }
            } else if (neighbor != parent) {
                // If adjacent vertex is visited and not parent of current, cycle exists
                return true;
            }
        }
        return false;
    }

    public static void main(String[] args) {
        int V = 7;
        List<List<Integer>> adj = new ArrayList<>(V);
        for (int i = 0; i < V; i++) adj.add(new ArrayList<>());

        // Component 1: 0 - 1 - 2 - 0 (Triangle cycle)
        adj.get(0).add(1); adj.get(1).add(0);
        adj.get(1).add(2); adj.get(2).add(1);
        adj.get(2).add(0); adj.get(0).add(2);

        // Component 2: 3 - 4 - 5 (Acyclic tree path)
        adj.get(3).add(4); adj.get(4).add(3);
        adj.get(4).add(5); adj.get(5).add(4);

        // Component 3: 6 (Single isolated node)

        boolean[] visited = new boolean[V];
        int componentCount = 0;
        List<List<Integer>> components = new ArrayList<>();

        for (int i = 0; i < V; i++) {
            if (!visited[i]) {
                componentCount++;
                List<Integer> compOrder = new ArrayList<>();
                dfsRecursive(i, visited, adj, compOrder);
                components.add(compOrder);
            }
        }

        System.out.println("Total Connected Components: " + componentCount);
        for (int c = 0; c < components.size(); c++) {
            System.out.println("Component " + (c + 1) + ": " + components.get(c));
        }

        // Cycle detection check on Component 1
        boolean[] cycleVisited = new boolean[V];
        boolean cycleFound = hasCycleUndirected(0, -1, cycleVisited, adj);
        System.out.println("Contains Cycle in Component 1: " + cycleFound);
    }
}`,
    sampleInput: "7 Vertices. Component 1: (0-1, 1-2, 2-0); Component 2: (3-4, 4-5); Component 3: (6).",
    expectedOutput: "Total Connected Components: 3\nComponent 1: [0, 1, 2]\nComponent 2: [3, 4, 5]\nComponent 3: [6]\nContains Cycle in Component 1: true",
    codeExplanation: "1. `dfsRecursive` traverses deeply into adjacent branches before returning.\n2. Iterating through all vertices 0..V-1 ensures that disconnected components (islands) are cleanly identified.\n3. Cycle detection checks whether a visited node is encountered that is not the direct `parent` node in undirected traversal.\n4. Call stack consumes O(V) space in worst-case linear path graphs.",
    timeComplexity: {
      best: "O(V + E) - Every vertex and edge explored.",
      average: "O(V + E) - Linear across full graph topology.",
      worst: "O(V + E) - Standard time bound.",
      note: "Processes every edge and vertex once with no redundant work."
    },
    spaceComplexity: {
      value: "O(V)",
      note: "Auxiliary recursive call stack bounded by vertex count."
    },
    advantages: [
      "Natural fit for cycle detection and topological sorting.",
      "Uses less memory than BFS when the graph has a high branching factor.",
      "Simple recursive backtracking structure."
    ],
    limitations: [
      "Does NOT guarantee shortest path in unweighted graphs.",
      "Deep recursion can trigger stack overflow on massive linear paths."
    ],
    edgeCases: [
      "Cyclic graphs handled via visited set preventing infinite loops.",
      "Self-loops and multiple edges detected as cycles.",
      "Disconnected components all discovered by outer loop."
    ],
    practiceProblems: [
      { title: "547. Number of Provinces", difficulty: "Medium", link: "https://leetcode.com/problems/number-of-provinces/" },
      { title: "695. Max Area of Island", difficulty: "Medium", link: "https://leetcode.com/problems/max-area-of-island/" },
      { title: "841. Keys and Rooms", difficulty: "Medium", link: "https://leetcode.com/problems/keys-and-rooms/" }
    ]
  },

  "dijkstras-algorithm": {
    id: "dijkstras-algorithm",
    title: "Dijkstra's Single-Source Shortest Path Algorithm",
    category: "graphs",
    categoryTitle: "Graphs",
    subcategory: "Shortest Path",
    slug: "dijkstras-algorithm",
    difficulty: "Hard",
    hasVisualizer: true,
    shortDescription: "Greedy graph algorithm finding the shortest path from a source vertex to all other vertices in non-negative edge-weighted networks using a min-priority queue.",
    problemStatement: "Given a weighted directed or undirected graph with non-negative edge weights and a source vertex S, calculate the shortest distance from S to every vertex in the graph using a priority queue.",
    realWorldApplication: "GPS road navigation systems (Google Maps, Waze), packet routing protocols (OSPF - Open Shortest Path First), robotic motion path planning, and telecommunication network delay minimization.",
    prerequisites: ["Min-Priority Queue / Binary Heap", "Graph Adjacency List with edge weights", "Greedy choice property"],
    stepByStepExplanation: [
      "Validate inputs (`vertices > 0`, valid `source`, and non-negative edge weights).",
      "Create `long[] dist` initialized to `Long.MAX_VALUE` (representing unreachable/infinity), with `dist[source] = 0L`.",
      "Insert pair `(0L, source)` into a min-priority queue ordered by `long` accumulated distance.",
      "While priority queue is not empty: extract node `u` with minimum distance `d`.",
      "If `d > dist[u]`, skip it (stale entry optimization).",
      "For each edge `(u, v, weight)`: promote `weight` to `long` (`long nextDist = dist[u] + (long) weight;`) to prevent 32-bit `int` overflow. If `nextDist < dist[v]`, update `dist[v] = nextDist` and push `(nextDist, v)` into the priority queue.",
      "Repeat until priority queue is empty. Any vertex with `dist[i] == Long.MAX_VALUE` is unreachable."
    ],
    pseudocode: `function Dijkstra(graph, source, V):
    dist = long array of size V filled with +INFINITY (Long.MAX_VALUE)
    dist[source] = 0
    pq = MinPriorityQueue()
    pq.insert((0, source))
    while pq is not empty:
        (d, u) = pq.extractMin()
        if d > dist[u]: continue
        for (v, weight) in graph.neighbors(u):
            if weight < 0: throw Error("Negative weight not allowed")
            nextDist = dist[u] + long(weight)
            if nextDist < dist[v]:
                dist[v] = nextDist
                pq.insert((dist[v], v))
    return dist`,
    javaImplementation: `import java.util.*;

public class DijkstrasAlgorithm {
    // Edge representation with target vertex and non-negative int weight
    public static class Edge {
        int target;
        int weight;

        public Edge(int target, int weight) {
            if (weight < 0) {
                throw new IllegalArgumentException("Dijkstra requires non-negative edge weights: " + weight);
            }
            this.target = target;
            this.weight = weight;
        }
    }

    // Node representation for PriorityQueue using long distance to prevent int overflow
    public static class NodeDistance implements Comparable<NodeDistance> {
        int node;
        long distance;

        public NodeDistance(int node, long distance) {
            this.node = node;
            this.distance = distance;
        }

        @Override
        public int compareTo(NodeDistance other) {
            return Long.compare(this.distance, other.distance);
        }
    }

    public static long[] dijkstra(int vertices, List<List<Edge>> adj, int source) {
        if (vertices <= 0 || adj == null || adj.size() != vertices) {
            throw new IllegalArgumentException("Invalid graph dimensions");
        }
        if (source < 0 || source >= vertices) {
            throw new IllegalArgumentException("Invalid source vertex: " + source);
        }

        long[] dist = new long[vertices];
        Arrays.fill(dist, Long.MAX_VALUE);

        PriorityQueue<NodeDistance> pq = new PriorityQueue<>();

        // Distance to source is 0
        dist[source] = 0L;
        pq.offer(new NodeDistance(source, 0L));

        while (!pq.isEmpty()) {
            NodeDistance current = pq.poll();
            int u = current.node;
            long d = current.distance;

            // Stale entry optimization: skip outdated queue entries
            if (d > dist[u]) continue;

            for (Edge edge : adj.get(u)) {
                int v = edge.target;
                if (edge.weight < 0) {
                    throw new IllegalArgumentException("Negative edge weight detected: " + edge.weight);
                }

                // Promote int weight to long before adding to prevent 32-bit integer overflow
                long nextDist = dist[u] + (long) edge.weight;

                // Relaxation step
                if (nextDist < dist[v]) {
                    dist[v] = nextDist;
                    pq.offer(new NodeDistance(v, nextDist));
                }
            }
        }

        return dist;
    }

    private static void printDistances(String label, long[] dist) {
        System.out.println("=== " + label + " ===");
        for (int i = 0; i < dist.length; i++) {
            System.out.println("  Node " + i + " -> " +
                (dist[i] == Long.MAX_VALUE ? "UNREACHABLE" : dist[i]));
        }
    }

    public static void main(String[] args) {
        // 1. Sample graph (also tests path improvement: 0->1 is 4, improved via 0->2->1 = 3)
        int V1 = 5;
        List<List<Edge>> g1 = new ArrayList<>();
        for (int i = 0; i < V1; i++) g1.add(new ArrayList<>());
        g1.get(0).add(new Edge(1, 4));
        g1.get(0).add(new Edge(2, 1));
        g1.get(2).add(new Edge(1, 2));
        g1.get(1).add(new Edge(3, 1));
        g1.get(2).add(new Edge(3, 5));
        g1.get(3).add(new Edge(4, 3));
        printDistances("Sample Graph (Path Improvement)", dijkstra(V1, g1, 0));

        // 2. Disconnected graph (Node 2 unreachable)
        int V2 = 3;
        List<List<Edge>> g2 = new ArrayList<>();
        for (int i = 0; i < V2; i++) g2.add(new ArrayList<>());
        g2.get(0).add(new Edge(1, 5));
        printDistances("Disconnected Graph", dijkstra(V2, g2, 0));

        // 3. Zero-weight edges
        int V3 = 3;
        List<List<Edge>> g3 = new ArrayList<>();
        for (int i = 0; i < V3; i++) g3.add(new ArrayList<>());
        g3.get(0).add(new Edge(1, 0));
        g3.get(1).add(new Edge(2, 0));
        printDistances("Zero-Weight Edges", dijkstra(V3, g3, 0));

        // 4 & 5. Large edge weights & multiple additions exceeding Integer.MAX_VALUE (2,147,483,647)
        int V4 = 3;
        List<List<Edge>> g4 = new ArrayList<>();
        for (int i = 0; i < V4; i++) g4.add(new ArrayList<>());
        g4.get(0).add(new Edge(1, 2_000_000_000));
        g4.get(1).add(new Edge(2, 2_000_000_000));
        // Node 2 distance = 4,000,000,000 (would overflow 32-bit int and become negative!)
        printDistances("Large Weights (No Overflow)", dijkstra(V4, g4, 0));
    }
}`,
    sampleInput: "Sample Graph (V=5, source=0) + Disconnected + Zero-Weight + Large Weights (2,000,000,000 + 2,000,000,000)",
    expectedOutput: "=== Sample Graph (Path Improvement) ===\n  Node 0 -> 0\n  Node 1 -> 3\n  Node 2 -> 1\n  Node 3 -> 4\n  Node 4 -> 7\n=== Disconnected Graph ===\n  Node 0 -> 0\n  Node 1 -> 5\n  Node 2 -> UNREACHABLE\n=== Zero-Weight Edges ===\n  Node 0 -> 0\n  Node 1 -> 0\n  Node 2 -> 0\n=== Large Weights (No Overflow) ===\n  Node 0 -> 0\n  Node 1 -> 2000000000\n  Node 2 -> 4000000000",
    codeExplanation: "1. Path improvement: Node 1 is initially discovered via `0 -> 1` with distance 4, then improved via `0 -> 2 -> 1` with distance `1 + 2 = 3`.\n2. Overflow safety: `dist[]` and `NodeDistance.distance` use `long` (`Long.MAX_VALUE` as unreachable sentinel), and `(long) edge.weight` prevents 32-bit `int` wrap-around when summing large weights like `2,000,000,000 + 2,000,000,000 = 4,000,000,000`.\n3. Stale entry optimization: `if (d > dist[u]) continue;` skips outdated heap entries in O(1).\n4. Non-negative weights are enforced because negative weights violate Dijkstra's greedy optimality.",
    timeComplexity: {
      best: "O((V + E) log V)",
      average: "O((V + E) log V)",
      worst: "O((V + E) log V)",
      note: "With binary min-heap PriorityQueue; each edge can trigger at most one heap insertion."
    },
    spaceComplexity: {
      value: "O(V + E)",
      note: "PriorityQueue holds at most E entries; `long[] dist` takes O(V)."
    },
    advantages: [
      "Optimal shortest path for non-negative weighted graphs.",
      "Safe against 32-bit signed integer overflow via `long` distances.",
      "Can terminate early when destination node is popped from the priority queue."
    ],
    limitations: [
      "Fails on graphs with negative edge weights (requires Bellman-Ford).",
      "Cannot detect negative weight cycles."
    ],
    edgeCases: [
      "Unreachable vertices remain at `Long.MAX_VALUE` (printed as UNREACHABLE).",
      "Large edge weights whose sum exceeds `Integer.MAX_VALUE` (2,147,483,647) stay positive and exact using `long`.",
      "Zero-weight edges are handled safely without infinite loops.",
      "Invalid `vertices`, `source`, or negative edge weights throw `IllegalArgumentException`."
    ],
    practiceProblems: [
      { title: "743. Network Delay Time", difficulty: "Medium", link: "https://leetcode.com/problems/network-delay-time/" },
      { title: "787. Cheapest Flights Within K Stops", difficulty: "Medium", link: "https://leetcode.com/problems/cheapest-flights-within-k-stops/" },
      { title: "1514. Path with Maximum Probability", difficulty: "Medium", link: "https://leetcode.com/problems/path-with-maximum-probability/" }
    ]
  },

  "topological-sorting": {
    id: "topological-sorting",
    title: "Topological Sorting (Kahn's Algorithm & DFS Postorder)",
    category: "graphs",
    categoryTitle: "Graphs",
    subcategory: "Directed Acyclic Graphs",
    slug: "topological-sorting",
    difficulty: "Medium",
    hasVisualizer: false,
    shortDescription: "Linear ordering of vertices in a Directed Acyclic Graph (DAG) such that for every directed edge u -> v, vertex u comes before v in the sequence.",
    problemStatement: "Given a Directed Graph with V vertices and E edges, determine if it is a DAG (has no cycles). If acyclic, output a valid topological sequence of all vertices using Kahn's BFS (in-degree) algorithm or DFS postorder reversal.",
    realWorldApplication: "Build systems (Make, Maven, Gradle, Webpack module bundling), task scheduling with prerequisites, university course curriculum planning, and database table foreign key migration ordering.",
    prerequisites: ["Directed Graph representation", "Queue and In-degree concept", "Cycle detection in directed graphs"],
    stepByStepExplanation: [
      "Kahn's Algorithm (BFS):",
      "Calculate the in-degree (number of incoming edges) for every vertex.",
      "Add all vertices with in-degree 0 into a FIFO Queue (these tasks have zero prerequisites).",
      "While queue is not empty: dequeue vertex u, append u to the topological result.",
      "For each outgoing neighbor v of u: decrement `inDegree[v]`. If `inDegree[v]` drops to 0, enqueue v.",
      "If the number of visited nodes in the result equals V, a valid topological sort exists! If count < V, the graph has a cycle (deadlock)."
    ],
    pseudocode: `function KahnTopologicalSort(V, adj):
    inDegree = array of 0
    for each edge (u, v): inDegree[v]++
    queue = [all u where inDegree[u] == 0]
    result = []
    while queue is not empty:
        u = queue.dequeue()
        result.append(u)
        for v in adj[u]:
            inDegree[v]--
            if inDegree[v] == 0: queue.enqueue(v)
    if length(result) != V: return "Graph has cycle"
    return result`,
    javaImplementation: `import java.util.*;

public class TopologicalSort {
    // Kahn's Algorithm (BFS In-Degree method)
    public static List<Integer> kahnsAlgorithm(int vertices, List<List<Integer>> adj) {
        int[] inDegree = new int[vertices];

        // 1. Compute in-degrees of all vertices
        for (int u = 0; u < vertices; u++) {
            for (int v : adj.get(u)) {
                inDegree[v]++;
            }
        }

        // 2. Enqueue all vertices with in-degree 0
        Queue<Integer> queue = new LinkedList<>();
        for (int i = 0; i < vertices; i++) {
            if (inDegree[i] == 0) {
                queue.offer(i);
            }
        }

        List<Integer> topoOrder = new ArrayList<>();

        // 3. Process vertices
        while (!queue.isEmpty()) {
            int curr = queue.poll();
            topoOrder.add(curr);

            for (int neighbor : adj.get(curr)) {
                inDegree[neighbor]--;
                if (inDegree[neighbor] == 0) {
                    queue.offer(neighbor);
                }
            }
        }

        // 4. Verify DAG condition: if topoOrder does not include all vertices, graph has a cycle
        if (topoOrder.size() != vertices) {
            System.out.println("Cycle detected! Topological sort impossible.");
            return Collections.emptyList();
        }

        return topoOrder;
    }

    public static void main(String[] args) {
        int V = 6;
        List<List<Integer>> adj = new ArrayList<>(V);
        for (int i = 0; i < V; i++) adj.add(new ArrayList<>());

        // Course prerequisite dependencies:
        // 5 -> 2, 5 -> 0, 4 -> 0, 4 -> 1, 2 -> 3, 3 -> 1
        adj.get(5).add(2);
        adj.get(5).add(0);
        adj.get(4).add(0);
        adj.get(4).add(1);
        adj.get(2).add(3);
        adj.get(3).add(1);

        List<Integer> order = kahnsAlgorithm(V, adj);
        System.out.println("Valid Topological Task Execution Order:");
        System.out.println(order);

        // Cyclic Graph Test:
        int V2 = 3;
        List<List<Integer>> cyclicAdj = new ArrayList<>(V2);
        for (int i = 0; i < V2; i++) cyclicAdj.add(new ArrayList<>());
        cyclicAdj.get(0).add(1);
        cyclicAdj.get(1).add(2);
        cyclicAdj.get(2).add(0); // Cycle!

        System.out.println("\\nTesting Cyclic Graph:");
        kahnsAlgorithm(V2, cyclicAdj);
    }
}`,
    sampleInput: "DAG with 6 tasks: (5->2, 5->0, 4->0, 4->1, 2->3, 3->1); Cyclic Graph: 0->1->2->0.",
    expectedOutput: "Valid Topological Task Execution Order:\n[4, 5, 0, 2, 3, 1]\n\nTesting Cyclic Graph:\nCycle detected! Topological sort impossible.",
    codeExplanation: "1. Tasks with 0 in-degree (like 4 and 5) have no remaining dependencies and can run immediately.\n2. When task 4 completes, dependencies for 0 and 1 decrease. When all incoming arrows are cleared (in-degree == 0), the dependent node enters the queue.\n3. Cycle detection is built-in: nodes trapped in a directed cycle never reach in-degree 0 and are excluded from the result list.",
    timeComplexity: {
      best: "O(V + E) - Every vertex and edge processed once.",
      average: "O(V + E) - Linear DAG resolution.",
      worst: "O(V + E) - Strictly linear graph time.",
      note: "Standard optimal complexity for scheduling problems."
    },
    spaceComplexity: {
      value: "O(V)",
      note: "In-degree array and FIFO queue storage bounded by V."
    },
    advantages: [
      "Automatically detects cycles while sorting.",
      "Intuitive breadth-first scheduling logic.",
      "Multiple valid topological orders exist; any is returned correctly."
    ],
    limitations: [
      "Only valid on Directed Acyclic Graphs (DAGs). Undirected or cyclic graphs produce no valid sequence."
    ],
    edgeCases: [
      "Graph has multiple components (independent trees or islands).",
      "Graph has no edges (all vertices have in-degree 0, any order valid).",
      "Self-loops directly prevent topological ordering."
    ],
    practiceProblems: [
      { title: "207. Course Schedule", difficulty: "Medium", link: "https://leetcode.com/problems/course-schedule/" },
      { title: "210. Course Schedule II", difficulty: "Medium", link: "https://leetcode.com/problems/course-schedule-ii/" },
      { title: "269. Alien Dictionary", difficulty: "Hard", link: "https://leetcode.com/problems/alien-dictionary/" }
    ]
  },

  "minimum-spanning-tree": {
    id: "minimum-spanning-tree",
    title: "Minimum Spanning Tree (Kruskal's & Prim's Algorithm)",
    category: "graphs",
    categoryTitle: "Graphs",
    subcategory: "Spanning Trees",
    slug: "minimum-spanning-tree",
    difficulty: "Hard",
    hasVisualizer: false,
    shortDescription: "Connecting all vertices in a connected, weighted, undirected graph using exactly V - 1 edges with the minimum possible total edge weight without introducing cycles.",
    problemStatement: "Given a connected, weighted, undirected graph, find its Minimum Spanning Tree (MST) and total minimum cost using Kruskal's Algorithm (with Disjoint Set Union / DSU) and Prim's Algorithm (with Min-Heap).",
    realWorldApplication: "Laying fiber-optic telecommunication cables, electrical power grid distribution design, water supply piping networks, and image segmentation in computer vision.",
    prerequisites: ["Disjoint Set Union (Union-Find) with path compression", "Priority Queue", "Greedy algorithms"],
    stepByStepExplanation: [
      "Kruskal's Algorithm:",
      "Sort all E edges in non-decreasing order of edge weight.",
      "Initialize Disjoint Set Union (DSU) where each of the V vertices is its own set.",
      "Iterate through sorted edges: for edge (u, v, weight), find the set representative of u and v.",
      "If `find(u) != find(v)`, adding this edge will NOT create a cycle! Union u and v, accumulate weight, and add edge to MST.",
      "Stop when exactly V - 1 edges have been included. Total weight is minimized."
    ],
    pseudocode: `function Kruskal(V, edges):
    sort edges by weight ascending
    dsu = DisjointSet(V)
    mstEdges = []
    totalWeight = 0
    for (u, v, w) in edges:
        if dsu.find(u) != dsu.find(v):
            dsu.union(u, v)
            mstEdges.append((u, v, w))
            totalWeight += w
            if length(mstEdges) == V - 1: break
    return (totalWeight, mstEdges)`,
    javaImplementation: `import java.util.*;

public class MinimumSpanningTree {
    // Edge class implements Comparable for sorting by weight
    public static class Edge implements Comparable<Edge> {
        int src, dest, weight;

        public Edge(int src, int dest, int weight) {
            this.src = src;
            this.dest = dest;
            this.weight = weight;
        }

        @Override
        public int compareTo(Edge other) {
            return Integer.compare(this.weight, other.weight);
        }

        @Override
        public String toString() {
            return String.format("(%d - %d: w=%d)", src, dest, weight);
        }
    }

    // Disjoint Set Union (Union-Find) with Path Compression and Union by Rank
    public static class DSU {
        private int[] parent;
        private int[] rank;

        public DSU(int n) {
            parent = new int[n];
            rank = new int[n];
            for (int i = 0; i < n; i++) parent[i] = i;
        }

        public int find(int i) {
            if (parent[i] == i) return i;
            return parent[i] = find(parent[i]); // Path compression
        }

        public boolean union(int x, int y) {
            int rootX = find(x);
            int rootY = find(y);

            if (rootX == rootY) return false; // Already in same component (cycle)

            // Union by rank
            if (rank[rootX] < rank[rootY]) {
                parent[rootX] = rootY;
            } else if (rank[rootX] > rank[rootY]) {
                parent[rootY] = rootX;
            } else {
                parent[rootY] = rootX;
                rank[rootX]++;
            }
            return true;
        }
    }

    public static void kruskalMST(int vertices, List<Edge> edges) {
        // 1. Sort all edges in ascending order
        Collections.sort(edges);

        DSU dsu = new DSU(vertices);
        List<Edge> mst = new ArrayList<>();
        int totalWeight = 0;

        for (Edge edge : edges) {
            // If including this edge does not form a cycle
            if (dsu.union(edge.src, edge.dest)) {
                mst.add(edge);
                totalWeight += edge.weight;

                // Spanning tree contains exactly V - 1 edges
                if (mst.size() == vertices - 1) {
                    break;
                }
            }
        }

        System.out.println("Kruskal's Minimum Spanning Tree Edges:");
        for (Edge e : mst) {
            System.out.println("  " + e);
        }
        System.out.println("Total Minimum Cost: " + totalWeight);
    }

    public static void main(String[] args) {
        int V = 4;
        List<Edge> edges = new ArrayList<>();

        // Graph edges:
        // (0-1: 10), (0-2: 6), (0-3: 5), (1-3: 15), (2-3: 4)
        edges.add(new Edge(0, 1, 10));
        edges.add(new Edge(0, 2, 6));
        edges.add(new Edge(0, 3, 5));
        edges.add(new Edge(1, 3, 15));
        edges.add(new Edge(2, 3, 4));

        kruskalMST(V, edges);
    }
}`,
    sampleInput: "4 Vertices; 5 Edges: (0-1: 10), (0-2: 6), (0-3: 5), (1-3: 15), (2-3: 4)",
    expectedOutput: "Kruskal's Minimum Spanning Tree Edges:\n  (2 - 3: w=4)\n  (0 - 3: w=5)\n  (0 - 1: w=10)\nTotal Minimum Cost: 19",
    codeExplanation: "1. Edges are sorted: (2-3: 4), (0-3: 5), (0-2: 6), (0-1: 10), (1-3: 15).\n2. (2-3) and (0-3) are included cleanly.\n3. (0-2: 6) connects nodes that are already in the same connected component (0 connected to 3 connected to 2); DSU `union` returns false, rejecting the cycle.\n4. (0-1: 10) connects remaining node 1. MST reaches V - 1 = 3 edges and terminates with optimal cost 19.",
    timeComplexity: {
      best: "O(E log E) - Edge sorting dominates.",
      average: "O(E log E) - Disjoint set operations run in nearly O(1) amortized time α(V).",
      worst: "O(E log E) - Sorting edge list.",
      note: "E log E is equivalent to E log V because E <= V^2."
    },
    spaceComplexity: {
      value: "O(V + E)",
      note: "DSU arrays consume O(V); edge storage consumes O(E)."
    },
    advantages: [
      "Kruskal's algorithm works naturally on edge-list representation.",
      "DSU with path compression provides near O(1) cycle detection.",
      "Handles disconnected graphs by generating a Minimum Spanning Forest."
    ],
    limitations: [
      "Requires sorting all edges upfront, which can be slower on very dense graphs where Prim's O(V^2) or O(E + V log V) is preferred."
    ],
    edgeCases: [
      "Negative edge weights are handled cleanly without error.",
      "Graph with equal edge weights will produce any valid MST among multiple alternatives.",
      "Disconnected graph: yields fewer than V - 1 edges."
    ],
    practiceProblems: [
      { title: "1584. Min Cost to Connect All Points", difficulty: "Medium", link: "https://leetcode.com/problems/min-cost-to-connect-all-points/" },
      { title: "1135. Connecting Cities With Minimum Cost", difficulty: "Medium", link: "https://leetcode.com/problems/connecting-cities-with-minimum-cost/" },
      { title: "1168. Optimize Water Distribution in a Village", difficulty: "Hard", link: "https://leetcode.com/problems/optimize-water-distribution-in-a-village/" }
    ]
  }
};
