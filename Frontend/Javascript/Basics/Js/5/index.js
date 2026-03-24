// 🌿 Functional Programming in JavaScript — Deep Explanation
// 1️⃣ Core Concept
// oop and functional programming are padigm not tech stack 
// js is functional java is oop based more
// when we have to dealt more with data we should go with functional programming 
/// and when we have games or real entiites like banknign we should go with oops

// Functional programming (FP) is a programming paradigm that focuses on building programs using pure functions and immutable data.

// The main goal is to avoid side effects and ensure that every function behaves like a mathematical function — same input → same output, every time.

// JavaScript supports FP because functions are first-class citizens, meaning functions can be:

// Stored in variables

// Passed as arguments

// Returned from other functions

// 2️⃣ Main Principles of FP

// Pure Functions

// The function’s output depends only on its input.

// It does not modify any external state or variable.

// Example:

// function add(a, b) { return a + b; } // Pure


// Immutability

// Data is never changed directly.

// Instead of modifying an array or object, you create a new copy.

// Example:

// const newArr = oldArr.map(x => x * 2);


// First-Class Functions

// Functions are treated like normal values (numbers, strings, etc.).

// You can assign them to variables, store in objects, or pass around.

// Example:

// const greet = () => console.log("Hello");
// setTimeout(greet, 1000);


// Higher-Order Functions (HOFs)

// Functions that take other functions as arguments or return them.

// Examples in JS: map, filter, reduce, forEach, etc.

// Example:

// const numbers = [1, 2, 3];
// const doubled = numbers.map(x => x * 2);


// Function Composition

// Combining small, simple functions to form more complex logic.

// Example:

// const double = x => x * 2;
// const square = x => x * x;
// const doubleThenSquare = x => square(double(x));


// No Side Effects

// A function should not alter variables, objects, or data outside its scope.

// Avoid modifying global variables or function arguments.

// Declarative Style

// FP focuses on what to do, not how to do it.

// You describe transformations instead of writing loops.

// Example:

// // Imperative (how)
// let sum = 0;
// for(let i=0; i<arr.length; i++) sum += arr[i];

// // Declarative (what)
// const sum = arr.reduce((a,b)=>a+b);

// 3️⃣ Example: Functional Style vs Imperative Style
// // Imperative style
// let result = [];
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] % 2 === 0) result.push(arr[i] * 2);
// }

// // Functional style
// const result = arr.filter(x => x % 2 === 0).map(x => x * 2);


// 👉 The functional version is shorter, cleaner, and avoids side effects.

// 4️⃣ Advantages of FP

// Predictable behavior – functions always return the same result for the same input.

// Easier testing and debugging – no hidden state changes.

// Reusability – small, independent functions can be reused across programs.

// Parallel processing – easier since there’s no shared mutable state.

// Fewer bugs – immutability avoids accidental state changes.

// 5️⃣ Disadvantages

// May create more intermediate objects, affecting performance in large data cases.

// Sometimes less intuitive for beginners used to imperative loops.

// Not all problems map naturally to pure functions (e.g., I/O operations).

// 6️⃣ Summary (Interview One-liner)

// “Functional programming in JavaScript is a paradigm based on pure functions, immutability, and higher-order functions. It avoids side effects and focuses on building programs by composing simple, reusable functions.”


// 7️⃣ Real-World Example — API Data Processing using Functional Programming

// Imagine you fetched user data from an API and want to extract active users’ names in uppercase.

// Without Functional Programming (Imperative style)
// const users = [
//   { name: "jayram", active: true },
//   { name: "", active: false },
//   { name: "rahul", active: true }
// ];

// let activeNames = [];
// for (let i = 0; i < users.length; i++) {
//   if (users[i].active) {
//     activeNames.push(users[i].name.toUpperCase());
//   }
// }
// console.log(activeNames); // ["JAYRAM", "RAHUL"]


// Here you manually manage loops and arrays,

// You mutate activeNames using .push(),

// And the logic is mixed with control flow — less readable.

// With Functional Programming (Declarative & Pure style)
// const users = [
//   { name: "jayram", active: true },
//   { name: "aayushi", active: false },
//   { name: "rahul", active: true }
// ];

// const activeNames = users
//   .filter(user => user.active)        // pure: selects only active users
//   .map(user => user.name.toUpperCase()); // pure: transforms names

// console.log(activeNames); // ["JAYRAM", "RAHUL"]


// ✅ Explanation:

// .filter() → selects users with active: true (pure function).

// .map() → transforms each selected user’s name into uppercase (pure again).

// No mutation, no side effects, no manual loops — only transformations.

// The code reads like a data pipeline → “filter, then map.”

// 8️⃣ Key Takeaway

// Functional programming turns data flow into a clear pipeline of transformations.

// Each step focuses on what to do, not how to do it.

// Code becomes cleaner, testable, and bug-resistant.

// Perfect 🔥 — here’s a real-world asynchronous functional programming example that’s often discussed in JavaScript interviews.
// It shows how you can combine promises, .then() chaining, and functional array methods for clean, declarative code.

// 9️⃣ Real-World Asynchronous Example — Fetch & Transform API Data (Functional Way)
// Scenario:

// You have an API returning a list of users.
// You want to:

// Fetch the data.

// Extract only users who are active.

// Convert their names to uppercase.

// Log the final result.

// 🧠 Step-by-Step (Functional Chain)
// fetch("https://api.example.com/users")
//   .then(response => response.json())          // 1️⃣ Convert response to JSON
//   .then(users => users.filter(u => u.active)) // 2️⃣ Keep only active users (pure)
//   .then(active => active.map(u => u.name.toUpperCase())) // 3️⃣ Transform names (pure)
//   .then(names => console.log(names))          // 4️⃣ Output result
//   .catch(err => console.error("Error:", err)); // 5️⃣ Handle errors gracefully

// ✅ Why This Is Functional

// Each .then() returns a new value, not mutating anything.

// Each function inside .then() is pure — it just transforms data.

// No variable mutation, no shared state — everything flows through promises.

// The program reads like a pipeline of transformations:

// Fetch → Parse → Filter → Map → Output.

// 🔍 Equivalent Non-Functional (Imperative) Code
// fetch("https://api.example.com/users")
//   .then(response => response.json())
//   .then(users => {
//     let activeNames = [];
//     for (let i = 0; i < users.length; i++) {
//       if (users[i].active) {
//         activeNames.push(users[i].name.toUpperCase());
//       }
//     }
//     console.log(activeNames);
//   })
//   .catch(err => console.error("Error:", err));


// Here you:

// Use loops and mutable variables (activeNames).

// Mix logic + data flow, which makes debugging and extension harder.

// 🧩 Optional: Same Example using async/await (Still Functional Style)
// async function fetchActiveNames() {
//   try {
//     const response = await fetch("https://api.example.com/users");
//     const users = await response.json();

//     const activeNames = users
//       .filter(u => u.active)
//       .map(u => u.name.toUpperCase());

//     console.log(activeNames);
//   } catch (error) {
//     console.error("Error:", error);
//   }
// }

// fetchActiveNames();


// Still pure inside .filter() and .map().

// No mutation or side effects except logging.

// Easier to read — looks synchronous but still functional.

// 🔑 Key Takeaways

// Functional programming works beautifully even in asynchronous flows.

// .then() chaining or async/await allows sequential transformation of data.

// Using .filter(), .map(), and .reduce() keeps data transformations pure and declarative.

// Code becomes modular, testable, and easier to reason about.