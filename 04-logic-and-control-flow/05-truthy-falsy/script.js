console.log('Truthy and Falsy');

const email = 'josh@gmail.com'  

if (email) {
    console.log('You passed in an email');
}

console.log(Boolean(email));

// Falsy values
// - false
// - 0
// - '' or "" {empty string}
// - null
// - undefined
// - NaN

let x;
x = false;
x = 0;
x = ''
x = ""
x = null;
x = undefined;
x = NaN;

if (x) {
    console.log('This is truthy');
} else {
    console.log('This is falsy');
}

console.log(Boolean(x));

// Truthy values
// - Everything else that is not falsy
// - true
// - '0' (0 in a string)
// - ' ' (space in a string)
// - [] (empty array)
// - {} (empty object)
// - funtion (){} (empty funtion)

x = '0';
x = 'false';
x = true;
x = [];
x = {};
x = function(){}


if (x) {
    console.log('This is truthy');
} else {
    console.log('This is falsy');
}

console.log(Boolean(x));


// Truthy and Falsy caveats
const children = 0;

if (!isNaN(children)){
    console.log(`You have ${children} children.`);
} else {
    console.log('Please enter number of children');
}

if (children !== undefined){
    console.log(`You have ${children} children.`);
} else {
    console.log('Please enter number of children');
}


// checking for empty arrays
const posts = [];

if (posts.length > 0){
    console.log('List Posts');
} else {
    console.log('No Posts');
}

// Checking for empty objects
const user = {
    name: 'Brad',
}

if (Object.keys(user).length > 0){
    console.log('List User');
} else {
    console.log('No User');
}


// Loose Equality (==)
console.log(false == 0);
console.log('' == 0);
console.log(null == undefined);