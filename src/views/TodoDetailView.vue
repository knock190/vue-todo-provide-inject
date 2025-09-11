<template>
    <section v-if="todo" class="card" style="display:grid; gap:8px;">
      <h2>Todo詳細</h2>
      <p><b>ID:</b> {{ todo.id }}</p>
      <p><b>内容:</b> {{ todo.text }}</p>
      <p><b>状態:</b> {{ todo.done ? "完了" : "未完了" }}</p>
      <div class="row">
        <RouterLink class="btn" :to="{ name: 'todo-edit', params: { id } }">編集</RouterLink>
        <RouterLink class="btn" to="/">一覧へ</RouterLink>
      </div>
    </section>
    <section v-else class="card">
      該当のTodoが見つかりませんでした。
      <div style="margin-top:8px;">
        <RouterLink class="btn" to="/">一覧へ戻る</RouterLink>
      </div>
    </section>
  </template>
  
  <script setup lang="ts">
  import { computed, inject } from "vue";
  import { useRoute } from "vue-router";
  import { TodoStoreKey } from "../keys";
  import type { TodoStore } from "../stores/todoStore";
  
  const store = inject<TodoStore>(TodoStoreKey)!;
  const route = useRoute();
  const id = route.params.id as string;
  
  const todo = computed(() => store.getById(id));
  </script>
  