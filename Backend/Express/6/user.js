const mongoose = require("mongoose");
const {config}= require('dotenv'); 

console.log(process.env.DB_STRING); 


const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      required: true,
      minlength: 2,
      maxlength: 50,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      index: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false,
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    refreshToken: {
      type: String,
      select: false,
    },

    passwordChangedAt: {
      type: Date,
      select: false,
    },
  },
  { timestamps: true }
);



const User = mongoose.model("user", userSchema); 


userSchema.methods.functionName = function ()
{
     
}

userSchema.methods.getJWT= function ()
{
     return jwt.sign({_id: this._id, emailId: this.emailId}); 
}

module.exports = User; 


const token = people.getJWT(); 