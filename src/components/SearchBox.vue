<template>
    <input
      v-model="queryModel"
      type="search"
      class="input"
      placeholder="検索（部分一致）"
    />
  </template>
  
  <script setup lang="ts">
  import { inject, computed } from "vue";
  import { TodoStoreKey } from "@/keys";
  import type { TodoStore } from "@/stores/todoStore";
  
  const store = inject<TodoStore>(TodoStoreKey)!;
  
  // 入出力を文字列に固定するブリッジ
  const queryModel = computed({
    get: () => store.query.value,         // ← 必ず string を返す
    set: (v: string) => store.setQuery(v) // ← ここで store に反映
  });
  </script>
  
  <style scoped>
  .input { width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 8px; }
  </style>
  