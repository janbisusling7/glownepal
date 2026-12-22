<!-- Register page: new customers create an account (name, phone, email, password). -->
<template>
  <div class="page auth-page">
    <div class="soft-card auth-card">
      <h1 class="page-title">Create your account</h1>

      <el-form ref="formRef" :model="form" :rules="rules" label-position="top" @submit.prevent="submit">
        <el-form-item label="Full name" prop="name">
          <el-input v-model="form.name" autocomplete="name" size="large" />
        </el-form-item>
        <el-form-item label="Mobile number" prop="phone">
          <el-input v-model="form.phone" placeholder="98XXXXXXXX" maxlength="10" inputmode="numeric" size="large">
            <template #prepend>+977</template>
          </el-input>
        </el-form-item>
        <el-form-item label="Email" prop="email">
          <el-input v-model="form.email" type="email" autocomplete="email" size="large" />
        </el-form-item>
        <el-form-item label="Password" prop="password">
          <el-input v-model="form.password" type="password" show-password autocomplete="new-password" size="large" />
        </el-form-item>
        <el-form-item label="Confirm password" prop="confirm">
          <el-input v-model="form.confirm" type="password" show-password autocomplete="new-password" size="large" />
        </el-form-item>
        <el-alert v-if="error" :title="error" type="error" :closable="false" show-icon class="error" />
        <el-button type="primary" size="large" class="full" native-type="submit">Register</el-button>
      </el-form>

      <p class="switch">
        Already have an account?
        <router-link :to="{ path: '/login', query: $route.query }">Log in</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '../stores/auth'
import { NEPAL_PHONE_REGEX } from '../data/nepal'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const formRef = ref()
const error = ref('')
const form = reactive({ name: '', phone: '', email: '', password: '', confirm: '' })

const rules = {
  name: [{ required: true, message: 'Please enter your name', trigger: 'blur' }],
  phone: [
    { required: true, message: 'Please enter your mobile number', trigger: 'blur' },
    { pattern: NEPAL_PHONE_REGEX, message: 'Enter a 10-digit Nepali mobile number (e.g. 98XXXXXXXX)', trigger: 'blur' }
  ],
  email: [
    { required: true, message: 'Please enter your email', trigger: 'blur' },
    { type: 'email', message: 'Please enter a valid email', trigger: 'blur' }
  ],
  password: [
    { required: true, message: 'Please choose a password', trigger: 'blur' },
    { min: 6, message: 'At least 6 characters', trigger: 'blur' }
  ],
  confirm: [
    {
      validator: (rule, value, callback) =>
        value === form.password ? callback() : callback(new Error('Passwords do not match')),
      trigger: 'blur'
    }
  ]
}

async function submit() {
  error.value = ''
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  error.value = auth.register(form)
  if (!error.value) {
    ElMessage.success('Account created. Welcome to GlowNepal!')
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
</style>
