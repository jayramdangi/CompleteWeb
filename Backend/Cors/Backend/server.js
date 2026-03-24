
const express = require('express'); 

const app = express(); 
const cors = require('cors'); 



// astrick means all the domains can get the data 
// so public api has astrick 
// res.setHeader('Access-Control-Allow-Origin', '*'); 

// but we will use .use to do  for all requests 

// if you do credentials include in the origin 
// then you can't do astrick 




app.get('/', (req, res)=>{
    res.send("Welcome"); 
})


app.get('/data', (req, res)=>{
     
    res.setHeader('Access-Control-Allow-Origin', 'http://127.0.0.1:3000').json({
        "name":"jay", 
        "surname":"dangi"
    }); 
     
})


app.listen('4000', ()=>{
    console.log("server listening"); 
})