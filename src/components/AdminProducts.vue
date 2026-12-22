<!-- Admin "Products" tab: a table of all products with Edit / Delete,
     and a pop-up form (dialog) to add a new product or edit an existing one. -->
<template>
  <div>
    <div class="toolbar">
      <el-input v-model="search" placeholder="Search products" clearable class="search" />
      <el-button type="primary" @click="openAdd"><el-icon><Plus /></el-icon>&nbsp;Add product</el-button>
      <el-button @click="resetSample">Reset sample data</el-button>
    </div>

    <el-table :data="filtered" stripe style="width: 100%" empty-text="No products">
      <el-table-column label="Photo" width="70">
        <template #default="{ row }">
          <img :src="row.images?.[0] || '/images/placeholder.svg'" :alt="row.name" class="thumb" />
        </template>
      </el-table-column>
      <el-table-column label="Name" min-width="220">
        <template #default="{ row }">
          <div class="name">{{ row.name }}</div>
          <div class="zh">{{ row.nameZh }}</div>
        </template>
      </el-table-column>
      <el-table-column prop="category" label="Category" width="120" />
      <el-table-column label="Price" width="120">
        <template #default="{ row }">{{ formatNPR(row.price) }}</template>
      </el-table-column>
      <el-table-column label="Stock" width="80">
        <template #default="{ row }">
          <span :class="{ low: row.stock <= 5 }">{{ row.stock }}</span>
        </template>
      </el-table-column>
      <el-table-column label="Featured" width="90">
        <template #default="{ row }">
          <el-tag v-if="row.featured" type="warning" size="small">Yes</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="Actions" width="150" fixed="right">
        <template #default="{ row }">
          <el-button size="small" @click="openEdit(row)">Edit</el-button>
          <el-button size="small" type="danger" plain @click="remove(row)">Delete</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- Add / edit form -->
    <el-dialog v-model="dialogVisible" :title="editingId ? 'Edit product' : 'Add product'" width="min(640px, 94vw)">
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
        <el-form-item label="Name (English)" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>
        <div class="two-cols">
          <el-form-item label="Name (Chinese, optional)">
            <el-input v-model="form.nameZh" placeholder="e.g. 防晒霜" />
          </el-form-item>
          <el-form-item label="Brand">
            <el-input v-model="form.brand" />
          </el-form-item>
        </div>
        <div class="two-cols">
          <el-form-item label="Category" prop="category">
            <el-select v-model="form.category" placeholder="Choose">
              <el-option v-for="c in categories" :key="c.key" :label="`${c.key} ${c.zh}`" :value="c.key" />
            </el-select>
          </el-form-item>
          <el-form-item label="Stock" prop="stock">
            <el-input-number v-model="form.stock" :min="0" :max="9999" />
          </el-form-item>
        </div>
        <div class="two-cols">
          <el-form-item label="Price (NPR)" prop="price">
            <el-input-number v-model="form.price" :min="1" :step="50" />
          </el-form-item>
          <el-form-item label="Old price (NPR, optional, shows 'Sale')">
            <el-input-number v-model="form.oldPrice" :min="0" :step="50" />
          </el-form-item>
        </div>
        <el-form-item label="Photo URLs (one per line)">
          <el-input v-model="form.imagesText" type="textarea" :rows="2" placeholder="/images/p1.svg or https://…" />
        </el-form-item>
        <el-form-item label="Description" prop="description">
          <el-input v-model="form.description" type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item label="How to use">
          <el-input v-model="form.howToUse" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="Ingredients">
          <el-input v-model="form.ingredients" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="Show on home page (featured)">
          <el-switch v-model="form.featured" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">Cancel</el-button>
        <el-button type="primary" @click="saveProduct">Save</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useProductStore } from '../stores/products'
import { categories } from '../data/products'
import { formatNPR } from '../utils/format'

const productStore = useProductStore()

const search = ref('')
const dialogVisible = ref(false)
const editingId = ref(null) // null = adding a new product
const formRef = ref()

const emptyForm = () => ({
  name: '',
  nameZh: '',
  brand: '',
  category: '',
  price: 1000,
  oldPrice: 0,
  stock: 10,
  imagesText: '',
  description: '',
  howToUse: '',
  ingredients: '',
  featured: false
})
const form = ref(emptyForm())

const rules = {
  name: [{ required: true, message: 'Name is required', trigger: 'blur' }],
  category: [{ required: true, message: 'Choose a category', trigger: 'change' }],
  price: [{ required: true, message: 'Price is required', trigger: 'change' }],
  stock: [{ required: true, message: 'Stock is required', trigger: 'change' }],
  description: [{ required: true, message: 'Add a short description', trigger: 'blur' }]
}

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return productStore.products.filter(
    (p) => !q || `${p.name} ${p.nameZh || ''} ${p.category}`.toLowerCase().includes(q)
  )
})

function openAdd() {
  editingId.value = null
  form.value = emptyForm()
  dialogVisible.value = true
  formRef.value?.clearValidate()
}

function openEdit(product) {
  editingId.value = product.id
  form.value = {
    ...emptyForm(),
    ...product,
    oldPrice: product.oldPrice || 0,
    imagesText: (product.images || []).join('\n')
  }
  dialogVisible.value = true
  formRef.value?.clearValidate()
}

async function saveProduct() {
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  const { imagesText, ...rest } = form.value
  const images = imagesText
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)

  const data = {
    ...rest,
    oldPrice: rest.oldPrice > rest.price ? rest.oldPrice : undefined, // only a real discount shows "Sale"
    images: images.length ? images : ['/images/placeholder.svg']
  }

  if (editingId.value) {
    productStore.updateProduct(editingId.value, data)
    ElMessage.success('Product updated')
  } else {
    productStore.addProduct(data)
    ElMessage.success('Product added')
  }
  dialogVisible.value = false
}

async function remove(product) {
  try {
    await ElMessageBox.confirm(`Delete "${product.name}"? This cannot be undone.`, 'Delete product', {
      type: 'warning',
      confirmButtonText: 'Delete',
      cancelButtonText: 'Cancel'
    })
    productStore.deleteProduct(product.id)
    ElMessage.success('Product deleted')
  } catch {
    // cancelled
  }
}

async function resetSample() {
  try {
    await ElMessageBox.confirm(
      'Replace all products with the 16 original sample products? Your product changes will be lost.',
      'Reset sample data',
      { type: 'warning', confirmButtonText: 'Reset', cancelButtonText: 'Cancel' }
    )
    productStore.resetToSample()
    ElMessage.success('Sample products restored')
  } catch {
    // cancelled
  }
}
</script>

<style scoped>
.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 14px;
}

.toolbar .el-button {
  margin: 0;
}

.search {
  flex: 1 1 200px;
  max-width: 320px;
}

.thumb {
  width: 44px;
  height: 44px;
  border-radius: 8px;
  object-fit: cover;
}

.name {
  font-weight: 600;
  line-height: 1.3;
}

.low {
  color: var(--el-color-danger);
  font-weight: 700;
}

.two-cols {
  display: grid;
  gap: 0 12px;
}

.two-cols :deep(.el-select),
.two-cols :deep(.el-input-number) {
  width: 100%;
}

@media (min-width: 600px) {
  .two-cols {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
