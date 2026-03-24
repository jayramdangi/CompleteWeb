
const express = require('express'); 
const app = express(); 



app.use(express.json()); 



// try catch blocks 
// suppose if data not parse or db not connect then the errors come and our system can creash if we not handle them 

app.get("/dummy", (req, res)=>{
     
       try{
        JSON.parse("Invalid json"); 
        res.send("hello"); 
        
       }
       catch(err)
       {
         res.send("by"); 
       }
})
//try: The block where you write code that may throw an error.
// catch: The block that runs only if an error occurs in try.
// finally: The block that runs always, whether error occurs or not (used for cleanup).



// throwing a new error 

app.delete("/user", (req, res)=>{
     throw new Error("invalid things"); 
})



app.listen(3000, ()=>{
     console.log("server started at 3000")
})