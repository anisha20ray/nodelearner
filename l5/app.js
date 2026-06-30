//const Emitter=require('./emitter'); this is my custom event
const Emitter=require('events'); //this is the built-in event module in node.js
const events=require('./config').events;


const emtr=new Emitter();

console.log(emtr);

//callback function==event listener

//bad practice 

emtr.on('greet',function(){
    console.log("heloo!!!");
});

emtr.on('greet',function(){
    console.log("how are you?");
})

emtr.on('my-age',function(){
    console.log("I am 21 years old?");
})

//good practice

emtr.on('events.GREET',function(){
    console.log("how are you!!?");
})

emtr.on('events.FILESAVED',function(){
    console.log("fileeee saved!!?");
})

emtr.emit('greet');  //print the output of all the callback functions registered for the 'greet' event

emtr.emit('my-age');  //print the output of the callback function registered for the 'my-age' event

emtr.emit('events.GREET');  //print the output of the callback function registered for the 'events.GREET' event

emtr.emit('events.FILESAVED');  //print the output of the callback function registered for the 'events.FILESAVED' event
