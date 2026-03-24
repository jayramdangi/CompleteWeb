// old 


// if we have the token 
// we can access anything of the user 



Digital Signature 


1.content ka hashcode nikalo
2. encrypt the hashcode

result = > digital signature 


now we will use this for jwt 



till now client has session id 
and server has to mange the session id 



here client will register/login we will 
give client the jwt token just a string 
and whenever it sends us the token 
// we will verify that token 

jwt is stateless we don't have to store it 
because ewe can just verify by the key




how does jwt looks like 

eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30

here header is 
{
    'alg':"hs256', 
    'typ':'jwt'
}

here payload is 
{
    'sub': "1234567890', 
    'name':'john Doe', 
    'admin':true, 
    "iat":1516239022
}



user first sends user_name and password 
then we will give it a token 
now the info of user name is stored at the jwt 
and email and all 
don't enter the sensitvie info like password 
because payload is encoded not hashed 

jwt: header.payload.digitalSignature

payload : contains the info user gave it should not be the credentials but you have to store one unique thing like user_name or email 
so no two jwt will be same 

so we do get reqeust with cookie 
now jwt has the payload 
and we will store info int that 
payload:{
    user_name:rohit_negi9, 
    emailId:rohit@gmail.com
}

// and this can also help in searching 
// because while verifying the token 
// we can put this info with the req.body

// so two advantage


now header+ payload ka 

hash niklega or usko encrypt kardega 
digital signature apni private key se 

ab jab jwt wapas aayega tab 
is hash ko(digitalsing) decrypt kardegnge public key se 
or header+payload ka hash nikal lenge 

toh pata chal jayega ye mera hi hai 

so that's how it is stateless it doesnot require 
anything 



digital signature is just to ensuer 
that we have given the token 
koi farji token na generate kar de 


stateful means have to store 
stateless we don't have to manage 



but here we can encrypt with the same key 
and decrypt also with the same key 

because only we have to send message and we have to verify 

so we will encrypt the hash 
// and decrypt also by our side only





// header and payload are not in encrypted form 
// not in hash 

// but why ??
they are just encode-64 only 




// should jwt has expiry 

// we should 
// becauser if gets leak 
// then hacker can always do so 








how does jwt looks like 

