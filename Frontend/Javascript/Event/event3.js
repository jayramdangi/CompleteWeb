
// eventlistener callback gives you the object 
// event that is very useful and has many information 


// what is the difference between event propagation and 
// event delegation 

// event propagation 
// that bubbling phase which happens in javascirpt is it's feature that always happens and that is the event propagation 
// now using that technique we can do event delegation , so event delegation is done by us event propagation 
// is feature of javascript 
// now delegation means instead of having listner to all the childs we can add listner to the parent only , a single listener 
// so due to propagtaion it gets the info and we can do what we want to 


grandParent.addEventListener('click', (e)=>{
     
     console.log(e); 

     // it contains x , y position 
     // target (imp)
    // we can even stop bubbling 
    // e.stopPropagation(); 

    // e.target   can tell exactly which element 
    // we have triggered 
    // inside the parent 



       
     
})



// how to remove a event listener 

// it is easy to remove a event listener 

grandParent.removeEventListener('click',(e)=>{
     console.log(e);
}); 

// so we can't remove like in upper way 
// to remove we should take this callback outside store it in a function and pass the same function 
// in both the add and remove 
// so reference will be same 

