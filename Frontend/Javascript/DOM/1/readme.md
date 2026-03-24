
how to use javascript in your website , webpage 

how to change it dynamically 

js helps to dynamically manipulate the page 

means response to somethign if we do smething our webpage should respond 


so this html file is in the document 
means stored in the document object 
of the window(global obj) -> document 


document.getElementById('first').innerHTML 

now we can manipulate the page with the help of js 
suppose if someone clik on submit we respond to it 

like calculator 


the dom is a way to represent a wb page so that program like js can interact to it 
and apply some logic also as it is programming lang 


browser automatically converts to document or object 


why converts?? 
so js can manipulate it 

webpage is in html and it is converted in the form of the object

as we can do any change in the object 



        hierarchy 

              window
            /        \
        document   many other like console ,setimeout and all
        |
        HTML file 
        /       \
        head   body
        /\        |
    meta  title  all childrens 
           |
         textNode



so all the information of the webpage is stored in the object 

<h1 id="first" class="header1">hello Coder army</h1>

so how does this above element shows as 
{
    id:"first", 
    class:"header1", 
    textContent:"hello Coder army",
}

// so every attribute is like key value pair 
// and childrens in the array 


// you can even delete it 
// because you can delete the object 

// because we are master in changing the object 


// how to access this element 
// you can access directly like 
// document.documentElement.body. and bla bla 

// but the simple thing is search by id , tagname and all 

document.getElementById('first'); 


const obj = document.getElementById('first'); 

// actually we can have the exact names but we prefer to select by somethings 



// typeof obj 
// and obj.__proto__ 
// will have all the key and value as the attribute 
// or property 

// this .__proto__ adds innertheml to it and id and all 

// obj.className 
// because class is reserverd key word 
// it is for class of js 
// but html class ko refer karne ke liye we have 
// obj.classname








