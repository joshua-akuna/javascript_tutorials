console.log('Arrow Functions')

// function add(a, b){
//     return a + b;
// }

// Arrow functon
const add = (a, b) => {
    return a + b
}

// implicit return
const subtract = (a, b) => a - b;

// can leave off parenthesis with a single param
const double = a => a * 2;

// Returning an object
const createObject = ()=> ({
    name: 'Brad'
})

const numbers = [1, 2, 3, 4, 5]

// Arrow function in a callback
numbers.forEach(function(n){
    console.log(n)
})

numbers.forEach(n=> console.log(n))

console.log(add(1, 2))
console.log(subtract(10, 5))
console.log(double(5))
console.log(createObject())

