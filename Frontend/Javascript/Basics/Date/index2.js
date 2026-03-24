// setting up date component 


const d = new Date(); 

d.setDate(20); 
d.setFullYear(2021); 
d.setMonth(3); 

console.log(d); 
// now it will give you this date 



// Date Calculation 

// calculation b/w two dates 

const date1 = new Date(); 
const date2 = new Date("2026-04-21"); 

console.log(date2-date1); 
// now the differnce will come in milliseconds
// if reverse you get -ve 

// this much milliseconds are remaining b/w today's date and date2 ; 


// let's create a countdown timer 

// we can't take seconds first 
//we take month then 
// days
// we have to take hrs first 
// then minutes 
// then seconds 
// then milliseconds 


// but for now take only days 

const date = date2-date1; 

const days = Math.floor(date/(1000*60*60*24)); 
const hour = Math.floor((date/(1000*60*60))%24); 

// why %24 
// because wo toh hum days me le chuke hai 

// suppose it is 28 days 3 hrs 
// so 24 will take days and hrs will be remained 

const minute = Math.floor((date/(1000*60))%60); 

const second = Math.floor((date/(1000))%60); 











