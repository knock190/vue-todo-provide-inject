<template>
    <div class="list">
      <!-- 空判定は computed の isEmpty を使う -->
      <p v-if="isEmpty" class="empty">該当するTodoがありません</p>
  
      <!-- v-for は filtered（ComputedRef<Todo[]>）をそのまま使う（テンプレで自動アンラップ） -->
      <article
        v-for="t in filtered"
        :key="t.id"
        class="card row"
        style="justify-content: space-between;"
      >
        <label class="row" style="gap: 6px;">
          <input type="checkbox" :checked="t.done" @change="toggle(t.id)" />
          <RouterLink :to="{ name: 'todo-detail', params: { id: t.id } }">{{ t.text }}</RouterLink>
        </label>
        <div class="row">
          <RouterLink class="btn" :to="{ name: 'todo-edit', params: { id: t.id } }">編集</RouterLink>
          <button class="btn danger" @click="onDelete(t.id)">削除</button>
        </div>
      </article>
    </div>
  </template>
  
  <script setup lang="ts">
  import { inject, computed } from "vue";
  import type { Todo } from "../types";
  import { TodoStoreKey } from "../keys";
  import type { TodoStore } from "../stores/todoStore";
  
  const store = inject<TodoStore>(TodoStoreKey)!;
  
  // テンプレート用の補助（ComputedRef をそのまま橋渡し）
  const filtered = store.filtered;                                     // ComputedRef<Todo[]>
  const isEmpty  = computed<boolean>(() => filtered.value.length === 0);
  
  // 操作系はストアAPIに合わせる
  function onDelete(id: string) {
    if (confirm("削除しますか？")) store.remove(id);
  }
  function toggle(id: string) {
    const t = store.getById(id);
    if (t) store.update(id, { done: !t.done });
  }
  </script>
  
  <style scoped>
  .list { display: grid; gap: 8px; }
  .empty { color: #6b7280; }
  .card { border: 1px solid #e5e7eb; border-radius: 12px; padding: 12px; }
  .row { display: flex; gap: 8px; align-items: center; }
  .btn { padding: 6px 10px; border-radius: 8px; border: 1px solid #e5e7eb; background: #fff; cursor: pointer; }
  .btn.danger { border-color: #ef4444; }
  </style>
  