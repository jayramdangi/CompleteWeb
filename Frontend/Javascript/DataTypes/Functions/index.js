

// // what is a function 

// // js function is a block of code that executes it on call 
// // suppose we have to do repetetive tasks 

// function greet()
// {
//      console.log("hello coder army"); 
// }



// // it can return something also 

// function meet()
// {
//     return "meeting at 7"; 
// }


// // args 
// // nothing to mention in the arg like let , const or declare 

// function sum(a,b)
// {
//     return a+b; 
// }



// // multiplication : function 

// function multiply (number1 , number2)
// {
//     return number1*number2; 

// }

// // return ke bad wali statement nahi print hogi 


// // even you can store the function in the variable 



// // arrow function =>

//     const fun = (arg)=>{
//            return hello; 
//     }; 

//     // don't write the function keyword 
//     // if you have to written only you can remove curly braces 
//     const gun =  ()=>"hello"; 

//     // so removed the return thing 

//     const pun = ()=>"hi";
    
    
//     const cube = (c)=>c*c*c; 

//     // and for single parameter con't write the () even 
//     let cubeArea = c=>c*c*c; 





// rest operator 
// combines /conusmes 
// spread does the unpack 


const sum = function (...number)
{
    // all the arg will come into the number as the array 
    let num=0; 
    number.forEach((val)=>{
        num+= val; 
    })
 // val , index, arr 
    console.log(num); 
     
}; 

sum(2,3); 
sum(2,3,4); 
sum(2,3,4,5,6,7); 
// all will work 





//  suppose if we pass teh object into the function we can actually destructure it in the props itselft 


let obj = {
    name:"rohit", 
    age:20
}

function fun({name})
{
    console.log(name); 
}

fun(obj); 

// rohit will be printed 



// 🧠 In JavaScript:
// 1. Primitives are passed by value

// When you pass a primitive (like number, string, boolean, null, undefined, symbol, bigint) to a function,
// JavaScript passes a copy of the value.
// function change(x) {
//   x = 100;
// }
// let num = 10;
// change(num);

// console.log(num); // 10 ✅ (unchanged)



// 2. Non-primitives (objects, arrays, functions) are passed by reference — but the reference itself is copied

// This is the tricky part.

// When you pass an object, the reference (memory address) is passed by value —
// so the function receives a copy of the reference, but both point to the same object.


// function modify(obj) {
//   obj.name = "Jayram"; // modifies same object
// }
// const user = { name: "Aayushi" };
// modify(user);

// console.log(user.name); // "Jayram" ✅


















