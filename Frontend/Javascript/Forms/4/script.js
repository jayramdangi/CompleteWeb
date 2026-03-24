

const form = document.querySelector('form'); 
const correctAnswers = {
  q1: "a",  // Charles Babbage
  q2: "b",  // Delhi
  q3: "c",  // Mars
  q4: "b",  // Pacific
  q5: "a",  // Tiger
  q6: "b",  // Oxygen
  q7: "b",  // Cheetah
  q8: "b",  // Jupiter
  q9: "b",  // HTML
  q10: "c"  // Japan
};



form.addEventListener('reset', ()=>{
    console.log("form reset"); 



})

form.addEventListener('submit', (e)=>{
    e.preventDefault(); 

    const data = new FormData(form); 
    // now this will give us the object 
    // we can convert this into arrays 
    /// and search f

     let score =0; 

     for(let [key, value] of data.entries())
     {
        if(correctAnswers[key]===value)
            score++; 
     }
     const result = document.getElementById('result'); 

     result.innerHTML= score; 

      
      // give defautl value to the 
      // not slected like -1 or something if 
      // we have to d negative marking 
     
})