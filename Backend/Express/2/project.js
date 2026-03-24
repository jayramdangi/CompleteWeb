
const express = require('express'); 

const app = express(); 
app.use(express.json()); 
// express.json new tariqa hai 
// pehle 

const BookStore = [
   {id:1, name:"harry potter", author: "DevFlux"}, 
   {id:2, name:"Friends", author:"jay"}   
]
; 

app.get("/book", (req, res)=>{
     
       res.send(BookStore); 

})
// suppose if we want of specific book 
app.get('/book/:id', (req, res)=>{
        
    const id = parseInt(req.params.id); 

    const book = BookStore.find(info=>info.id===id);
     res.send(book); 
     // server should also respond every time 

     

})

// app.use kisi bhi method or kisi bhi extending url ko except kar leta hai 
// lekin put , post , patch , delete , get 
// exact match url , exact method type 


app.post("/book", (req, res)=>{
       
        const {id, name, author}= req.body; 
        if(!id || !name || !author)
            res.send("Invalid data"); 

        BookStore.push({id, name, author}); 

})



app.listen(3000, ()=>{
     console.log("Listening at the port 3000"); 
})