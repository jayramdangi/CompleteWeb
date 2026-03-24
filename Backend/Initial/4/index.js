
const http = require('http'); 


const server = http.createServer((req, res)=>{

   // here we have to handle all the requests 



   res.end("hello coder army"); 

   // how to implement the routing here 
   //so localhost:3000/contact
   // this is the request part 

   if(req.url=='/')
   {
     res.end("Hello Coder Army"); 
   }
   else if (req.url=='/contact')
   {
    res.end("Contact Page"); 
   }
   else{
     res.end("no page"); 
   }

}); 








server.listen(3000, ()=>{
      console.log("listening at the port 3000")
})