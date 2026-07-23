/**
 * Returns the second largest distinct value in an array.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */

function secondLargest(numbers) {

    if (!Array.isArray(numbers) || numbers.length < 2) {
        return null;
    }

    let largest = -Infinity;
    let secondLargest = -Infinity;

    for (let number of numbers) {

        if (number > largest) {
            secondLargest = largest;
            largest = number;
        }

        else if (number > secondLargest && number !== largest) {
            secondLargest = number;
        }

    }

    if (secondLargest === -Infinity) {
        return null;
    }

    return secondLargest;

}

// Test Cases
console.log(secondLargest([50, 10, 30]));     // 30
console.log(secondLargest([5, 5, 4]));        // 4
console.log(secondLargest([7, 7]));           // null
console.log(secondLargest([5, 5, 5]));        // null
console.log(secondLargest([10, 20, 30, 40])); // 30
console.log(secondLargest([-5, -10, -2]));    // -5