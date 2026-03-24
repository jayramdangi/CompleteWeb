
console.log("hello world start"); 




// code 
const p1 = fetch("https://api.github.com/users"); 
// console.log(p1); 

// now this above is the async task and js will not wait for it but executes next line 
// so we should pass this in callback  and nested function can handle it 
// but promises resolves this 

// promise is the object that represents the eventual success or failure of the async operation and its resulting value 
//  a promise is a proxy for a value not necessarily known when the promise is created. It allows you to associate handlers with an async action's eventual success value or failure reason . this lets asynchronous methods return values like synchronous methods: instead of immedioately returning the final value , the asycn method returns a promise to supply the value at some point in the future . 

// a promise is one of these states: 
// pending : initial state , neither fulfilled nor rejected . 
// fulfilled: meaning that the operation was completed successfully 
// rejected : meaning that the operation failed



// so what happens above 

// so when we do fetch request 
//  the inital state of the p1 will be pending 
//  now we should read out the data after resolve/fulfilled or reject state 
// so these are three states of the promise

// so below we have write sequence of reading promises 

p1.then((response)=>{

     const data = response.json(); 
     data.then((d)=>{
        console.log(d); 
     }).catch((err)=>{
        console.log(err);
     })
     
    console.log(response); 
})
.catch((err)=>{
    console.log(err); 
})




console.log("hello world end"); 