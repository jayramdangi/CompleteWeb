
// Hoisting in a js is the behaviour where variable and function delcartions are mvoed to the top of their containing scope during the compilation phase , before the code has been executed.
// this means the js hoists or lifts the declarations (but not the assignments ) to the top , so you can referr to them before they are wirtten in the code , however only the declaration is hoisted not the assignments or initiazliations 

// in other wordsa variablel can be fused before it has been declared 



// 🧠 What people say:

// “Hoisting means JS lifts variable and function declarations to the top of their scope.”

// ✅ That’s a mental model, not a real movement of code.
// It’s just how it feels when we observe behavior.

// ⚙️ What actually happens:

// When JS runs, it does not literally move declarations up.
// Instead, it executes your code in two phases:

// Memory Creation Phase (a.k.a. hoisting phase)

// JS scans the entire scope once

// It creates memory space for all variables & functions

// Variables declared with var → set to undefined

// Variables with let / const → created but not initialized (TDZ)

// Functions → stored fully in memory

// Code Execution Phase

// JS runs the code line by line

// Assignments and function calls actually happen here

// 🎯 So, the truth:

// “Hoisting” isn’t code being lifted up.
// It’s just JS pre-allocating memory before execution — which feels like lifting.


// hoisting ka matlab sabhi function declaration and variables declarations goes to top 


console.log(x); 
let z = 50; 
console.log(y); 

var x=10; 
let y=20; 
console.log(z); 

// above code after hoists 

// let z; 
// var x = undefined; 
// let y; 

// console.log(x); 
// z=50; 
// console.log(y); 

// x=10; 
// y=20; 
// console.log(z); 

// so being synchronous js was able to give error or print undefined in case of let,const and var respectively 


