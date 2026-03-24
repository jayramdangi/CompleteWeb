// today we will learn about the 
// JSON vs Java Script object 


both are totally differnt and the relation b/w them is that much that is b/w java and js 
means nothing 


so actually js was dominant at that time in browser so we termed this notation as the json , javascript object notation 



// actually there is a lot of differnce 

json is a string format which is to store or transfer the data 
it is just a simple string 



json 
json is a string format , or text based format 




js object 
object of javascript that has all prototyeps that has toString , hasOwnProperty methods and all

kya js ke object ko python samajh sakti hai , java , ya c++ no 
so servers out the world can be of any langauge how should we transfer data 
so we need a common standard to send the data and say all lang write code to convert json to js object or json to python dictionary or json to c++ map
so json , xml are the common formats 
dikhte ek jaise hai par hai nahi 

any language can understand the string 

diff in syntax 

1. "name" in json  name in js object , actually in js also it can convert it into string but can write withotu string 

2.  extra , can be in js object not in json 

3. array can be send in json [] but objec alswasy {}

4. json ke andar kisi string , number , null , object array ko bhej sakte hai 
// in json you can't send function or undefined 

so two formats of json [] or {}; 


// what is Json.stringigy({}); 
// actually it converts from js object to the json and convert it to that string 

// res.json(); 
// converts json to js object ; 


// now string will travel , physical layer will convert this string to the 0/1 bits , it can't convert the js object to binary as it does not know 

// now at the receiver end the physical will convert it again to string 
// now here comes our parser that converts the string to js object 



// so json.stringify converts it to the js object 
// 
// age:30 
// will go as string only 
// so we should check whetehr it is number or not 
// 


//⭐ 3. When to use what

Use Number() when you want full numeric conversion, including floats.

Use parseInt() when you want just the integer part and can tolerate extra characters after the number.

parseFloat() is like parseInt() but keeps decimals.
Number() = “Convert the whole string strictly to a number.”

parseInt() = “Read number from the start of the string, stop at first non-number character.”
Number("42");      // 42
Number("42.5");    // 42.5
Number("42px");    // NaN

parseInt("42");    // 42
parseInt("42.5");  // 42  (ignores decimal part)
parseInt("42px");  // 42  (stops at first non-digit)
parseInt("px42");  // NaN (first char is non-digit)




// what is headers 
// inside it there is Content-Type so from here we can have application/json , html , css , js files 




