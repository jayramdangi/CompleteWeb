
// prototype chaining 

const arr= [1,2,3,4]; 

 console.log(arr.__proto__); // 

 // how does this array get the function push , pop , shift unshift , we didn't write it 

 // or how object get toString(), hasOwnProperty() and all 

  let obj = {
    amount: 420, 
    age:12, 
    fun: function (){
        return "hello"; 
    }
  }

 console.log(obj.age); 
 console.log(obj.fun());
 // age is it's property 

 // but how obj.toString() is happening 
 // we can't se toString key and also with same with the array 



 // so what happens under the hood
 // if you say to interviewer built in method 
 // interview jute marega 



 // from where does this are coming 

 // when you go to console 
//  const a = [3,4,10, 12]; 
//  a.__proto__
// map , forEach , length from where this is coming 
// below is of object 
 // you will get so many properties like toString hasownproperty , constructor , valueOf , and all 



 // suppose 

 let user1 = {
    name:"Rohit", 
    age:20, 
 }
 let user2 = {
    amount:20, 
    money:50
 }

//  now if we do user2.amount it can access but can it access user2.name no 
// but if we change proto 
user2.__proto__= user1
// actually adds one link in the prototype chaining 
// no it does not add one link 
// now user2 has proot as user1 so it has proto to all those protype user1 has it is protoype chainging 
// so now the property of object.prototype getting to user2 is because user1 has that proto not because it is still pointing 
// to one more proto 
// so first lookup is to own proetyr then to next proto then to next till null 
// now we don't uer user1.__proto__ = user2 ; because 
// this is hack not a way 
// it is not optimized by js engine 
// so we can do that we can use object.create(pass obj)
// it will return that; 


console.log(user2.name, user2.amount); 

// now user2 has inherited property of the user1 

// prototype is actually a design or blueprint of the car 

// in js the prototype chain works like a linked list 
// every object has an internal [[prototype]] (accessible via __proto__ ) which points to exactly one parent object 
// propertly lookup happens by walking throguh this chain 
// form the object itself -> its prototype --> Object.prototype --> null . 
// since each object has only one prototyp , it froms a linear chain , not a tree 

// 

/// what happens when we do user1.__proto__ = user2; 

// this doesn't copy anythign it just creates a prototype link 
// now if user1 doesn'thave a property js will loook for it inside user2 

// existing properties of user1 reamin untoruchec 


// qn why do existing properties in user1 not get replaced when we set the prototype ? 
// because property lookup always starts from teh object itselft . 
// if the proeprty is found in user 1, js donesn't check its prototype user2 . 
// only missing porpertis trigger lookup 


// prototype chainign is lik elinked list 
// each object can have only one prototype 


// if we do user1.__proto__ = user2 
// then user1.__proto__ will return the user2 
// and it returns the object 

// where are the built in methods stored ? 
// and user declared 

// user declared method are in the object itslef 
// but the built in are in prototyep for example in object.prototype 


// but why does js separate object properties from prototype properties 

// because own properties are unique to each object like data 

// prototype properties = shared by many objects like utitlity methods 
// this saves the memory and promotes inheritcan 


// if every object had it's own copy of toString(), it would waste a huge space 



// the only object that doesn't inherit from Object.prototype 
// Object.create(null); 

// these h ave no prototype at all so they don't inherit any defulat methods : 

// Objects inherit from other objects
// JavaScript is not class-based (at its core); it’s prototype-based.
// Every object can directly inherit from another object (its prototype).

// Memory efficiency
// Instead of copying methods into every object, all instances can share the same method through the prototype.
// Example: All arrays share methods like .map(), .push(), .filter() via Array.prototype.

// Dynamic sharing (live linking)
// If you add a new property to a prototype, all objects linked to it can immediately access that property — just like a linked list node gaining access to new shared data.

// Prototype Chaining
// When you try to access a property that doesn’t exist on the object, JavaScript automatically walks up the chain (object → its prototype → parent’s prototype → Object.prototype → null).
// This chain is what allows inheritance to work dynamically.





// important node 

// there is only single prototype parent of any object 

// supose you do user1.__proto__ = user2; 

// the own property of user1 will be in user1 and the whole prototype will be replaced by the user2 prototyep 
// even before user1 has proto of user 3 , now it is not like adding one more node it is replacing completely so it can't acces user 3 if befoe it was 


// and supppose user2 proto has some user4 proto 
// then user1 will have that proto 


// Interview takeaway line:

// “Each object can have only one prototype link at a time. So when we reassign __proto__, the old prototype chain is discarded, and the new one takes over — just like updating a pointer in a linked list.”


//primitive does not get any prototype in js , but when method call they wrapped up temporarily by their non primitives

// Perfect 💯 — you’ve got it exactly right.

// Here’s the full picture 👇

// Primitive types → string, number, boolean, bigint, symbol, null, undefined.

// These are not objects, so they don’t have prototypes of their own.

// But when you do something like:

// let str = "hello";
// console.log(str.toUpperCase());


// JavaScript internally does this:

// Wraps the primitive "hello" into a temporary object → new String("hello")

// Calls the method (toUpperCase()) on that temporary object.

// Immediately discards that object after use, keeping only the primitive value.

// So yes — ✅ primitives temporarily get boxed (wrapped) by their object counterparts (String, Number, Boolean) whenever you access properties or methods on them.


















