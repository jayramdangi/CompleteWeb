
web socket 


kya hai web socket 

kya abhi tak humne jo bhi build kiya usme kya koi dikkat aayi 


so suppose if we have cricbuzz we have frontend and backend of the cricbuzz 

can we build it till now ? 


no we have to referesh every second to make a network call to get score from the backend 



so till now we have learnt about the http protocol 

req then response only 

without request , there will be not any response 



so in such cases like live games , chat application , live scores and all , so in such things we need something that server can reply without the reqeust 


like when frnd a send hi to b 
so b should not request server should automatically forward the message



toh agar server khud hi answer dede toh most effiecient way withotu pingign we can get the data 



let's go to the depth of web socket 
code toh lallu sa hi hai 



1. old method 

so http 1.0 

how the data is transfer 

so first tcp connection is builded and 
there is three way handshake is there 
for reliability 

we already know syn and syn+ack 


so data travels in terms of packets 


so it sends the sequence number ki me yaaha se start karunga 

server bhi iske messsage ko acknowledge karega or ACK : 111 bhejdega agar usne 110 bheja tha 
or server apna syn 500 bhi bhejdega ki mera data yaha se start hoga 


now the tcp connection is established , server ka port number ip addresses sab kuch share ho chuke hai 


now when the data is transferred the connection is breaked 

how breaks 

// so there is four way handshake to tear down 
// 

now in http 1.1

the connection is not breaked for some time 

but the handshake will be same like this 

toh ab ye connection kab break down hoga ya toh client bol de , ya server bol de 

or node.js or inka kuch rule hota hai alag alag if not communccation for some time then break 



now at that time when there was not any websockets 

how people implemented this before like chat app and live apps 



so peopel use this tcp connection only 


1. client ask again and again to server, ping again and again ki bhai message aaya ya nahi , aaya ya nahi 


2. one way is long polling 
humne server ko requst mari wo store karke rakhega or wo immediately reponse nahi karega  thodi dere ruk ke respond karga agar data aa jaye toh 


jese hi reponse aaya client wapas se use requst mar de long polling ki 








