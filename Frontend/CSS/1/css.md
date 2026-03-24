
css 

cascading style sheet 


we know the html , we can build the structure of the website , how can we make it beautiful 
so css can do styling by shifiting positions , fromat , font , color , bg color and multiple things , organize the things and all 



// html comes up at 1990 
// at that time there were no css 
// so developers said website looks so simple 
// so there were updation in html 
// html came up with the font tag 
// in index.html you can see how we style without 
// css 
// <h1><font color="red">hello</font></h1>

// css is of three types 
// inline css , internal css , external css 

// inline css 
// inside tag only 
// <h1 style="color:red;">

// external csss 

h1 {
     color:red; 
}

changes all the h1 to the red 

this selector is known as the select by element 


// so ul , h1 , li changes all the things

// select by element 


// selecting by class name 

.className {
     // perfrom this activity for all the classes 
}

// so you can give lists , para , and all the same class rather then doing it with the ul or h1 


// now you cand do the same with help of the id 

#id {
     
}




/// how to change for the full background change 
// so we can change the body tag 

body {
     
}

// * is universal selectors that selects every tag present insidde the body 

// group selector 

h1 , h2 , #jay {
     
}
// so by comma you can change at once 



// draggable 

// it is not of css it is of the html property so write in html tag 
<h1 draggable="true">hello</h1>

//  contenteditable="true" 
// user can change the content 

// all lowercase in html and css 


// now we can select with this draggable and contenteditable in the css 
// they are also the css seleector 

h2[draggable="true"] {
     
} 




//  above is known as the select by attribute 





// descendant selector 

<section>
<div>
<p><p>
</div>

<h1>
<div>
<p></p>
</div></h1>
</section>

section p {
     
}

section ke andar jitne bhi p hai chahe wo child ho , grand child ya fir patal me bhi chupe ho sab pe lagegi property 

or multiple section hone toh multiple sectiono pe 



// child selector 
// direct child pe hi lagega 

section > p {
     background-color: red; 
     // it looks for direct child only 
}


// id selctor with class

#id.class {
     // it checks the ele with both with and conditiono having id and class
}


// you can't do 
// p> div 
// you can do 
// div > p 
// it is because 
// har koi kisi ka bhi element nahi ban sakta 


p , h1, h2 , h3 .... h6 are block level elements
and also div and section is block level elements 

now the above p, h1, h2... h6 can not have other block element as the child 
// like p ke andar p 
// p ke andar h1 , h2 , div, section 

// but you can make inline elements as the child like anchor and all 


// but div and section can have other block ele as child 

// ul also has properties that only li can be it's child no any other tag can be child like div , h1 , h2, h3 and all 
// so you can't do in css ul > div or ul > li 




// rule 1. inline can contain inline but not block 
// block can contain inline as well as block 

// but block containing block has some rules 

1. theese are divided into two 
There are two big practical buckets you need:

1️⃣ Phrasing (text-level) content

→ things that behave like text

2️⃣ Flow (structural / block) content

→ things that create structure/layout

🔹 RULE 1 — Text elements are NOT containers ❌

These elements can contain ONLY phrasing content:

<p>

<h1> … <h6>

<label>

<caption>

<legend>

✅ Allowed inside them:

text

<span>, <a>, <em>, <strong>, <img>, <code>, <input> …

❌ NOT allowed inside them:

<div>, <section>, <article>

<p>, <h1>–<h6>

any block / flow element

📌 Example:

<h1>Title <span>here</span></h1>     ✅
<h1><p>Title</p></h1>               ❌

🔹 RULE 2 — Containers can contain almost anything ✅

These are generic / structural containers:

<div>

<section>

<article>

<main>

<aside>

<nav>

They can contain:

text

inline elements

block elements

headings

paragraphs

other containers

📌 Example:

<div>
  <h1>Title</h1>
  <p>Description</p>
</div>   ✅