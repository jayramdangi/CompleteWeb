
client 
jisko service chaiye 

server 
jo usko serve karega 


jo request karega wo client or jo serve karega wo server ho jayega


client ---------------->  server 

client usually user hota hai 

server is of two types 
hardware , software 


// example we have computer with 1000 images 

// this are stored in secondary memory 

// now if we are providing the images service of dogs , cats and others 

// now if someone ask the image how can we communicate so we can use whatsapp search for image and send them 


// so we can add something like automation which can remove human from the loop 
// and it sends to that client 


so both are server the device that stores is the hardware server and the software server which applies logic and make automation and all 


// so the server is the backend server and the another is the database server 



// why we dont' make our system as server 
// it shoudl be online 24 hours 
// system specification should be good 
// scalability and downscalability over traffic would be difficutl and all 
// bringingin the hardware 

// so aws does this 




// how client server connects 

// so client request to the server 
// and a tcp connection is created 
// we call it as a socket also 
// socket = ip + port number 

// whenever we connect to internet 
// we have ip 123.11.12.19

// why port number is necessary 
// as multiple tabs are there so for which tab the message is come is determined by the port no . 



// whenever we make a http request: 
// it creates the tcp connection 
// why we dont' give port number when we do 
// https://coderarmy.in 
// actually be default https has the port nubmer of the 443
// but why this
// otherwise we have to always mention port of the services 




// http server 80 port pe listen kar raha hai 
// iska matlab kiya 
// yahi ki kahi koi request to nahi aa rahi hai 



// toh hum server ko create kaise karenge jo kisi port pe listen kare 

// toh first we will create in node.js 
// in index.js file 
// so we have http  module in node.js for this 
