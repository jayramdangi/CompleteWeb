

// how to flat the array 

let arr = [1,2,[3,4], [5,[6]]]; 

// above is the three d array 

// how to convert to the 1d array 

arr.flat(); // does not change original 
arr = arr.flat(); 
console.log(arr); 

// but it only gives us the one level flat 
// to do multiple level 
// give that as arg , by default 1 is arg 

arr.flat(Infinity); 


// how to check whether the variable is Array or not because , typeof is object 

console.log(Array.isArray(arr)); 


let a = [2,4,6,8]; 

// why no contiguos memory allocation in js 

// if we allocate like c++ 
// then we can't have distinct elements in array 

// we have to keep same elements like c++

// so it stores in the heap memory without contiguos locationo 

// we give contigyous location when we already know the size 


// function ka bhi array ka bhi sabka type of is object only 

//Exactly ✅
// You’re right — things like Date, FormData, Map, Set, Error, Promise, etc. are pre-built JavaScript classes provided by the language.