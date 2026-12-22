// Cart store: remembers which products (and how many) are in the cart,
// and works out the subtotal, delivery fee and total. Saved in localStorage.
import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { useProductStore } from './products'
import { load, save } from '../utils/storage'
import { deliveryFee as calcDeliveryFee } from '../utils/format'

export const useCartStore = defineStore('cart', () => {
  const productStore = useProductStore()

  // We only store product id + quantity, e.g. [{ productId: 1, qty: 2 }]
  const items = ref(load('gn_cart', []))
  watch(items, (value) => save('gn_cart', value), { deep: true })

  // Join each cart line with its full product info (skips products the admin deleted)
  const lines = computed(() =>
    items.value
      .map((item) => {
        const product = productStore.getById(item.productId)
        return product ? { ...item, product, lineTotal: product.price * item.qty } : null
      })
      .filter(Boolean)
  )

  const count = computed(() => lines.value.reduce((sum, line) => sum + line.qty, 0))
  const subtotal = computed(() => lines.value.reduce((sum, line) => sum + line.lineTotal, 0))
  const deliveryFee = computed(() => calcDeliveryFee(subtotal.value))
  const total = computed(() => subtotal.value + deliveryFee.value)

  function maxFor(productId) {
    const product = productStore.getById(productId)
    return Math.max(0, Math.min(product?.stock ?? 0, 99))
  }

  function addItem(productId, qty = 1) {
    const existing = items.value.find((i) => i.productId === productId)
    if (existing) {
      existing.qty = Math.min(existing.qty + qty, maxFor(productId))
    } else {
      items.value.push({ productId, qty: Math.min(qty, maxFor(productId)) })
    }
  }

  function setQty(productId, qty) {
    const item = items.value.find((i) => i.productId === productId)
    if (item) item.qty = Math.max(1, Math.min(qty, maxFor(productId)))
  }

  function removeItem(productId) {
    items.value = items.value.filter((i) => i.productId !== productId)
  }

  function clear() {
    items.value = []
  }

  return { items, lines, count, subtotal, deliveryFee, total, addItem, setQty, removeItem, clear }
})
