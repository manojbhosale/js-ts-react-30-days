// conditions.js - Control flow examples: grade calculator, optional chaining, try/catch

// =====================================================
// 1. Grade Calculator
// =====================================================
// computeGrade: converts numeric score (0-100) to letter grade
function computeGrade(score) {
    if (typeof score !== 'number' || isNaN(score)) {
        throw new TypeError('Score must be a number');
    }
    if (score < 0 || score > 100) {
        throw new RangeError('Score must be between 0 and 100');
    }

    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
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

console.log('\nGrade Calculator Results:');
students.forEach(({ name, score }) => {
    try {
        const grade = computeGrade(score);
        console.log(`${name}: ${score} -> ${grade}`);
    } catch (err) {
        console.log(`${name}: Error computing grade - ${err.message}`);
    }
});

// =====================================================
// 2. Optional Chaining Example
// =====================================================
// Optional chaining lets you safely access nested properties that may not exist
const schoolA = {
    name: 'Central High',
    principal: { name: 'Mr. Adams' },
    classes: [ { name: 'Math', teacher: { name: 'Ms. Lee' } } ]
};

const schoolB = {
    name: 'Remote School'
    // no classes or principal defined
};

console.log('\nOptional Chaining Examples:');
// Safe access (existing path)
console.log('schoolA first teacher:', schoolA?.classes?.[0]?.teacher?.name);
// Missing path returns undefined instead of throwing
console.log('schoolB first teacher:', schoolB?.classes?.[0]?.teacher?.name);

// Use with nullish coalescing to provide defaults
const teacherName = schoolB?.classes?.[0]?.teacher?.name ?? 'TBD';
console.log('teacherName with default:', teacherName);

// =====================================================
// 3. Error Handling using try/catch
// =====================================================
console.log('\nError Handling Examples:');
// Example A: JSON parsing with try/catch
const goodJson = '{ "id": 1, "name": "Valid" }';
const badJson = '{ id: 1, name: Invalid }'; // invalid JSON

try {
    const parsed = JSON.parse(goodJson);
    console.log('Parsed good JSON:', parsed);
} catch (err) {
    console.log('Failed to parse goodJson:', err.message);
}

try {
    const parsed = JSON.parse(badJson);
    console.log('Parsed bad JSON:', parsed);
} catch (err) {
    console.log('Failed to parse badJson (caught):', err.message);
}

// Example B: Calling computeGrade with invalid input and catching errors
try {
    computeGrade('not-a-number');
} catch (err) {
    console.log('computeGrade error (type):', err.name + ':', err.message);
}

try {
    computeGrade(120);
} catch (err) {
    console.log('computeGrade error (range):', err.name + ':', err.message);
}

// Example C: Custom error handling and rethrowing
function safeComputeGrade(score) {
    try {
        return computeGrade(score);
    } catch (err) {
        // Add context and rethrow if it's unexpected
        if (err instanceof TypeError) {
            return 'Invalid input - grade unknown';
        }
        throw new Error(`Unexpected error computing grade: ${err.message}`);
    }
}

console.log('\nUsing safeComputeGrade:');
console.log('safeComputeGrade("x") =>', safeComputeGrade('x'));
try {
    console.log('safeComputeGrade(150) =>', safeComputeGrade(150));
} catch (err) {
    console.log('Caught rethrown error:', err.message);
}

// End of examples
console.log('\nConditions examples complete.');
