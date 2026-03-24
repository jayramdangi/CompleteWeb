// here we will study aboout the mongoose 
// what can we do in mongoose 


but mongodb command is so complex 
data validation and schema is not easy to implement 

just like we use express over http module 
we use mongoose over mongodb 



so we should have proper schema what to store and schema validation how much to store 


like user can send unnecessary extra field or the same field of your database , but with a lot of input 

so we should describe the schema of our database 

for ex for post 

we can store user , time , like , comment , share and all 

so we can create a schema for them we don't want unnecessary thing and also if we want comment into limited form and all 




so that's how we creates the mongodb from schemaless to schema oriented 

so we will define which keys will be there 
so if we don't define the schema we will lose the control of our database 



once we declare schema 
we can have check over it 
we will proper sanitize data and store it 

we uses mongoose 
we can do with mongodb but we have to write a lot of code 
you can think it like writing low level code 

so mongooose is built over the top of mongodb 




and interacting with mongoose is like interacting with js object only 


the change we do in the js object will automatically reflect in our database 



mongooose is a object datea modelling library for mongodb , 


why mongoose ? 
by default , mognodb has a flexible data model  this makes mognodb db very easy to alter and update in the futre but a lot of devleopers are accustomed to having rigid schemas . 
mongoose  foces a semi rigid schema from the beginning devlopers must define a schema and a model 


schema 
it is the structure of your collection 


so we just have to deal with this object and mongoose will do at the internal to convert it into mongodb command or what ever 

so mongoose have created our journey very very easy 




how to install mongoose 

npm i mongoose 






