//A. part 1
// Q1

/*
var str = '123'
var num = Number(str)
console.log('result is: ',num + 7);
*/

// Q2

/*
var num = 0.5
if (num == !false){
    console.log(num);
}
else{
    console.log("Invalid");
}
*/

// Q3

/*
let result = ''
for (let i = 1; i <= 10; i++) {
if (i % 2 === 0){
    continue;
}
 result += i;
    if (i < 9) {
        result += ', ';
    }
}
console.log(result);
*/

// Q4

/*
const nums = [1, 2, 3, 4, 5];
const evenNums = nums.filter(function(num) {
    return num % 2 === 0;
});
console.log(evenNums);
*/

// Q5

/*
var arr1 =[1,2,3,4]
var arr2 =[5,6,7,8]

var array3 = arr1.concat(arr2)
console.log(array3);
*/

// Q6

/*
var days = 3;

switch (days) {
    case 1:
        console.log('sunday');
        break;
    case 2:
        console.log('monday');
        break;
    case 3:
        console.log('tuseday');
        break;
    case 4:
        console.log('wednesday');
        break;
    case 5:
        console.log('thursday');
        break;
    case 6:
        console.log('friday');
        break;
    case 7:
        console.log('saturday');
        break;
}
        */

// Q7

/*
const lengths = ["a", "ab", "abc"].map(str => str.length);
console.log(lengths);
*/

//Q8

/*
function checkDivisibility(number) {
    const divisibleBy3 = number % 3 === 0;
    const divisibleBy5 = number % 5 === 0;

    if (divisibleBy3 && divisibleBy5) {
        return "Divisible by both";
    } else {
        return "Not divisible by both";
    }
}
console.log(checkDivisibility(90));
*/

// Q9

/*
const square = (num) => num * num;
console.log(square(5)); */

// Q10

/*
const formatPerson = ({name = 'Unknown', age = 0}) => `${name} is ${age} years old`;

console.log(formatPerson({name: 'Alice', age: 30}));
*/

//Q11

/*
const sum = (...numbers) => {
    let total = 0;
    for (let num of numbers) {
        total += num;
    }
    return total;
};
console.log(sum(1, 2, 3, 4, 5));
*/

//Q12

/*
const delayedSuccess = () => {
    return Promise.resolve().then(() => {
        return new Promise((resolve) => {
            setTimeout(() => resolve("Success"), 3000);
        });
    });
};

delayedSuccess().then(message => console.log(message));
*/

// Q13

/*
const findLargest = (numbers) => Math.max(...numbers);
console.log(findLargest([1, 3, 7, 2, 4]));
*/

//Q14

/*
const getObjectKeys = (obj) => Object.keys(obj);
console.log(getObjectKeys({name: "John", age: 30}));
*/

// Q15

/*
const splitIntoWords = (str) => str.split(' ');
console.log(splitIntoWords("The quick brown fox"));
*/

//B. part 2

// Q1

/*
forEach: Functional style, array-specific, no flow control
-
for...of: Imperative style, works with any iterable, full flow control
*/

// Q2

/* Hoisting
Hoisting is JavaScript's behavior of moving declarations (variables and functions) to the top of their scope during the compilation phase, before code execution. [example (var)] */

/*Temporal Dead Zone (TDZ)

The Temporal Dead Zone is the period between entering a scope and the actual declaration of a let or const variable, where the variable exists but cannot be accessed. */

// Q3
/* 
== (Abstract Equality)
Compares only value after type conversion

Performs type coercion before comparison

Can lead to unexpected results*/

/*
=== (Strict Equality)
Compares both value AND type

No type conversion performed

More predictable and safer

*/

//Q4

/*try-catch alone doesn't work with promises - use .catch() or async/await

Always handle async errors to prevent unhandled promise rejections

Use async/await with try-catch for cleaner, more readable error handling

Implement graceful fallbacks for better user experience

Clean up resources in finally blocks

Centralize error handling in complex async workflows

Proper async error handling is crucial for building robust, production-ready JavaScript applications. */

// Q5

/*Type Conversion: You explicitly convert types using functions like String(), Number(), Boolean()

Type Coercion: JavaScript automatically converts types in operations like ==, +, mathematical operators

Prefer explicit conversion for clarity and predictability

Use === to avoid unintended coercion in comparisons

Understand falsy values to avoid surprises in logical operations*/

