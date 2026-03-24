
// date plays a very important role such as in coding rounds , ticket booking 


const d = new Date(); 

// what does above gives 
console.log(d); 
// 2025-11-02T01:06:52.883Z

// there are some properties which d have 

console.log(d.toDateString()); 
//Sun Nov 02 2025

console.log(d.toString()); 
//Sun Nov 02 2025 06:38:12 GMT+0530 (India Standard Time) 

console.log(d.toISOString()); 
//2025-11-02T01:08:12.459Z

console.log(d.toLocaleTimeString());
 //6:38:12 AM

console.log(d.toLocaleDateString()); 
// 11/2/2025



// from where does it gets the time 
// it gets the time by your system clock only 


// js date objects represetns a single moment in time platfrom independent format . date objects encapsulate an intergral number that represents milliseconds since the midnight at the beginning of jan1, 1970 utc


// suppose if 4 millisecond is store in it 

// so from where 4 millisecond , there shoudl be some starting point 
// from jan 1 , 1970 , 12:00 am 


// suppose if we give 
const dt = new Date(1000); 
// now it is 1k milliseconds from the 1jan 1970 


// 1 second me 1000 milliseconds hote hai 




console.log(d.getDate()); 
console.log(d.getDay());
// 5 , [0:monday, 1: tuesday .....]; 

console.log(d.getMonth()); 
// jan:0, feb:1 , .........

console.log(d.getTime()); 

console.log(d.getFullYear()); 
console.log(d.getMinutes()); 





// why we  have taken in milliseconds 

// because we have to differntiate b/w peoples submitting code , booking ticket 
// if we take seconds , multiple people will have same time 


// to access the milliseconds you can do 
console.log(d.getTime()); 


const d2 = Date.now(); 
console.log(d2); 
// gives the current time stamp only 
// only use when you want date.now()



// now we can put our own date 


const d3 = new Date("2022-10-20"); 
// in string the month will be 1 based only 

// if you want to give time also 
const d4 = new Date("2022-10-20T10:10:10"); 
// hr / minute , second
// total 
// yr  , month , date , hour , minute second , milliseconds






