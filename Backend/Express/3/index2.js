const express = require('express'); 

const app = express(); 


app.use('/user', (req, res, next)=>{
       console.log("first"); 

       next(); 
}, (req, res)=>{
     console.log("Second"); 
     res.send("tata bye bye"); 
})

// these above functions are known as the route handlers 

// we can put all these route handlers 
// app.use(route, [RH, RH, RH]); 
// you can also do 
// app.use(route, [RH, RH], RH); 

// we can even write round handlers again with the same route 

app.use('/user', (req, res, next)=>{
     console.log("hello"); 
     next(); 
})
app.use('/user', (req, res)=>{
     console.log("second one"); 
})

// becuase when we canll next it find next statemnt with the same /user 



// what is middleware 
// these route handlers is the middleware only 
// the alst one which ahs res.send is not middleware it is the request handler ;

// why it is used 
// because we have to do something for every request 
// like logs , express.json 
// cors 
// and all 
// logs are necessary to find out who crashes the server , banks want it gov wants it , developers wants it for scalability to know which req hits more 

//  second is code reusability 
// if you don't use middleware for all the reequest related to log store or related to admin /user you have to write in every route 

// wirte once in middleware and then call next to handle further 

// agar hume authentication karwana hai user ka 
// toh wo hume har request me bar bar likhnea padega is se acchan ek hi request me kar de 







app.listen(3000, ()=>{
    console.log("server started at 3000"); 
})