
console.log(x);
console.log(z); 
console.log(y); 
var x = 10; 
let y = 20; 


// why first give undefined and y gives error 

// first memory creation phase 
// x : undefined 
// y: (not initialized yet present in TDZ);
// memory milgayi par initialzie nahi hua 

// then code execution phase 
// console.log(x) ; abhi x me undefined pada hai 
// console.log(y) ; y is not initialized yet 
// so it will give error 

// what is temporal dead zone 

// it is the time period in which memory creation phase in which they are declared not initialized means they are putted inot the temporal dead zone (memory is allocated); 
// and in code execution phase when the value is assigned they comes out of the tdz



// so we got to know why was the error there 

// error was cannot access 'y' before initialization it means y is tthere but not initialized yet 
// suppose you do console.log(z); 
// which is not even there 
// what erorr 
// z is not defined ; 
// so how js got to know that y is declared later if it is synchrohnous and it gives cnanot access due to initalization 
// because of the memory creation phase only that y got delcared and it is in tdz





