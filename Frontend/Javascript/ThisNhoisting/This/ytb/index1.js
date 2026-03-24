// arrows function solves two big problem one is shorter syntax , 
// one mroe it takes this from it's surrounding lexical scope 
// so in normal users' method if we have fucntion inside function that cannot refer user because we do 
// user.func1 , but if thery were arrow function 



// more on this keyword 


// this , call , apply , bind 


// this : class object method 

// strict mode vs non strict mode 

b = 20; 
console.log(b); 
// it runs in non-strict mode; 
// 

function greet(name, name)
{
    console.log(name, name); 
}; 
// greet("Rohit", "Mohit"); 
// mohit  mohit will print 

// so old way  ignores a lot of error 

// so it comes in es5 
// where we can do 
// 'use strict' ; 

// so in strict way it will work 


console.log(window); 
// window is the global object 

// can it be run in node.js 

// no it will not 
// in server side 
// but will run on browser 

// why is it so 

// because  window object is not js part it is created by the browser they are webAPI's given by browser 

// so here also there is global object in the node.js whose name is global 


// so 
console.log(global); 
// will give you all fetch , setTimeout and all 


// in browser global there is dom and all 
// in node.js there is not any dom like things in global object 


// global Object : in chrom it's name is window , in node.js it is global and in other browser it is differntt 

// so globalThis 
// works on every machine 
// it refers to the global object of any environment 


// learn about this key word 


console.log(this); 

// what does this point out in this global scope
// in node.js it points out the empty object 
// in browser it will point to the global object 


// function 

const user = {
     name: "rohit", 
     age:30, 
     greet: function (){
        console.log(`hi ${this.name}`); 
     }
}
// jab hum function ke andar this ko likhte hai 
// here above this==user

// user.greet(); 
// function ko call kisne kiya hai jo call karega usko hi wo point out karega 

// but why what is the need 
// suppose we have user1 , user2 , how we will play with them inside object so we should have something that refer to who calls 


// when function is independent like 
function greet()
{
     console.log(this); 
}

greet(); 
// now here it will point to the global object 
// because 
window.greet(); 
// can be written 

// but it becomes the bug and causes so many erros in history 
// so in use strict , it points to undefined 

// but if we do 

greet.call(user); 

// now this in this greet will point out to the user 


// now we can pass any user 
// and only one time memory will consume 


// now if we create one more function 

function incrementAge(value)
{
    this.age+=value; 
}

incrementAge.call(user1, 10);
// so first arg is the thing which this refers to 
// and another args are the values 
// for three args 
// incrementAge.call(user1, 10, 20); 
// 

// what is bind 

// same code but we pass args in array 
incrementAge.apply(user1, [10, 20]); 

incrementAge.bind(user1, 10, "Mohan"); 


// call usi samay chizo ko kar deta hai 

// but bind us smay call nahi karta uska ref de deta hai or hum use call kar sakte hai 

const incr = incrementAge.bind(user1, 10, "Mohan"); 
incr(); 
// or just bind and give values in incr ; 


// call apply bind , this point to the invoking object 








// class 
// in class this points to the 
// object that has called it 
class Person{
    constructor(name, age)
    {
        this.name = name; 
        this.age = age; 
    }
}; 

// so whenever we use new 
// it creates a empty object and this points this empty object 

// in class constructor this will point to the boject that called 



// Arrow Function : this doesn't exist for arrow function 

const greet=()=>{
    console.log(this); 
}; 
greet(); 

// in nonstrict and strict both it points to global but why 
// it take from the lexical environment scope 

// apne se bahar wale se lega 
// jaise global scope me hai toh windows 

//  so arrow function take the this from it's lexical 

// but why 
// there are some benefits 

const user3 = {
     greet: function ()
     {
         function meet()
         {
             console.log(this); 
         }
         meet();
     }
}
user.greet(); 
// now here this will point to the global object 
// as meet ko kisi ne call nahi kiya hai 

// toh meet agar ek arrow function hota toh wo uske lexical scope se puchta bhai this kisko refer kar raha hai mai bhi usko hi karunga 


const stopWatch = {
    second: 0, 
    start: function()
    {
        setInterval(function(){
            console.log(this); 
            this.second++; 
            console.log(this.second); 
        }, 1000)
    }
}
// now is function ko call kiya hai setInterval ne toh this uske object ko piont karga na ki stopWatch ko 
// but we can do outside setInterval 
// const that = this; 
// and inside we do that.second++; 

// but callback function with arrow changes the game 

const stopWatch2 = {
    second: 0, 
    start: function(){
        setInterval(()=>{
            this.second++; 
            conosole.log(this.second); 
        }, 1000)
    }
}
; 
// now it will work fine it can take from it's outer scope 

// setInterval ko nahi dekehga kyunki function call ke andar ke arg apne aap me koi lexical scope nahi hai 

const user5 = {
    name:"rohit", 
    greet: ()=>{
        console.log(this); 
    }
};
// here it will point to empty or global only because {} is ds not scope 



// also when we add button listener
// then if we pass callback as 
// arrow it will give the window 
// but normal function 
// will give you that button element only 




// this keyword : Global scope , in node.js : {}; 
// this keyword in windows : window Object both in strict /non strict 

// function 
// in normal function this points out to the one who is invoking it 
// normal function : when no one is invoking it 
//  non strict : global object for node and browserr
// strict mode: undefined in both 

// arrow function : It takes this from it's lexical environment scope 







