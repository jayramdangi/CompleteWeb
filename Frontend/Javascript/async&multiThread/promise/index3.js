// how to create a promise


const p1 = new Promise((resolve, reject)=>{
     
      resolve("Hello"); 
})

console.log(p1); 

// for reject we have to go standard way 

const p2 = new Promise((resolve, reject)=>{
        reject("hello"); 
})


p1.then((data)=>{
    console.log(data); 
})
console.log("hello i am console"); 

p2.then((data)=>{
    console.log(data); 
})
.catch((err)=>{
    console.log("Err"+err)
})