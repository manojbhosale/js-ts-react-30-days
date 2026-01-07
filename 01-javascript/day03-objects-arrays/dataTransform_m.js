const users = [
    {id:1, name:"Alice", age:25, city: "New York", salary:50000},
    { id: 2, name: 'Bob', age: 30, city: 'Los Angeles', salary: 60000 },
    { id: 3, name: 'Charlie', age: 35, city: 'Chicago', salary: 70000 },
    { id: 4, name: 'Diana', age: 28, city: 'New York', salary: 55000 },
    { id: 5, name: 'Eve', age: 32, city: 'San Francisco', salary: 80000 }
]


// extract fist object

const firstObject = users[0];

console.log(firstObject)

// extract just name and age

const namesAndAges = users.map(user => ({
    name:user.name,
    age:user.age
}));

console.log(namesAndAges)

const usersWithBonus = users.map(user => ({
    ...user,
    salary: user.salary * 1.1
}));

console.log('Users with 10% bonus:', usersWithBonus);

// users over 30

const usersOver30 = users.filter((user)=> user.age>30);

console.log(usersOver30)

//get total salary

const totalSalary = users.reduce((total, user)=> total+user.salary,0)

console.log("Total salary => ",totalSalary)

//group user by city

const userPerCity = users.reduce(
    (group, user)=>{
        if(!group[user.city]){
            group[user.city] = [];
        }
        group[user.city].push(user);
        return group;
}, {});

console.log(userPerCity)