

today we will learn about the state lifting in react 

Counter banate hai uske do children Increment or decrement componentn in return 


toh hum parent ke state variables ko pass kar sakte hai 

kaha pe increment or decrement pe 

or wo unko access kar sakte hai 



lekin agar incrmenet me wo declare ho toh kya hum parent ke pass kar sakte hai ya decrment ko pass kr sakte hai 
bilkul nahi 

toh fir 

hume state lifting karni padegi 


or waha pe hum kar sakte hai


warna props drilling toh hai hi 

toh humne state lifting karli ab iske bad me hume karna padegi 

props drilling 

first second ko second thrid ko and aakhiri tak 

ab jab props change honge toh bina bat ke sabhi pele jayenge 

upar se leke aakhiri tak 




so we have useContext hook 



toh agar parent se direct child pe props pass ho jayeg toh kitna badiya ho jayega hume props drill karna hi nahi padega 


call toh koi bhi kisi ko kar sakta hia 

first.js fourth ko direct call karega toh uske andar hi wo attach ho jayega haha... 
bat call ki nahi yaha returned childs ki bat kar rahte hai 



toh agar hum ek esi global file banade jisko har koi directly access kar sakta ho or hume props hi na pass karna pade 

or us file ko har koi access kar sakta ho 


create kaise karenge 

global.js bano 

import {createContext} from "react"; 

const GlobalContext = createContext("Rohit"); 
tum iske andar object rakho , array rakho string rakho , kuch bhi rakho 


// ab isko export karao 


export default  Global; 


jaha istemal karna hai wha pe isko 

import GlobalContext from './Global'; 
import {useContext} from react 

const data = useContext(GlobalContext); 

toh ye uthake usme dal dega 

global context ek object hi hai or kuch bhi nhai yaha pe jisne currentvalue ko stroe karke rakah hai 
or useContext se wo bahar nikalta hia usi object me se 



lekin global ke andar count or setcount ko kaise dalu 
default ka toh sabko access hai 


import GlobalContext from ./global 

so we can put them by 
<GlobalContext.Provider value={{count: count , setCount: setCount}}>
beech me sare childresn 
</GlobalContext.provider>

// me jo bhi provide kar raha hu mere sabhi chilrends ko  kar dena  


// or ab props pass karne ki koi jarurat nahi hai bilkul bhi 



/// jo univerasal file hai usme toh sabka access hoga default value ke sath 

// aap value me obje, array number kuch bhi de sakte ho or ye vlues siref childrens ko hi accessible hogi 


warp nahi karonge toh old values hi milengi 

toh suppose ek button sare compoent ka colour change karega toh fir agar hume karna ho toh hume main componet me rakhna padega is ko or sabhi ko props drill karke batana padega ki bhai color change ho gaya hai 
par useContext se hum bina props drill kare kar lenge




const {count , setCount}= useContext(GlobalContext); 

// se isko consume kar sakte hai










