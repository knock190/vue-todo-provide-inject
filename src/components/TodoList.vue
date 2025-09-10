<template>
    <div class="list">
      <!-- 長さ判定は computed で用意した isEmpty を使う -->
      <p v-if="isEmpty" class="empty">該当するTodoがありません</p>
  
      <!-- v-for も filtered（ComputedRef）を使う。テンプレートで自動アンラップされ配列扱いになる -->
      <TodoItem
        v-for="t in filtered"
        :key="t.id"
        :todo="t"
        @remove="store.removeTodo(t.id)"
        @toggle="store.toggleDone(t.id)"
      />
    </div>
  </template>
  
  <script setup lang="ts">
  import { inject, computed } from "vue";
  import { TodoStoreKey } from "@/keys";
  import type { TodoStore } from "@/stores/todoStore";
  import TodoItem from "./TodoItem.vue";
  
  const store = inject<TodoStore>(TodoStoreKey)!;
  
  // ✅ テンプレート用の補助変数を用意
  const filtered = store.filtered;                       // ComputedRef<Todo[]>
  const isEmpty  = computed(() => filtered.value.length === 0); // boolean
  </script>
  
  <style scoped>
  .list { display: grid; gap: 8px; }
  .empty { color: #6b7280; }
  </style>
  