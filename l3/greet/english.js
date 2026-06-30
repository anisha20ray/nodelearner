const obj=require('./greeting.json'); // Import the greeting.json file
console.log(obj.english); // Output the value of the "english" property from the greeting.json file to the console
console.log(obj.hindi); // Output the value of the "hindi" property from the greeting.json file to the console

//json is used to store data in a structured format, and it can be easily parsed and used in JavaScript applications. In this case, we are requiring the greeting.json file, which contains key-value pairs for greetings in different languages. By requiring this JSON file, we can access the values of the properties using dot notation and output them to the console. This allows us to organize our data into separate files and reuse it across different parts of our application. it is like a object, but it is not a object, it is a json file, and we can access the values of the properties using dot notation.

function greet(){
    console.log("hello");
}
module.exports=greet;
//module.exports={greet,age:21}; we can require greet with age in any file, and we can access the greet function and age property using dot notation. This allows us to organize our code into separate files and reuse functionality across different parts of our application.
