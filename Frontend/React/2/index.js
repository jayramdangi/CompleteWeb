const { jsx } = require("react/jsx-runtime");


const element = React.createElement("h1", {id:"first", className:"Rahul", style:{backgroundColor:"blue"}}, "hello coder army"); 

const element2 =  React.createElement("h1", {id:"first", className:"Rahul", style:{backgroundColor:"blue"}}, "hello coder army"); 

// we cant't do .render two times it expects a single element 
// so we have to create a base of all and set these as childrens 

// even this .render removes the whole html document return in your html file so if you have any code h1 hello in index.html ko sabko saaf kardega 

// toh ek div ke andar in done ko dal dete hai 
const div1 = React.createElement('div', {}, [element2, element]); 




const root = ReactDOM.createRoot(document.getElementById('root')); 

root.render(div1); 



// par hume thoda pain ho raha hai code likhne me 

// kyunki code readability toh dekho updar kuch hai hi nahi jyda



// kya hoga agar hum code html ko directly yaha bana paye 
// agar hume apna  React.createElement na likhana pade or 
// <div> hello</div> 
// agar ye likeh 



// js ke andar html 



// so jsx

// it is not part of the react 

// react object hi toh hai wo html kaise samjehga 


// so jsx comes in poicture 

// app html likho js ke andar me baad me usko react ke element me kardunga convert 



// jsx kal padhenge 



/// babel 

// kya jo hum code likhte hai kya usko hum direclty production me host kar sakte hai 

// kar sakte hai par tariqa galat hai , kyunki ye optimized nahi hai 
// unused code bhi hai 

// and many more 

// like pura react ka code production me dalne se kya matlab hai sirf jarurui hi dalo na 


// spaces, comments and all should be rmoved from js code 



// kya hum react ki sari functionaliteis ko yaha use bhi kar rahe hai 

// bilkul be nahi 

// toh hum download karenge 
// parcel 
/// jo ki bundler hai 

// ye pure code ko padta hai or uska bundle banke aapko de deta hai 


// jab hum vite use karte hai uske andar bhi bundlere hota hai 


// parcel ko install kese karenge 

// npm init 
// to create the package.json
// ask for name and all git and all 

// toh package.json hai kya 

// npm i parcel bhi kar lena 

// toh actually ye jo pacakge.json hai 
// isme json format me hamare project ke according infomration hoti hai 
//  npm kya hai 
// node package manager 
// 

// npm kya hai 
// npm is the company for npm registery 
// it is the worlds largest software registry 

// ye jitni bhi library hai unka github hai ya database samajh lo 


// parcel ka, typescript ka , react ka code yaha pe rakha hua hai 


// aap apna code bhi isko de sakte ho dirct manglo or istmeal karlo 


//  npm init kya hai 
// toh agar hum ise karte hai toh hume manage nahi karna padta kis folder ko laye hai and all 

// node_modules apne aap ban jata hai 


// dependencies me changes ho jayegne parcel likha aajyega


// toh node_modules me aprcel ke sath 100 or module kyun aa gaye kyuni parcel ne zero se code nahi likha hoga usne bhi kuch external libraries ko use kiya hoga 

// toh woh sare depeendent chize aa rahi hai 

// you can do npm i react 
// npm i react-dom 


// more on package.json and package-lock.json 

// in package.json 
// there is all infomration 
// like project kis chiz pe depenedent  hai 
// like parcel 
// react 
// react-dom 
// or unka version bhi likha hota hai 

// "parcel":"^2.13.3"

// toh package.json sabhi information ko  note down karke rahta hai 

// ^ carrot symbol ka matlab kya hai 
// jab bhi hamara koi version aata hai 
// version is like 18.2.3

// Major.Minor.patch
//  so the updates are in thi sversion 
// patch means , code ke andar bug aaya or usko solve kar diya , kkisi bug ko fix kiya hai code me 
//  minor means new feature but old is also there tumhhare code ko koi farq nahi padega l ike sum (a,b) ke sath sum(a,b,c) ko bhi  jod  diya 

// lekin major me code fat jata hai ho sakta hai usi sum me (a,b ,c) ko add kar diay toh major update ko chagnge karne me code change karna padta hai 

// carrot means
// no major updat only minor and patches 
// ~ means patches only 



// package-lock.json ki kya jarrat padi fir 

// isme jitena bhi code hai dpendencies hai uske bilkul exact or exact version ko note down karke raktha hai 
// Short 5-line difference:


// package.json stores the declared dependencies you wrote (e.g., "react": "^18.2.0").


// It allows version ranges (^, ~) — meaning flexible updates.


// package-lock.json stores the exact installed versions of every package (including sub-dependencies).


// It guarantees that the same dependency tree installs on every machine.


// package.json = what you want, package-lock.json = exactly what you got.


// in files ka fayda kya hai 
// agar hume isko github pe uplaod karna ho 
// ya fir hume isko share karna ho toh hum 
// node_modules ko nahi share karte hai wo gb me hota hai 

// toh ye file kbs ki hoti hai or just 
// npm install karo sari dependencies download ho jayee 
// node_modules

// package-lock.json ko delete mar diya toh fir kya hoga 

// toh fir wo package.json me jake dekhega or wo fir koi update aaya hoga toh ^ agar h ai toh uske minor pathces ko bhi downlaod kar lega 






// babel bhi iske andar hota hai jo jsx to js me ya react ke element me convert karta hai 




