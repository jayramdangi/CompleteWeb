
// // the most imp imp imp session 


// // shallow copy and deep already studeied in prev lecture 
// // for deep do  structuredClone(obj1); 

// // shallow share the same address one level deeper 
// // deep copy (structured clone) diff address at every nested level 

// // in shallow 
// //In JavaScript, primitives are copied by value,
// // and non-primitives (objects, arrays, functions) are copied by reference.
// // Anything that goes one level beyond a primitive —
// // i.e., anything that holds other values (like arrays, objects, functions) —
// // is automatically a non-primitive, and thus copied by reference.
// //hey make only a shallow copy —
// // meaning only the first level is copied by value, but any nested objects or arrays are still copied by reference.”

// // nested object 
// // const user = { name:"rohit", balance:420, address:{ pincode:246149, city:"kotdwar"
// //            }}; ; 

// // so actually this nested object is copied by reference  in assign and spread , or concat and spread in array 
// // “Nesting” doesn’t depend on type matching (array inside array, object inside object).
// // It simply means a non-primitive (array/object) contains another non-primitive —
// // regardless of whether it’s an array or object.



// // matlab primitives ko jab ham naye object me change karenge toh old me change nahi honge 
// // lekin non primitives ho jayenge 

// // object.freeze(); prevent any modification to an object 

// // Object.seal(); prevents adding or removing properteis but allows modification of existing properties 


// // both freeze and seal are shallow protect only at one level not nested things 
// // for deep you can do recursion 



// // Destructuring 

// // how to destructure the object 
// //Destructuring in JavaScript is a shortcut to unpack values from arrays or properties from objects into individual variables.

// //🔹 Key Points to Mention

// // It’s introduced in ES6 (ECMAScript 2015).

// // Works with both arrays (by position) and objects (by key).

// // Supports default values and renaming.

// // Helps in cleaner, readable code and avoids repetitive property access.

// // Can be used directly in function parameters for compact code.

// // Destructuring is shallow — it doesn’t deeply unpack nested objects unless explicitly done.

// // Common in React (props/state), Node.js, and API responses.

// // destructuring is shallow suppose we take the details and it is a object inside object then the variable in which we have taken will have a shallow menas original reference to it's values 




// // destructuring of the object 


// const {name, balance} = obj; 

// // so in case of obj mention the key 
// // how to change var name 
// const {name: fullName, balance: bal} = obj; 
// // so name ki value ko full name ke andar dal dega 

// // means we dont have to do fullname = obj.name and all 



// // destructuring of the object with taking out one or more key and rest in other objects 

// let {nam, age , ...obj1}=obj; 
// // noow all the rest keys will goes into the obj1
// // in the form of the object 
// // it is known as the rest operator 


/// destrcutuing of the object , destrcuturing of the array 
// {name, value, ...obj}
// [first, , second, , thrid, ...arr2]=arr1; 

// // destructuring in the array 
// // it is based on position not keys

// const arr = [3,2,1,5,10]; 
// const [first, second]= arr; 
// console.log(first, second); 

// // if you want 1 and 3 element 
// const [one , , three]= arr; 

// // rest operator with array 
// const [fir , ...arr2] = arr;

// // all the rest value comes as a array in arr2




// // destructring of the nested object 

// let obj3 = {
//     name:"happy", 
//     address:{
//         "pincode":45201, 
//         "village":"Mundla"
//     }
// }; 

 const {address:{pincode , village}} = obj3; 



// how to destructre pincode here 

// const {address:{pincode: pc}}= obj3;
// console.log(pc); 

// how it happens 
// actually the key address: goes into the obj with name after : 
// so after : is object so we destructure it again 




// sidha sa matlab hai destructurning 
//me key : 
// or key ke colon ke bad usking value fek do 
// ab variable likho ge toh vo value usme assing ho jayegi 
// ya fir usko bhi destructure karlo 


// qn 
let obj10 = {
    arr:[10, 20],
}
//print with destructruning 


const {arr:[first]}= obj10;
console.log(first);  




// 

let user = {
    name:"jay", 
    amount: 420, 
    fun: function (){
        return "hello coder army"; 
    }
}; 

// we can directly call the function 
console.log(user.fun()); 

// one intersting thing if you destructure the value and then change those values it will not affect the object as first level is copied by value in the shallow copy 


// key ke andar jo marzi aap wo rakh sakte ho function array object 




// Destructuring is also a shallow copy , not a deep one 


// what actuallly is a destructuring 

const {name, address}=obj2; 
const {name:fullName, adddress: add}=obj2; 
// actually me aapne toh usko destructure kar diya 
// now internally when we assing it a name by colong 
// it pusts the value in that place 
// not key 
// so if name is a object it's value goes into the fullName; 



