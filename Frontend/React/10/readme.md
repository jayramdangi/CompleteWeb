
use Memo hook 



useMemo is a React Hook that lets you cache the result of a calculation b/w re renders 



const result = useMemo(()=>Fibonacci(Number), [number]); 

toh previous result ko hi store karenge wapas se calculate nahi karenge 


// toh yaha useEffect bhi toh use kar sakte hai 
// par useMemo ka ek advantage hai 


// kya antar hai dekho 

// useEffect(()=>{
    Fibonnaci(Number);
    setNUmber(number); 
}, [number]); 

// toh ek toh useEffect me ek variable banana padega 

// lekin useEffect last me chalega or wo ek re render or extra karega 



agar hum result = Fibonnaci kar ddenge useEffect me toh bhi set toh banan hi padega 

// hum yaha pe finbaonncai ko useCallback me use nahi karenge 
// yar har function ko nahi karenge 

// aap is function fibonnaci ko bahar bhi likh sakte hai 


useRef dekhlo second.js me 



let money =0; 

loss ho jayegi across re render 
toh agar hum chahge ki wo hold kare across re render 

so we can use the useRef hook 

toh iski kahiyat ye hai ki ye change toh hota hai par re render nahi hone deta like useState lekin kisi or ne re render kara diya toh wo display mein dikh jayega 


re render ka matlab wapas se render hota hai matlab call back hai ; 



in stp watch learn more about set interval why it is taking the old value while updating 


