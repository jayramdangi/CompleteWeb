

// how to push and pop in the array 


let arr = [1,2,3,4]; 

// push and pop from last 
arr.push(6); 
arr.pop(); // pop last element 


// starting push and pop 

// unshift add element at starting 

arr.unshift(10); 
arr.shift(); // removes first element and returns it


// don't use delete operation 
delete arr[0]; 

// it's disadvantage 
// is that space remains intact , hole is created 


console.log(arr.length); 




// index of 
console.log(arr.indexOf(1)); 
// gives the first index

console.log(arr.lastIndexOf(2)); 

// includes

console.log(arr.includes(1));
// just return true or false ;


// slice and splice 

console.log(arr.slice(start , end)); 
// it returns the array from start to end 
// wihout including end 


// splice 

console.log(arr.splice(start, length));

// how many values you need 

// in slice orignal array does not get changed it gives you the new array 
// splice changes your original array take out those element
// and return the taken out element 

splice(start, total_element, addvalue); 

// so it deltes suppose 5 elemnt if given and after that from that start index it adds the element 
splice(2, 2 , "hello"); 

//above function will actually deletes the 2 element from index 2 and then adds from index 2 hello and more if given ; 


// suppose if we just have to add from 2 
splice(2, 0, val1, val2, val3); 





// array to string 

console.log(arr.toString()); 
// it attachess the array as the string 

// there is one more operation as the join operation 
// which can convert to the string by default , 
// but you can give anything 

console.log(arr.join('*')); 





// concatenation of the arrays 


let prr1 = [2,3, 5, 7, 8]; 
let prr2 = [5, 12, 19, 20]; 

// how to join them 
prr1 = prr1.concat(prr2); 

// converts into single array 

// how to concat multiple arrays 
prr1.concat(prr2, prr3); 


arr1.push(arr2); 
// in this case it will be a 2d array because whole array will get into it 
// this is the disadvantage of the push 

// in concat you can think of vectorof vecotr 
// it just append like 

// [1, [2,3]]
// and [1,2,3]; 

// it do [1, [2,3], 1, 2, 3] ; 




