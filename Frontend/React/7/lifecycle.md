What “mount” and “unmount” mean — in depth (React)
Short roadmap first:
Mount = component is created and inserted into the UI.
Unmount = component is removed and destroyed (clean up here).
Below I’ll explain the full lifecycle, when and why it happens, what React does internally, how hooks behave, pitfalls (memory leaks, Strict Mode double-mount), and practical patterns (cleanup, aborting fetches, remount via key, portals, Suspense, error boundaries). I’ll give concrete code examples you can copy-paste.

1) High-level lifecycle phases
React’s component lifecycle (functional components perspective) is conceptually three phases:


Mount (initial render + commit)


React builds the component’s virtual DOM (render phase).


React commits the DOM updates to the browser (commit phase).


After commit, useLayoutEffect runs (synchronously before paint), then browser paints, then useEffect runs (async, after paint).




Update (re-render)


Props/state/context change → component function runs again.


React diffs VDOM and commits minimal DOM changes.


Effects run according to their deps: useLayoutEffect then paint -> useEffect.




Unmount (destroy)


React removes the component from the tree and the DOM.


React runs cleanup functions returned from effects (synchronous for useLayoutEffect cleanup before the next paint; useEffect cleanup runs during commit before unmount or next effect).


React frees internal hook slots, listeners, refs remain only if referenced externally.





2) What “mount” actually does under the hood


Allocates hook slots: React allocates an internal array of hook states for that component instance. Hook order matters.


Runs initializers: useState(initial) initializer is used and its value is stored.


Creates DOM nodes (or native nodes in React Native) according to JSX output.


Runs layout effects (useLayoutEffect) after DOM is in place but before the browser paints.


Runs passive effects (useEffect) after paint.


Mount is the only time useState(initial) uses the initial value (unless component later unmounts and remounts).

3) What triggers mount & unmount
Mount happens when:


Parent renders a JSX element that wasn’t present before (first time).


A new element appears in a list because of an index change (and its key differs from previous).


You change a component’s key prop — React treats it as a different instance → old unmount + new mount.


Unmount happens when:


Parent stops including that child in its returned JSX.


The list item is removed or replaced with different key.


You navigate away and that route component is no longer rendered.


Important: Changing props alone does not unmount; it triggers update. Only removal or key change causes unmount.

4) useEffect & cleanup — exact timing


useEffect(() => { /* setup */ return () => { /* cleanup */ }}, deps)


On mount: setup runs after paint.


On deps change: cleanup runs before the new effect runs (during commit for the update), then new setup runs after paint.


On unmount: cleanup runs (so you must clean subscriptions/timers here).




useLayoutEffect:


Runs synchronously after commit and before paint. Its cleanup runs before applying the next layout effect or before unmount; because it blocks paint it’s used for DOM reads/writes (measuring, synchronously changing DOM).





5) Common cleanup patterns (practical code)
Timer cleanup:
useEffect(() => {
  const id = setInterval(() => console.log('tick'), 1000);
  return () => clearInterval(id); // cleanup on deps change or unmount
}, []);

Abort fetch on unmount:
useEffect(() => {
  const ac = new AbortController();
  fetch('/api', { signal: ac.signal })
    .then(r => r.json())
    .then(setData)
    .catch(err => { if (err.name !== 'AbortError') console.error(err) });
  return () => ac.abort(); // cancel on unmount
}, []);

Event listener cleanup:
useEffect(() => {
  function onResize() { /* ... */ }
  window.addEventListener('resize', onResize);
  return () => window.removeEventListener('resize', onResize);
}, []);

Subscription cleanup (e.g. WebSocket / RxJS):
useEffect(() => {
  const sub = observable.subscribe(handle);
  return () => sub.unsubscribe();
}, []);


6) Memory leaks & async pitfalls


If you update state after a component unmounted (e.g., fetch resolves after unmount) React warns and it can cause wasted updates. Fix: abort fetch or track mounted flag in effect and check before calling setState.


Always clean timers/listeners/subscriptions in effect cleanup.


For third-party libs that require explicit destroy/unmount calls (maps, charts), call their destroy inside cleanup.



7) Keys, remount, and state preservation


In lists, keys determine identity. If key changes, React will unmount the old item and mount a new one (state lost).


To force a remount of a component, change its key prop artificially: <MyComp key={someUnique} />. This unmounts old and mounts fresh (useful to reset state).



8) Strict Mode behavior (dev-only gotcha)


