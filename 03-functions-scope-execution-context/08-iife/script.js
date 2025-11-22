console.log('Immediately Invoked Function Expression');

(function(){
    const user = 'John';
    console.log(user);

    const hello = ()=> console.log('Hello from the iife');
    hello();
})();

(function(name){
    console.log(`Hello ${name}`)
})('Shawn');

// The code below is a infinite loop and would crash the browser
(function hello(){
    console.log('Hello')
})();