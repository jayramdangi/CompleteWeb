
so we have learnt schema or data validation and sanitization in this project 


/// API level validation karne ki jarurat kya hai bhia
jab db me already kar liya hai 


1. db call bach jati hai 
2. db is the last truth so we can't completely rely on anyone 


so in post/regsiter when user is regsitering the website 


const mandatoryField = ["firstName", "emailId", "age"]; 

const IsAllowed = Object.keys(req.body).every((keys)=>mandatoryField.includes(keys)); 

if(!IsAllowed)
throw new Error 



// mandarotyField aage likho pehel



ye above chiz ko hi api level validation kehte hai 


// password validation 
// firstname length validation 
// email validation 
// is it vliad email id syntax 

// so npm i validator gives us the functions to validate this things without writing our own code 

so we can wrap up all these validation in utils folder and then import 
and just call that in api 

validator.isEmail(email);
validator.isStrongPassword(pass); 



if(!validator.isEmail(data.emailId))
throw new Error("Invalid Email"); 


and many more 

or yahi pe password ko hash bhi kar lena


// let's create the login functionality 

app.post("/login", async(req, res)=>{
         
        try{
            // validate karna 
           const people=await User.findById(req.body._id); 

 if(req.body.emailId===people.emailId)
 throw new Error("Invalid Credentials"); 

 const isValidPass = bcrypt.compare(req.body.password, people.password); 

 if(!isValidPass)
 throw new Error("invalid credentials"); 

 res.send("Login successfully"); 
 


        }
        catch{
             
        }

})
