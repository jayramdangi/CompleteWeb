
// all functions of js 

const arr = [1, 2, 3, 4 , 5]; 

// val , idx, arr

arr.forEach((val)=>console.log(val)); 
// 1, 2, 3, 4, 5

// arr.forEach((val, idx, arr)=>{
//        arr[idx]= 2*val; 
// })

// depends on you either one or two or three arg 
// one -> val , two -> val , idx , three -> val, idx, arr



// filter 
// filter actually returns a new array after filtering out elemtnst 

const brr = arr.filter((val)=>val%2==0); 
console.log(brr); 

// actually you have to return true , or false 
// if you return true it will keep in new array and if false it will not keep it in new array 


console.log(arr); // still same , filter gives new array dont' change existing , forEach changes original 

// can give three arg , two or one 
// val , idx, arr



// map 
// what does map 

// modifies or redesign the array 

arr.map((val, idx, arr)=>{
    
     return val*val; 

})
// [1, 4, 9, 16, 25, 36 , 49]; 

// in filter you can filter only 
// in map you can modify the elements 

// for each is for perform actions like printing , updating existing array , always returns undefind , can modify the origanl array 
// for each can not do chaining as it does not return anything like we don in 
// arr.map().filter().reduce 

// map to transfrom the data and create a new array , returns a new array with transform values , should not modify the origal array , returns a new one instred , pure tranfomration convert one array to another supports chaining as it returns the new array 




const result = arr.filter((x)=>x%2==0).map((val)=>val*val); 

// map always return new array 
// but shallow copy 
// for deep copy you should have the strucutured clone or json.parse one 

// for each does not return anything 
// can't do res = arr.forEach




