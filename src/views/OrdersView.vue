<!-- "My Orders" page: each order shows its progress
     (Placed → Shipped from China → Arrived in Nepal → Delivered), items, address and payment. -->
<template>
  <div class="page">
    <h1 class="page-title">My orders</h1>

    <el-alert
      v-if="placedId"
      type="success"
      show-icon
      :closable="false"
      class="placed"
      :title="`Thank you! Order ${placedId} has been placed.`"
      description="We will ship it from China soon. Expected delivery in 10–15 days."
    />

    <el-empty v-if="myOrders.length === 0" description="You have no orders yet">
      <el-button type="primary" @click="$router.push('/products')">Start shopping</el-button>
    </el-empty>

    <div class="orders">
      <div
        v-for="order in myOrders"
        :key="order.id"
        :class="['soft-card', 'order', { highlight: order.id === placedId }]"
      >
        <div class="order-head">
          <div>
            <div class="order-id">Order {{ order.id }}</div>
            <div class="muted small">{{ formatDateTime(order.createdAt) }}</div>
          </div>
          <el-tag :type="statusTagType(order.status)" effect="light" round>{{ order.status }}</el-tag>
        </div>

        <el-steps
          :active="stepIndex(order.status)"
          finish-status="success"
          :direction="isMobile ? 'vertical' : 'horizontal'"
          align-center
          class="steps"
        >
          <el-step v-for="s in ORDER_STATUSES" :key="s" :title="s" :description="whenReached(order, s)" />
        </el-steps>

        <div class="eta">
          <el-icon><Van /></el-icon>
          <span v-if="order.status === 'Delivered'">Delivered. Enjoy your products!</span>
          <span v-else>
            Estimated delivery: <strong>{{ shortDate(order.estimatedFrom) }} – {{ shortDate(order.estimatedTo) }}</strong>
          </span>
        </div>

        <el-collapse>
          <el-collapse-item :title="`${itemCount(order)} items · ${formatNPR(order.total)}`">
            <div v-for="line in order.lines" :key="line.productId" class="line">
              <img :src="line.image || '/images/placeholder.svg'" :alt="line.name" />
              <div class="line-name">
                {{ line.name }}
                <div class="zh">{{ line.nameZh }}</div>
              </div>
              <div class="line-price">{{ line.qty }} × {{ formatNPR(line.price) }}</div>
            </div>
            <div class="details">
              <div><strong>Deliver to:</strong> {{ order.customer.name }}, {{ order.customer.phone }}</div>
              <div>
                {{ order.address.street }}, {{ order.address.city }}, {{ order.address.province }} Province
                <span v-if="order.address.landmark"> (near {{ order.address.landmark }})</span>
              </div>
              <div>
                <strong>Payment:</strong> {{ PAYMENT_METHODS[order.paymentMethod] }} · {{ order.paymentStatus }}
              </div>
              <div>
                Subtotal {{ formatNPR(order.subtotal) }} + delivery
                {{ order.deliveryFee ? formatNPR(order.deliveryFee) : 'free' }} =
                <strong>{{ formatNPR(order.total) }}</strong>
              </div>
            </div>
          </el-collapse-item>
        </el-collapse>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useOrderStore, ORDER_STATUSES, PAYMENT_METHODS } from '../stores/orders'
import { useAuthStore } from '../stores/auth'
import { formatNPR, formatDateTime } from '../utils/format'

const route = useRoute()
const orderStore = useOrderStore()
const auth = useAuthStore()

const placedId = computed(() => route.query.placed || '')
const myOrders = computed(() => orderStore.ordersForUser(auth.currentUser?.id))

// Show the progress steps vertically on narrow phone screens
const isMobile = ref(window.innerWidth < 640)
const onResize = () => (isMobile.value = window.innerWidth < 640)
onMounted(() => window.addEventListener('resize', onResize))
onUnmounted(() => window.removeEventListener('resize', onResize))

// el-steps: steps before "active" are green ticks; when delivered, all 4 are ticks
function stepIndex(status) {
  const index = ORDER_STATUSES.indexOf(status)
  return status === 'Delivered' ? ORDER_STATUSES.length : index
}

function whenReached(order, status) {
  const entry = order.history?.find((h) => h.status === status)
  return entry ? shortDate(entry.at) : ''
}

function shortDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}

function itemCount(order) {
  return order.lines.reduce((sum, l) => sum + l.qty, 0)
}

function statusTagType(status) {
  return { Placed: 'info', 'Shipped from China': 'warning', 'Arrived in Nepal': 'primary', Delivered: 'success' }[status]
}
</script>

<style scoped>
.placed {
  margin-bottom: 16px;
}

.orders {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.order.highlight {
  border-color: var(--gn-pink);
}

.order-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}

.order-id {
  font-weight: 700;
}

.small {
  font-size: 12px;
}

.steps {
  margin: 18px 0 8px;
}

.eta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--gn-gold-light);
  margin-bottom: 6px;
}

.line {
  display: grid;
  grid-template-columns: 48px 1fr auto;
  gap: 10px;
  align-items: center;
  margin-bottom: 8px;
}

.line img {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  object-fit: cover;
}

.line-name {
  font-size: 13px;
  line-height: 1.3;
}

.line-price {
  font-size: 13px;
  white-space: nowrap;
}

.details {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;
  padding-top: 8px;
  border-top: 1px dashed var(--gn-border);
}
</style>
