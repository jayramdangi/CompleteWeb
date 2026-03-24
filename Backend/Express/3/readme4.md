

// authentication 
// to prove or check whether the user pretending to be or claiming to be is he that only 
// so authentication means verification karna 

// authorization 
// power , access after authenticating user 


user and admin can authentciate by their credentiaals but they can have authorization differnt 
admin can delete any post 
user can delete only his post 



// in future we will find out how do we authenticate the users 



// status codes 


// suppose if authentication fails 
// we ahve to inform the errors in the frontend 
// so backend has to responsd about it 


// if resource is not there 
// backend shoudl send something like 

// but we can't send resource not exist 
// becauase another developer can write resource not here and anything 


// so we should have something standard , so anybody can in frontendn if(status==400)
 do this and that 


 200 ok succesful get/;ut /patch 
 201 created , resource created post 
 400 basd request input client invliad 
 401 unauthorized
 404 not found resoruce doesn't exist 
 500 internal server error  , server side failure 



 // if we ahce get , put , post , patch and all 
 // and user can hit any request 
 // now we have to authenticate in every request 

 // rather then doing this we can create a 
 // userMiddleware 

 // and that can handle in every thing 



 // object is copy by reference 
 that's why when we take out by find from array 
 // the array get's changed 
 // because they are referencing the same object 

// one way is to creaet 
app.use('/admin', handlauthentication); 

// or you can create a function and at every request 
app.delte('/admin/profile', handleauthentication, (req, res)=>{

}); 





