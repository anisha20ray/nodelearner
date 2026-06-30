const fs = require('fs');//it is a built-in module, so we don't need to install it using npm. We can use it directly in our code.


//reading files using fs.readFile() method
console.log("before reading file");
fs.readFile("input.txt", "utf-8", (err, data) => { //non blocking method, it will read the file asynchronously and will not block the execution of the code.
    if (err) throw err;
    else console.log(data);
});   

//difference between fs.readFile() and fs.readFileSync() method is that fs.readFile() is asynchronous, while fs.readFileSync() is synchronous,which means that fs.readFileSync() will block the execution of the code until the file is read completely, while fs.readFile() will not block the execution of the code and will continue to execute the next lines of code while the file is being read.
console.log("after reading file");
const data = fs.readFileSync("input.txt", "utf-8"); //synchronous method, it will read the file synchronously and will block the execution of the code until the file is read completely.
console.log(data);

console.log("before reading file");
const dataa = fs.readFileSync("input.txt", "utf-8"); //synchronous method, it will read the file synchronously and will block the execution of the code until the file is read completely.
console.log(dataa);

console.log("after reading file");
fs.readFile("input.txt", "utf-8", (err, data) => { //non blocking method, it will read the file asynchronously and will not block the execution of the code.
    if (err) throw err;
    else console.log(data);
});  