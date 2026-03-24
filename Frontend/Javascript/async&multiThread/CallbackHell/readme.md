
javascript does not have promises 
before ES6 


so how can we do async tasks

the only way to handle the asynchronous tasks like API calls or timers was using callbacks

promise solved this by flattening the structure 

not more deep nesting , clean chaining instead 

It makes code : 
1. hard to read 
   hard to debug 
   and difficult to maintain 

2. callback hell (pyramid of Doom)
  causes problem no 1 

3. Inversion of Control 
this is the biggest conceptual drawback . 
when you pass a callback to anohter function often one you didn't write , you re handling control of your logic to someone else's code 
you trust it to 
 call your callback exactly once, 
 call it at the right time , 
 hadnle errors properly 
 if that code has bugs , your logic breaks and you can't control it 

this loss of control is called inversion of control 

4. hard to trace from where the error is originated 


5. very complex to code readability and debug and a lot of time wastage 



inversion of control makes more sense 
as many teams will handle different functions 
at differtn places 


