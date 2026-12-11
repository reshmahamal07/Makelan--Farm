# react-base-3 · the café menu with TanStack Query

Lecture 11 hands-on. This is the react-base-2 solution: the café menu with
routes, the order and Context. The menu is still loaded by a `useEffect` in
`Shop.tsx` and handed to every page as a prop. The steps replace that with
TanStack Query: a cache that any page can ask for the menu, with retries that
follow the course API's `Retry-After`.

You need Node.js (LTS, version 22 or newer).

```
src/
  main.tsx              the start; the QueryClient goes here (STEPS 1, 4, 6)
  useMenu.ts            your own hook for the menu (STEP 2)
  Shop.tsx              keeps the order and picks the view; loses the menu (STEP 3)
  pages/MenuPage.tsx    uses useMenu() (STEP 3)
  pages/ItemPage.tsx    uses useMenu() (STEP 3)
  api.ts                getItems() and getJSON(); ApiError goes here (STEP 5)
  config.ts             API address and customer number
  CustomerContext.tsx   the customer number, as in react-base-2
```

Start it in VS Code (Terminal › New Terminal, in this folder):

```
npm install
npm run dev
```

Open the address it prints (http://localhost:5173) with DevTools open (F12):
the Console and the Network panel (filter: Fetch/XHR).

Before you change anything, try this: open the menu, click an item, go back.
Shop loaded the menu once, so the Network panel shows one request (two in dev
mode: StrictMode runs the effect twice on purpose). Remember that number for
step 4.

## STEP 1 · Install TanStack Query and give it a home

```
npm install @tanstack/react-query
npm install -D @tanstack/react-query-devtools
```

The second one is a dev dependency (`-D`): the Devtools panel is only for you,
and it's left out of `npm run build` automatically.

In `src/main.tsx`:

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

const queryClient = new QueryClient()
```

and wrap the router in the provider:

```tsx
<StrictMode>
  <QueryClientProvider client={queryClient}>
    <HashRouter>
      <App />
    </HashRouter>
    <ReactQueryDevtools />
  </QueryClientProvider>
</StrictMode>
```

Both names come from the library. `QueryClient` is a class: the object holds
the cache and the settings. `QueryClientProvider` is a component that hands it
to every component below, the same Context idea as `CustomerContext`. A small
TanStack button appears in a corner of the page: that's the Devtools panel.

## STEP 2 · useMenu: your own hook

Open `src/useMenu.ts`. Replace `export {};` with:

```ts
import { use } from 'react';
import { useQuery, skipToken } from '@tanstack/react-query';
import { CustomerContext } from './CustomerContext';
import { getItems } from './api';

export function useMenu() {
  const customer = use(CustomerContext);
  return useQuery({
    queryKey: ['items', customer],
    queryFn: customer === null
      ? skipToken
      : ({ signal }) => getItems(customer, signal),
  });
}
```

- `queryKey` is the name of this data in the cache. Everything the query
  function uses (here `customer`) goes into it.
- `queryFn` is how to get it: your own `getItems`, unchanged. TanStack Query
  doesn't know the API; it only calls this function and keeps the answer.
- `skipToken`: the customer number can be `null` (no `CustomerContext` above).
  Then there's nothing to fetch. It's the same check as the effect's
  `if (customer === null) return;`, and TypeScript knows that `customer` is a
  number in the other branch.
- `signal` cancels a request nobody needs any more, like the AbortController
  in the effect.

## STEP 3 · The pages ask for the menu themselves

`src/pages/MenuPage.tsx`:

1. Remove `items` and `status` from `MenuPageProps` and from the function's
   parameters. Keep `onAdd`.
2. First line in the function:
   ```tsx
   const { data: items, isPending, isError } = useMenu();
   ```
   (and `import { useMenu } from '../useMenu';`). All hooks come first: the
   rules of hooks from lecture 10.
3. Replace the three `status === …` lines with the same states from the query:
   `isPending` → "Loading the menu…", `isError` → the error message, otherwise
   the list. After those two checks TypeScript knows `items` is an array.
   Tip: calculate `shown` only in the "data" case, because `items` is
   `undefined` while pending.

`src/pages/ItemPage.tsx`: the same. Remove the two props, call `useMenu()`
after `useParams()`, check `isPending` and `isError`, then find the item with
`items.find((i) => i.id === id)`.

`src/Shop.tsx`: delete `items`, `status`, the `useEffect`, the `Status` type
and the imports they used (`use`, `useEffect`, `CustomerContext`, `getItems`).
Pass only `onAdd` to MenuPage and ItemPage. Shop now keeps only the order.

`npm run build` tells you if anything still uses the removed props.

## STEP 4 · Watch the cache, then pick a staleTime

Open the Devtools panel and the Network panel. Open the menu, click an item,
go back. Watch `["items",0]` in the panel and the requests in Network.

With the default `staleTime` of 0, the answer is "stale" at once, so coming
back to a page asks the API again (in the background: the old list shows
straight away). Switching to another browser tab and back does the same.

A café menu doesn't change every second. In `main.tsx`:

```tsx
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,   // one minute
    },
  },
})
```

Try again: menu → item → back is now one request, and the panel shows the
query as fresh for a minute.

## STEP 5 · An error that knows the status

`getJSON` in `src/api.ts` throws `new Error('HTTP 429')`: only a message. The
retry rules in step 6 need the status code and the `Retry-After` header.
Add above `getJSON`:

```ts
export class ApiError extends Error {
  status: number;
  retryAfter: number | null;
  constructor(status: number, retryAfter: number | null) {
    super(`HTTP ${status}`);
    this.status = status;
    this.retryAfter = retryAfter;
  }
}
```

and in `getJSON`, instead of the plain Error:

```ts
if (!res.ok) {
  const wait = Number(res.headers.get('Retry-After'));
  throw new ApiError(res.status, wait > 0 ? wait : null);
}
```

AI often writes the class as `constructor(public status: number, …)`. This
template's TypeScript settings (`erasableSyntaxOnly`) don't allow that
shorthand, so write the fields out as above.

## STEP 6 · Retry the right errors, after the right wait

TanStack Query retries every failed request three times by default, even a
404 that will never work. Next to `staleTime` in `main.tsx`
(`import { ApiError } from './api'`):

```tsx
retry: (failureCount, error) =>
  error instanceof ApiError &&
  (error.status === 429 || error.status >= 500) &&
  failureCount < 3,
