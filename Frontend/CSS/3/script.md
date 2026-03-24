
// what is vw 

h1 {
     font-size: 10vw; 
}

// so vw is actually the total width of your screen 
// and 10vw means 10 percent of it 

// same is the vh 
// viewport height 
// it is percent of your screen height 



// font -weight 
// font weight is actually for bolding the text 


h2 {
     font-weight:800; 
}

range of the font weigth 100 - 900; 
// you can write lighter, bold , bolder also 




// font-style 
// 
h2{
    font-style: normal ; 
    font-style: italic; 
    font-style : oblique; 
}


// line-height: 10px; 
// height b/w the two lines in the paragraph 


//  letter-spacing: 2px ; 
// so actually it means b/w the letter how much 
// word-spacing is similar 

p{
     text-transform: lowercase; 
     text-transform: uppercase; 
}




//  cascading  rules 
// much much important 

// as we know we can change color in multiple ways or apply any property in multiple ways 

// so which rule will be applied 

// is it synchronous fro css files 

// no not at all 

// there are rules proper


// highest priority

// order 
// specificity 
// type 
// important 

// prioirty increases down 

// order means synchrohnous css file 
// so the last change will be applicable of css file

// specificity 

// id, class, tag 
// agar id ne change kiya hai to wo jada matter karega 
// agar id nahi toh attribute 
// agar attribute nahi toh fir class 
// class nahi to child and descentdatn 
// or descendant or child ki same hoti hai 
// so it will decide by the order 
// after all element and group element comes 
// and both have same priority 


// type 
// inline has more priority 
// external has less then inline and internal also 
// same but for more specific they combined like if you do link before then external more 
// if you link after defining internal css 
// then internal first 


// important 
// if you mark important any property while writing css it will break all the rules 



important is written before semicolon 

h1 {
     color : blue !important; 
}


// so how do we decides 
// first  check important 
// then check if inline , internal external 
// then check if id > attribute > class > child=descendants > element = group elements 
// then check the order of syncrhonoity 




// now what about body tag 
// if you change in body tag color 
// and h1 color change 
// then to whom 
// means what about parent , grandparent and all if their props affct the child 


// so how does this cascading rules are 

// so actually all elements inherit from parent 
//  so the nearest parent including itsleft property is applied 


