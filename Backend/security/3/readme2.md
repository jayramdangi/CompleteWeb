
// more on jwt 



// digital signature 

1: content ka hashcode nikalte hai 
2: encrypt the hashcode 

jo result aayega usko hi digital signature kehte hai 


hum jwt token me isi cheez ko use karenge 


toh token ek string hai 
jwt ek string hai 


toh client hume jwt bhejsakte hai or jwt statless hota hai hume iske related info ko memory rakhne ki jarurat nahi hai 

hum _id or required chize isi token me bhejdenge 
or jab user wapase usko dega 
hum digital signature se verify kar sakte hai kya ye humne hi susue kiya hai 




jwt token   unboxing 

// password , sensitive information hoti hai toh wo jwt ka part nahi hoti , so insensitive data ko hi jwt me dalte hai like 
username , _id 
we don't include password 

jwt : header.payload.digitalsignature 


toh hum cookies se is token ko har request ke sath bhej sakte hai 

so payload ke andar hi iski info hai 
paylaod:{
    user_name: rohit_negi9,
    emailId: rohit@gmail.com
}  

so payload se sara data mil jayega 

or digital signature ye ensure kar rahi hai ki kya payload sahi hai ya nahi 


digital sign = header+ payload ka hashcode 
isko encrypt kardo  is se digital singanure mmil jayges 

key is there in the server 


header just tells about the metadat 
{
    "hsh":sha256, 
    "typ":"jwt"

}


so koi farzi token na generate karde isliye hum digital signature ko use karte hai 




now how will backend verifies the jwt token 


so ye header or payload ka part nikalega uska hash code nikalega 

usko encrypt with key 
agar wo digital se match hogaye matalb 

valid hai 


so that's why it is stateless , no need to store at the backend 

client side me hi store kardo 



why stateless 

with the help of key only all the server can verifies it 


1. no need to call the database 

// myth 
// the jwt token arrives in encrypted form or not 
// no only the digital is encrypted with key 
// the header and payload are just encoded with some algo 
// that can be taken out or decoded by anybody 

// kyuni agar tumne hash kar diya toh fir ho gaya kaam 
pata kaise lagaoge , data kya hai 






kya   jwt  ki expiry date honi chahiye ya nahi 


bilkul 

kyun 

bhai agar isko network sniffing me intercept kar liya toh kya 
fir wahi problem password wali 


isliye hume iski 
expiry date karni hoti hai 

uske bad wo token invalidate ho jata hai kaise 
kyun ki jab jwt token banata hai tab usme wo created timem bhi store karta hai taki unique token ban sake or expiry+token time <  time toh wo usko valid hi nahi karta 


but if we don't give any expiry then
valid till infinnity 