retryDelay: (attempt, error) =>
  error instanceof ApiError && error.retryAfter
    ? error.retryAfter * 1000
    : Math.min(1000 * 2 ** attempt, 30_000),
```

While it retries, the query stays pending. Tell the visitor: in MenuPage take
`failureCount` and `refetch` from `useMenu()` too, show
`` `Busy. Trying again (${failureCount}/3)…` `` when `failureCount > 0`, and
put a "Try again" button calling `refetch()` in the error message.

To test: in `src/api.ts`, inside `getItems`, add for a moment

```ts
url.searchParams.set('simulate', '429');
```

Reload: you should see "Busy. Trying again (1/3)…" up to "(3/3)…", three
seconds apart, then the error message. Remove the line when you're done (the
E4–E6 checks fail if `simulate=` is left in the code).

## STEP 7 · Done early: your own listing

Move your E5 listing (`app/` in your project repo) from its effect to a
`useMenu`-style hook in the same way. That's the first half of E6.

Long list? `useInfiniteQuery` loads one page at a time behind a "Show more"
button: see the paging slide and
https://tanstack.com/query/latest/docs/framework/react/guides/infinite-queries

## If something goes wrong

- **"No QueryClient set, use QueryClientProvider to set one":** the provider
  isn't around the component that calls `useMenu()`. It belongs in `main.tsx`.
- **"Rendered fewer hooks than expected":** a hook comes after an early
  `return`. Move `useMenu()` (and `useParams`, `useState`) to the top.
  `npm run lint` finds these.
- **Menu → item → back still makes a request:** no `staleTime` yet (step 4),
  or two places build the query key differently. That's why both pages call
  the same hook.
- **Retries never happen:** `getJSON` still throws a plain `Error`, so
  `error instanceof ApiError` is false.
- **Retries seem to stop:** TanStack Query pauses retries while the browser
  tab is hidden, and continues when you come back.
- **`Cannot find module '@tanstack/react-query'`:** step 1's `npm install`
  wasn't run in this folder.

Docs: https://tanstack.com/query/latest/docs/framework/react/overview
