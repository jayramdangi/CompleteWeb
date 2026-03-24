

/// now what happens actually 

let arr = [1,2,3,4,5]; 

// now the arr.__proto__ == Array.prototype
console.log(arr.__proto__ == Array.prototype)
// true; 

// now this Array.prototype has the properties of push pop and all 
// we can't give this to every array so all the arrays look in the prototype for their properties due to memory 


// arr.__proto__proto__ is also object 
// matlabl Array ka prototype object ke prototype se value inherit karta hai 

console.log(arr.__proto__.__proto__ == Object.prototype); 

console.log(arr.__proto__.__proto__.__proto__==null); 

// so null is on the top of the hierarchy of the prototype chaingin 


// now how the things works 

// matlab proto actually me ek object 

// the prototype chaingin is this only 
// arr-> Array.prototype --> Object.prototype --> null 


// so how does this property access 
// first look at the arr 
// then look up at it's proto until it reaches null 


// and each has only one proto 

// “Directly modifying __proto__ (like setting it to Array.prototype) can cause prototype pollution or unpredictable behavior, because it changes the internal inheritance structure. That’s why the syntax looks odd — it’s intentionally discouraged and replaced by Object.setPrototypeOf(obj, protoobj).”; 

// const user1 = { name: "jay" };
// user1.__proto__ = Array.prototype;

// user1.push(10); // works! but weirdly
// console.log(user1); // { '0': 10, name: 'jay', length: 1 }








