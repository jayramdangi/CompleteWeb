// how function call is executed 



// Event-Loop → Call Stack → V8: Detailed Step-by-Step Notes


// Async work finishes in the browser / Node (Web API / Node API)


// Example sources: setTimeout, XHR/fetch completion, DOM events, file I/O, etc.


// The API handler does not execute JS; it only prepares the callback and hands it off to a queue.




// Callback is placed into a queue (task queue / callback queue)


// The callback stored is a reference to the function object (plus any bound args/closure).


// There can be multiple queues: macro-task queue (setTimeout, setInterval, I/O) and microtask queue (Promises).


// Important: callbacks wait here until the event loop decides to move them.




// Event Loop watches the Call Stack


// It repeatedly checks: Is the Call Stack empty?


// If the stack is not empty, the event loop waits (other JS is still running).


// Once the stack is empty, the event loop selects the next ready callback (microtasks often get priority) and pushes the function reference onto the Call Stack.




// Function reference is now on top of the Call Stack


// At this moment the Call Stack holds a pointer/reference to that function call.


// Nothing has executed yet; the function is queued for execution by V8.




// V8 creates the Execution Context for that function


// Creation details (what V8 sets up):


// LexicalEnvironment (for let/const) and VariableEnvironment (for var).


// Scope chain linking to outer/parent scopes (closure support).


// this binding for the call.


// Arguments object (if needed).


// Hoisting behavior: function declarations and var are initialized (let/const in TDZ).




// The execution context is a structured object in memory; the Call Stack holds a reference to it.




// Execution context is associated with that function on the stack


// Now V8 has both: the function reference on the stack top and its freshly created execution context.


// All lookups (variables, functions) during execution use this context (and its scope chain).




// V8 executes the function line-by-line


// Code inside the function runs synchronously until it:


// Returns,


// Throws an error, or


// Calls more functions (which push new contexts on top).




// If the function schedules new async work (e.g., sets another setTimeout or returns a Promise), that async work goes to Web APIs / queues — not executed immediately on the stack.




// On function completion V8 pops the execution context


// The top execution context reference is removed from the Call Stack.


// Control returns to the previous execution context (if any).


// The now-unreferenced execution context becomes eligible for garbage collection (when no references remain).




// Garbage collection & resource cleanup


// Memory used by the context (local variables no longer referenced) may be reclaimed later by the engine’s GC.


// The function object itself may persist if it’s stored somewhere (closures, caches).





// Extra notes / gotchas (advanced)


// Microtasks (Promises): microtask callbacks are processed before the next macrotask; event loop drains microtask queue after each macrotask. This affects ordering (Promise.then runs before a setTimeout callback scheduled at same time).


// Call Stack contains references to Execution Contexts, not full copies; think of stack entries as pointers to context objects in memory.


// Event Loop does not create execution contexts — it only moves callbacks from queues into the Call Stack; V8 creates the context when it sees the function on the stack.


// Synchronous function calls (normal foo() calls) follow the same context creation steps but are initiated directly by currently executing JS (no queueing).



// Tiny example (flow)
// console.log("A");

// setTimeout(() => console.log("B"), 0);

// Promise.resolve().then(() => console.log("C"));

// console.log("D");

// Execution order with explanation:


// "A" printed (GEC executing).


// setTimeout callback goes to macrotask queue.


// Promise.then callback goes to microtask queue.


// "D" printed. Global code finished → Call Stack empty.


// Event loop first drains microtask queue → pushes Promise callback → V8 creates its context → prints "C".


// Then event loop takes next macrotask → pushes setTimeout callback → V8 creates its context → prints "B".
// Final output: A D C B



// If you want, I can convert this into a one-page printable note (PDF) or draw a tiny diagram showing Call Stack, Web APIs, queues, and Event Loop. Which one do you want?


// ⚙️ When is the FEC (Function Execution Context) actually created?
// 🧠 Step-by-step sequence (accurate)

// 1️⃣ Async function (callback) finishes waiting

// Example: a timer completes, or a Promise resolves.

// Its callback reference moves from the Web API → to the Task Queue.

// 2️⃣ Event loop checks the Call Stack

// If it finds the stack empty (except GEC), it takes the callback from the queue.

// 3️⃣ Event loop pushes the callback’s function reference into the Call Stack.
// 👉 At this exact instant — only the function reference is pushed, not the FEC yet.

// Think of it as:

// Stack: [ GEC, callbackFn() reference ]


// 4️⃣ V8 engine notices that a new function call is on top of the stack

// Now, and only now, V8 creates the Function Execution Context (FEC) for that function.

// 5️⃣ V8 attaches that FEC to the top function reference (the one just pushed).

// Inside it, V8 sets up:

// LexicalEnvironment

// VariableEnvironment

// this binding

// Hoisting (var/function)

// Scope chain reference

// 6️⃣ V8 executes the function code line by line inside that context.

// 7️⃣ When the function finishes,

// FEC is popped off from the Call Stack.

// Memory for that context is later reclaimed (if no closures).

// ⚙️ So the answer to your exact doubt

// “When the event loop pushes the function to the call stack, is the FEC created at that time or when V8 pops it from the stack?”

// ✅ It’s created immediately after the push, not at the time of popping.

// ❌ It is not created when popping — popping happens after execution completes.
// ✅ Creation happens just after being pushed and before execution.

