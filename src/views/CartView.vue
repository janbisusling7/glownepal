<!-- Cart page: change quantities, remove items, and see subtotal + delivery fee + total. -->
<template>
  <div class="page">
    <h1 class="page-title">Your cart</h1>

    <el-empty v-if="cart.lines.length === 0" description="Your cart is empty">
      <el-button type="primary" @click="$router.push('/products')">Start shopping</el-button>
    </el-empty>

    <div v-else class="layout">
      <!-- Items -->
      <div class="items">
        <div v-for="line in cart.lines" :key="line.productId" class="line soft-card">
          <router-link :to="`/products/${line.productId}`">
            <img :src="line.product.images?.[0] || '/images/placeholder.svg'" :alt="line.product.name" class="thumb" />
          </router-link>

          <div class="line-info">
            <router-link :to="`/products/${line.productId}`" class="line-name">{{ line.product.name }}</router-link>
            <div class="zh">{{ line.product.nameZh }}</div>
            <div class="price">{{ formatNPR(line.product.price) }}</div>

            <div class="line-actions">
              <el-input-number
                :model-value="line.qty"
                :min="1"
                :max="Math.max(1, Math.min(line.product.stock, 99))"
                size="small"
                @change="(value) => cart.setQty(line.productId, value)"
              />
              <el-button text type="danger" aria-label="Remove item" @click="remove(line)">
                <el-icon><Delete /></el-icon>
              </el-button>
            </div>
          </div>

          <div class="line-total">{{ formatNPR(line.lineTotal) }}</div>
        </div>

        <el-button text @click="$router.push('/products')">← Continue shopping</el-button>
      </div>

      <!-- Summary -->
      <div class="summary soft-card">
        <h3>Order summary</h3>
        <div class="row"><span>Subtotal ({{ cart.count }} items)</span><span>{{ formatNPR(cart.subtotal) }}</span></div>
        <div class="row">
          <span>Delivery (China → Nepal)</span>
          <span>{{ cart.deliveryFee === 0 ? 'Free' : formatNPR(cart.deliveryFee) }}</span>
        </div>
        <p v-if="amountForFree > 0" class="hint">
          Add {{ formatNPR(amountForFree) }} more for free delivery.
        </p>
        <el-divider />
        <div class="row total"><span>Total</span><span class="price">{{ formatNPR(cart.total) }}</span></div>
        <p class="muted eta"><el-icon><Van /></el-icon> Estimated delivery {{ deliveryWindow() }} (10–15 days)</p>
        <el-button type="primary" size="large" class="full" @click="$router.push('/checkout')">
          Proceed to checkout
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { ElMessage } from 'element-plus'
import { useCartStore } from '../stores/cart'
import { formatNPR, deliveryWindow, FREE_DELIVERY_OVER } from '../utils/format'

const cart = useCartStore()

const amountForFree = computed(() => Math.max(0, FREE_DELIVERY_OVER - cart.subtotal))

function remove(line) {
  cart.removeItem(line.productId)
  ElMessage.info(`Removed ${line.product.name}`)
}
</script>

<style scoped>
.layout {
  display: grid;
  gap: 18px;
}

.items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.line {
  display: grid;
  grid-template-columns: 76px 1fr;
  gap: 12px;
  padding: 12px;
}

.thumb {
  width: 76px;
  height: 76px;
  object-fit: cover;
  border-radius: 10px;
  background: var(--gn-pink-light);
}

.line-name {
  font-weight: 600;
  font-size: 14px;
  line-height: 1.35;
}

.line-info .price {
  margin-top: 4px;
  font-size: 14px;
}

.line-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
}

.line-total {
  grid-column: 2;
  font-weight: 700;
  text-align: right;
}

.summary h3 {
  margin: 0 0 12px;
}

.row {
  display: flex;
  justify-content: space-between;
  margin: 8px 0;
  font-size: 14px;
}

.row.total {
  font-size: 18px;
  font-weight: 700;
}

.hint {
  margin: 4px 0 0;
  font-size: 13px;
  color: var(--gn-gold-dark);
}

.eta {
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.full {
  width: 100%;
}

@media (min-width: 768px) {
  .layout {
    grid-template-columns: 1fr 340px;
    align-items: start;
  }
  .line {
    grid-template-columns: 90px 1fr auto;
  }
  .thumb {
    width: 90px;
    height: 90px;
  }
  .line-total {
    grid-column: auto;
  }
  .summary {
    position: sticky;
    top: 76px;
  }
}
</style>
