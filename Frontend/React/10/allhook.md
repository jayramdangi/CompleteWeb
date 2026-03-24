
🚀 CORE HOOKS (Most important)
1) useState
What?

Stores state and re-renders the component when updated.

When to use?

UI-related data

Something that must trigger a re-render

Counters, toggles, form fields

When NOT to use?

When the value shouldn’t cause re-renders → useRef

Very large structures → may cause heavy re-renders

2) useEffect
What?

Runs side effects after render.

When to use?

API calls

Subscriptions

Timers

DOM manipulation

Syncing external systems

When NOT to use?

For logic needed during render (useMemo instead)

For storing values (useState/useRef instead)

3) useRef
What?

Mutable container {current: ...} that persists but DOES NOT re-render.

When to use?

Access DOM nodes

Store previous values

Store timeouts/interval IDs

Store mutable values without re-rendering

When NOT to use?

When UI must update (useState)

4) useMemo
What?

Memoizes a value to avoid expensive recomputation.

When to use?

Expensive calculations

Stable objects/arrays passed to memoized children

When NOT to use?

For small computations

Logic correctness (React can drop memo under concurrent mode)

5) useCallback
What?

Memoizes a function instance to prevent child re-renders.

When to use?

Passing handlers to React.memo children

Function dependencies inside useEffect / useMemo

When NOT to use?

For small components

When function isn’t passed down

6) useContext
What?

Reads values from React Context.

When to use?

Global state

Theme, Authentication, User preferences

When NOT to use?

Very frequently changing values (causes re-renders everywhere)

Prefer Redux/Zustand/Recoil for complex state

7) useReducer
What?

Alternative to useState for complex state logic.

When to use?

Multiple state transitions

Complex logic

State machine-like flows

Want Redux-style reducer pattern

When NOT to use?

Simple boolean/counter => useState

When reducer becomes too large, use separate components.

8) useLayoutEffect
What?

Runs synchronously before browser paints UI.

When to use?

Read layout (DOM size, position) before paint

Avoid flicker

Measure DOM nodes

When NOT to use?

Most side effects → useEffect

Heavy tasks (will block paint)

9) useImperativeHandle
What?

Expose custom methods to parent via forwardRef.

When to use?

Building reusable components that expose methods
Example: Modal.open(), Input.focus()

When NOT to use?

Normal prop-based communication is enough

10) useDebugValue
What?

Used only inside custom hooks to improve React DevTools output.

When to use?

When building custom hooks for libraries

Debugging

When NOT?

In normal components (useless)

11) useTransition
What?

Allows marking state updates as "non-urgent".

When to use?

Input fields + heavy UI updates

Search bars with filtering

Large lists

When NOT?

Simple UI — unnecessary

12) useDeferredValue
What?

Creates a delayed version of a value to avoid blocking UI.

When to use?

Typeahead search

Expensive calculations derived from a fast-changing value

When NOT?

When delay is not desired

13) useId
What?

Generate unique IDs for accessibility.

When to use?

Form inputs

Label + input combos

When NOT?

For keys in lists (use item.id)

14) useSyncExternalStore
What?

Read external, non-React store with guaranteed consistency.

When to use?

Custom global stores

Zustand, Jotai, Redux-without-connect

When NOT?

Normal component state → useState

Context store (heavy updates cause re-renders)

15) useInsertionEffect
What?

Runs before DOM mutations, mainly for CSS-in-JS libraries.

When to use?

Building a CSS-in-JS library (styled-components/emotion)

When NOT?

Normal UI logic (99% devs never use)

16) useEvent (NEW)
What?

Stable event callback that avoids stale closures without changing on every render.

When to use?

Event handlers that should ALWAYS use latest state without re-rendering

Avoiding dependency headaches in useEffect

When NOT?

Simple handlers → useCallback

⚡ Comparison Table (SUPER USEFUL)
Hook	Re-render?	Stores	Purpose
useState	✔	value	UI state
useRef	❌	mutable value	DOM & mutable values
useEffect	n/a	none	side effects
useMemo	❌	computed value	expensive calculations
useCallback	❌	function	prevent re-renders
useContext	depends	context value	global data
useReducer	✔	state	complex logic
useId	n/a	ID	unique IDs
useLayoutEffect	n/a	none	synchronous layout work
useTransition	async update	none	concurrency, slow tasks
useDeferredValue	async	cloned value	smooth UI
useSyncExternalStore	✔	external	stable external store
useImperativeHandle	n/a	methods	parent access
useInsertionEffect	n/a	none	CSS injection
useEvent	❌	stable fn	event with latest state
🧠 Ultimate Interview Explanation (1 Minute)

React hooks help manage:

State → useState, useReducer

Side effects → useEffect, useLayoutEffect

Memoization → useMemo, useCallback

Refs & DOM → useRef, forwardRef, useImperativeHandle

Context → useContext

Concurrent features → useTransition, useDeferredValue

Stable external stores → useSyncExternalStore

Advanced internals → useInsertionEffect, useDebugValue, useId, useEvent

Each hook runs in a fixed order per render, with React storing hook data in the component’s fiber node via a linked list of hook slots.