// 🪜 Visual Timeline
// Event Loop picks callback →
// Push callbackFn ref to Call Stack →
// V8 detects top of stack = callbackFn →
// V8 creates FEC →
// Execute callbackFn →
// Pop FEC from stack.

// 🧩 Quick summary points for notes

// Event loop only pushes function reference, not its FEC.

// V8 creates FEC immediately after it’s pushed, before execution.

// Execution happens inside that FEC.

// Popping occurs after execution, not before.

// Popping removes both function reference + its execution context from the stack.

// 4️⃣ Scope Chain Linking

// Now when greet() executes:

// V8 looks for name inside FEC → not found

// Goes to parent scope → the outer reference points to GEC

// Finds name = "Jayram" in GEC

// Uses that value

// 🧩 That’s why functions can access global variables,
// because of the lexical (static) scope chain created at compile time.


let a = 20; 

function f (a)
{
    a=10; 
}
f(); 

console.log(a); 
// will be 20 
// a will not be changed then how memory is assigneing 

let b = 20; 
function f()
{
    b=10; 
}
f();
// will be 10 ;;

// if passed as a arg then it will be pass by value it taken from the scope then it will be the 
// pass by refernce 





// 🧩 1️⃣ Example 1:
// let a = 20; 

// function f(a) {
//     a = 10; 
// }

// f(); 
// console.log(a); // 20

// 🧠 Step 1: Memory Phase (GEC)
// Identifier	Memory	Value
// a	variable	undefined
// f	function	definition
// ⚙️ Step 2: Execution Phase

// a = 20

// f() is called → creates a new FEC.

// 🧩 Inside Function Execution Context (FEC)
// Name	Value
// parameter a	undefined (because no argument was passed)

// Then inside function:

// a = 10;


// This assigns 10 to local parameter a (inside FEC).
// It does not affect global a, because both are different memory locations.

// After f() finishes → FEC is destroyed.

// Global a remains 20.

// ✅ Output: 20

// 🧩 2️⃣ Example 2:
// let b = 20; 

// function f() {
//     b = 10; 
// }

// f(); 
// console.log(b); // 10

// 🧠 Step 1: Memory Phase (GEC)
// Identifier	Memory	Value
// b	variable	undefined
// f	function	definition
// ⚙️ Step 2: Execution

// b = 20

// Call f() → creates FEC

// 🧩 Inside FEC

// There is no local variable b and no parameter in function.

// So when JS executes b = 10;
// 👉 It searches for b in local scope → not found
// 👉 Looks up in global scope → finds b = 20
// 👉 Updates it to 10

// ✅ Global b is changed to 10

// ✅ Output → 10

// 🎯 Key Concept Summary
// Case	Function Has Parameter?	Local variable created?	Affects global?	Result
// f(a) with param a	✅ Yes	✅ Local copy	❌ No	global stays 20
// f() without param, uses global	❌ No	❌ Uses global	✅ Yes	global changes to 10
// 💡 In simple words:

// Passing as argument → pass by value → local copy → doesn’t change global.

// Accessing directly from outer scope → pass by reference (conceptually) → modifies global.


// When JS encounters a = 20; (an assignment statement, not a declaration),
// does it check for a in the memory creation phase or during the code execution phase?

// ✅ Short Answer:

// 👉 It checks and resolves a only during the code execution phase, not in the memory creation phase.

// 🧠 Let’s break this down step-by-step

// We’ll take this example:

// let a = 20; 

// function f() {
//     a = 10; 
// }
// f();

// 🔹 1. Memory Creation Phase (Hoisting)

// This phase does not execute assignments — it only:

// allocates space for declarations, and

// sets up scope/environment references.

// Identifier	Status	Notes
// a	created (uninitialized — TDZ)	from let a
// f	function stored	from function declaration

// So far:
// a = 20 is not yet executed, only a is created (without value).

// 🔹 2. Code Execution Phase (Line-by-Line Execution)

// Now the JS engine starts running actual statements, and this is when:

// a = 20;


// is executed.

// Now here’s the crucial part 👇

// When this line executes:

// JS tries to resolve the identifier a (find its reference)
// → it looks inside the current Lexical Environment (the global one here).
// → finds the variable a that was created earlier during memory phase.

// JS assigns the value 20 to that memory cell.

// So yes — the check for a happens during code execution phase,
// but it checks against the variable environment built during the memory phase.

// 🧩 So to be exact:
// Phase	What happens
// Memory phase	a declared, memory reserved, uninitialized (TDZ)
// Execution phase	a = 20 runs → engine looks up global memory → finds a → assigns 20
// 🧠 Key insight

// 👉 Assignments (=) are runtime actions.
// They never happen during hoisting (memory phase).
// But they do depend on the memory layout prepared during hoisting.

// So when you write:

// a = 20;


// → lookup for a happens during execution,
// → resolution (scope check) is based on what was registered during hoisting.

// 🪞 Analogy

// Think of memory creation as making lockers with names on them (like a, f, etc.).
// Then code execution is when you actually put values inside those lockers.
// When you do a = 20, the engine checks during execution which locker “a” belongs to, and puts 20 there.

// ✅ Conclusion:

// a = 20; does not assign any memory during memory creation phase.
// During code execution phase, JS checks the scope chain → finds the existing memory reference for a → assigns value 20.