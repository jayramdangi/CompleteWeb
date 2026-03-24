
const mongoose = require('mongoose'); 
const {Schema}= mongoose; 

const userSchema = new Schema({
        
         
})


const User = mongoose.model("user", userSchema); 

module.exports  = User; 