
const bcrypt = require("bcrypt"); 



const password = "jay@123"; 

async function pass(){

     console.time("hash"); 
    const hashpass = await bcrypt.hash(password, 10);
    // 10 is actually the round , how many time we want to run this 2^10 means 
    // jitna jada utna hacker ko jyada ime lages 31 karne se 3 days ek hash ko hash karne me hi lag jayegne toh 1m ko 3 M days lag jayege brute attack me 
    // if we have to gen salt in differnt state 
    // const salt = bcrypt.genSalt(10); 
    // const hashpass = await bcrypt.hash(password, salt); 
// $2b$10$qfC3lkqIilVplHqtOp1tBOa2Ry8mqtFN8uPcqoPu6CVue8sddTQ/S

// sari information is me store hai 
// first $ to second version 
// second to third rounds 
// thrid to total 22 length ka salt 
// uske bad aata hai aapka hashcode 
// or ye pura jake uske andar store hota hai 
// total 31 char for hashcode orignal 


// how to verify 
const ans = await bcrypt.compare(password, hashpass); 
console.log(ans)
// it will return true or false 
  console.timeEnd("hash"); 

    console.log(hashpass); 

}

pass(); 