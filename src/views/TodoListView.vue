<template>
    <section class="list-view">
      <div class="card" style="display:grid; gap:8px;">
        <SearchBox />
        <RouterLink class="btn primary" to="/todos/new">＋ 新規登録</RouterLink>
      </div>
  
      <TodoList />
    </section>
  </template>
  
  <script setup lang="ts">
  import SearchBox from "../components/SearchBox.vue";
  import TodoList from "../components/TodoList.vue";
  </script>
  