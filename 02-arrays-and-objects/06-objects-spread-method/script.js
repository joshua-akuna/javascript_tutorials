// Alternative way to create objects

let x;

// const todo = {};
const todo = new Object()

// Add new properties to todo object
todo.id = 1;
todo.name = 'Buy Milk'
todo.completed = false;

x = todo;

// Object nesting
const person = {
    address: {
        coords: {
            lat: 42.9384,
            lng: -71.3232
        }
    }
}

x = person.address.coords.lat

// Object nesting and spreading
const obj1 = {
    a: 1,
    b: 2
}

const obj2 = {
    c: 3,
    d: 4
}

// Object nesting
const obj3 = {
    obj1,
    obj2
}

// Object spreading
const obj4 = {
    ...obj1,
    ...obj2
}

// Alternatively
const obj5 = Object.assign({}, obj1, obj2)

x = obj5

const todos = [
    { id: 1, name: 'Buy Milk', },
    { id: 2, name: 'Pick up kids from school', },
    { id: 3, name: 'Take out trash', },
    { id: 4, name: 'Wash plates', },
]

x = todos[0].name

// Gets the key properties of the todo object
x = Object.keys(todo)

// Gets the values of an object
x= Object.values(todo)

// Gets an array of the key/value pairs (entries)
x = Object.entries(todo)

x = todo.hasOwnProperty('name')

console.log(x)
