// Strict Mode vs Non-Strict Mode in JavaScript
// 🔹 1. Introduction

// Strict mode was introduced in ECMAScript 5 (ES5) to make JavaScript code more secure, cleaner, and easier to debug.

// It changes some silent errors into throw errors and prevents unsafe actions.

// You enable it by writing "use strict"; at the top of a script or function.

// 🔹 2. Enabling Strict Mode

// Globally (entire script)

// "use strict";


// Locally (inside a function)

// function test() {
//   "use strict";
//   // strict mode applies only here
// }

// 🔹 4. Advantages of Strict Mode

// Prevents creation of accidental global variables.

// Makes debugging easier (throws visible errors).

// Protects from overwriting important global properties.

// Increases code security and predictability.

// Encourages writing cleaner and more maintainable code.
//"use strict";

// x = 10;       // ❌ Error: x is not declared
// delete Object; // ❌ Error: cannot delete built-in object


// 🔹 6. Summary

// Non-strict mode → older, more flexible, but error-prone.

// Strict mode → modern, safer, and should be used in all new code.


// 🔹 3. Key Differences Between Strict and Non-Strict Mode

// Undeclared Variables

// Non-strict: You can use a variable without declaring it — it becomes global automatically.

// Strict: ❌ Not allowed. You must declare every variable using var, let, or const.

// Deleting Variables or Functions

// Non-strict: Deleting a variable or function does nothing (ignored silently).

// Strict: ❌ Throws an error if you try to delete a variable, function, or object property that can’t be deleted.

// Duplicate Parameter Names

// Non-strict: Allowed in functions (e.g., function f(a, a){} is valid).

// Strict: ❌ Not allowed — throws a syntax error.

// Value of this in Functions

// Non-strict: this refers to the global object (window in browsers, global in Node.js).

// Strict: this is undefined if not explicitly set (prevents accidental global access).

// Assignment to Read-only Properties

// Non-strict: Ignored silently.

// Strict: ❌ Throws a TypeError.

// Assignment to Non-writable Globals (like undefined, NaN)

// Non-strict: Ignored silently.

// Strict: ❌ Throws a TypeError.

// Octal Literals (like 0123)

// Non-strict: Allowed and interpreted as octal (base-8).

// Strict: ❌ Not allowed.

// with Statement

// Non-strict: Allowed (though not recommended).

// Strict: ❌ Completely disallowed — throws an error.

// Behavior of eval()

// Non-strict: Variables created inside eval() can leak into the outer scope.

// Strict: Variables inside eval() stay local to eval only.

// Reserved Future Keywords

// Non-strict: You can use future reserved words (like implements, package, interface, etc.) as identifiers.

// Strict: ❌ Not allowed — throws an error.

// Function Declarations Inside Blocks

// Non-strict: Sometimes allowed depending on browser/engine.

// Strict: ❌ Not allowed except at the top level or inside another function.

// Would you like me to combine all sections (1–6) into one final, copy-ready note version?


// In non-strict mode, when you write:
// x = 20;

// and x was never declared, then —
// 👉 JavaScript automatically creates a global variable using var behind the scenes (not let or const).
// So effectively:
// var x = 20; // (done implicitly at the global scope)

// 🔹 Summary:


// ✅ In non-strict mode → acts like var (global variable).


// ❌ In strict mode → throws ReferenceError: x is not defined.




