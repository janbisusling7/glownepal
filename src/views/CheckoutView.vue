<!-- Checkout page: name, phone, Nepal address (province → city), payment method
     (Cash on Delivery, eSewa or Khalti), then "Place order". eSewa/Khalti are simulated test payments. -->
<template>
  <div class="page">
    <h1 class="page-title">Checkout</h1>

    <el-empty v-if="cart.lines.length === 0" description="Your cart is empty">
      <el-button type="primary" @click="$router.push('/products')">Start shopping</el-button>
    </el-empty>

    <div v-else class="layout">
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top" class="soft-card form">
        <h3><el-icon><Location /></el-icon> Delivery details</h3>

        <el-form-item label="Full name" prop="fullName">
          <el-input v-model="form.fullName" autocomplete="name" />
        </el-form-item>

        <el-form-item label="Mobile number (receiver)" prop="phone">
          <el-input v-model="form.phone" placeholder="98XXXXXXXX" maxlength="10" inputmode="numeric">
            <template #prepend>+977</template>
          </el-input>
        </el-form-item>

        <div class="two-cols">
          <el-form-item label="Province" prop="province">
            <el-select v-model="form.province" placeholder="Select province" @change="form.city = ''">
              <el-option v-for="p in provinces" :key="p.name" :label="p.name" :value="p.name" />
            </el-select>
          </el-form-item>

          <el-form-item label="City" prop="city">
            <el-select
              v-model="form.city"
              placeholder="Select or type city"
              filterable
              allow-create
              default-first-option
              :disabled="!form.province"
            >
              <el-option v-for="c in cities" :key="c" :label="c" :value="c" />
            </el-select>
          </el-form-item>
        </div>

        <el-form-item label="Street address / Tole, ward no." prop="address">
          <el-input v-model="form.address" placeholder="e.g. Baneshwor-10, near Shankhamul Chowk" />
        </el-form-item>

        <el-form-item label="Landmark (optional)">
          <el-input v-model="form.landmark" placeholder="e.g. opposite the school gate" />
        </el-form-item>

        <h3><el-icon><Wallet /></el-icon> Payment method</h3>
        <el-form-item prop="paymentMethod">
          <el-radio-group v-model="form.paymentMethod" class="payments">
            <el-radio value="cod" border>
              <strong>Cash on Delivery</strong>
              <span class="muted pay-note">Pay when your parcel arrives</span>
            </el-radio>
            <el-radio value="esewa" border>
              <strong class="esewa">eSewa</strong>
              <span class="muted pay-note">Digital wallet (test mode)</span>
            </el-radio>
            <el-radio value="khalti" border>
              <strong class="khalti">Khalti</strong>
              <span class="muted pay-note">Digital wallet (test mode)</span>
            </el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item label="Note for us (optional)">
          <el-input v-model="form.note" type="textarea" :rows="2" />
        </el-form-item>
      </el-form>

      <!-- Summary -->
      <div class="summary soft-card">
        <h3>Your order</h3>
        <div v-for="line in cart.lines" :key="line.productId" class="sum-line">
          <span>{{ line.qty }} × {{ line.product.name }}</span>
          <span>{{ formatNPR(line.lineTotal) }}</span>
        </div>
        <el-divider />
        <div class="row"><span>Subtotal</span><span>{{ formatNPR(cart.subtotal) }}</span></div>
        <div class="row">
          <span>Delivery</span>
          <span>{{ cart.deliveryFee === 0 ? 'Free' : formatNPR(cart.deliveryFee) }}</span>
        </div>
        <div class="row total"><span>Total</span><span class="price">{{ formatNPR(cart.total) }}</span></div>
        <p class="muted eta"><el-icon><Van /></el-icon> Arrives {{ deliveryWindow() }} (10–15 days from China)</p>
        <el-button type="primary" size="large" class="full" :loading="placing" @click="placeOrder">
          Place order · {{ formatNPR(cart.total) }}
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useCartStore } from '../stores/cart'
import { useAuthStore } from '../stores/auth'
import { useOrderStore, PAYMENT_METHODS } from '../stores/orders'
import { useProductStore } from '../stores/products'
import { provinces, NEPAL_PHONE_REGEX } from '../data/nepal'
import { formatNPR, deliveryWindow } from '../utils/format'

