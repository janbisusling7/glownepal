<!-- Home page: banner, shop-by-category tiles, featured products and "why shop with us". -->
<template>
  <div class="page">
    <!-- Banner -->
    <section class="banner">
      <div class="banner-text">
        <span class="gold-badge"><el-icon><Promotion /></el-icon> New arrivals from China</span>
        <h1>Glow up with<br />Chinese beauty favourites</h1>
        <p>Skincare, makeup and more, priced in NPR and delivered to your door anywhere in Nepal.</p>
        <div class="banner-actions">
          <el-button type="primary" size="large" round @click="$router.push('/products')">Shop now</el-button>
          <span class="delivery"><el-icon><Van /></el-icon> 10–15 day delivery</span>
        </div>
      </div>
      <img class="banner-img" src="/images/p2.svg" alt="" />
    </section>

    <!-- Categories -->
    <div class="section-title">
      <h2>Shop by category</h2>
    </div>
    <div class="categories">
      <router-link
        v-for="c in categories"
        :key="c.key"
        :to="{ path: '/products', query: { category: c.key } }"
        class="category"
      >
        <span class="category-zh">{{ c.zh }}</span>
        <span class="category-en">{{ c.key }}</span>
      </router-link>
    </div>

    <!-- Featured products -->
    <div class="section-title">
      <h2>Featured products</h2>
      <router-link to="/products">See all →</router-link>
    </div>
    <div class="product-grid">
      <ProductCard v-for="p in featured" :key="p.id" :product="p" />
    </div>

    <!-- Why us -->
    <section class="why">
      <div class="why-item">
        <el-icon :size="26"><Present /></el-icon>
        <div>
          <strong>Sourced in China</strong>
          <p class="muted">Popular products bought directly from Chinese suppliers.</p>
        </div>
      </div>
      <div class="why-item">
        <el-icon :size="26"><Van /></el-icon>
        <div>
          <strong>Delivered in 10–15 days</strong>
          <p class="muted">Track your order from China to your doorstep.</p>
        </div>
      </div>
      <div class="why-item">
        <el-icon :size="26"><Wallet /></el-icon>
        <div>
          <strong>Pay your way</strong>
          <p class="muted">Cash on Delivery, eSewa or Khalti.</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import ProductCard from '../components/ProductCard.vue'
import { useProductStore } from '../stores/products'
import { categories } from '../data/products'

const productStore = useProductStore()

// Products marked "featured" (max 8). If none are featured, show the first 8.
const featured = computed(() => {
  const list = productStore.products.filter((p) => p.featured)
  return (list.length ? list : productStore.products).slice(0, 8)
})
</script>

<style scoped>
.banner {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 24px 20px;
  border-radius: 20px;
  background: linear-gradient(135deg, #fde3ec 0%, #fff6f9 55%, #f8efd9 100%);
  overflow: hidden;
}

.banner h1 {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 26px;
  line-height: 1.25;
  margin: 12px 0 8px;
}

.banner p {
  margin: 0 0 16px;
  color: var(--gn-muted);
  font-size: 14px;
}

.banner-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.delivery {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--gn-gold-dark);
}

.banner-img {
  display: none;
  width: 260px;
  border-radius: 18px;
}

.categories {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 4px;
  scrollbar-width: none;
}

.category {
  flex: 0 0 auto;
  min-width: 112px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 14px 12px;
  border-radius: 14px;
  border: 1px solid var(--gn-border);
  background: #fff;
  transition: border-color 0.2s;
}

.category:hover {
  border-color: var(--gn-pink);
}

.category-zh {
  font-size: 22px;
  color: var(--gn-gold);
  font-weight: 600;
}

.category-en {
  font-size: 13px;
}

.why {
  display: grid;
  gap: 12px;
  margin-top: 32px;
}

.why-item {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding: 16px;
  border-radius: 14px;
  background: var(--gn-pink-light);
  color: var(--gn-pink-dark);
}

.why-item strong {
  color: var(--gn-text);
}

.why-item p {
  margin: 4px 0 0;
  font-size: 13px;
}

@media (min-width: 768px) {
  .banner {
    padding: 40px;
    justify-content: space-between;
  }
  .banner h1 {
    font-size: 38px;
  }
  .banner-img {
    display: block;
  }
  .categories {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
  }
  .why {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
