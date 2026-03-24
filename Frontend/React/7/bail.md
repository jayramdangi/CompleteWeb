✅ Why setting the same primitive still causes (apparently) two renders

You are seeing:

Initial render  → render #1
setColor("blue")
Second render   → render #2 (WHY?)
setColor("blue") again
NO render       → bail out


You think second render should be bailed out.
But NO — React always does one more render BEFORE it can bail out.

⭐ THE REAL REASON: React must re-render ONCE to detect that nothing changed.

React compares oldState and newState during the render phase, not before.

Primitive comparison happens inside the fiber update process, which happens after re-render is triggered.

Meaning:

✔️ React cannot bail out before re-render,

because it does not know the new state yet.

✔️ Bail-out only prevents committing DOM updates,

but the render function still runs.

🔥 FULL EXAMPLE FLOW (color = "black", button sets "blue")
🟩 Initial render
color = "black"
App renders → console shows: RENDER #1

🟦 CLICK 1 → setColor("blue")

React schedule update → must re-render to compute new UI.

Render Phase:
oldState = "black"
newState = "blue"
since different → no bail out
App renders → RENDER #2

Commit Phase:

DOM updates (black → blue)

✔️ Makes sense.

🟦 CLICK 2 → setColor("blue") again

React again schedules update → thinking "maybe UI changes"

Render Phase:
oldState = "blue"
newState = "blue"
React compares → equal → bailout is triggered
BUT...
this comparison happens *during* render
so App still renders → RENDER #3

Commit Phase:

DOM update is skipped.
React does NOT touch DOM.

✔️ Bail-out prevents DOM work, not rendering.

❗ This is the part causing your confusion:
👉 Bail-out does NOT stop the re-render function.
👉 It only stops DOM updates + child renders.

So you still see:

render #3


But React does NOT update DOM and does NOT render children.

🔥 WHY IS THIS GOOD?

Because:

React must calculate future UI

It must verify whether anything changed

This check requires running the component once

After that, React says “nothing changed → skip heavy work”

This is much faster than:

❌ skipping re-render prematurely (dangerous)
❌ scanning whole app for changes
✔️ computing once → skipping commit