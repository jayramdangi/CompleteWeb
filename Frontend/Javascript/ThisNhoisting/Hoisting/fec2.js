// Let’s break this down clearly and simply, step-by-step, for how function parameters (arguments) behave in both phases of execution.

// We’ll take this small code example 👇

// let a = 20;

// function f(a, b) {
//   let c = 30;
//   a = 10;
// }

// f(5, 6);

// 🧩 Step 1: Global Execution Context (GEC)
// 🔹 Memory Creation Phase (Hoisting)

// JS scans the global scope.

// Identifier	Memory	Initial Value
// a	declared (let)	uninitialized (TDZ)
// f	function	full function definition

// No value assigned yet, no function executed yet.

// 🔹 Code Execution Phase

// a = 20; → assigns 20 in global memory

// f(5, 6); → creates a new Function Execution Context (FEC) for f.

// 🧠 Step 2: Function Execution Context (FEC) for f(5, 6)

// Whenever a function is called, JS creates a new local environment.
// This also has two phases:
// 👉 Memory Creation
// 👉 Code Execution

// 🔹 (A) Memory Creation Phase (inside function)

// During this phase, JS does 3 things:

// Creates local memory (Variable Environment) for f

// Allocates memory for all parameters & local variables

// Links outer scope (lexical environment)

// Let’s see the memory:

// Name	Value
// a (parameter)	gets argument 5
// b (parameter)	gets argument 6
// c (local variable)	undefined

// ✅ Important:

// Parameters are like local variables, created automatically during memory phase.

// Their values are immediately initialized with the arguments when the FEC is created — not later.

// So right after memory phase,
// a = 5, b = 6, c = undefined.

// 🔹 (B) Code Execution Phase (inside function)

// Now line-by-line execution starts inside f:

// let c = 30; → assigns 30 to existing c

// a = 10; → changes local a from 5 → 10
// (does not touch global a)

// After f() finishes → its FEC is destroyed.

// 🧩 Step 3: After Function Ends

// Global a is still 20
// because local a (parameter) was a separate memory cell.

// ✅ Summary Table
// Phase	What happens to function parameters
// Memory Creation (inside FEC)	Parameters a, b created and immediately initialized with arguments (5, 6)
// Code Execution (inside FEC)	Function body runs; can reassign parameters or locals
// After FEC destroyed	Local memory (including parameters) is deleted; globals remain unchanged
// 💡 Easy to remember:

// Parameters are created like local variables

// They get values immediately when the function is invoked

// All happens inside the function’s own execution context

// Would you like me to add what happens if arguments are missing or extra (e.g., f(5) or f(5,6,7))? That shows how JS handles undefined or ignored params internally.


// simply means function arg gets memory and declaration both in the memory execution phase only 
// not in the code execution phase and also in memory creation only they gets intialized with the params 

// that is why when we pass the arg they don't change the global varialbe 
// but when we don't pass and access the global variable they change their variable 

