// Login store: keeps the list of registered users and who is logged in right now.
// DEMO ONLY: passwords are kept in the browser. A real shop must check passwords on a server.
import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { load, save } from '../utils/storage'

// Test admin account for this demo (also written in README.md)
const DEMO_ADMIN = {
  id: 1,
  name: 'GlowNepal Admin',
  email: 'admin@glownepal.com',
  phone: '9800000000',
  password: 'admin123',
  role: 'admin'
}

export const useAuthStore = defineStore('auth', () => {
  const users = ref(load('gn_users', [DEMO_ADMIN]))
  // Make sure the admin account always exists
  if (!users.value.some((u) => u.role === 'admin')) users.value.push({ ...DEMO_ADMIN })

  const currentUser = ref(load('gn_current_user', null)) // saved without the password

  watch(users, (value) => save('gn_users', value), { deep: true })
  watch(currentUser, (value) => save('gn_current_user', value))

  const isLoggedIn = computed(() => currentUser.value !== null)
  const isAdmin = computed(() => currentUser.value?.role === 'admin')

  function setCurrent(user) {
    const { password, ...safeUser } = user // remove password before saving
    currentUser.value = safeUser
  }

  // Returns an error message, or '' when it worked
  function register({ name, email, phone, password }) {
    const cleanEmail = email.trim().toLowerCase()
    if (users.value.some((u) => u.email === cleanEmail)) {
      return 'An account with this email already exists'
    }
    const user = {
      id: Date.now(),
      name: name.trim(),
      email: cleanEmail,
      phone: phone.trim(),
      password,
      role: 'customer'
    }
    users.value.push(user)
    setCurrent(user)
    return ''
  }

  function login(email, password) {
    const user = users.value.find(
      (u) => u.email === email.trim().toLowerCase() && u.password === password
    )
    if (!user) return 'Wrong email or password'
    setCurrent(user)
    return ''
  }

  function logout() {
    currentUser.value = null
  }

  return { users, currentUser, isLoggedIn, isAdmin, register, login, logout }
})
