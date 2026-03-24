

what is indexing in mongodb 

i don't think functions need to remember of mongodb 


suppose if we make a attribute or field as a index , same happens the ds crated like that one for _id 


it stores the 
1. index keys 
2. pointers to the documents in the collection 


when a query is executed , mognodb can use the index to quickly locate the documents that match the query by searching thorught the b-tree 

the trade off 
storage space 
write peroformance 


jitne jada index create utne hi space create hoga 
or jitne jada indexing 
jab ham new document ki entry karegnge toh sare b tree ko update karenge 


so for the read queries indexing is good 
but for the write operations more it will go to collection also and indexing table or btree also 



there are serveral types of indexes available 
in mongodb 

1. single filed indexes 
2. compoound indexes 
3. text indexes 


db.collection.find({field: "value"}).explain(); 

what is this explain 
explain works on only on queries 

explain dikha dega usne find kaise kara wo path find karne ka 


db.teachers.find({age:{$lte:30}}).explain(); 



now if we do 

db.teachers.createIndex({"age":1}); 

// field ka name or  1 

db.teachers.getIndexes(); 

'_id_'
'age_1'; 

now we can dropIndex also 
db.teachers.dropIndex({"age_1"}); 



// you can also give dropIndex({age:1}); 

"age":-1 means descendng , 1 ascendign 



when not to use indexing in mongodb ? 


1. when the collection is small 
2. when the collection is frequently updated 
3. when the queries are complex (multiple field)
4. when the collection is large (make less indices)





// till now we have studied single index 

// we will create compound indexing 

here order also matters 

db.teachers.createIndex({"age":1, "gender":1}); 
age_1_gender_1; 

// now sorting will be done by age first then gender 

three cases 
db.teachers.find({age:{$gte:27}, gender:"male"}).explain("executionStats"); 

yaha pe index scan hoga 

db.teachers.find({age:{$gte:27}}); 

we have only two index suppose we deleted age , we have _id_ and age_1_gender_1 

so how will it scan 

isme bhi index scan hoga 

// but when we do just gender only 
// it will be col scan , because first age is sorted na 




// indexing also help in sorting 
if we sort 



// when we do 
db.teachers.createIndex({name:1}, {unique:true}); 
// no two person should have same name 



// Indexing only a portion of a field 

db.teachers.createIndex({age:1}, {partialFilterExpression:{age:{$gt:22}}}); 





date idnexing with expriing is also there 



covered query 

a coverdd query is a query in which 

1. all the fields in the query are part of an index. 

2. all the fields returned in the query are in the same  index 



so in multiple indexes 

mongodb test some docs and cache the winner who performs better and it does 

winner plan it is known as 



Multi key index 


db.students.findOne(); 


mongodb will create a separate index entry for each value of the array 
so it can qucikly look up docuemnts that match a specific value . 


