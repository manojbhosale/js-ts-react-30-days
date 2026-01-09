// function to compute grade

function computeGrade(score){
    if(isNaN(score) || typeof score != 'number'){
        throw new TypeError("SCore is not a number!");
    }

    if(score < 0 || score > 100){
        throw new RangeError("Score must be between 0 and 100");
    }

    if(score > 90) return 'A';
    if(score > 80) return 'B';
    if(score > 70) return 'C';
    if(score > 60) return 'D';
    return 'F';
}

// Sample students
const students = [
    { name: 'Alice', score: 95 },
    { name: 'Bob', score: 82 },
    { name: 'Charlie', score: 67 },
    { name: 'Diana', score: 59 },
    { name: 'Eve', score: 73 }
];

// Grade calculator results
students.forEach(({name, score})=>{
    try{
        const grade = computeGrade(score);
        console.log(`${name}: ${score} -> ${grade}`);
    } catch (err){
        console.log(`${name}: Erro computing grade - ${err.message}`)
    }
});


// safe conpute

function safeComputeGrade(score){
    try{
        return computeGrade(score);
    } catch (err){
        if (err instanceof TypeError){
            return 'Invalid input - grade unknown'
        }
        throw new Error(`Unexpected error computing grade: ${err.message}`)
    }
}

console.log('Safe compute grade:', safeComputeGrade('X'))
console.log('Safe compute grade:', safeComputeGrade(150))
