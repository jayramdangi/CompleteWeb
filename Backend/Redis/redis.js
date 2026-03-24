


const redis = require('readis'); 

const redisClient = redis.createClient({
    
     username: 'default', 
     password:'xyz',
     socket:{
        host:'redis-199jfdnknxd', 
        port: 19934
     }

}); 

const connectRedis = async()=>{
     await redisClient.connect(); 

     console.log("Connected to Redis"); 
}

connectRedis(); 


// now if you make differnt file no only export redisClient but also export this connectRedis function and don't call it here 
// as we will first connect all the databases then we will listen to the server 



// as all db are not related we can use 
// await Promise.all([redisClient(), main()]); 


// now we can do every task with thsi 
// redisClient only 

// so whenever we logout first we will authenticate whterh 
// the user is authenticated user or not 
// warna koi bhi kuch bhi token bjhejedga or 
// hum redis me store karte jayegne bina matlab 
// ke so use user ko user Middleware ko pass karna hoga 




// ye key value pair me hi kyun chizo ko store karta hai 

// mongodb , docuemnet mangta hai 
// sql rows 
// redis key value ke pair 

// becaseu that's the most optimize way to find the data by usign the hashmap and alwasys light data 



// key kuch bhi ho sakti hai , value aapka object ya fir koi bhi 

// now aapki key jo hai wo unique honi chahiye 


// so we will store like 

// key:token:realtoken ; 
// but why like thsi 

// taki atlease kabhi dekhe to pata rahe token hai 

// iske corresponding koi value dedo blocked, true invalid kcuh bhi 



// hume zyadatar key se hi matlab rehta hai 

await redisClient.set(`token:${token}`, "Bldocked"); 

await redisClient.expireAt(`token:${token}`, payload.exp); 

// at takes the expoirey time 
// expire only takes the or time after now it will be blcoked 


// now waht if user send me a farzi token 
// so we should have the user middleware 


// above is the total time to live 
// ttl of the token 


// toh ab login pe jab hum middleware lagayenge 
// toh middleware me check karlo kahi already blocked toh nahi hai token 


// redisClient.exists(`token:${token}`)
// if it returns true 
// we will throw new Error 






// creation time automatically jwt me dal jata hai 

// agar system ne creation time hi nahi dala 
// toh sare token tumhare hamesha ek jaise hi dikehnge kyuni koi vairable chiz hai hi nahi 


