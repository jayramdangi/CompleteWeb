


// hoooks ki or bad karenge 

// useState me thoda or 



// background color changer is there 
// we can make it 


// have code from the day 7 if you want 


// ab jab humne banaya 
// background color changer 

// ab dekho docuemnt.body.style.backgroundColor = "yellow"
// toh dekho 
// agar malo or kuch bhi like counter change hua usi function me 
// toh ye operation 
// like document.body.style.backgorndcolor="yellow" fir exxecute hoga 

// like agar koi fetch call hogi toh fir render hoga 


// toh hota kya hai 

// ki hume in operations ko khule me nahi likhna chahiey so we have useEffect that runs on the functions' initial render and then run only after dependecy change 


// one more imp conectp

// in case of primitves 
// suppose the color is already red and we are changing to red only in react 
// it renders first time to convert to red
// second time also it renders even if red 
// thrid time not 

// in case of non primtives it checks the reference only no full object comparision and only one time re renders 


// so why is it so 

// toh react walo ne bola hai 
// primitive value ko ek bar chalne deta hai 
// us term ko bail out kehte hai 
// wo ek bar chalne deta hai 

// reason wo code ka overhead bahot jyada ho raha tha 



// toh bar bar render hone se bachana hai 
// kyunki memory lagegei dom manipualtion hogi and all 


// ye hone nahi chaiye that 
// usko bail out bola hai 


// object ko kyun nahi karta 
// wo bahot bade hai time bahot lagega 




// now 


useEffect ke andar hum 
document.body.style.backgroundColor = color ; 

isko useEffect ke andar dalenge or array dependecy me hum color dal denge 



useEffect(()=>{
    console.log("re render under hook"); 
    document.body.style.backgroundColor = color; 

}, [color]); 


ye ek aisa special hook hai jo laast me chalta hai 
// ye sabse last me chalta hai function execute hone ke bad 

useEffect ko skip kar dega js 
// or jab aap last me aayegne toh uska call back chalega 

// toh inital render me bhi last me hi chalega 



// or ye sirf depency change hone pe hi chalega 
// depencdy khali ho toh ek bar hi chalega intial render me hamesha 


// agar [] hi nahi diya toh normal function ki tarah chalega 


// see the componetn colorful one also there 

// main ke andar colorful backgroudn changer or counter dono hai 


// jab humne counter ko change kiya toh pura main function call hoga 
// toh kya colorful bhi firse run hoga 


// hoga hi normal js toh yahi kehta hi 


// toh agar function call hui toh toh fir uska child bhi call hoga 


// actually useState nahi change hoga intial ko kyunki jo useState hota hai wo sirf first mount pe hi hota hai uske bad direct value uthata hai

// toh agar hum useEffect ka use nahi karenge toh docuennt.body ya fir fetch jo khule me likeh hasi wo toh execute ho jayega 

and these are hevy thingss



toh jab aapke pass dom rleated ya heavy chiz hai toh use useEffect me dalo 





// kyunki jab function call hota hai toh bahot memory bahot dom manipuation kahrch hota hai 















