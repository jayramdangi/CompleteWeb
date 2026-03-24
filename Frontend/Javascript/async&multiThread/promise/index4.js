
// how to solve callback hell using the promises 


// so see code of hell 

// now in the code of prepareOrder 
// we have to write the resolve , reject 

function placeOrder(){
       
    return new Promise((resolve, reject)=>{

         {
        setTimeout(() => {

            if(Math.random()>0.1)
            resolve(orderDetail);
        else
            reject("delivery boy unable to reach"); 
        }, 3000);
    }
    })
}

placeOrder()
.then(()=>{
   return prepareOrder();
})
.then(()=>{
   return callingDelivery(); 
})
.catch((err)=>{
    console.log(err); 
})
.finally(()=>{
    console.log("i am doing cleanpu"); 
    // for example the loader is loading we have to off even after resovle or reect 
})


// aslo .then take 2 args also one for success one for failure 
// so easy to trace error
// so that's how we resovle the problem of inversion of control and clean code 