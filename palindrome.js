/** 
 * Task 2: Palindrome (Two Versions)
 * Time Complexity:
 * Version 1: O(n)
 * Version 2: O(n)
 *
 * Space Complexity:
 * Version 1: O(n)
 * Version 2: O(1)
 */

// -------------------------------
// Helper Function
// -------------------------------
function cleanText(text) {
    return text.toLowerCase().replace(/[^a-z0-9]/g, "");
}

// ============================================
// Version 1: Reverse and Compare
// ============================================
function isPalindromeReverse(word) {

    const cleaned = cleanText(word);

    const reversed = cleaned.split("").reverse().join("");

    return cleaned === reversed;

}

// ============================================
// Version 2: Two Pointers
// ============================================
function isPalindromeTwoPointers(word) {

    const cleaned = cleanText(word);

    let left = 0;
    let right = cleaned.length - 1;

    while (left < right) {

        if (cleaned[left] !== cleaned[right]) {
            return false;
        }

        left++;
        right--;

    }

    return true;

}

// -------------------------------
// Test Cases
// -------------------------------

console.log(isPalindromeReverse("Race car"));      // true
console.log(isPalindromeReverse("level"));         // true
console.log(isPalindromeReverse("hello"));         // false
console.log(isPalindromeReverse("Madam"));         // true

console.log("-----------------------");

console.log(isPalindromeTwoPointers("Race car"));  // true
console.log(isPalindromeTwoPointers("level"));     // true
console.log(isPalindromeTwoPointers("hello"));     // false
console.log(isPalindromeTwoPointers("Madam"));     // true