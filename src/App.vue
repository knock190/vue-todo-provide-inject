<template>
  <div class="wrap">
    <h1 class="title">Todo（provide / inject 版）</h1>

    <div class="panel">
      <SearchBox />
      <TodoInput />
    </div>

    <TodoList />
  </div>
</template>

<script setup lang="ts">
import { provide } from "vue";
import { createTodoStore } from "./stores/todoStore";
import { TodoStoreKey } from "./keys";
import SearchBox from "./components/SearchBox.vue";
import TodoInput from "./components/TodoInput.vue";
import TodoList from "./components/TodoList.vue";

const store = createTodoStore();
provide(TodoStoreKey, store);
</script>

<style scoped>
.wrap { max-width: 560px; margin: 40px auto; padding: 16px; }
.title { font-size: 20px; margin-bottom: 12px; }
.panel { display: grid; gap: 8px; margin-bottom: 16px; }
</style>
