console.log('Function Challenge');

// CHALLENGE 1

// Solution 1
function getCelsius(f){
    const celsius = (f - 32) * 5 / 9;
    return celsius;
}

console.log(`The temp is ${getCelsius(100).toPrecision(4)}\xB0C`)

// Solution 2
const convertTemp = temp => (temp - 32) * 5 / 9;

console.log(`The temp is ${convertTemp(100).toFixed(2)}\xB0C`);

// CHALLENGE 2

// Soluton 1
// function minMax(arr){
//     const min = Math.min(...arr);
//     const max = Math.max(...arr);

//     return {min, max};
// }

// Solution 2
const minMax = arr => ({
    min: Math.min(...arr),
    max: Math.max(...arr),
});

console.log(minMax([2, 31, 4, 5, 6]));

// CHALLENGE 3

// Solution 1
((length, width)=>{
    const output = `The area of a rectangle with the lenght of ${length} and the width of ${width} is ${length * width}`;
    console.log(output)
})(10, 5);