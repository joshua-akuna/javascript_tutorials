if (true) {
    console.log('This is true')
}

if (false) {
    console.log('This is false');   
}

let x = 10;
let y = 5;

if (x > y){
    console.log(`${x} is greater than ${y}`);
}

y = 8;

if (x === y) {
    console.log(`${x} is equal to ${y}`);
} else {
    console.log(`${x} is NOT equal to ${y}`);
}

if (x !== y) {
    const z = 20;
    console.log(`${z} is 20`);
}

// The variable z can not be accessed outside the if block
// console.log(z);

// Shorthands if
if (x >= y) console.log(`${x} is greater than or equal to ${y}`);
else console.log(`This is false`);

y = 20

if (x >= y) console.log(`${x} is greater than or equal to ${y}`),
console.log(`This is true`);
else console.log(`This is false`), console.log(`This remains false`);
;