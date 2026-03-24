
const num = 10; 

console.log(num); 

// num = 20; error assignment to constant var

// can it be assigned 
// no it will throw the error 

// but same if we do for non primitve 
// it will give us the error 
// but inside value can be changed in no primitive 

const obj = {
    "name":"jay"
}
let obj2 = {}; 
obj.id = 420; // valid 
// obj=obj2; //error can't change the reference error

// if let you can do anything 


// now let us study about the strings 


// strings 

let str1 = "jay"; 
let str2 = 'jay'; 
let str3 = `jay`; 

console.log(str1, str2, str3); 

// advantage of back ticks 
// you can use js variables inside 

let str4 = ` hello ${str1} `; 
console.log(str4); 



// string concatenation 

let s1 = "hello"; 
let s2 = "coder army"; 
console.log(s1+s2); 
// both strings will attach to each other 


s2.length
// it is key not a function call 

// it gives length 


// suppose if we have to print "hello coder army"
console.log("hello coder army"); 

// how to print the quotation 
// we can use inside ' '
// so single quotation is saying it is string 


console.log("'hello coder army'"); 
// it will print 'hello coder army'; 


let message = "Rohit Bhaiya bhut bade badmash hai. wo bahot gande insan hai "; 

console.log(message); 
// so to send secodn statement into next line we can use 
// \n   it says next line 


// what if we have to print the \n 
// so we can use \ which is the escape character 
// that will escapes this things 
// as it is print kar dena meaning mat samajhna 


let special = "rohit"; 
console.log(special); 

//we can access like index also 
console.log(special[0]); 

// now how it is printing what's the behind 
// actually they gets a wrapper class of their non primitve data type 


special.charAt(0); // accepts negative also 
special.toLowerCase(); // convertst to lowercase 
special.toUpperCase(); 



let hero = "Hello Coder army"; 
console.log(hero.indexOf("Coder")); 

// it returns the index of the first char mathces if it presents as a substring otherwise -1

console.log(hero.lastIndexOf("coder")); 
// gives the last substring match if two present gives twoth 

// everything is the case sensitive here 




// ***********   extracting substrings 

let newstring = "hello don bhia kaise ho "; 

console.log(newstring.slice(0,3)); 
// it takes the starting and ending index 
// last is not included 


console.log(newstring.substring(0,3)); 
// exactly same as slice 

// slice is new and can take negative index 


// negative indexing is same 
// starts from -1 and starst from back 
// h   e  l  l  o
// -5 -4 -3 -2 -1



// no concept of shallow and deep copy with string because string are primitves so they are not 
// copied by this type of fact; alaways return new
// 1. Key Rule

// Any copy of an array or object using =, spread (...), slice(), concat(), destructuring, or Object.assign() → shallow copy.

// Only a true deep clone (manual recursion, structuredClone(), or JSON.parse(JSON.stringify(obj))) creates independent copies of nested objects/arrays.


// replacing the content 

let str10 = "hello ji kaise ho "; 

console.log(str10.replace('ji', 'dangi ji')); 
//  we also have replaceAll


// delimitter 

let str11 = "Money, honey , sunny , funny"; 

// converting it to the array 
console.log(str11.split(",")); 

// on the basis of comma this will converted to the array 

// ['money', 'honey', 'sunny', 'funny']; 
// you can put anything in the delimitter 
// like !, or !space or whatever 


let str12 = "    hello ji"; 
console.log(str12.trim()); 
// trimStart, trimEnd is also there 



// new way to create a string 

let latest = new String("hello coder army"); 
console.log(latest); 

// what is the differnce 
// it's type of object 
// it is in the heap 

// when we make a string with the normal way the memory is allocated at the stack 
// with new , the memory is at the heap 


// sabhi non primitives ko at the end object se hi inherit kiya hai 



// in above latest 
// we can open the properties
// in console 
// it has hundreds of properties which is due to the object 


// we will discuss later in depth about it 









