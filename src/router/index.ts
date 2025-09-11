import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";
import TodoListView from "../views/TodoListView.vue";
import TodoDetailView from "../views/TodoDetailView.vue";
import TodoCreateView from "../views/TodoCreateView.vue";
import TodoEditView from "../views/TodoEditView.vue";

const routes: RouteRecordRaw[] = [
  { path: "/", name: "todos", component: TodoListView },
  { path: "/todos/new", name: "todo-new", component: TodoCreateView },
  { path: "/todos/:id", name: "todo-detail", component: TodoDetailView, props: true },
  { path: "/todos/:id/edit", name: "todo-edit", component: TodoEditView, props: true },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
