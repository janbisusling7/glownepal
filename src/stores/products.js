// Product store: holds the product list for the whole app.
// Starts with the sample products and saves every change (from the admin page) in localStorage.
import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { sampleProducts } from '../data/products'
import { load, save } from '../utils/storage'

export const useProductStore = defineStore('products', () => {
  const products = ref(load('gn_products', sampleProducts))

  // Save automatically whenever anything in the list changes
  watch(products, (value) => save('gn_products', value), { deep: true })

  function getById(id) {
    return products.value.find((p) => p.id === Number(id))
  }

  function addProduct(data) {
    const newId = Math.max(0, ...products.value.map((p) => p.id)) + 1
    products.value.push({ rating: 5, reviews: 0, ...data, id: newId })
  }

  function updateProduct(id, data) {
    const index = products.value.findIndex((p) => p.id === id)
    if (index !== -1) products.value[index] = { ...products.value[index], ...data, id }
  }

  function deleteProduct(id) {
    products.value = products.value.filter((p) => p.id !== id)
  }

  // Put the 16 sample products back (useful while testing)
  function resetToSample() {
    products.value = JSON.parse(JSON.stringify(sampleProducts))
  }

  return { products, getById, addProduct, updateProduct, deleteProduct, resetToSample }
})
