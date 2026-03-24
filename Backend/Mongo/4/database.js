
const mongoose = require("mongoose"); 


async function main()
{
     await mongoose.connect("mongodb+srv://jayd95495:jayd95495@dangicluster.s7ac5n4.mongodb.net/BookStore"); 


}


module.exports = main; 