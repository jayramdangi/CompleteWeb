

key ki jarurat kyun  padi hai hume 


for optimzation of diffing algo and much more 



ex1. 

li1 Milk
li2 sugar 
li3 chai 

now prepand panner to it 
linew paneer
li1 Milk 
li2 sugar
li3 chai 

so if we provide key so we will 
not to anything those already exisiting in virtual dom so no new memory allocation to them 
otherwise it will compare milk with paneer and replace and end up replacing all 



ex2 

suppose we have imported a same compoent at multiple places and then we have usestate in them then how will it know which one to render because same component so 
we use key in these cases 




so can we use index as keys?? 
we should not react uses it as a fallback if you don't give it 

but give otherwise it warn 




child compoenent ki state uski key se attach hoti hai ****


why we should not use index as keys 

suppose you create three compoent in your comp like ts, js, java 
and give them key as index like 0, 1, 2 

and you increases states now state are attached with index 
now if you prepand c++ the ts state will be assigned to c++ and all shift and java gets new state 




