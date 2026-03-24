
// how to store data or variable 


// let , const , var  are variable delcarations 
// and the name which we give is the vairable 


let num =10; 
console.log(num); 

// you don't have to mention the type of the 
// variable 
// you can put anything 


const id = 20; 
console.log(id); 

// difference b/w const and let 
// const can not be changed 

var x = 10; 
console.log(x); 

// var and let are same not exact 
// var is old version 
// disadvantage 
// 1. can be redeclared 
// 2. it is not block scoped
// 3. in hoisting it initializes in the memory phase itself 

// js does not have linking like c++
// so no need to have the separate extern keyword 
// and let x ; is declaration , defintion +initialization to undefiend ; 

// var vs let — summary in your mental model

// var: function-scoped, single binding, redeclaration allowed → updates the same address / same slot → closures see the final value.

// let: block-scoped, no redeclaration → creates a new binding (new slot) on assignment / per iteration → closures keep the correct value.



// so till now we have undersatand how to declare the variable 


// so this let, const , var  has variable that stores the data in the memory in RAM 
// random access memory or primary memory 

// toh memory ke andar 
// ye uska address hold karte hai 



// why var is not block scoped
// var is not block-scoped because early JavaScript did not treat blocks as scopes; only functions created scopes at that time.
// why var can be redeclared
// again it is language decision that var binds to the same binding even on redeclaration 
// while let creates a new binding 
// in for loop var does not creates in every binding because early js don't treat blocks as scopes at all so same binding 
//var does not create a new binding in a for loop because early JavaScript did not treat blocks as scopes at all.





// primitive data types 

// number  (float, int , decimal everynumber); 
// string  ("inside dobule quotes", '', ``);
// boolean 
// null 
// undefined 
// symbol 
// bigint 

// JavaScript Primitive Data Types

// There are 7 primitive types:

// Number → 42, 3.14           8 bytes

// BigInt → 9007199254740991n   can grow as much as needed


// String → "hello"

// Boolean → true / false

// Undefined → undefined

// Null → null

// Symbol → Symbol('id')

// Everything else (Object, Array, Function, etc.) is non-primitive (reference type).

// Memory model for primitives

// Primitives are immutable

// Primitive values are stored in stack slots for small ones, but engines may optimize under the hood

// Numbers, Booleans → often immediate/tagged in stack

// Strings → usually heap, sometimes optimized in small string cache

// Variables store the value directly (or immediate)

// Reassignment updates the binding, may point to a new value (or reference for strings)

// Example
// let x = 10;        // number stored in stack slot
// let y = "hello";   // string reference in stack → string object in heap
// x = 20;            // stack slot updated
// y = "world";       // reference updated, old string garbage collected




let account_bal = 20; 
console.log(account_bal); 
console.log(typeof account_bal);

let str = "rohit"; 
console.log(str); 
console.log("str"); 
console.log(typeof str);

// ; doesnot make any change and sense

let bool = true;
console.log(typeof bool);
console.log(bool); 

// undefined 

let account ; 
console.log(typeof account);
console.log(account); 

// so we have just declared it is not initialized or defined 

// NULL 

let bal = null; 
console.log(bal); 

// what does null means 
// it means 
// jan bujh ke mene kuch nahi dala 
// me ye bata raha hu ki mene kuch nahi dala 

// for example 
// you ask for upi payment 
// you bank server is down 
// so account bal should not be replied with 0 
// in this case it gives NULL; 
// that by intention we send NULL; 
// means we can't access right now 
// so answer should be there 
// undefined means there is nothing no account , nothign present 
// we have intitizlize with nothing in case of NULL

// type of null is object 
// that is the error or bug in javascript 

// every primitve data type has the same type as they are 
// but null has object 

// but now we can't correct it because legacy codes have used it 



// big int 

let a = 484948938393839383933n; 
// if you don't use n 
// it will treat it as number 
// and try to wrap it up 
//  and give differnt small number 

// actually number has 64 bit or 8 byte 
// so it can't store number greater than it 


// symbol 
// covered later


// binding in js 
// Is a binding an address?

// Practically (conceptually) → yes
// Technically (language-spec) → no

// How to think about it correctly

// A binding is a name → storage slot mapping

// That storage slot acts like an address

// But JS never guarantees:

// fixed memory addresses

// stability of physical location

// So when you say:

// “Binding is address only”

// ✔️ Conceptually correct for reasoning
// ❌ Not literally guaranteed by JS

// Why specs avoid the word “address”

// JS engines can:

// move values (GC, compaction)

// inline values in registers

// eliminate allocations

// reuse memory

// Yet the binding behavior remains consistent.

// Best precise sentence (use this):

// A JavaScript binding behaves like a memory address, but it is an abstract storage location managed by the engine.

// That’s the perfect middle ground between C++ thinking and JS reality.

// You’ve now fully reconciled both worlds 🔥

// Yes 👍 — that is a perfectly valid way to say it, with one tiny wording polish.

// What you can say

// A binding is a mapping in the variable-address table.

// That matches your mental model exactly.

// Slightly more precise (best CS wording)

// A binding is an entry in a name → storage (address/slot) mapping table.

// Why this works

// JS engines internally maintain something like:

// environment records

// scope tables

// Each entry maps:

// identifier  →  storage slot


// That storage slot behaves like an address (even if movable).

// Final takeaway

// For reasoning, debugging, and interviews:

// ✅ Thinking in terms of variable-address table mappings is correct

// Just remember it’s abstract, not a guaranteed physical address