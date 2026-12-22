# GlowNepal 🌸

An online shop that sells Chinese beauty products to customers in Nepal, built with **Vue 3 + Element Plus**.
Prices are in NPR, every product shows a 10–15 day delivery estimate (China → Nepal), and it is designed for phones first.

---

## 1. How to run it

You need **Node.js 18 or newer** (download it from nodejs.org).

```bash
cd glownepal
npm install      # downloads Vue, Element Plus etc. (only the first time)
npm run dev      # starts the app
```

Open the address it prints (usually **http://localhost:5173**).
To test the phone layout, press F12 in Chrome and click the phone icon (device toolbar).

## 2. Try a test order (2 minutes)

1. Open **Shop**, tap a product, choose a quantity and press **Add to Cart**.
2. Open the cart (bag icon at the top) and press **Proceed to checkout**.
3. You will be asked to log in, so press **Create an account** (any name, a phone like `9812345678`, any email).
4. Fill in the address (province → city), choose **Cash on Delivery**, **eSewa** or **Khalti**, and press **Place order**.
   eSewa and Khalti are *simulated* here: press **Simulate payment**.
5. You land on **My Orders**, where you can see the order's progress.
6. Log out, log in as the admin, open **Admin → Orders**, and change the status to *Shipped from China*.
   Log back in as the customer to see the progress update.

**Test admin account:** `admin@glownepal.com` / `admin123`

All data (products, cart, users, orders) is saved in your browser's localStorage.
To start fresh, use **Admin → Reset sample data** for the products, or clear the site data in your browser.

---

## 3. The files, step by step

### Step 1: Project setup, home page and product list
| File | What it does |
|---|---|
| `package.json` | Lists the libraries the app uses and the `npm run dev` / `npm run build` commands. |
| `vite.config.js` | Tells Vite (the dev server) how to read `.vue` files. |
| `index.html` | The single HTML page; Vue draws the whole app inside `<div id="app">`. |
| `src/main.js` | Starts the app and plugs in Element Plus, its icons, Pinia (data stores) and the router. |
| `src/App.vue` | The frame of every page: header, current page (`<router-view>`), footer. |
| `src/router/index.js` | Connects each address (`/cart`, `/admin`, …) to a page, and sends people to login when a page needs it. |
| `src/styles/main.css` | Pink and gold theme colours, page width, and the mobile-first product grid. |
| `src/utils/format.js` | `formatNPR()` for prices, the delivery fee rule, and the 10–15 day delivery dates. |
| `src/utils/storage.js` | Saves and loads data in localStorage so nothing is lost on refresh. |
| `src/data/products.js` | The 5 categories and the 16 sample products (English and Chinese names, NPR prices). |
| `src/stores/products.js` | The shared product list. The admin page adds, edits and deletes products through it. |
| `src/components/AppHeader.vue` | Top bar: logo, links, search, cart count, user menu, and a slide-out menu on phones. |
| `src/components/AppFooter.vue` | Footer with delivery and payment info. |
| `src/components/ProductCard.vue` | One product tile (photo, name, rating, price, quick-add button). |
| `src/views/HomeView.vue` | Home page: banner, categories, featured products. |
| `src/views/ProductListView.vue` | Shop page: search bar, category chips, sort by price or rating. |
| `src/views/ProductDetailView.vue` | One product: photos, price, delivery estimate, quantity, Add to Cart / Buy Now, and tabs for description, how to use and ingredients. |
| `public/images/*.svg` | Simple illustrated product photos (replace with real photos later). |

### Step 2: Shopping cart
| File | What it does |
|---|---|
| `src/stores/cart.js` | Cart contents plus the subtotal, delivery fee (NPR 200, free from NPR 5,000) and total. |
| `src/views/CartView.vue` | Cart page: change quantity, remove items, see the totals. |

### Step 3: Login, checkout and orders
| File | What it does |
|---|---|
| `src/stores/auth.js` | Registered users and the logged-in user (includes the test admin). |
| `src/stores/orders.js` | Creates orders, the 4 order statuses, and the status history. |
| `src/data/nepal.js` | The 7 provinces and their main cities, plus the Nepali mobile number check. |
| `src/views/LoginView.vue` | Login form. |
| `src/views/RegisterView.vue` | Sign-up form with checks (valid email, 10-digit 98/97/96 number, matching passwords). |
| `src/views/CheckoutView.vue` | Address and payment form (COD / eSewa / Khalti), then places the order. |
| `src/views/OrdersView.vue` | "My Orders": progress steps Placed → Shipped from China → Arrived in Nepal → Delivered. |

### Step 4: Admin page
| File | What it does |
|---|---|
| `src/views/AdminView.vue` | Admin dashboard with quick numbers and the Products / Orders tabs. |
| `src/components/AdminProducts.vue` | Product table with a pop-up form to add, edit or delete products. |
| `src/components/AdminOrders.vue` | Every order, with a dropdown to change its status. |

If you build it by hand step by step, note that `src/router/index.js` is shown in its final form. The lines for each step are marked `// Step 1`, `// Step 2`, and so on, so add them as you go.

---

## 4. Easy things to change
- **Delivery fee or days:** edit the numbers at the top of `src/utils/format.js`.
- **Colours:** edit the `--gn-…` variables at the top of `src/styles/main.css`.
- **Products:** use the Admin page, or edit `src/data/products.js` and press *Reset sample data*.
- **Real photos:** put them in `public/images/` and use `/images/your-photo.jpg` as the photo URL.

## 5. What this demo does NOT do yet (important before going live)
This is a front-end-only student project. To run a real shop you would add:
- **A backend server and database** (for example Node.js + Express + MySQL/MongoDB). Right now everything lives in one browser, so the admin only sees orders placed in the same browser.
- **Secure login.** Passwords are currently stored in the browser in plain text. A real app must hash them on the server.
- **Real eSewa / Khalti payments.** These need a merchant account and server-side payment verification using their official developer docs.
- **Stock checks on the server**, order confirmation SMS or email, and image uploads.

## 6. Build for hosting
```bash
npm run build    # creates the dist/ folder
```
Upload `dist/` to any static host (Netlify, Vercel, GitHub Pages). On those hosts, turn on "redirect all routes to index.html" so page links work after a refresh.
