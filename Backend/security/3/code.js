
// cookies ko web browser already handle kar leta hai 

const User = require("../../Mongo/4/user")

const cookieParser = requiure('cookie-parser'); 
const jwt = require("jwt"); 

app.use(cookieParser); 

app.post("/login", async(req, res)=>{
       
      const token=   jwt.sign({_id:people._id, emailId:people.emailId},"jwt_key", {
        expiresIn:60,// seconds
        // expiresIn:'2days' // days 
      } ); 
      res.cookie("token", token); 
})

app.get("/info", async(req, res)=>{
     

      try{
         const result = await User.find(); 
         console.log(result); 
    
      const payload= await    jwt.verify(req.cookies.token, "jwt_key");
      // if not valid it gives error 
    //   .. if valid returns the paylaod





      }
      catch(err)
      {
        
      }


})