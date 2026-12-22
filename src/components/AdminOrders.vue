<!-- Admin "Orders" tab: every customer's order in a table. Change the status with the dropdown;
     click the arrow on the left of a row to see the items and the address. -->
<template>
  <div>
    <div class="toolbar">
      <el-select v-model="statusFilter" placeholder="All statuses" clearable style="width: 200px">
        <el-option v-for="s in ORDER_STATUSES" :key="s" :label="s" :value="s" />
      </el-select>
    </div>

    <el-table :data="filtered" stripe style="width: 100%" empty-text="No orders yet">
      <el-table-column type="expand">
        <template #default="{ row }">
          <div class="expand">
            <div v-for="line in row.lines" :key="line.productId">
              {{ line.qty }} × {{ line.name }} <span class="zh">{{ line.nameZh }}</span>
              — {{ formatNPR(line.price * line.qty) }}
            </div>
            <p>
              <strong>Address:</strong> {{ row.address.street }}, {{ row.address.city }},
              {{ row.address.province }} Province
              <span v-if="row.address.landmark">(near {{ row.address.landmark }})</span>
            </p>
            <p v-if="row.note"><strong>Customer note:</strong> {{ row.note }}</p>
            <p class="muted">
              Status history:
              <span v-for="h in row.history" :key="h.status + h.at">{{ h.status }} ({{ formatDateTime(h.at) }}) · </span>
            </p>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="id" label="Order" width="120" />
      <el-table-column label="Date" width="150">
        <template #default="{ row }">{{ formatDateTime(row.createdAt) }}</template>
      </el-table-column>
      <el-table-column label="Customer" min-width="160">
        <template #default="{ row }">
          <div>{{ row.customer.name }}</div>
          <div class="muted">{{ row.customer.phone }}</div>
        </template>
      </el-table-column>
      <el-table-column label="City" width="120">
        <template #default="{ row }">{{ row.address.city }}</template>
      </el-table-column>
      <el-table-column label="Total" width="120">
        <template #default="{ row }">{{ formatNPR(row.total) }}</template>
      </el-table-column>
      <el-table-column label="Payment" width="150">
        <template #default="{ row }">
          <div>{{ PAYMENT_METHODS[row.paymentMethod] }}</div>
          <div class="muted">{{ row.paymentStatus }}</div>
        </template>
      </el-table-column>
      <el-table-column label="Status" width="200" fixed="right">
        <template #default="{ row }">
          <el-select :model-value="row.status" size="small" @change="(value) => changeStatus(row, value)">
            <el-option v-for="s in ORDER_STATUSES" :key="s" :label="s" :value="s" />
          </el-select>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { useOrderStore, ORDER_STATUSES, PAYMENT_METHODS } from '../stores/orders'
import { formatNPR, formatDateTime } from '../utils/format'

const orderStore = useOrderStore()
const statusFilter = ref('')

const filtered = computed(() =>
  orderStore.orders.filter((o) => !statusFilter.value || o.status === statusFilter.value)
)

function changeStatus(order, status) {
  orderStore.updateStatus(order.id, status)
  ElMessage.success(`Order ${order.id} is now "${status}"`)
}
</script>

<style scoped>
.toolbar {
  margin-bottom: 14px;
}

.expand {
  padding: 4px 20px;
  font-size: 13px;
  line-height: 1.7;
}

.expand p {
  margin: 6px 0 0;
}
</style>
