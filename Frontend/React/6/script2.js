
import React, {useState} from "react"; 

import ReactDOM from 'react-dom/client';


function Counter()
{
     let [count , setCount]= useState(0);
     
     // usestate hook kuch nahi ek function hai 
     // jo ki do chizo ko return kar raha hai count , setCount 
     // ye khud is vlaue ko initailize karega 
     // first arg ko wo assign karega default value se 
     // or second me us function ko call karna agar value change ho jaye toh 

     function incrementnumber()
     {
        count = count+1; 
        setCount(count); 
        console.log("count value is :", count); 

     }
     function decrementnumber()
     {
        count = count+1; 
        setCount(count); 
        console.log("count valus is : ", count); 
     }

     return <>
      <div>
        the count is {count}
      </div>

      <button onClick={incrementnumber}>Increment {count}</button>
      <button onClick={decrementnumber}>Decrement {count}</button>
       
     </>

}
// now the main thing is you can see here optimzations 

// if we use normal things three times we will have to do document.getelement 
// and three time it will be change 

// so first we do all the changes and now all the count will change at once only 

/// jaha jaha function me ye usestate wala variable hoga wo update ho jayega 

// kaise 
// ye pure function ko re render karega 
// toh har jagah change ho jayega 

// par ye kam kaise karta hoga 
// so setCount calls the Counter function again with the updated count 

// and in useState the new value will be gone nahi toh fir wahi ke wahi pe reh jayenge apan 



//  like in new call it will be let[count ,setCount]= useState(1); not 0 

// jo bhi setCount se bhejte hai wo is useState ka arg ban jata hai 


// now we have implemented one feature in myntra clone of day5 by use state 
// for sorting via price 

/// arr.sort((a,b)=>a.price-b.price); 

// primitive vs non primitve 
// array by referrence store hota hai toh aap data change bhi kar donge 
// toh bhi wo change nahi hoga 
// is liye jab array change ho toh ek kaam karo rest operator se clone bana lo 

// setA({...arr}); 


// yahi pe optimization hai 

// like tumne js se bola color=blue kar de wo wapas se kar dega 

// lekin react me hum karenge toh woh pehle hi check kar lega 


// ab hum ye ooptimization kar sakte hai js me hi if(!blue)

// par hum dom pe dhyan hi nahi dete 
// we only focus on ui building 



// now we can do prive above 499 
// filter by price>499 
// or fir waha pe update kardo 

// jaise for loop lagayenge toh hum dekh sakte hai js bar bar write karega 
// lekin hamara  react ek bar me hi kardega 



// or last me padhegne optimizations of virtual dom and all 












