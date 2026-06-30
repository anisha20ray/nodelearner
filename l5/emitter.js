//what is events?-> Events are actions or occurrences that happen in a program, such as a user clicking a button or data being received.
//event listeners-> Event listeners are functions that wait for specific events to occur and then execute a callback function when that event is triggered.

function emitter(){
this.events={} //object to hold events and their corresponding listeners
} 

/*function emitter(){
this.events={greet:[cb1,cb2]} //object to hold events and their corresponding listeners
} */

//on is used to register an event listener for a specific event type. It takes two arguments: the event type (a string) and the callback function to be executed when the event is triggered.
//emitter is to trigger a specific event and execute all the registered listeners for that event type. It takes one argument: the event type (a string) to be triggered.
//prototype is used to add methods to the emitter object, allowing it to have shared functionality across all instances of the emitter.

//[cb1,cb2,cb3] //are the callback functions that will be executed when the event is triggered. They are registered using the on method and stored in the events object.

emitter.prototype.on=function(type,callback){
    this.events[type]=this.events[type]||[];
    this.events[type].push(callback);
}

emitter.prototype.emit=function(type){
    if(this.events[type]){
        this.events[type].forEach(listener=>{
            listener();
        });
    }
}

module.exports=emitter;