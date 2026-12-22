<!-- Admin page (admins only): quick numbers on top, then two tabs:
     "Products" (add / edit / delete) and "Orders" (see all orders and change their status). -->
<template>
  <div class="page">
    <h1 class="page-title">Admin dashboard</h1>

    <div class="stats">
      <div class="stat soft-card">
        <span class="muted">Products</span>
        <strong>{{ productStore.products.length }}</strong>
      </div>
      <div class="stat soft-card">
        <span class="muted">Orders</span>
        <strong>{{ orderStore.orders.length }}</strong>
      </div>
      <div class="stat soft-card">
        <span class="muted">In progress</span>
        <strong>{{ inProgress }}</strong>
      </div>
      <div class="stat soft-card">
        <span class="muted">Order value</span>
        <strong>{{ formatNPR(orderValue) }}</strong>
      </div>
    </div>

    <el-tabs v-model="tab">
      <el-tab-pane label="Products" name="products">
        <AdminProducts />
      </el-tab-pane>
      <el-tab-pane :label="`Orders (${orderStore.orders.length})`" name="orders">
        <AdminOrders />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import AdminProducts from '../components/AdminProducts.vue'
import AdminOrders from '../components/AdminOrders.vue'
import { useProductStore } from '../stores/products'
import { useOrderStore } from '../stores/orders'
import { formatNPR } from '../utils/format'

const productStore = useProductStore()
const orderStore = useOrderStore()
const tab = ref('products')

const inProgress = computed(() => orderStore.orders.filter((o) => o.status !== 'Delivered').length)
const orderValue = computed(() => orderStore.orders.reduce((sum, o) => sum + o.total, 0))
</script>

<style scoped>
.stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-bottom: 16px;
}

.stat {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 14px;
}

.stat strong {
  font-size: 20px;
  color: var(--gn-pink-dark);
}

@media (min-width: 768px) {
  .stats {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>
