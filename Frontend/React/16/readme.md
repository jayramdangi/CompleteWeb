
DOM document object model 


can we see the DOM 

yes and no 
yes as we can understand 




what is not dom 

suppose if we have the html file 
and we remove the </html> and </body> they 
are still visible in browser console elements 

so html file is not the dom 

when we go to the elements in browser we see html file 
no it is not a dom 
as we can see css there when we add element by css 


so when we do window.document is that dom 
it is how browser perceives a DOM object brwoser kaise dom ko percieve kart hai uska ek version 

2. elementns patnel data- no it is current DOM strubure translated into ui 



DOM 
Document object model 
object , nodes element s same hai 


jo bhi humne html me likha hai usko object me convert karke object banana 

Document - Representation of markup 
Object (nodes , tags , object): objects inside the document 
Model - is Structure of Document 


so convert html to the object tree 


but how really it builds or works 


so two parts 
creation and consumption 

we only learn consumption part 


it has three moving parts . 
1. Core Dom - browser internals 
2. Specification 
3. DOM API


1. Core DOM 

HTMl is just a text file only 
it goes to brwoser as a input 
just like a function argument 

broser are in low lang and mult lang like c/c++

now this html is input for c/c++  using html , constuct objects using struct 


stores the objects , in a tree data structure Data strucutred representing the DOm 

now that display in the ui 


now browser gives us the api to change this data strucutre as js can not change this directly and other browser can use other data structre , the echma decides the api internal implementation is of the browser 


so js will say to browser , it will trigger c++ and that c++ will trigger the hardware for the pixel paint and all 


DOM API 

this is the way to change any elment 

document.getEleemntById("abc).style.color="red"; 
js doesnt now what is this 
it handls over the contorl to the browser 
browscess passes the function to the bridge 
js can indireclty manipulat that c++ dom via a bridge or the web api's provided ✅ JS can directly change the DOM

But through a safe Web API layer, not C++ memory.

to c++ world  to change the pixel 

so above we can see how costly the dom manipulation is along with 
castrophic effect , elemnet size poistion changes so reflow and repaint 



without js our html page is rendererd  in ui . 



The Document Object Model(DOM) is the data representation of the objects(low level lang object) that comprise the structure and content of a document(out markup html) on the web . 



In memory , C/C++ Objects (ro any other low level langueage) representing html text contnet in a tree data strucutre that is currenlty displayed in the browser . 

Each Tag correspond to a Node in the tree (which contains infomration like sibling height , widht , layout position); 


it is not necessary that browser create a tree data strucutre for dom they can implement by anuthing 



specification 
rule set by organziation like echma 


it doesn't matter what is the internal logic of browsers . 

browsers must foolow the standards set by w3c . 
the DOM represents a document with a lgoical tree and provides a set of defined methods to manipulate and view the DOM . 



how teh document (js ) is looks like 


DOM
Document (root node )
/        \
Doctype  html 
        /     \
    head      body
    /
  style 


  now this document strucutre is standar set by w3c same for all browser 



this html is the node and all document , docutempe , head body all are node 




DOM api 

so dom is a programming inteerface for web documents . it represents the page so that programs cna change the document strucutre , style and content . 



everything that is a part of visible ui can be manipulated by the dom 

read , create , delete , update 





How to optimize the performance 

1. avoid layout changes in the in a loop (Bathc updates); 

wrong way : 

const list = document.getElementById('list'); 

data.forEach(item=>{
     list.innerHTMl += `<li>$item</li>';// triggers reflow each time  
})

right way 

const list = document.getElementById('list'); 
const fragment = document.createDocumentFragement(); 
data.forEach(item=>{
    const li = document.createElement('li'); 
    li.textContent = item; 
    fragment.appendChild(li); 
}); 

list.appendChild(fragment); // single reflow 

// documentFragment create a empty documnet container 
// and at once we append that 





2. optimizations 

for(let i=0; i<1000; i++)
{
     document.getElementById('counter').textContnet=i; 
}

above is the wrong operations 

cache the dom references 

take document.getElementById in some var outside


3. otpimization 
style changes 


use Css classes 
rather thena 

element.style.left='100px'; 
element.style.top = '100px'; 
element.style.width= '100px'' 
element.style.height = '100px'; 


// triggers layout clculation each time 

use
element.classList.add('transformer'); 

.transfomerd {
     left: 100px, 
     top:100px; 
     width: 100px; 
     height: 100px; 
}
only one time dom call 





3. otpimization layout thrashing 

whyn we read and then change the widht then in that case browser forces the reflow 

ex wrong way 

const items = document.querySelectorAll('.item'); 
items.forEach(item=>{
     const width = item.offsetWidth; // forces reflow 
     item.style.width = widht+10px // updates 
})

above is inefficient because 

reading layout properties like offsetWidth forces the browser to calcuate layout reflow , follwed by repaint 

right way : 
Batch read and then Batch write operations sepeately 


consgt widths = Array.from(doc.queryselecotrall('.item))
then write on this array 




4. Document Fragement 


already done 

suppose you are appending one by one use doc fragmeent



5. template 

we can create a predefine ui by this template 
