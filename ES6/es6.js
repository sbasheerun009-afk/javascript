//ES6 Concept
//`` -->template literals `${}`
//old method
var name1 = "Basheerun"
console.log("Hello",+name1)


//With ES6
const name2 = "basheerun"
console.log(`Hello ${name2}`)

//let vs var : imp in inteview
//var re declare the variables which can leads to to bugs
var name = "rahul"
var name = "Sanjay"
var name = "banana"
console.log(name)

//Let : when the value
//need to be changes
let age = 22;
    //let age = 23; cannot be redeclare
age = 33;
console.log(age)

//Const : we don't cant to change the value,redeclare,we can't modified valuee
const pi = 3.14
console.log(pi)

//object with const : by using object we can change the value 
// values can be modified
const student ={
    name : "manish",
};
student.name = "Rahul"
console.log(student.name)

//Arrow functions : arrow fnction is more fatsre then function
//we can write the code as shorter
//it gives shorter version of code
//widely used in react


//old method
// function greet(name){
//     return "hello"+name
// };
// greet(shaik)
//new method
const greet=(name3) =>{
    return "hello"+name3

};
//calling:
console.log(greet("basheerun"))
//single li short function
const greet1 =name3=>`Hello${name3}`;


const addittion =(a,b) =>{
    return a+b

}
console.log(addittion(10,20));



//task : create an arrow function to calculate simple intrest
const intrest = (p,r,t) =>{
    return (p*r*t)/100
}
console.log(intrest(10,15,10))


//expression:
let a = 10;
let b = 20;
console.log(`sum is ${a,b}`)

//multiline strings:
let message = `
Hello I am good girl 
also good student`;
console.log(message);


//defualt parametrs 
function greet3(name = "basheerun"){  //--> it is default parameter
        console.log(`hello ${name}`)
};
greet3("guest");

// by using arrow function
const greet4=(name="nana")=> {
    console.log("Hello"+name)
};
greet4()


//DESTRUCTERING :unpacking of variables,values
//values from arrays or object into variables

//normal method
let colors = ["red","blue","green","pink"]
// let first1 = colors[0]
// let second2 = colors[1]
// console.log(second)

//distructing
let [first1,second1] = colors;
console.log(first1)
console.log(second1)

let numbers = [10,20,30,40,50]
let [x,y] = numbers;
console.log(x);
console.log(y);
//skips the value
let [x1,,z] = numbers;
console.log(x1);
console.log(z);


//rest operator with distructing 
let[first2,...remaining] = numbers;
console.log(first2);
console.log(remaining);

//On=bject distructing :
let faculty ={
    name_1 : "ramesh",
    branch_1 :"cse",
    f_id : 12
};
//normal merthod:
let name4 = faculty.name


//des
let {name_1,branch_1} = faculty;
console.log(name_1)
console.log(branch_1)


//renaming the variables
let {name_1:FacultyName} = faculty;
console.log(FacultyName)
console.log(faculty);
//default Values 
let {name8:FcultyName,city="hyd"} = faculty;
console.log(city);
console.log(faculty);
//Nested Object Structuring 
let stu = {
    first_name : "joly",
    address:{
        city2:"hyderabad",
        state:'Telegana'
    }
}
let {address:{city2}}=stu;
console.log(city2)

//Advanced ES6 concepts
//spread operator(...):-->(...) means spred operator
//expand an array or object into individual properties or elements
//used for :
// 1.copy arrays
//2.copy objects
//3.Mergearrays
//4.merge objects
//4.pass array elements as function arguments

//syntax:...array,...object

//examaple 1:
let nums = [10,20,30,40]
//spread expands array into individual values
console.log(...nums)


//example 2:
let arr1 = [10,20,30,40]
let arr2 = [...arr1]
arr2.push(60)
console.log(arr2)
//in this arr1,arr2 have same memory so we rectifies by using spraed operator


//example 3:
let frontend = ["HTML","CSS"]
let backend = ["Node","Express"]
let fullstack = [...frontend,...backend]
console.log(fullstack)

//spread object:
let frnds = {
    f_name:"julie",
    f_age:22
};
let copy = {
    ...frnds
}
console.log(copy)
//merging the object
let personal ={
    firstName:"basheerun"
};
let address={
    currentcity_:'hyd'
};
let merged ={
    ...personal,...address
};
console.log(merged)

//Rest parametrs:(...)
//spread -->expands values
//rest -->collects the values

//syntax : 
//function demo(...values){}
function sum_demo(...numbers){
    let total = 0
    for(let num of numbers){
        total += num
    }
    return total;
};
console.log(sum_demo(10,20,30,40))
console.log(sum_demo(20,30,405,505,59,42))


function stud(name,...marks){
    console.log(name);
    console.log(marks);
};
console.log("basheerun",81,88,96)

//Enhanced version of object Literals
//Object creation will be shorter

//WITHOUTH ES6
let f_Name = "shaik"
let l_Name = "basheerun"
let Employee = {
    f_Name:f_Name,//before es6
    l_Name:l_Name
}
console.log(Employee)
//WITH es6
let company={
    f_Name,l_Name
};
console.log(company)
