// 🔹 2. Built-in Prototypes (String, Number, Array, etc.)

// Yes, JavaScript provides prototypes for all built-in types:

// String.prototype → gives access to .toUpperCase(), .slice(), etc.

// Number.prototype → gives access to .toFixed(), .toExponential(), etc.

// Array.prototype → gives access to .map(), .splice(), .forEach(), etc.

// Whenever you call a method like arr.splice() or str.toUpperCase(),
// JavaScript looks it up in that type’s prototype.

// 🔹 3. Prototype Chain Relation

// All built-in prototypes eventually inherit from Object.prototype.
// That’s why all of them have their internal [[Prototype]] (or __proto__) as Object.prototype.

// Example chains:

// [1, 2, 3] → Array.prototype → Object.prototype → null
// "jay"     → String.prototype → Object.prototype → null
// 10        → Number.prototype → Object.prototype → null


// So yes — Array.prototype.__proto__, String.prototype.__proto__,
// and Number.prototype.__proto__ all point to Object.prototype.


// 🔹 Primitive Wrapping Concept in JavaScript

// When you use a primitive (like a string, number, or boolean) and try to access its property or method,
// JavaScript automatically wraps it inside a temporary object (a wrapper object) so that you can use prototype methods.

// Example:

// let str = "jay";
// console.log(str.toUpperCase());


// 👉 Internally, JavaScript does:

// new String(str).toUpperCase(); // Temporary wrapper object


// After .toUpperCase() runs, that temporary object is immediately destroyed,
// and the primitive value ("jay") remains unchanged.

// 🧩 Wrapper Objects:
// Primitive Type	Wrapper Object
// String	new String()
// Number	new Number()
// Boolean	new Boolean()
// Symbol	new Symbol()
// BigInt	new Object(BigInt) (rarely used)
// 💬 Summary Line:

// Primitives are not objects, but when we access a method or property on them,
// JS temporarily wraps them into their respective object wrapper to use prototype methods,
// and then discards that wrapper immediately.


// 🔹 Difference Between new String("jay") and "jay"
// 1️⃣ new String("jay")

// Creates a String object (non-primitive).

// It directly inherits from String.prototype.

// So this value has permanent access to all string methods.

// Example:

// let str1 = new String("jay");
// console.log(typeof str1); // "object"
// console.log(str1.__proto__ === String.prototype); // true

// 2️⃣ str = "jay"

// Creates a primitive string, not an object.

// It does not have its own __proto__ link permanently.

// But when you access a method like .toUpperCase(),
// JS temporarily wraps it inside a new String("jay") object just for that line,
// and then destroys it.

// Example:

// let str2 = "jay";
// console.log(typeof str2); // "string"
// console.log(str2.toUpperCase()); // Works — because of temporary wrapper

// 🧩 Summary:

// "jay" → primitive, temporarily wrapped when needed.

// new String("jay") → object, permanently has access to String.prototype.

// Wrapper helps primitives borrow methods from String.prototype,
// but they don’t actually store those methods.

// So yes — your line is correct 👇

// When we create with new String, it permanently gets String.prototype.
// When we just write "jay", it’s primitive — it only gets temporarily wrapped when a method is called.