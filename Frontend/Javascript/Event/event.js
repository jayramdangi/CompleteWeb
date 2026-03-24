


const btn = document.getElementById('btn'); 

btn.addEventListener('click', ()=>{
     console.log("hello")
      
     if(btn.style.backgroundColor==="pink")
        btn.style.backgroundColor="orange"; 
    else
    btn.style.backgroundColor = "pink"; 
      
})

// Event is nothing the response to the action happen 
// click
// dblclick
// mousedown
// mouseup
// mousemove 
// mouseenter
// mouseleave
// mouseover
// mouseout
// wheel , mouse wheel is scorlled 
// contextmenu, right -click is triggered 

// submit 
// form is submitted 
// change , input/select value changes 


// we can use 
// element.onclick = function handleClick(){
//     element.textContent = "I am the best"; 
// }
// if we use above format then only one event listernet 
// can be there only 
// becuase key value in object 
// so we use add event listener


const element = document.getElementById('hello'); 

element.addEventListener('click', ()=>{
     console.log("hello2")
      element.style.color = "black"
     
}); 



// with addEventListener we can have multiple click events 


// Mouse Events

// click → element clicked (element.onclick = ... or addEventListener("click", ...))

// dblclick → element double-clicked (element.ondblclick = ... or addEventListener("dblclick", ...))

// mousedown → mouse button pressed down

// mouseup → mouse button released

// mousemove → mouse moved over element

// mouseenter → mouse enters element

// mouseleave → mouse leaves element

// mouseover → mouse moves over element or its children

// mouseout → mouse moves out of element or its children

// Keyboard Events

// keydown → key pressed down

// keyup → key released

// keypress → key pressed (deprecated)

// Example:

// document.addEventListener("keydown", function(e) { console.log(e.key); });
// document.onkeydown = function(e) { console.log(e.key); };

// Form / Input Events

// input → user types in input/textarea

// change → input value changes and loses focus

// submit → form submitted

// focus → element gains focus

// blur → element loses focus

// Clipboard Events

// copy → content copied

// cut → content cut

// paste → content pasted

// Touch / Pointer Events

// touchstart, touchmove, touchend → mobile touch events

// pointerdown, pointerup, pointermove → pointer/mouse/touch unified

// Window / Document Events

// load → page loaded

// resize → window resized

// scroll → window or element scrolled

// beforeunload → page is about to close

// Other Events

// contextmenu → right-click menu

// wheel → mouse wheel scrolled

// error → JavaScript or resource error

// Key Differences: Normal vs addEventListener

// Normal property (onclick, onkeyup, etc.) → only one handler per event, new assignment overwrites previous.

// addEventListener(eventType, handler) → multiple handlers allowed for same event, and event type without on.

// ✅ TL;DR:

// Use on... properties for simple, single handlers.

// Use addEventListener for multiple handlers, dynamic attaching, and modern best practices.
