# UI changes (December 2026)

What changed in the frontend, and how the smooth effects work. The colour theme and fonts are unchanged.

## How the smooth effects work

The rule behind all of them: **never change something instantly**. Give the change a duration, and only animate `transform` (size, position) and `opacity`, which the browser can animate cheaply.

### 1. Category tile zoom (home page)
File: `src/components/ProductsPage/ShopByCategory/Categories.tsx`

Before: `hover:scale-110 duration-300 ease-in-out` (a 10% zoom in 0.3s, which felt snappy).

After:
```tsx
<Link className="group ... overflow-hidden rounded-2xl transition-shadow duration-500 hover:shadow-xl">
  <img className="transition-transform duration-700 ease-out group-hover:scale-105" />
```
- `scale-105`: a smaller zoom (5%).
- `duration-700`: slower (0.7s).
- `ease-out`: starts quickly, then slows to a gentle stop.
- `group` / `group-hover`: hovering anywhere on the tile zooms the image.
- `overflow-hidden`: the zoomed image stays inside the rounded corners.

### 2. Product card lift
File: `src/components/Product/Product Card/ProductCard.tsx`

`transition duration-300 ease-out hover:-translate-y-1 hover:shadow-xl` moves the card up slightly and deepens its shadow. The image inside uses the same slow zoom as the tiles.

### 3. Fade from skeleton to content
File: `src/index.css`
```css
--animate-fade-in: fade-in 0.25s ease-out;
@keyframes fade-in {
  from { opacity: 0; }
}
```
This creates the class `animate-fade-in`, used on the product grid and the product page.

### 4. Images: shimmer, then fade in
File: `src/components/ui/custom/ProductImage.tsx`

While a photo downloads, a pulsing grey box (`animate-pulse`) sits behind it and the image is invisible (`opacity-0`). The image's `onLoad` event switches it to `opacity-100`, and `transition-opacity duration-300` turns that switch into a fade. If the photo fails to load, a placeholder icon is shown.

### 5. Skeleton on Next and Previous
File: `src/components/ProductsPage/Products/Products.tsx`
```ts
const isLoadingPage = isFetching && !currentData;
```
RTK Query's `isLoading` is true only for the **first** request, so clicking Next showed nothing. `isFetching` is true for **every** request. `currentData` is empty until this exact page has arrived, so a page you already visited (cached) appears instantly with no skeleton.

The skeletons have the same shape as the real content, so nothing jumps when data arrives.

### 6. Scroll position and page loading
File: `src/Layout/Layout.tsx`
- `<ScrollRestoration />`: a new page starts at the top; the Back button returns you to where you were.
- `<Suspense>` around `<Outlet />`: while a page's code downloads, only the middle shows a spinner. The navbar and footer stay.

## Layout changes

| Area | Change |
| --- | --- |
| Home | Category tiles in a grid (2 per row on phones, 4 on wider screens), name over a dark fade |
| Products | Full-width grid, same-sized images, sidebar stays in view, selected category highlighted |
| Product page | Breadcrumb, image panel that stays in view, shade circles with the shade name, larger Add to Bag |
| Navbar | Menu button on smaller screens; search moves to its own row |
| Cart, login, signup, account, About, FAQ | Stack into one column on phones |

## Prices
`src/lib/formatPrice.ts` converts the dollar prices in the database to rupees, rounded up. Change `USD_TO_INR` (currently 93) to update every price. A price of 0 shows "Price unavailable".

## Bugs fixed in the same work
| Bug | Cause and fix |
| --- | --- |
| Refreshing `/cart` sent you to login | The route redirected before the login check had answered. It now waits (`isCheckingSession`). |
| Category links showed all products after refresh | The filter was kept in router state. It now comes from the URL. |
| Quantity 0 could be added, with no error | Minimum is 1, and failures show a message. |
| Cart count showed products, not units | It now adds up the quantities. |
| Looked logged out right after signup | Redux was never told. It is now. |
| Delete Account button also saved the form | It was missing `type="button"`. |
| Could not save name and phone without an address | A blank address is now allowed. |
| `/account` open to logged-out visitors | Now protected. |
| Chatbot always shown | Off unless `VITE_ENABLE_CHATBOT=true`. |

## Suggested reading order for review
1. `Products.tsx` (skeleton logic)
2. `ProductImage.tsx` (image fade)
3. `Categories.tsx` and `ProductCard.tsx` (hover effects)
4. `ProtectedRoute.tsx` and `redux/user/authSlice.ts` (the refresh bug, a good interview story)
