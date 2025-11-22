let x;

const fruits = ['apple', 'pear', 'orange']

const berries = ['strawberry', 'blueberry', 'raspberry']

// Array Nesting
// fruits.push(berries)

// x = fruits[3][1]

const allFruits = [fruits, berries]

x = allFruits[1][0]

// Concat array
x = fruits.concat(berries)

// spread operator [...]
x = [...fruits, ...berries]

// Flattens array
const arr = [1, 2, [3, 4], 5, [6, 7], 8]

x = arr
x = arr.flat()

// Static methods on array objects
x = Array.isArray('Hello')

x = Array.from('12345')

const a = 1, b = 2, c = 3;

x = Array.of(a, b, c)

console.log(x)