// now what if we declare this things promises 
// inside the function 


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
    const data1 = await data1();
    console.log(data1); 
    const data2 = await data2(); 
    console.log(data2);  


}

greet(); 

// now both will not come instantly unlike index.js
// because it is inside function so promise is not started to resolved 
// in case of funciton until function execution call is there it will not execute 


// async function always return the promise 
// even if you return number, string and anything 
// it will return them as promise object 

// 1. you can create promise and return 
// 2. you have not return anything 
// 3. you have return any data 

// in 2 and 3 it will convert to promise that is undefined in 2 and in 3 the data can be accessed by .then 




// 🧩 The subtle difference you’re talking about:

// Promises: when a promise resolves, its .then() callback is queued immediately (microtask queue).

// async/await: even if a promise is already resolved, the code after await runs only when the function’s turn comes back in the event loop — i.e., after current synchronous and pending microtasks finish.

// 🔍 Why this happens:

// .then() callback is put in the microtask queue immediately when the promise resolves.

// await internally pauses the async function, and resumes it after the microtasks (including .then()) are done.

// So, even if both use the same underlying mechanism (Promises),
// 👉 await introduces an extra microtask boundary.
// That’s why your statement is correct:

// Promise executes as soon as resolved,
// but async/await waits for its own turn in the event loop — even if already resolved. ✅


