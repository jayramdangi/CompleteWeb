useMemo — very very deep (but explained simply)

Short interview-ready summary first:
useMemo memoizes a value (the result of a computation) between renders and recomputes it only when its dependencies change. Use it for expensive computations or to preserve referential identity (objects/arrays) you pass to memoized children — but don’t use it for tiny/cheap things because the memo itself has cost.

Below: what it does, how React implements it internally (conceptually), exact lifetime & memory behavior, real-world examples, common pitfalls, useMemo vs useCallback, concurrency caveats, and when not to use it.

1) What useMemo actually does (plain)
const memoVal = useMemo(() => expensiveCalc(a, b), [a, b]);


Runs the function on first render (mount) and stores the returned value.

On subsequent renders, React compares [a,b] shallowly to the previous deps:

If deps are equal → React returns the previously stored value (no re-run).

If deps changed → React runs the function, stores new value, returns it.

Purpose: avoid redoing expensive calculations and/or preserve object identity across renders.

2) When to use useMemo (practical rules)

Use it when one or both of these are true:

Expensive computation that is costly to recompute on every render (heavy loops, big transforms, crypto, parsing).

Referential stability is required: you need the same object/array instance across renders so memoized children (via React.memo) or dependency arrays of other hooks don’t re-run.

Good examples:

Sorting a huge array derived from props.

Building a large derived object passed down to many memoized children.

Heavy numeric/crypto transform, image processing, big filter/reduce.

3) When not to use useMemo

The computation is cheap (e.g., a + b, small maps). Overhead of useMemo compare + storage may exceed saved work.

You want guaranteed caching semantics — useMemo is a performance hint, not a correctness guarantee (see concurrency below).

You only want to avoid function recreation — use useCallback for function identity instead.

For primitive results that you don't pass as props or use in deps of other hooks (no need).

Rule of thumb: measure (profiling) before adding it. Premature memoization often hurts.

4) useMemo vs useCallback (clear)

useMemo(() => value, deps) memoizes a value.

useCallback(fn, deps) is equivalent to useMemo(() => fn, deps) but semantically for functions.

Use useCallback for function identity (handlers); use useMemo for values/objects and expensive compute results.

5) Internal implementation — conceptual (how React stores it)

React keeps an ordered list/array of hook slots for each component instance. Each useMemo call corresponds to one slot. Conceptually:

hooks = [
  { type: 'state', value: ... },
  { type: 'memo', value: lastValue, deps: lastDeps },
  ...
]


On render:

React advances a hook pointer to the next slot.

For useMemo:

If slot exists and areDepsEqual(prevDeps, nextDeps) → return slot.value.

Else → compute nextValue = factory(), store { value: nextValue, deps: nextDeps }, return nextValue.

The slot persists on the component instance until unmount; when unmounted, the whole hook table is eligible for GC.

Important internal points:

Deps comparison is shallow (same algorithm as useEffect / useCallback).

React stores the memoized value and the deps in that slot.

useMemo is executed during render (synchronously) when deps differ — the factory runs inside the render phase. The stored value is then used to produce the VDOM for that render.

6) Lifetime and memory semantics

Memoized value lives as long as:

The component instance lives and

The useMemo slot hasn't been replaced (i.e., the component didn't unmount).

When deps change, the old value becomes eligible for garbage collection (assuming nothing else references it).

If the memoized value is a large object/tree, it will remain in memory while component lives — be mindful of memory usage (possible “holding onto big data” leak).

When component unmounts, the hook table is released and GC can reclaim the memoized value.

7) Concurrency and implementation caveat (VERY IMPORTANT)

In concurrent rendering (React’s newer modes), React can throw away renders (reconcile without committing) and call render multiple times; useMemo is a performance hint — React may discard memoized values and recompute them later. Therefore:

Do not rely on useMemo for correctness. It’s for performance only.

The factory must be pure (no side effects). If you need a side effect, use useEffect / useLayoutEffect.

Since React can restart work, the factory might run more than you expect in development/strict mode; do not put I/O in the factory.

8) Stale closures & deps correctness

The memo factory closes over variables in its lexical scope. If you rely on outside values inside factory, include them in deps. Otherwise you’ll get stale values.

const v = useMemo(() => expensive(x), [x]); // good
const v = useMemo(() => expensive(), []);    // beware if expensive uses x from outer scope


Wrong or missing deps produce stale values and bugs — linters (eslint-plugin-react-hooks) help.

9) Practical examples
A. Expensive compute (real)
function BigList({ items, filter }) {
  const filtered = useMemo(() => {
    // expensive filter + map on big array
    return items.filter(i => matches(i, filter)).map(transform);
  }, [items, filter]);

  return <List data={filtered} />;
}

B. Referential stability for object prop

Without useMemo:

<Child data={{ a: 1 }} />
// each render creates new object -> Child re-renders even with React.memo


With useMemo:

const data = useMemo(() => ({ a: 1 }), []);
<Child data={data} />
// Child sees same reference and can skip rendering

C. Counter + ColorChanger (your canonical example)
function Main() {
  const [count, setCount] = useState(0);
  const [color, setColor] = useState('black');

  // preserve the object identity passed to child
  const colorProp = useMemo(() => ({ value: color }), [color]);

  const inc = useCallback(() => setCount(c => c + 1), []);
  const toggle = useCallback(() => setColor(c => c === 'black' ? 'blue' : 'black'), []);

  return (
    <>
      <Counter number={count} onInc={inc} />
      <ColorChanger colorObj={colorProp} onToggle={toggle} />
    </>
  );
}


colorProp is stable unless color changes — good for React.memo-ized ColorChanger.

10) Patterns & anti-patterns
✅ Good pattern:

useMemo for expensive pure computation.

useMemo to memoize object/array values passed to memoized children.

❌ Anti-patterns:

Memoizing cheap computations (useMemo(() => a + b, [a,b]) usually pointless).

Using useMemo with missing deps (stale values).

Relying on useMemo for logic correctness or to perform side effects.

11) Performance cost & trade-offs

useMemo itself has overhead:

Compare deps (shallow compare)

Read/write to hook slot (memory)

Potentially create closure + store value

If the saved compute is cheaper than these costs, useMemo is net-negative. Measure and profile.

12) SSR (Server-side rendering) considerations

useMemo runs on the server during render; it can help avoid recomputing heavy things in the render pass.

But remember that server render is short-lived — memoized values live only for that render pass. Don't rely on useMemo to cache across requests.

13) Debugging tips

Add console logs inside the factory to see when it runs.

Use React DevTools to inspect renders and memoization effects.

Use the Profiler to measure CPU time for computations.

14) Interview-style short answers you can say

One-liner: “useMemo memoizes a computed value between renders and recomputes it only when its dependency array changes — it’s a performance optimization, not a correctness tool.”

Why use: “to avoid expensive re-computation or to preserve object identity for memoized children.”

Pitfall: “do not use for cheap operations; ensure deps are correct; factory must be pure.”

15) Final compact examples (copy-paste)

Expensive compute

const primesUpTo = useMemo(() => expensiveSieve(n), [n]);


Stable object

const payload = useMemo(() => ({ x, y }), [x, y]);
<Child payload={payload} />


Don’t do this

// BAD: pointless
const x = useMemo(() => a + b, [a, b]);


If you want, I can:

show a tiny demo that proves when useMemo runs (console logs),

compare CPU time with and without useMemo for a synthetic expensive function, or

give a mini checklist for deciding whether to memoize a specific expression.


