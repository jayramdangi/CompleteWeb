
//  operators 

console.log(4*8-18*5/5); 

// does it follows the bodmas rule 
// not at all 

// divide , *  have same precedence (Left to right)
// so first do divide , * from left to right 

//   but actually that is the wrong way to write 
//  use brackets properly 


// if there is bracket they will sovle the first 


//arithematic operators 

// %  it gives you the remainder 
// +, - , * , / are the operators
// ++, --
// ** exponentiation


// pre increment , decrement operator are there in js 
// let sum = 20; 
// sum++; 
// take sum then increase 


// total = sum++; 
// it take old sum 
// total = ++sum; 
// give the new value 



// assignment operator 

let x = 20; 
x+=10; 

// x  = x+10; 
x-=10; 
// x = x-10; 

// you can do all arithmeatic like above 



// comparison operators 

// we are comparing the two things 


// number to number 

let a1 = 1; 
let a2 = 2; 

console.log(a1==a2); 
console.log(a1>=a2); 
console.log(a1<a2); 



// string to number 

let num = 10; 
let str = "10"; 
console.log(num==str); 

// it will be true 
// because when we do == it checks or compares by converting it in the same type 
// so it does type conversion 

// so in == type conversion happens 
// dono number me convert hote hai string ke case me 

// now what if we have to check the type also 
// then we use === 
// it first do the type check then compare the value

// === for strict checking 




// some rules for advanced comparison 

// Rule1 : 
// null == undefined     true 
// null === undefined    false

// any other with null == will always be false
// whether it be  null == 0  will be false 


console.log(null==undefined); // true
console.log(null==0);   // false due to rule 1
console.log(null>=0);   // true due to type conversi
console.log(null<0);   // false because 0<0
console.log(null>0);   // false same above
console.log(null<=0);  // true 0=0

// so actually type conversion does not happen in case of null==0 because of rule 1 




// undefined comparisons 

console.log(undefined==null); // true 
console.log(undefined==0); // false 
console.log(undefined>=0); // false
console.log(undefined<=0); // false 
console.log(undefined<0); // false 
console.log(undefined>0); // false ; 

// because NaN  is not equal to less than zero 


// console.log(NaN==NaN); // false 
// because two differnt string can give NaN 
// on type conversion 


let abc1 = 123; 
let abc2 ="123"; 
let abc3 = "123"; 

console.log(abc1==abc2==abc3); // flase 
// because first comparison returns the true 
// afterwods true=="123"; 
// not 


// object == primitive 
// objec is converted to primitive 



console.log(null==null); 
console.log(undefined==undefined); 
// gives both true 



console.log(undefined!=null); 
// false 
// because rule states that 
// undefined == null 




// always there is type conversion 

// exceiption 
// null == undefined 
// and no other conparison with them like 
// null ==0 or something 






/// logical operators 

let age = 18; 
let money = 420; 
console.log(age>=18 && money>=420); 
// they check both the statement should be true 

// or is either one or both is correct 

// ! reverses it 

// bitwise operators 

// console.log(4&5);
// single & , | , ^
// it goes on bit level 
// and does and & or 

// ^   dono same ho to 0 
//     dono alag ho to 1
// above is the xor operation 

// left shift and right shift 

// just shifts the bit 
// actually it divided by 2 
// but if you shift by 2 it will divedide by 2*2 

// so shift by k bits means 
// divide by 2^k bits or multiply by 




// type coercing javascript

