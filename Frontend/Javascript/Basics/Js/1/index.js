
// why js 
// withouot js can you build calculator 

//  no js has logic , it is brain 
// which can think 
// which can calculate 
// which can take if else conditions 
// which can react 

// html css is like dead 



// 🧩 Type system = when & how variable types are checked

// 🟦 Statically Typed Languages
// ➡️ Type checking happens at compile time (before running).
// You must declare or fix variable types explicitly or through inference.
// 🧠 Example — C++, Java:
// int num = 10;   // type fixed as int
// num = "Hello";  // ❌ Compile-time error

// ✅ Advantages


// Errors caught early (before running)


// Faster execution


// Better IDE support (type hints, autocomplete)


// ❌ Disadvantages


// More verbose


// Less flexibility



// 🟩 Dynamically Typed Languages
// ➡️ Type checking happens at runtime (while running).
// Variables can change type anytime — type is bound to the value, not the variable.
// 🧠 Example — JavaScript:
// let data = 10;     // number
// data = "Hello";    // ✅ allowed
// console.log(data); // prints "Hello"

// ✅ Advantages


// Flexible, easy to write quickly


// No need to declare types


// ❌ Disadvantages


// Errors occur at runtime


// Harder to debug large codebases


// Slower (extra runtime checks)



// ⚡ Summary Table
// FeatureStatically TypedDynamically TypedType checkCompile-timeRuntimeType declarationRequired or inferredNot requiredFlexibilityLowHighExample languagesC, C++, Java, Go, TypeScriptJavaScript, Python, Ruby

// 💬 In short:

// 🧠 Statically typed → Type fixed before running.
// ⚙️ Dynamically typed → Type decided while running.

// And that’s why TypeScript exists — it adds static typing on top of JavaScript.



// 🧩 1. What is Compilation

// Compilation = translating entire code → machine code (binary) before execution.

// 🔹 Process:

// Source code (e.g. .cpp, .java)

// Compiler checks syntax & converts to machine code (or bytecode).

// CPU directly executes compiled machine code.

// 🔹 Example:
// int main() {
//    cout << "Hello";
// }


// The compiler (g++) converts this completely into native binary before running.

// ✅ Pros:

// Very fast execution (already machine code)

// Type checking early (compile-time errors)

// Good optimization by compiler

// ❌ Cons:

// Slower to build initially

// Not portable (binary tied to OS/CPU)

// ⚙️ Examples:

// C, C++, Rust, Go, Swift

// 🧩 2. What is Interpretation

// Interpreter reads and executes line-by-line or statement-by-statement at runtime.

// 🔹 Process:

// Source code → directly fed to interpreter.

// Interpreter reads → converts → executes immediately.

// 🔹 Example:
// print("Hello")


// Python interpreter reads the line, translates it to bytecode, and executes on-the-fly.

// ✅ Pros:

// Easy debugging, no compile step

// Portable (same code works anywhere)

// Ideal for scripting & testing

// ❌ Cons:

// Slower (conversion happens every time)

// Runtime errors only

// ⚙️ Examples:

// Python, Ruby, PHP, Bash, early JavaScript

// 🧩 3. What is JIT (Just-In-Time Compilation)

// JIT = mix of both compilation & interpretation.
// The program starts interpreted, but “hot” code (frequently executed parts) gets compiled to native machine code at runtime for speed.

// 🔹 Process:

// Code parsed → bytecode.

// Interpreter starts running.

// JIT compiler watches which functions run often.

// JIT compiles those functions into optimized native code.

// Next time, engine directly executes compiled machine code.

// 🔹 Example: (JavaScript in V8 / Java in JVM)
// function add(a, b) { return a + b; }
// for (let i = 0; i < 1e6; i++) add(2, 3);


// V8 sees add() runs many times → compiles it to native code dynamically.

// ✅ Pros:

// Near-native speed after warmup

// No need for pre-compilation

// Keeps flexibility of interpreted languages

// ❌ Cons:

// Startup slower (compilation happens on the fly)

// More memory usage (stores both bytecode & machine code)

// ⚙️ Examples:

// Java (JVM), JavaScript (V8, SpiderMonkey), C# (.NET CLR), Kotlin, Dart

// 🧠 4. Classification Summary Table
// Language	Execution Type	Description
// C	Compiled	Source → Machine code via GCC
// C++	Compiled	Native binary created before run
// Go	Compiled	Ahead-of-time (AOT) compiler
// Rust	Compiled	Fast, safe compiled language
// Python	Interpreted	Bytecode executed by CPython interpreter
// Ruby	Interpreted	Executes line by line
// PHP	Interpreted	Script engine executes source
// JavaScript	JIT (interpreted + compiled)	Parsed → bytecode → hot code compiled by V8
// Java	JIT via JVM	Source → bytecode → JVM compiles hot methods
// C# (.NET)	JIT	Compiles IL code to machine code at runtime
// Kotlin	JIT (via JVM)	Same as Java
// Dart (Flutter)	JIT (in dev), AOT (in release)	Hybrid for speed
// TypeScript	Transpiled → JS	Then JIT/interpreted via JS engine
// 🧩 In one line:

// 🧠 Compiled = fully translated before running.
// ⚙️ Interpreted = executed line-by-line at runtime.
// 🚀 JIT = interprets first, then compiles hot parts on the fly for speed.

// If you want, I can also show you a diagram showing how source → bytecode → JIT → machine code flows in JavaScript and Java. Want that?