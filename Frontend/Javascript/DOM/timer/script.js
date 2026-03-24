

setInterval(()=>{
   
    const element = document.getElementById('timer'); 

    let t = new Date().toLocaleTimeString(); 
     
   let time = new Date(Date.now()).toLocaleTimeString([], {
  hour: '2-digit',
  minute: '2-digit',
  second:'2-digit',
  hour12: true
});

   element.innerHTML= t;
   element.style.fontSize= '200px'


   


}, 1000); 

