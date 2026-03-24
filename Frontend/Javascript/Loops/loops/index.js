

// const obj = {
//     name:"rohit", 
//     age:30, 
//     amount:420, 
//     city:"kotdwar"}; 


//     // const keys = Object.keys(obj); 

//     // for(let i=0; i<keys.length; i++)
//     // {
//     //     console.log(obj[keys[i]]); 
//     // }

//     // // it will print all 


// // advance loops 


// // for in loop 

// for(let key in obj)
//     console.log(obj[key]); 
    
// // so we can iterate over the keys of the object with the help of the for in loop 


// // Object.keys(obj); 
// // se bhi kisi ki keys ko nikal sakte hai 
// // what is the differnce in both 


// let obj2 = Object.create(obj); 

// obj2.money = 420; 
// obj2.id = "Rohit"; 

// console.log(obj2); 



// // now we take 
// let obj3 = Object.create(obj2); 
// // now it can use all his properties 
// obj3.honey = 420; 
// obj3.rank = 1;

// console.log(Object.keys(obj3)); 
// // will only give the keys of object , does not gives the inherited ones 

// for(let key in obj3)
//     console.log(key); 

// it will give also the keys even that of the prototype also 

// for in loop is so smart take the all key of prototype also 
// but object.keys() take of current object only 





// now hasOwnProperty and Object.prototype all properites are the key value only so why they are not printing 
// like tostring and all is not printing in for in loop 



//  why??? 

// because every object has three properties 

// writable 
// enumerable 
// configurable 


let obj = {}; 
obj.name = "Rohit"; 
console.log(obj); 

// key value writable enumerable configurable 
// has own property gives true false; 

console.log(Object.getOwnPropertyDescriptor(obj, 'name')); 

// { name: 'Rohit' }
// {
//   value: 'Rohit',
//   writable: true,
//   enumerable: true,
//   configurable: true
// }

// how it gets this value 
// so by defautl this property gets attached 

// writable 
// true means you can change this 
// false you can't modify the value 
// by default true (you can change); 

// configurable 
// true (means you can change the value of the writable and enumerable)
// false you can't  change any prperty like writable or enumerable to true or false vice versa
// by defualt true for the key we creates 

// Non-enumerable default properties (common ones):

// toString

// valueOf

// hasOwnProperty

// isPrototypeOf

// propertyIsEnumerable

// toLocaleString

// constructor

// __proto__



let obj1 = {}; 

Object.defineProperty(obj1, 'name', {
    value:"rohit", 
    writable:false, 
    enumerable: true, 
    configurable: false,
})


console.log(obj1); 

obj1.name = "mohit"; 
// can't change 


// if configurable is false you can't change it 

// writable true means whether you can 
// writable , configurable , enumerable are key specific not the object specific 
// configurable false means you can't delete that property and  you can't change enumerable, writable , configurable 
// what they are will be  as it is 

Object.defineProperty(obj1, "name", {
    writable: true
})
; 
// eror can't be change because configurable 


//Sure 👍 here’s the simple version —

// If configurable: false, then —

// ❌ You can’t make configurable true again.

// ❌ You can’t change enumerable.

// ⚠️ You can change writable only from true → false, not the reverse.

// ❌ You can’t delete the property.

// ❌ You can’t change value if writable is already false.

// 👉 So basically, configurable: false locks the property almost completely.






// ✅ By default, when you create a property normally (obj.x = 10),
// → configurable: true

// 🛠️ You can manually set it to false using Object.defineProperty() once:

// Object.defineProperty(obj, 'x', { configurable: false });


// 🔒 After that moment, it’s locked forever:
// you can’t make it true again or change other descriptors (except limited writable change).

// So yes —
// 👉 it’s true by default,
// 👉 once you set it to false, the property becomes permanently non-configurable.


