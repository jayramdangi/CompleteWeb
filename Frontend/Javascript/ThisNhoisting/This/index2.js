// the this keyword in js is a special keyword that refers to the context in which the current code is being executed its value depends on how the function where this is used is called 


// 1. Global Context (Outside Any Function); 
// in Browsers : window 

// in global scope this points to the globalObject 
// in node.js in global context it points to the 
// Module's export object 



// what is Module's export object 
// later 



// window has some more properties 
// like open new tab , scroll and or 




// inside a function what does this refers to 

// i. (non-strict mode )
// when this is used inside a regular function , it refers to the global object 
// ii. strict mode 
// this will be undefined inside a function 

// strict is actually 
// follows the high rules 
// "use-strict"
// by this 

a = 10; 
console.log(a); 
// in strict above will be error , but in non strict no error 


// when we do Object.freeze(obj); 
// and change obj.name = 30; 
// in strict error 
// in non strict no error 



// in strict mode 
// this in global and function point to the undefined 
// this points to global and functional this also point to global in 
// non strict mode ; 


