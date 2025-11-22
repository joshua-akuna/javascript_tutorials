let x

// Array literal
const numbers = [12, 45, 33, 29, 39]
const mixed = [12, 'Hello', true, null]

// Array constructor
const fruits = new Array('apple', 'grapes', 'orange')

x = numbers[0]

x = numbers[0] + numbers[3]

x = `My favourite fruit is an ${fruits[2]}`

x = numbers.length

fruits[2] = 'pear'

// fruits.length = 10

fruits[fruits.length] = 'blueberry'
fruits[fruits.length] = 'peach'

x = fruits

console.log(x)