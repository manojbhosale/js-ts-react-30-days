// dataTransform.js - Demonstrating JavaScript data transformation concepts

// =====================================================
// 1. User Object with Nested Properties
// =====================================================

// Creating a user object with nested properties
const user = {
    id: 1,
    name: 'Alice Johnson',
    email: 'alice.johnson@example.com',
    age: 28,
    address: {
        street: '123 Main St',
        city: 'New York',
        zipCode: '10001',
        coordinates: {
            latitude: 40.7128,
            longitude: -74.0060
        }
    },
    preferences: {
        theme: 'dark',
        notifications: {
            email: true,
            sms: false,
            push: true
        },
        languages: ['English', 'Spanish']
    },
    orders: [
        { id: 101, product: 'Laptop', price: 1200, date: '2024-01-15' },
        { id: 102, product: 'Mouse', price: 25, date: '2024-01-20' },
        { id: 103, product: 'Keyboard', price: 75, date: '2024-01-25' }
    ]
};

console.log('User object:', user);

// Accessing nested properties
console.log('User name:', user.name);
console.log('User city:', user.address.city);
console.log('User latitude:', user.address.coordinates.latitude);
console.log('User email notifications:', user.preferences.notifications.email);

// =====================================================
// 2. Using map(), filter(), and reduce()
// =====================================================

// Sample data: Array of users
const users = [
    { id: 1, name: 'Alice', age: 25, city: 'New York', salary: 50000 },
    { id: 2, name: 'Bob', age: 30, city: 'Los Angeles', salary: 60000 },
    { id: 3, name: 'Charlie', age: 35, city: 'Chicago', salary: 70000 },
    { id: 4, name: 'Diana', age: 28, city: 'New York', salary: 55000 },
    { id: 5, name: 'Eve', age: 32, city: 'San Francisco', salary: 80000 }
];

// map(): Transform each element in the array
// Extract just names and ages
const userNamesAndAges = users.map(user => ({
    name: user.name,
    age: user.age
}));

console.log('Mapped names and ages:', userNamesAndAges);

// Calculate salary with 10% bonus
const usersWithBonus = users.map(user => ({
    ...user,
    salary: user.salary * 1.1
}));

console.log('Users with 10% bonus:', usersWithBonus);

// filter(): Select elements that match a condition
// Get users older than 30
const usersOver30 = users.filter(user => user.age > 30);
console.log('Users over 30:', usersOver30);

// Get users from New York
const newYorkUsers = users.filter(user => user.city === 'New York');
console.log('New York users:', newYorkUsers);

// Get users with salary over 60000
const highEarners = users.filter(user => user.salary > 60000);
console.log('High earners:', highEarners);

// reduce(): Accumulate values into a single result
// Calculate total salary
const totalSalary = users.reduce((sum, user) => sum + user.salary, 0);
console.log('Total salary:', totalSalary);

// Calculate average age
const averageAge = users.reduce((sum, user, index, array) => {
    sum += user.age;
    return index === array.length - 1 ? sum / array.length : sum;
}, 0);
console.log('Average age:', averageAge);

// Group users by city
const usersByCity = users.reduce((groups, user) => {
    if (!groups[user.city]) {
        groups[user.city] = [];
    }
    groups[user.city].push(user);
    return groups;
}, {});
console.log('Users grouped by city:', usersByCity);

// Find the user with the highest salary
const highestEarner = users.reduce((max, user) =>
    user.salary > max.salary ? user : max
);
console.log('Highest earner:', highestEarner);

// =====================================================
// 3. Destructuring Objects and Arrays
// =====================================================

// Array destructuring
const numbers = [1, 2, 3, 4, 5];

// Basic array destructuring
const [first, second, third] = numbers;
console.log('First three numbers:', first, second, third); // 1, 2, 3

// Skip elements
const [, , thirdElement] = numbers;
console.log('Third element:', thirdElement); // 3

// Rest operator for remaining elements
const [head, ...tail] = numbers;
console.log('Head:', head, 'Tail:', tail); // 1, [2, 3, 4, 5]

// Default values
const [a = 10, b = 20, c = 30] = [1, 2];
console.log('With defaults:', a, b, c); // 1, 2, 30

// Object destructuring
const person = {
    firstName: 'John',
    lastName: 'Doe',
    age: 30,
    email: 'john.doe@example.com'
};

// Basic object destructuring
const { firstName, lastName, age } = person;
console.log('Destructured person:', firstName, lastName, age); // John, Doe, 30

// Rename variables
const { firstName: fName, lastName: lName } = person;
console.log('Renamed:', fName, lName); // John, Doe

// Default values
const { phone = 'N/A', email } = person;
console.log('With defaults:', email, phone); // john.doe@example.com, N/A

// Nested object destructuring
const employee = {
    name: 'Jane Smith',
    position: 'Developer',
    department: {
        name: 'Engineering',
        location: 'Floor 5'
    },
    skills: ['JavaScript', 'React', 'Node.js']
};

const {
    name,
    department: { name: deptName, location },
    skills: [primarySkill, ...otherSkills]
} = employee;

console.log('Employee details:', name, deptName, location, primarySkill, otherSkills);
// Jane Smith, Engineering, Floor 5, JavaScript, ['React', 'Node.js']

// Destructuring in function parameters
function printUser({ name, age, city = 'Unknown' }) {
    console.log(`${name} is ${age} years old and lives in ${city}`);
}

printUser({ name: 'Alice', age: 25 }); // Alice is 25 years old and lives in Unknown
printUser({ name: 'Bob', age: 30, city: 'Boston' }); // Bob is 30 years old and lives in Boston

// Combining map/filter/reduce with destructuring
const transformedUsers = users
    .filter(({ age }) => age > 25) // Filter users older than 25
    .map(({ name, salary }) => ({ name, salary: salary * 1.05 })) // Add 5% raise
    .reduce((result, { name, salary }) => {
        result[name] = salary;
        return result;
    }, {}); // Create object with name as key and new salary as value

console.log('Transformed users:', transformedUsers);

// =====================================================
// Summary
// =====================================================
// - User objects can have deeply nested properties for complex data structures
// - map(): Transforms each element, returns new array of same length
// - filter(): Selects elements based on condition, returns subset array
// - reduce(): Accumulates values into single result (can be any type)
// - Array destructuring: Extract elements by position
// - Object destructuring: Extract properties by name
// - Both support defaults, renaming, and rest/spread operators
// - Destructuring works great with function parameters and array methods