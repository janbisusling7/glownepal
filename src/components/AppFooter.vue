<!-- Simple footer shown on every page: shop promise, delivery and payment info. -->
<template>
  <footer class="footer">
    <div class="footer-inner">
      <div>
        <div class="logo">Glow<span>Nepal</span></div>
        <p class="muted">Chinese beauty favourites, delivered across Nepal.</p>
      </div>
      <div class="facts">
        <span><el-icon><Van /></el-icon> Delivery in 10–15 days</span>
        <span><el-icon><Wallet /></el-icon> Cash on Delivery · eSewa · Khalti</span>
        <span><el-icon><Location /></el-icon> All 7 provinces</span>
      </div>
      <p class="copy muted">© {{ year }} GlowNepal. Student demo project.</p>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>

<style scoped>
.footer {
  margin-top: 40px;
  background: var(--gn-pink-light);
  border-top: 1px solid var(--gn-border);
}

.footer-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 16px;
  font-size: 14px;
}

.logo {
  font-family: Georgia, serif;
  font-size: 20px;
  font-weight: 700;
  color: var(--gn-pink);
}

.logo span {
  color: var(--gn-gold);
}

.facts {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 20px;
  margin: 12px 0;
}

.facts span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.copy {
  font-size: 12px;
  margin: 0;
}
</style>
