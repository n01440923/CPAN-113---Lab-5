// Import from string module
import { toUpperCase } from './stringModule.js';

// Add two numbers
export function add(a, b) {
    return a + b;
}

// Subtract two numbers
export function subtract(a, b) {
    return a - b;
}

// Multiply two numbers (default export)
export default function multiply(a, b) {
    return a * b;
}

// Add two numbers and log result in uppercase
export function addAndLogUpper(a, b) {
    const result = add(a, b);
    console.log(toUpperCase(result.toString()));
}
