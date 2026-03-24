

import React from "react"; 

import ReactDOM from "react-dom"; 



// better way to write the code is 
// jsx 
// javascript xml format : we can write the html like code in the js 
// 
const newElement = <h1>Hello coder army</h1>;

// so we can write above code with react like .craeteelement and pass all but that's pain 

// so now we will create like this it is not react it is external thing 
// React.createElement , react ka ek element lake deta tha ya fir js object 

// toh ye jsx bhi react ke element me hi convert hoti hai 
// ye bad me aaya hai react ke bad 

// it is html like not actaul 
// can react understnd it or js no both can't 

// kon karta hai , babel 
/// jsx==> react.createElement me convert hota hai code 
// fir aage wahi creatEelntn react ka element ya fir wo lata hai 
// toh ye babel actual conversion karta hai na ki compile 
// direct code change karta hai 

// so babel is a transpiler not a compiler 

// agar hume multiple lines ko wrap up karna hai jsx me toh hum kar sakte hai lekin wrap up hamesha ek hi tag me karna hot ahi 
// like either take div empty
// or just <></> so we will not even get a extra div


// we can also add className and id 
// <h1 id="first" className="second" ></h2>

// so above is the difference in html and jsx 
// second diff is 
// we can even use the javascript inside this 
// but rule is we have to put the curly braces 

// <h1> hello {name}</h2>

// what can we put in jsx in {} 
// can everything from jsx 
// we can use obj.age , name , 
// let be more clarify 
// agar hume manolo as a number kisi attribute ko as a number bhej sakte hai 
// jaha curly braces likhdiye uska matlab andare js likhi huyi hai 
// style tag expects a object from you

// style={{obj}};
// why this two breacket one for js one for obj 
// in xml 





const root = ReactDOM.createRoot(document.getElementById('root')); 


root.render(newElement); 