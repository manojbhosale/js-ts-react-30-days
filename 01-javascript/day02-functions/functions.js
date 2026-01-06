// functions.js - Demonstrating JavaScript functions concepts

// =====================================================
// 1. Normal Functions vs Arrow Functions
// =====================================================

// Normal function declaration
// - Uses the 'function' keyword
// - Has its own 'this' context
// - Can be hoisted (called before declaration)
// - More verbose syntax
function greet(name) {
    return `Hello, ${name}!`;
}

console.log(greet('Alice')); // Output: Hello, Alice!

// Arrow function (ES6+)
// - Concise syntax using '=>'
// - Inherits 'this' from the surrounding scope (lexical this)
// - Cannot be hoisted
// - Implicit return for single expressions
const greetArrow = (name) => `Hello, ${name}!`;

console.log(greetArrow('Bob')); // Output: Hello, Bob!

// Key differences:
// - 'this' binding: Normal functions have dynamic 'this', arrow functions have lexical 'this'
// - Hoisting: Normal functions can be called before declaration, arrow functions cannot
// - Constructor: Normal functions can be used as constructors, arrow functions cannot
// - Arguments object: Available in normal functions, not in arrow functions

// Example showing 'this' difference
const person = {
    name: 'Charlie',
    // Normal function - 'this' refers to the object
    sayName: function() {
        console.log(this.name);
    },
    // Arrow function - 'this' refers to the global scope (or undefined in strict mode)
    sayNameArrow: () => {
        console.log(this.name);
    }
};

person.sayName(); // Output: Charlie
person.sayNameArrow(); // Output: undefined (or error in strict mode)

// =====================================================
// 2. Functions Returning Objects
// =====================================================

// Function returning an object using normal function
function createUser(name, age, email) {
    return {
        name: name,
        age: age,
        email: email,
        // Method in the returned object
        introduce: function() {
            return `Hi, I'm ${this.name}, ${this.age} years old.`;
        }
    };
}

const user1 = createUser('David', 28, 'david@example.com');
console.log(user1); // Output: { name: 'David', age: 28, email: 'david@example.com', introduce: [Function] }
console.log(user1.introduce()); // Output: Hi, I'm David, 28 years old.

// Arrow function returning an object
// Note: Must wrap object in parentheses to distinguish from function body
const createUserArrow = (name, age, email) => ({
    name,
    age,
    email,
    introduce: () => `Hi, I'm ${name}, ${age} years old.` // Arrow function in method
});

const user2 = createUserArrow('Eva', 32, 'eva@example.com');
console.log(user2.introduce()); // Output: Hi, I'm Eva, 32 years old.

// Explanation:
// - Functions can return any type, including objects
// - When returning objects from arrow functions, use parentheses around the object
// - The returned object can contain properties and methods
// - Methods in returned objects follow normal 'this' rules

// =====================================================
// 3. Scope and Hoisting
// =====================================================

// Variable Scope Examples
let globalVariable = 'I am global'; // Global scope

function outerFunction() {
    let outerVariable = 'I am outer'; // Function scope
    
    function innerFunction() {
        let innerVariable = 'I am inner'; // Function scope
        console.log('Inner function:');
        console.log(globalVariable); // Accessible (global scope)
        console.log(outerVariable); // Accessible (closure - outer function scope)
        console.log(innerVariable); // Accessible (own scope)
    }
    
    innerFunction();
    
    // console.log(innerVariable); // ReferenceError: innerVariable is not defined
    console.log('Outer function:');
    console.log(globalVariable); // Accessible
    console.log(outerVariable); // Accessible
}

outerFunction();

// Block scope with let/const (ES6+)
if (true) {
    let blockVariable = 'I am block scoped';
    console.log(blockVariable); // Accessible within block
}
// console.log(blockVariable); // ReferenceError: blockVariable is not defined

// Hoisting Examples
// Variable hoisting with 'var'
console.log('Hoisted var:', hoistedVar); // Output: undefined (declaration hoisted, not initialization)
var hoistedVar = 'I am hoisted with var';

// Function declaration hoisting
hoistedFunction(); // Output: I am a hoisted function!

function hoistedFunction() {
    console.log('I am a hoisted function!');
}

// Function expression hoisting (not hoisted)
try {
    hoistedExpression(); // ReferenceError: Cannot access 'hoistedExpression' before initialization
} catch (error) {
    console.log('Error:', error.message);
}

const hoistedExpression = function() {
    console.log('I am a function expression');
};

// let/const hoisting (Temporal Dead Zone)
try {
    console.log(temporalVar); // ReferenceError: Cannot access 'temporalVar' before initialization
} catch (error) {
    console.log('Temporal Dead Zone error:', error.message);
}
let temporalVar = 'I am in temporal dead zone';

// Explanation:
// - Scope: Determines where variables and functions are accessible
//   - Global scope: Accessible everywhere
//   - Function scope: Accessible within the function
//   - Block scope: Accessible within the block (let/const)
// - Hoisting: JavaScript moves declarations to the top of their scope
//   - Function declarations: Fully hoisted
//   - var declarations: Hoisted but initialized to undefined
//   - let/const: Hoisted but in "Temporal Dead Zone" until declaration
//   - Function expressions/arrow functions: Not hoisted
// - Closure: Inner functions remember their outer scope even after outer function returns

// =====================================================
// 4. Closures
// =====================================================

// Closure Example 1: Counter
// A closure allows an inner function to access variables from its outer function
// even after the outer function has finished executing
function createCounter() {
    let count = 0; // This variable is "private" to the closure
    
    return function() {
        count++; // Inner function can access and modify the outer variable
        return count;
    };
}

const counter = createCounter(); // counter is now the inner function with access to 'count'
console.log(counter()); // Output: 1
console.log(counter()); // Output: 2
console.log(counter()); // Output: 3

// Each call to counter() increments the same 'count' variable
// The 'count' variable persists between calls because of the closure

// Closure Example 2: Private Variables
function createBankAccount(initialBalance) {
    let balance = initialBalance; // Private variable
    
    return {
        deposit: function(amount) {
            balance += amount;
            return balance;
        },
        withdraw: function(amount) {
            if (amount > balance) {
                return 'Insufficient funds';
            }
            balance -= amount;
            return balance;
        },
        getBalance: function() {
            return balance;
        }
    };
}

const myAccount = createBankAccount(1000);
console.log(myAccount.getBalance()); // Output: 1000
console.log(myAccount.deposit(500)); // Output: 1500
console.log(myAccount.withdraw(200)); // Output: 1300
console.log(myAccount.withdraw(2000)); // Output: Insufficient funds

// The 'balance' variable is not accessible directly from outside
// console.log(myAccount.balance); // undefined - it's private!

// Closure Example 3: Function Factory
function multiplier(factor) {
    return function(number) {
        return number * factor;
    };
}

const double = multiplier(2);
const triple = multiplier(3);

console.log(double(5)); // Output: 10
console.log(triple(5)); // Output: 15

// Each closure remembers its own 'factor' value

// Explanation:
// - A closure is created when a function is defined inside another function
// - The inner function has access to the outer function's variables
// - Even after the outer function returns, the inner function retains access to those variables
// - This creates "private" variables that can't be accessed from outside
// - Closures are fundamental to concepts like data privacy and function factories
// - They allow for stateful functions and encapsulation in JavaScript