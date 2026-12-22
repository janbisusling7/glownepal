<!-- The app "frame": header on top, the current page in the middle, footer at the bottom. -->
<template>
  <AppHeader />
  <main class="main">
    <router-view />
  </main>
  <AppFooter />
</template>

<script setup>
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
</script>

<style>
.main {
  min-height: calc(100vh - 200px);
}
</style>
