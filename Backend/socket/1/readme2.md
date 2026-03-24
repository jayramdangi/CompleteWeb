

web socket solves all this problems 



1. first you have to create a tcp connection 

server can send the message even without a reqeust 


2. after tcp connection it upgrades the connection to the websocket connection 


toh dono ke pass ek dusre ka ip address rehta hai 


now no rule of req , res works 

anybody can send req, and recif any time 

socket programming 

[sender_ip , sender port, receiver ip , receiver port]; 



the road to websocket given on websocket.org is a wonderful page 

after computer networks read it 
for your project 




socket.io 

what is this 

socket.io enables real time birdirectional event based communication . it consists of a 
1. node.js server 

and bla bla ...


what is socket.io 


Socket.io is a library that enables low latency , biderctional , and evne based communciation b/w client and a server 

so it is built over the websockets 


it provides better code writing 

along with more advantages like 

some browser don't support the web sockets 

some companies disable the websocket in firewall

so socket.io gives us the flexibility if cna't use websockets it converts the code into the http long polling 


ek or dikkat hai web sockets 
ke sath 

client agar chala jaye toh ye apne app connection cancel kar dega 

ye bich bich me ping reqeust bhejta rahega 


warna webscoket toh data bhejta rahega so hume alag se code likhna padega 



agar client kuch seconds ke baad baat aata hai  toh client data resend bhi kar deta hai agar reciver ko msg nahi mila hai toh 













