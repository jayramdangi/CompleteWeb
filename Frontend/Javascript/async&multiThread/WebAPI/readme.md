

js is a single threaded synchronous language
only one task at a time 
and one by one line by line 

// so one task at a time  (single threaded)
// one by one line by line (synchronous)


console.log("First"); 
let sum=0; 
for(let i=0; i<300000000000000; i++)
sum+=i; 
console.log(sum); 
console.log("Last"); 

Because JavaScript is single-threaded, the main thread (the one running your JS code) also handles:

rendering (painting, layout),

event handling (clicks, scrolls, etc.),

and script execution.

So when you run a big for loop like:

for (let i = 0; i < 1e10; i++) {}


you’re blocking the main thread.
That means during this time:

the browser can’t repaint the page,

can’t handle user interactions,

and can’t process new events.

Everything “freezes” until that loop finishes.



// so js is a single threaded lang and it is synchrronous 




// now if we do 

setTimeout(()=>{
    console.log("Time out Executed"); 
}, 5000); 
console.log("hello"); 
console.log("end"); 

// now time out will print at end 
// does js counts it no if it counts it can't print below 

// so this is the asynchronous behaviour 

// anybody else is handling the setTimeout 

// and also the event listeners 

// if js is listening one 
// how it can listern to other at a same time 


// so js never wait for any code otherwise our 
webpage will be freeze 










