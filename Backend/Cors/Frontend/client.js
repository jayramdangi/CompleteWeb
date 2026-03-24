



const element = document.getElementById('hello'); 

async function main()
{try{
     const data = await fetch("http://localhost:4000/data"); 
  
      const response = await data.json(); 
       
      for(let key in response)
          element.innerHTML+=(key+' '+response[key]+'\n'); 

      
}
catch(err)
{
     element.innerHTML=err; 
}
}

main(); 