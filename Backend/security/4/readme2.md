// new refresh tokens 


kya dikkate esi hai jis se hume refresh token ki jarurat padti hai 


// toh abhi iske pehle lecture me jo padha use hum access token kehte hai 


access token se sath kya dikkat hai ki hume refresh token ki jarurat pade 


agar hum access token me expiry time du hi na toh humesha valid rahega toh fir problem kaha aa rahi hai 

 
why websites keep login you again and again , while linkedin , instagram always logged us in 

so linkedin , instargram set it to infinity expirty time 

no not at alll it will be the biggest security risk 

suppose if the token gets stolen fir toh nipat gaye 

so they impolment refresh token so without knowing us they just change the token let us see below how 

1. even if you cahnged the password if expiry is unlimited 
hacker will still have the access becaues there is no password in the token 



so the thing is we should have short lived jwt tokens so hacker would have limited time to do something 


toh inki expiry date ko unlimited nahi karni chahiye 



how to solve this problem to invalidate the token after password cahnge if i didnt' mention the expiry time 


so the one way is the refresh token 

we mention the expirty date of access token as 30 min or 1 hr so even if it gets stolen 
it has access to very limited time 


suppose if we make the expiry time as 30 minute pakka mention karunga 




refrsh token : the token that can generate the access token 

suppose refresh token 7 din tak valid rahega or access token  hamara  30 min tak 


ab hume koi bhi request marni hai 
hume answer mil jayega 
or jab access token expire ho jayega tab hi refresh token ko bhejega 

or server access token bhejedga 



toh ab hume bar bar login nahi karna padega 


toh jab refresh token ko lagta hai ya fir wahi expire ho gaya hai toh naya refresh bhi bana deta hai . 



what if refresh token hi chori ho jaye 

fir wahi aagaye , or badi problem ho gayi naye access token bana liye 


or jab humne password change kiya toh refresh token bhi invalidate ho jata hai 

par kaise 

how we can immediately invalidate the refresh token 

agar refresh token 
header.payload.digitralSignature 

jese hi agar hoga toh fir wo toh humesha valid hai 

kya uska koi archtiecture hota hai 
kya wo stateful hota hai 


refresh token aapka jwt token jaisa hota hi nahi hai 

wo random string hoti hai 

usko database me store kar liya expiry ke sath or user name ke sath 

now if user change the password we will change the refresh token also in database . 




so we can invalidate it directly 



kya hume is refresh token ko database me direct store kar dena chahiye nahi 

kyunki what agar leak ho jaye 

so securinng the password concept can applied here 


it increases the code complexity toh bade log hi karte hai like instagram , linkediin 




// agar access token bhi immediately invalid ho jaye toh uske liye naya architecutrure bano like usko bhi db me sotre karo 






