const express = require('express'); 

const app = express(); 


app.get('/user', (req, res)=>{
    res.send({"name":"rohit"}); 
}); 

// so if we want to fetch data we can use get method 

// we can not hit the post request from the browser without frontend 
// and here comes the postman so we don't have to create the frontend and we can test our backend 

// const response = await fetch('url', {
    //  method: 'POST', 
    //  headers:{
        // 'Content-Type':'application/json'},
        // body: JSON.stringify({name:"John", age:30})
    //  }
  
// })
// we can see by console.log(req); 
// it has a lot of data not just whcih we send 
// it is too big object 
// and all these method and content type is with it
// 
// get method me hume itni need nahi hoti isliye fetdch ki wo by default hai or headers set nahi karne padte 
// lekin jab post karte hai toh kya post kar rahe hai or bhi bahot sari chize lagti hai jsono me convert karna and all 
// put , patch is for update and and smalll update 
// so get just needs data so no body and no contenet type is mentioned 
// so backend know all these as send method in headers and all 

// so post request can not be send with the help of browser withotu frontedn 
// so we use postman 
// for api testing 
// this app.post, get are the api endpoints
// so w use postman to handle all this 
// headers body , method and all we just have to select 



// in case of get , post , put patch 
// url strictly check 
// method also check 
// req object me dono chize hoti hai 



app.post("/user", (req, res)=>{
    console.log("data saved successfully"); 

    res.send("Data saved successfully"); 
})

app.listen(2000, ()=>{
     console.log("listening at the port 3000"); 
})