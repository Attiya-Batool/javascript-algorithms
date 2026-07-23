# JavaScript Algorithms 

## Description

This project contains three JavaScript algorithms:

1. Second Largest Number
2. Palindrome Checker
3. Configurable FizzBuzz

Each algorithm is written using simple JavaScript and includes test cases.

---

## Files

### secondLargest.js

Finds the second largest **distinct** number in an array.

**Time Complexity:** O(n)

**Space Complexity:** O(1)

### palindrome.js

Contains two palindrome checking methods.

#### Version 1 – Reverse & Compare

Creates a reversed copy of the string and compares it with the original.

- Time Complexity: O(n)
- Space Complexity: O(n)

#### Version 2 – Two Pointers

Uses two pointers to compare characters from both ends.

- Time Complexity: O(n)
- Space Complexity: O(1)

The Two Pointer method uses less memory because it does not create another string.

### configurableFizzBuzz.js

Prints words based on configurable divisibility rules.

Example:

- 3 → Fizz
- 5 → Buzz

Rules can easily be changed by modifying the rules array.

**Time Complexity:** O(n × m)

- n = numbers from 1 to limit
- m = number of rules

**Space Complexity:** O(1)

---

## How to Run

Open a terminal inside this folder and run:

```bash
node secondLargest.js
node palindrome.js
node configurableFizzBuzz.js
```

---

