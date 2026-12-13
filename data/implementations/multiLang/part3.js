// Python and C++ implementations for Hashing, Trees, Heaps, Tries, and Graphs (20 lessons)

export const MULTI_LANG_PART3 = {
  "hash-tables": {
    python: `class HashTable:
    LOAD_FACTOR = 0.75

    def __init__(self, capacity=8):
        self.capacity = capacity
        self.buckets = [[] for _ in range(capacity)]
        self._size = 0

    def _hash(self, key):
        return hash(key) % self.capacity

    def put(self, key, value):
        idx = self._hash(key)
        for i, (k, _) in enumerate(self.buckets[idx]):
            if k == key:
                self.buckets[idx][i] = (key, value)
                return
        self.buckets[idx].append((key, value))
        self._size += 1
        if self._size / self.capacity > self.LOAD_FACTOR:
            self._rehash()

    def _rehash(self):
        old_buckets = self.buckets
        self.capacity *= 2
        self.buckets = [[] for _ in range(self.capacity)]
        self._size = 0
        for bucket in old_buckets:
            for k, v in bucket:
                self.put(k, v)

    def get(self, key):
        idx = self._hash(key)
        for k, v in self.buckets[idx]:
            if k == key:
                return v
        return None

    def remove(self, key):
        idx = self._hash(key)
        for i, (k, _) in enumerate(self.buckets[idx]):
            if k == key:
                self.buckets[idx].pop(i)
                self._size -= 1
                return True
        return False

    def size(self):
        return self._size


if __name__ == "__main__":
    ht = HashTable()
    ht.put("apple", 10)
    ht.put("banana", 20)
    print("apple:", ht.get("apple"), "size:", ht.size())
    ht.put("apple", 15)
    print("updated apple:", ht.get("apple"))
    ht.remove("banana")
    print("banana after remove:", ht.get("banana"), "size:", ht.size())`,
    cpp: `#include <iostream>
#include <list>
#include <string>
#include <utility>
#include <vector>
using namespace std;

class HashTable {
    static constexpr double LOAD_FACTOR = 0.75;
    int capacity;
    int count = 0;
    vector<list<pair<string, int>>> buckets;

    int hashKey(const string& key) const {
        return static_cast<int>(hash<string>{}(key) % capacity);
    }

    void rehash() {
        auto oldBuckets = move(buckets);
        capacity *= 2;
        buckets.assign(capacity, list<pair<string, int>>{});
        count = 0;
        for (const auto& bucket : oldBuckets) {
            for (const auto& kv : bucket) {
                put(kv.first, kv.second);
            }
        }
    }

public:
    HashTable(int cap = 8) : capacity(cap), buckets(cap) {}

    void put(const string& key, int value) {
        int idx = hashKey(key);
        for (auto& kv : buckets[idx]) {
            if (kv.first == key) {
                kv.second = value;
                return;
            }
        }
        buckets[idx].push_back({key, value});
        count++;
        if (static_cast<double>(count) / capacity > LOAD_FACTOR) {
            rehash();
        }
    }

    int get(const string& key) const {
        int idx = hashKey(key);
        for (const auto& kv : buckets[idx]) {
            if (kv.first == key) return kv.second;
        }
        return -1;
    }

    bool remove(const string& key) {
        int idx = hashKey(key);
        for (auto it = buckets[idx].begin(); it != buckets[idx].end(); ++it) {
            if (it->first == key) {
                buckets[idx].erase(it);
                count--;
                return true;
            }
        }
        return false;
    }

    int size() const { return count; }
};

int main() {
    HashTable ht;
    ht.put("apple", 10);
    ht.put("banana", 20);
    cout << "apple: " << ht.get("apple") << ", size: " << ht.size() << "\\n";
    ht.put("apple", 15);
    cout << "updated apple: " << ht.get("apple") << "\\n";
    ht.remove("banana");
    cout << "banana after remove: " << ht.get("banana") << ", size: " << ht.size() << "\\n";
    return 0;
}`,
  },

  "collision-handling": {
    python: `class LinearProbingHashTable:
    EMPTY = object()
    DELETED = object()

    def __init__(self, capacity=7):
        self.capacity = capacity
        self.keys = [self.EMPTY] * capacity
        self.values = [None] * capacity

    def _hash(self, key):
        return key % self.capacity

    def put(self, key, value):
        idx = self._hash(key)
        first_deleted = -1
        for _ in range(self.capacity):
            if self.keys[idx] is self.EMPTY:
                target = first_deleted if first_deleted != -1 else idx
                self.keys[target] = key
                self.values[target] = value
                return True
            if self.keys[idx] is self.DELETED and first_deleted == -1:
                first_deleted = idx
            elif self.keys[idx] == key:
                self.values[idx] = value
                return True
            idx = (idx + 1) % self.capacity
        if first_deleted != -1:
            self.keys[first_deleted] = key
            self.values[first_deleted] = value
            return True
        return False

    def get(self, key):
        idx = self._hash(key)
        for _ in range(self.capacity):
            if self.keys[idx] is self.EMPTY:
                return None
            if self.keys[idx] is not self.DELETED and self.keys[idx] == key:
                return self.values[idx]
            idx = (idx + 1) % self.capacity
        return None

    def remove(self, key):
        idx = self._hash(key)
        for _ in range(self.capacity):
            if self.keys[idx] is self.EMPTY:
                return False
            if self.keys[idx] is not self.DELETED and self.keys[idx] == key:
                self.keys[idx] = self.DELETED
                self.values[idx] = None
                return True
            idx = (idx + 1) % self.capacity
        return False


if __name__ == "__main__":
    ht = LinearProbingHashTable(7)
    for k in [10, 17, 24]:  # all hash to index 3 mod 7
        ht.put(k, k * 10)
    print("Get 17:", ht.get(17))
    ht.remove(17)
    print("Get 17 after remove:", ht.get(17), "Get 24:", ht.get(24))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

class LinearProbingHashTable {
    enum State { EMPTY, OCCUPIED, DELETED };
    int capacity;
    vector<int> keys;
    vector<int> values;
    vector<State> states;

    int hashKey(int key) const {
        return ((key % capacity) + capacity) % capacity;
    }

public:
    LinearProbingHashTable(int cap = 7)
        : capacity(cap), keys(cap, 0), values(cap, 0), states(cap, EMPTY) {}

    bool put(int key, int value) {
        int idx = hashKey(key);
        int firstDeleted = -1;
        for (int i = 0; i < capacity; ++i) {
            if (states[idx] == EMPTY) {
                int target = (firstDeleted != -1) ? firstDeleted : idx;
                keys[target] = key;
                values[target] = value;
                states[target] = OCCUPIED;
                return true;
            }
            if (states[idx] == DELETED && firstDeleted == -1) {
                firstDeleted = idx;
            } else if (states[idx] == OCCUPIED && keys[idx] == key) {
                values[idx] = value;
                return true;
            }
            idx = (idx + 1) % capacity;
        }
        if (firstDeleted != -1) {
            keys[firstDeleted] = key;
            values[firstDeleted] = value;
            states[firstDeleted] = OCCUPIED;
            return true;
        }
        return false;
    }

    int get(int key) const {
        int idx = hashKey(key);
        for (int i = 0; i < capacity; ++i) {
            if (states[idx] == EMPTY) return -1;
            if (states[idx] == OCCUPIED && keys[idx] == key) return values[idx];
            idx = (idx + 1) % capacity;
        }
        return -1;
    }

    bool remove(int key) {
        int idx = hashKey(key);
        for (int i = 0; i < capacity; ++i) {
            if (states[idx] == EMPTY) return false;
            if (states[idx] == OCCUPIED && keys[idx] == key) {
                states[idx] = DELETED;
                return true;
            }
            idx = (idx + 1) % capacity;
        }
        return false;
    }
};

int main() {
    LinearProbingHashTable ht(7);
    ht.put(10, 100);
    ht.put(17, 170);
    ht.put(24, 240);
    cout << "Get 17: " << ht.get(17) << "\\n";
    ht.remove(17);
    cout << "Get 17 after remove: " << ht.get(17) << ", Get 24: " << ht.get(24) << "\\n";
    return 0;
}`,
  },

  "two-sum": {
    python: `def two_sum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []


if __name__ == "__main__":
    nums = [2, 7, 11, 15]
    target = 9
    print("Indices:", two_sum(nums, target))`,
    cpp: `#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;

vector<int> twoSum(const vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        int complement = target - nums[i];
        auto it = seen.find(complement);
        if (it != seen.end()) {
            return {it->second, i};
        }
        seen[nums[i]] = i;
    }
    return {};
}

int main() {
    vector<int> nums = {2, 7, 11, 15};
    vector<int> res = twoSum(nums, 9);
    if (!res.empty()) {
        cout << "Indices: [" << res[0] << ", " << res[1] << "]\\n";
    }
    return 0;
}`,
  },

  "subarray-sum-zero": {
    python: `def subarray_sum(nums, k):
    if not nums:
        return 0
    prefix_count = {0: 1}
    prefix_sum = 0
    total_subarrays = 0

    for num in nums:
        prefix_sum += num
        total_subarrays += prefix_count.get(prefix_sum - k, 0)
        prefix_count[prefix_sum] = prefix_count.get(prefix_sum, 0) + 1
    return total_subarrays


if __name__ == "__main__":
    arr = [1, 1, 1]
    print("Subarrays summing to 2:", subarray_sum(arr, 2))
    print("Zero-sum subarrays in [4, 2, -3, 1, 6]:", subarray_sum([4, 2, -3, 1, 6], 0))`,
    cpp: `#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;

int subarraySum(const vector<int>& nums, int k) {
    if (nums.empty()) return 0;
    unordered_map<int, int> prefixCount;
    prefixCount[0] = 1;
    int prefixSum = 0;
    int totalSubarrays = 0;

    for (int num : nums) {
        prefixSum += num;
        auto it = prefixCount.find(prefixSum - k);
        if (it != prefixCount.end()) {
            totalSubarrays += it->second;
        }
        prefixCount[prefixSum]++;
    }
    return totalSubarrays;
}

int main() {
    cout << "Subarrays summing to 2: " << subarraySum({1, 1, 1}, 2) << "\\n";
    cout << "Zero-sum subarrays: " << subarraySum({4, 2, -3, 1, 6}, 0) << "\\n";
    return 0;
}`,
  },

  "binary-tree-traversals": {
    python: `from collections import deque


class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def preorder(root, res):
    if not root:
        return
    res.append(root.val)
    preorder(root.left, res)
    preorder(root.right, res)


def inorder(root, res):
    if not root:
        return
    inorder(root.left, res)
    res.append(root.val)
    inorder(root.right, res)


def postorder(root, res):
    if not root:
        return
    postorder(root.left, res)
    postorder(root.right, res)
    res.append(root.val)


def level_order(root):
    if not root:
        return []
    q = deque([root])
    res = []
    while q:
        node = q.popleft()
        res.append(node.val)
        if node.left:
            q.append(node.left)
        if node.right:
            q.append(node.right)
    return res


if __name__ == "__main__":
    root = TreeNode(1, TreeNode(2, TreeNode(4), TreeNode(5)), TreeNode(3))
    pre, ino, post = [], [], []
    preorder(root, pre)
    inorder(root, ino)
    postorder(root, post)
    print("Preorder:", pre)
    print("Inorder:", ino)
    print("Postorder:", post)
    print("Level-order:", level_order(root))`,
    cpp: `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int v, TreeNode* l = nullptr, TreeNode* r = nullptr)
        : val(v), left(l), right(r) {}
};

void preorder(TreeNode* root, vector<int>& res) {
    if (!root) return;
    res.push_back(root->val);
    preorder(root->left, res);
    preorder(root->right, res);
}

void inorder(TreeNode* root, vector<int>& res) {
    if (!root) return;
    inorder(root->left, res);
    res.push_back(root->val);
    inorder(root->right, res);
}

void postorder(TreeNode* root, vector<int>& res) {
    if (!root) return;
    postorder(root->left, res);
    postorder(root->right, res);
    res.push_back(root->val);
}

vector<int> levelOrder(TreeNode* root) {
    if (!root) return {};
    queue<TreeNode*> q;
    q.push(root);
    vector<int> res;
    while (!q.empty()) {
        TreeNode* node = q.front();
        q.pop();
        res.push_back(node->val);
        if (node->left) q.push(node->left);
        if (node->right) q.push(node->right);
    }
    return res;
}

void printVec(const string& label, const vector<int>& v) {
    cout << label << ": ";
    for (int x : v) cout << x << " ";
    cout << "\\n";
}

int main() {
    TreeNode* root = new TreeNode(1,
        new TreeNode(2, new TreeNode(4), new TreeNode(5)),
        new TreeNode(3));
    vector<int> pre, ino, post;
    preorder(root, pre);
    inorder(root, ino);
    postorder(root, post);
    printVec("Preorder", pre);
    printVec("Inorder", ino);
    printVec("Postorder", post);
    printVec("Level-order", levelOrder(root));
    return 0;
}`,
  },

  "tree-height-diameter": {
    python: `class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def height_and_diameter(root):
    best_diameter = 0

    def height(node):
        nonlocal best_diameter
        if not node:
            return 0
        lh = height(node.left)
        rh = height(node.right)
        best_diameter = max(best_diameter, lh + rh)
        return 1 + max(lh, rh)

    h = height(root)
    return h, best_diameter


if __name__ == "__main__":
    root = TreeNode(1, TreeNode(2, TreeNode(4), TreeNode(5)), TreeNode(3))
    h, d = height_and_diameter(root)
    print("Height (nodes):", h, "Diameter (edges):", d)`,
    cpp: `#include <algorithm>
#include <iostream>
using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int v, TreeNode* l = nullptr, TreeNode* r = nullptr)
        : val(v), left(l), right(r) {}
};

int heightHelper(TreeNode* node, int& diameter) {
    if (!node) return 0;
    int lh = heightHelper(node->left, diameter);
    int rh = heightHelper(node->right, diameter);
    diameter = max(diameter, lh + rh);
    return 1 + max(lh, rh);
}

int main() {
    TreeNode* root = new TreeNode(1,
        new TreeNode(2, new TreeNode(4), new TreeNode(5)),
        new TreeNode(3));
    int diameter = 0;
    int height = heightHelper(root, diameter);
    cout << "Height (nodes): " << height << ", Diameter (edges): " << diameter << "\\n";
    return 0;
}`,
  },

  "binary-search-tree": {
    python: `class BSTNode:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None


def insert_bst(root, val):
    if not root:
        return BSTNode(val)
    if val < root.val:
        root.left = insert_bst(root.left, val)
    elif val > root.val:
        root.right = insert_bst(root.right, val)
    return root


def search_bst(root, target):
    while root:
        if root.val == target:
            return True
        root = root.left if target < root.val else root.right
    return False


def delete_bst(root, key):
    if not root:
        return None
    if key < root.val:
        root.left = delete_bst(root.left, key)
    elif key > root.val:
        root.right = delete_bst(root.right, key)
    else:
        if not root.left:
            return root.right
        if not root.right:
            return root.left
        succ = root.right
        while succ.left:
            succ = succ.left
        root.val = succ.val
        root.right = delete_bst(root.right, succ.val)
    return root


def inorder_bst(root, res):
    if not root:
        return
    inorder_bst(root.left, res)
    res.append(root.val)
    inorder_bst(root.right, res)


if __name__ == "__main__":
    root = None
    for x in [8, 3, 10, 1, 6, 14]:
        root = insert_bst(root, x)
    print("Search 6:", search_bst(root, 6))
    root = delete_bst(root, 3)
    ino = []
    inorder_bst(root, ino)
    print("Inorder after deleting 3:", ino)`,
    cpp: `#include <iostream>
using namespace std;

struct BSTNode {
    int val;
    BSTNode* left;
    BSTNode* right;
    BSTNode(int v) : val(v), left(nullptr), right(nullptr) {}
};

BSTNode* insertBST(BSTNode* root, int val) {
    if (!root) return new BSTNode(val);
    if (val < root->val) root->left = insertBST(root->left, val);
    else if (val > root->val) root->right = insertBST(root->right, val);
    return root;
}

bool searchBST(BSTNode* root, int target) {
    while (root) {
        if (root->val == target) return true;
        root = (target < root->val) ? root->left : root->right;
    }
    return false;
}

BSTNode* deleteBST(BSTNode* root, int key) {
    if (!root) return nullptr;
    if (key < root->val) root->left = deleteBST(root->left, key);
    else if (key > root->val) root->right = deleteBST(root->right, key);
    else {
        if (!root->left) {
            BSTNode* right = root->right;
            delete root;
            return right;
        }
        if (!root->right) {
            BSTNode* left = root->left;
            delete root;
            return left;
        }
        BSTNode* succ = root->right;
        while (succ->left) succ = succ->left;
        root->val = succ->val;
        root->right = deleteBST(root->right, succ->val);
    }
    return root;
}

void inorderBST(BSTNode* root) {
    if (!root) return;
    inorderBST(root->left);
    cout << root->val << " ";
    inorderBST(root->right);
}

int main() {
    BSTNode* root = nullptr;
    for (int x : {8, 3, 10, 1, 6, 14}) root = insertBST(root, x);
    cout << "Search 6: " << (searchBST(root, 6) ? "true" : "false") << "\\n";
    root = deleteBST(root, 3);
    cout << "Inorder after delete 3: ";
    inorderBST(root);
    cout << "\\n";
    return 0;
}`,
  },

  "lowest-common-ancestor": {
    python: `class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def lca_binary_tree(root, p, q):
    if not root or root.val == p or root.val == q:
        return root
    left = lca_binary_tree(root.left, p, q)
    right = lca_binary_tree(root.right, p, q)
    if left and right:
        return root
    return left if left else right


def lca_bst(root, p, q):
    curr = root
    while curr:
        if p < curr.val and q < curr.val:
            curr = curr.left
        elif p > curr.val and q > curr.val:
            curr = curr.right
        else:
            return curr
    return None


if __name__ == "__main__":
    root = TreeNode(
        3,
        TreeNode(5, TreeNode(6), TreeNode(2, TreeNode(7), TreeNode(4))),
        TreeNode(1, TreeNode(0), TreeNode(8)),
    )
    ans = lca_binary_tree(root, 5, 1)
    print("LCA(5, 1):", ans.val if ans else None)
    bst = TreeNode(6, TreeNode(2, TreeNode(0), TreeNode(4)), TreeNode(8, TreeNode(7), TreeNode(9)))
    ans_bst = lca_bst(bst, 2, 4)
    print("BST LCA(2, 4):", ans_bst.val if ans_bst else None)`,
    cpp: `#include <iostream>
using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int v, TreeNode* l = nullptr, TreeNode* r = nullptr)
        : val(v), left(l), right(r) {}
};

TreeNode* lcaBinaryTree(TreeNode* root, int p, int q) {
    if (!root || root->val == p || root->val == q) return root;
    TreeNode* left = lcaBinaryTree(root->left, p, q);
    TreeNode* right = lcaBinaryTree(root->right, p, q);
    if (left && right) return root;
    return left ? left : right;
}

TreeNode* lcaBST(TreeNode* root, int p, int q) {
    TreeNode* curr = root;
    while (curr) {
        if (p < curr->val && q < curr->val) curr = curr->left;
        else if (p > curr->val && q > curr->val) curr = curr->right;
        else return curr;
    }
    return nullptr;
}

int main() {
    TreeNode* root = new TreeNode(3,
        new TreeNode(5, new TreeNode(6), new TreeNode(2, new TreeNode(7), new TreeNode(4))),
        new TreeNode(1, new TreeNode(0), new TreeNode(8)));
    TreeNode* a1 = lcaBinaryTree(root, 5, 1);
    cout << "LCA(5, 1): " << (a1 ? a1->val : -1) << "\\n";
    TreeNode* bst = new TreeNode(6,
        new TreeNode(2, new TreeNode(0), new TreeNode(4)),
        new TreeNode(8, new TreeNode(7), new TreeNode(9)));
    TreeNode* a2 = lcaBST(bst, 2, 4);
    cout << "BST LCA(2, 4): " << (a2 ? a2->val : -1) << "\\n";
    return 0;
}`,
  },

  "avl-trees": {
    python: `class AVLNode:
    def __init__(self, key):
        self.key = key
        self.left = None
        self.right = None
        self.height = 1


def get_height(node):
    return node.height if node else 0


def get_balance(node):
    return get_height(node.left) - get_height(node.right) if node else 0


def right_rotate(y):
    x = y.left
    t2 = x.right
    x.right = y
    y.left = t2
    y.height = 1 + max(get_height(y.left), get_height(y.right))
    x.height = 1 + max(get_height(x.left), get_height(x.right))
    return x


def left_rotate(x):
    y = x.right
    t2 = y.left
    y.left = x
    x.right = t2
    x.height = 1 + max(get_height(x.left), get_height(x.right))
    y.height = 1 + max(get_height(y.left), get_height(y.right))
    return y


def insert_avl(node, key):
    if not node:
        return AVLNode(key)
    if key < node.key:
        node.left = insert_avl(node.left, key)
    elif key > node.key:
        node.right = insert_avl(node.right, key)
    else:
        return node

    node.height = 1 + max(get_height(node.left), get_height(node.right))
    balance = get_balance(node)

    if balance > 1 and key < node.left.key:
        return right_rotate(node)
    if balance < -1 and key > node.right.key:
        return left_rotate(node)
    if balance > 1 and key > node.left.key:
        node.left = left_rotate(node.left)
        return right_rotate(node)
    if balance < -1 and key < node.right.key:
        node.right = right_rotate(node.right)
        return left_rotate(node)
    return node


def pre_order(node, res):
    if not node:
        return
    res.append(node.key)
    pre_order(node.left, res)
    pre_order(node.right, res)


if __name__ == "__main__":
    root = None
    for k in [10, 20, 30, 40, 50, 25]:
        root = insert_avl(root, k)
    order = []
    pre_order(root, order)
    print("AVL preorder:", order)`,
    cpp: `#include <algorithm>
#include <iostream>
using namespace std;

struct AVLNode {
    int key;
    AVLNode* left;
    AVLNode* right;
    int height;
    AVLNode(int k) : key(k), left(nullptr), right(nullptr), height(1) {}
};

int height(AVLNode* n) { return n ? n->height : 0; }
int getBalance(AVLNode* n) { return n ? height(n->left) - height(n->right) : 0; }

AVLNode* rightRotate(AVLNode* y) {
    AVLNode* x = y->left;
    AVLNode* t2 = x->right;
    x->right = y;
    y->left = t2;
    y->height = 1 + max(height(y->left), height(y->right));
    x->height = 1 + max(height(x->left), height(x->right));
    return x;
}

AVLNode* leftRotate(AVLNode* x) {
    AVLNode* y = x->right;
    AVLNode* t2 = y->left;
    y->left = x;
    x->right = t2;
    x->height = 1 + max(height(x->left), height(x->right));
    y->height = 1 + max(height(y->left), height(y->right));
    return y;
}

AVLNode* insertAVL(AVLNode* node, int key) {
    if (!node) return new AVLNode(key);
    if (key < node->key) node->left = insertAVL(node->left, key);
    else if (key > node->key) node->right = insertAVL(node->right, key);
    else return node;

    node->height = 1 + max(height(node->left), height(node->right));
    int bal = getBalance(node);

    if (bal > 1 && key < node->left->key) return rightRotate(node);
    if (bal < -1 && key > node->right->key) return leftRotate(node);
    if (bal > 1 && key > node->left->key) {
        node->left = leftRotate(node->left);
        return rightRotate(node);
    }
    if (bal < -1 && key < node->right->key) {
        node->right = rightRotate(node->right);
        return leftRotate(node);
    }
    return node;
}

void preOrder(AVLNode* node) {
    if (!node) return;
    cout << node->key << " ";
    preOrder(node->left);
    preOrder(node->right);
}

int main() {
    AVLNode* root = nullptr;
    for (int k : {10, 20, 30, 40, 50, 25}) root = insertAVL(root, k);
    cout << "AVL preorder: ";
    preOrder(root);
    cout << "\\n";
    return 0;
}`,
  },

  "heap-basics": {
    python: `class MinHeap:
    def __init__(self):
        self.data = []

    def push(self, val):
        self.data.append(val)
        self._sift_up(len(self.data) - 1)

    def pop(self):
        if not self.data:
            raise IndexError("Pop from empty heap")
        top = self.data[0]
        last = self.data.pop()
        if self.data:
            self.data[0] = last
            self._sift_down(0)
        return top

    def peek(self):
        if not self.data:
            raise IndexError("Heap is empty")
        return self.data[0]

    def _sift_up(self, i):
        while i > 0:
            parent = (i - 1) // 2
            if self.data[i] < self.data[parent]:
                self.data[i], self.data[parent] = self.data[parent], self.data[i]
                i = parent
            else:
                break

    def _sift_down(self, i):
        n = len(self.data)
        while True:
            smallest = i
            left, right = 2 * i + 1, 2 * i + 2
            if left < n and self.data[left] < self.data[smallest]:
                smallest = left
            if right < n and self.data[right] < self.data[smallest]:
                smallest = right
            if smallest == i:
                break
            self.data[i], self.data[smallest] = self.data[smallest], self.data[i]
            i = smallest


if __name__ == "__main__":
    heap = MinHeap()
    for x in [15, 5, 20, 3, 9]:
        heap.push(x)
    print("Min peek:", heap.peek())
    print("Popped in sorted order:", [heap.pop() for _ in range(5)])`,
    cpp: `#include <iostream>
#include <stdexcept>
#include <utility>
#include <vector>
using namespace std;

class MinHeap {
    vector<int> data;

    void siftUp(int i) {
        while (i > 0) {
            int p = (i - 1) / 2;
            if (data[i] < data[p]) {
                swap(data[i], data[p]);
                i = p;
            } else {
                break;
            }
        }
    }

    void siftDown(int i) {
        int n = static_cast<int>(data.size());
        while (true) {
            int smallest = i;
            int l = 2 * i + 1, r = 2 * i + 2;
            if (l < n && data[l] < data[smallest]) smallest = l;
            if (r < n && data[r] < data[smallest]) smallest = r;
            if (smallest == i) break;
            swap(data[i], data[smallest]);
            i = smallest;
        }
    }

public:
    void push(int val) {
        data.push_back(val);
        siftUp(static_cast<int>(data.size()) - 1);
    }

    int pop() {
        if (data.empty()) throw runtime_error("Empty heap");
        int top = data[0];
        data[0] = data.back();
        data.pop_back();
        if (!data.empty()) siftDown(0);
        return top;
    }

    int peek() const {
        if (data.empty()) throw runtime_error("Empty heap");
        return data[0];
    }

    bool empty() const { return data.empty(); }
};

int main() {
    MinHeap h;
    for (int x : {15, 5, 20, 3, 9}) h.push(x);
    cout << "Min peek: " << h.peek() << "\\nPopped: ";
    while (!h.empty()) cout << h.pop() << " ";
    cout << "\\n";
    return 0;
}`,
  },

  "top-k-elements": {
    python: `import heapq


def top_k_largest(nums, k):
    if k <= 0:
        return []
    min_heap = []
    for num in nums:
        heapq.heappush(min_heap, num)
        if len(min_heap) > k:
            heapq.heappop(min_heap)
    return sorted(min_heap, reverse=True)


if __name__ == "__main__":
    nums = [3, 2, 1, 5, 6, 4]
    print("Top 2 largest:", top_k_largest(nums, 2))`,
    cpp: `#include <algorithm>
#include <functional>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

vector<int> topKLargest(const vector<int>& nums, int k) {
    if (k <= 0) return {};
    priority_queue<int, vector<int>, greater<int>> minHeap;
    for (int num : nums) {
        minHeap.push(num);
        if (static_cast<int>(minHeap.size()) > k) {
            minHeap.pop();
        }
    }
    vector<int> res;
    while (!minHeap.empty()) {
        res.push_back(minHeap.top());
        minHeap.pop();
    }
    reverse(res.begin(), res.end());
    return res;
}

int main() {
    vector<int> nums = {3, 2, 1, 5, 6, 4};
    vector<int> ans = topKLargest(nums, 2);
    cout << "Top 2 largest: ";
    for (int x : ans) cout << x << " ";
    cout << "\\n";
    return 0;
}`,
  },

  "merge-k-sorted": {
    python: `import heapq


def merge_k_sorted_lists(lists):
    min_heap = []
    for list_idx, arr in enumerate(lists):
        if arr:
            heapq.heappush(min_heap, (arr[0], list_idx, 0))

    result = []
    while min_heap:
        val, list_idx, elem_idx = heapq.heappop(min_heap)
        result.append(val)
        next_idx = elem_idx + 1
        if next_idx < len(lists[list_idx]):
            heapq.heappush(min_heap, (lists[list_idx][next_idx], list_idx, next_idx))
    return result


if __name__ == "__main__":
    lists = [[1, 4, 5], [1, 3, 4], [2, 6]]
    print("Merged:", merge_k_sorted_lists(lists))`,
    cpp: `#include <iostream>
#include <queue>
#include <tuple>
#include <vector>
using namespace std;

vector<int> mergeKSorted(const vector<vector<int>>& lists) {
    using Entry = tuple<int, int, int>;  // (value, listIdx, elemIdx)
    priority_queue<Entry, vector<Entry>, greater<Entry>> minHeap;

    for (int i = 0; i < static_cast<int>(lists.size()); ++i) {
        if (!lists[i].empty()) {
            minHeap.emplace(lists[i][0], i, 0);
        }
    }

    vector<int> result;
    while (!minHeap.empty()) {
        auto [val, listIdx, elemIdx] = minHeap.top();
        minHeap.pop();
        result.push_back(val);
        if (elemIdx + 1 < static_cast<int>(lists[listIdx].size())) {
            minHeap.emplace(lists[listIdx][elemIdx + 1], listIdx, elemIdx + 1);
        }
    }
    return result;
}

int main() {
    vector<vector<int>> lists = {{1, 4, 5}, {1, 3, 4}, {2, 6}};
    vector<int> merged = mergeKSorted(lists);
    cout << "Merged: ";
    for (int x : merged) cout << x << " ";
    cout << "\\n";
    return 0;
}`,
  },

  "trie-implementation": {
    python: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False


class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_end = True

    def search(self, word):
        node = self._find_node(word)
        return node is not None and node.is_end

    def starts_with(self, prefix):
        return self._find_node(prefix) is not None

    def _find_node(self, s):
        node = self.root
        for ch in s:
            if ch not in node.children:
                return None
            node = node.children[ch]
        return node


if __name__ == "__main__":
    trie = Trie()
    trie.insert("apple")
    print("search('apple'):", trie.search("apple"))
    print("search('app'):", trie.search("app"))
    print("starts_with('app'):", trie.starts_with("app"))`,
    cpp: `#include <array>
#include <iostream>
#include <string>
using namespace std;

struct TrieNode {
    array<TrieNode*, 26> children{};
    bool isEnd = false;
};

class Trie {
    TrieNode* root;

    const TrieNode* findNode(const string& s) const {
        const TrieNode* node = root;
        for (char ch : s) {
            int idx = ch - 'a';
            if (!node->children[idx]) return nullptr;
            node = node->children[idx];
        }
        return node;
    }

public:
    Trie() : root(new TrieNode()) {}

    void insert(const string& word) {
        TrieNode* node = root;
        for (char ch : word) {
            int idx = ch - 'a';
            if (!node->children[idx]) node->children[idx] = new TrieNode();
            node = node->children[idx];
        }
        node->isEnd = true;
    }

    bool search(const string& word) const {
        const TrieNode* node = findNode(word);
        return node != nullptr && node->isEnd;
    }

    bool startsWith(const string& prefix) const {
        return findNode(prefix) != nullptr;
    }
};

int main() {
    Trie trie;
    trie.insert("apple");
    cout << "search(apple): " << (trie.search("apple") ? "true" : "false") << "\\n";
    cout << "search(app): " << (trie.search("app") ? "true" : "false") << "\\n";
    cout << "startsWith(app): " << (trie.startsWith("app") ? "true" : "false") << "\\n";
    return 0;
}`,
  },

  "word-search-trie": {
    python: `class TrieNode:
    def __init__(self):
        self.children = [None] * 26
        self.is_end = False


class WordSearchTrie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        curr = self.root
        for ch in word:
            idx = ord(ch) - ord("a")
            if curr.children[idx] is None:
                curr.children[idx] = TrieNode()
            curr = curr.children[idx]
        curr.is_end = True

    def autocomplete(self, prefix):
        results = []
        curr = self.root
        for ch in prefix:
            idx = ord(ch) - ord("a")
            if curr.children[idx] is None:
                return results
            curr = curr.children[idx]
        self._dfs(curr, list(prefix), results)
        return results

    def _dfs(self, node, path, results):
        if node.is_end:
            results.append("".join(path))
        for i in range(26):
            if node.children[i] is not None:
                path.append(chr(ord("a") + i))
                self._dfs(node.children[i], path, results)
                path.pop()


if __name__ == "__main__":
    trie = WordSearchTrie()
    for word in ["apple", "app", "application", "apt", "banana"]:
        trie.insert(word)
    print("Autocomplete 'app':", trie.autocomplete("app"))`,
    cpp: `#include <array>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct TrieNode {
    array<TrieNode*, 26> children{};
    bool isEnd = false;
};

class WordSearchTrie {
    TrieNode* root;

    void dfs(const TrieNode* node, string& path, vector<string>& results) const {
        if (node->isEnd) results.push_back(path);
        for (int i = 0; i < 26; ++i) {
            if (node->children[i] != nullptr) {
                path.push_back(static_cast<char>('a' + i));
                dfs(node->children[i], path, results);
                path.pop_back();
            }
        }
    }

public:
    WordSearchTrie() : root(new TrieNode()) {}

    void insert(const string& word) {
        TrieNode* curr = root;
        for (char ch : word) {
            int idx = ch - 'a';
            if (!curr->children[idx]) curr->children[idx] = new TrieNode();
            curr = curr->children[idx];
        }
        curr->isEnd = true;
    }

    vector<string> autocomplete(const string& prefix) const {
        vector<string> results;
        const TrieNode* curr = root;
        for (char ch : prefix) {
            int idx = ch - 'a';
            if (!curr->children[idx]) return results;
            curr = curr->children[idx];
        }
        string path = prefix;
        dfs(curr, path, results);
        return results;
    }
};

int main() {
    WordSearchTrie trie;
    for (const string& w : {"apple", "app", "application", "apt", "banana"}) {
        trie.insert(w);
    }
    vector<string> matches = trie.autocomplete("app");
    cout << "Autocomplete 'app': ";
    for (const string& m : matches) cout << m << " ";
    cout << "\\n";
    return 0;
}`,
  },

  "graph-representation": {
    python: `class GraphMatrix:
    def __init__(self, n, directed=False):
        self.n = n
        self.directed = directed
        self.matrix = [[0] * n for _ in range(n)]

    def add_edge(self, u, v):
        self.matrix[u][v] = 1
        if not self.directed:
            self.matrix[v][u] = 1

    def has_edge(self, u, v):
        return self.matrix[u][v] == 1

    def print_matrix(self):
        for row in self.matrix:
            print(row)


class GraphList:
    def __init__(self, n, directed=False):
        self.n = n
        self.directed = directed
        self.adj = [[] for _ in range(n)]

    def add_edge(self, u, v):
        self.adj[u].append(v)
        if not self.directed:
            self.adj[v].append(u)

    def get_neighbors(self, u):
        return self.adj[u]

    def print_list(self):
        for u in range(self.n):
            print(f"{u}: {self.adj[u]}")


if __name__ == "__main__":
    edges = [(0, 1), (0, 2), (1, 3), (2, 3)]
    gm = GraphMatrix(4)
    gl = GraphList(4)
    for u, v in edges:
        gm.add_edge(u, v)
        gl.add_edge(u, v)
    print("has_edge(0, 2):", gm.has_edge(0, 2))
    gl.print_list()`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

class GraphMatrix {
    int n;
    bool directed;
    vector<vector<int>> matrix;

public:
    GraphMatrix(int vertices, bool dir = false)
        : n(vertices), directed(dir), matrix(vertices, vector<int>(vertices, 0)) {}

    void addEdge(int u, int v) {
        matrix[u][v] = 1;
        if (!directed) matrix[v][u] = 1;
    }

    bool hasEdge(int u, int v) const {
        return matrix[u][v] == 1;
    }

    void printMatrix() const {
        for (const auto& row : matrix) {
            for (int cell : row) cout << cell << " ";
            cout << "\\n";
        }
    }
};

class GraphList {
    int n;
    bool directed;
    vector<vector<int>> adj;

public:
    GraphList(int vertices, bool dir = false)
        : n(vertices), directed(dir), adj(vertices) {}

    void addEdge(int u, int v) {
        adj[u].push_back(v);
        if (!directed) adj[v].push_back(u);
    }

    const vector<int>& getNeighbors(int u) const {
        return adj[u];
    }

    void printList() const {
        for (int i = 0; i < n; ++i) {
            cout << i << ": ";
            for (int nei : adj[i]) cout << nei << " ";
            cout << "\\n";
        }
    }
};

int main() {
    GraphMatrix gm(4);
    GraphList gl(4);
    for (auto [u, v] : vector<pair<int, int>>{{0, 1}, {0, 2}, {1, 3}, {2, 3}}) {
        gm.addEdge(u, v);
        gl.addEdge(u, v);
    }
    cout << boolalpha << "hasEdge(0, 2): " << gm.hasEdge(0, 2) << "\\n";
    gl.printList();
    return 0;
}`,
  },

  "bfs-traversal": {
    python: `from collections import deque


def bfs(n, adj, start):
    visited = [False] * n
    visited[start] = True
    queue = deque([start])
    order = []

    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbor in adj[node]:
            if not visited[neighbor]:
                visited[neighbor] = True
                queue.append(neighbor)
    return order


if __name__ == "__main__":
    adj = [[1, 2], [0, 3, 4], [0, 4], [1], [1, 2]]
    print("BFS order from 0:", bfs(5, adj, 0))`,
    cpp: `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

vector<int> bfs(int n, const vector<vector<int>>& adj, int start) {
    vector<bool> visited(n, false);
    queue<int> q;
    visited[start] = true;
    q.push(start);
    vector<int> order;

    while (!q.empty()) {
        int node = q.front();
        q.pop();
        order.push_back(node);
        for (int nei : adj[node]) {
            if (!visited[nei]) {
                visited[nei] = true;
                q.push(nei);
            }
        }
    }
    return order;
}

int main() {
    vector<vector<int>> adj = {{1, 2}, {0, 3, 4}, {0, 4}, {1}, {1, 2}};
    vector<int> order = bfs(5, adj, 0);
    cout << "BFS order: ";
    for (int v : order) cout << v << " ";
    cout << "\\n";
    return 0;
}`,
  },

  "dfs-traversal": {
    python: `def dfs(n, adj, start):
    visited = [False] * n
    order = []

    def explore(node):
        visited[node] = True
        order.append(node)
        for neighbor in adj[node]:
            if not visited[neighbor]:
                explore(neighbor)

    explore(start)
    return order


def has_cycle_undirected(n, adj):
    visited = [False] * n

    def dfs_cycle(node, parent):
        visited[node] = True
        for nei in adj[node]:
            if not visited[nei]:
                if dfs_cycle(nei, node):
                    return True
            elif nei != parent:
                return True
        return False

    for i in range(n):
        if not visited[i] and dfs_cycle(i, -1):
            return True
    return False


if __name__ == "__main__":
    adj = [[1, 2], [0, 3, 4], [0, 4], [1], [1, 2]]
    print("DFS order from 0:", dfs(5, adj, 0))
    print("Has cycle:", has_cycle_undirected(5, adj))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

void dfsHelper(int node, const vector<vector<int>>& adj, vector<bool>& visited, vector<int>& order) {
    visited[node] = true;
    order.push_back(node);
    for (int nei : adj[node]) {
        if (!visited[nei]) dfsHelper(nei, adj, visited, order);
    }
}

vector<int> dfs(int n, const vector<vector<int>>& adj, int start) {
    vector<bool> visited(n, false);
    vector<int> order;
    dfsHelper(start, adj, visited, order);
    return order;
}

bool cycleDFS(int node, int parent, const vector<vector<int>>& adj, vector<bool>& visited) {
    visited[node] = true;
    for (int nei : adj[node]) {
        if (!visited[nei]) {
            if (cycleDFS(nei, node, adj, visited)) return true;
        } else if (nei != parent) {
            return true;
        }
    }
    return false;
}

bool hasCycleUndirected(int n, const vector<vector<int>>& adj) {
    vector<bool> visited(n, false);
    for (int i = 0; i < n; ++i) {
        if (!visited[i] && cycleDFS(i, -1, adj, visited)) return true;
    }
    return false;
}

int main() {
    vector<vector<int>> adj = {{1, 2}, {0, 3, 4}, {0, 4}, {1}, {1, 2}};
    vector<int> order = dfs(5, adj, 0);
    cout << "DFS order: ";
    for (int v : order) cout << v << " ";
    cout << "\\nHas cycle: " << boolalpha << hasCycleUndirected(5, adj) << "\\n";
    return 0;
}`,
  },

  "topological-sorting": {
    python: `from collections import deque


def kahn_topological_sort(n, edges):
    adj = [[] for _ in range(n)]
    indegree = [0] * n
    for u, v in edges:
        adj[u].append(v)
        indegree[v] += 1

    queue = deque(i for i in range(n) if indegree[i] == 0)
    order = []

    while queue:
        u = queue.popleft()
        order.append(u)
        for v in adj[u]:
            indegree[v] -= 1
            if indegree[v] == 0:
                queue.append(v)

    return order if len(order) == n else []  # empty means cycle


if __name__ == "__main__":
    edges = [(5, 2), (5, 0), (4, 0), (4, 1), (2, 3), (3, 1)]
    print("Topological order:", kahn_topological_sort(6, edges))`,
    cpp: `#include <iostream>
#include <queue>
#include <utility>
#include <vector>
using namespace std;

vector<int> kahnTopologicalSort(int n, const vector<pair<int, int>>& edges) {
    vector<vector<int>> adj(n);
    vector<int> indegree(n, 0);
    for (auto [u, v] : edges) {
        adj[u].push_back(v);
        indegree[v]++;
    }

    queue<int> q;
    for (int i = 0; i < n; ++i) {
        if (indegree[i] == 0) q.push(i);
    }

    vector<int> order;
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        order.push_back(u);
        for (int v : adj[u]) {
            if (--indegree[v] == 0) q.push(v);
        }
    }
    return (static_cast<int>(order.size()) == n) ? order : vector<int>{};
}

int main() {
    vector<pair<int, int>> edges = {{5, 2}, {5, 0}, {4, 0}, {4, 1}, {2, 3}, {3, 1}};
    vector<int> order = kahnTopologicalSort(6, edges);
    cout << "Topological order: ";
    for (int v : order) cout << v << " ";
    cout << "\\n";
    return 0;
}`,
  },

  "dijkstras-algorithm": {
    python: `import heapq


def dijkstra(n, adj, source):
    dist = [float("inf")] * n
    dist[source] = 0
    pq = [(0, source)]

    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, weight in adj[u]:
            if dist[u] + weight < dist[v]:
                dist[v] = dist[u] + weight
                heapq.heappush(pq, (dist[v], v))
    return dist


if __name__ == "__main__":
    adj = [
        [(1, 4), (2, 1)],
        [(3, 1)],
        [(1, 2), (3, 5)],
        [],
    ]
    print("Shortest distances from 0:", dijkstra(4, adj, 0))`,
    cpp: `#include <iostream>
#include <limits>
#include <queue>
#include <utility>
#include <vector>
using namespace std;

vector<int> dijkstra(int n, const vector<vector<pair<int, int>>>& adj, int source) {
    const int INF = numeric_limits<int>::max();
    vector<int> dist(n, INF);
    dist[source] = 0;

    using State = pair<int, int>;  // (distance, vertex)
    priority_queue<State, vector<State>, greater<State>> pq;
    pq.emplace(0, source);

    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, weight] : adj[u]) {
            if (dist[u] + weight < dist[v]) {
                dist[v] = dist[u] + weight;
                pq.emplace(dist[v], v);
            }
        }
    }
    return dist;
}

int main() {
    vector<vector<pair<int, int>>> adj = {
        {{1, 4}, {2, 1}},
        {{3, 1}},
        {{1, 2}, {3, 5}},
        {}
    };
    vector<int> dist = dijkstra(4, adj, 0);
    cout << "Shortest distances from 0: ";
    for (int d : dist) cout << d << " ";
    cout << "\\n";
    return 0;
}`,
  },

  "minimum-spanning-tree": {
    python: `class DisjointSet:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [0] * n

    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.rank[ra] < self.rank[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        if self.rank[ra] == self.rank[rb]:
            self.rank[ra] += 1
        return True


def kruskal_mst(n, edges):
    dsu = DisjointSet(n)
    mst_weight = 0
    mst_edges = []
    for w, u, v in sorted(edges):
        if dsu.union(u, v):
            mst_weight += w
            mst_edges.append((u, v, w))
    return mst_weight, mst_edges


if __name__ == "__main__":
    edges = [(10, 0, 1), (6, 0, 2), (5, 0, 3), (15, 1, 3), (4, 2, 3)]
    weight, chosen = kruskal_mst(4, edges)
    print("MST weight:", weight, "Edges:", chosen)`,
    cpp: `#include <algorithm>
#include <iostream>
#include <numeric>
#include <tuple>
#include <vector>
using namespace std;

class DisjointSet {
    vector<int> parent, rank_;
public:
    DisjointSet(int n) : parent(n), rank_(n, 0) {
        iota(parent.begin(), parent.end(), 0);
    }

    int find(int x) {
        if (parent[x] != x) parent[x] = find(parent[x]);
        return parent[x];
    }

    bool unite(int a, int b) {
        int ra = find(a), rb = find(b);
        if (ra == rb) return false;
        if (rank_[ra] < rank_[rb]) swap(ra, rb);
        parent[rb] = ra;
        if (rank_[ra] == rank_[rb]) rank_[ra]++;
        return true;
    }
};

int kruskalMST(int n, vector<tuple<int, int, int>> edges) {
    sort(edges.begin(), edges.end());
    DisjointSet dsu(n);
    int totalWeight = 0;
    for (auto [w, u, v] : edges) {
        if (dsu.unite(u, v)) totalWeight += w;
    }
    return totalWeight;
}

int main() {
    vector<tuple<int, int, int>> edges = {
        {10, 0, 1}, {6, 0, 2}, {5, 0, 3}, {15, 1, 3}, {4, 2, 3}
    };
    cout << "MST weight: " << kruskalMST(4, edges) << "\\n";
    return 0;
}`,
  },
};