In React 18+ Strict Mode (development only), React may mount, unmount, and mount again components to help surface unsafe side-effects. That means effects with no proper cleanup may run twice in dev.


Production does not double-mount; but your code must be resilient: ensure effects are idempotent and cleanup properly.



9) Class component lifecycle equivalents (for intuition)


componentDidMount() ≈ useEffect(..., []) (runs after mount).


componentWillUnmount() ≈ cleanup function returned from useEffect.


componentDidUpdate(prevProps, prevState) ≈ useEffect(..., [deps]) for particular deps.


getSnapshotBeforeUpdate ≈ behavior similar to useLayoutEffect for reading DOM before paint.



10) Advanced topics related to mount/unmount
a) Portals


Portal children mount into a different DOM node (outside parent DOM position) but follow React’s lifecycle: mount/unmount handling and effects behave the same.


b) Suspense / Lazy


When lazy component is loading, React may mount fallback UI then later mount the lazy component — consider cleanup and ordering.


c) Error Boundaries


Error boundary can catch errors; if a subtree errors and boundary replaces it, those errored children unmount; cleanup runs.


d) Reconciliation & diffing


React computes minimal changes; if VDOM shape changes significantly, React may choose to unmount and remount rather than patch — keys reduce accidental remounts.


e) Concurrent Mode / Scheduling


In concurrent rendering, React may pause, restart, or discard renders; effects are only committed when render is committed. This means non-committed work doesn’t run effects.



11) Practical checklist — what to do in effects


Always return cleanup if you created a resource (timer, listener, subscription).


Use AbortController for fetch requests.


Prefer useLayoutEffect only when you must read layout/measure DOM before paint (avoid overuse).


Keep effect dependencies accurate to avoid stale closures.


For callbacks passed to children, use useCallback to avoid unnecessary child re-renders (or use React.memo on child).


Don’t rely on useEffect to prevent renders — it cannot.



12) Example: Counter + ColorChanger showing mount/unmount
function Counter({ initial = 0 }) {
  useEffect(() => {
    console.log('Counter mounted');
    return () => console.log('Counter unmounted');
  }, []);
  const [n, setN] = useState(initial);
  return <button onClick={() => setN(n+1)}>{n}</button>;
}

function ColorChanger() {
  useEffect(() => {
    console.log('ColorChanger mounted');
    return () => console.log('ColorChanger unmounted');
  }, []);
  const [color, setColor] = useState('black');
  return <button onClick={() => setColor(c => c === 'black' ? 'blue' : 'black')}>{color}</button>;
}

function Main() {
  const [show, setShow] = useState(true);
  return (
    <>
      <button onClick={() => setShow(s => !s)}>toggle children</button>
      {show && <Counter />}
      {show && <ColorChanger />}
    </>
  );
}



Clicking toggle children will unmount both Counter and ColorChanger (their cleanup logs will run), and clicking again will mount them (their mount logs will run).


Changing key on a child forces remount and state reset.



13) Final notes & interview-ready lines


Mount: initial creation — initializers run, effects scheduled.


Update: re-render — effects run only if deps changed (useEffect) or always if no deps.


Unmount: cleanup must run — free timers/subscriptions.


useEffect runs after paint; useLayoutEffect runs before paint.


React.memo / useCallback / useMemo help avoid unnecessary updates — they do not change mounting rules.


Changing key = unmount + mount (use intentionally).


Strict Mode double-mount in dev → write idempotent effects.



If you want, I can:


show a minimal demo that logs the exact order: render → commit → layout effect → paint → effect → cleanup on unmount; or


give a focused example for aborting fetches + preventing state update after unmount; or


explain how keys and reconciliation decide between update vs remount with visual examples.


