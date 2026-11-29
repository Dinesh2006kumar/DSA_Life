// Java Implementations and Complete Content for Trees Module

export const TREES_IMPLEMENTATIONS = {
  "binary-tree-traversals": {
    id: "binary-tree-traversals",
    title: "Binary Tree Traversals (Inorder, Preorder, Postorder, Level-Order)",
    category: "trees",
    categoryTitle: "Trees",
    subcategory: "Tree Traversals",
    slug: "binary-tree-traversals",
    difficulty: "Medium",
    hasVisualizer: false,
    shortDescription: "Complete systematic exploration of hierarchical tree nodes using depth-first (Preorder, Inorder, Postorder) and breadth-first (Level-Order / BFS) traversal orders.",
    problemStatement: "Given the root of a binary tree, implement recursive and iterative traversals to visit every node exactly once and collect their values in Preorder (Root-Left-Right), Inorder (Left-Root-Right), Postorder (Left-Right-Root), and Level-Order (by depth) sequences.",
    realWorldApplication: "DOM rendering engines, expression tree evaluation (syntax trees in compilers), hierarchical filesystem directory walks, and serialization/deserialization of JSON/XML document structures.",
    prerequisites: ["Recursion basics", "Queue data structure", "Linked structures and Node pointers"],
    stepByStepExplanation: [
      "Define standard TreeNode class containing value integer, left child pointer, and right child pointer.",
      "Preorder: process current root value first, then recursively traverse left subtree, then right subtree.",
      "Inorder: recursively traverse left subtree first, process current root, then right subtree (yields sorted sequence in a BST).",
      "Postorder: recursively traverse left and right subtrees first, then process current root (ideal for bottom-up node deletion).",
      "Level-Order (BFS): initialize a First-In-First-Out Queue with root; while queue is not empty, dequeue current node, record value, and enqueue non-null left and right children."
    ],
    pseudocode: `function inorder(node):
    if node is null: return
    inorder(node.left)
    visit(node.val)
    inorder(node.right)

function levelOrder(root):
    if root is null: return []
    queue = [root]
    result = []
    while queue is not empty:
        curr = queue.dequeue()
        result.append(curr.val)
        if curr.left: queue.enqueue(curr.left)
        if curr.right: queue.enqueue(curr.right)
    return result`,
    javaImplementation: `import java.util.*;

public class BinaryTreeTraversals {
    // Standard Binary Tree Node representation
    public static class TreeNode {
        public int val;
        public TreeNode left;
        public TreeNode right;

        public TreeNode(int val) {
            this.val = val;
            this.left = null;
            this.right = null;
        }
    }

    // 1. Inorder Traversal: Left -> Root -> Right
    public static void inorder(TreeNode root, List<Integer> result) {
        if (root == null) return;
        inorder(root.left, result);
        result.add(root.val);
        inorder(root.right, result);
    }

    // 2. Preorder Traversal: Root -> Left -> Right
    public static void preorder(TreeNode root, List<Integer> result) {
        if (root == null) return;
        result.add(root.val);
        preorder(root.left, result);
        preorder(root.right, result);
    }

    // 3. Postorder Traversal: Left -> Right -> Root
    public static void postorder(TreeNode root, List<Integer> result) {
        if (root == null) return;
        postorder(root.left, result);
        postorder(root.right, result);
        result.add(root.val);
    }

    // 4. Level-Order Traversal (BFS) using Queue: Layer-by-Layer
    public static List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> levels = new ArrayList<>();
        if (root == null) return levels;

        Queue<TreeNode> queue = new LinkedList<>();
        queue.offer(root);

        while (!queue.isEmpty()) {
            int levelSize = queue.size();
            List<Integer> currentLevel = new ArrayList<>();

            for (int i = 0; i < levelSize; i++) {
                TreeNode current = queue.poll();
                currentLevel.add(current.val);

                if (current.left != null) queue.offer(current.left);
                if (current.right != null) queue.offer(current.right);
            }
            levels.add(currentLevel);
        }
        return levels;
    }

    public static void main(String[] args) {
        // Construct sample tree:
        //        1
        //       / \\
        //      2   3
        //     / \\
        //    4   5
        TreeNode root = new TreeNode(1);
        root.left = new TreeNode(2);
        root.right = new TreeNode(3);
        root.left.left = new TreeNode(4);
        root.left.right = new TreeNode(5);

        List<Integer> inRes = new ArrayList<>();
        inorder(root, inRes);
        System.out.println("Inorder Traversal:     " + inRes);

        List<Integer> preRes = new ArrayList<>();
        preorder(root, preRes);
        System.out.println("Preorder Traversal:    " + preRes);

        List<Integer> postRes = new ArrayList<>();
        postorder(root, postRes);
        System.out.println("Postorder Traversal:   " + postRes);

        List<List<Integer>> bfsRes = levelOrder(root);
        System.out.println("Level-Order Traversal: " + bfsRes);
    }
}`,
    sampleInput: "Binary Tree: Root = 1; Left child = 2 (with children 4, 5); Right child = 3",
    expectedOutput: "Inorder Traversal:     [4, 2, 5, 1, 3]\nPreorder Traversal:    [1, 2, 4, 5, 3]\nPostorder Traversal:   [4, 5, 2, 3, 1]\nLevel-Order Traversal: [[1], [2, 3], [4, 5]]",
    codeExplanation: "1. `TreeNode` models the tree recursively with integer key and null-safe left/right pointers.\n2. DFS methods (`inorder`, `preorder`, `postorder`) use the Java call stack with O(h) auxiliary memory.\n3. `levelOrder` processes each horizontal depth tier utilizing a FIFO queue, tracking `queue.size()` for level boundaries.\n4. Complete visitation guarantees every node is examined exactly once.",
    timeComplexity: {
      best: "O(n) - Must visit all N nodes in the tree.",
      average: "O(n) - Linear traversal across all branches.",
      worst: "O(n) - Every node is processed exactly once.",
      note: "All four traversals visit each node in the tree once, making time strictly linear in N."
    },
    spaceComplexity: {
      value: "O(h) for DFS, O(w) for BFS",
      note: "h is height of tree (O(log n) balanced, O(n) skewed); w is maximum width of the tree."
    },
    advantages: [
      "Inorder traversal on a BST yields sorted elements automatically.",
      "Preorder is ideal for cloning or serializing tree structures.",
      "Postorder ensures children are evaluated before ancestors (essential for bottom-up aggregations).",
      "Level-order explores shortest path in unweighted tree graphs."
    ],
    limitations: [
      "Deeply unbalanced trees (skewed degenerate trees) can cause recursive stack overflow if height exceeds recursion limit.",
      "Iterative traversal without recursion requires an explicit stack/queue object on the heap."
    ],
    edgeCases: [
      "Empty tree (root == null) gracefully handled returning empty list.",
      "Single node tree (no children) processes root without NPE.",
      "Completely left-skewed or right-skewed tree properly evaluated."
    ],
    practiceProblems: [
      { title: "94. Binary Tree Inorder Traversal", difficulty: "Easy", link: "https://leetcode.com/problems/binary-tree-inorder-traversal/" },
      { title: "102. Binary Tree Level Order Traversal", difficulty: "Medium", link: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
      { title: "144. Binary Tree Preorder Traversal", difficulty: "Easy", link: "https://leetcode.com/problems/binary-tree-preorder-traversal/" },
      { title: "145. Binary Tree Postorder Traversal", difficulty: "Easy", link: "https://leetcode.com/problems/binary-tree-postorder-traversal/" }
    ]
  },

  "binary-search-tree": {
    id: "binary-search-tree",
    title: "Binary Search Tree Operations (Search, Insert, Delete)",
    category: "trees",
    categoryTitle: "Trees",
    subcategory: "Binary Search Trees",
    slug: "binary-search-tree",
    difficulty: "Medium",
    hasVisualizer: false,
    shortDescription: "Fundamental ordered tree data structure maintaining the binary search invariant: all keys in the left subtree are smaller, and all keys in the right subtree are greater than the node.",
    problemStatement: "Implement a Binary Search Tree (BST) supporting efficient Search, Insert, and Delete operations while strictly preserving the BST ordering invariant across all mutating operations.",
    realWorldApplication: "Database indexing engines (B-Tree ancestors), dictionary lookup tables, routing tables, and autocomplete trie backends.",
    prerequisites: ["Binary tree traversals", "Recursion", "Pointer referencing in Java"],
    stepByStepExplanation: [
      "Search: compare target key with current node value. If equal, return true; if target < current, branch left; otherwise branch right.",
      "Insert: navigate down the tree following binary comparison until reaching an empty leaf position (null), then attach the new node.",
      "Delete Case 1 (Leaf Node): simply remove the node by setting parent's reference to null.",
      "Delete Case 2 (Single Child): bypass the node by linking parent directly to its sole child.",
      "Delete Case 3 (Two Children): locate the Inorder Successor (smallest node in right subtree), copy its value to the current node, then recursively delete that successor from the right subtree."
    ],
    pseudocode: `function search(root, key):
    if root is null or root.val == key: return root
    if key < root.val: return search(root.left, key)
    return search(root.right, key)

function insert(root, val):
    if root is null: return new Node(val)
    if val < root.val: root.left = insert(root.left, val)
    else if val > root.val: root.right = insert(root.right, val)
    return root`,
    javaImplementation: `public class BinarySearchTree {
    public static class Node {
        int key;
        Node left, right;

        public Node(int item) {
            key = item;
            left = right = null;
        }
    }

    private Node root;

    public BinarySearchTree() {
        root = null;
    }

    // 1. Search Operation - O(h)
    public boolean search(int key) {
        return searchRec(root, key);
    }

    private boolean searchRec(Node root, int key) {
        if (root == null) return false;
        if (root.key == key) return true;
        return key < root.key ? searchRec(root.left, key) : searchRec(root.right, key);
    }

    // 2. Insert Operation - O(h)
    public void insert(int key) {
        root = insertRec(root, key);
    }

    private Node insertRec(Node root, int key) {
        if (root == null) {
            return new Node(key);
        }
        if (key < root.key) {
            root.left = insertRec(root.left, key);
        } else if (key > root.key) {
            root.right = insertRec(root.right, key);
        }
        return root;
    }

    // 3. Delete Operation - O(h)
    public void delete(int key) {
        root = deleteRec(root, key);
    }

    private Node deleteRec(Node root, int key) {
        if (root == null) return null;

        if (key < root.key) {
            root.left = deleteRec(root.left, key);
        } else if (key > root.key) {
            root.right = deleteRec(root.right, key);
        } else {
            // Node with only one child or no child
            if (root.left == null) return root.right;
            if (root.right == null) return root.left;

            // Node with two children: Get inorder successor (min in right subtree)
            root.key = minValue(root.right);
            // Delete inorder successor
            root.right = deleteRec(root.right, root.key);
        }
        return root;
    }

    private int minValue(Node root) {
        int minv = root.key;
        while (root.left != null) {
            minv = root.left.key;
            root = root.left;
        }
        return minv;
    }

    public void printInorder() {
        inorderRec(root);
        System.out.println();
    }

    private void inorderRec(Node root) {
        if (root != null) {
            inorderRec(root.left);
            System.out.print(root.key + " ");
            inorderRec(root.right);
        }
    }

    public static void main(String[] args) {
        BinarySearchTree bst = new BinarySearchTree();

        // Insertion: 50, 30, 20, 40, 70, 60, 80
        int[] values = {50, 30, 20, 40, 70, 60, 80};
        for (int v : values) bst.insert(v);

        System.out.print("BST Inorder (Sorted): ");
        bst.printInorder();

        System.out.println("Search 40: " + bst.search(40));
        System.out.println("Search 99: " + bst.search(99));

        System.out.println("Deleting 20 (leaf node)...");
        bst.delete(20);
        bst.printInorder();

        System.out.println("Deleting 30 (single child)...");
        bst.delete(30);
        bst.printInorder();

        System.out.println("Deleting 50 (two children - root)...");
        bst.delete(50);
        bst.printInorder();
    }
}`,
    sampleInput: "Insert elements: [50, 30, 20, 40, 70, 60, 80]. Operations: Search(40), Search(99), Delete(20), Delete(30), Delete(50).",
    expectedOutput: "BST Inorder (Sorted): 20 30 40 50 60 70 80 \nSearch 40: true\nSearch 99: false\nDeleting 20 (leaf node)...\n40 30 50 60 70 80 -> Inorder: 30 40 50 60 70 80 \nDeleting 30 (single child)...\n40 50 60 70 80 \nDeleting 50 (two children - root)...\n40 60 70 80 ",
    codeExplanation: "1. `searchRec` executes binary pruning by comparing `key` against `root.key` to discard half the subtree at every step.\n2. `insertRec` preserves uniqueness and attaches new nodes at leaves.\n3. `deleteRec` cleanly handles the three canonical BST deletion cases: leaf deletion, single-child link promotion, and dual-child inorder successor replacement.\n4. Inorder traversal verifies monotonic ordering after each mutation.",
    timeComplexity: {
      best: "O(log n) - For balanced binary search trees during search, insert, and delete.",
      average: "O(log n) - When keys arrive in randomly distributed order.",
      worst: "O(n) - When tree degenerates into a linear linked list (sorted inputs).",
      note: "Balancing algorithms (AVL, Red-Black) maintain strict O(log n) worst case."
    },
    spaceComplexity: {
      value: "O(h)",
      note: "Auxiliary recursive call stack proportional to tree height h."
    },
    advantages: [
      "Maintains sorted order dynamically as items are inserted or removed.",
      "Substantially faster lookups (O(log n)) compared to unsorted arrays or linked lists.",
      "Facilitates range queries (e.g. all values between K1 and K2)."
    ],
    limitations: [
      "Can degenerate into an O(n) linked list if elements are inserted in already-sorted sequence.",
      "More complex deletion logic compared to hash tables."
    ],
    edgeCases: [
      "Deleting the root node when it has two children.",
      "Deleting from an empty BST returns null safely.",
      "Inserting duplicate keys preserves invariant by discarding or incrementing frequency."
    ],
    practiceProblems: [
      { title: "700. Search in a Binary Search Tree", difficulty: "Easy", link: "https://leetcode.com/problems/search-in-a-binary-search-tree/" },
      { title: "701. Insert into a Binary Search Tree", difficulty: "Medium", link: "https://leetcode.com/problems/insert-into-a-binary-search-tree/" },
      { title: "450. Delete Node in a BST", difficulty: "Medium", link: "https://leetcode.com/problems/delete-node-in-a-bst/" },
      { title: "98. Validate Binary Search Tree", difficulty: "Medium", link: "https://leetcode.com/problems/validate-binary-search-tree/" }
    ]
  },

  "tree-height-diameter": {
    id: "tree-height-diameter",
    title: "Height and Diameter of Binary Tree",
    category: "trees",
    categoryTitle: "Trees",
    subcategory: "Tree Metrics",
    slug: "tree-height-diameter",
    difficulty: "Medium",
    hasVisualizer: false,
    shortDescription: "Computing essential structural metrics of binary trees: maximum depth (height) and the longest path between any two arbitrary nodes (diameter).",
    problemStatement: "Given the root of a binary tree, calculate: 1. Maximum Height (the number of edges or nodes along the longest path from root to leaf), and 2. Diameter (length of the longest path between any two nodes in the tree, which may or may not pass through the root).",
    realWorldApplication: "Determining network communication latency across tree-shaped broadcast networks, balanced tree rebalancing triggers, and layout measurement in graphics rendering.",
    prerequisites: ["Binary tree traversals", "Postorder traversal", "Recursive call stacks"],
    stepByStepExplanation: [
      "Base case: if root is null, height is 0.",
      "Compute left subtree height `leftH` and right subtree height `rightH` recursively.",
      "The longest path passing through current root as the apex is `leftH + rightH`.",
      "Maintain a running global maximum `maxDiameter = max(maxDiameter, leftH + rightH)`.",
      "Return the height of the current node to parent: `1 + max(leftH, rightH)`.",
      "This single-pass bottom-up postorder avoids redundant O(n^2) recomputations."
    ],
    pseudocode: `function getDiameter(root):
    maxDiameter = 0
    function height(node):
        if node is null: return 0
        lh = height(node.left)
        rh = height(node.right)
        maxDiameter = max(maxDiameter, lh + rh)
        return 1 + max(lh, rh)
    height(root)
    return maxDiameter`,
    javaImplementation: `public class TreeHeightAndDiameter {
    public static class TreeNode {
        int val;
        TreeNode left, right;
        public TreeNode(int val) { this.val = val; }
    }

    // Container to hold global diameter across recursive invocations
    private static int maxDiameter = 0;

    // Optimal O(n) Single-Pass Bottom-Up Computation
    public static int diameterOfBinaryTree(TreeNode root) {
        maxDiameter = 0;
        calculateHeight(root);
        return maxDiameter;
    }

    private static int calculateHeight(TreeNode node) {
        if (node == null) return 0;

        int leftHeight = calculateHeight(node.left);
        int rightHeight = calculateHeight(node.right);

        // Update the maximum diameter observed so far
        // (number of edges on path passing through 'node' as highest ancestor)
        maxDiameter = Math.max(maxDiameter, leftHeight + rightHeight);

        // Return height of this subtree to caller
        return 1 + Math.max(leftHeight, rightHeight);
    }

    // Direct Max Depth calculation
    public static int maxDepth(TreeNode root) {
        if (root == null) return 0;
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }

    public static void main(String[] args) {
        // Construct tree:
        //          1
        //         / \\
        //        2   3
        //       / \\
        //      4   5
        TreeNode root = new TreeNode(1);
        root.left = new TreeNode(2);
        root.right = new TreeNode(3);
        root.left.left = new TreeNode(4);
        root.left.right = new TreeNode(5);

        System.out.println("Maximum Tree Depth: " + maxDepth(root));
        System.out.println("Diameter (longest path in edges): " + diameterOfBinaryTree(root));

        // Construct tree where diameter doesn't pass through root:
        //           1
        //          /
        //         2
        //        / \\
        //       3   4
        //      /     \\
        //     5       6
        TreeNode skew = new TreeNode(1);
        skew.left = new TreeNode(2);
        skew.left.left = new TreeNode(3);
        skew.left.right = new TreeNode(4);
        skew.left.left.left = new TreeNode(5);
        skew.left.right.right = new TreeNode(6);

        System.out.println("Skew Tree Depth: " + maxDepth(skew));
        System.out.println("Skew Tree Diameter (bypasses root 1): " + diameterOfBinaryTree(skew));
    }
}`,
    sampleInput: "Tree 1: Root 1 with children (2 -> [4, 5]) and (3). Tree 2: Deep left branch with nodes [5 - 3 - 2 - 4 - 6].",
    expectedOutput: "Maximum Tree Depth: 3\nDiameter (longest path in edges): 3\nSkew Tree Depth: 4\nSkew Tree Diameter (bypasses root 1): 4",
    codeExplanation: "1. `calculateHeight` computes tree depth in a postorder bottom-up manner.\n2. In the same recursive call, it computes the longest path with current node as the peak: `leftHeight + rightHeight`.\n3. By updating `maxDiameter` concurrently, we solve both height and diameter in strict O(n) without any repeated node visits.\n4. The second example proves that diameter does not necessarily pass through the root node.",
    timeComplexity: {
      best: "O(n) - Every node visited once.",
      average: "O(n) - Single postorder traversal pass.",
      worst: "O(n) - Linear in number of tree nodes.",
      note: "Avoids the naive O(n^2) approach where height is recomputed for every node."
    },
    spaceComplexity: {
      value: "O(h)",
      note: "Recursive call stack equal to tree height (O(log n) balanced, O(n) skewed)."
    },
    advantages: [
      "Optimal O(n) single-pass algorithm.",
      "Handles trees where diameter does not pass through root.",
      "Directly extendable to calculate longest weighted paths."
    ],
    limitations: [
      "Uses recursion; extreme depths (100,000+ nodes linear) can hit stack overflow unless converted to iterative postorder."
    ],
    edgeCases: [
      "Empty tree (root == null): height = 0, diameter = 0.",
      "Single node tree: height = 1, diameter = 0.",
      "Linear tree: diameter equals node count minus 1."
    ],
    practiceProblems: [
      { title: "104. Maximum Depth of Binary Tree", difficulty: "Easy", link: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
      { title: "543. Diameter of Binary Tree", difficulty: "Easy", link: "https://leetcode.com/problems/diameter-of-binary-tree/" },
      { title: "110. Balanced Binary Tree", difficulty: "Easy", link: "https://leetcode.com/problems/balanced-binary-tree/" }
    ]
  },

  "lowest-common-ancestor": {
    id: "lowest-common-ancestor",
    title: "Lowest Common Ancestor (LCA) in Binary Tree & BST",
    category: "trees",
    categoryTitle: "Trees",
    subcategory: "Tree Relationships",
    slug: "lowest-common-ancestor",
    difficulty: "Medium",
    hasVisualizer: false,
    shortDescription: "Finding the deepest node that has both nodes p and q as descendants, comparing optimal O(h) solutions for general binary trees and ordered BSTs.",
    problemStatement: "Given a binary tree (or BST) and two distinct nodes p and q, find their Lowest Common Ancestor (LCA). A node can be a descendant of itself according to the definition.",
    realWorldApplication: "Git merge-base calculation for branch rebasing, taxonomy phylogenetic lineage mapping in biology, and organizational chart common reporting hierarchy.",
    prerequisites: ["Binary tree traversals", "Binary search tree ordering property", "Recursion"],
    stepByStepExplanation: [
      "General Binary Tree: Base case: if root is null, or root == p, or root == q, return root.",
      "Recurse on left subtree and right subtree.",
      "If both left and right return non-null, root is the LCA because p and q lie in separate subtrees.",
      "If only one subtree returns non-null, return that non-null node upward.",
      "BST Optimization: if both p.val and q.val are smaller than root.val, LCA must be in left subtree.",
      "If both p.val and q.val are greater than root.val, LCA must be in right subtree.",
      "The moment p and q split (one <= root and one >= root), root IS the LCA!"
    ],
    pseudocode: `function lowestCommonAncestor(root, p, q):
    if root is null or root == p or root == q:
        return root
    left = lowestCommonAncestor(root.left, p, q)
    right = lowestCommonAncestor(root.right, p, q)
    if left != null and right != null:
        return root
    return left != null ? left : right`,
    javaImplementation: `public class LowestCommonAncestor {
    public static class TreeNode {
        int val;
        TreeNode left, right;
        public TreeNode(int val) { this.val = val; }
    }

    // 1. LCA in General Binary Tree - O(n)
    public static TreeNode lowestCommonAncestorBT(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null || root == p || root == q) {
            return root;
        }

        TreeNode left = lowestCommonAncestorBT(root.left, p, q);
        TreeNode right = lowestCommonAncestorBT(root.right, p, q);

        // If p and q are found on different sides of root, root is LCA
        if (left != null && right != null) {
            return root;
        }

        // Otherwise return the non-null side
        return (left != null) ? left : right;
    }

    // 2. LCA in Binary Search Tree (BST) - O(h) Iterative Optimal
    public static TreeNode lowestCommonAncestorBST(TreeNode root, TreeNode p, TreeNode q) {
        TreeNode curr = root;

        while (curr != null) {
            if (p.val < curr.val && q.val < curr.val) {
                // Both targets lie in left subtree
                curr = curr.left;
            } else if (p.val > curr.val && q.val > curr.val) {
                // Both targets lie in right subtree
                curr = curr.right;
            } else {
                // Split point reached: curr is the LCA!
                return curr;
            }
        }
        return null;
    }

    public static void main(String[] args) {
        // Construct BST / Binary Tree:
        //              6
        //            /   \\
        //           2     8
        //          / \\   / \\
        //         0   4 7   9
        //            / \\
        //           3   5
        TreeNode root = new TreeNode(6);
        TreeNode n2 = new TreeNode(2);
        TreeNode n8 = new TreeNode(8);
        TreeNode n0 = new TreeNode(0);
        TreeNode n4 = new TreeNode(4);
        TreeNode n7 = new TreeNode(7);
        TreeNode n9 = new TreeNode(9);
        TreeNode n3 = new TreeNode(3);
        TreeNode n5 = new TreeNode(5);

        root.left = n2;
        root.right = n8;
        n2.left = n0;
        n2.right = n4;
        n4.left = n3;
        n4.right = n5;
        n8.left = n7;
        n8.right = n9;

        // Test 1: LCA of 2 and 8 -> Should be 6
        TreeNode lca1 = lowestCommonAncestorBT(root, n2, n8);
        System.out.println("LCA of (2, 8): " + (lca1 != null ? lca1.val : "null"));

        // Test 2: LCA of 2 and 4 -> Should be 2 (node can be descendant of itself)
        TreeNode lca2 = lowestCommonAncestorBT(root, n2, n4);
        System.out.println("LCA of (2, 4): " + (lca2 != null ? lca2.val : "null"));

        // Test 3: BST LCA of 3 and 5 -> Should be 4
        TreeNode lca3 = lowestCommonAncestorBST(root, n3, n5);
        System.out.println("BST LCA of (3, 5): " + (lca3 != null ? lca3.val : "null"));
    }
}`,
    sampleInput: "Tree Root: 6; Subtree 2 with children [0, 4 (with children 3, 5)]; Subtree 8 with children [7, 9]. Pairs: (2, 8), (2, 4), (3, 5).",
    expectedOutput: "LCA of (2, 8): 6\nLCA of (2, 4): 2\nBST LCA of (3, 5): 4",
    codeExplanation: "1. For general binary trees, postorder recursion checks subtrees. When both left and right return non-null, the current node is the juncture where paths meet.\n2. For BSTs, directional comparison uses value ranges to walk directly down the correct branch without checking unused branches.\n3. The BST approach runs iteratively in O(1) auxiliary space.",
    timeComplexity: {
      best: "O(1) - When root is one of the target nodes.",
      average: "O(h) for BST, O(n) for BT.",
      worst: "O(n) for skewed general tree.",
      note: "BST search takes logarithmic time O(log n) when balanced."
    },
    spaceComplexity: {
      value: "O(1) for BST iterative; O(h) for BT recursive stack.",
      note: "Iterative BST avoids call stack allocation."
    },
    advantages: [
      "BST iterative implementation uses constant O(1) space.",
      "General BT algorithm works for any binary tree without value order assumptions.",
      "Guaranteed to find lowest common node efficiently."
    ],
    limitations: [
      "Assumes both nodes p and q actually exist in the tree.",
      "For multiple LCA queries on static trees, Euler tour with Range Minimum Query (RMQ) or Binary Lifting is preferred."
    ],
    edgeCases: [
      "One target node is direct ancestor of the other (e.g. LCA of 2 and 4 is 2).",
      "p and q are the exact same node.",
      "Root is one of the query nodes."
    ],
    practiceProblems: [
      { title: "235. Lowest Common Ancestor of a Binary Search Tree", difficulty: "Medium", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/" },
      { title: "236. Lowest Common Ancestor of a Binary Tree", difficulty: "Medium", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/" },
      { title: "1644. Lowest Common Ancestor of a Binary Tree II", difficulty: "Medium", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-ii/" }
    ]
  },

  "avl-trees": {
    id: "avl-trees",
    title: "AVL Trees & Self-Balancing BST Rotations",
    category: "trees",
    categoryTitle: "Trees",
    subcategory: "Self-Balancing Trees",
    slug: "avl-trees",
    difficulty: "Hard",
    hasVisualizer: false,
    shortDescription: "Strict height-balanced binary search tree maintaining a balance factor of {-1, 0, +1} using Left and Right rotations to guarantee strict O(log n) performance.",
    problemStatement: "Implement a self-balancing AVL Tree supporting insertion and deletion. For every node, maintain the height invariant where the difference between left and right subtree heights never exceeds 1. Rebalance using LL, RR, LR, and RL rotations.",
    realWorldApplication: "High-lookup databases, memory allocators, core operating system file index structures, and real-time gaming spatial partitioning trees.",
    prerequisites: ["Binary search tree operations", "Tree height calculations", "Pointer manipulation"],
    stepByStepExplanation: [
      "Calculate balance factor: `balance = height(left) - height(right)`.",
      "If balance > 1 and new key < left.key: Left-Left (LL) case -> perform single Right Rotation.",
      "If balance < -1 and new key > right.key: Right-Right (RR) case -> perform single Left Rotation.",
      "If balance > 1 and new key > left.key: Left-Right (LR) case -> perform Left Rotation on left child, then Right Rotation on root.",
      "If balance < -1 and new key < right.key: Right-Left (RL) case -> perform Right Rotation on right child, then Left Rotation on root.",
      "Update node heights along the return path to maintain exact balance factors."
    ],
    pseudocode: `function rightRotate(y):
    x = y.left
    T2 = x.right
    x.right = y
    y.left = T2
    updateHeight(y)
    updateHeight(x)
    return x

function leftRotate(x):
    y = x.right
    T2 = y.left
    y.left = x
    x.right = T2
    updateHeight(x)
    updateHeight(y)
    return y`,
    javaImplementation: `public class AVLTree {
    static class Node {
        int key, height;
        Node left, right;

        Node(int d) {
            key = d;
            height = 1;
        }
    }

    private Node root;

    // Helper to get height of node
    private int height(Node N) {
        return N == null ? 0 : N.height;
    }

    // Helper to calculate balance factor
    private int getBalance(Node N) {
        return N == null ? 0 : height(N.left) - height(N.right);
    }

    // Right Rotation around y
    //       y                     x
    //      / \\                 /   \\
    //     x   T3   ===>        T1    y
    //    / \\                       / \\
    //   T1  T2                     T2  T3
    private Node rightRotate(Node y) {
        Node x = y.left;
        Node T2 = x.right;

        // Perform rotation
        x.right = y;
        y.left = T2;

        // Update heights
        y.height = Math.max(height(y.left), height(y.right)) + 1;
        x.height = Math.max(height(x.left), height(x.right)) + 1;

        return x;
    }

    // Left Rotation around x
    //     x                       y
    //    / \\                   /   \\
    //   T1   y     ===>        x     T3
    //       / \\              / \\
    //      T2  T3            T1  T2
    private Node leftRotate(Node x) {
        Node y = x.right;
        Node T2 = y.left;

        // Perform rotation
        y.left = x;
        x.right = T2;

        // Update heights
        x.height = Math.max(height(x.left), height(x.right)) + 1;
        y.height = Math.max(height(y.left), height(y.right)) + 1;

        return y;
    }

    // Insert key with self-balancing rebalances
    public void insert(int key) {
        root = insertRec(root, key);
    }

    private Node insertRec(Node node, int key) {
        // 1. Standard BST insertion
        if (node == null) return new Node(key);

        if (key < node.key)
            node.left = insertRec(node.left, key);
        else if (key > node.key)
            node.right = insertRec(node.right, key);
        else
            return node; // Duplicate keys not permitted

        // 2. Update height of ancestor node
        node.height = 1 + Math.max(height(node.left), height(node.right));

        // 3. Get balance factor to check if unbalanced
        int balance = getBalance(node);

        // 4. Handle 4 rotation cases:

        // Case 1: Left Left (LL)
        if (balance > 1 && key < node.left.key)
            return rightRotate(node);

        // Case 2: Right Right (RR)
        if (balance < -1 && key > node.right.key)
            return leftRotate(node);

        // Case 3: Left Right (LR)
        if (balance > 1 && key > node.left.key) {
            node.left = leftRotate(node.left);
            return rightRotate(node);
        }

        // Case 4: Right Left (RL)
        if (balance < -1 && key < node.right.key) {
            node.right = rightRotate(node.right);
            return leftRotate(node);
        }

        return node;
    }

    public void preOrder() {
        preOrderRec(root);
        System.out.println();
    }

    private void preOrderRec(Node node) {
        if (node != null) {
            System.out.print(node.key + " ");
            preOrderRec(node.left);
            preOrderRec(node.right);
        }
    }

    public static void main(String[] args) {
        AVLTree tree = new AVLTree();

        // Sequential insertions that would create an unbalanced O(n) line in standard BST:
        // 10, 20, 30, 40, 50, 25
        int[] input = {10, 20, 30, 40, 50, 25};
        for (int val : input) {
            tree.insert(val);
        }

        System.out.println("Preorder traversal of constructed balanced AVL tree:");
        tree.preOrder();
        System.out.println("Root is 30 (height balanced), left subtree has 20 & 10/25, right subtree has 40 & 50.");
    }
}`,
    sampleInput: "Insert sequentially into AVL tree: [10, 20, 30, 40, 50, 25]",
    expectedOutput: "Preorder traversal of constructed balanced AVL tree:\n30 20 10 25 40 50 \nRoot is 30 (height balanced), left subtree has 20 & 10/25, right subtree has 40 & 50.",
    codeExplanation: "1. `insertRec` executes bottom-up backtracking: as recursive calls return, each ancestor's height is updated.\n2. The balance factor determines whether the subtree violated the [-1, +1] invariant.\n3. Four rotation configurations (LL, RR, LR, RL) perform constant time pointer rewiring to restore balance.\n4. Even with worst-case sorted inputs, height is mathematically strictly bounded by 1.44 * log2(n).",
    timeComplexity: {
      best: "O(log n) - Search, insert, and delete guaranteed.",
      average: "O(log n) - Strict logarithmic depth.",
      worst: "O(log n) - Strictly maintained by rotations.",
      note: "Height never exceeds 1.44 log2(N), guaranteeing logarithmic performance under any insertion sequence."
    },
    spaceComplexity: {
      value: "O(log n)",
      note: "Recursion depth bounded strictly by logarithmic tree height."
    },
    advantages: [
      "Guarantees worst-case O(log n) lookup, insertion, and deletion.",
      "Faster lookups than Red-Black trees due to stricter height balance.",
      "Prevents catastrophic tree skewing from ordered inputs."
    ],
    limitations: [
      "More rotations during insertion/deletion than Red-Black trees.",
      "Requires storing height or balance factor integer in every node."
    ],
    edgeCases: [
      "Inserting into empty tree initializes root.",
      "Duplicate keys ignored cleanly.",
      "Double rotation (LR / RL) cases properly restructure the knee bend."
    ],
    practiceProblems: [
      { title: "1382. Balance a Binary Search Tree", difficulty: "Medium", link: "https://leetcode.com/problems/balance-a-binary-search-tree/" },
      { title: "108. Convert Sorted Array to Binary Search Tree", difficulty: "Easy", link: "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/" },
      { title: "110. Balanced Binary Tree", difficulty: "Easy", link: "https://leetcode.com/problems/balanced-binary-tree/" }
    ]
  }
};
