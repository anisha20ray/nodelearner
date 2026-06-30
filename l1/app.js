//what is function statement?A function statement, also known as a function declaration, is a way to define a function in JavaScript. It consists of the `function` keyword followed by the name of the function, a list of parameters enclosed in parentheses, and a block of code enclosed in curly braces that defines the function's behavior.
function greet(){
    console.log("Hello, World!");
}
greet(); // This will call the function and output "Hello, World!" to the console.

//first-class functions: In JavaScript, functions are first-class citizens, meaning they can be treated like any other value. This means you can assign functions to variables, pass them as arguments to other functions, and return them from other functions. For example:
function logGreeting(fn){
    fn(); // Call the function passed as an argument
}
logGreeting(greet); // This will call the greet function and output "Hello, World!" to the console.

//function expression: A function expression is another way to define a function in JavaScript. It involves assigning a function to a variable. Function expressions can be anonymous (without a name) or named. For example:
const fn=function(){
    console.log("Hello from function expression!");
}
fn(); // This will call the function and output "Hello from function expression!" to the console.

//use the function expression on the fly: You can also define and invoke a function expression immediately, which is known as an Immediately Invoked Function Expression (IIFE). This is useful for creating a new scope and avoiding polluting the global namespace. For example:
logGreeting(function(){
    console.log("Hello from IIFE!");
});