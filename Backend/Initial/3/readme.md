
libuv in depth 


node.js ke andar v8 engine + libuv 
v8 toh padh liya 

libuv 

we use node.js at the backend 

js does not know setTimeout , setInterval  , fetch , db connect and all in browser webapi gives us that 
// we can not access the file system in the js 
// we can't do network call 
// timer ka access toh operating system ke pass hota hai 

//✅ libuv = (1) Async/Web-API-like system + (2) OS communication layer

libuv is basically two things:
libuv provides browser-like async features AND also communicates with the OS to perform real I/O, timers, and networking.

// so this is exactly same as the frontend same event loop will be there and everything 
// browser can talk to os so our libuv also 
// means network call needs hardware , timer which are under contorl of os 
// os has sytem calls like open() and all timeapi and all 


// setTimeout ke andar bhi toh code likha hai wo kaha hai wo libuv me hi hai 
// or timer bhi chaiye isko toh uske liye jo os ka access ya system call wo bhi ye kar sakta hai 

// js is a high level language 
// and whenever we interact with system we need some lang that can directly talk to os 
// so c can talk 
// so libuv is a c code that helps to access operating system 
//C++ is a middle-level language because it supports both low-level memory manipulation and high-level abstractions.
// low level lang are those machine code assembly lang 
// middle are those who have pointers addresses , low -level memory control but can also do high level abstractions like oop , classes templates 
// high levle are python , js , java these are far from hardware 

// so can js ka code fetch kar sakta hai 
// nahi kyunki js ek synchronous hai 
// toh js se wo libuv ke passs jayega
// or libuv os se bat kar lega 
// or fir wahi same event loop se uske call stack me dal dega 

// jab ham kisis browser ko download kar te hai toh wo system puchta hai 
// konsa os hai 
// toh wo isi liye puchta hai wo code konsa download karna hai is specific os ke liye 
// bina os ke kisi bhi resource ko access nahi kar sakte hai 


// settimeout likhna matlab js ne libuv se bat ki 
// settiemout ko execute karna matlab libuv ne os se bat kari 



// exactly same happens like the frontend , 
again exactly same like 
// event loop and all we are not discussing much because we already know 
// how async are handles , gec , call stack and all just brwoser is replaced by libuv , event loop , callstack, callbackqueue all are here and all are same 





// now there are differnt type of operating system 
// windows , kaali , mac 
// node.js can run on any platfrom it is platfrom indepenedent 
// but how every system has differnt operating system 
// and they have differnt system calls 
// so how it is platfrom independent '

// libuv sabhi os ko handle kar leta hai 





const fs = require('fs'); 

fs.readFile("./data.json",'utf-8', (err, res)=>{
    console.log(res); 
})


// so this above is also handled by libuv as it is the async operation 

// utf-8 as data is stored in binary but we here in js uses utf-8 


// we can make this operation sync also 
const data = fs.readFileSync("./data.json", "utf-8"); 
console.log(data); 
// read to libuv hi karega , par js block rahega wait karega










