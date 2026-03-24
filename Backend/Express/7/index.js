

const express = require('express'); 

const app = express(); 


const authRouter = require('./routes/authRouter'); 


app.use('/auth', authRouter); 
// agar koi /auth se start hota hai toh woh iske andar ghus jayega 
// or ye authRouter bhi middleware hi hai jo apne aap next or ye sab usme use karta hai 

// don't do 
// app.use('/', userRouter); 
// app.use('/', authRouter); 

// otherwise it will checks all the routers 


// so the better or the alternative solution is use /auth , /user , so we know the property of use 

// toh ab hume pura likhan hoga 
// /auth/login




