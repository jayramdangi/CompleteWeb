// ⚙️ 1️⃣ For var and function

// Old JavaScript (before ES6) only had var and function.

// So JS used the global object (like window in browsers) to store them.

// This means:

// var a = 10;
// function hello() {}
// console.log(window.a);     // 10 ✅
// console.log(window.hello); // ✅ function


// They are directly attached to window, so you can access them anywhere.

// ⚙️ 2️⃣ For let and const

// ES6 introduced block scope with let and const.

// To prevent accidental overwriting of global things (like window.location, window.name, etc.),
// JS decided not to attach them to the global object.

// Instead, they are kept in a separate hidden memory space called the Declarative Environment Record.

// let x = 10;
// console.log(window.x); // ❌ undefined

// 🧩 In short:

// var and function go into the global object → older behavior.

// let and const go into a separate private memory → safer modern behavior.

// one more reason var should not be used is above 



