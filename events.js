// Event Listeners

// selecting of element
let button = document.getElementById("btn")
console.log(button)

let form = document.getElementById("loginform")
let course = document.getElementById("course");
let glow = document.getElementById("bulbon")
// DOM manipulation:
 function showMessage(){
     alert("Hello")

 }
 function login(event){
    // Helps you  to stop the page reload
    event.preventDefault();
    alert("form submitted")
 }
 
 

// Event Listeners
// External Event
// form.addEventListener("submit",login)
// button.addEventListener("click",showMessage) 
// // change event:
// course.addEventListener("change",function(){
//     let current = course.value;
//     console.log(current)
// });
// glow.style.borderRadius="50%";
// glow.classList.add("yellow-border");


// Event Object:
button.addEventListener=("click",function(event){
    console.log(event.target)
    console.log(event)
     console.log(event.type)
})

// Properties:
// 1.Target:Element that trigged the event
// 2.type:Event name
// 3.value:current input value
// 4.preventDefault:prevent the reload of the web page 


// Error Handling:

// try{
//    risky code
// }
// catch(error){
//     handling error
// }
EX:
try{
    // a is not declared
    console.log(a);
}
catch(error){
    // This block  will be executed
    // instead of crashing
    console.log("Variable is not declared");
}
// Try=catch with async await

function payment(){
    return new
    Promise((reslove,reject)=>{
        let success = false;
        if(success){
            console.log("payment successfull")
        }
        else{
            console.log("unsuccessfull")
        }
    });
}








// // event listner
// let button = document.querySelector("button")
// console.log(button)
// //dom manipulation
// function showmessage(){
//     alert("hello")
// }




//event listener
//external event
button.addEventListener("click",showmessage())
