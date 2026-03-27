/**
 * DSA Problem data for the Playground view.
 * Each problem has full detail: description, constraints, test cases, and code templates.
 * The simulated executor returns the first test case's expected output by default.
 */

export interface ProblemTestCase {
    id: number;
    inputs: Record<string, string>;
    expected: string;
}

export interface DSAProblemDetail {
    id: string;
    title: string;
    difficulty: "Easy" | "Medium" | "Hard";
    tags: string[];
    description: string;
    constraints: string[];
    testCases: ProblemTestCase[];
    codeTemplates: Record<string, string>;
    expectedOutputs: string[]; // expected output per test case (for simulated mode)
}

export const DSA_PROBLEM_DETAILS: DSAProblemDetail[] = [
    /* ─── 1. Two Sum ─── */
    {
        id: "arr-1",
        title: "1. Two Sum",
        difficulty: "Easy",
        tags: ["Array", "Hash Table"],
        description: `Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

You can return the answer in any order.

Example 1:
Input: nums = [2,7,11,15], target = 9
Output: [0,1]
Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].

Example 2:
Input: nums = [3,2,4], target = 6
Output: [1,2]`,
        constraints: [
            "2 <= nums.length <= 10^4",
            "-10^9 <= nums[i] <= 10^9",
            "-10^9 <= target <= 10^9",
            "Only one valid answer exists.",
        ],
        testCases: [
            { id: 1, inputs: { nums: "[2,7,11,15]", target: "9" }, expected: "[0,1]" },
            { id: 2, inputs: { nums: "[3,2,4]", target: "6" }, expected: "[1,2]" },
            { id: 3, inputs: { nums: "[3,3]", target: "6" }, expected: "[0,1]" },
        ],
        expectedOutputs: ["[0,1]", "[1,2]", "[0,1]"],
        codeTemplates: {
            cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int,int> mp;
        for (int i = 0; i < nums.size(); i++) {
            int comp = target - nums[i];
            if (mp.count(comp)) return {mp[comp], i};
            mp[nums[i]] = i;
        }
        return {};
    }
};`,
            java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        HashMap<Integer,Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int comp = target - nums[i];
            if (map.containsKey(comp)) return new int[]{map.get(comp), i};
            map.put(nums[i], i);
        }
        return new int[]{};
    }
}`,
            python: `class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        seen = {}
        for i, n in enumerate(nums):
            comp = target - n
            if comp in seen:
                return [seen[comp], i]
            seen[n] = i
        return []`,
            javascript: `var twoSum = function(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const comp = target - nums[i];
        if (map.has(comp)) return [map.get(comp), i];
        map.set(nums[i], i);
    }
    return [];
};`,
        },
    },

    /* ─── 2. Best Time to Buy and Sell Stock ─── */
    {
        id: "arr-2",
        title: "2. Best Time to Buy and Sell Stock",
        difficulty: "Easy",
        tags: ["Array", "Sliding Window", "Greedy"],
        description: `You are given an array prices where prices[i] is the price of a given stock on the ith day.

You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.

Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.

Example 1:
Input: prices = [7,1,5,3,6,4]
Output: 5
Explanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.

Example 2:
Input: prices = [7,6,4,3,1]
Output: 0`,
        constraints: [
            "1 <= prices.length <= 10^5",
            "0 <= prices[i] <= 10^4",
        ],
        testCases: [
            { id: 1, inputs: { prices: "[7,1,5,3,6,4]" }, expected: "5" },
            { id: 2, inputs: { prices: "[7,6,4,3,1]" }, expected: "0" },
        ],
        expectedOutputs: ["5", "0"],
        codeTemplates: {
            cpp: `class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int minPrice = INT_MAX, maxProfit = 0;
        for (int p : prices) {
            minPrice = min(minPrice, p);
            maxProfit = max(maxProfit, p - minPrice);
        }
        return maxProfit;
    }
};`,
            java: `class Solution {
    public int maxProfit(int[] prices) {
        int minPrice = Integer.MAX_VALUE, maxProfit = 0;
        for (int p : prices) {
            minPrice = Math.min(minPrice, p);
            maxProfit = Math.max(maxProfit, p - minPrice);
        }
        return maxProfit;
    }
}`,
            python: `class Solution:
    def maxProfit(self, prices: list[int]) -> int:
        min_price, max_profit = float('inf'), 0
        for p in prices:
            min_price = min(min_price, p)
            max_profit = max(max_profit, p - min_price)
        return max_profit`,
            javascript: `var maxProfit = function(prices) {
    let minPrice = Infinity, maxProfit = 0;
    for (const p of prices) {
        minPrice = Math.min(minPrice, p);
        maxProfit = Math.max(maxProfit, p - minPrice);
    }
    return maxProfit;
};`,
        },
    },

    /* ─── 3. Contains Duplicate ─── */
    {
        id: "arr-3",
        title: "3. Contains Duplicate",
        difficulty: "Easy",
        tags: ["Array", "Hash Set", "Sorting"],
        description: `Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.

Example 1:
Input: nums = [1,2,3,1]
Output: true

Example 2:
Input: nums = [1,2,3,4]
Output: false`,
        constraints: [
            "1 <= nums.length <= 10^5",
            "-10^9 <= nums[i] <= 10^9",
        ],
        testCases: [
            { id: 1, inputs: { nums: "[1,2,3,1]" }, expected: "true" },
            { id: 2, inputs: { nums: "[1,2,3,4]" }, expected: "false" },
        ],
        expectedOutputs: ["true", "false"],
        codeTemplates: {
            cpp: `class Solution {
public:
    bool containsDuplicate(vector<int>& nums) {
        unordered_set<int> seen;
        for (int n : nums) {
            if (seen.count(n)) return true;
            seen.insert(n);
        }
        return false;
    }
};`,
            java: `class Solution {
    public boolean containsDuplicate(int[] nums) {
        Set<Integer> seen = new HashSet<>();
        for (int n : nums) {
            if (!seen.add(n)) return true;
        }
        return false;
    }
}`,
            python: `class Solution:
    def containsDuplicate(self, nums: list[int]) -> bool:
        return len(nums) != len(set(nums))`,
            javascript: `var containsDuplicate = function(nums) {
    return new Set(nums).size !== nums.length;
};`,
        },
    },

    /* ─── 4. Maximum Subarray ─── */
    {
        id: "arr-4",
        title: "4. Maximum Subarray",
        difficulty: "Medium",
        tags: ["Array", "Kadane's Algorithm", "Dynamic Programming"],
        description: `Given an integer array nums, find the subarray with the largest sum, and return its sum.

Example 1:
Input: nums = [-2,1,-3,4,-1,2,1,-5,4]
Output: 6
Explanation: The subarray [4,-1,2,1] has the largest sum 6.

Example 2:
Input: nums = [5,4,-1,7,8]
Output: 23`,
        constraints: [
            "1 <= nums.length <= 10^5",
            "-10^4 <= nums[i] <= 10^4",
        ],
        testCases: [
            { id: 1, inputs: { nums: "[-2,1,-3,4,-1,2,1,-5,4]" }, expected: "6" },
            { id: 2, inputs: { nums: "[5,4,-1,7,8]" }, expected: "23" },
            { id: 3, inputs: { nums: "[1]" }, expected: "1" },
        ],
        expectedOutputs: ["6", "23", "1"],
        codeTemplates: {
            cpp: `class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        int maxSum = nums[0], curSum = nums[0];
        for (int i = 1; i < nums.size(); i++) {
            curSum = max(nums[i], curSum + nums[i]);
            maxSum = max(maxSum, curSum);
        }
        return maxSum;
    }
};`,
            java: `class Solution {
    public int maxSubArray(int[] nums) {
        int maxSum = nums[0], curSum = nums[0];
        for (int i = 1; i < nums.length; i++) {
            curSum = Math.max(nums[i], curSum + nums[i]);
            maxSum = Math.max(maxSum, curSum);
        }
        return maxSum;
    }
}`,
            python: `class Solution:
    def maxSubArray(self, nums: list[int]) -> int:
        max_sum = cur_sum = nums[0]
        for n in nums[1:]:
            cur_sum = max(n, cur_sum + n)
            max_sum = max(max_sum, cur_sum)
        return max_sum`,
            javascript: `var maxSubArray = function(nums) {
    let maxSum = nums[0], curSum = nums[0];
    for (let i = 1; i < nums.length; i++) {
        curSum = Math.max(nums[i], curSum + nums[i]);
        maxSum = Math.max(maxSum, curSum);
    }
    return maxSum;
};`,
        },
    },

    /* ─── 5. Valid Parentheses ─── */
    {
        id: "stk-1",
        title: "5. Valid Parentheses",
        difficulty: "Easy",
        tags: ["Stack", "String"],
        description: `Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.

Example 1:
Input: s = "()"
Output: true

Example 2:
Input: s = "()[]{}"
Output: true

Example 3:
Input: s = "(]"
Output: false`,
        constraints: [
            "1 <= s.length <= 10^4",
            "s consists of parentheses only '()[]{}'.",
        ],
        testCases: [
            { id: 1, inputs: { s: '"()"' }, expected: "true" },
            { id: 2, inputs: { s: '"()[]{}"' }, expected: "true" },
            { id: 3, inputs: { s: '"(]"' }, expected: "false" },
        ],
        expectedOutputs: ["true", "true", "false"],
        codeTemplates: {
            cpp: `class Solution {
public:
    bool isValid(string s) {
        stack<char> st;
        for (char c : s) {
            if (c == '(' || c == '{' || c == '[') st.push(c);
            else {
                if (st.empty()) return false;
                char top = st.top(); st.pop();
                if ((c == ')' && top != '(') ||
                    (c == '}' && top != '{') ||
                    (c == ']' && top != '[')) return false;
            }
        }
        return st.empty();
    }
};`,
            java: `class Solution {
    public boolean isValid(String s) {
        Stack<Character> stack = new Stack<>();
        for (char c : s.toCharArray()) {
            if (c == '(' || c == '{' || c == '[') stack.push(c);
            else {
                if (stack.isEmpty()) return false;
                char top = stack.pop();
                if ((c == ')' && top != '(') ||
                    (c == '}' && top != '{') ||
                    (c == ']' && top != '[')) return false;
            }
        }
        return stack.isEmpty();
    }
}`,
            python: `class Solution:
    def isValid(self, s: str) -> bool:
        stack = []
        pairs = {')': '(', '}': '{', ']': '['}
        for c in s:
            if c in pairs:
                if not stack or stack[-1] != pairs[c]:
                    return False
                stack.pop()
            else:
                stack.append(c)
        return not stack`,
            javascript: `var isValid = function(s) {
    const stack = [];
    const pairs = { ')': '(', '}': '{', ']': '[' };
    for (const c of s) {
        if (pairs[c]) {
            if (!stack.length || stack[stack.length-1] !== pairs[c]) return false;
            stack.pop();
        } else {
            stack.push(c);
        }
    }
    return stack.length === 0;
};`,
        },
    },

    /* ─── 6. Reverse Linked List ─── */
    {
        id: "ll-1",
        title: "6. Reverse Linked List",
        difficulty: "Easy",
        tags: ["Linked List", "Recursion"],
        description: `Given the head of a singly linked list, reverse the list, and return the reversed list.

Example 1:
Input: head = [1,2,3,4,5]
Output: [5,4,3,2,1]

Example 2:
Input: head = [1,2]
Output: [2,1]`,
        constraints: [
            "The number of nodes in the list is [0, 5000].",
            "-5000 <= Node.val <= 5000",
        ],
        testCases: [
            { id: 1, inputs: { head: "[1,2,3,4,5]" }, expected: "[5,4,3,2,1]" },
            { id: 2, inputs: { head: "[1,2]" }, expected: "[2,1]" },
        ],
        expectedOutputs: ["[5,4,3,2,1]", "[2,1]"],
        codeTemplates: {
            cpp: `class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        ListNode* prev = nullptr;
        ListNode* curr = head;
        while (curr) {
            ListNode* next = curr->next;
            curr->next = prev;
            prev = curr;
            curr = next;
        }
        return prev;
    }
};`,
            java: `class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev = null, curr = head;
        while (curr != null) {
            ListNode next = curr.next;
            curr.next = prev;
            prev = curr;
            curr = next;
        }
        return prev;
    }
}`,
            python: `class Solution:
    def reverseList(self, head):
        prev, curr = None, head
        while curr:
            next_node = curr.next
            curr.next = prev
            prev = curr
            curr = next_node
        return prev`,
            javascript: `var reverseList = function(head) {
    let prev = null, curr = head;
    while (curr) {
        const next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
};`,
        },
    },

    /* ─── 7. Climbing Stairs ─── */
    {
        id: "dp-1",
        title: "7. Climbing Stairs",
        difficulty: "Easy",
        tags: ["Dynamic Programming", "Fibonacci", "Memoization"],
        description: `You are climbing a staircase. It takes n steps to reach the top.

Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?

Example 1:
Input: n = 2
Output: 2
Explanation: There are two ways: 1+1 and 2.

Example 2:
Input: n = 3
Output: 3
Explanation: There are three ways: 1+1+1, 1+2, and 2+1.`,
        constraints: [
            "1 <= n <= 45",
        ],
        testCases: [
            { id: 1, inputs: { n: "2" }, expected: "2" },
            { id: 2, inputs: { n: "3" }, expected: "3" },
            { id: 3, inputs: { n: "5" }, expected: "8" },
        ],
        expectedOutputs: ["2", "3", "8"],
        codeTemplates: {
            cpp: `class Solution {
public:
    int climbStairs(int n) {
        if (n <= 2) return n;
        int a = 1, b = 2;
        for (int i = 3; i <= n; i++) {
            int c = a + b;
            a = b;
            b = c;
        }
        return b;
    }
};`,
            java: `class Solution {
    public int climbStairs(int n) {
        if (n <= 2) return n;
        int a = 1, b = 2;
        for (int i = 3; i <= n; i++) {
            int c = a + b;
            a = b;
            b = c;
        }
        return b;
    }
}`,
            python: `class Solution:
    def climbStairs(self, n: int) -> int:
        if n <= 2:
            return n
        a, b = 1, 2
        for _ in range(3, n + 1):
            a, b = b, a + b
        return b`,
            javascript: `var climbStairs = function(n) {
    if (n <= 2) return n;
    let a = 1, b = 2;
    for (let i = 3; i <= n; i++) {
        [a, b] = [b, a + b];
    }
    return b;
};`,
        },
    },

    /* ─── 8. Number of Islands ─── */
    {
        id: "graph-1",
        title: "8. Number of Islands",
        difficulty: "Medium",
        tags: ["Graph", "DFS", "BFS", "Union Find"],
        description: `Given an m x n 2D binary grid grid which represents a map of '1's (land) and '0's (water), return the number of islands.

An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.

Example 1:
Input: grid = [
  ["1","1","1","1","0"],
  ["1","1","0","1","0"],
  ["1","1","0","0","0"],
  ["0","0","0","0","0"]
]
Output: 1

Example 2:
Input: grid = [
  ["1","1","0","0","0"],
  ["1","1","0","0","0"],
  ["0","0","1","0","0"],
  ["0","0","0","1","1"]
]
Output: 3`,
        constraints: [
            "m == grid.length",
            "n == grid[i].length",
            "1 <= m, n <= 300",
            "grid[i][j] is '0' or '1'.",
        ],
        testCases: [
            { id: 1, inputs: { grid: '[["1","1","0"],["0","1","0"],["0","0","1"]]' }, expected: "2" },
            { id: 2, inputs: { grid: '[["1","1","1"],["0","1","0"],["0","0","0"]]' }, expected: "1" },
        ],
        expectedOutputs: ["2", "1"],
        codeTemplates: {
            cpp: `class Solution {
public:
    void dfs(vector<vector<char>>& grid, int i, int j) {
        if (i < 0 || j < 0 || i >= grid.size() || j >= grid[0].size() || grid[i][j] == '0') return;
        grid[i][j] = '0';
        dfs(grid, i+1, j); dfs(grid, i-1, j);
        dfs(grid, i, j+1); dfs(grid, i, j-1);
    }
    int numIslands(vector<vector<char>>& grid) {
        int count = 0;
        for (int i = 0; i < grid.size(); i++)
            for (int j = 0; j < grid[0].size(); j++)
                if (grid[i][j] == '1') { dfs(grid, i, j); count++; }
        return count;
    }
};`,
            java: `class Solution {
    public int numIslands(char[][] grid) {
        int count = 0;
        for (int i = 0; i < grid.length; i++)
            for (int j = 0; j < grid[0].length; j++)
                if (grid[i][j] == '1') { dfs(grid, i, j); count++; }
        return count;
    }
    void dfs(char[][] grid, int i, int j) {
        if (i < 0 || j < 0 || i >= grid.length || j >= grid[0].length || grid[i][j] == '0') return;
        grid[i][j] = '0';
        dfs(grid, i+1, j); dfs(grid, i-1, j);
        dfs(grid, i, j+1); dfs(grid, i, j-1);
    }
}`,
            python: `class Solution:
    def numIslands(self, grid: list[list[str]]) -> int:
        def dfs(i, j):
            if i < 0 or j < 0 or i >= len(grid) or j >= len(grid[0]) or grid[i][j] == '0':
                return
            grid[i][j] = '0'
            dfs(i+1, j); dfs(i-1, j); dfs(i, j+1); dfs(i, j-1)
        count = 0
        for i in range(len(grid)):
            for j in range(len(grid[0])):
                if grid[i][j] == '1':
                    dfs(i, j)
                    count += 1
        return count`,
            javascript: `var numIslands = function(grid) {
    const dfs = (i, j) => {
        if (i < 0 || j < 0 || i >= grid.length || j >= grid[0].length || grid[i][j] === '0') return;
        grid[i][j] = '0';
        dfs(i+1, j); dfs(i-1, j); dfs(i, j+1); dfs(i, j-1);
    };
    let count = 0;
    for (let i = 0; i < grid.length; i++)
        for (let j = 0; j < grid[0].length; j++)
            if (grid[i][j] === '1') { dfs(i, j); count++; }
    return count;
};`,
        },
    },

    /* ─── 9. Coin Change ─── */
    {
        id: "dp-3",
        title: "9. Coin Change",
        difficulty: "Medium",
        tags: ["Dynamic Programming", "BFS"],
        description: `You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money.

Return the fewest number of coins that you need to make up that amount. If that amount cannot be made up by any combination of the coins, return -1.

Example 1:
Input: coins = [1,2,5], amount = 11
Output: 3
Explanation: 11 = 5 + 5 + 1

Example 2:
Input: coins = [2], amount = 3
Output: -1`,
        constraints: [
            "1 <= coins.length <= 12",
            "1 <= coins[i] <= 2^31 - 1",
            "0 <= amount <= 10^4",
        ],
        testCases: [
            { id: 1, inputs: { coins: "[1,2,5]", amount: "11" }, expected: "3" },
            { id: 2, inputs: { coins: "[2]", amount: "3" }, expected: "-1" },
            { id: 3, inputs: { coins: "[1]", amount: "0" }, expected: "0" },
        ],
        expectedOutputs: ["3", "-1", "0"],
        codeTemplates: {
            cpp: `class Solution {
public:
    int coinChange(vector<int>& coins, int amount) {
        vector<int> dp(amount + 1, amount + 1);
        dp[0] = 0;
        for (int i = 1; i <= amount; i++)
            for (int c : coins)
                if (c <= i) dp[i] = min(dp[i], dp[i - c] + 1);
        return dp[amount] > amount ? -1 : dp[amount];
    }
};`,
            java: `class Solution {
    public int coinChange(int[] coins, int amount) {
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);
        dp[0] = 0;
        for (int i = 1; i <= amount; i++)
            for (int c : coins)
                if (c <= i) dp[i] = Math.min(dp[i], dp[i - c] + 1);
        return dp[amount] > amount ? -1 : dp[amount];
    }
}`,
            python: `class Solution:
    def coinChange(self, coins: list[int], amount: int) -> int:
        dp = [float('inf')] * (amount + 1)
        dp[0] = 0
        for i in range(1, amount + 1):
            for c in coins:
                if c <= i:
                    dp[i] = min(dp[i], dp[i - c] + 1)
        return dp[amount] if dp[amount] != float('inf') else -1`,
            javascript: `var coinChange = function(coins, amount) {
    const dp = new Array(amount + 1).fill(amount + 1);
    dp[0] = 0;
    for (let i = 1; i <= amount; i++)
        for (const c of coins)
            if (c <= i) dp[i] = Math.min(dp[i], dp[i - c] + 1);
    return dp[amount] > amount ? -1 : dp[amount];
};`,
        },
    },

    /* ─── 10. N-Queens ─── */
    {
        id: "rec-3",
        title: "10. N-Queens",
        difficulty: "Hard",
        tags: ["Backtracking", "Recursion"],
        description: `The n-queens puzzle is the problem of placing n queens on an n x n chessboard such that no two queens attack each other.

Given an integer n, return all distinct solutions to the n-queens puzzle.

Each solution contains a distinct board configuration of the n-queens' placement, where 'Q' and '.' indicate a queen and an empty space.

Example 1:
Input: n = 4
Output: [[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]

Example 2:
Input: n = 1
Output: [["Q"]]`,
        constraints: [
            "1 <= n <= 9",
        ],
        testCases: [
            { id: 1, inputs: { n: "4" }, expected: "2" },
            { id: 2, inputs: { n: "1" }, expected: "1" },
        ],
        expectedOutputs: ["2", "1"],
        codeTemplates: {
            cpp: `class Solution {
public:
    vector<vector<string>> solveNQueens(int n) {
        vector<vector<string>> res;
        vector<string> board(n, string(n, '.'));
        solve(res, board, 0, n);
        return res;
    }
    void solve(vector<vector<string>>& res, vector<string>& board, int row, int n) {
        if (row == n) { res.push_back(board); return; }
        for (int col = 0; col < n; col++) {
            if (isValid(board, row, col, n)) {
                board[row][col] = 'Q';
                solve(res, board, row + 1, n);
                board[row][col] = '.';
            }
        }
    }
    bool isValid(vector<string>& board, int row, int col, int n) {
        for (int i = 0; i < row; i++) if (board[i][col] == 'Q') return false;
        for (int i = row-1, j = col-1; i >= 0 && j >= 0; i--, j--) if (board[i][j] == 'Q') return false;
        for (int i = row-1, j = col+1; i >= 0 && j < n; i--, j++) if (board[i][j] == 'Q') return false;
        return true;
    }
};`,
            java: `class Solution {
    public List<List<String>> solveNQueens(int n) {
        // Backtracking solution
        List<List<String>> res = new ArrayList<>();
        char[][] board = new char[n][n];
        for (char[] row : board) Arrays.fill(row, '.');
        solve(res, board, 0, n);
        return res;
    }
    // Add helper methods here
}`,
            python: `class Solution:
    def solveNQueens(self, n: int) -> list[list[str]]:
        res = []
        board = [['.' ] * n for _ in range(n)]
        cols = set()
        diag1 = set()
        diag2 = set()
        
        def backtrack(row):
            if row == n:
                res.append([''.join(r) for r in board])
                return
            for col in range(n):
                if col in cols or (row-col) in diag1 or (row+col) in diag2:
                    continue
                board[row][col] = 'Q'
                cols.add(col); diag1.add(row-col); diag2.add(row+col)
                backtrack(row + 1)
                board[row][col] = '.'
                cols.remove(col); diag1.remove(row-col); diag2.remove(row+col)
        
        backtrack(0)
        return res`,
            javascript: `var solveNQueens = function(n) {
    const res = [];
    const board = Array.from({length: n}, () => '.'.repeat(n));
    const cols = new Set(), d1 = new Set(), d2 = new Set();
    const solve = (row) => {
        if (row === n) { res.push([...board]); return; }
        for (let col = 0; col < n; col++) {
            if (cols.has(col) || d1.has(row-col) || d2.has(row+col)) continue;
            board[row] = board[row].substring(0,col)+'Q'+board[row].substring(col+1);
            cols.add(col); d1.add(row-col); d2.add(row+col);
            solve(row + 1);
            board[row] = board[row].substring(0,col)+'.'+board[row].substring(col+1);
            cols.delete(col); d1.delete(row-col); d2.delete(row+col);
        }
    };
    solve(0);
    return res;
};`,
        },
    },
];

