//writing files using fs.writeFile() method
const fs = require('fs');
fs.writeFile("output.txt", "Hello, World!", "utf-8", (err) => { //non blocking method, it will write the file asynchronously and will not block the execution of the code.
    if (err) throw err;
    else console.log("File written successfully");          
});

fs.appendFile("output.txt", "\nHello, kiddis", "utf-8", (err) => { //non blocking method, it will append the file asynchronously and will not block the execution of the code.
    if (err) throw err;
    else console.log("File appended successfully");
});

fs.unlink("output.txt", (err) => { //non blocking method, it will delete the file asynchronously and will not block the execution of the code.
    if (err) throw err;
    else console.log("File deleted successfully");

});