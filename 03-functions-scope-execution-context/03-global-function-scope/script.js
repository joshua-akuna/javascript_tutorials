// alert('Hello')
// console.log(window.innerWidth)

// Creates variable in global scope
const x = 100;

console.log(x, 'in global')

// function scope
function run(){
    console.log(window.innerHeight)
    console.log(x, 'in function')
}

run()

// block scope
if(true){
    console.log(x, 'in block')
}

function add(){
    const x = 1
    const y = 50
    console.log(x + y)
}

add()