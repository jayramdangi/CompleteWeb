
// what is a object 

// the object type represenst one of the js datatypes , it is used to store various key collections and more complex entitites 


// how to create a object 

const obj = {
     name:"rohit", 
     account_balance:420, 
     gender: "Male", 
     age: 30
}; 

console.log(obj); 

const arr = ["rohit", 420 , '..']; 
// if we use array we can't get key and data will not be that meaningful 


// how to access object 

// 1. by . operation 
console.log(obj.age); 

// we can also access by 
// 2. square brackets 
console.log(obj["account_balance"]); 
// you have to give the key in string only 

// 3. one interesting thing with square bracket is 
// for number you can use without string also 
console.log(obj[1]); console.log(obj["1"]); 


// 4. suppose in object key is "account number"
// this can't be access by the dot operator 
// for this you have to do by square bracket 

// you can give keys as number it will convert to string at the last 
// you can give key without "" quotes at the end it converts into the string 



// why array has type of object 
// when you see it in console it is actually 
// numbered key , value pair 


// console.log(obj.length); no does not have .length 

// so actually array is stored just as the object under the hood in the javascript 
// so array has acgtuallly key value pair 

// and also we do arr.length
// it means it has length name key 

// so at backend array is 

let array ={
      0:20, 
      1:15, 
      2:20, 
      3:30, 
      4:40, 
      5:50,
      length:6
}; 

// tabhi toh array.lenght me parenthesis nahi hoti hai 


// so internally array is implmented by object or built over the top of it 
// you will get more clearer when you use prototype 

let obj2 = {
    undefined:20
}
console.log(obj2.undefined)
// yes we can take 
// we can take as a bracket withotu string or with string in this case 








