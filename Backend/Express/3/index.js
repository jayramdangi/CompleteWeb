
const express = require('express'); 

const app = express(); 


app.use("/user", (req, res, next)=>{
    console.log("first"); 
     res.send("hello ji"); 
     next(); 
}, 
(req, res)=>{
    console.log("second"); 
    try{
      res.send("hello i am second")}
      catch(err)
      {
        console.log(err); 
      }
})
// both wil print but error at second res.send 
/// because tcp breaks it is three way send and after that break or server can only reply of the request no response without request 
// because res is not return statement 


app.use('/user', (req, res)=>{
      console.log("hello"); 
})
app.get('/user/this', (req, res)=>{
     console.log("this"); 
})
// in above case if a request hit to /user it will go inside of the app.use /user and teh chain stops after going into one route 
// but if we use next call 
// then it will check for the next matching 








app.listen(3000, ()=>{
     console.log("hello"); 
})