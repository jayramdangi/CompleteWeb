
<!-- position in css -->

so there is static , relative , absolute , fixed , sticky , 

// suppose we have four horizontal blocks 
// now if we have to shift second element slightly how can we do withotu disturibing other 3 


// so by defualt position is static 


// now how to change 

//so for box2 we do position: relative
// top: 10px; 
// when we do position relative and top, left n all 
// so it is related to it's original position 
// top and left from it's orignal position 

// static matlab orignal position only , top , left not work 


// absolute , what is this absolute 
// in case of absolutee 
// when we do position: absolute; 
// in this case the box leaves it's position , orignal postion will not remain intact 
//  it will leave space and other will take that position while relative intact it's orginal position 

// now how top ,left works in absolute 
// it checks it's parent element 
// if static it leaves 
// then check parent ka parent 
// if position : relative then it take reference from it and if not found it will go till body 
// and then take reference from view port 


// fixed 
// fixed hamesha apna top , bottom view port se hi nikalega or apni position chod deta hai 
// or ye hamesha scroll down pe bhi rehta hai 

// it behaves like the inline-block 
// so you can set width 100% adnd do universal selector m0 and p0


// sticky 

// only applicable till the parent container is visible

// hw from where parent or root the top is calcualted 

any nearest  ancestor other than overflow: visible ; 
sticky take
like 
overflow:hidden; 
overflow: scroll; 
overflow: auto; 

// it behaves as relative and then fixed; 



