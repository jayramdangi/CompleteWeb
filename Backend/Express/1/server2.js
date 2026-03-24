const express = require('express'); 
const app = express(); 

app.use("/", (req, res)=>{
     res.send("i am home page"); 
})

app.use("/about", (req, res)=>{
      res.send("i am about page"); 
})

app.use("/services", (req, res)=>{
    res.send("i am about services page") ; 
})


// actually what happens with the use 
// it matches the initial routing 
/// if we have / then  it goes inside and find the nested things 

// so it will not reaches to about , services 
// we can solve it by postiing this app.use("/")
// at last so due to synchronous behaviour it will goes to last
// so for app.use  not perfect route mathcing 

// if we have /services/person then /services will be run 




// route matching 

// /abou?t
// u becomes option 
// /abot and /about both will work 

// /abou+t; 
// multiple u can be used 
// /abouut /abouuuut /abouuuuuuuuuut 
// all are valid 


// /abou*t; 
// u or t ke bich me kuch bhi likhdo 

// /aboufjdfijdifjt;
// /about is same 


// parameters , params 
// /about/:id 
// req.params.id 
// will give us this thing 
// /about/:id/:user
// then req.params.id
// req.params.user

// to handle the things dynamically 

// res.send() ke bad ki chize bhi execute hoti hai 
// par again res.send() nahi hoga kyunki  connection tut chuka hai 




