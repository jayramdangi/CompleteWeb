// reduce 

const arr = [10, 20 , 30, 40, 50]; 

// it reduces it to either int or obejct whatever we want 

// const result = arr.reduce(callback, initialization); 

const result = arr.reduce((acc, curr)=>{
    acc = acc*curr; 
    return acc; 
}, 0); 

// so actually whatever we return goes into acc 
// curr has the current array index value 
// and acc contains the value 

// so actually it obtains the result 

// curr ke andar toh normal values of array hi jayengi 
// acc ke andar first initilzor or fir return value by every call 

// at last it has single value 


// if you initialize with 1 it will pass as 1 foe first iterations 









