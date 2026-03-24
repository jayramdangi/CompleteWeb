// zindex, float , clear , overflow


// zindex , when we position the elements 
they overlap sometimes so which should be above and which one below 

// higher the value will show first

// static me z -index use hi nahi hota hai 


// if one is static and other is position with anything like relative , absoulte , fixed , sticky tehn the position will come over up 

// but in case of two positioned the z index is there which decides 
// default is 0 /auto


// z-index ko hum negative bhi kar sakte hai toh fir wo piche chala jayega static ke bhi kyunki stattic ka by defualt 0 keh skate hai 


// conclusion 
// static and postion me sirf position ke zindex ko change karke aage piche kar denge 
// piche ke liye negative 
// sttiac se aage toh hamesha rahega hi 

// postion and postion 
// compared by z-index value
// higher the value will be visible 


// overflow 
// if you put too much text in div and it can't hold then it goets overlfow 

overflow:visible; // by default 
overflow:hidden; // it gets hidden
overflow:scroll; // it will scrolled in the box 


// float and clear 

imp topics 

// suppose if we have the image and para now p is block level so it will come in next line of image , but image has some space so we want to start there only so in img we can do 

img {
     float: left; 
     // or right
}


// clear 
// now suppose we float one image at right 
// then we are floating antoher image on right 
// now both will be horizontally attached adjacently 

// so if we want vertical means if already image is in right and we do antoher image right then it should come below right to that image we use 
// clear 
img 1 {
    float: right; 

}

img2 {
     float: right; 
     clear: right; 
}; 

image is a inline block element 


 clear ka sidha sa matlab hai agar mere right/left mentioned in clear koi image float kar rahi hai toh meko uske below space dena 
 or space milegi float ke according right or left 


// clear both , agar left or right me koi bhi float kar raha ho toh next line me leja


// agar ek img left me or fir para 
// or next image right me usi para pe first image khatam hone ke bad karni ho to 

img1 {
     float : left; 
}
img2 {
     float: right; 
     clear: left; // agar left me koi ho toh niche le jao 
}





