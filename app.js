// Import from math module
import multiply, { add, subtract, addAndLogUpper } from './mathModule.js';

// Import from string module
import { toUpperCase, toLowerCase } from './stringModule.js';

// Import from array module
import { findMax, reverseArray } from './arrayModule.js';


// ----- Math tests -----
console.log("Add:", add(5, 3));
console.log("Subtract:", subtract(10, 4));
console.log("Multiply:", multiply(4, 5));


// ----- String tests -----
console.log("Uppercase:", toUpperCase("hello"));
console.log("Lowercase:", toLowerCase("HELLO"));


// ----- Array tests -----
console.log("Max number:", findMax([1, 2, 3, 4, 5]));
console.log("Reversed array:", reverseArray([1, 2, 3]));

addAndLogUpper(10, 20);

// ----- Final Challenge -----
// Step 1: find the max number in an array
let maxNumber = findMax([3, 7, 2, 9]);

// Step 2: multiply the max number
let multipliedNumber = multiply(maxNumber, 2);

// Step 3: convert result to string and uppercase
let finalResult = toUpperCase(multipliedNumber.toString());

// Step 4: log the final result
console.log("Final Challenge Result:", finalResult);
