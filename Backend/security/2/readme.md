
in our validation lecture we created a feature of login now after login 

if user want to see chat , the new http request will be stateless so how can we verfiy for /chat that it is authentic user 

the only way is that with every reuest to make it stateful we should have the password or credentials with the request 

so for every request user should send or we can automate to send the password 




// and then we learn about digital signature




// now when user login 
// now hitting api 
// now api does not know that the user is authenticated 

// so every request should be send with the username 
and password 


// but the problem is that it will be intercetp 
// and it is the ultimate source of security 
// db calls 
// time taking 



2. solution is the session id 

// we will provide some id when it logins to our 
system 


// like parking lot system 
// gives the id 
// if you come again show me the id and we will 
// validate it 
// so we can store this session ids 
// in redis like database 
// cache database 
// and we can provide them a time to live 
// after that they will expire 



how to manage this session ids

// now it cannot maintain the record 
on the server because too much make slow 
if store in db same optimizatoin problem 
// and multiple server so can't store in one server
// so it has to pass on to all ther server 


// so that's why it is stateful 


// now jwt is stateless 
// token in restaturant 
// restaurant gives token and when 
// you give it back to you it just check 
// does it my token 
// token means restaurnat does not store any info 
// user has info in token 


like in passport government signature is there 


// so we use the digital signature here 



A ------------------------------- B


A:100rs transfer kardo B ko 


// now how can we verify that the message sent 
does not have any change
// how to ensure message integrity 

// so we can maintain it by the hash 


// but there is one more problem 
// data issuer , how to verify that the message is send by A only 


// so we use the keys to validate this 


A will encrypt this message with his private key
B will decrypt this message with A's public key



now hacker can change the message but 
it can not encrypt that message 

so the message == decrypt(by b)
will not be same if hacker changes the message 




// so digital signature 
// is doing so 

// that it can verify the issuer 


// so fraudhash ko encrypt karenge to jo hash niklega 
wo kuch bhi random nikal jayega 

uska compare message ke hash se karenge 




so the main thing is 


A send hash + message 
Hacker can intercept and change 

so A has encrypt his message and send hash 
now if Hacker changes the hash and message and encrypt it 

now when server decrypt this message it will be differnt message and it's hash will not 
be equal to the sended hash 




kyunki 
agar hum msg ka hash nikalne ke bad usko encrypt 
karegne toh wapas wo msg hume public key se mil jayega liekin tabhi meilega jab wo private se encrypted hoga random se nahi 




so digital signature ensures two things 
1. no data tempering 
2. issuer is not changed



digital signature 
"
is we hash it then encrypt that hash with the 
private key 
"

