const hin=require('./hindi.js'); // Import the greet module from hindi.js
const eng=require('./english'); // Import the greet module from english.js

hin(); // Call the greet function from hindi.js, which will output "Namaste" to the console
eng(); // Call the greet function from english.js, which will output "hello" to the console

module.exports={
    hin: hin,//key value pair, here hin is the key and hin is the value, we can access the hin function using dot notation in any file where this module is imported.
    eng: eng
}; // Export the hin and eng functions so they can be used in other files, allowing us to organize our code into separate files and reuse functionality across different parts of our application.