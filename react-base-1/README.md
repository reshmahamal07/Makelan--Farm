# react-base-1 · Mäkelän Farm Shop in React and TypeScript

Lecture 9 hands-on (Client side programming). A farm shop product
listing rebuilt as React components in TypeScript. Product data is
fetched from the course API (`https://vectorsigma.org/briefer/api/v1`)
via `src/api.ts`.

You need Node.js 20.19+ or 22.12+: `node --version` in a terminal.
No Node on this machine? Open the folder in GitHub Codespaces.

```
index.html              nearly empty: <div id="root"> and one script
src/
  main.tsx              starts React, loads style.css   (no changes needed)
  App.tsx               the whole page: header, menu, footer
  types.ts              Item, Diet, Filter: the shape of the data
  data.ts               today's menu, by hand   (STEP 2)
  format.ts             formatPrice, dietLabel   (ready)
  style.css             the café's styles from js-base-4   (ready)
  components/
    MenuItem.tsx        one card       (STEP 3, 5)
    MenuList.tsx        the list       (STEP 4)
    FilterBar.tsx       the buttons    (STEP 6)
```

Each file says what to do in its comments. Work through the steps in order.

## STEP 1 · Install and run

In VS Code: Terminal › New Terminal, in this folder:

```
npm install
npm run dev
```

Open the address it prints (http://localhost:5173). You see the café's
header, the heading "Today's menu" and one empty card saying "Name here".
Leave the dev server running: every time you save, the page updates.

## STEP 2 · Fix the data's types

Open `src/data.ts`. Three lines have red squiggles. Hover them, or open the
Problems panel (Ctrl+Shift+M), and read what TypeScript says. Compare each
item with the `Item` type in `src/types.ts` and fix the three mistakes.

Notice: the page in the browser still works while the errors are there.
`npm run dev` doesn't check types; only the editor and `npm run build` do.
Try `npm run build` in a second terminal before and after fixing: it stops
at the errors, then succeeds.

## STEP 3 · MenuItem with props

Open `src/components/MenuItem.tsx` and follow its comments: uncomment the
imports, add a props type, show the item's name and price. Items without a
price show "Ask at the counter" in italics (the `is-ask` class).

Nothing changes on the page yet, because nobody gives MenuItem an item.
That's the next step. (TypeScript now complains in MenuList.tsx that
`<MenuItem />` is missing the `item` prop: it's right.)

## STEP 4 · MenuList with map and key

1. In `App.tsx`, uncomment the `items` import and give the list the data:
   `<MenuList items={items} />`.
2. In `MenuList.tsx`, take the items as props and turn each one into a
   `<MenuItem item={item} />` with `items.map(...)`.

First leave out the `key`. Open DevTools › Console: React warns
"Each child in a list should have a unique key prop". Add `key={item.id}`
and the warning goes away.

All eight items should now show.

## STEP 5 · Diet badges

Back in `MenuItem.tsx`: under the price, one `<span className="badge">` for
each diet, with `item.diets.map(...)`. The Cinnamon bun has no diets, so it
should show no badges and no empty space. (Hint: `&&`, and remember the
"careful with 0" slide: test `item.diets.length > 0`, not `item.diets.length`.)

## STEP 6 · Filter buttons with useState

The filter value lives in `App`, because both the buttons and the list need it.

1. `FilterBar.tsx`: draw the four buttons. FilterBar has no state of its
   own: `App` tells it which filter is on (`current`) and gives it a
   function to call (`onPick`).
2. `App.tsx`: add `const [filter, setFilter] = useState<Filter>('all');`,
   calculate the shown items from `items` and `filter`, put
   `<FilterBar current={filter} onPick={setFilter} />` above the list and
   give the list the shown items.

Click Vegan: four items. Click All: eight. The pressed button is highlighted
because it has `aria-pressed="true"`, which a screen reader also announces.

## STEP 7 · Look inside with React DevTools

Install "React Developer Tools" (by Meta) from the Chrome Web Store or
Firefox Add-ons. Open DevTools › Components:

- Click `App`: you see its state (the filter). Change it by hand and watch the page.
- Click a `MenuItem`: you see its props.
- Components the React Compiler optimised have a "Memo ✨" badge.

Compare with the Elements tab: there you see the `<li>` and `<button>`
elements React made, not the components.

## Done early

- A count under the list: "Showing 4 of 8." (calculated, not state).
- An "Add to order" button on each card and "2 in order" in the header.
  Where does the order state have to live so that both can see it?
- Start E5: draw the component tree of your own E4 listing page.
  Which parts repeat? What changes when the visitor clicks?

## Build

```
npm run build      # tsc -b && vite build  ->  dist/
npm run preview    # serves dist/ at http://localhost:4173
```

Don't open `dist/index.html` by double-clicking: like modules in Lecture 8,
it needs to be served. Publishing comes on Thursday.

## Client change (follow-up letter)

The client asked for one change to the site: the product listing should be
filterable by category. Implemented in the React app:

- `src/App.tsx` — `filter` state (`useState`), derived `categories` and
  `visibleProducts`, and the filter buttons with `onClick`.
- `src/components/ProductCard.tsx` — unchanged rendering; the filtered
  list is passed through it.
- `src/style.css` — `.filters` / `.filters button.active` styling.

If the client letter specifies a different change, update this section
and the corresponding code.
