<template>
    <section v-if="todo" class="card" style="display:grid; gap:8px;">
      <h2>更新</h2>
      <TodoForm
        :initial="{ text: todo.text, done: todo.done }"
        :submit-text="'更新'"
        @submit="handleUpdate"
      />
      <div>
        <RouterLink class="btn" :to="{ name: 'todo-detail', params: { id } }">詳細へ戻る</RouterLink>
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
  import { useRoute, useRouter } from "vue-router";
  import TodoForm from "../components/TodoForm.vue";
  import { TodoStoreKey } from "../keys";
  import type { TodoStore } from "../stores/todoStore";
  
  const store = inject<TodoStore>(TodoStoreKey)!;
  const route = useRoute();
  const router = useRouter();
  const id = route.params.id as string;
  
  const todo = computed(() => store.getById(id));
  
  function handleUpdate(payload: { text: string; done: boolean }) {
    if (!todo.value) return;
    store.update(id, { text: payload.text, done: payload.done });
    router.push({ name: "todo-detail", params: { id } });
  }
  </script>
  