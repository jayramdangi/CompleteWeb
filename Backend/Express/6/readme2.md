


// .env 

so actually we can't put the code in production or upload in github by exposign our credentiaals 

so don't hard code the sensitive things 
we create a env file for them 


and not only credentials 

suppose if we have to change the port or multiple things you can change 
from one  to whole database 

which we do in test env , prodenv and all 

github pe mat dalna your env file 



process.env aapka ek global object hai 
toh hume koi esa tariqa chahiye isko jodene ke liye
npm i dotenv 
is a zeor depenedcy module that loads env vairalbes from a .env file into process.env . storing configuration in the evn separate from the code si usbased on the twelve factor methodology 

toh ese global object me jate hai 



so just do 
npm i dotenv 



in the starting file just do in main file 

require('dotenv').config(); 



process.env pehle se exist karta hai wo hamara global object hai 


ab har ksisi ke pass iska access hog aor kahi pe hume isko require nahi padega 



