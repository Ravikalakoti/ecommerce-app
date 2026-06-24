# RaviEasy — React + TypeScript E-Commerce App

A full-featured e-commerce frontend built with **React**, **TypeScript**, and **Material UI**, using [FakeStoreAPI](https://fakestoreapi.com) for product data. Includes product browsing, search/filter, cart management, checkout, order history, and login-protected routes.

---

## 🚀 Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | UI library |
| **TypeScript** | Static typing, catches bugs at compile time |
| **Vite** | Build tool / dev server |
| **React Router DOM** | Page navigation & routing |
| **Material UI (MUI)** | Pre-built UI components + theming |
| **Axios** | HTTP requests to FakeStoreAPI |
| **FakeStoreAPI** | Free public API providing dummy product data |

---

## 📁 Folder Structure

```
src/
├── api/
│   └── productApi.ts         # All API calls to FakeStoreAPI
├── components/
│   ├── Navbar.tsx             # Top navigation bar (logo, links, cart icon, login/logout)
│   ├── ProductCard.tsx        # Single product card (image, title, price, Add to Cart)
│   └── ProtectedRoute.tsx     # Wrapper that blocks access unless logged in
├── context/
│   ├── CartContext.tsx        # Global cart state (add/remove/update items)
│   ├── AuthContext.tsx        # Global login/logout state
│   └── OrderContext.tsx       # Global order history state
├── pages/
│   ├── Home.tsx                # Product grid + search + category filter
│   ├── ProductDetails.tsx     # Single product full view
│   ├── Cart.tsx                # Cart items, quantity controls, total
│   ├── Checkout.tsx           # Shipping form + place order
│   ├── Orders.tsx             # Order history (protected route)
│   ├── Login.tsx               # Dummy login form
│   └── NotFound.tsx           # 404 fallback page
├── types/
│   └── index.ts                # All shared TypeScript interfaces
├── theme.ts                    # MUI custom theme (colors, fonts, spacing)
├── App.tsx                     # Route definitions
└── main.tsx                    # App entry point — wraps providers
```

---

## 🧠 How It All Works (Architecture Overview)

### 1. Entry point: `main.tsx`

This is where the app boots up. It wraps the entire app in several **providers**, stacked in this order:

```
ThemeProvider          → applies custom MUI theme everywhere
  └── BrowserRouter     → enables page routing
      └── AuthProvider      → makes login state available everywhere
          └── CartProvider      → makes cart state available everywhere
              └── OrderProvider     → makes order history available everywhere
                  └── App             → your actual app/routes
```

**Why this order matters:** any component inside `App` can access Auth, Cart, and Order data — because they're all "above" it in the tree. Order between Auth/Cart/Order doesn't matter much since they don't depend on each other, but all three must wrap `App`.

---

### 2. Routing: `App.tsx`

Defines which **page** shows for which **URL path**, using `react-router-dom`:

| Path | Page | Protected? |
|---|---|---|
| `/` | Home (product grid) | No |
| `/product/:id` | Product Details | No |
| `/cart` | Cart | No |
| `/checkout` | Checkout | No |
| `/login` | Login | No |
| `/orders` | Order History | **Yes** (must be logged in) |
| `*` (anything else) | 404 Not Found | No |

The `/orders` route is wrapped in `<ProtectedRoute>` — if you're not logged in and try to visit it directly, you get redirected to `/login` instead.

---

### 3. State Management — Why Context API?

Instead of passing data through props from page to page (which gets messy fast), this app uses React's **Context API** to create three global "stores":

#### 🛒 `CartContext.tsx`
Holds: `cartItems`, and functions `addToCart`, `removeFromCart`, `increaseQuantity`, `decreaseQuantity`, `clearCart`.
Also calculates `totalItems` and `totalPrice` automatically whenever the cart changes.

**Used by:** Navbar (badge count), ProductCard (Add to Cart button), Cart page, Checkout page.

#### 🔐 `AuthContext.tsx`
Holds: `user`, `isAuthenticated`, and functions `login`, `logout`.
This is a **dummy auth system** — there's no real backend, so "login" just stores a username/email in memory. No password checking happens.

**Used by:** Navbar (shows Login or Logout button), ProtectedRoute (decides if `/orders` is accessible), Login page.

#### 📦 `OrderContext.tsx`
Holds: `orders` (array of past orders), and function `placeOrder`.
When checkout completes, a new order is added to this list with a unique ID (`ORD-<timestamp>`) and the cart is cleared.

**Used by:** Checkout page (creates orders), Orders page (displays order history).

**Key idea:** any component can call `useCart()`, `useAuth()`, or `useOrders()` to read/update this global data — no prop-drilling needed.

---

### 4. Data Fetching: `api/productApi.ts`

All communication with FakeStoreAPI lives in one file, using `axios`:

| Function | Endpoint | Used in |
|---|---|---|
| `getAllProducts()` | `/products` | Home page (default view) |
| `getProductById(id)` | `/products/:id` | Product Details page |
| `getCategories()` | `/products/categories` | Home page (filter dropdown) |
| `getProductsByCategory(category)` | `/products/category/:category` | Home page (when filter selected) |

Each function returns a `Promise` typed with the `Product` interface — so anywhere this data is used, TypeScript knows exactly what shape it has.

---

### 5. TypeScript Types: `types/index.ts`

This file is the single source of truth for data shapes across the app:

```typescript
Product   → id, title, price, description, category, image, rating
CartItem  → Product + quantity
Order     → id, items (CartItem[]), total, date
User      → username, email
```

Every component, context, and API function imports from here — so if FakeStoreAPI's data shape ever changes, you only update it in **one place**.

---

### 6. Page-by-Page Flow

**Home (`/`)**
1. On load, fetches all categories (for the filter dropdown) and all products.
2. User can type in the search box → filters products by title (client-side, no extra API call).
3. User can pick a category → triggers a fresh API call for that category's products.
4. Each product renders as a `ProductCard`.

**Product Details (`/product/:id`)**
1. Reads `id` from the URL using `useParams`.
2. Fetches that single product from the API.
3. Shows full description, rating, price, and an "Add to Cart" button.

**Cart (`/cart`)**
1. Reads `cartItems` from `CartContext`.
2. Lets user increase/decrease quantity or remove items.
3. Shows running total, with a button to proceed to Checkout.

**Checkout (`/checkout`)**
1. Simple form (name + address).
2. On submit: calls `placeOrder()` (saves order to `OrderContext`), then `clearCart()`, then redirects to `/orders`.

**Orders (`/orders`)** — *protected*
1. Only accessible if `isAuthenticated` is true.
2. Lists all past orders with items, quantities, and totals.

**Login (`/login`)**
1. Simple form (username + email, no real password check).
2. On submit: calls `login()` from `AuthContext`, redirects to home.

---

## 🎨 Theming

`theme.ts` defines a custom MUI theme — colors, fonts (Poppins), button styles, card shadows, and border radius — applied globally via `ThemeProvider` in `main.tsx`. `CssBaseline` resets default browser styles so the design looks consistent across browsers.

To change the app's color scheme, edit `palette.primary.main` and `palette.secondary.main` in `theme.ts`.

---

## 🛠️ Setup & Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
http://localhost:5173
```

### Build for production
```bash
npm run build
```

---

## ⚠️ Known Limitations (since this uses FakeStoreAPI + dummy auth)

- **Login is fake** — any username/email "logs in" successfully, no real backend or password validation.
- **Orders don't persist** — refreshing the page clears cart/orders/login state, since everything lives in React state (no `localStorage`/database).
- **FakeStoreAPI is read-only** — "Add to Cart" and "Place Order" don't actually change anything on a real server; it's all simulated on the frontend.

To make this production-ready, you'd replace `AuthContext`'s dummy login with real API calls, add persistence (`localStorage` or a backend database), and connect Checkout to a real payment/order API.

---

## 📦 Key Packages Reference

```bash
npm install react-router-dom @mui/material @emotion/react @emotion/styled @mui/icons-material axios
```

| Package | Why it's needed |
|---|---|
| `react-router-dom` | Page navigation, URL params, redirects |
| `@mui/material` | UI components (Card, Button, Grid, etc.) |
| `@emotion/react` + `@emotion/styled` | Required peer dependencies for MUI's styling engine |
| `@mui/icons-material` | Icons (cart, search, add/remove, delete) |
| `axios` | Making HTTP requests to FakeStoreAPI |
