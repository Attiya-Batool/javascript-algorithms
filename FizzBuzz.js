/** 
 * Time Complexity: O(n × m)
 * n = numbers from 1 to limit
 * m = number of rules
 *
 * Space Complexity: O(1)
 */

function configurableFizzBuzz(limit, rules) {

    for (let i = 1; i <= limit; i++) {

        let output = "";

        for (const rule of rules) {

            if (i % rule.divisor === 0) {
                output += rule.word;
            }

        }

        console.log(output || i);

    }

}

// -----------------------------------
// Example Rules
// -----------------------------------

const rules = [
    { divisor: 3, word: "Fizz" },
    { divisor: 5, word: "Buzz" }
];

// -----------------------------------
// Test
// -----------------------------------

configurableFizzBuzz(15, rules);