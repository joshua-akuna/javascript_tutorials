// Loop through arrays
const items = ['Book', 'Table', 'Chair', 'Kite'];

// for (let i = 0; i < items.length; i++) {
//     const element = items[i];
//     console.log(element);
// }

for (item of items)
    console.log(item);

const users = [
    {
        name: 'Brad',
    },
    {
        name: 'Kate',
    },
    {
        name: 'Steve',
    },
]

for (user of users)
    console.log(user.name);

// Loop through strings
const str = 'Hello World!'

for (const letter of str) {
    console.log(letter);
}

// Loop over maps
const map = new Map();
map.set('name', 'John');
map.set('age', 30);

for (const [key, value] of map) {
    console.log(key, value);
}