

const parent = document.getElementById('parent'); 

parent.addEventListener('click', (e)=>{
    if(e.target.textContent===e.target.id)
     e.target.textContent = "i am clicked"; 
    else e.target.textContent = e.target.id; 
})