
import React from 'react'

import ReactDOM from 'react-dom/client'


function Counter()
{
     let count =0; 

     return (<>
        <h1>Count is {count}</h1>
        <button onClick={()=>{count++;console.log(count); }}>Increment</button>
        <button onClick={()=>{count++; console.log(count); }}>Decrement</button>
        </>
     )

     // we can write this onClick callback above also now what happening is this function finsihes after rendereding but the function inside onclick has closure of count 
     
     // so till now it is not seeing but we have to do document.getElementById(); 
     // but we not do any dom manipulation , by our own 
     // dom manipulation humne react ko sop diya hai 
    // toh react karega kaise ye 
// props and hooks 
// hooks are nothign just the functions 

 // state 
 // jab bhi data change hua toh iska matlab state change ho gayi 

 // lekin count hamare ui me visible nahi hai 

 // toh hooks  ne hume functions diye hai unse change ho jayega 

 // so now look at script2.js
 
  


}




const root = ReactDOM.createRoot(document.getElementById('root')); 


root.render(<Counter/>)