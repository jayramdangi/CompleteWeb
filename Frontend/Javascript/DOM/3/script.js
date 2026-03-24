 

// difference b/w 
// innerHTML
// textContent
//  innerText


// document.getElementById('first').innerHTML; 


// so innerhtml can even print everything 
// also gives the strong , span tag written inside that 

// innerText, textContent
// they just give the text 

// difference b/w innerText and textContent 

//  textContent can show display: none tags inside it text



// here we will learn how to create html element 



// create a list for Ts

const element = document.createElement('li'); 

element.innerHTML='OS'; 

const parent = document.getElementById('list'); 
parent.appendChild(element); 

// we can do append , also 
// dif in append and append child 
// we can give multiple in append 
// like append(element, 'hello', element2); 


// how to create text Node 
const textNode = document.createTextNode('hello coder army'); 

parent.append(textNode); 


// create a attribute node 

const element = document.createAttribute("id"); 
element.value = "first"; 

// we can attach this attributes to the tags 
// const curr_list = document.querySelector('li'); 

// curr_list.setAttributeNode(element); 





/// accessing the attributes of the element 

document.getElementById('first').getAttribute("style");

// you can set the attribute 
element.setAttribute('id', 'jay'); 
// id will changed to jay 

// we can remove attribute also 
element.removeAttribute('id'); 




// how to add the noodes into the dom 

// appendChild, append already done 


// take the access of the parent 
// insertBefore
// 
// const parent = document.getElementById("root"); 
// const element = document.createElement('li'); 
// element.innerHTML="TS"; 

parent.prepand(element); 
// to store in starting of parent 


const child2 = parent.children[1]; 

parent.insertBefore(element, child2); 




// now we have the replaceChild
parent.replaceChild(element, child2); 






/// what if we do 

parent.innerHTML = "TS"; 
// it will not create any list 
// but if we do 
parent.innerHTML+="TS"; 
// but actually it will add as a text node 
// to make it a element 

parent.innerHTML+="<li>TS</li>"; 




// what if we have to insert a element just at the parallel levl of the ul 
// not iside it or before inside it 
// so we cna use adjacentElement


const element = document.createElement('div'); 
// beforebegin , before the element itself


parent.insertAdjacentElement("beforebegin", element); 



// delete node or element

// parent.removeChild()