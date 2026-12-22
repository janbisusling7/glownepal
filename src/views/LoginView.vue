<!-- Login page. After logging in you go back to the page you came from (e.g. checkout). -->
<template>
  <div class="page auth-page">
    <div class="soft-card auth-card">
      <h1 class="page-title">Welcome back</h1>
      <p class="muted">Log in to place orders and track deliveries.</p>

      <el-form ref="formRef" :model="form" :rules="rules" label-position="top" @submit.prevent="submit">
        <el-form-item label="Email" prop="email">
          <el-input v-model="form.email" type="email" autocomplete="email" size="large" />
        </el-form-item>
        <el-form-item label="Password" prop="password">
          <el-input v-model="form.password" type="password" show-password autocomplete="current-password" size="large" />
        </el-form-item>
        <el-alert v-if="error" :title="error" type="error" :closable="false" show-icon class="error" />
        <el-button type="primary" size="large" class="full" native-type="submit" :loading="loading">Log in</el-button>
      </el-form>

      <p class="switch">
        New to GlowNepal?
        <router-link :to="{ path: '/register', query: $route.query }">Create an account</router-link>
      </p>
      <p class="demo muted">Demo admin login: admin@glownepal.com / admin123</p>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '../stores/auth'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const formRef = ref()
const loading = ref(false)
const error = ref('')
const form = reactive({ email: '', password: '' })

const rules = {
  email: [
    { required: true, message: 'Please enter your email', trigger: 'blur' },
    { type: 'email', message: 'Please enter a valid email', trigger: 'blur' }
  ],
  password: [{ required: true, message: 'Please enter your password', trigger: 'blur' }]
}

async function submit() {
  error.value = ''
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  loading.value = true
  error.value = auth.login(form.email, form.password)
  loading.value = false

  if (!error.value) {
    ElMessage.success(`Hi ${auth.currentUser.name}!`)
    router.push(route.query.redirect || '/')
  }
}
</script>

<style scoped>
.auth-page {
  display: flex;
  justify-content: center;
}

.auth-card {
  width: 100%;
  max-width: 420px;
  padding: 24px;
  margin-top: 16px;
}

.error {
  margin-bottom: 14px;
}

.full {
  width: 100%;
}

.switch {
  text-align: center;
  font-size: 14px;
}

.switch a {
  color: var(--gn-pink);
  font-weight: 600;
}

.demo {
  text-align: center;
  font-size: 12px;
}
</style>
