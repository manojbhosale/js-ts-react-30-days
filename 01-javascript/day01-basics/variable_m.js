//declare variables
let name = "Alice";
const pi = 3.14;
let age = 30;
const isStudent = false;

//log type of each
console.log(typeof name);
console.log(typeof pi);
console.log(typeof age);
console.log(typeof isStudent);

// simple calculator functions
function add(a,b){
    return a + b;
}

function substract(a, b){
    return a - b
}


function multiply(a, b){
    return a * b;
}

function divide(a, b){
    if(b !== 0){
        return a / b;
    }else{
        return "Can not divide by zero";
    }
}

// example use
console.log(add(5, 3));
console.log(substract(5, 3));
console.log(multiply(5, 3));
console.log(divide(5, 3));
console.log(divide(5, 0));

