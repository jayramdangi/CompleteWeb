
// scope 

const { LEGAL_TCP_SOCKET_OPTIONS } = require("mongodb");


let a = 10; 
var b = 20; 
const c = 30; 

console.log(a); 
console.log(b); 
console.log(c); 


// global scope , local scope(functional scope) and block scope

// global scope means in open can be accessed everywhere and any let, var const can be accessed anywhere 

// functional scoped 

// const , let , var that are declared inside the functional scope can not be used outside of the function 
// and all three respect this 



// block scoped 
// if else , for 
// so let , const can be accessed withtin block only they respect block scope and can not be accessed outside 


// **** "but var can be used " ****
// it does not respect the block scope 




//so how scope is seen 
// by looking the brackets 



// and also var can be redeclared 

var b = "jay"; 
var b = "j"; 
let b = "j"; 

// all three can be declared 



// one more problem we see in hoisting 

// that var is initialized with undefined in the memory allocation phase 



// before when js was created 
// we use function type 
// there is no block scope like thigns 
// so var was correct there 
// and after that if else , for coems 



let amount = 20; 

if(true)
{
    let amount = 30; 
    console.log(amount); 
}

// yes above is allowed 
// because inside differnt scope we can and it access the nearer scope 



// so actually we can access var before we initilize it 
// even if it gest undefined , it does not give error 

// but let , const give error if accessed before 

greet(); 

function greet()
{
    console.log("hello Greet"); 

}

greet(); 

const meet = function()
{
    console.log("hello meet"); 
}

// we can call a function without it's declaration if not assigned to a variable 

// the reason is in hoisting 
// we can see 


// while loop 

let i=1; 

while(i<6)
{
    console.log(i); 
    i++; 
}

// same like for loop 

// do-while loops 


let arr = [10, 30, 40 , 50]; 

for(let i=0; i<arr.length; i++)
{
    console.log(arr[i]); 
}










                