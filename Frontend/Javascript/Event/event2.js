
// suppose if we have multiple childs 

// of a single parent 
// now we have to add EventListener 
// on every child if we want to change them differntly 
// but what if parent can listen which 
// children is clicked and take action 
// so only one event listener needed


// that is event bubbling 
const grandParent = document.getElementById('grandParent'); 
const parent = document.getElementById('parent'); 
const child = document.getElementById('child'); 

grandParent.addEventListener('click', ()=>{
    
     console.log('GrandParent is clicked') ; 


})

parent.addEventListener('click', ()=>{
    console.log('parent is clicked'); 
})

child.addEventListener('click', ()=>{
    console.log('child is clicked'); 
})


// so in nested 
// if you click child 
// if triggers to the parent 
// and then to grand parent but hows 


// window-->document-->html-->body-->grandparent->parent->child;

// actually this happens by the capture phase 
// target phase and bubbling phase 

// suppose we clicked the child element 

// capture phase 
// tree is traversed till the target element 
// then bubbling while coming back it 
// checks all the event listerner (bubbling phase)


// ✅ Summary:

// Capturing phase → like recursion (downward traversal)

// Bubbling phase → like backtracking (upward traversal)
// But both are part of DOM event propagation, not actual JS recursion.


// now in evnet listener we can pass one more arg 
// in side of the callback and that is 
// true 

// it means when we do dom traversal 
// it executes the event listeners in the 
// capture phase itself 
// while traversing when it reaches 


