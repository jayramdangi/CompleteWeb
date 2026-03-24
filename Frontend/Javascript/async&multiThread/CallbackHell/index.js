
// js is a single threaded - imagine a single worker who can only  do one task at a time 


// so now we have to build a zomato application 


function placeOrder(callback)
{
    console.log("Payment is in progress"); 

    setTimeout(()=>{
        console.log("payment is received and order get placed"); 
        callback(); 
    }, 3000); 
}

function preparingOrder(callback)
{
    console.log("Your food preparation started"); 

    setTimeout(()=>{
        console.log("your order is now prepared"); 
        callback(); 
    }, 3000); 
}

function callingDelivery()
{
    console.log("Calling the Delivery Guy"); 

    setTimeout(()=>{
        console.log("Delivery guy Arrived"); 

    }, 3000); 

}


// placeOrder(preparingOrder());  we can't pass it like this 
// it is the function call 
// so below is the pass callback function and execute inside it 



placeOrder(()=>{
    preparingOrder(()=>{
         callingDelivery();
    })
})

// now the above is called the callback hell 
//  all is happening becuase of handling asynchronous tasks
// even the complexity increases more 
// if you have to pass the orderDetails object 
// you have to pass in all as arg 






// below is the real version how apps works before 

function placeOrder(callback) {
  console.log("Payment is in progress...");

  const xhr = new XMLHttpRequest();
  xhr.open("POST", "https://api.example.com/placeOrder");
  xhr.onload = function() {
    if (xhr.status === 200) {
      console.log("Payment received and order placed ✅");
      callback(); // next step
    } else {
      console.log("Payment failed ❌");
    }
  };
  xhr.send(); // async — does NOT block
}

function prepareOrder(callback) {
  console.log("Food preparation started...");

  const xhr = new XMLHttpRequest();
  xhr.open("GET", "https://api.example.com/prepareOrder");
  xhr.onload = function() {
    if (xhr.status === 200) {
      console.log("Order prepared 🍔");
      callback();
    } else {
      console.log("Error while preparing order ❌");
    }
  };
  xhr.send();
}

function serveOrder() {
  console.log("Order is being served 🍽️");
}

// nested callback
placeOrder(() => {
  prepareOrder(() => {
    serveOrder();
  });
});


