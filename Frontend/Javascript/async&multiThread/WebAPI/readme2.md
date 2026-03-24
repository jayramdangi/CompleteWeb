
how js becomes multithreaded and asynchronous 


so what is web API 

what is API  , api is just a function call and you get results in the particular format 

An API (Application Programming Interface) is simply a set of rules and definitions that allow two software systems to communicate with each other.

🧠 Simple meaning:

An API is like a waiter in a restaurant —
you (the client) tell the waiter (API) what you want,
and the waiter delivers your request to the kitchen (server),
then brings back the result (response).


🧠 JavaScript itself

Is single-threaded — only one call stack, one execution thread.

It can’t do multiple things at once.

⚙️ Web APIs

These are background features provided by the browser, not part of JavaScript itself.
They handle tasks outside the main JS thread, making JS appear asynchronous.

💡 Examples of Web APIs:
Task	Web API handling it
setTimeout()	Timer API
fetch() / AJAX	Network API
addEventListener()	Event System
DOM manipulation	DOM API
geolocation.getCurrentPosition()	Geolocation API



