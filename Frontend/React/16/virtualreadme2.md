

why dom manipulation is costly ??

DOM is an API provided by the browser , so that JS can interact with the visible elements .


1. DOM is slow (no)
Your DOM is slow (those who can't write good coddee); 

DOM updates are costlier , in order to draw something on scrre, js has to pass a message to brows4r , browser pass on to lowe lvel languages , hardware is accessed and ui is updated 


2. DOM is slow The butterfly Effect 

 1.You accessed layout properties browsers has to recheck values before returning  and reflow 

 2. You updated the same value again and again . brwoser will still do Repain and Reflow 

 castophric effects 

 now innerText and textContent 

textContent respects browsers scheldule 

innerText deals with visible text, it triggers reflow syncrhonolusly 

text Node 



what is virtual DOM 


suppose there is a newbie developer who is not that good with optimizations 


so we can say to him bhia tum rehne do 
tum toh js library react sikhlo 
dom manipulation tumhare bas ki bat nahi 
hai 

wo hum pe chhod do , hum dom manipulate kar lenge apne hisab se 

tum apne ui pe focus karo or chodo ye sab chize 


libraries kaise karengi apne hisab se dom ko manipulate 

so library have virtual dom 


toh React jo hai wo experienced developer hai 
tum React ko insturction toh 

example 

if you create count , setCount 


on changing count if it is same it will not re render 


what is virtual DOM 

virtual DOM is a simpel JS object , that is representation of the DOM Structure 


so virtual dom is lik e

{
    "type":"div", 
    children:[
        {
            type:"h1", 
            children:"hello how are you"
        }
    ]
}


what is jsx 

jsx is xml like expression compiled to function call 
babel is transpile that convert jsx into react elements 

but how 

so jsx is transpiled into function call  jsx(type, props); 

function jsx(type, ...props)
{
     
}
it returns the object nomral js object or react element 


so when we do this it returns the bojet


now the main object is transferred to the another library named as the react-dom 




react dom me toh chize hai 

reconciler + rendered 


fibre object - Plain js object 
