
In React, components are best understood as pure functions of state and props: UI = f(state, props). When state or props change, the component function re-runs and produces new React elements, not just patching the DOM. Props are immutable inputs controlled by the parent, ensuring unidirectional data flow, while state is stored in the component’s Fiber node and represents scheduled, asynchronous updates. Calling setState marks the component “dirty,” batches updates, re-runs the component, diffs the new virtual DOM, and applies only minimal DOM changes. Functional updates (setCount(prev => prev + 1)) ensure correctness when multiple updates occur in the same tick.

React components re-render when their state or props change, when their parent re-renders with new props, or when context values change. Diffing compares old vs new React elements (Virtual DOM) to determine updates: if the type matches, props are updated; if the type differs, the entire subtree is replaced. In lists, keys maintain element identity, enabling efficient reordering without unnecessary DOM operations. React.memo, useCallback, and useMemo help prevent unnecessary re-renders by memoizing components, functions, or values. Lifting state up allows shared data among sibling components by placing the state at the nearest common ancestor. Controlled components let React own the state, whereas uncontrolled components rely on the browser.

A React Element is an immutable JavaScript object describing the UI. JSX is compiled into React elements via React.createElement, forming a tree that becomes the Virtual DOM. Each React element represents type, props, children, keys, refs, and owner information. Elements are immutable, so React always creates a new tree on render and diffs it against the previous one, enabling fast comparisons and minimal DOM updates. React elements are converted into Fiber nodes, which add runtime metadata such as state, hooks, effect lists, update queues, child/sibling pointers, and priority lanes. Fiber represents the Virtual DOM as a linked-list tree and allows React to pause, resume, and schedule work efficiently.

React’s rendering pipeline has three phases: (1) Render/Reconciliation, where the new Fiber tree is built from elements, diffed against the old tree, and an effect list is computed; (2) Commit Phase, where minimal changes are applied synchronously to the real DOM and layout effects run; and (3) Passive Effects, where useEffect callbacks run asynchronously. Diffing follows simple heuristics: differing types replace entire subtrees, same types update only changed props, and keys optimize list reordering. React Fiber prioritizes high-priority tasks, batches updates, and performs most computation in memory (Virtual DOM) to minimize expensive DOM operations, reflows, and repaints.

In short, React Elements are immutable blueprints forming the Virtual DOM. Fiber nodes represent units of work for incremental, prioritized rendering. When state or props change, React creates new Fiber nodes, diffs against old nodes, and updates only the necessary DOM elements. This architecture — Virtual DOM + Fiber + diffing + batching + scheduling — is why React is fast, predictable, and efficient.

useState stores state in the component’s Fiber as a positional hook; setState enqueues an update in that hook’s queue, schedules work on the root (with a lane/priority), React processes queued updates in the render phase to compute new hook states, re-runs the component to build a WIP Fiber tree, diffs WIP vs current, produces an effect list, and the commit phase applies minimal DOM changes, after which WIP becomes current.

1) Where State Actually Lives

Function components do not store state in local variables.

Fiber stores a linked list of hook cells:

Fiber.memoizedState → Hook1 → Hook2 → Hook3 → ...


Each hook cell contains:

memoizedState → actual stored value

queue → pending updates

next → pointer to next hook

Hooks are positional: 1st hook call → first hook, 2nd → second, etc.

2) What useState Returns
const [state, setState] = useState(initial);


state → read from hook.memoizedState.

setState → stable dispatch function (same across renders), closes over the hook’s update queue.

Calling setState does not mutate state immediately; it just enqueues an update.

3) What Happens When You Call setState(value)

React creates an Update object:

update = {
  action: value OR updaterFn,
  lane: pickLane(), // priority
  timestamp: now,
  next: null
}


Appends update to hook.queue (circular linked list).

Calls scheduleUpdateOnFiber(fiber, lane) → marks root for re-render with correct priority.

Important: setState returns immediately; no synchronous state change.

4) Lanes / Scheduling

Lanes = priority of updates (user input, transition, idle).

Concurrent React can pause/interrupt low-priority updates.

Legacy sync mode: React completes update immediately.

Scheduler eventually runs performWorkOnRoot → starts render phase.

5) Render Phase & Processing Queued Updates

Builds Work-In-Progress (WIP) Fiber tree from current tree.

For each function component:

Process each hook using processUpdateQueue(hook):

let state = hook.baseState;
for (u of hook.queue) {
  state = typeof u.action === 'function' ? u.action(state) : u.action;
}
hook.memoizedState = state;


Re-run component function with new state → returns new React Elements.

Create WIP child fibers; reconcile with current fibers → mark effect flags (Placement/Update/Deletion).

After all fibers processed, effect list is ready.

6) Commit Phase

Synchronous:

Apply DOM mutations (insert/update/delete).

Run useLayoutEffect callbacks.

Paint browser.

Asynchronous:
4. Run useEffect callbacks.

Swap WIP tree → current; clear processed updates from queue.

7) Why Multiple setState Calls Get Batched

Updates in the same event handler are enqueued together.

React processes them once in render phase → more efficient.

8) Optimizations & Caveats

Eager bailout: skip updates if Object.is(old, new) is true.

Props/state unchanged: skip fiber subtree reconciliation.

Memoization: React.memo, useMemo, useCallback reduce re-renders.

Circular queues: append O(1), iterate efficiently.

Functional updates: solve stale closure problems:

setState(prev => prev + 1);


Dispatch is stable, so safe to pass to children.

9) Fiber & WIP

Each current fiber has an alternate pointer → WIP fiber.

During render:

Compute new hook states

Build WIP Fiber tree

Reconcile WIP vs current → effect list → commit phase.

10) Step-by-Step Example
function Comp() {
  const [n, setN] = useState(0);
  return <span>{n}</span>;
}


Initial render → memoizedState = 0.

User clicks → setN(1):

Create update {action:1, lane:Sync} → enqueue to hook.queue.

scheduleUpdateOnFiber(fiber, Sync) → root scheduled.

Render phase:

Process update → hook.memoizedState = 1.

Component re-run → new element <span>1</span>.

Reconciliation → effect list marks text update.

Commit phase → DOM text updated, WIP → current. Done.

11) Lifecycle Mapping (Function vs Class)
Class Lifecycle	Function Equivalent	When it runs
constructor	component function body	Every render
componentDidMount	useEffect(() => {}, [])	After first paint
componentDidUpdate	useEffect(() => {})	After every render
componentWillUnmount	cleanup inside useEffect	On unmount
componentDidLayout	useLayoutEffect	Before paint
12) Super Simple Analogy

Fiber = component memory

Hook = locker inside memory

setState = put “change value” note in locker

Next render → React reads locker → updates value → re-runs component → DOM updates

13) Key Interview Lines

“useState stores state in the component’s Fiber as a positional hook; dispatch enqueues updates on that hook’s queue.”

“State updates are processed in render phase → WIP Fiber built → diffed vs current → commit phase applies minimal DOM mutations.”

“Dispatch is cheap; actual computation happens later, scheduled and prioritized by lanes.”

✅ This is all-in-one, step-by-step, fully clean, no redundancy, from useState → Fiber → queue → WIP → commit → DOM.