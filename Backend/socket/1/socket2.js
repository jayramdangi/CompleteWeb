
 const express = require('express'); 
 const http = require('http'); 
 const app = express(); 
 const {Server}= require("socket.io"); 


 const server = http.createServer(app); 
 const io = new Server(server); 


 io.on("connection", (socket)=>{
        
    // so connection is that you can connect and 
    // socket is for identification for who connects 
    // like req do in normal connection 
    socket.on("disconnect", ()=>{
        console.log("Disconnected from server");
    })
    // on ka matlab listen kar raha hai 
    socket.on("message", (data)=>{
        io.emit('new-message', data); 

        // emit broadcast karta ha 
    })
     
 })

 server.listen(3000, ()=>{
     console.log("Listneing"); 
 })

//  io matlab sab kuch entire network  
// emit matlab sabko broadcast kardo 

// socket matlab individual 