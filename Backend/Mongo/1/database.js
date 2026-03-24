const {MongoClient } = require('mongodb'); 

const url = "mongodb+srv://jayd95495:jayd95495@dangicluster.s7ac5n4.mongodb.net/"


const client = new MongoClient(url); 


const dbName = 'myProject'; 

async function main(){
       
       await client.connect(); // tcp connection banana hai 

       console.log('Connected successfully to server');

       const db = client.db(dbName);
       // no check till now , only stored in this object only 


       const collection = db.collection('user'); 

  
        // const findResult = await collection.find({}).toArray(); 

        // what if we remove toArray 
        // collection.find network call karta hi nahi hai 
        // 
       const findResult = await collection.find({}); 
       const ans = findResult.toArray(); 


       // why they implement like this 
       // collection.find cursore kyun return kar raha hai 

      // so actually we have cursor object 
      // .toarray network call karta hai 
      // wo ek ek karke data ko database se call karta hai or array me dalta hai 

      //  toh woh 5 gb ka data ek sath hamare pass aajayge 
      // so .find cursore deta hai jo one by one point karta hai us data ko 


    // without toArray you can do it 

    for await(const doc of findResult)
    {
        console.log(doc); 
        // so ek ek karke data ko bulate hai 
        // findresult netwookr call nahi marega jab hum ese for loop lagayegnge tab hoga 
    }
    // current ram me toh ek hi for loop execute hoga 

    // for loop ka concept 

    // 
    const insertResult = await collection.insertOne({
        "name":"jay", 
        age:40, 

    })

     // so there are lot of things 

        console.log(findResult); 





       return 'done.'; 
}


main()
.then(console.log)
.catch(console.error)
.finally(()=>client.close());



// agar db exist nahi karta or collection exist nahi karta so it will create one for us 