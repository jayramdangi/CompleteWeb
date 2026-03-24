// it is used by very big engineers 



// we are using it here for the  log out user 



// how can we build the log out feature 



1. hum token ko delete kar denge uske cookies se token ko 
ya fir hum kuch bhi invalid bhej denege 
cookies me 

res.cookie("token", "dfndfndi"); 

kyunki purana token naye se replace ho jata hai 


2. hum apni cookies ko hi expire karwa sakte hai matlab cookie ke andar ka data hata do 
toh hum cookie ko hi expire kar dete hai 

res.cookie("token", null, {expires: new Date(Date.now())}); 


// token ki value null rakh di or cookie ki hi expire date likhdi 

so hum cookies ko bhi delete marwa sakte hai 



ye toh solution koi bhi bata sakte hai 

lekin 

problem : 

agar usne token ko rakh liya cookie me se copy karke or fir wapas se us token ko cookies me rakh diya toh to tum logout huye hi nahi 


so it is not a proper logout 



so we will store this blocked token into the redis and also 

1. redis is in memory database , in ram 

we can do this because we have to keep it for a very small time for it's expiry only 

and redis provides you like key value pair store and also expiry time , so redis itself deltees it 


so redis is very very fast as compared to the mongodb 

ssd me data uthana hi nahi hota hai direct transfer ho jata hai 



scalability issue aata hai agar ek hi jagah pe hum rakhe toh 




1.redis ka kharcha bhi jyda hoga kyunki waha pe fast system hai 

2. so if user is requesting again and again for data in that caase we can use redis for that thing 




