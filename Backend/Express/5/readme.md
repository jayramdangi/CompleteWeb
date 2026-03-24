


ek bar jab humne user ko login karwa diya ab hum har request me dekh sakte hai ki kya wo valid user hai ya nhai 

so instead of writing in every request we will create a middlware and add to the requests 





see it in coding platform project we are not writing it here for now 



const userMiddleware = async (req, res, next)=>{
      
       try{
         const {token}= req.cookies; 

         if(!token)
         throw new Error("Token don't exist"); 

         const payload = jwt.verify(token, jwt_key); 

         const {_id}= payload; 

         if(!_id)
         {
             throw new Error("Id is Missign"); 
         } 
         const result = await User.findById(_id); 

         if(!result)
         {
            throw new Error("User donesn't exist"); 
         }        
  
        req.result = result; 
        next(); 


       }
       catch(err)
       {
         res.send("Error": err); 
       }
}


\