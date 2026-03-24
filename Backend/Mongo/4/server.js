
const express = require('express'); 

const app = express(); 
app.use(express.json()); 


const main = require('./database'); 
const User = require('./user'); 





app.post("/register", async (req, res)=>{
      
     try{
         await User.create(req.body); 
          res.send("User Registered Successfully"); 
     }
     catch(err)
     {
         res.send("Error"+ err.msg); 
     }

})


app.get("/info", async(req, res)=>{
     
       try{
         const result = await User.find({}); 
         res.send(result); 
       }
       catch(err)
       {
         res.send("Error: "+err.msg); 
       }
}); 

app.get("/user/:id", async (req, res)=>{
     
      try{
         
         const result = await  User.findById(req.params.id); 
         res.send(result); 
      }
     catch(err)
     {
         res.send("Error" + err.msg); 
     }
})

app.delete("/user/:id", async(req, res)=>{
       
        try{
             const result = await Use.findByIdAndDelete(req.params.id); 

             res.send("deleted successfully"); 
        }
        catch(err)
        {
              res.send("Erorr :"+ err.msg); 
        }
})

app.patch("/user", async(req, res)=>{
     try{
         const {_id, ...update} = req.body; 

          await User.findByIdAndUpdate(_id, update); 
          // update thrid arg means 
          // options 
          // {"runValidtors":true}
          // you can also  mention in return you want updated or prev document
          
          res.send("Okay updatd"); 
     }
     catch(err)
     {
         res.send("Error :"+ err.msg); 
     }
})



app.listen(3000, ()=>{
     console.log("server started at port 3000"); 
})