//module.exports.greeteeeee=function(){
   // console.log("eating pizza");
//} a shortcut for the below code, we can directly assign the function to the module.exports.greeteeeee property without creating a separate variable for it.


const greeteeeee=function(){
    console.log("eating pizza");
}
module.exports={
    greeteeeee:greeteeeee
};