<!-- Product list page: search bar, category chips, sort menu and the product grid.
     The filters are also saved in the URL (e.g. /products?category=Makeup) so links work. -->
<template>
  <div class="page">
    <h1 class="page-title">Shop</h1>

    <el-input
      v-model="search"
      size="large"
      clearable
      placeholder="Search sunscreen, lipstick, 面膜…"
      :prefix-icon="Search"
    />

    <div class="chips">
      <button :class="['chip', { active: category === '' }]" @click="category = ''">All</button>
      <button
        v-for="c in categories"
        :key="c.key"
        :class="['chip', { active: category === c.key }]"
        @click="category = c.key"
      >
        {{ c.key }}
      </button>
    </div>

    <div class="toolbar">
      <span class="muted">{{ filtered.length }} products</span>
      <el-select v-model="sort" style="width: 190px">
        <el-option label="Recommended" value="" />
        <el-option label="Price: low to high" value="price-asc" />
        <el-option label="Price: high to low" value="price-desc" />
        <el-option label="Top rated" value="rating" />
      </el-select>
    </div>

    <div v-if="filtered.length" class="product-grid">
      <ProductCard v-for="p in filtered" :key="p.id" :product="p" />
    </div>
    <el-empty v-else description="No products found. Try another search.">
      <el-button type="primary" @click="clearFilters">Clear filters</el-button>
    </el-empty>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Search } from '@element-plus/icons-vue'
import ProductCard from '../components/ProductCard.vue'
import { useProductStore } from '../stores/products'
import { categories } from '../data/products'

const route = useRoute()
const router = useRouter()
const productStore = useProductStore()

// Read the starting filters from the URL
const search = ref(route.query.q || '')
const category = ref(route.query.category || '')
const sort = ref(route.query.sort || '')

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  let list = productStore.products.filter((p) => {
    const matchesCategory = !category.value || p.category === category.value
    const text = `${p.name} ${p.nameZh || ''} ${p.brand || ''} ${p.category}`.toLowerCase()
    const matchesSearch = !q || text.includes(q)
    return matchesCategory && matchesSearch
  })

  list = [...list] // copy before sorting so we don't change the store's order
  if (sort.value === 'price-asc') list.sort((a, b) => a.price - b.price)
  if (sort.value === 'price-desc') list.sort((a, b) => b.price - a.price)
  if (sort.value === 'rating') list.sort((a, b) => b.rating - a.rating)
  return list
})

// When a filter changes, update the URL
watch([search, category, sort], () => {
  const query = {}
  if (search.value) query.q = search.value
  if (category.value) query.category = category.value
  if (sort.value) query.sort = sort.value
  router.replace({ query })
})

// When the URL changes (e.g. a category link in the menu), update the filters
watch(
  () => route.query,
  (query) => {
    search.value = query.q || ''
    category.value = query.category || ''
    sort.value = query.sort || ''
  }
)

function clearFilters() {
  search.value = ''
  category.value = ''
  sort.value = ''
}
</script>

<style scoped>
.chips {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  margin: 14px 0 10px;
  padding-bottom: 4px;
  scrollbar-width: none;
}

.chip {
  flex: 0 0 auto;
  border: 1px solid var(--gn-border);
  background: #fff;
  color: var(--gn-text);
  border-radius: 999px;
  padding: 7px 14px;
  font-size: 13px;
  cursor: pointer;
}

.chip.active {
  background: var(--gn-pink);
  border-color: var(--gn-pink);
  color: #fff;
}

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
  font-size: 14px;
}
</style>
