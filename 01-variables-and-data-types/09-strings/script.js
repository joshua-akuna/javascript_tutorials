let x;

const name = 'John'
const age = 30

// Concatenation
x = 'Hello, my name is ' + name + ' and I am ' + age + ' years old.'

// Template literals
x = `Hello, my name is ${name} and I am ${age} years old`

// String properties nad methods
let s = 'Hello World'

s = new String(s)

x = s.length

// Access value by key
x = s[0]

x = s.__proto__

x = s.toUpperCase()
x = s.charAt(1)
x = s.indexOf('o')

x = s.substring(0, 4)

x = s.substring(7)

x = s.slice(-11, -6)

x = '            Hello World'

x = x.trim()

x = s.replace('World', 'Josh')

x = s.includes('Hell')

x = s.valueOf()

x = s.split('')

console.log(x)