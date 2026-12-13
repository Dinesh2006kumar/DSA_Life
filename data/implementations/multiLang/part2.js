export const MULTI_LANG_PART2 = {
  // 05. Strings (6)
  "string-traversal": {
    python: `def reverse_string(s):
    chars = list(s)
    left, right = 0, len(chars) - 1
    while left < right:
        chars[left], chars[right] = chars[right], chars[left]
        left += 1
        right -= 1
    return "".join(chars)


def count_vowels_and_consonants(s):
    vowels = 0
    consonants = 0
    for ch in s.lower():
        if "a" <= ch <= "z":
            if ch in "aeiou":
                vowels += 1
            else:
                consonants += 1
    return vowels, consonants


if __name__ == "__main__":
    text = "DSA Explorer"
    print("Reversed:", reverse_string(text))
    v, c = count_vowels_and_consonants(text)
    print(f"Vowels: {v}, Consonants: {c}")`,
    cpp: `#include <cctype>
#include <iostream>
#include <string>
#include <utility>
using namespace std;

string reverseString(string s) {
    int left = 0, right = static_cast<int>(s.size()) - 1;
    while (left < right) swap(s[left++], s[right--]);
    return s;
}

pair<int, int> countVowelsAndConsonants(const string& s) {
    int vowels = 0, consonants = 0;
    for (unsigned char ch : s) {
        char c = static_cast<char>(tolower(ch));
        if (c >= 'a' && c <= 'z') {
            if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') vowels++;
            else consonants++;
        }
    }
    return {vowels, consonants};
}

int main() {
    string text = "DSA Explorer";
    cout << "Reversed: " << reverseString(text) << "\\n";
    auto [v, c] = countVowelsAndConsonants(text);
    cout << "Vowels: " << v << ", Consonants: " << c << "\\n";
    return 0;
}`
  },
  "palindrome-checking": {
    python: `def is_palindrome(s):
    left, right = 0, len(s) - 1
    while left < right:
        while left < right and not s[left].isalnum():
            left += 1
        while left < right and not s[right].isalnum():
            right -= 1
        if s[left].lower() != s[right].lower():
            return False
        left += 1
        right -= 1
    return True

if __name__ == "__main__":
    print(is_palindrome("A man, a plan, a canal: Panama"))`,
    cpp: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

bool isPalindrome(const string& s) {
    int left = 0, right = (int)s.size() - 1;
    while (left < right) {
        while (left < right && !isalnum((unsigned char)s[left])) left++;
        while (left < right && !isalnum((unsigned char)s[right])) right--;
        if (tolower((unsigned char)s[left]) != tolower((unsigned char)s[right])) return false;
        left++;
        right--;
    }
    return true;
}

int main() {
    cout << boolalpha << isPalindrome("A man, a plan, a canal: Panama") << "\\n";
    return 0;
}`
  },
  "anagram-checking": {
    python: `def is_anagram(s, t):
    if len(s) != len(t):
        return False
    freq = [0] * 26
    for ch_s, ch_t in zip(s, t):
        freq[ord(ch_s) - ord('a')] += 1
        freq[ord(ch_t) - ord('a')] -= 1
    return all(c == 0 for c in freq)

if __name__ == "__main__":
    print(is_anagram("anagram", "nagaram"))
    print(is_anagram("rat", "car"))`,
    cpp: `#include <iostream>
#include <string>
#include <array>
using namespace std;

bool isAnagram(const string& s, const string& t) {
    if (s.size() != t.size()) return false;
    array<int, 26> freq{};
    for (size_t i = 0; i < s.size(); ++i) {
        freq[s[i] - 'a']++;
        freq[t[i] - 'a']--;
    }
    for (int c : freq) if (c != 0) return false;
    return true;
}

int main() {
    cout << boolalpha << isAnagram("anagram", "nagaram") << "\\n";
    return 0;
}`
  },
  "longest-common-prefix": {
    python: `def longest_common_prefix(strs):
    if not strs:
        return ""
    for i in range(len(strs[0])):
        ch = strs[0][i]
        for s in strs[1:]:
            if i >= len(s) or s[i] != ch:
                return strs[0][:i]
    return strs[0]

if __name__ == "__main__":
    print(longest_common_prefix(["flower", "flow", "flight"]))`,
    cpp: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

string longestCommonPrefix(const vector<string>& strs) {
    if (strs.empty()) return "";
    for (size_t i = 0; i < strs[0].size(); ++i) {
        char ch = strs[0][i];
        for (size_t j = 1; j < strs.size(); ++j) {
            if (i >= strs[j].size() || strs[j][i] != ch) {
                return strs[0].substr(0, i);
            }
        }
    }
    return strs[0];
}

int main() {
    cout << longestCommonPrefix({"flower", "flow", "flight"}) << "\\n";
    return 0;
}`
  },
  "kmp-algorithm": {
    python: `def build_lps(pattern):
    lps = [0] * len(pattern)
    length = 0
    i = 1
    while i < len(pattern):
        if pattern[i] == pattern[length]:
            length += 1
            lps[i] = length
            i += 1
        elif length != 0:
            length = lps[length - 1]
        else:
            lps[i] = 0
            i += 1
    return lps

def kmp_search(text, pattern):
    if not pattern:
        return 0
    lps = build_lps(pattern)
    i = j = 0
    while i < len(text):
        if text[i] == pattern[j]:
            i += 1
            j += 1
            if j == len(pattern):
                return i - j
        elif j != 0:
            j = lps[j - 1]
        else:
            i += 1
    return -1

if __name__ == "__main__":
    print("Match index:", kmp_search("ABABDABACDABABCABAB", "ABABCABAB"))`,
    cpp: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

vector<int> buildLPS(const string& pat) {
    vector<int> lps(pat.size(), 0);
    int len = 0;
    for (size_t i = 1; i < pat.size(); ) {
        if (pat[i] == pat[len]) lps[i++] = ++len;
        else if (len != 0) len = lps[len - 1];
        else lps[i++] = 0;
    }
    return lps;
}

int kmpSearch(const string& text, const string& pat) {
    if (pat.empty()) return 0;
    vector<int> lps = buildLPS(pat);
    size_t i = 0, j = 0;
    while (i < text.size()) {
        if (text[i] == pat[j]) {
            i++; j++;
            if (j == pat.size()) return (int)(i - j);
        } else if (j != 0) j = lps[j - 1];
        else i++;
    }
    return -1;
}

int main() {
    cout << "Match index: " << kmpSearch("ABABDABACDABABCABAB", "ABABCABAB") << "\\n";
    return 0;
}`
  },
  "rabin-karp": {
    python: `def rabin_karp(text, pattern):
    n, m = len(text), len(pattern)
    if m == 0:
        return 0
    if m > n:
        return -1
    base, mod = 256, 101
    h = pow(base, m - 1, mod)
    p_hash = t_hash = 0
    for i in range(m):
        p_hash = (base * p_hash + ord(pattern[i])) % mod
        t_hash = (base * t_hash + ord(text[i])) % mod
    for i in range(n - m + 1):
        if p_hash == t_hash and text[i:i + m] == pattern:
            return i
        if i < n - m:
            t_hash = (base * (t_hash - ord(text[i]) * h) + ord(text[i + m])) % mod
    return -1

if __name__ == "__main__":
    print("Pattern index:", rabin_karp("GEEKS FOR GEEKS", "GEEK"))`,
    cpp: `#include <iostream>
#include <string>
using namespace std;

int rabinKarp(const string& text, const string& pat) {
    int n = text.size(), m = pat.size();
    if (m == 0) return 0;
    if (m > n) return -1;
    const int base = 256, mod = 101;
    int h = 1, pHash = 0, tHash = 0;
    for (int i = 0; i < m - 1; ++i) h = (h * base) % mod;
    for (int i = 0; i < m; ++i) {
        pHash = (base * pHash + pat[i]) % mod;
        tHash = (base * tHash + text[i]) % mod;
    }
    for (int i = 0; i <= n - m; ++i) {
        if (pHash == tHash && text.substr(i, m) == pat) return i;
        if (i < n - m) {
            tHash = (base * (tHash - text[i] * h) + text[i + m]) % mod;
            if (tHash < 0) tHash += mod;
        }
    }
    return -1;
}

int main() {
    cout << "Pattern index: " << rabinKarp("GEEKS FOR GEEKS", "GEEK") << "\\n";
    return 0;
}`
  },

  // 06. Linked Lists (7)
  "singly-linked-list": {
    python: `class Node:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt

class SinglyLinkedList:
    def __init__(self):
        self.head = None

    def insert_head(self, val):
        self.head = Node(val, self.head)

    def insert_tail(self, val):
        if not self.head:
            self.head = Node(val)
            return
        curr = self.head
        while curr.next:
            curr = curr.next
        curr.next = Node(val)

    def delete_value(self, target):
        if not self.head:
            return
        if self.head.val == target:
            self.head = self.head.next
            return
        curr = self.head
        while curr.next and curr.next.val != target:
            curr = curr.next
        if curr.next:
            curr.next = curr.next.next

    def to_list(self):
        res, curr = [], self.head
        while curr:
            res.append(curr.val)
            curr = curr.next
        return res

if __name__ == "__main__":
    ll = SinglyLinkedList()
    ll.insert_tail(10)
    ll.insert_tail(20)
    ll.insert_head(5)
    ll.delete_value(10)
    print("List:", ll.to_list())`,
    cpp: `#include <iostream>
using namespace std;

struct Node {
    int val;
    Node* next;
    Node(int v, Node* n = nullptr) : val(v), next(n) {}
};

class SinglyLinkedList {
    Node* head = nullptr;
    int count = 0;

public:
    ~SinglyLinkedList() {
        while (head) {
            Node* tmp = head;
            head = head->next;
            delete tmp;
        }
    }

    void insertAtHead(int val) {
        head = new Node(val, head);
        count++;
    }

    void insertAtTail(int val) {
        Node* node = new Node(val);
        if (!head) {
            head = node;
        } else {
            Node* curr = head;
            while (curr->next) curr = curr->next;
            curr->next = node;
        }
        count++;
    }

    bool deleteByValue(int target) {
        if (!head) return false;
        if (head->val == target) {
            Node* tmp = head;
            head = head->next;
            delete tmp;
            count--;
            return true;
        }
        Node* curr = head;
        while (curr->next && curr->next->val != target) curr = curr->next;
        if (!curr->next) return false;
        Node* tmp = curr->next;
        curr->next = curr->next->next;
        delete tmp;
        count--;
        return true;
    }

    int size() const { return count; }

    void display() const {
        Node* curr = head;
        while (curr) {
            cout << curr->val << " -> ";
            curr = curr->next;
        }
        cout << "null\\n";
    }
};

int main() {
    SinglyLinkedList ll;
    ll.insertAtTail(10);
    ll.insertAtTail(20);
    ll.insertAtHead(5);
    ll.deleteByValue(10);
    ll.display();
    cout << "Size: " << ll.size() << "\\n";
    return 0;
}`
  },
  "doubly-linked-list": {
    python: `class DNode:
    def __init__(self, val):
        self.val = val
        self.prev = None
        self.next = None


class DoublyLinkedList:
    def __init__(self):
        self.head = None
        self.tail = None

    def insert_at_head(self, val):
        node = DNode(val)
        if not self.head:
            self.head = self.tail = node
        else:
            node.next = self.head
            self.head.prev = node
            self.head = node

    def insert_at_tail(self, val):
        node = DNode(val)
        if not self.tail:
            self.head = self.tail = node
        else:
            self.tail.next = node
            node.prev = self.tail
            self.tail = node

    def remove(self, val):
        curr = self.head
        while curr and curr.val != val:
            curr = curr.next
        if not curr:
            return False
        if curr.prev:
            curr.prev.next = curr.next
        else:
            self.head = curr.next
        if curr.next:
            curr.next.prev = curr.prev
        else:
            self.tail = curr.prev
        return True

    def print_forward(self):
        res, curr = [], self.head
        while curr:
            res.append(curr.val)
            curr = curr.next
        return res

    def print_backward(self):
        res, curr = [], self.tail
        while curr:
            res.append(curr.val)
            curr = curr.prev
        return res


if __name__ == "__main__":
    dll = DoublyLinkedList()
    dll.insert_at_tail(10)
    dll.insert_at_tail(20)
    dll.insert_at_head(5)
    dll.remove(10)
    print("Forward:", dll.print_forward())
    print("Backward:", dll.print_backward())`,
    cpp: `#include <iostream>
using namespace std;

struct DNode {
    int val;
    DNode* prev = nullptr;
    DNode* next = nullptr;
    DNode(int v) : val(v) {}
};

class DoublyLinkedList {
    DNode* head = nullptr;
    DNode* tail = nullptr;

public:
    void insertAtHead(int val) {
        DNode* node = new DNode(val);
        if (!head) {
            head = tail = node;
        } else {
            node->next = head;
            head->prev = node;
            head = node;
        }
    }

    void insertAtTail(int val) {
        DNode* node = new DNode(val);
        if (!tail) {
            head = tail = node;
        } else {
            tail->next = node;
            node->prev = tail;
            tail = node;
        }
    }

    bool remove(int val) {
        DNode* curr = head;
        while (curr && curr->val != val) curr = curr->next;
        if (!curr) return false;
        if (curr->prev) curr->prev->next = curr->next;
        else head = curr->next;
        if (curr->next) curr->next->prev = curr->prev;
        else tail = curr->prev;
        delete curr;
        return true;
    }

    void printForward() const {
        for (DNode* curr = head; curr; curr = curr->next) cout << curr->val << " <-> ";
        cout << "null\\n";
    }

    void printBackward() const {
        for (DNode* curr = tail; curr; curr = curr->prev) cout << curr->val << " <-> ";
        cout << "null\\n";
    }
};

int main() {
    DoublyLinkedList dll;
    dll.insertAtTail(10);
    dll.insertAtTail(20);
    dll.insertAtHead(5);
    dll.remove(10);
    dll.printForward();
    dll.printBackward();
    return 0;
}`
  },
  "circular-linked-list": {
    python: `class CNode:
    def __init__(self, val):
        self.val = val
        self.next = None


class CircularLinkedList:
    def __init__(self):
        self.tail = None

    def insert_at_end(self, val):
        node = CNode(val)
        if not self.tail:
            self.tail = node
            node.next = node
        else:
            node.next = self.tail.next
            self.tail.next = node
            self.tail = node

    def display(self):
        if not self.tail:
            return []
        res = []
        curr = self.tail.next
        while True:
            res.append(curr.val)
            curr = curr.next
            if curr is self.tail.next:
                break
        return res


if __name__ == "__main__":
    cll = CircularLinkedList()
    for x in [10, 20, 30]:
        cll.insert_at_end(x)
    print("Circular list:", cll.display())`,
    cpp: `#include <iostream>
using namespace std;

struct CNode {
    int val;
    CNode* next = nullptr;
    CNode(int v) : val(v) {}
};

class CircularLinkedList {
    CNode* tail = nullptr;

public:
    void insertAtEnd(int val) {
        CNode* node = new CNode(val);
        if (!tail) {
            tail = node;
            node->next = node;
        } else {
            node->next = tail->next;
            tail->next = node;
            tail = node;
        }
    }

    void display() const {
        if (!tail) {
            cout << "(empty)\\n";
            return;
        }
        CNode* head = tail->next;
        CNode* curr = head;
        do {
            cout << curr->val << " -> ";
            curr = curr->next;
        } while (curr != head);
        cout << "(head)\\n";
    }
};

int main() {
    CircularLinkedList cll;
    cll.insertAtEnd(10);
    cll.insertAtEnd(20);
    cll.insertAtEnd(30);
    cll.display();
    return 0;
}`
  },
  "middle-linked-list": {
    python: `class ListNode:
    def __init__(self, val=0, nxt=None):
        self.val = val
        self.next = nxt

def find_middle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow

if __name__ == "__main__":
    head = ListNode(1, ListNode(2, ListNode(3, ListNode(4, ListNode(5)))))
    print("Middle node value:", find_middle(head).val)`,
    cpp: `#include <iostream>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

ListNode* findMiddle(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}

int main() {
    ListNode* head = new ListNode(1, new ListNode(2, new ListNode(3, new ListNode(4, new ListNode(5)))));
    cout << "Middle node value: " << findMiddle(head)->val << "\\n";
    return 0;
}`
  },
  "linked-list-reversal": {
    python: `class ListNode:
    def __init__(self, val=0, nxt=None):
        self.val = val
        self.next = nxt


def reverse_iterative(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev


def reverse_recursive(head):
    if not head or not head.next:
        return head
    new_head = reverse_recursive(head.next)
    head.next.next = head
    head.next = None
    return new_head


if __name__ == "__main__":
    head = ListNode(1, ListNode(2, ListNode(3)))
    rev = reverse_iterative(head)
    rev2 = reverse_recursive(rev)
    out = []
    while rev2:
        out.append(rev2.val)
        rev2 = rev2.next
    print("Reversed twice (back to original):", out)`,
    cpp: `#include <iostream>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

ListNode* reverseIterative(ListNode* head) {
    ListNode *prev = nullptr, *curr = head;
    while (curr) {
        ListNode* nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }
    return prev;
}

ListNode* reverseRecursive(ListNode* head) {
    if (!head || !head->next) return head;
    ListNode* newHead = reverseRecursive(head->next);
    head->next->next = head;
    head->next = nullptr;
    return newHead;
}

int main() {
    ListNode* head = new ListNode(1, new ListNode(2, new ListNode(3)));
    ListNode* rev = reverseIterative(head);
    ListNode* rev2 = reverseRecursive(rev);
    while (rev2) { cout << rev2->val << " "; rev2 = rev2->next; }
    cout << "\\n";
    return 0;
}`
  },
  "cycle-detection": {
    python: `class ListNode:
    def __init__(self, val=0, nxt=None):
        self.val = val
        self.next = nxt


def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False


def detect_cycle_start(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            entry = head
            while entry is not slow:
                entry = entry.next
                slow = slow.next
            return entry
    return None


if __name__ == "__main__":
    a, b, c = ListNode(3), ListNode(2), ListNode(0)
    a.next, b.next, c.next = b, c, b
    print("Has cycle:", has_cycle(a))
    start = detect_cycle_start(a)
    print("Cycle starts at:", start.val if start else None)`,
    cpp: `#include <iostream>
using namespace std;

struct ListNode {
    int val;
    ListNode* next = nullptr;
    ListNode(int v) : val(v) {}
};

bool hasCycle(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;
    }
    return false;
}

ListNode* detectCycleStart(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) {
            ListNode* entry = head;
            while (entry != slow) {
                entry = entry->next;
                slow = slow->next;
            }
            return entry;
        }
    }
    return nullptr;
}

int main() {
    ListNode *a = new ListNode(3), *b = new ListNode(2), *c = new ListNode(0);
    a->next = b; b->next = c; c->next = b;
    cout << boolalpha << "Has cycle: " << hasCycle(a) << "\\n";
    ListNode* start = detectCycleStart(a);
    cout << "Cycle starts at: " << (start ? start->val : -1) << "\\n";
    return 0;
}`
  },
  "merge-sorted-lists": {
    python: `class ListNode:
    def __init__(self, val=0, nxt=None):
        self.val = val
        self.next = nxt

def merge_two_lists(l1, l2):
    dummy = ListNode(-1)
    tail = dummy
    while l1 and l2:
        if l1.val <= l2.val:
            tail.next, l1 = l1, l1.next
        else:
            tail.next, l2 = l2, l2.next
        tail = tail.next
    tail.next = l1 or l2
    return dummy.next

if __name__ == "__main__":
    a = ListNode(1, ListNode(3, ListNode(5)))
    b = ListNode(2, ListNode(4, ListNode(6)))
    merged = merge_two_lists(a, b)
    res = []
    while merged:
        res.append(merged.val)
        merged = merged.next
    print("Merged:", res)`,
    cpp: `#include <iostream>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

ListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {
    ListNode dummy(-1);
    ListNode* tail = &dummy;
    while (l1 && l2) {
        if (l1->val <= l2->val) { tail->next = l1; l1 = l1->next; }
        else { tail->next = l2; l2 = l2->next; }
        tail = tail->next;
    }
    tail->next = l1 ? l1 : l2;
    return dummy.next;
}

int main() {
    ListNode* a = new ListNode(1, new ListNode(3, new ListNode(5)));
    ListNode* b = new ListNode(2, new ListNode(4, new ListNode(6)));
    ListNode* m = mergeTwoLists(a, b);
    while (m) { cout << m->val << " "; m = m->next; }
    cout << "\\n";
    return 0;
}`
  },

  // 07. Stacks (4)
  "stack-implementation": {
    python: `class ArrayStack:
    def __init__(self):
        self._data = []

    def push(self, val):
        self._data.append(val)

    def pop(self):
        if self.is_empty():
            raise IndexError("Stack underflow")
        return self._data.pop()

    def peek(self):
        if self.is_empty():
            raise IndexError("Stack is empty")
        return self._data[-1]

    def is_empty(self):
        return len(self._data) == 0

    def size(self):
        return len(self._data)


if __name__ == "__main__":
    st = ArrayStack()
    st.push(10)
    st.push(20)
    st.push(30)
    print("Top:", st.peek(), "Size:", st.size())
    print("Popped:", st.pop(), "Empty:", st.is_empty())`,
    cpp: `#include <iostream>
#include <stdexcept>
#include <vector>
using namespace std;

class ArrayStack {
    vector<int> data;
public:
    void push(int v) { data.push_back(v); }
    int pop() {
        if (isEmpty()) throw underflow_error("Stack underflow");
        int v = data.back();
        data.pop_back();
        return v;
    }
    int peek() const {
        if (isEmpty()) throw underflow_error("Stack is empty");
        return data.back();
    }
    bool isEmpty() const { return data.empty(); }
    int size() const { return static_cast<int>(data.size()); }
};

int main() {
    ArrayStack st;
    st.push(10); st.push(20); st.push(30);
    cout << "Top: " << st.peek() << ", Size: " << st.size() << "\\n";
    cout << "Popped: " << st.pop() << ", Empty: " << boolalpha << st.isEmpty() << "\\n";
    return 0;
}`
  },
  "balanced-parentheses": {
    python: `def is_valid_parentheses(s):
    pairs = {')': '(', ']': '[', '}': '{'}
    stack = []
    for ch in s:
        if ch in '([{':
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return len(stack) == 0

if __name__ == "__main__":
    print(is_valid_parentheses("{[()]}"))
    print(is_valid_parentheses("([)]"))`,
    cpp: `#include <iostream>
#include <stack>
#include <string>
using namespace std;

bool isValidParentheses(const string& s) {
    stack<char> st;
    for (char ch : s) {
        if (ch == '(' || ch == '[' || ch == '{') st.push(ch);
        else {
            if (st.empty()) return false;
            char top = st.top(); st.pop();
            if ((ch == ')' && top != '(') ||
                (ch == ']' && top != '[') ||
                (ch == '}' && top != '{')) return false;
        }
    }
    return st.empty();
}

int main() {
    cout << boolalpha << isValidParentheses("{[()]}") << "\\n";
    return 0;
}`
  },
  "next-greater-element": {
    python: `def next_greater_elements(nums):
    res = [-1] * len(nums)
    stack = []  # stores indices
    for i, val in enumerate(nums):
        while stack and nums[stack[-1]] < val:
            res[stack.pop()] = val
        stack.append(i)
    return res

if __name__ == "__main__":
    print("NGE:", next_greater_elements([4, 5, 2, 25]))`,
    cpp: `#include <iostream>
#include <vector>
#include <stack>
using namespace std;

vector<int> nextGreaterElements(const vector<int>& nums) {
    vector<int> res(nums.size(), -1);
    stack<int> st;
    for (int i = 0; i < (int)nums.size(); ++i) {
        while (!st.empty() && nums[st.top()] < nums[i]) {
            res[st.top()] = nums[i];
            st.pop();
        }
        st.push(i);
    }
    return res;
}

int main() {
    vector<int> res = nextGreaterElements({4, 5, 2, 25});
    for (int x : res) cout << x << " ";
    cout << "\\n";
    return 0;
}`
  },
  "monotonic-stack": {
    python: `def daily_temperatures(temps):
    res = [0] * len(temps)
    stack = []  # decreasing temperatures (indices)
    for i, t in enumerate(temps):
        while stack and temps[stack[-1]] < t:
            prev = stack.pop()
            res[prev] = i - prev
        stack.append(i)
    return res

if __name__ == "__main__":
    print("Wait days:", daily_temperatures([73, 74, 75, 71, 69, 72, 76, 73]))`,
    cpp: `#include <iostream>
#include <vector>
#include <stack>
using namespace std;

vector<int> dailyTemperatures(const vector<int>& temps) {
    vector<int> res(temps.size(), 0);
    stack<int> st;
    for (int i = 0; i < (int)temps.size(); ++i) {
        while (!st.empty() && temps[st.top()] < temps[i]) {
            int prev = st.top(); st.pop();
            res[prev] = i - prev;
        }
        st.push(i);
    }
    return res;
}

int main() {
    vector<int> res = dailyTemperatures({73, 74, 75, 71, 69, 72, 76, 73});
    for (int x : res) cout << x << " ";
    cout << "\\n";
    return 0;
}`
  },

  // 08. Queues (4)
  "queue-implementation": {
    python: `class Node:
    def __init__(self, val):
        self.val = val
        self.next = None


class LinkedQueue:
    def __init__(self):
        self.front = None
        self.rear = None
        self.size = 0

    def enqueue(self, val):
        new_node = Node(val)
        if self.rear is None:
            self.front = self.rear = new_node
        else:
            self.rear.next = new_node
            self.rear = new_node
        self.size += 1

    def dequeue(self):
        if self.is_empty():
            raise IndexError("Queue is empty")
        val = self.front.val
        self.front = self.front.next
        if self.front is None:
            self.rear = None
        self.size -= 1
        return val

    def peek(self):
        if self.is_empty():
            raise IndexError("Queue is empty")
        return self.front.val

    def is_empty(self):
        return self.size == 0

    def get_size(self):
        return self.size


if __name__ == "__main__":
    q = LinkedQueue()
    q.enqueue(10)
    q.enqueue(20)
    q.enqueue(30)
    print("Front:", q.peek())
    print("Dequeued:", q.dequeue())
    print("New front:", q.peek(), "Size:", q.get_size())`,
    cpp: `#include <iostream>
#include <stdexcept>
using namespace std;

struct Node {
    int val;
    Node* next;
    Node(int v) : val(v), next(nullptr) {}
};

class LinkedQueue {
    Node* front;
    Node* rear;
    int size;

public:
    LinkedQueue() : front(nullptr), rear(nullptr), size(0) {}

    ~LinkedQueue() {
        while (front != nullptr) {
            Node* temp = front;
            front = front->next;
            delete temp;
        }
    }

    void enqueue(int val) {
        Node* newNode = new Node(val);
        if (rear == nullptr) {
            front = rear = newNode;
        } else {
            rear->next = newNode;
            rear = newNode;
        }
        size++;
    }

    int dequeue() {
        if (isEmpty()) throw runtime_error("Queue is empty");
        Node* temp = front;
        int val = temp->val;
        front = front->next;
        if (front == nullptr) {
            rear = nullptr;
        }
        delete temp;
        size--;
        return val;
    }

    int peek() const {
        if (isEmpty()) throw runtime_error("Queue is empty");
        return front->val;
    }

    bool isEmpty() const {
        return size == 0;
    }

    int getSize() const {
        return size;
    }
};

int main() {
    LinkedQueue q;
    q.enqueue(10);
    q.enqueue(20);
    q.enqueue(30);
    cout << "Front: " << q.peek() << "\\n";
    cout << "Dequeued: " << q.dequeue() << "\\n";
    cout << "New front: " << q.peek() << ", Size: " << q.getSize() << "\\n";
    return 0;
}`
  },
  "circular-queue": {
    python: `class CircularQueue:
    def __init__(self, k):
        self.cap = k
        self.slots = [None] * k
        self.front = 0
        self.rear = -1
        self.size = 0

    def enqueue(self, value):
        if self.is_full():
            return False
        self.rear = (self.rear + 1) % self.cap
        self.slots[self.rear] = value
        self.size += 1
        return True

    def dequeue(self):
        if self.is_empty():
            return False
        self.front = (self.front + 1) % self.cap
        self.size -= 1
        return True

    def peek_front(self):
        return -1 if self.is_empty() else self.slots[self.front]

    def peek_rear(self):
        return -1 if self.is_empty() else self.slots[self.rear]

    def is_empty(self):
        return self.size == 0

    def is_full(self):
        return self.size == self.cap


if __name__ == "__main__":
    cq = CircularQueue(3)
    cq.enqueue(10)
    cq.enqueue(20)
    cq.enqueue(30)
    print("Full enqueue 40:", cq.enqueue(40), "isFull:", cq.is_full())
    cq.dequeue()
    print("Wraparound enqueue 40:", cq.enqueue(40), "Front:", cq.peek_front(), "Rear:", cq.peek_rear())`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

class CircularQueue {
    vector<int> data;
    int front = 0, rear = -1, size = 0, cap;
public:
    CircularQueue(int k) : data(k), cap(k) {}
    bool enqueue(int val) {
        if (isFull()) return false;
        rear = (rear + 1) % cap;
        data[rear] = val;
        size++;
        return true;
    }
    bool dequeue() {
        if (isEmpty()) return false;
        front = (front + 1) % cap;
        size--;
        return true;
    }
    int peekFront() const { return isEmpty() ? -1 : data[front]; }
    int peekRear() const { return isEmpty() ? -1 : data[rear]; }
    bool isEmpty() const { return size == 0; }
    bool isFull() const { return size == cap; }
};

int main() {
    CircularQueue cq(3);
    cq.enqueue(10); cq.enqueue(20); cq.enqueue(30);
    cq.dequeue(); cq.enqueue(40);
    cout << "Front: " << cq.peekFront() << ", Rear: " << cq.peekRear() << "\\n";
    return 0;
}`
  },
  "priority-queue": {
    python: `import heapq


def find_kth_largest(nums, k):
    min_heap = []
    for num in nums:
        heapq.heappush(min_heap, num)
        if len(min_heap) > k:
            heapq.heappop(min_heap)
    return min_heap[0]


if __name__ == "__main__":
    nums = [3, 2, 1, 5, 6, 4]
    k = 2
    print(f"{k}-th largest:", find_kth_largest(nums, k))`,
    cpp: `#include <functional>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int findKthLargest(const vector<int>& nums, int k) {
    priority_queue<int, vector<int>, greater<int>> minHeap;
    for (int num : nums) {
        minHeap.push(num);
        if (static_cast<int>(minHeap.size()) > k) {
            minHeap.pop();
        }
    }
    return minHeap.top();
}

int main() {
    vector<int> nums = {3, 2, 1, 5, 6, 4};
    int k = 2;
    cout << k << "-th largest: " << findKthLargest(nums, k) << "\\n";
    return 0;
}`
  },
  "deque": {
    python: `from collections import deque

def sliding_window_max(nums, k):
    dq = deque()  # stores indices in decreasing value order
    res = []
    for i, val in enumerate(nums):
        if dq and dq[0] <= i - k:
            dq.popleft()
        while dq and nums[dq[-1]] <= val:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            res.append(nums[dq[0]])
    return res

if __name__ == "__main__":
    print("Window max:", sliding_window_max([1, 3, -1, -3, 5, 3, 6, 7], 3))`,
    cpp: `#include <iostream>
#include <vector>
#include <deque>
using namespace std;

vector<int> slidingWindowMax(const vector<int>& nums, int k) {
    deque<int> dq;
    vector<int> res;
    for (int i = 0; i < (int)nums.size(); ++i) {
        if (!dq.empty() && dq.front() <= i - k) dq.pop_front();
        while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();
        dq.push_back(i);
        if (i >= k - 1) res.push_back(nums[dq.front()]);
    }
    return res;
}

int main() {
    vector<int> res = slidingWindowMax({1, 3, -1, -3, 5, 3, 6, 7}, 3);
    for (int x : res) cout << x << " ";
    cout << "\\n";
    return 0;
}`
  }
};
