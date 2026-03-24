

// the functions of the object like hasOwnProperty and toString will be same for all 


// but how will it be stored in memory depends on the browseer , every browser has different 


// now obj = {name:"rohit", age:30}; 

// how v8 stores this in memory 


// so here comes the optimization techniques 

// so it uses the hashing techniquess 
// suppose if the memory is of 10 bytes from o to 9 
// if we modulo with 10 we can generate all number form 0 to 9 



// but leave it not asked in interview



// why should we avoid assigning prototype 

// because it will make one level link hierarchy 
// if you have to create4 

const obj5 = Object.create(obj1); 


//🔹 Why Use Object.create() When We Can Use __proto__?
// 🧠 1️⃣ __proto__ is informal / legacy, while Object.create() is standard and safe.

// __proto__ was never part of the original ECMAScript standard.

// It was added later just for browser compatibility (so older code still worked).

// But now, it’s considered deprecated and should not be used in production code.

// Object.create() is the official, standard, and safe way to set up prototypes.

//⚠️ 3️⃣ Problems with __proto__

// Not supported in all JS engines (older versions)

// Slower — changing the prototype of an existing object breaks optimization.

// Harder to maintain — can lead to bugs in large systems.

// Deprecated — ES6 discourages its use.

// 🧠 5️⃣ Conceptually:

// __proto__ → manually re-links one existing object to another.

// Object.create(proto) → creates a fresh object with that proto built-in.

// So, instead of patching something already made (like __proto__ does),
// Object.create() gives you a clean inheritance from the start.

// 🔹 Object.create() vs structuredClone() — Why Both Exist & Their Different Needs

// Even though both seem to “use another object” somehow,
// they serve completely different purposes 👇

// 🧠 1️⃣ Object.create() — Creates Inheritance / Prototype Link

// It doesn’t copy properties.

// It just links a new object to another object’s prototype.

// So, the new object can access the parent’s properties and methods through prototype chain (not by actual copy).

// Example:
// const user = { greet() { console.log("Hi!"); } };

// const student = Object.create(user); // student inherits from user
// student.name = "Jay";

// student.greet(); // "Hi!" ✅
// console.log(student); // { name: "Jay" }


// 🧩 Here, student doesn’t own greet().
// It just accesses it from its prototype (user).

// ⚡ 2️⃣ structuredClone() — Creates Deep Copy

// It makes a completely new, independent copy of the object (and all nested objects).

// No prototype relationship — just pure data duplication.

// Example:
// const user = { name: "Jay", info: { age: 21 } };
// const clone = structuredClone(user);

// clone.info.age = 30;

// console.log(user.info.age); // 21 (unchanged ✅)


// 🧩 Here, clone and user are completely separate objects,
// no prototype link — just two independent copies.

// 🎯 3️⃣ So, the Need for Object.create() is:

// To create objects that share behavior (methods) through a prototype chain,
// not just to copy data.

// Example use case:

// const Animal = { speak() { console.log(this.sound); } };
// const dog = Object.create(Animal);
// dog.sound = "Woof";
// dog.speak(); // Woof ✅ (inherited method)


// If you used structuredClone(Animal) instead,
// dog would have its own copy of speak(), not shared —
// and wouldn’t stay connected if the parent changes.

// 🔍 4️⃣ Key Difference in One Line:
// Feature	Object.create()	structuredClone()
// Purpose	Inheritance	Copying
// Relationship	Prototype link	No link
// Shared methods	Yes	No
// Deep copy	❌	✅
// Used in	OOP, prototypal design	Data transfer, immutability
// 💬 Interview Line:

// “Object.create() is for inheritance and behavior sharing using the prototype chain,
// while structuredClone() is for deep data duplication without any prototype relation.
// One links objects; the other copies them.”



//s o change the prototype by .create 




