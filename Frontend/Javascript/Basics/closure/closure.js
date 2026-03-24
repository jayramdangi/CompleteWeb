



// scope and closure , high order function 

let a =10; 
const b = 20; 


// scope of this variable is global anybody can 
// access them 
// even function , blocks or anyone 


// now if we create a variable inside a function 
// we can't access it outside , it has functional scope

function greet ()
{
     let c = 30; 
}

// can't access c 

// so global : - accessiblee to everyone 
// functional : accewsbiel only to that function 
// block level scope : accessbile only to that block 

// var does not respect the block scope 
// liek if , for and all 




// you can make multiple variales with same name 
// in different scope 
// whenever you access variable 
// it sees in the closest level like in funciton it sess functional scope and not foudn then goes to global level 

// funciton ke andar function me bhi same variable naming ho sakta hai 

function createCounter()
{ 
    let count =0; 
     
     function increment()
     { count++; 
        return count; 
     }

    //   increment(); // or return increment
    return increment; 
}

const counter = createCounter(); 

counter(); 

//  now count variable will increase 
// the number of time you call counter(); 
// 1 , 2, 3, 4, 5

// but how it is possible to access the count 

// closure a function that remembers the outerscope variable even when the outer function is finished 


// behind the scenes what happen 


// so actually used things by inner function 
// gets memory at the heap 
// so when outer functions get exhauseted 
// it deletes out 


// If inner function doesn’t use outer variable → variable stays on stack.

// If inner function uses outer variable and lives longer than the outer → it’s moved/copied to heap to keep it alive.


// what is the use case of this closure 


// we use it in the redux 

// suppose we are making a banking application 

let balance = 500; 

// now the website is too big 10k lines of code 

// what if any develpoer doers balance+="Rohit";
// balance-=500; 


// so this error is coming because developer has 
// directly access to this variable 

// so if we want this balance to access via some methond 
// so we can check number, is there or not and something like that 


// so how to resovle that 

let user = {
    balance: 500,
    deposit: function (amount){
        if(typeof amount ==="number" && amount>0)
        this.balance+= amount; 
        return this.balance; 
    }, 
    withdraw: function(amount)
    {
        if(typeof amount ==="number" && amount>0 && this.balance>=amount)
        {
            this.balance-=amount; 
            return this.balance;
        }
    }
};

// this hold the reference of the current object 

// but what if develooper does 
// user.balance = 50000000; 

// so how to remove that direct access to the developer to balance , 
// how to make it private 

// if balance is global variable 
// you can access without this 

// so how to do something 
// that user can only access the method only 
// not variable 

// so we have to make it private to avoid the accidental changes


function createBankAccount()
{
    let balance = 500; 
    // now balance is private so can't access outside 
    // it 
    // but can be used by inside method 

    const user = {
         deposit : function (amount){ 
            if(typeof amount ==="number" && amount>0)
            {
                balance+=amount; 
                return balance; 
            }
         }, 
    }

    return user; 

}


const customer = createBankAccount(); 

// now in this object we can call function directly 
// and we do not have direct access to them from outside 
// but any function 
// remembers outerscope variable 



// so it helps to create a private variable 

// higher order function 

// ek function ke andar hum ek function ko as a argument de 
// or ek function se return karana dusra function 

// isi ko higher order funciton kehte hai 





// 🧩 1. Because closures do more than privacy

// Closures aren’t just for hiding data — they let you:

// Remember state between function calls

// Create function factories

// Encapsulate logic without needing classes


