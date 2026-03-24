
const express = require('express'); 
const {Server}= require('socket.io'); 


const app = express(); 


app.get("/", (req, res)=>{

})



const server = app.listen(3000, ()=>{
    
       console.log("server listening at the port 3000"); 

})
// tcp connection ban gaya 

// web socket 

 const io =    new Server (server); 

 // so above our wescoket connection builded 


 // now old server will work as usual 

 // par hum ese nahi banate kyun 

 // kynki kya hua agar server listen karna chalue kardiay uske bad socket bnae na bane 
 // toh jab tak banega nahi tab tak listen nahi karunga 




