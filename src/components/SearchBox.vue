<template>
    <input v-model="model" type="search" class="input" placeholder="検索（部分一致）" />
  </template>
  
  <script setup lang="ts">
  import { inject, computed, onMounted, watch } from "vue";
  import { useRoute, useRouter } from "vue-router";
  import { TodoStoreKey } from "../keys";
  import type { TodoStore } from "../stores/todoStore";
  
  const store = inject<TodoStore>(TodoStoreKey)!;
  
  // ★ v-model 用の橋渡し（常に string を受け渡す）
  const model = computed<string>({
    get: () => store.query.value,
    set: (v) => { store.query.value = (v ?? "").toString(); },
  });
  
  // （任意）URL の ?q= と同期したい場合の正しい書き方
  const route = useRoute();
  const router = useRouter();
  
  onMounted(() => {
    const q = route.query.q;
    if (typeof q === "string") store.query.value = q;
  });
  
  watch(() => store.query.value, (q) => {
    router.replace({ query: { ...route.query, q: q || undefined } });
  });
  </script>
  
  <style scoped>
  .input { width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 8px; }
  </style>
  