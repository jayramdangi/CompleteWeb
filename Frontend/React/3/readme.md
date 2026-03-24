
// deploying our react app on the live server 


// parcel is the bundler jo hamare pure code ko optimize way me likhta hai 



// first do npm init 
// npm i react react-dom

mention type = module in html link

do npm i parcel 

then do 

npx parcel index.html 

mujhe bundler ko dena padta hai fir server ko kholna padta hai 



// error aaye toh main name ki key hai package.json me usko hata do 



ye server build karne ke bad .parcel-cache banata hai toh rebuild karne me time nahi lagta hai 

// or yaha pe dist folder bhi hota hai 

// code gaye kaha optimize hoke 

// kya hum pure code ko production me dal skate hai 
// nahi sabko wrap up karke bundler le aat ahi 

// toh production ready code jayega dist folder ke andar 

npx parcel build index.html 
// iska matlab proudction ready code 

// dist ke andr html or js ki file hai 


// mapping file bhi rehti hai usme dist me usko delete mardo wo wapas code lane ke liye hoti hai 
// orignal code ko 


// toh hum ye nahi chahenge ki hamare algorithm kisi third party ke pass chale jaye 



toh isliye hum deploy kahi or karenge kisi company ko , toh hum usko code thode hi denge mapping wala nahi toh wo hamara code regenrate kar lega 

even agar images hoti hai toh unke bhi copress kar deta hai 



