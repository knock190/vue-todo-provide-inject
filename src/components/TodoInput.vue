<template>
  <form class="row" @submit.prevent="handle">
    <input
      v-model="text"
      type="text"
      class="input"
      placeholder="新しいTodoを入力してEnter"
    />
    <button type="submit" class="btn">追加</button>
  </form>
</template>

<script setup lang="ts">
import { ref, inject } from "vue";
import { TodoStoreKey } from "@/keys";
import type { TodoStore } from "@/stores/todoStore";

const store = inject<TodoStore>(TodoStoreKey)!;
const text = ref("");

function handle() {
  store.addTodo(text.value);
  text.value = "";
}
</script>


<style scoped>
.row { display: grid; grid-template-columns: 1fr auto; gap: 8px; }
.input { padding: 8px; border: 1px solid #ddd; border-radius: 8px; }
.btn { padding: 8px 12px; border: 1px solid #ddd; background: #f7f7f7; border-radius: 8px; cursor: pointer; }
.btn:hover { background: #efefef; }
</style>
