

// today we will learn about css colors in depth 

// 1. named color 

h1 {
     color: red; 
}

// 2. rgb color 

h1 {
     color : rgb(13, 220, 18); 
     // total 24 bit 
     // 8bit for 1 to make it 256 
}

// 3. hexadecimal colors 

h3 {
     color: #2d34f5; 
}


// 4 , hsl 
//  
h4 {
     color : hsl(hue, sturation , lightness); 
}
// hue is color type 0 to 360 
// sturation and lightness is in % 10, 20% upto 100%



// 5, rgba 
// red , greed , blue , a 
// a means alpha 
// it goes from 0 to 1 
//  it is for opaque and transparency 


// you can do same with hexamdecimal coloours 

// and also with hsla 



// background-color 

// if we have to change the full body 
// 
body{
     background-color = aqua; 
}

// and we know how to select elements from slide 1 


// semicolon is important in css


// we can set image also as the background color as image 


h1 {
     background-image: url('https://...'); 
     background-size: cover ; 
     // to fit the image according to the element 


}



/// css fonts 
// how to change the fonts in css 


h1 {
     font-family : 'Trebucht' , sans-serif; 
     // it checks from left to right the first one avl in system is applied 
}


// a little discussion over sans-serif 
// arial , and many more fonts are it's child 
// if no font supported browser will shwo it's defualt font 


// 

h1 {
     font-family : sans-serif; 
     font-size : 30px; 
     or font-size: larger ; and all 
}

// what is this px 
// actually it is the pixel 
// there is 30em , 30vh, 30vw , 30rem and all 
// what are these 

// so when we have 1920*1080 is actually the screen size , no not 
// what is the length of 1 px 
// it is 1/96 inch 
// no it is not 
// actually it depends upon the screen size 
// suppose if we want 1080*1920 then it will divide height and width into 1080 parts and 1920 respectively and the 1 part will be 1 pixel 
// so pixel varies from screen sizes 

// so it depends on the resolution 
// in how many pixel will be created 



// now what is em 
// it is pronounced m 
// it is relative to the size of the parent 
// if parent has 5px 
// then 2em will be 2 times of it and so on 
// so if parent is body then it's default will be 16px depend on browser to browser 


// what is rem 
// relative to the root here html 
// it depends browser to browser in chrome it is 16px 


// % 
// if we do with percentage 
// it is % of parent size only 


// related to parent font size  (above)


// now we will 

