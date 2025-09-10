<template>
  <div class="item">
    <label class="left">
      <input type="checkbox" :checked="todo.done" @change="$emit('toggle')" />
      <span :class="{ done: todo.done }">{{ todo.text }}</span>
    </label>
    <button class="del" @click="$emit('remove')">削除</button>
  </div>
</template>

<script setup lang="ts">
import type { Todo } from "../types";
defineProps<{ todo: Todo }>();
defineEmits<{ remove: []; toggle: [] }>();
</script>

<style scoped>
.item { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 8px; padding: 8px; border: 1px solid #eee; border-radius: 10px; }
.left { display: inline-flex; gap: 8px; align-items: center; }
.done { text-decoration: line-through; color: #9ca3af; }
.del { padding: 6px 10px; border: 1px solid #ddd; background: #fff0f0; color: #b91c1c; border-radius: 8px; cursor: pointer; }
.del:hover { background: #ffe5e5; }
</style>
