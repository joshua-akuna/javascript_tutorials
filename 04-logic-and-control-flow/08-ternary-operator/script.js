const age = 10;

// Using an if statement
if (age >= 16) {
    console.log('You can vote');
} else {
    console.log('You can NOT vote');
}

// Using ternary operator
age >= 18 
? console.log('You can vote') 
: console.log('You can NOT vote');

// Assigning a conditional value to a variable
const canVote = age >= 18 ? true : false;
const canVote2 = age >= 18 ? 'You can vote' : 'You can NOT vote';

console.log(canVote);
console.log(canVote2);

// Multiple statements
const auth = true;
let redirect;

// if (auth){
//     alert('Welcome to the dashboard');
//     redirect = '/dashboard';
// } else {
//     alert('Access Denied');
//     redirect = '/login'
// }

// Using ternary operator
// redirect = auth 
// ? (alert('Welcome to the dashboard'), '/dashboard') 
// : (alert('Access Denied'), '/login');

console.log(redirect);

auth ? console.log('Welcome to the dashboard') : null;

auth && console.log('Welcome to the dashboard');

