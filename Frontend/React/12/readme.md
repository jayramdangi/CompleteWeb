useLyoutEffect hits the performance so much 

let's learn about router 

so in normal , html css , js 


we can make multipage website 

so how we change the cotnet dynamically in react 
how can we make multipage website with help of the react 
ye html ko leke aata hai js or fir display karwata hai multipage me that's why time consumeing and re load

in nmormal js it reloads when we switch b/w pages but not in react 
because js dynamically changes content in react 


react me ek hi html ki file hoti hai or content js ki help se hum change karte hai 

toh js hamare page ko easily manipulate kar sakta hai 


tobh react router ek library hai jo ki is kam ko efficeintly kar deti hai 


so actaully we uses the routing 


now ye sara code apan khud bhi useState and all se kar sake hai button click pe koi problem nahi hai 

par chize bahot bahot zyada complex ho jayegni 




npm i react-router only before it was react-router-dom 


always go to the documentation 


npm i react-router 


now make multiple pages , 
home.js , contact.js and dashboard .js 

now home page me jo darhsan ho function Home()
{

}

wo darshado aap 

now home sabke liye common rakhna hai 

or fir dynamically hume home.js , contact.js and dash ko hume change karwana hai 


so how can we acheive it 

toh aapko sabse pehle <BrowserRouter>

likhna hai main page pe 

fir uske andar aapko 
Routes declare karne hai 

or Routes ke andar multiple Route hota hai 

roh Route ke according Routes hame ek chiz lake deta hai or / matlab default 



<BrowserRouter>

<Routes>

<Route path='/' element={<Home/>}></Route>
<Route path='/contact' element={<Contact/>}>

</Routes>

</BrowserRouter>


// nav link in the Router 
that is the Link 
// it is same as the a 
but a realoads the page 

<Link to="/">Home</Link>


in links ko aapko browser router ke andar hi likhna padega iske bahar nahi 

baki pages me likh sakte hai kyunki browser router toh main page pe hi hoga 



// nested routing 
// ab hum yahi pe likh sakte hai is chiz ko 
// Route ke andar Route  
// not Routes ke andar Route 

so from here we can define all our routes and outlet is the thing that at what position the things should dipslayed inside the nested route because home ke andar contact hai to wo contach ka static content kaha pe hog ai sliye non statc outlet me hoga 


// or ye link wagerah at the end a me hi convert hote hai 



// nested routing 


<Route path="/Details" element={Details()}>
  
  <Route index element={<Zero/>}/> // by default khuelge
  <Route path="hello" element={<Hello/>}/> // nested me / se path nahilikhegne fir wo root se dekhega nahi toh 




</Route>



ab outlet ko bato details ke andar kyunki uska sttic content + routed content 



or ye outlet automatically path bhi catch kar lete hai or fir dikhatet hai 


or link bana dena in nested me 



route params 


agar hamare pass 10k cities hai toh hum hard code na kare agar ek object me 1000 object ho 