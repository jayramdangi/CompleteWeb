

// CSS BOX MODEL 


// what is css box model 

whenever we go to any element by cursor of inspect a box is selecting what it is 

so every element is wrapped up inside the box 
whether it is div , h1, h2 or anything 

// every html element is rendered as a rectangular box according to the CSS Box Model 

// Each element's box has four parts : 

1. Content Box - where the actual text , image or other content appeas 
2. Padding box – the space between the content and the border.
3. Border box – wraps around the padding and content.
4. Margin box – the outermost layer that creates space between this element and others.



// suppose in h2 

h2 {
       border-color: black; 
     border-style: dashed;
     border-width: 15px; 
     padding: 15px;
     margin: 10px; 
}



// first come content 
// then padding 
// then border 
// then margin 


// block level elements take the full width 
// so we can change i't width also 
h2 {
     width: 10vw; 
     height: 10vh; 
}
// now this will be total height and width of that content , not box 
// and content will be withtin this box only 
// so we can fix the width and height of the content 
// now we can apply border to it 

h2 {
     width:20vw; 
     height: 20vw; 
     border-width: 10px; 
     border-color: brown; 
     border-style: solid; 
     border-radius: 10px; 
     // can define all in one line 
     border: 10px black solid; 
     // when we give two arg in border width it will 
     // be allocated to top and bottom 
     // and 4 then from top to clockwise 


}

// we can give padding also to above 
//single arg for all , double for top/bottom and left/right 
// all four clockwise 


// by defualt chize kaam kaise karti hai 

// when we set the width and height 
// actually it is of content 
// when we add padding it is addition over that width and height 
// border is also addition to that 
// margin is also addition to that 


// so total width = width + padding + border + margin 
// so total height = height + padding + border + margin 


//  margin is actually for the outside 
// 
// margin collapse means if two box margin are touching each other we take only one margin max of both 



box-sizing: border-box; 

by default it is box-sizing: content-box; 


what happens in the box-siziing border box ; 
we have seen what to do in contetn box above 

lets border-box; 

// so actually box-sizing border-box means the height and width given is equal to content + border + padding 

// so first space assign to border then padding and the rest will be assign to the content 

// margin se koi farq nahi padega wo apne aap dekhlega uska wo included nahi hoga 

// so when we apply the box sizing border box then the content will decrease / increase on border and padding size changes but not repond to margin changes 


// so this border box is just for more predictable output 

// so need to calculate total width every time 


// hover property when we move cursor
// if we want to do some operation 

.card:hover {
     background-color: pink ;

}
.card:hover h3 {
    color: red; 
    transform : scale(1.2); 
}












