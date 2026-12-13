export const MULTI_LANG_PART1 = {
  // 01. Foundations (4)
  "intro-dsa": {
    python: `class Student:
    def __init__(self, student_id, name, gpa):
        self.id = student_id
        self.name = name
        self.gpa = gpa

    def __str__(self):
        return f"Student({self.id}, {self.name}, gpa={self.gpa})"


class ClassroomDirectory:
    def __init__(self, capacity):
        self.students = [None] * capacity
        self.count = 0

    def add_student(self, student):
        if self.count >= len(self.students):
            return False
        self.students[self.count] = student
        self.count += 1
        return True

    def find_by_id(self, student_id):
        for i in range(self.count):
            if self.students[i].id == student_id:
                return self.students[i]
        return None

    def calculate_average_gpa(self):
        if self.count == 0:
            return 0.0
        total = 0.0
        for i in range(self.count):
            total += self.students[i].gpa
        return total / self.count


if __name__ == "__main__":
    directory = ClassroomDirectory(3)
    directory.add_student(Student(101, "Alice", 3.8))
    directory.add_student(Student(102, "Bob", 3.5))
    directory.add_student(Student(103, "Charlie", 3.9))
    print("Found 102:", directory.find_by_id(102))
    print(f"Average GPA: {directory.calculate_average_gpa():.2f}")`,
    cpp: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Student {
    int id;
    string name;
    double gpa;
};

class ClassroomDirectory {
    vector<Student> students;
    int capacity;

public:
    ClassroomDirectory(int cap) : capacity(cap) {}

    bool addStudent(const Student& s) {
        if (static_cast<int>(students.size()) >= capacity) return false;
        students.push_back(s);
        return true;
    }

    const Student* findById(int id) const {
        for (const auto& s : students) {
            if (s.id == id) return &s;
        }
        return nullptr;
    }

    double calculateAverageGpa() const {
        if (students.empty()) return 0.0;
        double total = 0.0;
        for (const auto& s : students) total += s.gpa;
        return total / static_cast<double>(students.size());
    }
};

int main() {
    ClassroomDirectory directory(3);
    directory.addStudent({101, "Alice", 3.8});
    directory.addStudent({102, "Bob", 3.5});
    directory.addStudent({103, "Charlie", 3.9});
    const Student* found = directory.findById(102);
    if (found) cout << "Found 102: " << found->name << "\\n";
    cout << "Average GPA: " << directory.calculateAverageGpa() << "\\n";
    return 0;
}`
  },
  "time-complexity": {
    python: `def get_first_element(arr):
    # O(1) Constant Time
    return arr[0] if arr else -1


def count_occurrences(arr, target):
    # O(n) Linear Time
    count = 0
    for val in arr:
        if val == target:
            count += 1
    return count


def count_all_pairs(arr):
    # O(n^2) Quadratic Time
    pairs = 0
    n = len(arr)
    for i in range(n):
        for j in range(i + 1, n):
            pairs += 1
    return pairs


def linear_search(arr, target):
    # Best: O(1), Worst: O(n)
    for i, val in enumerate(arr):
        if val == target:
            return i
    return -1


if __name__ == "__main__":
    arr = [10, 20, 10, 30, 40]
    print("First element:", get_first_element(arr))
    print("Occurrences of 10:", count_occurrences(arr, 10))
    print("Total pairs:", count_all_pairs(arr))
    print("Index of 30:", linear_search(arr, 30))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int getFirstElement(const vector<int>& arr) {
    return arr.empty() ? -1 : arr[0]; // O(1)
}

int countOccurrences(const vector<int>& arr, int target) {
    int count = 0; // O(n)
    for (int val : arr) {
        if (val == target) count++;
    }
    return count;
}

int countAllPairs(const vector<int>& arr) {
    int pairs = 0; // O(n^2)
    int n = static_cast<int>(arr.size());
    for (int i = 0; i < n; ++i) {
        for (int j = i + 1; j < n; ++j) {
            pairs++;
        }
    }
    return pairs;
}

int linearSearch(const vector<int>& arr, int target) {
    for (int i = 0; i < static_cast<int>(arr.size()); ++i) {
        if (arr[i] == target) return i;
    }
    return -1;
}

int main() {
    vector<int> arr = {10, 20, 10, 30, 40};
    cout << "First element: " << getFirstElement(arr) << "\\n";
    cout << "Occurrences of 10: " << countOccurrences(arr, 10) << "\\n";
    cout << "Total pairs: " << countAllPairs(arr) << "\\n";
    cout << "Index of 30: " << linearSearch(arr, 30) << "\\n";
    return 0;
}`
  },
  "space-complexity": {
    python: `def reverse_in_place(arr):
    # O(1) auxiliary space
    left, right = 0, len(arr) - 1
    while left < right:
        arr[left], arr[right] = arr[right], arr[left]
        left += 1
        right -= 1


def reverse_with_buffer(arr):
    # O(n) auxiliary space
    n = len(arr)
    rev = [0] * n
    for i in range(n):
        rev[i] = arr[n - 1 - i]
    return rev


def print_recursive(n):
    # O(n) call-stack space
    if n <= 0:
        return
    print(n, end=" ")
    print_recursive(n - 1)


if __name__ == "__main__":
    arr = [1, 2, 3, 4, 5]
    print("Buffered reverse:", reverse_with_buffer(arr))
    reverse_in_place(arr)
    print("In-place reverse:", arr)
    print("Recursive countdown:", end=" ")
    print_recursive(5)
    print()`,
    cpp: `#include <iostream>
#include <utility>
#include <vector>
using namespace std;

void reverseInPlace(vector<int>& arr) {
    int left = 0, right = static_cast<int>(arr.size()) - 1;
    while (left < right) {
        swap(arr[left++], arr[right--]);
    }
}

vector<int> reverseWithBuffer(const vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    vector<int> rev(n);
    for (int i = 0; i < n; ++i) {
        rev[i] = arr[n - 1 - i];
    }
    return rev;
}

void printRecursive(int n) {
    if (n <= 0) return;
    cout << n << " ";
    printRecursive(n - 1);
}

int main() {
    vector<int> arr = {1, 2, 3, 4, 5};
    auto copied = reverseWithBuffer(arr);
    reverseInPlace(arr);
    cout << "In-place reversed first: " << arr[0] << ", Copied first: " << copied[0] << "\\n";
    printRecursive(5);
    cout << "\\n";
    return 0;
}`
  },
  "big-o-notation": {
    python: `def constant_time(arr):
    return arr[0] if arr else -1


def logarithmic_time(n):
    steps = 0
    while n > 1:
        n //= 2
        steps += 1
    return steps


def linear_time(n):
    total = 0
    for i in range(n):
        total += i
    return total


def linearithmic_steps(n):
    steps = 0
    size = 1
    while size < n:
        steps += n
        size *= 2
    return steps


def exponential_fib(n):
    if n <= 1:
        return n
    return exponential_fib(n - 1) + exponential_fib(n - 2)


if __name__ == "__main__":
    print("O(1):", constant_time([10, 20, 30]))
    print("O(log n) for 64:", logarithmic_time(64))
    print("O(n) for 10:", linear_time(10))
    print("O(n log n) for 16:", linearithmic_steps(16))
    print("O(2^n) fib(6):", exponential_fib(6))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int constantTime(const vector<int>& arr) {
    return arr.empty() ? -1 : arr[0];
}

int logarithmicTime(int n) {
    int steps = 0;
    while (n > 1) {
        n /= 2;
        steps++;
    }
    return steps;
}

int linearTime(int n) {
    int total = 0;
    for (int i = 0; i < n; ++i) total += i;
    return total;
}

int linearithmicSteps(int n) {
    int steps = 0;
    for (int size = 1; size < n; size *= 2) {
        steps += n;
    }
    return steps;
}

int exponentialFib(int n) {
    if (n <= 1) return n;
    return exponentialFib(n - 1) + exponentialFib(n - 2);
}

int main() {
    cout << "O(1): " << constantTime({10, 20, 30}) << "\\n";
    cout << "O(log n) for 64: " << logarithmicTime(64) << "\\n";
    cout << "O(n) for 10: " << linearTime(10) << "\\n";
    cout << "O(n log n) for 16: " << linearithmicSteps(16) << "\\n";
    cout << "O(2^n) fib(6): " << exponentialFib(6) << "\\n";
    return 0;
}`
  },

  // 02. Arrays (8)
  "array-basics": {
    python: `def array_basics_demo():
    nums = [10, 20, 30, 40, 50]
    print("First element:", nums[0])
    print("Last element:", nums[-1])
    nums[2] = 99
    print("After update at index 2:", nums)
    print("Length:", len(nums))

if __name__ == "__main__":
    array_basics_demo()`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {10, 20, 30, 40, 50};
    cout << "First element: " << nums[0] << "\\n";
    cout << "Last element: " << nums.back() << "\\n";
    nums[2] = 99;
    cout << "After update at index 2: ";
    for (int x : nums) cout << x << " ";
    cout << "\\nLength: " << nums.size() << "\\n";
    return 0;
}`
  },
  "array-traversal": {
    python: `def print_stats(nums):
    if not nums:
        print("Empty array")
        return
    total = 0
    minimum = nums[0]
    maximum = nums[0]
    for i in range(len(nums)):
        total += nums[i]
        if nums[i] < minimum:
            minimum = nums[i]
        if nums[i] > maximum:
            maximum = nums[i]
    print(f"Sum={total}, Min={minimum}, Max={maximum}")


def print_reverse(nums):
    rev = []
    for i in range(len(nums) - 1, -1, -1):
        rev.append(nums[i])
    print("Reverse:", rev)


if __name__ == "__main__":
    nums = [12, -4, 27, 9, 15]
    print_stats(nums)
    print_reverse(nums)`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

void printStats(const vector<int>& nums) {
    if (nums.empty()) {
        cout << "Empty array\\n";
        return;
    }
    long long total = 0;
    int minimum = nums[0];
    int maximum = nums[0];
    for (size_t i = 0; i < nums.size(); ++i) {
        total += nums[i];
        if (nums[i] < minimum) minimum = nums[i];
        if (nums[i] > maximum) maximum = nums[i];
    }
    cout << "Sum=" << total << ", Min=" << minimum << ", Max=" << maximum << "\\n";
}

void printReverse(const vector<int>& nums) {
    cout << "Reverse: ";
    for (int i = static_cast<int>(nums.size()) - 1; i >= 0; --i) {
        cout << nums[i] << " ";
    }
    cout << "\\n";
}

int main() {
    vector<int> nums = {12, -4, 27, 9, 15};
    printStats(nums);
    printReverse(nums);
    return 0;
}`
  },
  "array-insert-delete": {
    python: `def insert_at(arr, index, value):
    if index < 0 or index > len(arr):
        raise IndexError("Invalid insertion index")
    return arr[:index] + [value] + arr[index:]

def delete_at(arr, index):
    if index < 0 or index >= len(arr):
        raise IndexError("Invalid deletion index")
    return arr[:index] + arr[index + 1:]

if __name__ == "__main__":
    nums = [10, 20, 30, 40]
    nums = insert_at(nums, 2, 25)
    print("After insert 25 at index 2:", nums)
    nums = delete_at(nums, 1)
    print("After delete at index 1:", nums)`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

void insertAt(vector<int>& arr, int index, int value) {
    arr.insert(arr.begin() + index, value);
}

void deleteAt(vector<int>& arr, int index) {
    arr.erase(arr.begin() + index);
}

int main() {
    vector<int> nums = {10, 20, 30, 40};
    insertAt(nums, 2, 25);
    deleteAt(nums, 1);
    for (int x : nums) cout << x << " ";
    cout << "\\n";
    return 0;
}`
  },
  "prefix-sum": {
    python: `def build_prefix_sum(nums):
    prefix = [0] * len(nums)
    running = 0
    for i, x in enumerate(nums):
        running += x
        prefix[i] = running
    return prefix

def range_sum(prefix, left, right):
    if not prefix or left < 0 or right >= len(prefix) or left > right:
        raise ValueError("Invalid range query")
    return prefix[right] if left == 0 else prefix[right] - prefix[left - 1]

if __name__ == "__main__":
    nums = [3, 1, 4, 1, 5, 9, 2]
    pref = build_prefix_sum(nums)
    print("Prefix array:", pref)
    print("Sum [2..5]:", range_sum(pref, 2, 5))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

vector<int> buildPrefixSum(const vector<int>& nums) {
    vector<int> prefix(nums.size(), 0);
    int running = 0;
    for (size_t i = 0; i < nums.size(); ++i) {
        running += nums[i];
        prefix[i] = running;
    }
    return prefix;
}

int rangeSum(const vector<int>& prefix, int left, int right) {
    if (left == 0) return prefix[right];
    return prefix[right] - prefix[left - 1];
}

int main() {
    vector<int> nums = {3, 1, 4, 1, 5, 9, 2};
    vector<int> pref = buildPrefixSum(nums);
    cout << "Sum [2..5]: " << rangeSum(pref, 2, 5) << "\\n";
    return 0;
}`
  },
  "two-pointers": {
    python: `def two_sum_sorted(nums, target):
    left, right = 0, len(nums) - 1
    while left < right:
        curr_sum = nums[left] + nums[right]
        if curr_sum == target:
            return [left, right]
        elif curr_sum < target:
            left += 1
        else:
            right -= 1
    return []

if __name__ == "__main__":
    nums = [2, 4, 7, 11, 15, 18]
    print("Indices for target 18:", two_sum_sorted(nums, 18))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

vector<int> twoSumSorted(const vector<int>& nums, int target) {
    int left = 0, right = (int)nums.size() - 1;
    while (left < right) {
        int sum = nums[left] + nums[right];
        if (sum == target) return {left, right};
        if (sum < target) left++;
        else right--;
    }
    return {};
}

int main() {
    vector<int> nums = {2, 4, 7, 11, 15, 18};
    vector<int> ans = twoSumSorted(nums, 18);
    if (!ans.empty()) cout << "Indices: " << ans[0] << ", " << ans[1] << "\\n";
    return 0;
}`
  },
  "sliding-window": {
    python: `def max_sum_subarray_k(nums, k):
    if not nums or k <= 0 or k > len(nums):
        return 0
    window_sum = sum(nums[:k])
    best = window_sum
    for i in range(k, len(nums)):
        window_sum += nums[i] - nums[i - k]
        best = max(best, window_sum)
    return best

if __name__ == "__main__":
    nums = [2, 1, 5, 1, 3, 2]
    print("Max subarray sum (k=3):", max_sum_subarray_k(nums, 3))`,
    cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int maxSumSubarrayK(const vector<int>& nums, int k) {
    if (k <= 0 || k > (int)nums.size()) return 0;
    int windowSum = 0;
    for (int i = 0; i < k; ++i) windowSum += nums[i];
    int best = windowSum;
    for (int i = k; i < (int)nums.size(); ++i) {
        windowSum += nums[i] - nums[i - k];
        best = max(best, windowSum);
    }
    return best;
}

int main() {
    vector<int> nums = {2, 1, 5, 1, 3, 2};
    cout << "Max subarray sum (k=3): " << maxSumSubarrayK(nums, 3) << "\\n";
    return 0;
}`
  },
  "kadanes-algorithm": {
    python: `def max_subarray_sum(nums):
    if not nums:
        return 0
    curr_sum = best_sum = nums[0]
    for x in nums[1:]:
        curr_sum = max(x, curr_sum + x)
        best_sum = max(best_sum, curr_sum)
    return best_sum

if __name__ == "__main__":
    nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
    print("Maximum subarray sum:", max_subarray_sum(nums))`,
    cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int maxSubarraySum(const vector<int>& nums) {
    if (nums.empty()) return 0;
    int currSum = nums[0], bestSum = nums[0];
    for (size_t i = 1; i < nums.size(); ++i) {
        currSum = max(nums[i], currSum + nums[i]);
        bestSum = max(bestSum, currSum);
    }
    return bestSum;
}

int main() {
    vector<int> nums = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
    cout << "Maximum subarray sum: " << maxSubarraySum(nums) << "\\n";
    return 0;
}`
  },
  "dutch-national-flag": {
    python: `def sort_colors(nums):
    low, mid, high = 0, 0, len(nums) - 1
    while mid <= high:
        if nums[mid] == 0:
            nums[low], nums[mid] = nums[mid], nums[low]
            low += 1
            mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1
    return nums

if __name__ == "__main__":
    nums = [2, 0, 2, 1, 1, 0]
    print("Sorted colors:", sort_colors(nums))`,
    cpp: `#include <iostream>
#include <vector>
#include <utility>
using namespace std;

void sortColors(vector<int>& nums) {
    int low = 0, mid = 0, high = (int)nums.size() - 1;
    while (mid <= high) {
        if (nums[mid] == 0) {
            swap(nums[low++], nums[mid++]);
        } else if (nums[mid] == 1) {
            mid++;
        } else {
            swap(nums[mid], nums[high--]);
        }
    }
}

int main() {
    vector<int> nums = {2, 0, 2, 1, 1, 0};
    sortColors(nums);
    for (int x : nums) cout << x << " ";
    cout << "\\n";
    return 0;
}`
  },

  // 03. Searching (4)
  "linear-search": {
    python: `def linear_search(nums, target):
    for i, val in enumerate(nums):
        if val == target:
            return i
    return -1

if __name__ == "__main__":
    nums = [29, 10, 14, 37, 13, 42, 8]
    print("Target 37 index:", linear_search(nums, 37))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int linearSearch(const vector<int>& nums, int target) {
    for (size_t i = 0; i < nums.size(); ++i) {
        if (nums[i] == target) return (int)i;
    }
    return -1;
}

int main() {
    vector<int> nums = {29, 10, 14, 37, 13, 42, 8};
    cout << "Target 37 index: " << linearSearch(nums, 37) << "\\n";
    return 0;
}`
  },
  "binary-search": {
    python: `def binary_search(nums, target):
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = low + (high - low) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

if __name__ == "__main__":
    nums = [8, 10, 13, 14, 29, 37, 42]
    print("Target 37 index:", binary_search(nums, 37))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int binarySearch(const vector<int>& nums, int target) {
    int low = 0, high = (int)nums.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main() {
    vector<int> nums = {8, 10, 13, 14, 29, 37, 42};
    cout << "Target 37 index: " << binarySearch(nums, 37) << "\\n";
    return 0;
}`
  },
  "lower-upper-bound": {
    python: `def lower_bound(nums, target):
    low, high, ans = 0, len(nums) - 1, len(nums)
    while low <= high:
        mid = low + (high - low) // 2
        if nums[mid] >= target:
            ans = mid
            high = mid - 1
        else:
            low = mid + 1
    return ans

def upper_bound(nums, target):
    low, high, ans = 0, len(nums) - 1, len(nums)
    while low <= high:
        mid = low + (high - low) // 2
        if nums[mid] > target:
            ans = mid
            high = mid - 1
        else:
            low = mid + 1
    return ans

if __name__ == "__main__":
    nums = [1, 2, 4, 4, 4, 6, 8]
    print("Lower Bound (4):", lower_bound(nums, 4))
    print("Upper Bound (4):", upper_bound(nums, 4))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

int lowerBound(const vector<int>& nums, int target) {
    int low = 0, high = (int)nums.size() - 1, ans = nums.size();
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] >= target) { ans = mid; high = mid - 1; }
        else low = mid + 1;
    }
    return ans;
}

int upperBound(const vector<int>& nums, int target) {
    int low = 0, high = (int)nums.size() - 1, ans = nums.size();
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] > target) { ans = mid; high = mid - 1; }
        else low = mid + 1;
    }
    return ans;
}

int main() {
    vector<int> nums = {1, 2, 4, 4, 4, 6, 8};
    cout << "Lower Bound (4): " << lowerBound(nums, 4) << "\\n";
    cout << "Upper Bound (4): " << upperBound(nums, 4) << "\\n";
    return 0;
}`
  },
  "binary-search-answer": {
    python: `import math

def min_eating_speed(piles, h):
    low, high = 1, max(piles)
    ans = high
    while low <= high:
        mid = low + (high - low) // 2
        hours = sum(math.ceil(p / mid) for p in piles)
        if hours <= h:
            ans = mid
            high = mid - 1
        else:
            low = mid + 1
    return ans

if __name__ == "__main__":
    piles = [3, 6, 7, 11]
    print("Minimum speed for h=8:", min_eating_speed(piles, 8))`,
    cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int minEatingSpeed(const vector<int>& piles, int h) {
    int low = 1, high = *max_element(piles.begin(), piles.end());
    int ans = high;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        long long hours = 0;
        for (int p : piles) hours += (p + mid - 1) / mid;
        if (hours <= h) { ans = mid; high = mid - 1; }
        else low = mid + 1;
    }
    return ans;
}

int main() {
    vector<int> piles = {3, 6, 7, 11};
    cout << "Minimum speed for h=8: " << minEatingSpeed(piles, 8) << "\\n";
    return 0;
}`
  },

  // 04. Sorting (6)
  "bubble-sort": {
    python: `def bubble_sort(nums):
    n = len(nums)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):
            if nums[j] > nums[j + 1]:
                nums[j], nums[j + 1] = nums[j + 1], nums[j]
                swapped = True
        if not swapped:
            break
    return nums

