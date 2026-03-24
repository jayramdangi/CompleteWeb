
const express = require('express'); 




const app = express(); 
app.use(express.json()); 


// req.body me wo data hota hai jo 
// post se body ke andar aata hai 
// now when we do (req.body) it will give us undefined 
// but why becuase that is because it is not converted into js object or something 
// so we need to do parsing 
// so we have to do app.use(express.json()); 

// but why to parse the data go and readme.md read json vs js object; 
// and why when data comes we do const res = data.json(); 









app.listen(3000, ()=>{
     console.log("Server Listening at port 3000"); 
})

