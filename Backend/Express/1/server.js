
const express = require('express'); 

const app = express(); 


app.use((req, res)=>{
     res.send("Hello Coder Army"); 
    //  or send 
      res.send({"names": "jay"}); 
      // in above format you can send this json 


})

// now when we do / or /contact or /services all will be land to above api only why 
// because app.use is a core method to set up a middleware , 
// what is a middleware , middleware is a function that runs during the request -response cycle . 
// it can : 
// process requests 
// modify request /response objects 
// end the request-response cycle 
// call the next middleware 

// app.use() basics 
// app.use([path], callback); 
// path is optional here the route wheter his middleware applies / to all if not given 
// callback is the middleware function 
// like (req, res, next)=>{next()}; 

// nodemon can handle the sever crash on off






app.listen(3000, ()=>{
       console.log("Listening at port 3000"); 
})