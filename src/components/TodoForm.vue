<template>
    <form class="card" @submit.prevent="handleSubmit">
      <div class="row" style="gap:8px; align-items: flex-start;">
        <input v-model="text" class="input" placeholder="やること" />
        <label class="row" style="gap:6px; white-space:nowrap;">
          <input type="checkbox" v-model="done" /> 完了
        </label>
        <button class="btn primary" type="submit">{{ submitText }}</button>
      </div>
    </form>
  </template>
  
  <script setup lang="ts">
  import { ref, watchEffect } from "vue";
  
  interface Props {
    initial?: { text: string; done: boolean };
    submitText?: string;
  }
  const props = defineProps<Props>();
  const emit = defineEmits<{ submit: [{ text: string; done: boolean }] }>();
  
  const text = ref("");
  const done = ref(false);
  
  watchEffect(() => {
    text.value = props.initial?.text ?? "";
    done.value = props.initial?.done ?? false;
  });
  
  function handleSubmit() {
    const v = text.value.trim();
    if (!v) return;
    emit("submit", { text: v, done: done.value });
  }
  </script>
  