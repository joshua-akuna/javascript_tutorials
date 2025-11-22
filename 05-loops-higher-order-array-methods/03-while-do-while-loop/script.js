let i = 0;

while (i <= 20) {
    console.log('Number ' + i);
    i++;
}

const arr = [10, 20, 30, 40];

i = 0;

while (i < arr.length) {
    console.log(arr[i]);
    i++;
}

// Nesting while loop
i = 1;

while (i <= 5) {
    console.log('Number' + i);
    let j = 1;
    while (j <= 5) {
        console.log(`${i} * ${j} = ${i * j}`);
        j++;
    }
    i++;
}

i = 15;
// Do while loop
do{
    console.log('Number ' + i);
    i++;
} while(i <= 20)