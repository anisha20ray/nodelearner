// FS MODULE->File System Module:this module provides an API for interacting with the file system in a manner closely modeled around standard POSIX functions.
// The fs module enables interacting with the file system in a way modeled on standard POSIX functions. 


const fs = require('fs');


//this method of reading file is not recommended for large files

const readStream=fs.createReadStream("input.txt", "utf-8"); //non blocking method, it will read the file asynchronously and will not block the execution of the code.
readStream.on("data", (chunk) => { //this event will be triggered when the data is available to read.
    console.log(chunk);
});

readStream.on("end", () => { //this event will be triggered when the data is completely read.
    console.log("File read successfully");
});

const writeStream=fs.createWriteStream("output.txt", "utf-8"); //non blocking method, it will write the file asynchronously and will not block the execution of the code.
writeStream.write("Hello, mumma!");

//pipe:it is a method that is used to connect two streams. It is used to read data from a readable stream and write it to a writable stream that is tranfering data from one file to another file.
const readStream1=fs.createReadStream("input.txt", "utf-8");
const writeStream1=fs.createWriteStream("output.txt", "utf-8");
readStream1.pipe(writeStream1);