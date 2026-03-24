
// const sum = require('./sum'); 
// const sub = require('./sub'); 
// const mul = require('./mul'); 
// const div = require('./div'); 

// now if in any other file we need all this 
// we again have to write the four lines better is we import it in any file and then export from it 
const {sum, sub, mul , div}= require('./calculator'); 

// by default when we give any folder it looks for the index.js named file and import from it 



sum(3,4) 
sub(5,2)
div(5,2)
mul(5,2)

