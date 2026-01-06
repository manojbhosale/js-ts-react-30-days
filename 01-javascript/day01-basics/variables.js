// Declare variables using let and const
let name = "Alice";
const pi = 3.14159;
let age = 30;
const isStudent = false;

// Log type of each
console.log(typeof name); // string
console.log(typeof pi); // number
console.log(typeof age); // number
console.log(typeof isStudent); // boolean

// Simple calculator functions
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b !== 0) {
        return a / b;
    } else {
        return "Cannot divide by zero";
    }
}

// Example usage
console.log(add(5, 3)); // 8
console.log(subtract(10, 4)); // 6
console.log(multiply(2, 6)); // 12
console.log(divide(15, 3)); // 5