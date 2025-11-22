let x;

// Create a person object
const person = {
    name: 'John',
    age: 30,
    isAdmin: true,
    address: {
        street: '123 Main st',
        city: 'Boston',
        state: 'MA'
    },
    hobbies: ['music', 'sports']
};

// Read person properties
x = person.name
x = person['age']
x = person.address.state
x = person.hobbies[0]

// update person properties
person.name = 'Jane Doe'
person['isAdmin'] = true

// delete person properties
delete person.age

// Create new person properties
person.hasChildren = true;

person.greet = function(){
    console.log(`Hello, my name is ${this.name}`)
}

x = person
x = person.greet()

// Using index notation to read object properties
const person2 = {
    'first name': 'Brad',
    'last name': 'Traversy'
}

x = person2["first name"]

console.log(x)