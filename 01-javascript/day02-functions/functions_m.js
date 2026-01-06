// Normal function
console.log(greet('manoj'));


function greet(name){
    return `Hello, ${name}!`;
}

// Arrow function

const greetArrow = (name) => `Hello, ${name}!`

console.log(greetArrow('bhosale'))

// "this" difference
const person = {
    name: "Charlie",
    sayName: function(){
        console.log(this.name)
    },
    sayArrowName: () => {
        console.log(this.name)
    }
};

person.sayName();
person.sayArrowName();

// Return object using normal function

function createUser(name, age, email){
    return {
        name: name,
        age: age,
        email: email,
        introduce: function(){
            return `Hi I am ${name}, ${age} years old!`
        }
    };
}

const user1 = createUser("Manoj",35,"manoj.bhosale31@gmail.com");
console.log(user1);
console.log(user1.introduce());

const createUserArrow = (name, age, email) => ({
    name,
    age,
    email,
    introduce: () => `Hi I am ${name}, ${age} years old!`
});

const user2 = createUserArrow('Eva', 32, 'eva@example.com')
console.log(user2.introduce())


// variable scope examples
let globalVariable = 'I am global';

function outerFunction(){
    let outerVariable = 'I am outer';
    function innerFunction(){
        let innerVariable = 'I am inner';
        console.log('Inner function:');
        console.log(globalVariable);
        console.log(outerVariable);
        console.log(innerVariable);

    }
    innerFunction();

    console.log('Outer function:')
    console.log(outerVariable);
    console.log(globalVariable);
}

outerFunction();

// block level scope
if(true){
    let blockLevel = 'I am block speed';
    console.log(blockLevel);
}

//console.log(blockLevel)

console.log('Hoisted var:', hoistedVar); // declaration hoisted not initialization

var hoistedVar = 'I am hoisted with var'

function hoistedFunction(){
    console.log('I am a hoisted function!')
}


// Function expression hoisting (not hoisted)

try{
    hoistedExpression();
}catch(error){
    console.log('Error:', error.message)
}

const hoistedExpression = function(){
    console.log('I am function expression!')
}

// let/const hoisting
try{
    console.log(temporalVar);
}catch(error){
    console.log('Temporal dead zone error!', error.message);
}

let temporalVar = 'I am in temporal dead zone'


// Closure example

function createCounter(){
    let count = 0;
    return function(){
        count++;
        return count;
    };
}

const counter = createCounter();

console.log(counter());
console.log(counter());
console.log(counter());

function createBankAccount(deposit){
    let initialBalance = deposit;

    return {
        creditMoney: (amount) =>{
            initialBalance += amount;
        },
        debitMoney: (amount) => {
            if(amount <= initialBalance){
                initialBalance -= amount;
            }
        },
        showBalance: () =>{
            //console.log(`Balance is ${initialBalance}`)
            return initialBalance
        }
    }
}

const bankAcc = createBankAccount(1000);

bankAcc.creditMoney(500);

console.log(bankAcc.debitMoney(100));
console.log(bankAcc.showBalance());