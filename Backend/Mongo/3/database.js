

const mongoose = require('mongoose'); 

async function main()
{
     await mongoose.connect("mongodb+srv://jayd95495:jayd95495@dangicluster.s7ac5n4.mongodb.net/BookStore"); 

      const userSchema = new Schema({
          name:String, 
          age: Number, 
          city: String, 
          gender: String, 

      }); 

      // model ko create karte hai , matlab table or collection ko create karna abhi tak humne sirf schema bataya 
     const User= mongoose.model("user", userSchema); 

     // we can say we have created a class means 
     // toh ab hum is class se object bhi create kar sakte hai 

     const user1 = new User({name:"Rohit", age:20, city:"Indore", gender:"Male"}); 
     await user1.save(); 

     await User.create({name:"jay", age:20, city:"barwaha", gender:"Male"}); 


    //  so we can store in a single step process

    // jab bhi hum model ka nam dete hai wo usko lower case me convert karke uska plural banata hai s jodke real database me 

    // how to find the data 

   const ans = await User.find({}); // to fetch all 

    // find document by particular field 

    const res = await User.find({name:"Rohit"}); 

    console.log(res) ; 

    

     


}

main()
.then(()=>console.log("Connected to DB"))
.catch((err)=>console.log(err)); 

