
const main = require('./Database/database'); 
const express = require('express'); 
const User = require('./Models/user'); 


const app = express(); 



app.get("/info", async (req, res)=>{
     const ans = await User.find({}); 

     res.send(ans); 
})

app.post("/info", async (req, res)=>{

    try{
    const ans = new User(req.body); 
    await ans.save(); 
    // or User.create(req.body); 

    res.send("successfully saved"); 
    }
    catch(err){
         console.log(err); 
         res.send(err); 
    }


})

app.delete("/info", async(req, res)=>{
      
       try{
           
         const ans = await User.deleteOne({name:"vishal"}); 
 
          res.send("Deleted")
            //  deletemany is also 
       }

       catch(err){
           res.send(err); 
       }
})


app.put("/info", async (req, res)=>{
     
       const result = await User.updateOne({name:"Rohit"}, {age:40}); 

       res.send("updated successfully"); 

       console.log(result); 
       // first object to search , second to what to change 

     // we can give multiple arg to the second object 
    // also in first also 
    


     
})

async function connection()
{
     try{
         await main(); 
         app.listen(3000, ()=>{
             console.log("server started at 3000"); 
         })
     }
     catch(err){
         console.log(err); 
     }
}

connection(); 