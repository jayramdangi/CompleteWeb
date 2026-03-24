

internals of mongodb 


what we do in database 

1. insert 
2. update 
3. search 
4. delete 
5. range query 


these follows the b+ trees 


// suppose if we have to search over the ssd 

 doc1
 doc2
 doc3
 doc4
 doc5 
 doc6

now if we have to serach the time taken will be 
o(n) in unsorted 

// suppose if we keep this data in the sorted form 

time = log(n)  the biggest confusion 
doc1 size != doc2 != doc3 
they all are of variable size in case of both sql and no sql 
time = o(n) ; 

search space yaha divide hi nahi hoga array me jab ham arr+ n karte the toh wo exact location pe jata tha 
yaha direct nahi ja sakta na wo divison hoga hi nahi 


arr 
0    4     8   12     16    and all 
here 
0   8   10   24   26   . can't divide the equal space partition 

so time o(n); 

insert time in both case 
sorted :  o(k + n-k) if at kth postion 
unsorted: o(1)

updation time o(n) and all 
sorted : 

deletion time o(n) to search o(n) to shift 






// toh sorting ka koi fayda hi nahi ho pa raha hai 



// indexing 

id : address of dcoument 

0: 1000
1: 1002
2: 1005
3: 1006

now on the above array we can easily perfrom the binary search 


but then what problem 

searching : log(n); 
updation : log(n)+ n to shift if data grows 
deletion : log(n)+ n to shift postions up in array 
insert : log(n)+ n to shift below elements 


so array is inefficient in this case 


qn . hume indexing ki jarurat kyun padhi hai 
actually hum data ko sort karke id dede toh bhi binary search nahi laga sakte isliye indexing ki jarurat padi 



// kya sorted from me rakhne ki jarurat hai ssd me data ko 
// nahi ab toh humne uske address ke sath indexing kardi hai 
// par abhi humne indexing array se ki hai 
// yaha deletion , updation , creation abhi bhi o(n) hi le rahe hai 


// kya koi esa ds hai jo insert karne ke bad shift na karna pade 
// like bst 

so in binary search tree take o(log n) for every operation 
but in worst case it can take upto o(n) if it's size grows in one direction 


// so we can go to the avl tree 
// the self balancing tree 
// guaranteed time complexity of the logn every time 


// one more benefit for tree 
// the data or key can be of variable length that can not work in array 

leftaddress data  rightaddress

in above node  data can be of varialbe length 
like key with string and all 





