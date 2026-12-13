const sum =  require("./second");
// it prints console statement fresent in second file properly without any error

sum(10,11);
// but it not executes function present in second file because ,
// when we use require it uses IIFE
// IIFE : Immediately Invoked Function Expressions (IIFE) are JavaScript functions that are executed immediately after they are defined.
//  They are typically used to create a local scope for variables to prevent them from polluting the global scope.

// iska simple matlab hai ye kuch is prakar se implement and call hote hai
//  (function()
//     {
//         console.log("hi everyone i am second");

//         function sum(a, b)
//         {
//             return a + b;
//         }

//     })();

//  so isse liye hume sum() ko call karte samay error aya 
// agar mujhe sum ko phir bhi call karna hong atho usse accesible banana honga module.export ka use karke 

console.log(sum(10,11)); //ye run honga ab 
console.log("hi everyone i start learning backend from coder army ");

