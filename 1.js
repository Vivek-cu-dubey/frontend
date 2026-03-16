const prompt = require('prompt-sync')();
// let a = prompt("Enter ur Number: ");
// if (a > 0) {
//     console.log("Number is Positive");
// } else if (a < 0) {
//     console.log("Number is Negative")
// } else {
//     console.log("Number is Zero")
// }


// let b = prompt("Enter the number: ");
// if(b%2===0){
//     console.log("Number is Even");
// } else {
//     console.log("Number is Odd");
// }


let a = Number(prompt("a = "))
let b = Number(prompt("b = "))
let c = Number(prompt("c = "))

if (a > b && a > c) {
    console.log("a is greater")
} else if (b > a && b > c) {
    console.log("b is greater")
} else {
    console.log("c is greater")
}

   
    
  
