import { ref, computed } from "vue";
import type { Todo } from "../types";

export function createTodoStore() {
  const todos = ref<Todo[]>([
    { id: crypto.randomUUID(), text: "買い物に行く", done: false },
    { id: crypto.randomUUID(), text: "勉強する", done: false },
  ]);

  const query = ref("");

  const filtered = computed(() => {
    const q = query.value.trim().toLowerCase();
    if (!q) return todos.value;
    return todos.value.filter((t) => t.text.toLowerCase().includes(q));
  });

  function addTodo(text: string) {
    const v = text.trim();
    if (!v) return;
    todos.value.unshift({ id: crypto.randomUUID(), text: v, done: false });
  }

  function removeTodo(id: string) {
    todos.value = todos.value.filter((t) => t.id !== id);
  }

  function toggleDone(id: string) {
    const t = todos.value.find((x) => x.id === id);
    if (t) t.done = !t.done;
  }

  function setQuery(v: string) {
    query.value = v;
  }

  return { todos, query, filtered, addTodo, removeTodo, toggleDone, setQuery };
}

export type TodoStore = ReturnType<typeof createTodoStore>;
