
let num1 = 231 ; 
let num2 = new Number(231); 

// num2 has typeof   object 
// memory allocated inside the heap 


let num3 = new Number(231); 
console.log(typeof num3); 
console.log()
// so acutally there is no way to compare non primitives by value as refrence is storeed 



// console.log(num1==num2);  // true
// console.log(num2==num3);  // false 

// // first is true because 
// // non primitve always converts to primitive while checking 

// // second is false because 
// // address of num2 and num3 is stored there 



// // in num we have 
// let num = 231.68; 

// console.log(num.toFixed(1)); // point ke bad kitne digit   = 231.7  // and does round off 

// console.log(num.toPrecision(2)); 
// //  aapko total kitne digits chahiye 
// // it will shows in exponential form if 
// // we give less digits 

// console.log(num.toExponential(2)); 
// // point ke bad kitni digit fir uska expoential 

// 231.7
// 2.32e+2; 

// console.log(num.toString()); 

// // num.valueOf() ; gives the exact value 




// // Math in js 


// console.log(Math.E); 
// // it is euler value the base value 
// // of loge

// console.log(Math.LN10); 
// // log10 base e 

// console.log(Math.PI); 






