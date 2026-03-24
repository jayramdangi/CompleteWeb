like hamare pass swiggy ke 1000 foods aaye hai 

toh hum jab good pe click karenge toh jo page hai wo to same hi rahega bus content differnt rahega toh har page ko thode hi karenge hardcode toh hum jo page banaegen usme kuch dynamic chize de skate hai jaise parmas 

toh wo param me id hogi us se dekhlegne konsa object us hisab se informaiton display karwa denge 


<Route path = "/Github/:name" element = {<Github/d>}; 

//: ka matlab dyanmmic jo ki hum 



const {name}= useParams(); will give you that 




custom hooks in the react


we can make our own hoooks 


jiase agar hume is code ko kisi or file me shift karna ho toh hum khudka hook bana sakte hai 


aap uska nam likho anything like useFetch.js
function useFetch(){

}

or upar me return ko chodke sabhi code likh de 
or fir 
usko export karde 
return {generateProfile, numberofPrfoile and all} jo bhi hai 

or fir wo jaha pehle use kar raha that wahip pe 
imnport karlo waha pe 

// return useFetch karna or us funciton me reutrn karwans 

or main code ma 
const {generatePassword ,and all}= useFetch(); 

kakr lena 

or fir use karlena or kya 


so custom hooks se code or neat and clean ho jata hai 


// toh hum is hook ko or bhi kahi pe use kar sakte hai 



// but normal funciton return se kya iska flow differnt hai 



// let us see 

// toh useEffect sabse last me chalta hai



