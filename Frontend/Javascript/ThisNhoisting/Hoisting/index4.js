
// 

greet(); 
function greet()
{
    console.log("Hello World"); 
}

const meet =()=>{
    console.log("hello meet"); 
}
meet(); 

// why greet works fine and meet gives us the error 




// see in a new window 


let a = 10; 
let b = 20; 
function add(num1, num2){
    let result = num1+num2; 
    return result; 
}
var ans = add(a, b); 
console.log(ans); 

// memory creation phase 

// a: 
// b: 
// add:{pura function ke code ko initialize kardega}
// matlab nam key or value fn code 
// ans : undefined

// code execution 
// a = 10; 
// b = 20; 
// nothing happen it is not function call 
// now function call be there for the add 
// there was the global execution context the main code of the js 
// now for function it's new fec will be created and assigned memory in the stack 
// same concept memory execution phase and the code execution phase 
// num1: and num2 will get memory as well as intiiazlied 
// and then result : 
// in code excution resutl will be calucated and give to ans 

// after all execution fec gets out and after all instruction of gec it gets out 





// the reason why greet does not give erorr

// is because greet gets the code in the memory creation phase with name as a key so when code exectuion phase starts greet has the reference already 


// but in case of meet during assignment that variable gets the reference of that fucntion not in the memory allocate or creation phase 

// even if you declared as the var it will be undefiend so then also meet will not run 








