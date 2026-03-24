You're asking:

If I have a React component with a normal variable (NOT state), and I call increment() from the browser console, WHY does the variable still increase even though I didn't use useState?

Let me explain this in very simple and very deep terms 👇

✅ FIRST — Why the value increases in the console

Example you probably have:

function Counter() {
  let x = 0;

  window.inc = function () {
    x++;
    console.log(x);
  };

  return <h1>Counter</h1>;
}

ReactDOM.render(<Counter />, document.getElementById("root"));


When you run in console:

inc();   // 1
inc();   // 2
inc();   // 3


The value increases.

❗ WHY?

Because in this example, React is not re-rendering the component.

Meaning:

Counter() function runs only once

That time, let x = 0 is created

And inc() closes over that x (closure)

Since React is NOT calling Counter() again,
the variable x stays alive inside JavaScript's closure.

JavaScript closures remember variables even after the function completes.

This is PURE JavaScript behavior, NOT React behavior.

🔥 VERY IMPORTANT
❗The reason the variable increases is:
**You are NOT causing a re-render.

So React does NOT re-run the component.
So the variable does NOT reset.**

The component is rendered one time only.

If React re-ran your component, like:

let x = 0   // this line runs again → x resets


But since you're calling from the console, React does nothing.

✅ Visual Explanation
One-time render:
Counter() runs once → x = 0
Browser console calls inc()
inc() uses the SAME x each time
So x increments

❗But when you use useState, the behavior is different

Because useState forces React to re-run the component.

So this:

let x = 0;


Runs on every render, resetting x.

But since you're not using state, no re-render happens, so the variable remains alive.

⭐ WHY IS THIS BAD? (Interview Point)

Using normal variables in function components:

does NOT persist when React re-renders

is NOT part of React’s update cycle

NEVER causes UI updates

breaks if React re-renders your component

unpredictable because closures behave differently

That’s why React invented useState and useRef.

🧠 FINAL SUMMARY (very simple)
Case	Does variable persist?	Why?
Incrementing variable from console	YES	JS closure keeps it alive, React does not re-render
Inside React with re-renders	NO	Component runs again, variable resets
useState	YES	React stores state in Fiber, not in function
useRef	YES	React stores ref object persistently
⭐ One-line interview answer

“The variable increases because calling a function from the console does not trigger React re-render, so the component function doesn’t run again. JavaScript closure keeps the variable alive even without useState.”