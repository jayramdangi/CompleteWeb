
require("./second"); 

console.log("hello i am first"); 

// output 
// hello i am second; 
// hello i am first ; 




// if there is function sum(a,b){console.log(a+b)}; 
// in second 
// can we call sum here in this index2.js file 


// so aactually your second will come likes this 
// (fuction (){everything in file second})(); 
// so whole code wraps inside the function and it is called 

// now how to access the sum function inside 

// so we can do 
// module.exports = sum ; 
// in second file 

// for two we can do 
// module.exports = {sum , sub , mul}; 
// this is object only 
// module.exports is object only 
// we can also do module.exports.sum=sum; 
//                module.exports.sub = sub; 
//                module.exports.mul = mul ; 

// so module.exports is just a empty object 

// to use import export like our js or react in frontned 
// so by default node.js suppose cjs 
// so we have to metnion in packet.json
// type = "module"; 
// mjs module 

// so one soultion is write the file name.mjs also 

// frontend me bundler ye sab handle kar leta tha

// so to avoid this package.json me 
{
    // "type":"module", 
}



