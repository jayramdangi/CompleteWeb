

function based component 

kya hote hai 

wahi function jo aapka react element ya jsx ko return kare 




function greet()
{
     return <h1> Aur bhia kaisa hai </h1>
}; 



const newElement = greet(); 

or itni step kyunk likhan hai 


root.render(meet()); 



// agar do function karwana hao 


const newElement4 = <>  {element1} {element2} </>; 

// kyunki ye js ke variables hai 
// function wagerah 


// kya function ka name capital me jarurui hai react me 
// nahi ye react ka rule nahi hai 
// main(); 
// vlaid 

// but jsx ka rule hai funciton ko capital letter me likhna hai 
<Main/>; 

diff b/w devDependencies and dependencies 

// so parcel is a dev depency used only while developemnt not in production 
// and dependcy are used in production 


// scripts me jo bhi aap likhone wo shortcut ban jayega sir npm run x  x script me as a key likha hi or vlaue liek npx parcel build index.html 


// hum npm create vite@latest bhi use kar sakte hai 
// ye alrady react ko leke aa jayega 


// manually toh humne pehle hi sikh liya 
// if as dev dependcy donwload karna hai 
// npm install -D parcel karna padega 



// array bhi result produce karta hai toh hum use le sakte hai 
// procedure 
// wo array me se ek ek karke sabko nikalta hai 
// toh agar array ke andar object hoga toh usko error de dega var ya koi expression hoga toh usko display kar dega 

// array of jsx 
// react element toh object hai 
// lekin jsx ek expression hai jos react leelment as a output deta hai 
// toh isko ye jsx display karwa sakta hai array me 




// we can call like 
<Greet/> rather then Greet(); 


but why 

to differntitae b/w html and user defined tags 

like div and all 



so not only react has otpimized things 
bundler has optimized 
jsx has optimized 





toh Greet kya hai function call hi toh hai 
agar koi argument pass karni ho toh kaise karenge 

const element2 = <Greet arg1="x" arg3={obj} />;


// props aapka ek object hota hai component me 

// jo ki componetn as a arg bheje huye ko rakh leta hai ab is object ko hum destructure kar sakte hai 
ya fir props.name use kar sakte hai 

<Greet name="jay"/>

function Greet(props)
{
     return <h1> {props.name}</h1>;
}

// now we can 
// destrucute them also 

function Greet({name})
{
     return <h1> {name}</h1>; 
}


but hwy like thsi taki html attribute format ko copy kar sake chize or aasan ho sake 

// map ek array return karke deta hai 
// for loop kuch return karke nahi deta 


/// [<card/> , <card/>]
// ab isme se ek ek karke card niklega jo ki jsx hai toh jsx ko toh jsx samjh hi sakta hai 


// jab bhi hum child banate hai actually this card is child of app commponent only , so each child should have key kyunki react key se optimiztion karte hai 
<Card key={index}> kar sakte ho par ye bhi nahi karte react khatma hone ke bad sikhegne 


















