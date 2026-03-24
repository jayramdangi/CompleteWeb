const form = document.querySelector('form');

// form.addEventListener('click', (event)=>{
    //  console.log(event.target.value)});
    // so it will gives the elements which are clicked

// form.addEventListener('input', (event)=>{
//     console.log(event.target.value);
// })
// in this input whatever we write in input box even a single char is triggered 
// used in chat apps 


// form.addEventListener('change', (event)=>{
//         console.log(event.target.value);
// })   jaise hi focus bhar ko hatke gaya like 
// aapne input me kuch bhi change kiya or uske bad aap ne bahar ya kisi input pe click kiya wo trigger ho jayega if no change and click outside no trigger 


// form.addEventListener('focusin', (event)=>{
//     console.log(event.target.value);
// }) // focus means when you click on something input the value inside it will be print
// same event is focus also but it does not bubbles


// form.addEventListener('focusout', (event)=>{
//     console.log(event.target.value);
// })
// above is same as the blur  but blur does not propagates 
// focus out matlab is se dusre pe jayenge toh prev wale ke element ko trigger karega 



// form.addEventListener('dblclick', (event)=>{
//     // console.log(event.target.value);
//     console.log("double click")
// })



// form.addEventListener('reset', (event)=>{
//     // console.log(event.target.value);
//     console.log("form Reset");
// })
// button type should be reset 
// and for below 
// button type should be submit 
//

form.addEventListener('submit',(event)=>{

    event.preventDefault();
   
    // const first = document.getElementById("first");
    // console.log(first.value);

    // const second = document.getElementById("second");
    // console.log(second.value);

    // const third = document.getElementById("third");
    // console.log(third.value);

    const data = new FormData(form);
    
    for(let [key,value] of data.entries())
        console.log(key, value);
    // form Data gives the object
    // .enteries gives the 2d array 
    // and we are destructuring it 
    // why for of not for in 
    // for in gives inherited props also unles filtered 
    // while for of gives wn props 
    // order is not guaranteed in for in 
    // order is gurantedd in for of 

    // console.log(Array.from(data.keys()));
    // console.log(Array.from(data.values()));

    // keys values

    // but in object we do the Object.entries(obj); 
    // here how can we do data.keys() and data.values()
    // because formdata is not object ; 
    // it is map like 
    // which can have repetivitve keys also and we can do this stuff 



    // const result = document.getElementById('result');
    // result.innerText = `${first.value} ${second.value} is a good Boy`;

    // document.body.append(result);



})
