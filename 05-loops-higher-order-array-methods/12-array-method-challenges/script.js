// Challenge 1
const people =[
    {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@gmail.com',
        phone: '111-111-1111',
        age: 30,
    },
    {
        firstName: 'Jane',
        lastName: 'Poe',
        email: 'jane@gmail.com',
        phone: '222-222-2222',
        age: 25,
    },
    {
        firstName: 'Bob',
        lastName: 'Foe',
        email: 'Bob@gmail.com',
        phone: '333-333-3333',
        age: 45,
    },
    {
        firstName: 'Sara',
        lastName: 'Soe',
        email: 'sara@gmail.com',
        phone: '444-444-4444',
        age: 19,
    },
    {
        firstName: 'Jose',
        lastName: 'Roe',
        email: 'jose@gmail.com',
        phone: '555-555-5555',
        age: 23,
    },
]

const youngPeople = people
    .filter(function (person){
        return person.age <= 25;
    })
    .map(function (filteredPerson) {
        return ({
            name: `${filteredPerson.firstName} ${filteredPerson.lastName}`,
            email: filteredPerson.email
        })
    })

// console.log(youngPeople);

// challenge 2
const numbers = [2, -30, 50, 20, -12, -9, 7];

const positiveSum = numbers
    .filter(function (num) {
        return num > 0;
    })
    .reduce(function (acc, cur) {
        return acc + cur;
    }, 0);

// console.log(positiveSum);

// Challenge 3
const words = ['coder', 'programmer', 'developer'];

const capitalized = words
    .map(function (word) {
        return word[0].toUpperCase() + word.slice(1, word.length)
    })

    console.log(capitalized);
    