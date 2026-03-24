
// getting more complex
// what will be the output if 
// we written next to async function call


function data1()
{
    setTimeout(()=>{
        return new Promise((resolve, reject)=>{
              resolve("first"); 
        })
    }, 5000)
}
function data2()
{
    setTimeout(()=>{
        return new Promise((resolve, reject)=>{
            resolve("second"); 
        })
    }, 5000);
}

async function greet()
{
     console.log("Hello i greet you"); 
    const data1 = await data1();
    console.log(data1); 
    const data2 = await data2(); 
    console.log(data2);  


}

greet(); 

console.log("hello coder army"); 
console.log("Kaise ho app sab log"); 

// output 

// hello i greet you 
// execution stopped 
// hello coder army 
// kaise ho aap sab log 

// why 
// because await , resume , stop 
// is handled by web api 


// js raja hai , kisi ke liye nahi rukhega 

// now these promises , async await 
// goes into the microtask queue 
// after resolve


// 🧩 Both Promise.then() and await go to the microtask queue,

// but they do it in slightly different moments.

// 🟦 Promise.then()

// When a Promise resolves,
// → its .then() callback is immediately put into the microtask queue.

// So it runs in the next microtask turn — right after current code finishes.

// 🧠 Example:

// Promise.resolve().then(() => console.log("then"));
// console.log("end");


// Output:

// end
// then


// → .then() goes to microtask as soon as the promise resolves.

// 🟩 async/await

// await internally uses a Promise too.

// But when it pauses and later resumes,
// → that resumption itself (the code after await) is queued as a new microtask — slightly later than any already-queued .then() callbacks.

// 🧠 Example:

// const p = Promise.resolve();
// p.then(() => console.log("then"));
// (async () => {
//   await p;
//   console.log("await");
// })();


// Output:

// then
// await


// → both are microtasks ✅
// → but .then() runs first, because await adds one extra step before its continuation is queued.

// ⚡ Simple Summary
// Feature	Promise.then	async/await
// Queue type	Microtask	Microtask
// When added	Immediately when resolved	One microtask later
// Behavior	Executes as soon as possible	Waits its turn even if already resolved

// 🧠 In one line:

// Both use the microtask queue,
// but .then() gets queued right away,
// while await’s continuation is queued on the next microtask tick — hence runs a tiny bit later.


// callback queue is for the settimeout, setinterval and all 
// microtask has more prioirty over callback quue 
// event loop checks 
// if call stack is empty 
// it puts from callback/microtask 
// to the call stack 


// how to handle the errors in the async await



async function greet()
{

     try{
        const order = await placeOrder(cart); 
        const foodDetails = await preparingOrder(order); 


     }
     catch(err)
     {
         
     }


}



// how to execute parallely in the async function 

// if no result impact we can run in parallel 

const [data1 , data2] = new Promise.all([test1(), test2()]); 

// output will be max time taken by one 
// both data should not be dependent 


// Great question 🔥 — finally is used when you want some code to run no matter what happens —
// whether the Promise was resolved, rejected, or even an error occurred.

// 🧩 In Promises
// fetchData()
//   .then(data => console.log("Data received"))
//   .catch(err => console.error("Error:", err))
//   .finally(() => console.log("Cleaning up..."));


// ✅ finally() always runs:

// after .then() if it succeeded

// after .catch() if it failed

// 🧠 Use it for:

// stopping a loader/spinner

// closing a file/connection

// resetting UI state

// logging or cleanup





// how to remember promises 


const data = fetch("url"); 
console.log(data); 

// when the data will come , it will execute 
// then we have to do 

// fetch is also a promise that gives promise 
// that gives resolve , reject thisngs 

// so we get confirmation 
// by .then line 


