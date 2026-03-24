

// problems with sql 


we saw that when social media grows a lot of info generates , is sql database feasible for these apps 

like comment , nested comments , like  and all 


let us build a social media app with the sql 

we have rows , cols 

user_name | photo_url | Like | share | comment 


now there are 10 crore users on instagram 
and 100 crore entries for user data like multiple posts




now the table size is 100 crore 


now i brought up a new update , we can dislike a photo 

and if we have to store it 
we have to create a new column , 
so new column becomes the pain point in sql 

100 crore entries pe jao or 0 - 0 mark kar ke aao
bahot time lageag secondary memory se har ek ko uthao read karo phusically jake write karo  

second pain point is  space allocation 

in ssd does our rows stores one by one , no not possible because we don't know the size , rows are of vairalbe size 

now if memory space bacha hi nahi ho waha pe utna ki new col ki value add ho sake so we have to change the memory lcoation so pure data ko nayi memory location di jayegi 


toh roz new new functionaliteis add karne me prolem hogi 



a good example of sql and nosql database 

mongodb , no need for join 
no need for data normalization 


suppose if we order something from amazon 

sql stores data in multiple tables , not in a single table 



name   id   last_name   address  item order  cost  oid
shivam 112     kumar    kolkata    protien    4000  1
shivam 112     kumar    kokata     creatine   2000  2
shivam 112     kumar    kolkata    butter     100   3
jay    119     dangi    indore     icecream   400   4



is above the optimized way to store the data 
no the data is redundant 

// so can we use optimization here 
// yes we can do normalizaation here 

// we can break the table into two parts 

// now if we break it 

name   id   last_name   address   
shivam 112     kumar    kolkata    
jay    119     dangi    indore     


jo unique hai main table me usko foreign key bana dete hai dusre table ki 



item order  cost   order id  id
protien     4000     1       112
creatine    2000     2       112
butter       100     3       112
icecream     400     4       119


so this above is known as normalization 


toh normazliation me multiple tables banti hai bahot zyada 


// mongo db rows cols bhad me jaye direct store karta hai json jes bson fromat  me 

in mongodb this table is knwon aas collection 
row as the documenet 
and attribugte as field 


kisi ki hobby 1 kisi ki 10 toh 10 col nahi bana sakte toh fir row me extennd karegne toh fir nomralization or join hoga 


in mongodb no normalization , no joins 
mongodb does not follows acid properties  




// coming to the horizontal scaling and vertical scaling 

sql database vertical scale kar jate hai but it is tough to scale horizontal scaling 


but mongodb bade aaram se ho jata hai 

but why 


scaling matlab database bhar jaye toh fir data store kasie kare vertical exsiting ke spec badao 
horizontal naya setup le aao 


but why sql difficult 


vertical scaling ki limitation hoti hai , ek samay ke bad horizontal scale karna hi padega 



why difficult for sql 

table1 to db 1 
table2 to db 2 

when we perform the join operation on them 
horizontal scale becomes too timy or difficult 

mongodb me ek user ki info ek hi docuement me hoti hai no need to join or normalization 


and what if wer need to join 10 tables 




// let us talk about sharding 


data ko multiple server ke andar store karwane ki process ko hi sharding karna kehte hai 
table1 itni badi ho jaye ki two server pe rakhna pade 

sharding : data ko multiple server pe store karwana ho 


// is it good to keep a single copy of our database 

// no so we create multiple copies , it is known as replica creation 



// in sql databases 
the data should be same over the all the distributed system 

// but in case of no sql if after some time also it would be same then also no problem 

// so synchronization should be there 
// so here one archtecture foloowed write only be at the original server or master server 
// but the read can be from any server 


// now mongodb is for social media 

// iska kam karne ka tariqa thoda alag hai 
// write toh master server ke pass hi jayege 

// suppose virat kohli ne koi photo dali hai 
// or usepe 500 coment ho gaye 

// now it replicated to them all 
// but it's virat photo there will be update every second 
// so they can provide even if not updated 


// kyunki hazar ki jagah agar sirf 100 hi padhe toh kya 


// so we prefer the availability in the nosql databases 

// CAP Theorem (only for distributed database system)


you can acheive any two at most 
consistency 

availiability 


partition tolerance 

you can acheive any two at a time 

1. consistency : every read recieves the most recent wroite or an error . in other words , all nodes in a system should have the recent read, write , after an update every client sees teh update immediatly this is similar to the behaviour of a single node db . 



2. availability :  every request read or write receives a response , regardless of wheter the response contains the most recent data. 
the system is always operationsal and responseive , howeer during cetrtain falures , the data returend might not be up to date 


3. partition toleratrnce , 
the system continues to be in operation  


means server ek dusre se bat karte hai , partition tolerance kehta hai agar aapka network tut jaye server ka toh bhi aapka network behave karna chaihey 
since network failures are inevitble  in distributed systems , parition tolearance is non negotiable 


if banking website we says server down , no processing because we prefer the consistency 

and in case of the no sql we prefer the availability prefer 


so we use AP kahi se bhi read kar le 

bad me synchrnoize kar lenge 


// it does not means mongodb will behave like this only 
// nosql means not only sql 

// it can also acehiv3 consistency and parition 



// so mongo db is flexible 