/**
 * Look up a problem by its ID.
 */
export function getProblemById(id: string): DSAProblemDetail | undefined {
    return DSA_PROBLEM_DETAILS.find((p) => p.id === id);
}

/**
 * Get a generic placeholder problem for questions without full playground data.
 */
export function getPlaceholderProblem(id: string, name: string, difficulty: string, tags: string[], description: string): DSAProblemDetail {
    const diff = difficulty.charAt(0).toUpperCase() + difficulty.slice(1) as "Easy" | "Medium" | "Hard";
    return {
        id,
        title: name,
        difficulty: diff,
        tags,
        description: description + "\n\n(Full playground data coming soon — try writing your own solution!)",
        constraints: ["See the problem link for full constraints."],
        testCases: [
            { id: 1, inputs: { input: "See problem statement" }, expected: "See problem statement" },
        ],
        expectedOutputs: ["See problem statement"],
        codeTemplates: {
            cpp: `// Write your C++ solution here\n#include <iostream>\nusing namespace std;\n\nint main() {\n    // Your code here\n    return 0;\n}`,
            java: `// Write your Java solution here\npublic class Main {\n    public static void main(String[] args) {\n        // Your code here\n    }\n}`,
            python: `# Write your Python solution here\n\ndef solve():\n    pass\n\nsolve()`,
            javascript: `// Write your JavaScript solution here\n\nfunction solve() {\n    // Your code here\n}\n\nsolve();`,
        },
    };
}
