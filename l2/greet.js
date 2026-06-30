function greet(a,b){
    console.log("Hello, World!",a+b);
}
function sub(a,b){
    const res=a>b?a-b:b-a;
    return res;
}
//greet(); // This will call the function and output "Hello, World! NAN" to the console.

module.exports={
    greet,
    sub
}; // Export the greet function so it can be used in other files,always return an empty object if no value is assigned to module.exports, and the exported function can be imported and used in other files using require.
//greet(10,9); // Call the greet function with arguments 10 and 9, which will output "Hello, World! 19" to the console