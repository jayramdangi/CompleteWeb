
// how to store a password in your database 

so why password security because 

when database gets leaked , hacking is impossible but database can be leaked 

then the hacker can directly login to user account if we have stored the password in the normal way so we have to add some security layer 



most of the users have same password across all the websites  
so with one password hacker can hack many many things of the user 

so password is the ultimate loss of the user 



so we have to secure the password 



so should we encrypt it , means with a key if we encrypt the password 

rohit@123 ------>   mohan@123 

now even if encrypted gets leak hacker can not do 
anything as he can not get real password 


// problems with this encryption 

1. what if key gets stolen 
2. it is single point of failure 
// suppose it is symmetric , means can go to both way




// toh agar hamare pass koi esi chiz ho jo encrypt toh ho jaye par kabhi decrypt na ho paye , jo left to right toh chala jaye par right to left kabhi na jaye 


// hashing is the one way encryption algo 

it is next to impossible to find the key from the hashcode 

isme pattern hi nahi banta hai 

sirf ek hi tariqa hai brute force attack a aa ab ... and try all which will take years 
it is difficult for the computation that's why special char and capital and number the more the combination the more time will be taken 


// toh hum sha-256 se hash karke db me store kar dete hai toh hacker ke pass hashcode chala bhi jayega toh bhi reverse nahi hoga 
// sha hamesha 256bit ka number hi deta hai hamesha 

we don't use sha256 because it is fast hashing we use bcrypt so that is slow hashing means it takes seconds while sha256 takes the milliseconds so the time to brute attack will drastically increase 




// but still we don't jsut store the hash 



problems : 

1: hackers has rainbow table that has common passwords with their hashcode 
so hackers can run that table over our whole database and check who has the password listed in their rainbow table 

so the password of all the people with common passwords gets leaked 




solution : 
salting 

so we cant' think user to act smart , it's our duty to secure it's password 

salting is just adding the string to this password 
but why 
we will take hashcode from password + string , 
now most common will not be common in rainbow table . 


even if it is not in rainbow 
there is still problem after salting 


should we use same salt or differnt salt for the user 

agar hum differnt salt use karte hai toh hume use store bhi karana hoga 
or agar hume same salt use karna hai toh use toh hum server pe hi store kar sakte hai 

1. problems with same salt 
if we use same salt then if that salt gets leaked , it will add salt to the rainbow table and full attack on our database 

 ii.  or jitne bhi logo ka same password he wo ek sath leak hoga , brute leak hoga agar ek bhi password match crak hota hai 

  or agar salt nahi bhi aaya uske hath or hash+salt try karte karte usne agar ksii ek password ko bhi crack kiya toh bhi thorusnads of password leak honge like jayxyu+salt another user with same passwrod will have same hash so all same password gets leaked 


  conclusion : 1. brute attack over table 
               2. same password will get leak 



// now we will learn about the different salts 

 xyz + yxsalt1
 jfkd + yxnsalt2 


 now even if we store the salt in the database and even hacker see 
 it can do only brute attack over one passwrod pick up it's salt add to it's table and to brute attack over one passwrod 

 even the password is same salt make it differnt so even if hacker crack it can crack only and only one password 


 conclusion : cracking one password should not leak multiple peoples password , is the main goal 

salt ko normal form me store kar rahe hai hashed form me nahi kyunki fir hame pata kaise chalge salt kya hai user to sirf password dega 




 ab us single password ko bhi hum bahca lete hai 

 pepper se us common string ko hum pure isme add kardenge toh or bhi secure ho jayega 
 