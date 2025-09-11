<template>
  <div class="container">
    <header class="header">
      <RouterLink to="/" class="brand">Vue Router Todo</RouterLink>
      <nav class="nav">
        <RouterLink to="/">一覧</RouterLink>
        <RouterLink to="/todos/new">新規登録</RouterLink>
      </nav>
    </header>

    <main class="main">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.container { max-width: 720px; margin: 0 auto; padding: 16px; }
.header { display: flex; justify-content: space-between; align-items: center; gap: 16px; }
.brand { font-weight: 800; text-decoration: none; }
.nav { display: flex; gap: 12px; }
.nav a { text-decoration: none; }
.main { margin-top: 16px; }
.card { border: 1px solid #e5e7eb; border-radius: 12px; padding: 12px; }
.btn { padding: 6px 10px; border-radius: 8px; border: 1px solid #e5e7eb; cursor: pointer; background: #fff; }
.btn.primary { border-color: #3b82f6; }
.btn.danger { border-color: #ef4444; }
.input { width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 8px; }
.row { display: flex; gap: 8px; align-items: center; }
.list { display: grid; gap: 8px; }
</style>
