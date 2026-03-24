✅ What are Class Components? (simple & short)

Class components are old-style React components written using JavaScript class.
They manage state and lifecycle using this.state and this.setState().

Example:

class App extends React.Component {
  state = { count: 0 };

  render() {
    return <h1>{this.state.count}</h1>;
  }
}

❌ Why they are NOT used now? (simple + crisp)

Hooks replaced them — Functional components can do everything class components did.

Class syntax is complex — this, binding methods, constructor, etc.

Harder to reuse logic — No hooks → logic sharing was painful.

Bigger bundle size & slower — Functional components + hooks are lighter.

React team recommends function components — modern ecosystem fully moved.

⭐ Perfect Interview Line (use this)

“Class components are the old React components that used classes and this.setState().
They are rarely used today because functional components with Hooks are simpler, faster, and easier to reuse logic.”

This ends the topic cleanly and prevents the interviewer from dragging you deeper.