Which of those should I show? (If you'd rather I just give the demo, I’ll paste it directly.)


Everything I explained above applies to BOTH:
✅ Class components
✅ Function components

BUT the way they express lifecycle is different.

I’ll explain the exact mapping so you understand perfectly.

✅ 1. CLASS vs FUNCTION — Same lifecycle, different APIs
✔ Both have:

Mount

Update (re-render)

Unmount

Commit phase

Effects

Cleanup

React’s internal lifecycle is the same for both.
Only the syntax is different.

✅ 2. Class Component lifecycle (old API)

Class components use lifecycle methods:

Class method	When it runs
constructor()	Before mount
componentDidMount()	After mount
componentDidUpdate()	After update
componentWillUnmount()	Before unmount
render()	On every render
✅ 3. Function Component lifecycle (new API)

Function components use hooks instead of lifecycle methods:

Function component	Equivalent class lifecycle
Component body (JS function)	render()
useEffect(fn, [])	componentDidMount()
useEffect(fn, [deps])	componentDidUpdate() (for those deps)
useEffect(() => return cleanup)	componentWillUnmount()
useLayoutEffect	DOM-manipulating effects before paint
useState initializer	constructor initial state

So function components fully replace class lifecycles.

❤ VERY IMPORTANT POINT:
📌 Functional components also have mount & unmount.
📌 All the cleanup stuff and effect timing works the same way.

Example in functional component:

useEffect(() => {
  console.log("mounted");

  return () => {
    console.log("unmounted");
  };
}, []);


This is EXACTLY the same as:

componentDidMount() {
  console.log("mounted");
}
componentWillUnmount() {
  console.log("unmounted");
}

🚀 4. Which is better?
React team prefers:

FUNCTION COMPONENTS with hooks
because they are simpler, more powerful, and support concurrent features.

Class lifecycles were confusing and easy to misuse.

🧠 5. Deep: React internal lifecycle is identical

Regardless of class or function, React follows:

Render Phase
Commit Phase
Effects Phase
Cleanup Phase


This is the internal engine.
Only the API exposed to you changes.

🔥 FINAL CLEAR ANSWER
✔ Mount and Unmount concepts apply to BOTH class and function components.
✔ The behavior is identical internally.
✔ Only difference: classes use lifecycle methods; functions use hooks.

Here is the simplest + interview-ready explanation of mount, update, unmount, and full lifecycle — for FUNCTION components (not class).

✅ React Lifecycle (Function Components) — Super Simple & Crystal Clear

React function components do not have lifecycle methods like componentDidMount, but they still go through the same lifecycle phases:

1️⃣ MOUNT (Component appears on UI for the first time)

"Mount" = React creates the component and places it in the DOM.

When a component mounts:

React calls the component function for the first time

JSX appears on the screen

useEffect(() => {}, []) (with empty dependency) runs

Initial state values are set

Child components also mount

Think of it like:
“Component born and added to the screen.”

2️⃣ UPDATE (Component re-renders due to state/props/context change)

"Update" = React calls the component again because:

its state changed

its props changed

its context changed

its parent re-rendered

During UPDATE:

Component function executes again

JSX recalculated

useEffect(() => {}, [dependencies]) may run

Child components may re-render (unless prevented using React.memo)

Think:
“Component refreshed due to new data.”

3️⃣ UNMOUNT (Component removed from the screen)

"Unmount" = React removes the component from the DOM.

Happens when:

component disappears due to conditional rendering

switching routes/pages

removing list items

During UNMOUNT:

Cleanup code in useEffect runs:

useEffect(() => {
  return () => {
    console.log("cleanup");
  };
}, []);


timers removed

listeners destroyed

subscriptions closed

Think:
“Component deleted from screen and memory cleaned.”

🔥 Example to Understand All Three
function Child() {
  useEffect(() => {
    console.log("MOUNT");
    return () => console.log("UNMOUNT");
  }, []);

  return <h1>Child Component</h1>;
}

function App() {
  const [show, setShow] = useState(true);

  return (
    <>
      <button onClick={() => setShow(!show)}>Toggle</button>
      {show && <Child />}
    </>
  );
}

Flow:

App loads → Child mounts → "MOUNT"

Toggle button → state change → Child unmounts → "UNMOUNT"

Toggle again → Child mounts again → "MOUNT"

🧠 Why This Matters in Interview?

Interview talks about lifecycle phases even with functional components, so you should say:

“React function components don’t have lifecycle methods, but they still have lifecycle phases: mount, update, and unmount. We control these using useEffect.”

🚀 Related Important Concepts (INTERVIEW GOLD)
1. useEffect as lifecycle
Lifecycle Phase	Equivalent Hook
componentDidMount	useEffect(() => {}, [])
componentDidUpdate	useEffect(() => {}, [dependencies])
componentWillUnmount	useEffect(() => return cleanup, [])
2. What causes re-render?

Only 3 things:

State change

Props change

Parent re-render

3. How to prevent unnecessary renders?

React.memo(Component)

useCallback for functions

useMemo for computed values

4. Mount ≠ Function Call

Every render calls function again
BUT mount happens only once.

Render ≠ Mount
Mount = first render
Update = any subsequent render

If you want, I can also give:

✅ A drawn diagram of functional lifecycle
✅ A comparison with class-based lifecycle
✅ Typical interview questions + answers

Just tell me.