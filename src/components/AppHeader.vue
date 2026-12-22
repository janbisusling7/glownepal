<!-- Top bar on every page: logo, menu, search, cart (with item count) and login/user menu.
     On phones the links move into a slide-out menu (el-drawer). -->
<template>
  <header class="header">
    <div class="header-inner">
      <el-button class="menu-btn" text aria-label="Open menu" @click="drawer = true">
        <el-icon :size="22"><Menu /></el-icon>
      </el-button>

      <router-link to="/" class="logo">Glow<span>Nepal</span></router-link>

      <nav class="nav-desktop">
        <router-link to="/">Home</router-link>
        <router-link to="/products">Shop</router-link>
        <router-link v-if="auth.isLoggedIn" to="/orders">My Orders</router-link>
        <router-link v-if="auth.isAdmin" to="/admin">Admin</router-link>
      </nav>

      <div class="actions">
        <router-link to="/products" class="icon-link" aria-label="Search products">
          <el-icon :size="22"><Search /></el-icon>
        </router-link>

        <router-link to="/cart" class="icon-link" aria-label="Shopping cart">
          <el-badge :value="cart.count" :hidden="cart.count === 0" :max="99">
            <el-icon :size="22"><ShoppingCart /></el-icon>
          </el-badge>
        </router-link>

        <el-dropdown v-if="auth.isLoggedIn" trigger="click" @command="onCommand">
          <span class="user-btn">
            <el-icon :size="20"><User /></el-icon>
            <span class="user-name">{{ firstName }}</span>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="orders">My Orders</el-dropdown-item>
              <el-dropdown-item v-if="auth.isAdmin" command="admin">Admin</el-dropdown-item>
              <el-dropdown-item command="logout" divided>Log out</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
        <router-link v-else to="/login" class="login-link">Login</router-link>
      </div>
    </div>

    <!-- Mobile slide-out menu -->
    <el-drawer v-model="drawer" direction="ltr" size="78%" :with-header="false">
      <div class="drawer-logo">Glow<span>Nepal</span></div>
      <nav class="drawer-nav" @click="drawer = false">
        <router-link to="/">Home</router-link>
        <router-link to="/products">All Products</router-link>
        <router-link
          v-for="c in categories"
          :key="c.key"
          :to="{ path: '/products', query: { category: c.key } }"
          class="sub"
        >
          {{ c.key }} <span class="zh">{{ c.zh }}</span>
        </router-link>
        <router-link to="/cart">Cart ({{ cart.count }})</router-link>
        <router-link v-if="auth.isLoggedIn" to="/orders">My Orders</router-link>
        <router-link v-if="auth.isAdmin" to="/admin">Admin</router-link>
        <router-link v-if="!auth.isLoggedIn" to="/login">Login / Register</router-link>
        <a v-else href="#" @click.prevent="onCommand('logout')">Log out</a>
      </nav>
    </el-drawer>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useCartStore } from '../stores/cart'
import { useAuthStore } from '../stores/auth'
import { categories } from '../data/products'

const router = useRouter()
const cart = useCartStore()
const auth = useAuthStore()
const drawer = ref(false)

const firstName = computed(() => (auth.currentUser?.name || '').split(' ')[0])

function onCommand(command) {
  if (command === 'orders') router.push('/orders')
  if (command === 'admin') router.push('/admin')
  if (command === 'logout') {
    auth.logout()
    ElMessage.success('You have logged out')
    router.push('/')
  }
}
</script>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.96);
  border-bottom: 1px solid var(--gn-border);
  backdrop-filter: blur(6px);
}

.header-inner {
  max-width: 1200px;
  margin: 0 auto;
  height: 58px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.menu-btn {
  padding: 6px;
}

.logo,
.drawer-logo {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 22px;
  font-weight: 700;
  color: var(--gn-pink);
  letter-spacing: 0.02em;
}

.logo span,
.drawer-logo span {
  color: var(--gn-gold);
}

.nav-desktop {
  display: none;
  gap: 22px;
  margin-left: 28px;
  font-size: 15px;
}

.nav-desktop a.router-link-exact-active {
  color: var(--gn-pink);
  font-weight: 600;
}

.actions {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 14px;
}

.icon-link {
  display: flex;
  align-items: center;
  color: var(--gn-text);
}

.user-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  color: var(--gn-text);
}

.user-name {
  display: none;
}

.login-link {
  color: var(--gn-pink);
  font-weight: 600;
  font-size: 14px;
}

.drawer-logo {
  margin-bottom: 18px;
}

.drawer-nav {
  display: flex;
  flex-direction: column;
}

.drawer-nav a {
  padding: 12px 4px;
  border-bottom: 1px solid var(--gn-border);
  font-size: 16px;
}

.drawer-nav a.sub {
  padding-left: 18px;
  font-size: 14px;
}

@media (min-width: 768px) {
  .menu-btn {
    display: none;
  }
  .nav-desktop {
    display: flex;
  }
  .user-name {
    display: inline;
  }
}
</style>
