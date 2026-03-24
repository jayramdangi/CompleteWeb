
let a = 10; 
let b = a; 
b=30; 

console.log(b); 
console.log(a); 

// here a will not change because 


// primitive data type copy by value 
// non primitive data type copy by reference 

// primitive data type is immutable 
// non primitive data type is mutable

// primitive gets memory in stack 
// non primitive gets memory in heap 

// then how can wed change b =30; 
// actually it is not changing the same value 
// it is defining or declaring a new variable inside 


// Heap memory: used for storing large or dynamic data like objects, arrays, or functions.

// The “heap” here is just a chunk of memory managed by the OS, not a min-heap or max-heap.
//Whenever something is stored in the heap, its reference (or pointer) is kept in the stack.

let obj1  = {
    'name':"jay"
    
}; 

let obj2 = obj1; 
obj2.id=49; 

console.log(obj1); 
console.log(obj2); 

// changes visible to both 




//  memory management 


// stack and heap memory 

// suppose if we have 10 bags of sugar 
// how can we keep in the shop 

// one way  : keep all ordered 
// second way : keep all unordered kahi pe bhi 


// same is we have done with the memory (RAM); 
// stack memory and heap memory 

// one part is the stack and other part is the heap 

// in stack the things are arranged one by one or one above one 
// in heap  we store randomly 


// now if we have to store in the stack 
// we store one by one like 
// store 10 then "rohit" then 70 then "Mohan"
// all the primitive data types are stored in the stack only 
// and non primitive data types are stored in the heap 


// but why ?? 
// becuase suppose you store object in the stack 
// now if it grows you have to shift all the above elements position or memory 
// so we keep those things which do not grows 


//  let a = 10; 
// let b = 30; 
// let c = a; 

// now what happens 
// it is call by value  means value is copied to c and all changes belongs to c only 


// how object is stored 

// so all the object stores in the heap 
// and the value on the stack will be the address or reference or the memory location 


// what is memory locations /addresses 

// actually we have 1gb = 2^10 mb
//                  8gb = 2^33 bytes

// so  there are small transistors which are of 1 bit on means 1 off means 0 
// so the memory becomes byte addressable 
//so each byte gets the address 
// 1byte = 8 bit 

//  and we give them addresses

// now if we don't have addresses we have to search from whole matrix 
// so in 2d matrix we give address just like we access a[0][1]; 

// so each 8 bit gets the address 
// so we got the 


// bit becomes too small to get address 
// suppose in our house we dont' say deliver to my kitchen or bedroom 



// so actually these stack and heap has the addressees store 

// so 🧠 1. Primitives in JS are immutable

// Primitives = string, number, boolean, null, undefined, symbol, bigint
// They’re stored by value (copied), not by reference.

// When you “change” a primitive — JS doesn’t mutate it.
// It actually creates a new value in memory and reassigns the variable to point to it.



// let a = 10;   // Step 1
// a = 20;       // Step 2
// Step 1:
// A memory cell is created in stack holding value 10.

// Variable a → points to that stack address.

// Step 2:
// JS creates a new memory cell for value 20.

// Variable a now points to the new address.

// The old value 10 becomes unreferenced.

// 🧹 Then what happens to the old value?
// JS uses Garbage Collection (GC) — specifically, mark-and-sweep algorithm.

// GC periodically:

// Scans memory for reachable references (from the root scope).

// Anything not referenced anymore is “marked for deletion.”

// Then memory for those unreachable values is freed automatically.




// now actually in stack there is the address of the obj 
// so actually when we assign non primitives to others 

// so they get the refernce copy by reference 

// and then both can access the same memory at the heap 


//  so primitive data types are immutable 
// it means they can't be changed 


// you already knwo how primitive doesn't get overr9des on changing 

//  actually there is symbol and address table 
// so that same symbol gets the new memory and at that memory new value is present in terms of primitive mutability 


// reason behind to do so 

// reason is just because you can update with a large values unlike the 

// like a string of single char vs string of 100k char , 
// you can do this , but how will this work 
// 

// we can't slide every one 



// // in c++ “…and because JavaScript reallocates memory for primitives due to immutability and relies on garbage collection, introducing runtime overhead.
// Additionally, JavaScript runs inside an engine layer (like V8) which interprets and optimizes code at runtime, adding extra abstraction.
// Whereas C++ executes directly on the hardware after compilation, resulting in minimal latency and maximum performance.”



// should we add something like if space then go there only 

// no we create simple rules 



// in c++ it does not happen 
// it changes the same variable ; 

//In C++, when you change a variable’s value, the same memory location is updated — it doesn’t create a new one like JavaScript.





// “If C++ is faster, why don’t we use it for web development?”

// 💡 1. Browser Security (Sandboxing)

// JavaScript runs inside a sandboxed environment in browsers.

// The sandbox prevents access to system files, hardware, or memory directly — keeping users safe from malicious code.

// C++ runs natively, with direct memory and hardware access, which would be a huge security risk if exposed through browsers.

// 🔹 Example: A C++ program could access your local files or RAM — a JS script cannot.
// That isolation is intentional for browser safety.

// ⚙️ 2. Platform Independence

// JS runs on any OS or device because every browser (Chrome, Edge, Safari, Firefox) has its own JS engine (V8, SpiderMonkey, etc.).

// C++ binaries are platform dependent — you’d need to compile separately for Windows, Linux, macOS, etc.

// JavaScript = write once, run anywhere (browser handles the platform differences).

// 🌐 3. Integration with Web Environment

// Browsers expose Web APIs (like DOM, Fetch, LocalStorage, WebSockets, etc.) which only JavaScript can access directly.

// C++ has no direct access to these — it can’t modify the DOM, handle events, or talk to browser APIs natively.

// JS is designed as the bridge between user interaction (HTML/CSS) and the browser environment.

// 🚀 4. Development Speed & Flexibility

// JS is interpreted/JIT-compiled and dynamically typed — perfect for fast prototyping and flexible front-end logic.

// C++ requires manual compilation, strict typing, and memory management — too heavy for web apps that need constant UI updates.

// JS’s dynamic nature fits the reactive, event-driven web model.

// 🔐 5. Memory Safety

// JS uses automatic garbage collection → prevents memory leaks and segmentation faults.

// C++ gives full control over memory — which is powerful but dangerous (use-after-free, buffer overflow).

// For browser execution, safety > raw performance.

// ⚡ 6. WebAssembly (Middle Ground)

// Modern web now supports WebAssembly (WASM) — lets you compile C++/Rust code and run it inside browsers securely.

// It runs inside a sandbox like JS but closer to native speed.

// So when we really need performance (e.g., games, video editors, ML in browser), we use C++ via WebAssembly, not directly.

// 🧠 7. Ecosystem and Standardization

// JS has a massive ecosystem — frameworks like React, Angular, Vue, and Node.js for backend.

// It’s standardized under ECMAScript, ensuring consistency across all browsers.

// C++ lacks this kind of unified browser integration or runtime environment.










