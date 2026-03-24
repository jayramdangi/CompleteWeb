
// C++ is compile time 

// what does this means 

// it takes full file 
// compiles it and convert it to machine code 

// this machine code is run by the cpu 
// that phase is run time 


// so first phase compile time 
// second phase run time 
// binary given to cpu 


// java is compile time and interpreted bth uses jit


// compile time checks 
// syntax errors 
// so c++ in compile time checks 
// syntax erros and assigned value to the wrong datatype 



// what happens with javascript 

// js was first interpreter language 
// in history in spider monkey 

// it does not compile it executes line by line 
// give one line give to cpu 
// execute it 
// no intermediate 

// that is why js is slower then the c++
// due to context swithcing 
// c++--> compile--> machineCode --> runtime->cpu
// sath me de diya cpu ko pura code 


// so interpreter language executes line by line 
// give cpu one by one 

// so js was so slow before 



// so how we optimizes it 


// google  optimizes it with it's v8 engine 

// it converted it from jit 
// interprted to just in time 


// what is just in time 

// it is combination of compile time and interpreted 

//  it works as the interpreted lang only 
// gives cpu to one by one 
// but if some function is calling again and again 
// so first time it treat it as a interpreted but it converts this function as a machine code now if this function is called again it give this machine code to the cpu 
// so 

// js engine job is till machine code to this all 

// so it is interpreted lang only but optimized with this above 
// so it is just in time 

// what is platfrom dependent and platfrom independent 

// c, c++ are dependent
// javascript , java are platfrom independent 

// so jit is it gives binary code machine code for the things hot 



// Platform dependent language → code runs only on the OS/platform it was compiled for.
// Platform independent language → same code can run on any OS without recompilation.

// 🔹 Platform Dependent

// Languages that generate machine code directly for a specific OS/CPU.
// ➡️ Example:

// C, C++ → compiled into .exe (Windows) or ELF (Linux).

// You must recompile for different platforms.

// 🔹 Platform Independent

// Languages that run on a virtual machine or interpreter layer.
// ➡️ Example:

// Java → compiles to bytecode (.class) → runs on JVM (Java Virtual Machine).

// Python and JavaScript → interpreted or JIT compiled → work across platforms.


// more on platform , dependent and independent 

// machine code is platform dependent 
// os machine code can't execute on windows complied on mac 
// depends on system architecture 

// macbook reads 8 bit at a time 
// windows reads 10 bit at a time 
// so machine code is compiled with machine 
// so meaning will be different for different languages 
// so c++ convert into machine code that runs on same machine only 

// java is platfrom independent 
// so actually java convert into bytecode 
// javac compiles Java code into platform-independent bytecode, and then the JVM interprets or JIT-compiles that bytecode into platform-dependent machine code at runtime.
//In JavaScript, the V8 engine takes JS code, parses and compiles it into bytecode, then JIT-compiles frequently used parts into machine code — all at runtime (no separate compile step).

// in js we have to give just code only browser or node.js understands this 
// there is no machine code here 

// typescript is just converts to the javascript 
// we don't run it 
// so it is called 
// transpilation process
// transpiler 
// converting from one language to the other language 






// JavaScript (via V8) doesn’t immediately convert every line to machine code — it starts by interpreting everything, then JIT-compiles only hot (frequently used) functions or code paths into machine code.

// Let’s break that simply 👇

// ⚙️ How V8 (and JIT in general) handles JS code
// 🧩 Step 1: Parse → Bytecode

// When JS code is first loaded:

// V8 parses it into an AST (Abstract Syntax Tree).

// Then Ignition (interpreter) converts it into bytecode, which starts executing immediately.

// At this stage — no machine code yet.
// ✅ Fast startup.
// ⚠️ Slower execution (interpreted).

// 🧩 Step 2: Profile “hot” code

// While executing bytecode, V8 monitors:

// Which functions run often

// Which loops repeat many times

// What data types are passed to them

// That’s called profiling.

// 🧩 Step 3: Optimize (JIT Compile)

// If a function or loop runs repeatedly, V8 decides:

// “This code is hot. Let’s optimize it.”

// Then:

// TurboFan (the JIT compiler) compiles that specific function or loop to native machine code.

// Next time that function runs — it skips interpretation and runs the compiled machine code directly. ⚡

// 🧩 Step 4: Deoptimization (if needed)

// If the assumptions (like variable types) change,
// V8 throws away the machine code and falls back to interpreted bytecode.

// Example:

// function add(x, y) {
//   return x + y;
// }

// add(2, 3);     // optimized as number addition
// add("2", "3"); // now needs string concat, so deoptimized

// 🧠 In short:
// Phase	Type of Code	Explanation
// Initial run	Bytecode (interpreted)	Every line runs via Ignition
// After profiling	Machine code (compiled)	Hot functions compiled by TurboFan
// If behavior changes	Deoptimized	Back to bytecode
// ⚡ Key takeaway:

// JS doesn’t JIT every line — it JITs only frequently executed (hot) code paths or functions to balance speed and memory.

// This hybrid model =
// 🚀 Fast startup (interpretation) + ⚡ High performance (JIT compiled hot code).


// ⚙️ If interpreted languages are slower — why do we even use them?

// Because speed of development often matters more than speed of execution.

// 🧠 1. Interpreted languages trade raw speed for flexibility
// Compiled (C++, Rust, etc.)	Interpreted (Python, JS, etc.)
// Fast execution	Fast development
// Needs compilation step	Runs instantly (no build step)
// Harder debugging	Easier debugging (line-by-line)
// Less flexible	Very flexible, dynamic typing
// Low-level control	High-level abstraction

// So:

// ⚡ Compiled → optimized for machines
// 💡 Interpreted → optimized for humans