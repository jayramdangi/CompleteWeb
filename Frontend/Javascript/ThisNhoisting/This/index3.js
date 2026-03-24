
// inside a method (object Context); 

// when this is used inside an object's method , it refers to the object  only 


const obj = {
    name:"jay", 
    getname: function(){
        return this.name;
    }
}; 

// it points to the object 
// the object that owns the method 


// "use-strict"

// now function becomes the part of the global object 
// and  in fn this is undefined 
// but when we do 
function greet(){
    return "hello"; 
}

window.greet(); // now here this will point to the window object not undefined , same as objects own property 



// Or even simpler —

// 🧠 “Lexical” = by location in code
// So, lexical scope = “which variables are visible to me based on where I’m written.”

// 👉 Lexical scope means where a variable is written in the code decides where it can be used.



// imp 
// arrow functions don't have their own this 
// instead they inherit from the surrounding lexical scope 


// so this is inherited from the surrounding 

let obj2 = {
    name:"rohit", 
    greet: ()=>{
        console.log(this); 
    }
}

// so this above will take from global scope 
// {}  of obj are not scope 


// below is how arrow can access the obje 

let obj3 = {
    greet: function(){
        let ab = ()=>{

        }
    }
}; 

// ab will take the this of function 
// and function this points to object only 




// in class this points to whom 


class Person {
    constructor(name, age){
        this.name = name; 
        this.age = age; 
    }
}; 

let a = new Person("Rohit", 20); 
console.log(a); 

// this poins to the one who called it 
// who invoked the class 




