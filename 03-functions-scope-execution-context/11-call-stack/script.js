console.log('Call Stack');

// First Example

// function first(){
//     console.log('First...');
// }

// function second(){
//     console.log('Second...');
// }

// function third(){
//     console.log('Third...');
// }

// first();
// second();
// third();

// Example 2
function first(){
    console.log('First...');
    second();
}

function second(){
    console.log('Second...');
    third();
}

function third(){
    console.log('Third...');
}

first();