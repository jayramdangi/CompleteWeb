
so this is our redux part 2 we will debug more in this 


// so first we will learn about the steps in redux 
what is happeinging inside in the redux 


ek ek karke sabko debug karte hai 



ye stores andar se dikhta kaisa hai 


printing karte hai andar se 

subscribe 

jab bhi hum koi data store se fetch karte hai toh use subsribing to the event kehte hai 
useSelector me dekho 

// 

hum samjhte h ai createSlice me kya hai 

const reactslicer = createSlice({}); 

toh ye react slicer kaisa dikhta hai 


toh ye hai hi object jo createSlice hume lake deta hai 

toh actions : 
ke andar Decrement , Incremnt sab pade hai 
toh ye is createSlice function hi toh leke aaya hai 

apne nomral key : (state)=> 

inko wo apne hisab se convert karega 

Increment = {type:"slice1/Increment", payload:undefined}; 

toh store ko pata hona chahiye kis slice ka part hai 


toh in actions ko wo khud hi build kar deta h ai 


or isme ek reducer bhi hota hai jisme chize hoti hai 


toh actions ki need isliye hai kyunki jab hum dispatch karte hai toh normal functions se pata nhai kar sakte isliye 

wo esi chize dete hai jo ye bata sake ki type payload kya hai 




