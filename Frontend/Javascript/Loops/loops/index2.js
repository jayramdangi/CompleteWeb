//  if we change value of writable 
// in non strict mode the operation silently fails
// in strict mode , it throws a typeError


// now what is enumerable 

// if we do enumerable of a key false 

// the for in loop can not access it 
// ye sirf unko hi print karta hai jis bhi key ka enumerable true hota hai 

// inherit hoke bhi koi bhi property or key aati hai or uska enumerable true hai toh for in usko access karlega 




// now why for in don't pritn toString  , hasownproperty and all 
// so there enuemrable is false actually 

// console.log(Object.getOwnPropertyDescriptor(Object.prototype, "toString")); 

// {
//   value: [Function: toString],
//   writable: true,
//   enumerable: false,
//   configurable: true
// }


// for in loop , check for the key at first object itself and then proto till null and also check enumerable , if true then only prints 

// so neither for in not object.keys({}) prints the non enumerable 
// now object.keys(obj) gives the current object keys only 
// but for in can go to the protos also ; 



// why we not take  for in loop with the array 

// 
// const arr = [10, 20, 40, 12, 30]; 
// for(let key in arr)
// {
//     console.log(key, arr[key]); 
// }

// now actually arr is object only and if we do 
// arr.name = "jay" 
// for in can access that only 
// this breaks the property of array 


// so for this iteratables we have the for of loop 

// 👉 for...of ignores the name property because it doesn’t look at keys.
// It uses the array’s iterator, which only yields indexed values (the actual elements), not extra properties.

// 🔹 Why for...of avoids it:

// Because arrays have a built-in iterator defined on Array.prototype[Symbol.iterator].
// That iterator only returns elements in order from index 0 → length - 1, and never includes custom properties.



// so we can use the for i =0 to n simple loop why for of , just becuase of simplicity not necessity 



// see the magic 

let obj = {
    "name":"jay", 
    age:21
}

Object.defineProperty(Object.prototype, "toString", {
    enumerable: true,
}); 

for(let key in obj)
    console.log(key); 

// toString is printted along with name and age 



// one more concept can define multiple properties of object at once by .defineProperties

let user = {};

Object.defineProperties(user, {
  name: {
    value: "Jay",
    writable: true,
    enumerable: true
  },
  age: {
    value: 22,
    writable: false,
    enumerable: true
  },
  city: {
    value: "Indore",
    enumerable: false
  }
});

console.log(user.name); // "Jay"
console.log(user.age);  // 22

for (let key in user) {
  console.log(key); // shows only name, age (city hidden)
}




// another concept hasownproperty 

// to check the property you can have this 
// for example to check where .name exist or not 
user.hasOwnProperty("name"); 

// we cant do like user.name === undefined bcoz then may be some property have undefined as the value 



