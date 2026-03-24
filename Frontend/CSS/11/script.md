
// flex items and media query 

// order 
// so by default every element has order 0 
// but if we want to place the number in order 
// we can give -ve , +ve numbers 
// so they will arrange in ascending order 

.container{
    display: flex; 
}

  .box1{
  order:-1, 
  }   

// now box1 will be at frontend 


// flex-grow 

// the flex-grow property defines how much a flex item should grow 

// suppose you have 5 elements 
// in container now there is some space on right that is left out 
// so if we use flex-grow that element will take space 
// if we do 1 100% of remaining space will goes to the taht box 

// if box1 and 2 wants the space in 75, 25%
.box1{
     flex-grow:3;
}
    
.box2{
     flex-grow:1; 
}

means you can assume it to be in propertion 
it divides the remaining space only 

// actually what happens all vlaues add up and then divide by remainging space 
// and then multiply by their values to get value 

// and also when screen increaase they will increase also 

// flex-grow , main axis pe grow karta hai 
// like if you do flex-direction : column ; it will increase along vertical 


// flex-shrink: 
// the flex-shrink , it describes when the screen size reduces how much they should shrink 
// so by defualt all 1 
// means everybody will shrink as same as other equally 

// but if we increase value the one with hihgher value will shrink much more 

// matlab yahi hai elmenetns ki total space kuch hai jav 10 px se shrink hoga toh 10/all shrink vluae
// and then multiply 



// the flex-basis

// the flex-basis sets the initial size of a flex iterm before any extra space is distrubted or the item is allowed to grow or shrink flex-basis:auto ; by dfault , you can give by ehight also 
// uses the items content size , or widht/height if explicity set. 



// align-self 

// it helps you to change align-items property for a single element 
// if you have set align-items : center for all box but you want third box to be at start in align-items we cand do 
align-self : start; 



// no justify-self in flexbox 


// we can give flex: 2 2 200px; 
// it is flex-grow, flex-shrink , flex-basis








