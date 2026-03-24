in this 8 rohit negi 
we have optimized the passwrod enerator with the help of the clsosure and useCallback 


toh dekho jo generate password ka function 
hai jo ki number changed or in sab ko use kar raha 
hai 

ye function bar bar andar ban raha hai 
re render pe toh memory wastage ho raha hai 

ye outer scope se numberChanged , charCahnged , length ko use kar rah hai 

kya jab humbe setPassword kiya , kya hume ise wapas se create karna chahiye 

nahi hume ye function naya tab hi chaiye jab lenght ,mnum , char change ho 

to hum kya kar sakte hai useCallback hook me is funcition ko rakh ke dependecny de sakte hai , toh agar change nahi huye toh ye same reference de dega aapko

toh ye closure hi hai 
ki wo outer ki store karke rakh raha hai tabhi toh purana pass kar wa raha hai 






