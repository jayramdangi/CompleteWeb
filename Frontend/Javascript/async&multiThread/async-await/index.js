// async await is the syntactical sugar over the 
// promise 
// creating and consume promise still feels like the hectic 
// we want as simple as writing line by line 

async function main(){

const order = await placeOrder(cart); 
const foodDetails = await preparingOrder(order); 
const droplocation = await pickupOrder(foodDetails); 
await deliverOrder(droplocation); 

}

// so next line will not execute until the query is resolved 

// await can not be used outside you can only use inside a function and that function should be of async type 

// unless await is resolved no line sync/async will be executed till 

const p1 =  new Promise((resolve, reject)=>{
     setTimeout(() => {
        resolve("hello everyone")
     }, 5000);
}); 

const p2 = new Promise((resolve, reject)=>{
    setTimeout(()=>{
        resolve("hello second");
    })
})

async function greet(){
     
      const data1 = await p1; 
      console.log(data1); 
      const data2 = await p1; 
      console.log(data2); 
}
greet(); 

// above output will be 
// both will print at exact time 

// actually there is no parallel execution 
// they call the same promise and that promise is resolved at the data1 
// so on next call it is already resolved 

// now even if we call p1 and p2 
// they both execute at the same time 
// but why 
// actually promise get started to resolve when you declare , in line by line js execution 

// so there is no parallel execution ever in async await (line by line )
// it is just because we write 




// now suppose there is one timer 8sec 
// and 5 sec 
// you call 8 first then 5 

// so both will print at same time , because execution starts outside 
// but first 8 then 5 

// but if we use promises in place then what happens 
// then first 5 sec will print as promise is resolved so it's then will executed 


// normal me jo pehle resolve hua uska .then chal jayega 
// async /await jo hai wo line by line rukhta hai 


