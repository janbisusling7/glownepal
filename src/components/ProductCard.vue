<!-- One product tile (photo, name, Chinese name, rating, price, add button).
     Used on the home page, the product list and "You may also like". -->
<template>
  <div class="card" @click="openDetail">
    <div class="img-wrap">
      <img :src="product.images?.[0] || placeholder" :alt="product.name" loading="lazy" @error="onImgError" />
      <span v-if="product.oldPrice" class="sale">Sale</span>
    </div>

    <div class="info">
      <div class="brand">{{ product.brand }}</div>
      <h3 class="name">{{ product.name }}</h3>
      <div v-if="product.nameZh" class="zh">{{ product.nameZh }}</div>

      <div class="rating">
        <el-rate :model-value="product.rating" disabled size="small" />
        <span class="muted">{{ product.rating }} ({{ product.reviews }})</span>
      </div>

      <div class="bottom">
        <div>
          <span class="price">{{ formatNPR(product.price) }}</span>
          <span v-if="product.oldPrice" class="old-price">{{ formatNPR(product.oldPrice) }}</span>
        </div>
        <el-button
          type="primary"
          circle
          size="small"
          :disabled="product.stock <= 0"
          aria-label="Add to cart"
          @click.stop="addToCart"
        >
          <el-icon><Plus /></el-icon>
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useCartStore } from '../stores/cart'
import { formatNPR } from '../utils/format'

const props = defineProps({
  product: { type: Object, required: true }
})

const router = useRouter()
const cart = useCartStore()
const placeholder = '/images/placeholder.svg'

function openDetail() {
  router.push(`/products/${props.product.id}`)
}

function addToCart() {
  cart.addItem(props.product.id, 1)
  ElMessage.success('Added to cart')
}

function onImgError(event) {
  if (!event.target.src.endsWith(placeholder)) event.target.src = placeholder
}
</script>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--gn-border);
  border-radius: 14px;
  overflow: hidden;
  background: #fff;
  cursor: pointer;
  transition: box-shadow 0.2s, transform 0.2s;
}

.card:hover {
  box-shadow: 0 6px 20px rgba(232, 98, 143, 0.12);
  transform: translateY(-2px);
}

.img-wrap {
  position: relative;
  aspect-ratio: 1 / 1;
  background: var(--gn-pink-light);
}

.img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.sale {
  position: absolute;
  top: 8px;
  left: 8px;
  background: var(--gn-gold);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
}

.info {
  padding: 10px 12px 12px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
}

.brand {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--gn-gold-dark);
}

.name {
  font-size: 14px;
  font-weight: 600;
  margin: 2px 0 0;
  line-height: 1.35;
  /* show at most 2 lines */
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.zh {
  font-size: 12px;
}

.rating {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
}

.rating :deep(.el-rate) {
  height: 18px;
}

.bottom {
  margin-top: auto;
  padding-top: 6px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.bottom .price {
  font-size: 15px;
}

@media (max-width: 400px) {
  .old-price {
    display: none;
  }
}
</style>
