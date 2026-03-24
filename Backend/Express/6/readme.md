mongoose methods 

in schema we can create the method , it is class at last only 


so if we have to reuse the code suppose verify a user we can create a method .verify for users 


but a


⭐ Reason 1 — Mongoose .methods don’t work on plain objects

Mongoose instance methods work only on Mongoose documents, not on plain JS objects.

Example:

const user = await User.findById(id);
user.comparePassword(); // works


But:

const user = { name: "Jay" };
user.comparePassword(); // ❌ doesn't work


So if your architecture returns plain objects (DTOs) → methods break.

⭐ Reason 2 — Mongoose methods tightly couple business logic with DB

Good architecture (like Clean Architecture / MVC) wants separation:

Model layer = DB structure

Service layer = business logic

Using Mongoose .method mixes both → tight coupling → hard to test / maintain.

Big companies avoid doing logic in Mongoose models.

⭐ Reason 3 — Mongoose class-like methods are outdated

.methods and .statics feel like OOP class-based design.

Modern JS apps prefer:

pure functions

standalone service files

functional utilities

clean reusable modules

So teams keep logic outside schemas for clarity.

⭐ Reason 4 — Harder to unit test

Testing:

Mongoose model with methods → needs DB mocks

Pure functions → test instantly

Functional style wins here.

⭐ Reason 5 — Virtuals + hooks + methods become messy

Mongoose gives:

schema methods

statics

hooks

virtuals

Putting logic everywhere creates spaghetti.

Teams prefer one clean service file rather than spreading code in schema.

⭐ Reason 6 — Methods don’t work well with lean()

When you use:

User.find().lean()


You get plain objects → methods are lost.

Since .lean() is used for performance in real systems → methods often become useless.

🎯 Master One-Line Answer

We avoid Mongoose methods not because JS is functional, but because methods limit flexibility, break with lean(), tightly couple logic with DB, and are harder to test and reuse. Pure functions and service layers are cleaner for large apps.