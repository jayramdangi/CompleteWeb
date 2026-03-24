Alright — buckle up 🦊
This is deep-depth, senior-engineer-level truthy / falsy in JavaScript. I’ll go from language spec level → mental models → edge cases → interview traps.

Truthy & Falsy in JavaScript — Deep Dive
1️⃣ What “truthy” and “falsy” actually mean

JavaScript does not require a boolean (true / false) in conditional contexts.

Instead, any value is allowed in places like:

if (...)

while (...)

for (...; condition; ...)

Logical operators: &&, ||, !

Ternary operator condition ? a : b

Before evaluation, JS performs an internal conversion called:

ToBoolean(value)

This is a spec-defined operation, not a function you can call.

2️⃣ The complete list of falsy values (ONLY THESE)

There are exactly 7 falsy values in JavaScript — no more, no less:

Value	Why falsy
false	Boolean false
0	Numeric zero
-0	Negative zero (yes, it exists)
0n	BigInt zero
""	Empty string
null	Absence of value
undefined	Uninitialized
NaN	Invalid number

🔥 Everything else is truthy.

This is non-negotiable and spec-defined.

3️⃣ Truthy values (yes, even weird ones)

If it’s not in the falsy list, it’s truthy.

"0"        // truthy
"false"    // truthy
[]         // truthy
{}         // truthy
function(){} // truthy
Infinity   // truthy
-1         // truthy

🔥 Interview trap examples
if ([]) console.log("runs");        // runs
if ({}) console.log("runs");        // runs
if (" ") console.log("runs");       // runs
if ("0") console.log("runs");       // runs


Why?
Because emptiness ≠ falsy in JavaScript.

4️⃣ Boolean contexts (where coercion happens)

Truthy/falsy conversion happens in boolean contexts:

1. if, while, for
if (value) { ... }

2. Logical operators
value && other
value || other
!value

3. Ternary
value ? a : b

5️⃣ Boolean(value) vs !!value

Both do exactly the same thing:

Boolean(value)
!!value


Internally:

First ! → converts to boolean and negates

Second ! → negates again

Used heavily in real-world JS.

6️⃣ Logical operators DO NOT return booleans

This is huge and often misunderstood.

&& (AND)

Returns first falsy value

If none → returns last value

0 && "hello"      // 0
"hi" && 42        // 42
true && "done"    // "done"

|| (OR)

Returns first truthy value

If none → returns last value

"" || "default"   // "default"
0 || 10           // 10
"hi" || "bye"     // "hi"


These operators short-circuit and return operands, not booleans.

7️⃣ ?? (Nullish Coalescing) vs ||
|| checks falsy
0 || 10        // 10  ❌ (maybe unwanted)
"" || "hi"     // "hi"

?? checks null or undefined only
0 ?? 10        // 0   ✅
"" ?? "hi"     // ""
null ?? 10     // 10
undefined ?? 10 // 10


Use ?? when 0, "", false are valid values.

8️⃣ Equality vs truthiness (VERY IMPORTANT)
== performs coercion
0 == false      // true
"" == false     // true
null == undefined // true

=== does NOT
0 === false     // false


Truthy/falsy is not equality, it’s boolean coercion.

9️⃣ Objects are ALWAYS truthy (even empty)
Boolean({})   // true
Boolean([])   // true

Common bug
if (arr) { ... }   // always true


Correct check:

if (arr.length > 0) { ... }

🔟 NaN — the weird one
Boolean(NaN)   // false
NaN === NaN    // false


NaN is falsy

NaN is not equal to itself

Correct check:

Number.isNaN(value)

1️⃣1️⃣ Real-world pitfalls
❌ Bad
if (count) { ... }  // fails for 0

✅ Good
if (count !== 0) { ... }

❌ Bad
if (userInput) { ... }  // fails for ""

✅ Good
if (userInput !== "") { ... }

1️⃣2️⃣ Spec-level summary (interview gold)

JavaScript performs ToBoolean coercion in conditional contexts.
There are only 7 falsy values; everything else is truthy.
Logical operators return operands, not booleans.
Objects are always truthy.
Truthiness is not equality.

🦊 One-line interview killer

“JavaScript doesn’t evaluate conditions as true or false — it performs ToBoolean coercion. Only seven values are falsy; everything else is truthy, and logical operators return values, not booleans.”