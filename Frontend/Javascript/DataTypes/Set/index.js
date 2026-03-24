

// a set in js  is a collection of unique values , it allows you to store values withotu duplicates , which makes it differnt from arrays . the values in a set can be of any type such aas primitives (numbers, string etc) or objects 


let arr = [10, 20, 10, 30, 10]; 

// set has unique values 

const set = new Set([10, 20, 30, 40, 10]); 

console.log(set); 
// keeps single one only 

// it can be used where we need uniqueness 

// type of set is the object 

const set1 = new Set(); 

set1.add(4); 
set1.add(4); 

set1.delete(6); 


set1.has(4); 
// returns true false to check whether present or not 


// how to convert array to set 
// just pass to the set consturctor 

const set2 = new Set(arr); 

// how to convert set to array 

arr = [...set2]; 


// union of set 
// just spread both the set 
let set3 = new Set([...set1, ...set2]);


// yaha pe set sort nahi karta 



// how to take the intersection 

const result = [...set1].filter((num)=>set2.has(num)); 
// but actually you can optimize it 




// how to iterate over the set 
// you can use for of loop 
// it has symbol iterator 



// for each also can be implies on the set 


// what is map in js 


// map is the collection of the key value pair 
// but here key can be anything it can be number , object , string , map , set anything 


// map maintais the order of insertion 
// unlike the object 
// most importatn point above 


const map1 = new Map(); 

map1.set(3, 80); 
// key , value


// in object all kesy are string 

// it also updates if same key give n 

map1.size
map1.delete(3); 




// second way to create a map 

// it can be created like a 2 d array 


const map2 = new Map([
    [4, "rohit"], 
    ["mohan", "rohan"]
])

// actually first is key then value 



// for of loop 

// can be applied and it will return this innner array 
// you can destrucutre 


// in maps kesy can be anything but in object only string 

