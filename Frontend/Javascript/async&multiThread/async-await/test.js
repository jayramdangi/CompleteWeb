

const p1 = new Promise((resolve, reject)=>{
        resolve("helloPromise");
})


async function hell()
{
     const val = await p1; 
     console.log(val); 
}
hell()

console.log("hello"); 

// op is hello 
// helloPromise

// it also subscribe to that promise value after await is promise 
// and when this promise is resovld it gets attached to the microtask queue 
// now even if the promise is already resolved js executing callback can not do it 
// after that js engine will put all the resolved promies thing into the microtask queue 

