
// how to manipulate the website with the help of javascript 

// we can't do it directly with the help of the javascript and html 
// as javascript don't understnad html 

// so what if html code is converted to something 
// that can be understand by the javascript 
// like the object 
// that is understand by the javascript 
// so comes docuemnt object model 

<h1 style="background-color: orange; color:brown;"    id="first" >
    hello how are you
</h1>

// we can't manipulate above html element in js 
// but if it's get converted into the object 
// we can manipulate it's any property 

// like 
// the above html element can be stored like 

let obj = {
   id:"first", 
   style: {
    "background-color" :"orange",
   }
}; 
// js object can't have hypen unless written in string 


// so our browser creates this dom tree 
// and we can access the elements with id and all 


// conost temp = window.document.getElementById('first'); 

// so you can see 
// console.dir(temp); 

// in the browser 
// and see all key value pairs 
// typeof temp = object 


// temp.textContent = "Hello Coder Army"; 

// window is a global object  
// created by browser 
// and attach with js files 
// window.alert("hello");
// window.console.log("hello"); 
// window.open(); 
// new window open 
// so window has too much /many function given by browser 

// so if you directly write window will automatically attach , bts


// so window ke andar document hai 
// or docuemnt ke andar pura html ka code hai 
// jo ki 

// childrens are stored in array 

// har ek chiz object hai java script 
// console.dir(documnet); 

// document ke andar html 
// html ke andar head or body 
// head ke andar meta or title 
// body ke andar childrens h1, h2 and all



// document.getElementById()




