if __name__ == "__main__":
    print(bubble_sort([64, 34, 25, 12, 22, 11, 90]))`,
    cpp: `#include <iostream>
#include <vector>
#include <utility>
using namespace std;

void bubbleSort(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n - 1; ++i) {
        bool swapped = false;
        for (int j = 0; j < n - 1 - i; ++j) {
            if (nums[j] > nums[j + 1]) {
                swap(nums[j], nums[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}

int main() {
    vector<int> nums = {64, 34, 25, 12, 22, 11, 90};
    bubbleSort(nums);
    for (int x : nums) cout << x << " ";
    cout << "\\n";
    return 0;
}`
  },
  "selection-sort": {
    python: `def selection_sort(nums):
    n = len(nums)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if nums[j] < nums[min_idx]:
                min_idx = j
        nums[i], nums[min_idx] = nums[min_idx], nums[i]
    return nums

if __name__ == "__main__":
    print(selection_sort([64, 25, 12, 22, 11]))`,
    cpp: `#include <iostream>
#include <vector>
#include <utility>
using namespace std;

void selectionSort(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n - 1; ++i) {
        int minIdx = i;
        for (int j = i + 1; j < n; ++j) {
            if (nums[j] < nums[minIdx]) minIdx = j;
        }
        swap(nums[i], nums[minIdx]);
    }
}

int main() {
    vector<int> nums = {64, 25, 12, 22, 11};
    selectionSort(nums);
    for (int x : nums) cout << x << " ";
    cout << "\\n";
    return 0;
}`
  },
  "insertion-sort": {
    python: `def insertion_sort(nums):
    for i in range(1, len(nums)):
        key = nums[i]
        j = i - 1
        while j >= 0 and nums[j] > key:
            nums[j + 1] = nums[j]
            j -= 1
        nums[j + 1] = key
    return nums

if __name__ == "__main__":
    print(insertion_sort([12, 11, 13, 5, 6]))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

void insertionSort(vector<int>& nums) {
    for (int i = 1; i < (int)nums.size(); ++i) {
        int key = nums[i], j = i - 1;
        while (j >= 0 && nums[j] > key) {
            nums[j + 1] = nums[j];
            j--;
        }
        nums[j + 1] = key;
    }
}

int main() {
    vector<int> nums = {12, 11, 13, 5, 6};
    insertionSort(nums);
    for (int x : nums) cout << x << " ";
    cout << "\\n";
    return 0;
}`
  },
  "merge-sort": {
    python: `def merge_sort(nums):
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    left = merge_sort(nums[:mid])
    right = merge_sort(nums[mid:])
    merged = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    merged.extend(left[i:])
    merged.extend(right[j:])
    return merged

if __name__ == "__main__":
    print(merge_sort([38, 27, 43, 3, 9, 82, 10]))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

void merge(vector<int>& arr, int l, int m, int r) {
    vector<int> left(arr.begin() + l, arr.begin() + m + 1);
    vector<int> right(arr.begin() + m + 1, arr.begin() + r + 1);
    size_t i = 0, j = 0;
    int k = l;
    while (i < left.size() && j < right.size()) {
        arr[k++] = (left[i] <= right[j]) ? left[i++] : right[j++];
    }
    while (i < left.size()) arr[k++] = left[i++];
    while (j < right.size()) arr[k++] = right[j++];
}

void mergeSort(vector<int>& arr, int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(arr, l, m);
    mergeSort(arr, m + 1, r);
    merge(arr, l, m, r);
}

int main() {
    vector<int> nums = {38, 27, 43, 3, 9, 82, 10};
    mergeSort(nums, 0, (int)nums.size() - 1);
    for (int x : nums) cout << x << " ";
    cout << "\\n";
    return 0;
}`
  },
  "quick-sort": {
    python: `def partition(nums, low, high):
    pivot = nums[high]
    i = low - 1
    for j in range(low, high):
        if nums[j] <= pivot:
            i += 1
            nums[i], nums[j] = nums[j], nums[i]
    nums[i + 1], nums[high] = nums[high], nums[i + 1]
    return i + 1

def quick_sort(nums, low=0, high=None):
    if high is None:
        high = len(nums) - 1
    if low < high:
        pi = partition(nums, low, high)
        quick_sort(nums, low, pi - 1)
        quick_sort(nums, pi + 1, high)
    return nums

if __name__ == "__main__":
    print(quick_sort([10, 7, 8, 9, 1, 5]))`,
    cpp: `#include <iostream>
#include <vector>
#include <utility>
using namespace std;

int partition(vector<int>& nums, int low, int high) {
    int pivot = nums[high], i = low - 1;
    for (int j = low; j < high; ++j) {
        if (nums[j] <= pivot) swap(nums[++i], nums[j]);
    }
    swap(nums[i + 1], nums[high]);
    return i + 1;
}

void quickSort(vector<int>& nums, int low, int high) {
    if (low < high) {
        int pi = partition(nums, low, high);
        quickSort(nums, low, pi - 1);
        quickSort(nums, pi + 1, high);
    }
}

int main() {
    vector<int> nums = {10, 7, 8, 9, 1, 5};
    quickSort(nums, 0, (int)nums.size() - 1);
    for (int x : nums) cout << x << " ";
    cout << "\\n";
    return 0;
}`
  },
  "heap-sort": {
    python: `def heapify(nums, n, i):
    largest = i
    left, right = 2 * i + 1, 2 * i + 2
    if left < n and nums[left] > nums[largest]:
        largest = left
    if right < n and nums[right] > nums[largest]:
        largest = right
    if largest != i:
        nums[i], nums[largest] = nums[largest], nums[i]
        heapify(nums, n, largest)

def heap_sort(nums):
    n = len(nums)
    for i in range(n // 2 - 1, -1, -1):
        heapify(nums, n, i)
    for i in range(n - 1, 0, -1):
        nums[0], nums[i] = nums[i], nums[0]
        heapify(nums, i, 0)
    return nums

if __name__ == "__main__":
    print(heap_sort([12, 11, 13, 5, 6, 7]))`,
    cpp: `#include <iostream>
#include <vector>
#include <utility>
using namespace std;

void heapify(vector<int>& nums, int n, int i) {
    int largest = i, left = 2 * i + 1, right = 2 * i + 2;
    if (left < n && nums[left] > nums[largest]) largest = left;
    if (right < n && nums[right] > nums[largest]) largest = right;
    if (largest != i) {
        swap(nums[i], nums[largest]);
        heapify(nums, n, largest);
    }
}

void heapSort(vector<int>& nums) {
    int n = nums.size();
    for (int i = n / 2 - 1; i >= 0; --i) heapify(nums, n, i);
    for (int i = n - 1; i > 0; --i) {
        swap(nums[0], nums[i]);
        heapify(nums, i, 0);
    }
}

int main() {
    vector<int> nums = {12, 11, 13, 5, 6, 7};
    heapSort(nums);
    for (int x : nums) cout << x << " ";
    cout << "\\n";
    return 0;
}`
  }
};