const router = useRouter()
const cart = useCartStore()
const auth = useAuthStore()
const orderStore = useOrderStore()
const productStore = useProductStore()

const formRef = ref()
const placing = ref(false)

// Fill in name and phone from the logged-in account
const form = reactive({
  fullName: auth.currentUser?.name || '',
  phone: auth.currentUser?.phone || '',
  province: '',
  city: '',
  address: '',
  landmark: '',
  paymentMethod: 'cod',
  note: ''
})

const cities = computed(() => provinces.find((p) => p.name === form.province)?.cities || [])

const rules = {
  fullName: [{ required: true, message: 'Please enter the receiver’s name', trigger: 'blur' }],
  phone: [
    { required: true, message: 'Please enter a mobile number', trigger: 'blur' },
    { pattern: NEPAL_PHONE_REGEX, message: 'Enter a 10-digit Nepali mobile number (e.g. 98XXXXXXXX)', trigger: 'blur' }
  ],
  province: [{ required: true, message: 'Please choose a province', trigger: 'change' }],
  city: [{ required: true, message: 'Please choose or type a city', trigger: 'change' }],
  address: [{ required: true, message: 'Please enter the street address', trigger: 'blur' }],
  paymentMethod: [{ required: true, message: 'Please choose how to pay', trigger: 'change' }]
}

// eSewa and Khalti are simulated: a real shop needs a merchant account and a server.
async function confirmTestPayment() {
  const wallet = PAYMENT_METHODS[form.paymentMethod]
  try {
    await ElMessageBox.confirm(
      `In the real app you would now be sent to ${wallet} to pay ${formatNPR(cart.total)}. ` +
        'This demo will simulate a successful payment.',
      `${wallet} test payment`,
      { confirmButtonText: 'Simulate payment', cancelButtonText: 'Cancel', type: 'info' }
    )
    return true
  } catch {
    return false // customer pressed Cancel
  }
}

async function placeOrder() {
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) {
    ElMessage.warning('Please fill in the highlighted fields')
    return
  }

  if (form.paymentMethod !== 'cod') {
    const paid = await confirmTestPayment()
    if (!paid) return
  }

  placing.value = true

  const order = orderStore.placeOrder({
    userId: auth.currentUser.id,
    customer: { name: form.fullName.trim(), phone: form.phone.trim() },
    address: {
      province: form.province,
      city: form.city,
      street: form.address.trim(),
      landmark: form.landmark.trim()
    },
    note: form.note.trim(),
    paymentMethod: form.paymentMethod,
    lines: cart.lines.map((line) => ({
      productId: line.productId,
      name: line.product.name,
      nameZh: line.product.nameZh,
      image: line.product.images?.[0] || '',
      price: line.product.price,
      qty: line.qty
    })),
    subtotal: cart.subtotal,
    deliveryFee: cart.deliveryFee,
    total: cart.total
  })

  // Take the sold items out of stock
  for (const line of cart.lines) {
    productStore.updateProduct(line.productId, { stock: Math.max(0, line.product.stock - line.qty) })
  }

  cart.clear()
  placing.value = false
  router.push({ path: '/orders', query: { placed: order.id } })
}
</script>

<style scoped>
.layout {
  display: grid;
  gap: 18px;
}

.form h3,
.summary h3 {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 4px 0 14px;
}

.form h3:not(:first-child) {
  margin-top: 22px;
}

.two-cols {
  display: grid;
  gap: 0 12px;
}

.form :deep(.el-select) {
  width: 100%;
}

.payments {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 10px;
  width: 100%;
}

.payments :deep(.el-radio) {
  height: auto;
  margin: 0;
  padding: 12px 14px;
  width: 100%;
}

.payments :deep(.el-radio__label) {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.pay-note {
  font-size: 12px;
  font-weight: 400;
}

.esewa {
  color: #41a124;
}

.khalti {
  color: #5c2d91;
}

.sum-line {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 13px;
  margin: 6px 0;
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
    grid-template-columns: 1fr 360px;
    align-items: start;
  }
  .two-cols {
    grid-template-columns: 1fr 1fr;
  }
  .summary {
    position: sticky;
    top: 76px;
  }
}
</style>
