// 7 types: String , boolean, number , null, undefined, symbol, bigInt

let score = 100;
let scoreVal = 100.23

let booleanValue = true
let value;
let nullObj = null

const id = Symbol('123')    
const anotherId = Symbol('123')   //both value is unique


// Reference (Non premitive)

// Object , Array, Function

let arr = [10,20,30,40,50]

let myobj = {
    name: "Umesh raghav",
    age: 24,
    email: "umeshraghav5678@gmail.com"
    
}


const myFunction  = function(){
    console.log("Hello world")
}


console.log(typeof myFunction)

console.log(typeof arr)

console.log(typeof myobj)
