// Challenge 1

let x;

const arr = [1, 2, 3, 4, 5];
// result: [6, 5, 4, 3, 2, 1, 0]

// push 6 to the end of the array
arr.push(6)

// push 0 to the start for the array
arr.unshift(0)

// reverse arr
x = arr.reverse()

console.log(x)

// Challenge 2
let y;

const arr1 = [1, 2, 3, 4, 5]
const arr2 = [5, 6, 7, 8, 9, 10]
// Result: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// Solution 1
// arr1.pop()
// y = [...arr1, ...arr2]

// Solution 2
const arr3 = arr1.slice(0, 4).concat(arr2)

y = arr3

// Solution 3
const arr4 = [...arr1, ...arr2]

// deletes the first 5 element
arr4.splice(4, 1)

y = arr4

console.log(y)