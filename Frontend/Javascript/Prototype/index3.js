// user1.__proto__ = user2;
// and then access or redefine a property on user1,
// you’re not changing the prototype’s original property —
// you’re just creating a shadow copy (an own property) on user1.


// when you modify the property or try to chaing the property of user2 then actually the new property to user1 is creted withotu chaning user2 property and js first looks up to it 

let user2 = {
    name:"jay"
}
let user1 = {}; 
user1.__proto__= user2; 
user1.name = "ram"; 

console.log(user2); 
// will print jay 
// prev value only 
// if not found then look up to prototype 
// it is only for looking not changnig because it doesn't check prototype on chainging values 



