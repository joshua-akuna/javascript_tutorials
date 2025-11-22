/*
EXECUTION CONTEXT
When you run any Javascript, a special environment is created
to handle the transformation and execution of code. This is
the execution context. It contains the currently running
code and everything that aids in its execution.

The general execution context as well as the function
execution context for every function invoked.

Execution Context Phases

Memory Creation Phases
1. Create the global object (browser = wondow, Node = global)
2. Create the 'this' object and bind it to the global object
3. Setup memory heap for storing variables and function references
4. Store functions and variables in global execution context and set to 'undefined'

Execution Phase
1. Execute code line by line
2. Create a new execution context for each function call
*/

const x = 100;
const y = 50;

function getSum(n1, n2){
    const sum = n1 + n2;
    return sum;
}

console.log(getSum(x, y))
console.log(getSum(10, 5))