// Java Implementations and Complete Content for Linked Lists Module

export const LINKED_LISTS_IMPLEMENTATIONS = {
  "singly-linked-list": {
    id: "singly-linked-list",
    title: "Singly Linked List: Node Creation, Mutation & Traversal",
    category: "linked-lists",
    categoryTitle: "Linked Lists",
    subcategory: "Linear Linked Structures",
    slug: "singly-linked-list",
    difficulty: "Easy",
    hasVisualizer: true,
    shortDescription: "A dynamic linear collection of individual nodes containing data and a reference pointer to the next node in heap memory.",
    problemStatement: "Implement a complete Singly Linked List class in Java supporting: node creation, insertion at head O(1), insertion at tail O(n), insertion at index, deletion by value, deletion at head, and forward traversal.",
    realWorldApplication: "Operating system free memory block allocation tracking, hash table separate chaining buckets, undo history navigation.",
    prerequisites: ["Reference pointers in Java", "Classes and objects"],
    stepByStepExplanation: [
      "Define `Node` class containing `int data` and `Node next`.",
      "Insertion at beginning: create new node, point `newNode.next = head`, update `head = newNode` (O(1)).",
      "Insertion at end: traverse until `curr.next == null`, set `curr.next = newNode` (O(n)).",
      "Deletion by value: track `prev` and `curr`. When match found, rewire `prev.next = curr.next`.",
      "Traversal: start at `head`, print `curr.data`, advance `curr = curr.next` until `null`."
    ],
    pseudocode: `class Node:
    data, next = null

class LinkedList:
    head = null
    function insertHead(val):
        newNode = Node(val)
        newNode.next = head
        head = newNode

    function deleteVal(val):
        if head.data == val: head = head.next
        prev = head
        while prev.next and prev.next.data != val:
            prev = prev.next
        if prev.next: prev.next = prev.next.next`,
    javaImplementation: `public class SinglyLinkedListDemo {
    // 1. Node definition
    static class ListNode {
        int val;
        ListNode next;

        ListNode(int val) {
            this.val = val;
            this.next = null;
        }
    }

    // 2. Linked List operations
    static class CustomLinkedList {
        private ListNode head;
        private int size;

        public CustomLinkedList() {
            this.head = null;
            this.size = 0;
        }

        // Insertion at beginning - O(1)
        public void insertAtHead(int val) {
            ListNode newNode = new ListNode(val);
            newNode.next = head;
            head = newNode;
            size++;
        }

        // Insertion at end - O(n) or O(1) with tail pointer
        public void insertAtTail(int val) {
            ListNode newNode = new ListNode(val);
            if (head == null) {
                head = newNode;
            } else {
                ListNode curr = head;
                while (curr.next != null) {
                    curr = curr.next;
                }
                curr.next = newNode;
            }
            size++;
        }

        // Deletion by value - O(n)
        public boolean deleteByValue(int target) {
            if (head == null) return false;

            if (head.val == target) {
                head = head.next;
                size--;
                return true;
            }

            ListNode curr = head;
            while (curr.next != null && curr.next.val != target) {
                curr = curr.next;
            }

            if (curr.next != null) {
                curr.next = curr.next.next; // Unlink target node
                size--;
                return true;
            }
            return false;
        }

        // Forward traversal - O(n)
        public void display() {
            ListNode curr = head;
            StringBuilder sb = new StringBuilder();
            while (curr != null) {
                sb.append(curr.val).append(" -> ");
                curr = curr.next;
            }
            sb.append("null");
            System.out.println("List: " + sb.toString() + " (Size: " + size + ")");
        }
    }

    public static void main(String[] args) {
        CustomLinkedList list = new CustomLinkedList();

        System.out.println("--- Insertion Operations ---");
        list.insertAtHead(20);
        list.insertAtHead(10);
        list.insertAtTail(30);
        list.insertAtTail(40);
        list.display(); // 10 -> 20 -> 30 -> 40 -> null

        System.out.println("\\n--- Deletion Operation (Delete 20) ---");
        list.deleteByValue(20);
        list.display(); // 10 -> 30 -> 40 -> null
    }
}`,
    sampleInput: "Insert at head: 20, 10; Insert at tail: 30, 40; Delete: 20",
    expectedOutput: "--- Insertion Operations ---\nList: 10 -> 20 -> 30 -> 40 -> null (Size: 4)\n\n--- Deletion Operation (Delete 20) ---\nList: 10 -> 30 -> 40 -> null (Size: 3)",
    codeExplanation: "1. `insertAtHead` re-points `newNode.next = head` and updates `head` in constant O(1) time.\n2. `deleteByValue` skips the target node reference by setting `curr.next = curr.next.next`.\n3. The disconnected node is automatically reclaimed by the Java Garbage Collector.",
    timeComplexity: {
      best: "O(1) - Head insertion or deletion.",
      average: "O(n) - Tail operations and value search.",
      worst: "O(n) - Traversal across all n nodes.",
      note: "No array resizing or element shifting overhead."
    },
    spaceComplexity: {
      value: "O(n)",
      note: "Each node consumes heap memory for data plus a pointer reference."
    },
    advantages: [
      "Dynamic size: can grow and shrink without preallocated memory boundaries.",
      "Constant time O(1) insertion and deletion at head without shifting elements."
    ],
    limitations: [
      "No random access: accessing element at index i takes O(i) time.",
      "Extra memory per node to store reference pointers."
    ],
    edgeCases: [
      "Empty list (head == null).",
      "Single node list deletion.",
      "Deleting node not present in list."
    ],
    practiceProblems: [
      { title: "237. Delete Node in a Linked List", difficulty: "Medium", link: "https://leetcode.com/problems/delete-node-in-a-linked-list/" },
      { title: "707. Design Linked List", difficulty: "Medium", link: "https://leetcode.com/problems/design-linked-list/" }
    ]
  },

  "doubly-linked-list": {
    id: "doubly-linked-list",
    title: "Doubly Linked List (Bidirectional Pointers)",
    category: "linked-lists",
    categoryTitle: "Linked Lists",
    subcategory: "Linear Linked Structures",
    slug: "doubly-linked-list",
    difficulty: "Medium",
    hasVisualizer: false,
    shortDescription: "A linked list where every node maintains two pointers: one pointing forward to `next` and one pointing backward to `prev`, enabling bidirectional traversal and O(1) node deletion.",
    problemStatement: "Implement a Doubly Linked List in Java supporting insertion at head, insertion at tail, bidirectional forward/backward printing, and O(1) node deletion given a direct pointer to the node.",
    realWorldApplication: "LRU (Least Recently Used) Cache implementation, browser back and forward button history, music player next/previous track playlists.",
    prerequisites: ["Singly Linked List", "Pointer manipulation"],
    stepByStepExplanation: [
      "Define `DoublyNode` with `int val`, `DoublyNode next`, and `DoublyNode prev`.",
      "Insertion at head: `newNode.next = head; if (head != null) head.prev = newNode; head = newNode;`",
      "O(1) Node removal given node: `node.prev.next = node.next; if (node.next != null) node.next.prev = node.prev;`",
      "Traversal can proceed forwards or backwards via `tail.prev`."
    ],
    pseudocode: `class DoublyNode:
    val, prev = null, next = null

function removeNode(node):
    node.prev.next = node.next
    if node.next != null:
        node.next.prev = node.prev`,
    javaImplementation: `public class DoublyLinkedListDemo {
    static class Node {
        int val;
        Node prev;
        Node next;

        Node(int val) {
            this.val = val;
            this.prev = null;
            this.next = null;
        }
    }

    static class DoublyLinkedList {
        private Node head;
        private Node tail;

        public void insertAtHead(int val) {
            Node newNode = new Node(val);
            if (head == null) {
                head = tail = newNode;
            } else {
                newNode.next = head;
                head.prev = newNode;
                head = newNode;
            }
        }

        public void insertAtTail(int val) {
            Node newNode = new Node(val);
            if (tail == null) {
                head = tail = newNode;
            } else {
                tail.next = newNode;
                newNode.prev = tail;
                tail = newNode;
            }
        }

        // O(1) Deletion given a direct node reference
        public void remove(Node node) {
            if (node == null) return;

            if (node == head) {
                head = node.next;
                if (head != null) head.prev = null;
            } else {
                node.prev.next = node.next;
            }

            if (node == tail) {
                tail = node.prev;
                if (tail != null) tail.next = null;
            } else if (node.next != null) {
                node.next.prev = node.prev;
            }
        }

        public void printForward() {
            System.out.print("Forward:  ");
            Node curr = head;
            while (curr != null) {
                System.out.print(curr.val + (curr.next != null ? " <-> " : ""));
                curr = curr.next;
            }
            System.out.println();
        }

        public void printBackward() {
            System.out.print("Backward: ");
            Node curr = tail;
            while (curr != null) {
                System.out.print(curr.val + (curr.prev != null ? " <-> " : ""));
                curr = curr.prev;
            }
            System.out.println();
        }
    }

    public static void main(String[] args) {
        DoublyLinkedList dll = new DoublyLinkedList();
        dll.insertAtTail(10);
        dll.insertAtTail(20);
        dll.insertAtTail(30);

        dll.printForward();  // 10 <-> 20 <-> 30
        dll.printBackward(); // 30 <-> 20 <-> 10
    }
}`,
    sampleInput: "Insert at tail: 10, 20, 30",
    expectedOutput: "Forward:  10 <-> 20 <-> 30\nBackward: 30 <-> 20 <-> 10",
    codeExplanation: "1. Each node maintains both `prev` and `next` references.\n2. Deleting a node given its pointer takes strictly O(1) time without needing to scan from the head to find the predecessor.\n3. Enables bidirectional iteration.",
    timeComplexity: {
      best: "O(1) - Head/tail insertion and given-node deletion.",
      average: "O(n) - Value search.",
      worst: "O(n) - Full traversal.",
      note: "Constant-time O(1) removals make DLL the backbone of LRU Caches."
    },
    spaceComplexity: {
      value: "O(n)",
      note: "Two pointer references per node (prev and next)."
    },
    advantages: [
      "Bidirectional traversal.",
      "O(1) deletion of an arbitrary node when given its reference."
    ],
    limitations: [
      "Consumes more memory per node (2 references vs 1 in singly linked list).",
      "More pointer rewiring operations required on every mutation."
    ],
    edgeCases: [
      "Deleting the head or tail node.",
      "List with only 1 node."
    ],
    practiceProblems: [
      { title: "146. LRU Cache", difficulty: "Medium", link: "https://leetcode.com/problems/lru-cache/" },
      { title: "430. Flatten a Multilevel Doubly Linked List", difficulty: "Medium", link: "https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/" }
    ]
  },

  "circular-linked-list": {
    id: "circular-linked-list",
    title: "Circular Linked List (Ring Structure)",
    category: "linked-lists",
    categoryTitle: "Linked Lists",
    subcategory: "Linear Linked Structures",
    slug: "circular-linked-list",
    difficulty: "Medium",
    hasVisualizer: false,
    shortDescription: "A linked list where the last node points back to the head node instead of null, forming a continuous ring buffer.",
    problemStatement: "Implement a Circular Linked List in Java. Support insertion at beginning and end, and traverse the ring safely without entering an infinite loop.",
    realWorldApplication: "Round-robin CPU process scheduling, multiplayer board game turn management, audio track continuous looping.",
    prerequisites: ["Singly Linked List", "Loop termination"],
    stepByStepExplanation: [
      "In a circular list, `last.next == head` rather than `null`.",
      "Traversal loop condition: `do { ... curr = curr.next; } while (curr != head);`.",
      "Maintaining a `tail` pointer allows O(1) insertion at both beginning and end.",
      "Prevents null pointer dereferences."
    ],
    pseudocode: `class CircularList:
    tail = null  // tail.next is head!
    function insert(val):
        newNode = Node(val)
        if tail == null:
            tail = newNode
            tail.next = tail
        else:
            newNode.next = tail.next
            tail.next = newNode
            tail = newNode`,
    javaImplementation: `public class CircularLinkedListDemo {
    static class Node {
        int val;
        Node next;

        Node(int val) {
            this.val = val;
            this.next = null;
        }
    }

    static class CircularLinkedList {
        private Node tail; // Points to last node; tail.next is head!

        public void insertAtEnd(int val) {
            Node newNode = new Node(val);
            if (tail == null) {
                tail = newNode;
                tail.next = tail; // Points to itself
            } else {
                newNode.next = tail.next; // New node points to head
                tail.next = newNode;      // Old tail points to new node
                tail = newNode;           // Update tail pointer
            }
        }

        public void display() {
            if (tail == null) {
                System.out.println("Circular List is empty.");
                return;
            }

            Node head = tail.next;
            Node curr = head;
            System.out.print("Circular Ring: ");
            do {
                System.out.print(curr.val + " -> ");
                curr = curr.next;
            } while (curr != head);
            System.out.println("(loops back to " + head.val + ")");
        }
    }

    public static void main(String[] args) {
        CircularLinkedList cll = new CircularLinkedList();
        cll.insertAtEnd(1);
        cll.insertAtEnd(2);
        cll.insertAtEnd(3);
        cll.insertAtEnd(4);

        cll.display(); // 1 -> 2 -> 3 -> 4 -> (loops back to 1)
    }
}`,
    sampleInput: "Insert: 1, 2, 3, 4",
    expectedOutput: "Circular Ring: 1 -> 2 -> 3 -> 4 -> (loops back to 1)",
    codeExplanation: "1. By maintaining a pointer to `tail` rather than `head`, `tail.next` is the head.\n2. This enables O(1) insertion at both the head and the tail without any linear scanning.\n3. Uses `do ... while (curr != head)` to traverse all elements exactly once.",
    timeComplexity: {
      best: "O(1) - Head and tail insertion with tail pointer.",
      average: "O(n) - Value search and full round traversal.",
      worst: "O(n) - Linear traversal.",
      note: "Continuous cyclic access."
    },
    spaceComplexity: {
      value: "O(n)",
      note: "Standard dynamic node heap allocation."
    },
    advantages: [
      "Any node can be a starting point for full list traversal.",
      "Ideal for round-robin scheduling algorithms."
    ],
    limitations: [
      "Requires careful loop condition to avoid infinite looping bugs."
    ],
    edgeCases: [
      "Empty list.",
      "Single node pointing to itself (`node.next == node`)."
    ],
    practiceProblems: [
      { title: "141. Linked List Cycle", difficulty: "Easy", link: "https://leetcode.com/problems/linked-list-cycle/" },
      { title: "708. Insert into a Sorted Circular Linked List", difficulty: "Medium", link: "https://leetcode.com/problems/insert-into-a-sorted-circular-linked-list/" }
    ]
  },

  "linked-list-reversal": {
    id: "linked-list-reversal",
    title: "Linked List Reversal (Iterative & Recursive)",
    category: "linked-lists",
    categoryTitle: "Linked Lists",
    subcategory: "Linear Linked Structures",
    slug: "linked-list-reversal",
    difficulty: "Medium",
    hasVisualizer: true,
    shortDescription: "Reversing the directional pointer links of a singly linked list in-place using the classic 3-pointer pattern or recursion.",
    problemStatement: "Given the `head` of a singly linked list, reverse the list, and return the reversed list's new head.",
    realWorldApplication: "Reversing undo/redo state stacks, big integer arithmetic on reverse linked digits, reversing packet sequences.",
    prerequisites: ["Singly Linked List", "Pointer rewiring"],
    stepByStepExplanation: [
      "Initialize `prev = null`, `curr = head`.",
      "While `curr != null`:",
      "Store `nextTemp = curr.next` (preserves remaining list).",
      "Reverse arrow: `curr.next = prev`.",
      "Advance pointers: `prev = curr`, `curr = nextTemp`.",
      "Return `prev` (points to new head)."
    ],
    pseudocode: `function reverseList(head):
    prev = null, curr = head
    while curr != null:
        nextTemp = curr.next
        curr.next = prev
        prev = curr
        curr = nextTemp
    return prev`,
    javaImplementation: `public class ReverseLinkedList {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) { this.val = val; }
    }

    // Approach 1: Iterative 3-Pointers - O(n) Time, O(1) Space
    public static ListNode reverseIterative(ListNode head) {
        ListNode prev = null;
        ListNode curr = head;

        while (curr != null) {
            ListNode nextTemp = curr.next; // Save next node
            curr.next = prev;              // Reverse pointer arrow
            prev = curr;                   // Move prev forward
            curr = nextTemp;               // Move curr forward
        }
        return prev; // prev is the new head
    }

    // Approach 2: Recursive Reversal - O(n) Time, O(n) Stack Space
    public static ListNode reverseRecursive(ListNode head) {
        if (head == null || head.next == null) {
            return head; // Base case: last node becomes new head
        }

        ListNode newHead = reverseRecursive(head.next);
        head.next.next = head; // Make next node point back to curr
        head.next = null;      // Sever old forward link
        return newHead;
    }

    public static void printList(ListNode head) {
        ListNode curr = head;
        while (curr != null) {
            System.out.print(curr.val + (curr.next != null ? " -> " : ""));
            curr = curr.next;
        }
        System.out.println();
    }

    public static void main(String[] args) {
        ListNode head = new ListNode(1);
        head.next = new ListNode(2);
        head.next.next = new ListNode(3);
        head.next.next.next = new ListNode(4);

        System.out.print("Original List:  ");
        printList(head);

        ListNode reversed = reverseIterative(head);
        System.out.print("Reversed List:  ");
        printList(reversed);
    }
}`,
    sampleInput: "List: 1 -> 2 -> 3 -> 4 -> null",
    expectedOutput: "Original List:  1 -> 2 -> 3 -> 4\nReversed List:  4 -> 3 -> 2 -> 1",
    codeExplanation: "1. Iterative reversal uses 3 pointers: `prev`, `curr`, and `nextTemp`.\n2. Never creates new nodes, maintaining strictly O(1) auxiliary memory.\n3. Recursive reversal elegantly rewires `head.next.next = head` on the stack unwind.",
    timeComplexity: {
      best: "O(n) - Single linear pass.",
      average: "O(n) - Traverses all n nodes.",
      worst: "O(n) - Guaranteed linear bound.",
      note: "Processes every node exactly once."
    },
    spaceComplexity: {
      value: "O(1) iterative vs O(n) recursive stack",
      note: "Iterative approach uses constant memory."
    },
    advantages: [
      "In-place link reversal with zero extra heap memory.",
      "Foundational pattern for complex list problems (e.g. palindrome linked list, reverse in k-groups)."
    ],
    limitations: [
      "Destructive operation: original list order is mutated."
    ],
    edgeCases: [
      "Empty list (head == null) returns null.",
      "Single node list returns the node itself."
    ],
    practiceProblems: [
      { title: "206. Reverse Linked List", difficulty: "Easy", link: "https://leetcode.com/problems/reverse-linked-list/" },
      { title: "92. Reverse Linked List II", difficulty: "Medium", link: "https://leetcode.com/problems/reverse-linked-list-ii/" },
      { title: "25. Reverse Nodes in k-Group", difficulty: "Hard", link: "https://leetcode.com/problems/reverse-nodes-in-k-group/" }
    ]
  },

  "cycle-detection": {
    id: "cycle-detection",
    title: "Cycle Detection (Floyd's Tortoise & Hare)",
    category: "linked-lists",
    categoryTitle: "Linked Lists",
    subcategory: "Linear Linked Structures",
    slug: "cycle-detection",
    difficulty: "Medium",
    hasVisualizer: true,
    shortDescription: "Detecting circular loops in linked structures using two pointers moving at different speeds (slow moves 1 step, fast moves 2 steps) in O(1) space.",
    problemStatement: "Given `head`, the head of a linked list, determine if the linked list has a cycle in it. Return true if there is a cycle, and find the starting node of the cycle.",
    realWorldApplication: "Deadlock detection in concurrent resource allocation graphs, memory leak detection in object reference graphs.",
    prerequisites: ["Two Pointers", "Singly Linked List"],
    stepByStepExplanation: [
      "Initialize slow = head, fast = head.",
      "While fast != null and fast.next != null:",
      "Advance slow by 1 step: slow = slow.next.",
      "Advance fast by 2 steps: fast = fast.next.next.",
      "If slow == fast: cycle detected!",
      "To find cycle start: reset slow to head, advance both slow and fast by 1 step until they meet."
    ],
    pseudocode: `function hasCycle(head):
    slow = head, fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast:
            return true
    return false`,
    javaImplementation: `public class FloydCycleDetection {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) { this.val = val; }
    }

    // 1. Detect if cycle exists - O(n) Time, O(1) Space
    public static boolean hasCycle(ListNode head) {
        if (head == null || head.next == null) return false;

        ListNode slow = head;
        ListNode fast = head;

        while (fast != null && fast.next != null) {
            slow = slow.next;         // 1 step
            fast = fast.next.next;    // 2 steps

            if (slow == fast) {
                return true; // Pointers collided inside cycle!
            }
        }
        return false; // Reached null, no cycle
    }

    // 2. Find starting node of cycle - O(n) Time, O(1) Space
    public static ListNode detectCycleStart(ListNode head) {
        if (head == null || head.next == null) return null;

        ListNode slow = head;
        ListNode fast = head;
        boolean hasCycle = false;

        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) {
                hasCycle = true;
                break;
            }
        }

        if (!hasCycle) return null;

        // Reset slow to head, advance both at speed 1 until they meet
        slow = head;
        while (slow != fast) {
            slow = slow.next;
            fast = fast.next;
        }
        return slow; // Cycle start node!
    }

    public static void main(String[] args) {
        ListNode n1 = new ListNode(3);
        ListNode n2 = new ListNode(2);
        ListNode n3 = new ListNode(0);
        ListNode n4 = new ListNode(-4);

        n1.next = n2;
        n2.next = n3;
        n3.next = n4;
        n4.next = n2; // Creates cycle back to node 2

        boolean cycle = hasCycle(n1);
        ListNode start = detectCycleStart(n1);

        System.out.println("Cycle detected: " + cycle);
        System.out.println("Cycle begins at node with value: " + (start != null ? start.val : "null"));
    }
}`,
    sampleInput: "List: 3 -> 2 -> 0 -> -4 (cycle connects back to node with value 2)",
    expectedOutput: "Cycle detected: true\nCycle begins at node with value: 2",
    codeExplanation: "1. The fast pointer reduces distance by 1 node on each step inside the cycle, guaranteeing collision in at most cycle-length steps.\n2. When reset to head, mathematical proof shows distance from head to cycle entrance equals distance from collision point to entrance.",
    timeComplexity: {
      best: "O(1) - When list has no cycle and terminates immediately.",
      average: "O(n) - Collision occurs in at most 2n steps.",
      worst: "O(n) - Strictly linear.",
      note: "Optimal cycle detection."
    },
    spaceComplexity: {
      value: "O(1)",
      note: "Only two pointer references used; no HashSet allocation required."
    },
    advantages: [
      "Strictly O(1) space compared to O(n) HashSet tracking.",
      "Can detect cycles and locate cycle start seamlessly."
    ],
    limitations: [
      "Does not prevent infinite loops in code that does not implement cycle checks."
    ],
    edgeCases: [
      "Empty list or single node pointing to null.",
      "Single node pointing to itself."
    ],
    practiceProblems: [
      { title: "141. Linked List Cycle", difficulty: "Easy", link: "https://leetcode.com/problems/linked-list-cycle/" },
      { title: "142. Linked List Cycle II", difficulty: "Medium", link: "https://leetcode.com/problems/linked-list-cycle-ii/" },
      { title: "287. Find the Duplicate Number", difficulty: "Medium", link: "https://leetcode.com/problems/find-the-duplicate-number/" }
    ]
  },

  "merge-sorted-lists": {
    id: "merge-sorted-lists",
    title: "Merge Two Sorted Lists",
    category: "linked-lists",
    categoryTitle: "Linked Lists",
    subcategory: "Linear Linked Structures",
    slug: "merge-sorted-lists",
    difficulty: "Easy",
    hasVisualizer: false,
    shortDescription: "Splicing together the nodes of two sorted linked lists in non-decreasing order using a dummy head pointer in linear O(n + m) time and O(1) space.",
    problemStatement: "You are given the heads of two sorted linked lists `list1` and `list2`. Merge the two lists into one sorted list by splicing together the nodes of the first two lists. Return the head of the merged linked list.",
    realWorldApplication: "Merging sorted runs in external disk merge sort, database query result set combination.",
    prerequisites: ["Singly Linked List", "Dummy head pattern"],
    stepByStepExplanation: [
      "Create a dummy head node `dummy = new ListNode(-1)` to simplify head edge cases.",
      "Maintain `tail = dummy`.",
      "Compare `list1.val` and `list2.val`: attach smaller node to `tail.next`, advance that list's pointer.",
      "Advance `tail = tail.next`.",
      "When one list runs out, splice remaining nodes of other list: `tail.next = (list1 != null) ? list1 : list2`.",
      "Return `dummy.next`."
    ],
    pseudocode: `function mergeTwoLists(l1, l2):
    dummy = ListNode(0)
    tail = dummy
    while l1 and l2:
        if l1.val <= l2.val:
            tail.next = l1
            l1 = l1.next
        else:
            tail.next = l2
            l2 = l2.next
        tail = tail.next
    tail.next = l1 if l1 else l2
    return dummy.next`,
    javaImplementation: `public class MergeSortedLists {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) { this.val = val; }
    }

    public static ListNode mergeTwoLists(ListNode list1, ListNode list2) {
        // Dummy head avoids special conditional logic for new head
        ListNode dummy = new ListNode(-1);
        ListNode tail = dummy;

        while (list1 != null && list2 != null) {
            if (list1.val <= list2.val) {
                tail.next = list1;
                list1 = list1.next;
            } else {
                tail.next = list2;
                list2 = list2.next;
            }
            tail = tail.next;
        }

        // Attach whatever remains in list1 or list2 in O(1) time
        tail.next = (list1 != null) ? list1 : list2;

        return dummy.next;
    }

    public static void printList(ListNode head) {
        ListNode curr = head;
        while (curr != null) {
            System.out.print(curr.val + (curr.next != null ? " -> " : ""));
            curr = curr.next;
        }
        System.out.println();
    }

    public static void main(String[] args) {
        ListNode l1 = new ListNode(1);
        l1.next = new ListNode(2);
        l1.next.next = new ListNode(4);

        ListNode l2 = new ListNode(1);
        l2.next = new ListNode(3);
        l2.next.next = new ListNode(4);

        System.out.print("List 1: ");
        printList(l1);
        System.out.print("List 2: ");
        printList(l2);

        ListNode merged = mergeTwoLists(l1, l2);
        System.out.print("Merged: ");
        printList(merged);
    }
}`,
    sampleInput: "List 1: 1 -> 2 -> 4; List 2: 1 -> 3 -> 4",
    expectedOutput: "List 1: 1 -> 2 -> 4\nList 2: 1 -> 3 -> 4\nMerged: 1 -> 1 -> 2 -> 3 -> 4 -> 4",
    codeExplanation: "1. The `dummy` node pattern avoids checking `if (head == null)` on the first insert.\n2. In-place splicing simply rewires existing node references without allocating new `ListNode` objects.\n3. The non-empty trailing list is attached in single O(1) step.",
    timeComplexity: {
      best: "O(1) - If one list is empty upfront.",
      average: "O(n + m) - Slices through total nodes.",
      worst: "O(n + m) - Where n and m are lengths of lists.",
      note: "Linear in combined length."
    },
    spaceComplexity: {
      value: "O(1)",
      note: "In-place link rewiring with zero auxiliary heap allocation."
    },
    advantages: [
      "Strictly O(1) space: splices existing node references.",
      "Stable ordering."
    ],
    limitations: [
      "Destructively modifies input lists."
    ],
    edgeCases: [
      "One list is null (returns the other list directly).",
      "Both lists null (returns null)."
    ],
    practiceProblems: [
      { title: "21. Merge Two Sorted Lists", difficulty: "Easy", link: "https://leetcode.com/problems/merge-two-sorted-lists/" },
      { title: "23. Merge k Sorted Lists", difficulty: "Hard", link: "https://leetcode.com/problems/merge-k-sorted-lists/" }
    ]
  }
};
