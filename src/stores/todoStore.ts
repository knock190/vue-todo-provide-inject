import { computed, ref, type Ref, type ComputedRef } from "vue";
import type { Todo } from "../types";

const uid = () =>
  (globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2));

export interface TodoStore {
  todos: Ref<Todo[]>;
  query: Ref<string>;
  filtered: ComputedRef<Todo[]>;
  add: (text: string) => string; // 生成したIDを返す
  update: (id: string, patch: Partial<Pick<Todo, "text" | "done">>) => boolean;
  remove: (id: string) => void;
  getById: (id: string) => Todo | undefined;
}

export function createTodoStore(): TodoStore {
  const todos = ref<Todo[]>([
    { id: uid(), text: "買い物に行く", done: false, createdAt: Date.now() - 86400000 },
    { id: uid(), text: "勉強する", done: false, createdAt: Date.now() },
  ]);
  const query = ref("");

  const filtered = computed(() => {
    const q = query.value.trim().toLowerCase();
    if (!q) return todos.value;
    return todos.value.filter((t) => t.text.toLowerCase().includes(q));
  });

  function add(text: string) {
    const id = uid();
    const v = text.trim();
    if (!v) return id; // 空文字はフォーム側で弾く想定
    const t: Todo = { id, text: v, done: false, createdAt: Date.now() };
    todos.value = [t, ...todos.value];
    return id;
  }

  function update(id: string, patch: Partial<Pick<Todo, "text" | "done">>) {
    const idx = todos.value.findIndex((t) => t.id === id);
    if (idx === -1) return false;
    const current = todos.value[idx];
    todos.value.splice(idx, 1, { ...current, ...patch });
    return true;
  }

  function remove(id: string) {
    todos.value = todos.value.filter((t) => t.id !== id);
  }

  function getById(id: string) {
    return todos.value.find((t) => t.id === id);
  }

  return { todos, query, filtered, add, update, remove, getById };
}
