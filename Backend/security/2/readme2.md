
readme.md is the prev one this is new one 



// now how to verify the user 

send passwrod every time 

problems 
1: password is the ultimate or single point of fialure 
2: anybody can intercept it and total loss 
3. db call to check the passwrod again and again 
4. time consuming 



// so what can we do to secure password travel again and again 
and reduce db cost and 
reduce time 


// toh hum apnate hai parking lot system ko 

ek rasid kato user ki  
parkingno: user : id 

or apne pass bhi store karlo ki ha ye jo parking number hai uspe is user ki gadi khadi hai 

jab user tumko wo parking number dikhaye tab tum check ikarlo apne register me ki kya sahi me ispe iski gadi hi khadi hai 

agar hai toh fir uska pasword check mat karo 


is above system ko hi sesssion id kaha jata hai 


ye sesssion id leke jao toh wo verify karlega ki ha ye abhi login hua that req._id ko id kardo 

now this is store in cache , server , memory 



problems with the session id : 

1: server side storage (not stateless ) or needes redis , memory store or db 
2. this breaks the horizontal scaling unless you share session storage 
microservices thate this 
3. load balancing becomes hard , because session lives on a server , 
4. session store can become bottleneck , 
high traffic apps = millions of sessions 
a single redis outage all users logout 

higher memory cost on server 


toh appko usi insan ke pass jana padega jisne rasid kati agar multiple issuer honge toh bhi 

if someone take your session id then it can also access your account 


and they can be intercepter as compared to jwt tokens 



toh bhaiya ye stateful hai 




/// next solution 


kya hum esa kuch kar sakte hai ki hume is record ko maintain karne ki jarurat hi na pade hum client ke sath wo bhi security ke sath store kar sakte hai




token system of the restuaturnant 

owner knows his token 
and don't know the buyer info after issuing 


so how can we verify the token is our only 

like passoppoort , admit card , cheque they all have the signature on them 

so we should have some digital signature that can verify that the thing is issued by us only and it is not tempered 




// digital signature 


a --------------------> b 
suppose we are sendint the message from a to b 

how can we send securely 

suppose if we send the message 

1. how to ensure the integrity that it is not changed 

so we can hash it and pass both msg and hash msg also 

now reciever will hash the msg and compare with the recieved hash 

so we can maintian the integrity of the message by this 

suppose if we have to share the doc and we ensure no change keep it's hash and after receivign check it's hash 


2. what if msg ko pakadke msg ko change karke uskea hash nikala or hash ko bhi replace kar diya 

so message integrity toh sure kar sakte hai , but messgge issuer ko kese pata kare 


so how to confirm the issuer 

yaha pe hi introduction hota hai digital signature ka 

so we have public key and private key 

everybody has public key and private key 

private key hamre pass hoti hai or public pure internet ko 


now if some msg is encrypted by the public key then it can be decrypted by private key only 
or vice versa 


now we can encrpyt the hashcode with the private key now it can be decrypt by my public key

now even if hacker take hashcode he has not my private key so it can not every encrypt it 
so even if he send the hash teh receiver end will decrypt it by the public key but it will give anything else not the hash 




so both problem solved data integrity and data issuer 



har kisi ke pass apni apni public key , private key hoti hai 


