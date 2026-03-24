
fetch("https://api.github.com/users")
.then((response)=>{
    return response.json(); 
})
.then((data)=>{
    console.log(data); 
})

// this above is the promise chaining 
// so from nesting we have reached 
// to the chaining 

// now error is not visible above if comes so 
// we can add 
.catch((err)=>{
     console.log(err); 
})

// this rejects comes when 
// dns down , server down , 

// if server has replied then also fulfilled even if server does not give the data 
// you have to check your self 
// you have to throw Error by yourself 
// and that error can be catched by the last catch 
// like server responded with 404 will also be fulfilled 
// only sever down , dns down , intenet will elad to reject





