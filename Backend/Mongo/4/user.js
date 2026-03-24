
const mongoose = require("mongoose"); 
const {Schema}= mongoose; 

// we can put validations here 


const userSchema = new Schema({

   firstName:{
     type:String, 
     required:true, 
     minLength:3, 
     maxLength:20
   }, 
   lastName:{
    type:String, 
   }, 
   age:{
     type:Number, 
     min:14, 
     max:70
   } , 
   gender:{
    type:String, 
    // enum: ["male", "female", "others"], 
    // second way 
    validate(value)
    {
        if(!["male", "female", "others"].includes(value))
            throw new Error("not valid gender"); 
    }
   }
   , 
   emailId:{
     type:String, 
     required:true,
     unique:true, 
     trim:true, 
     lowercase:true, 
     immutable:true
   }, 
   photo:{
    type:String, 
    default: "www.ghost.jpg"
   }
   , 
   password:{
    type:Number, 
    required: true
   }
}, {timestamps:true});

const User = mongoose.model("user", userSchema); 

module.exports = User; 