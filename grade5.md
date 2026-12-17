# Grade 5 Extra: IntersectionObserver

## What I learned on my own
I learned to use the **IntersectionObserver API** — a browser feature the course did not teach. It lets JavaScript know when an element enters or leaves the visible screen area. I used it to fade the Customer Reviews section in smoothly when the user scrolls down to it.

## Where it is
- `observer.js` — the script that observes the `#reviews` section and adds a class when it becomes visible.
- `style.css` — at the bottom, under "GRADE5: IntersectionObserver fade-in for reviews".
- `index.html` — loads `observer.js` with `<script src="observer.js" defer></script>`.
- Commits: 
  - `Add fade-in styles for reviews (IntersectionObserver)`
  - `Add IntersectionObserver fade-in script for reviews`
  - `Load observer.js on front page`

## One thing that went wrong
At first, the reviews were invisible (`opacity: 0`) and stayed invisible if `observer.js` did not run or if the browser did not support `IntersectionObserver`. I fixed this by checking `if (!("IntersectionObserver" in window))` and immediately adding the `reviews-visible` class, so the reviews always show even without the API. I also added a `prefers-reduced-motion` rule in CSS so users who prefer reduced motion see the reviews immediately with no animation.

## What I read
- MDN Web Docs: IntersectionObserver API — https://developer.mozilla.org/en-US/docs/Web/API/IntersectionObserver
- MDN Web Docs: prefers-reduced-motion — https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
- Course lecture demo 13 (IntersectionObserver) — https://seamkedu.github.io/webprogrammingdemos/

## AI use
I used AI to help write the `IntersectionObserver` script and the CSS fade-in styles. This is logged in `ai-log.md`.
