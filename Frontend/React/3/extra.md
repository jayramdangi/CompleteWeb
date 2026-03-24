Simple & perfect interview-style answer:

✅ Why <link rel="stylesheet"> goes in <head>

CSS is needed before the page becomes visible.

Browser blocks rendering until CSS is loaded → prevents “unstyled flash” (FOUC).

Putting CSS in <head> ensures the page loads styled from the start.

CSS doesn’t depend on the HTML structure, so it can safely load early.

It improves perceived performance + user experience.

✅ Why <script> usually goes at the end of <body>

JavaScript blocks HTML parsing → page becomes slow if scripts load early.

If script is at bottom, browser loads HTML first → page becomes visible faster.

JS often needs the DOM to exist (document.getElementById) → DOM is ready at bottom.

Avoids blocking, improves page load time and performance.

Modern alternative: use defer in <head>.