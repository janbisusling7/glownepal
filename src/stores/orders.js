// Orders store: creates orders at checkout, lists them, and lets the admin change their status.
import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { load, save } from '../utils/storage'
import { DELIVERY_DAYS_MIN, DELIVERY_DAYS_MAX } from '../utils/format'

// The 4 steps an order goes through, in order
export const ORDER_STATUSES = ['Placed', 'Shipped from China', 'Arrived in Nepal', 'Delivered']

export const PAYMENT_METHODS = {
  cod: 'Cash on Delivery',
  esewa: 'eSewa',
  khalti: 'Khalti'
}

function addDays(days) {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return d.toISOString()
}

export const useOrderStore = defineStore('orders', () => {
  const orders = ref(load('gn_orders', []))
  watch(orders, (value) => save('gn_orders', value), { deep: true })

  // order = { userId, customer, address, paymentMethod, lines, subtotal, deliveryFee, total }
  function placeOrder(data) {
    const now = new Date().toISOString()
    const order = {
      id: 'GN' + Date.now().toString().slice(-8),
      createdAt: now,
      status: 'Placed',
      history: [{ status: 'Placed', at: now }],
      paymentStatus: data.paymentMethod === 'cod' ? 'Pay on delivery' : 'Paid (test)',
      estimatedFrom: addDays(DELIVERY_DAYS_MIN),
      estimatedTo: addDays(DELIVERY_DAYS_MAX),
      ...data
    }
    orders.value.unshift(order) // newest first
    return order
  }

  function ordersForUser(userId) {
    return orders.value.filter((o) => o.userId === userId)
  }

  function updateStatus(orderId, status) {
    const order = orders.value.find((o) => o.id === orderId)
    if (!order || order.status === status) return
    order.status = status
    order.history.push({ status, at: new Date().toISOString() })
    // Cash on Delivery is paid when the parcel arrives
    if (status === 'Delivered' && order.paymentMethod === 'cod') order.paymentStatus = 'Paid (cash)'
  }

  return { orders, placeOrder, ordersForUser, updateStatus }
})
