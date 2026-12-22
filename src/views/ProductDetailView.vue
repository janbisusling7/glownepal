<!-- Product detail page: photos (tap a thumbnail to switch), price, delivery estimate, quantity, Add to Cart / Buy Now,
     and tabs for description, how to use and ingredients. -->
<template>
  <div class="page">
    <el-empty v-if="!product" description="Sorry, this product was not found.">
      <el-button type="primary" @click="$router.push('/products')">Back to shop</el-button>
    </el-empty>

    <template v-else>
      <el-breadcrumb separator="/" class="crumbs">
        <el-breadcrumb-item :to="{ path: '/' }">Home</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/products', query: { category: product.category } }">
          {{ product.category }}
        </el-breadcrumb-item>
      </el-breadcrumb>

      <div class="layout">
        <!-- Photos -->
        <div class="photos">
          <img :src="images[activeImage] || images[0]" :alt="product.name" class="photo" @error="onImgError" />
          <div v-if="images.length > 1" class="thumbs">
            <img
              v-for="(img, i) in images"
              :key="img + i"
              :src="img"
              :alt="`Photo ${i + 1}`"
              :class="['thumb', { active: i === activeImage }]"
              @click="activeImage = i"
              @error="onImgError"
            />
          </div>
        </div>

        <!-- Info -->
        <div class="info">
          <div class="brand">{{ product.brand }}</div>
          <h1 class="name">{{ product.name }}</h1>
          <div v-if="product.nameZh" class="zh name-zh">{{ product.nameZh }}</div>

          <div class="rating">
            <el-rate :model-value="product.rating" disabled show-score text-color="#9c7a2e" />
            <span class="muted">{{ product.reviews }} reviews</span>
          </div>

          <div class="price-row">
            <span class="price big">{{ formatNPR(product.price) }}</span>
            <span v-if="product.oldPrice" class="old-price">{{ formatNPR(product.oldPrice) }}</span>
          </div>

          <div class="delivery-box">
            <div><el-icon><Van /></el-icon> Ships from China to Nepal</div>
            <div>
              Estimated delivery: <strong>{{ DELIVERY_DAYS_MIN }}–{{ DELIVERY_DAYS_MAX }} days</strong>
              <span class="muted">({{ deliveryWindow() }})</span>
            </div>
            <div class="muted">Free delivery on orders over {{ formatNPR(FREE_DELIVERY_OVER) }}</div>
          </div>

          <div class="qty-row">
            <span>Quantity</span>
            <el-input-number v-model="qty" :min="1" :max="maxQty" :disabled="product.stock <= 0" />
            <span class="muted stock">
              {{ product.stock > 0 ? `${product.stock} in stock` : 'Out of stock' }}
            </span>
          </div>

          <div class="buy-bar">
            <el-button class="btn-gold" size="large" plain :disabled="product.stock <= 0" @click="addToCart">
              <el-icon><ShoppingCart /></el-icon>&nbsp;Add to Cart
            </el-button>
            <el-button type="primary" size="large" :disabled="product.stock <= 0" @click="buyNow">
              Buy Now
            </el-button>
          </div>
        </div>
      </div>

      <el-tabs v-model="tab" class="tabs">
        <el-tab-pane label="Description" name="description">
          <p>{{ product.description }}</p>
        </el-tab-pane>
        <el-tab-pane label="How to use" name="howToUse">
          <p>{{ product.howToUse }}</p>
        </el-tab-pane>
        <el-tab-pane label="Ingredients" name="ingredients">
          <p>{{ product.ingredients }}</p>
        </el-tab-pane>
      </el-tabs>

      <template v-if="related.length">
        <div class="section-title"><h2>You may also like</h2></div>
        <div class="product-grid">
          <ProductCard v-for="p in related" :key="p.id" :product="p" />
        </div>
      </template>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import ProductCard from '../components/ProductCard.vue'
import { useProductStore } from '../stores/products'
import { useCartStore } from '../stores/cart'
import {
  formatNPR,
  deliveryWindow,
  DELIVERY_DAYS_MIN,
  DELIVERY_DAYS_MAX,
  FREE_DELIVERY_OVER
} from '../utils/format'

const route = useRoute()
const router = useRouter()
const productStore = useProductStore()
const cart = useCartStore()

const qty = ref(1)
const tab = ref('description')
const activeImage = ref(0) // which photo is shown large
const placeholder = '/images/placeholder.svg'

const product = computed(() => productStore.getById(route.params.id))
const images = computed(() => (product.value?.images?.length ? product.value.images : [placeholder]))
const maxQty = computed(() => Math.max(1, Math.min(product.value?.stock || 1, 99)))

const related = computed(() =>
  productStore.products
    .filter((p) => p.category === product.value?.category && p.id !== product.value?.id)
    .slice(0, 4)
)

// Reset quantity and tab when you open a different product from "You may also like"
watch(
  () => route.params.id,
  () => {
    qty.value = 1
    tab.value = 'description'
    activeImage.value = 0
  }
)

function addToCart() {
  cart.addItem(product.value.id, qty.value)
  ElMessage.success(`Added ${qty.value} × ${product.value.name} to cart`)
}

function buyNow() {
  cart.addItem(product.value.id, qty.value)
  router.push('/checkout')
}

function onImgError(event) {
  if (!event.target.src.endsWith(placeholder)) event.target.src = placeholder
}
</script>

<style scoped>
.crumbs {
  margin-bottom: 14px;
}

.layout {
  display: grid;
  gap: 20px;
}

.photo {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: 16px;
  background: var(--gn-pink-light);
}

.thumbs {
  display: flex;
  gap: 8px;
  margin-top: 10px;
}

.thumb {
  width: 64px;
  height: 64px;
  object-fit: cover;
  border-radius: 10px;
  border: 2px solid transparent;
  cursor: pointer;
}

.thumb.active {
  border-color: var(--gn-pink);
}

.brand {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--gn-gold-dark);
}

.name {
  font-size: 22px;
  margin: 4px 0;
  line-height: 1.3;
}

.name-zh {
  font-size: 15px;
}

.rating {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 8px 0;
  font-size: 13px;
}

.price-row {
  margin: 8px 0 14px;
}

.price.big {
  font-size: 26px;
}

.delivery-box {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 14px;
  border-radius: 12px;
  background: var(--gn-gold-light);
  font-size: 14px;
}

.delivery-box .el-icon {
  vertical-align: -2px;
}

.qty-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 18px 0;
  flex-wrap: wrap;
}

.stock {
  font-size: 13px;
}

/* On phones the buttons stick to the bottom of the screen */
.buy-bar {
  position: sticky;
  bottom: 0;
  z-index: 5;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  padding: 10px 0;
  background: #fff;
}

.buy-bar .el-button {
  margin: 0;
}

.tabs {
  margin-top: 24px;
}

.tabs p {
  line-height: 1.7;
  margin: 4px 0;
}

@media (min-width: 768px) {
  .layout {
    grid-template-columns: 1fr 1fr;
    gap: 36px;
  }
  .name {
    font-size: 28px;
  }
  .buy-bar {
    position: static;
  }
}
</style>
