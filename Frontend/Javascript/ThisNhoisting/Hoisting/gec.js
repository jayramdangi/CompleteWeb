// 🌍 Global Execution Context (GEC) — Step-by-Step Breakdown
// 1️⃣ Code enters JavaScript Engine (V8)

// When you run a JS file (e.g., node app.js or browser loads <script>),
// the V8 engine gets the entire source code as input.

// Before executing anything, V8 prepares the environment — i.e., creates the Global Execution Context.

// 2️⃣ GEC is the very first Execution Context

// It is created even before any code starts running.

// There can be only one Global Execution Context per program (per file).

// It represents the global scope of your program.

// 3️⃣ Creation phase (Memory allocation / Hoisting)

// When GEC is created, V8 goes through a Memory Creation Phase (a.k.a. Hoisting phase):

// ✅ What happens here:

// Memory is allocated for variables, functions, and objects.

// Function declarations are fully stored (entire function body).

// Variables declared with:

// var → initialized with undefined

// let / const → memory allocated but kept in Temporal Dead Zone (TDZ)

// A global object is created automatically:

// In browser → window

// In Node.js → global

// A special variable this is created and points to that global object.

// The LexicalEnvironment and VariableEnvironment are created for the global scope.

// 🧠 Note:
// This phase just prepares memory, no line of code runs yet.

// 4️⃣ Execution phase (Code runs line-by-line)

// Now V8 starts executing your code line by line (synchronously):

// ✅ What happens here:

// Values are assigned to variables (replacing undefined).

// Function bodies are skipped until called (only executed when invoked).

// Each time a function is called:

// A new Execution Context is created for that function.

// That context is pushed onto the Call Stack above the GEC.

// 5️⃣ Call Stack management

// GEC always stays at the bottom of the Call Stack.

// All function contexts are pushed above it as they are called.

// When all functions finish execution, they are popped off, and finally:

// Only GEC remains in the stack.

// 6️⃣ End of program

// When the program finishes running:

// The Global Execution Context is popped out of the Call Stack.

// JS engine’s memory related to that context is cleared (after GC).

// The program terminates.

// 7️⃣ Components of the GEC
// Component	Description
// Global Object	Created automatically; provides global APIs (window, global, etc.)
// this	Points to Global Object in non-strict mode; undefined in strict mode
// Lexical Environment	Contains identifiers (let, const) and references to outer scopes
// Variable Environment	Contains var declarations
// Outer Environment Reference	Points to null (no parent scope for global)
// 8️⃣ Example for understanding
// var a = 10;
// let b = 20;

// function greet() {
//    console.log("Hello World");
// }

// console.log("Start");
// greet();


// Step-by-step in GEC:

// Creation phase:
// Identifier	Memory Value
// a	undefined
// b	(in TDZ)
// greet	function reference
// this	→ window/global
// Global Object	created
// Execution phase:

// a = 10

// b = 20

// console.log("Start") → prints "Start"

// greet() → new Function Execution Context created, pushed above GEC.

// After greet() finishes, its context popped → GEC remains.

// 9️⃣ Once everything done:

// GEC also popped out when execution ends.

// Event loop then continues if async tasks exist (e.g., setTimeout callbacks).

// 10️⃣ Summary (for quick notes)

// 🔹 GEC is created first by V8 before any code runs.

// 🔹 Handles memory allocation for all global variables & functions.

// 🔹 It stays at the bottom of the Call Stack.

// 🔹 Each function call creates a new context above it.

// 🔹 At the end, GEC is cleared after program finishes.

// Would you like me to make a small diagram (showing Global Context → Call Stack → Function Contexts) for these notes? It’ll visually lock this concept in your memory forever.






// ⚙️ When Event Loop Checks “Is Call Stack Empty?”
// It ignores the GEC — focuses only on other function contexts.

// Here’s why 👇

// 🧠 1️⃣ The GEC (Global Execution Context) is always at the bottom

// It is created once when your JS file starts.

// It stays in the Call Stack’s base until the entire script finishes.

// So, even when the stack is “empty” (from your code’s point of view), the GEC is still technically there — but the event loop doesn’t count it.

// ⚙️ 2️⃣ What event loop really checks

// The Event Loop continuously checks:

// “Are there any other execution contexts (besides GEC) currently running?”

// If only GEC is there and it’s idle (done executing),
// → the stack is considered “empty”
// → then event loop picks the next callback from the queue (e.g., a setTimeout callback or a promise .then()).


























