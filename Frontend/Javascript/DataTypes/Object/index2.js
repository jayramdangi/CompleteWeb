
const person = new Object(); 
// second way to create the object 

// propery can be add 
// delete 
// and modify 

// set
person.name = "rohit"; 
person.age= 80; 
person.gender = "Male"; 
console.log(person); 

//delete 

delete person.age; 

// modify 
person.gender = "Female"; 

// so first it checks if exist modify 
// if not creates 


// object is stored as  a reference  in the stack and actually lies in the heap 

// so even const value can be changed but cannot be reference assigned with other object 



// third method to create the object 
// object.create , we'll learn later 

// fourth method with the help of class

// class People {
//       constructor(name, age , gender){
//         this.name = name; 
//         this.age = age; 
//         this.gender = gender ; 

//       }
// }

// let per1 = new People("Rohit", 20, "Male"); 
// console.log()

// // advantage is that we can create same just by pasing 
// let per2 = new People("jay", 10, "Male")
// ; 

// now with the normal thing , i have to do it for two times 
// and if 100 users we have to do for 100 times 

// so we can follow this approach 

// constructor call hona matlab memory allocate karna 

// this is indicating who is calling him 
// jo call kar raha hota hai 



//“Java is a statically typed, class-based OOP language, while JavaScript is a dynamically typed, multi-paradigm language that supports both functional and class-based programming styles.”


// common methods for the object 

let obj = {
    name:"rohit", 
    age:30, 
    account_balance : 420, 
    gender:"male"
}; 

console.log(Object.keys(obj)); // returns array
console.log(Object.values(obj)); // return array 
console.log(Object.entries(obj)); // return 2d array with [key, value]; 


// slice , splice 
// Object.keys(obj); 
// Object.entries(obj)
// returns 1d and 2d arrays


// 1. [ 'name', 'age', 'account_balance', 'gender' ]
// 2. [ 'rohit', 30, 420, 'male' ]
// 3.  [
//   [ 'name', 'rohit' ],
//   [ 'age', 30 ],
//   [ 'account_balance', 420 ],
//   [ 'gender', 'male' ]
// ]



// assigning of one object to another 

const obj1 = {a:1, b:2}; 
const obj2 = {c:3, d:4}; 

const obj3 = Object.assign(obj1, obj2); 

console.log(obj3, obj2); 

// actually it changes the first element also that is known as the target so give empty object otherwise change obj1 

const obj4 = Object.assign({}, obj1, obj2); 


// actually it creates a shallow copy 
// means one level is copy by value 
// and other nested are by reference only 


const obj5 = {...obj1, ...obj2}; 
const arr = [...arr1, ...arr2]; 

// so assign and the spread have disadvantage one lvel is copy other are reference to same memory  

// strucutred clone take single arg only 
// so concat array or assingn obj or ... spread operator 
// and then pass to the structured clone 





// 🧩 Array Combination

// Array.concat() and spread ([...]) both create shallow copies.

// Only the first level is copied.

// Nested objects or arrays inside still reference the original memory.

// let arr1 = [1, [2, 3]];
// let arr2 = [4];
// let combined = arr1.concat(arr2);
// // OR let combined = [...arr1, ...arr2];
// combined[0] = 10;         // changes only local
// combined[1][0] = 99;      // affects arr1 too (shallow)


// For a deep copy, use:

// ✅ structuredClone(arr)

// Or older alternatives like JSON.parse(JSON.stringify(arr)) (less reliable for Dates, etc.)

// let deepCopy = structuredClone(arr1);

// 🧠 Object Copying

// Object.assign() and spread ({...obj}) also make shallow copies.

// First-level properties are copied, nested objects still share references.

// let obj1 = { a: 1, b: { c: 2 } };
// let copy = { ...obj1 };  // or Object.assign({}, obj1)
// copy.b.c = 99;           // changes obj1.b.c too


// For a deep copy of objects:

// ✅ Use structuredClone(obj1)

// let deepObj = structuredClone(obj1);
// deepObj.b.c = 100;  // no change in obj1.b.c

// 🧾 Summary
// Type	Shallow Copy	Deep Copy
// Array	.concat(), [...]	structuredClone(arr)
// Object	Object.assign(), {...obj}	structuredClone(obj)