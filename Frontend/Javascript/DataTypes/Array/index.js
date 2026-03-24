

// what is array in js 

// completely different from c++
// c++ , contiguous memory allocation for similar data type 
// here array can contain distinct elements 
// also array is not contiguous because of that 

// why not contiguous memory allocation 
// same reasaon as that we studied for the stack 

// how to declare the array 

let arr = [1,2,3,4]; 

let arr1 = new Array(1,2,3,4); 
// for Array(5); it will declare array of size 5 empty array 

let arr2 = Array.of(1,2,3,4); 
// it also do the same but 
// Array.of(5); create array with one element 

let arr3 = Array.from("hello"); 
// it can take anything inside 
// and make it's array 
// it converts iteratable to array 
// array like to array 
// can give Array.from(1,2,3,4); it is not iteratble
// can take second arg just as same as map 

let str1 = "hello"
let arr4 = [...str1]; 

let str2 = "hello , hi , by"; 
let arr5 =  str2.split(','); 



// how to access the array 

console.log(arr[0]); 
console.log(arr.at(-1)); // works with -ve index


const newarr = arr; 

console.log(newarr == arr); // true 
// as reference is copied 
// above is not even a copy 
// above is the reference assignment 



// but what if we want to copy by value not by the reference 

const newarr2 = structuredClone(arr); 
// now it will give false if we do newarr==arr
// helpful 🧩 Deep Copy

// Copies all levels — creates new memory for every nested object.

// No shared references.

// Example:const obj = { a: 1, b: { c: 2 } };
// const deepCopy = structuredClone(obj);
// deepCopy.b.c = 100;

// console.log(obj.b.c); // 2 ✅ (independent copy); 



// 🧠 Shallow Copy

// Copies only one level of the object.

// Nested objects or arrays inside are still copied by reference (not duplicated).

// So changes in the nested part affect both copies.

// Example:

// const obj = { a: 1, b: { c: 2 } };
// const copy = { ...obj }; // shallow copy
// copy.b.c = 100;

// console.log(obj.b.c); // 100 😬 (same reference)


// 💡 Difference between Reference, Shallow Copy, and Deep Copy:
// Reference assignment (obj2 = obj1)
// ❌ No new memory created
// ✅ Changes in one affect the other

// Shallow copy ({...obj1} or Object.assign({}, obj1))
// ✅ New memory only for the first level
// ⚠️ Changes in nested objects still affect the original

// Deep copy (structuredClone(obj1) or JSON.parse(JSON.stringify(obj1)))
// ✅ New memory for all levels
// ❌ Changes never affect the original






