rohit negi ytb react 


so actually if we do in js
 
 document.getElementById('root').innerHTML =
 `<p> This is the counter for react App </p>
  <h1> Counter: ${count} </h1>
  <button onclick="increment()"> Increment</button>
  <button onclick="decrement()">Decrement
  </button>
  `

  function increment()
  {
    count=0; 
    render(); 
  }

// now if we do this in js actually the whole 
thing is recreated so the problem is not only no of dom mutations , but the write way to write the code 
so some developers can write code bad 
so with react we can handle dom effectively no foucs on dom just build api 

but back of the enveloper the end goal is single threadd needs fast for control swithcing plus no log 
so efficeint maange of dom is neededd 
for fast application 


now above can be fixed using the js only we can select the h1 and update that only but the thing is why to think that much on dom and most lower peopel don't 


so actually we arleady study about dirty 
node and it's subtree's virtual is only created or work in progress fibre tree 
and then comparison happens 


more or react internals , key is already studied before 


react fibre : 

so react fibre is the re implmentation of virtual dom  it has done in more optimized way 


so react fibre was intorduced for resume and pause of the reconicliation 
as in the process of reconicliation javascript can not do other thing like user typing in the input and all will not be visible 
so we can pause that reconciliation and give priority to that task 


so how does they does it 

// so actually recursion was used to build the tree previously 
// problems
// we have to delete all to execute other tasks in the stack 
// second problem stack memeory is less


// so they used a linked list
 type things like 
 // three pointers first child , right sibling, parent 

actually fibere was introuced for the speartion of high priority an low prioty 



          A
        /
       ~
    
    React doesn’t directly optimize reflow/repaint — the browser does that.
What React does optimize is DOM mutations.

Because React:

diffs the Virtual DOM

skips updates when values are the same

batches and minimizes actual DOM writes

…the browser ends up doing fewer layout (reflow) and paint operations.

So the clean mental model:

React optimizes DOM mutations → fewer DOM changes → browser does fewer reflows/repaints

As a JS dev, if you pass the same props/state, React bails out and nothing hits the real DOM — that’s the key win.

Your intuition is solid 👍
Just avoid saying React “optimizes reflow” directly — it’s an indirect effect, not

html __ dom 
css  __ cssom 

both will be used to create render tree 
and that is reflowe and repaint 

// browsers are smart they don't render full tree only the change things 



// Batching is one of those concepts where, once it clicks, everything else suddenly makes sense. Conceptually, batching means grouping multiple state changes into a single DOM update. Instead of repeatedly doing an update followed by a DOM write, layout, and paint for every change, React collects multiple updates first and then performs one DOM write, one layout, and one paint at the end. This reduction in DOM work directly results in a faster UI. React achieves batching by queuing state updates rather than applying them immediately. When you call setState or a state updater like setX, React does not touch the DOM right away; it simply queues the update. For example, multiple calls such as setCount(c => c + 1) are collected first instead of triggering separate renders. React then waits for a “safe point” before processing these updates, which is typically the end of an event handler, the end of a Promise or microtask, or the end of a timeout in modern React. Only at that point does React calculate the final state, diff the Virtual DOM, and commit a single DOM update. Virtual DOM diffing is what makes batching effective: React compares the previous Virtual DOM with the next one, finds the minimal set of changes, and applies them in one commit, which is why passing the same props or state results in zero DOM mutations. Without batching, each state change would immediately trigger a DOM update—count moving from 0 to 1, then 2, then 3 would cause three separate DOM updates—but with batching, those intermediate changes are grouped so only one DOM update occurs with the final value. Historically, batching behavior evolved over time: in older versions of React before version 18, batching only happened inside event handlers, while updates inside setTimeout or Promise.then were not batched; starting with React 18, automatic batching happens everywhere by default, including events, timeouts, promises, and async code. In pure JavaScript, browsers do not batch DOM writes automatically, so batching must be implemented manually. One common technique is manual batching with a queue, where updates are pushed into an array and a microtask (such as Promise.resolve().then(...)) is used to apply all updates at once, which closely mirrors how React works internally. Another approach is using requestAnimationFrame to batch DOM writes in a layout-friendly way, which is especially useful for animations, visual updates, and layout-sensitive work. A critical performance rule is to read from the DOM first and write later, because interleaving reads and writes can force multiple reflows; React enforces this separation through its render and commit phases. DOM mutations can also be batched manually using a DocumentFragment, where multiple nodes are appended to the fragment and then inserted into the DOM in a single operation. The overall mental model is simple: React batching means queuing updates and delaying DOM writes, the Virtual DOM calculates the minimal set of changes, and the browser ultimately performs reflow and paint only once.




fiber reconciliation 

render phase and commit phase 

so render phase has two things 
beginWork and the completeWork 

and the effect list is created that is linked list of fiber node those are changed and all 

commit phase is synchronous an the  render phase can be pausable and all 

