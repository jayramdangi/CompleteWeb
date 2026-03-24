
// the most important concept of the javascript is the hoisting part 


// console.log(x); 
// var x = 10; 

// // why it is undefined 
// // when we do let ,const it gives the error can not access before initialization 

// var x = 10; 
// let y = 20; 


////  new window 



var x = 10; 
let y=20; 
const z = 30; 
console.log(x); 
console.log(y); 
console.log(z);

// this exectuiont of phases comes after bytecode generation 
// so first it allocates that memory 
// and after it runs line by line 


// how does this above code executes 

// so first execution context is created which is divided into two parts memory and the code ; 
// in the first phase memory will be assigned 

//  memory 
// x : undefined  (declared and intiitalized with ud)
// y ; (just declared not initialized)(also known as tempral dead zone)
// z; (just declared not initialized means just get memory nothing present at that memory; )

// memory allocation phase ended 

// code execution phase started 
// x = 10; 
// y=20; 
// z = 30; 
// print(x)
// print (y)
// print(z)


// new window

// js is a synchronous , single threaded language 
// what does this mean 

// synchrnous means line by line instruction execute honge 
// single threaded means , one task at a time no parallel , 

// so one instruction at a time 









