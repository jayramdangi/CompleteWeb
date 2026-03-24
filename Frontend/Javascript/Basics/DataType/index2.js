
// non primitive data type 

// array , object, function 


let n1 = 10; 
let n2 = 20; 
let n3 = 50; 

let arr = [10, 20, 50]; 

// you can put differnt data types in this array 
// unlike the c++ ; 

console.log(typeof arr)
// object 
// no this is not error 
// actually it is implemented by object only will learn later in prototype 


// object 
// 


let obj = {
     "key":"value", 
     1:2, 
     user_name:"jayDangi"

}

console.log(typeof obj);
console.log(obj); 
// object 

// why and what is the need of the object 
// so we can send every collected thing , same type of data at once to the frontend 
// otherwise we have to send data one by one 

// now if we have to store user name and password 
// why to store in differnet varialbe 
// keep it in single as they will be used together 



// why can't we just use array in place of objects 
// because array has index 
// how we will get to know what is username what is password and all 

// objecct is father of array 



// array is used when we don't have to key again for example type of fruits why to keep them in a object 
// keep them in array 

// we deals in object only 
// js = object (sabka mallik ek ); 



// functions 

// in js even function can be assigned to the variable unlike other programming languages 


let func = function (){
     console.log("hello coder army"); 
}

func(); 

console.log(typeof func); 
// is function only 




// type conversion 

let account_bal = "100";
let num = Number(account_bal); 


// now when it is used 
// because in backend number is store in string sometimes or somestring came so we can change it to the number 

let bool = true; 
let n = Number(bool); 
console.log(n); 

// so true converts to 1 and falst to 0 


// now there can be some problems also 
// suppose some string is like

let account = "100xs"; 
console.log(Number(account)); 

// now the above will give output as 
// NaN 
// not a number 
// so we can take action specifcally 



// conversion of   null  to  number 

let x1 = null; 
console.log(Number(x1)); 
// gives 0 


// conversion of undefined to number 

let x2 = undefined; 
console.log(Number(x2)); 
// gives NaN




// how to convert into string 



let ab = 20; 
console.log(typeof String(ab)); 

let ax = true; 
console.log(String(ax)); 
// it will be "true"; 




// how to convver to boolean 
// Boolean()
// empty string false 
// !empty string true;
// space ko bhi true hi dega 
// because space is a character also 









