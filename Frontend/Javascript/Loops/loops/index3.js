
// why this writable , configurable and all 
// is it for hackers avoidance or something 

// actually this is done for us developers only for the avoiding the accidental changes 

// because hacker can even change writalble and configurable and all 

// a lots of developers are there that's why we do it 

//if once configurable is false , then no way to get back 
//  ✅ Exactly right — once configurable: false is set on a property, you can never make it true again.

// That’s a one-way lock in JavaScript’s property descriptor system.




// for of loop 

// const arr = [10, 20 , 11, 18, 13]; 

// for(let value of arr)
// {
//     console.log(value); 
// }

// same as the for int i=0; loop we have for of just for the simplicity 

// for of can be on string or any iterable 

// don't use the for of for the object 

// const obj = {
//     name:"chavvi", 
//     age:22, 
//     gender: "female"
// }; 

// for(let value of obj)
// {
//     console.log(value); 
// }
// gives the error 
// because object does not have iterator 
// object main task is to store not iterate 

// object does not preserve the order 
// also 1, 0 will be sorted as keys 
// and not defined where to go the 
// after one key value pair we don't know where to go 

// symbol.iterator is not defined for the object like string or array 


// but no we want to traverse so do for of on object.values or keys or entries , because they returns the array 




