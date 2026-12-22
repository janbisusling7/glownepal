// The router decides which page (view) to show for each web address,
// and blocks pages that need a login (checkout, orders) or an admin (admin page).
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

// Step 1
import HomeView from '../views/HomeView.vue'
import ProductListView from '../views/ProductListView.vue'
import ProductDetailView from '../views/ProductDetailView.vue'
// Step 2
import CartView from '../views/CartView.vue'
// Step 3
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import CheckoutView from '../views/CheckoutView.vue'
import OrdersView from '../views/OrdersView.vue'
// Step 4
import AdminView from '../views/AdminView.vue'

const routes = [
  // Step 1
  { path: '/', component: HomeView },
  { path: '/products', component: ProductListView },
  { path: '/products/:id', component: ProductDetailView },
  // Step 2
  { path: '/cart', component: CartView },
  // Step 3
  { path: '/login', component: LoginView },
  { path: '/register', component: RegisterView },
  { path: '/checkout', component: CheckoutView, meta: { requiresAuth: true } },
  { path: '/orders', component: OrdersView, meta: { requiresAuth: true } },
  // Step 4
  { path: '/admin', component: AdminView, meta: { requiresAdmin: true } },
  // Any unknown address goes back to the home page
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 } // always start a new page at the top
  }
})

// Runs before every page change
router.beforeEach((to) => {
  const auth = useAuthStore()

  if ((to.meta.requiresAuth || to.meta.requiresAdmin) && !auth.isLoggedIn) {
    // Not logged in: go to login, then come back here afterwards
    return { path: '/login', query: { redirect: to.fullPath } }
  }
  if (to.meta.requiresAdmin && !auth.isAdmin) {
    return { path: '/' } // logged in, but not an admin
  }
})

export default router
