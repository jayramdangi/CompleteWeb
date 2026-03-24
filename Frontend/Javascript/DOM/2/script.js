// how to access the dom elements 


// by id 

const obj = document.getElementById('first'); 

// gives the singel element matched by id 


// by clasName

const obj2 = document.getElementsByClassName('header'); 



// so it gives the html collection 
// access by obj2[0], obj2[1]; 

// so it gives html collection 
// somehow like array but not exactly 

// we can convet it to array 
// currently without convert ing we can't apply map 
// to it filter and all 
// typeof will be object 
// so we can convert the html collection to the array by rest oeprator [...collection] or we can use 
// the Array.from

// to check array we have Array.isArray(arr); 


obj2[1].style.backgroundColor="pink"; 


typeof obj2[1].style
// will be object 
// and just click enter in inspect 
// obj2[1].style enter 
// to get all the properties 


// or you can do obj.__proto__ to find all the 
// properties 



// accessing by the css selector 

// 1 single element 

document.querySelector('#first'); 
document.querySelector('.className'); 
document.querySelector('tagName'); 



// now className will gives you the first element match with it className and tagName 
// if you want to select all you have to do the 
// querySelectorAll('.className');

// it will returns the nodeList
// obj[0], obj[1]  can be accessed 
// can be iterate by for loop  as length is also given 

// for of loop can be applied as it is iteratable 
// for each can also be applied 
// callback function 


// now html collection does not iteratable and not map , filter and all 
// node list is also  iteratable but can't use map and all , so we can use the 

// array in boththe case 

// Array.from(obj).map() and all
// you can use both html collection and nodelist 
// like this or 
[...obj].map(); 


let objj2 = document.querySelectorAll('li'); 

// to select all by tagname\\\\

// like 
document.querySelector('ul li'); 
// to slect all 
// you can use  ul>li also 


// HTMLCollection

// Live collection of only HTML elements. Returned by methods like: document.getElementsByTagName()
//  document.getElementsByClassName() ✅ No text nodes, no comments, only element nodes (<div>, <p>, <span>, etc.)
//  Example: let elems = document.getElementsByTagName("div"); console.log(elems[0]); // <div>...</div>

// NodeList

// Can contain any type of node: elements, text nodes (like spaces or line breaks), comments, etc. Returned by: 
// document.querySelectorAll() → static NodeList of elements only childNodes → NodeList of all child nodes (including text 
// and comments) Example: let nodes = document.body.childNodes; console.log(nodes); // may include text nodes for spaces/line
//  breaks




// accessing by the tag Name 



document.getElementByTagName('h1'); 

// it returns the html collection 
// all the elemnts having this tag 
// can conert to array and do anything 

Array.from(obj).forEach((val)=>{

}); 
// or  [...obj].forEach





// accessing using the relationships 


//  parent node 
// element.parentNode or element.parentElement
// access the immediate parent 


// child node 

//  Nodelist returns blank spaces or text nodes also 
// but html collection gives the html elements only 
// ans node list also contains sometimes comment if no space , and space or text also 
// b/w html elements 


// element.children
// element.childNodes
// above give html collection 
// below gives node list 

// and these can be accessed via [0] or convert them to array list like we did it before



/// you can also do 
// par.firstChild
// par.firstElementChild
// par.lastChild
// par.lastElementChild





