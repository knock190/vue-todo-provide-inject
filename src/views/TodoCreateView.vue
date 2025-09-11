<template>
    <section>
      <h2>新規登録</h2>
      <TodoForm :submit-text="'追加'" @submit="handleCreate" />
    </section>
  </template>
  
  <script setup lang="ts">
  import { inject } from "vue";
  import { useRouter } from "vue-router";
  import TodoForm from "../components/TodoForm.vue";
  import { TodoStoreKey } from "../keys";
  import type { TodoStore } from "../stores/todoStore";
  
  const store = inject<TodoStore>(TodoStoreKey)!;
  const router = useRouter();
  
  function handleCreate(payload: { text: string; done: boolean }) {
    const id = store.add(payload.text);
    if (payload.done) store.update(id, { done: true });
    router.push({ name: "todos" });
  }
  </script>
  