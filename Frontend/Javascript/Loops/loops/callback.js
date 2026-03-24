
function name(call)
{
    console.log("hello i am name"); 
    call(); 
}

function greet(){
    console.log("I am call back function"); 
}

name(greet); 

// so callback function is a function in which we passes the function as a arg 


// so we know reference of primitves are passed in function arg that's why we can take another name 
// Correct one-line rule (important for interviews)

// JavaScript passes all arguments by value.
// Primitives → value copied.
// Objects → reference copied.


name(()=>{console.log("hello")}); 



// real world use cases of the callback functions 


function fetchData()
{
    console.log("I am fetching data"); 
}

// now if we want to call this above function again and again 
// so we can execute it in the setInterval 

setInterval(fetchData, 5000);// milliseconds 

// so callback are the best way for the 



// 1️⃣ Why Callbacks Exist

// JavaScript is single-threaded → it executes one statement at a time.

// Without callbacks, JS would block while waiting for slow tasks (like API calls, file I/O, or timers).

// This means the UI would freeze, and other code couldn’t run until the slow task finishes.

// So, callbacks were introduced to continue execution and run the task’s result later.

// 2️⃣ What Happens Without Callbacks

// If you call a time-taking function normally:

// let data = fetchDataFromServer(); // takes 5 seconds
// console.log("Done!");


// ➡️ JS will wait 5 seconds, freezing everything else — no animations, no input, nothing.
// Because JS can’t move to the next line until fetchDataFromServer() returns.

// This breaks JS’s non-blocking design.

// 3️⃣ How Callbacks Fix This

// Callbacks allow JS to offload slow tasks (to browser APIs or Node APIs),
// then register a function (callback) to run after that task completes.

// fetchDataFromServer(() => {
//   console.log("Data received!");
// });
// console.log("Done!");


// ✅ Output:

// Done!
// Data received!


// JS continues other work, and once the server responds, the callback runs.

// 4️⃣ Core Idea: Event Loop + Callback Queue

// JS puts long tasks (like setTimeout, fetch) into Web APIs.

// When done, they push the callback into the callback queue.

// The event loop checks when the call stack is free → executes the callback.

// 🧠 This is what makes JS asynchronous without multi-threading!

// 5️⃣ In Simple Words
// Without Callbacks	With Callbacks
// Code blocks until the task finishes	Code continues running
// UI can freeze	UI stays responsive
// Async tasks impossible	Async tasks easy
// Sequential execution	Non-blocking execution
// 6️⃣ Example: Real Use Case
// console.log("Start");

// setTimeout(() => {
//   console.log("Async Task Done");
// }, 2000);

// console.log("End");


// Output:

// Start
// End
// Async Task Done


// JS doesn’t wait for the timer → that’s asynchronous execution using callbacks.

// 7️⃣ If Callbacks Didn’t Exist

// JS could only run synchronously → everything would block.

// You couldn’t:

// Fetch APIs or read files asynchronously.

// Handle user events smoothly.

// Build responsive frontends (React, for example, relies on async behavior).

// 8️⃣ Callback Hell & Evolution

// Nested callbacks = messy (“callback hell”)

// Solutions: Promises → async/await (they internally use callbacks too).

// 🧩 Final Interview Summary

// Callbacks let JavaScript remain non-blocking despite being single-threaded.
// They’re the foundation of asynchronous programming, enabling JS to handle:

// API calls

// Timers

// Event listeners
// without freezing the program.