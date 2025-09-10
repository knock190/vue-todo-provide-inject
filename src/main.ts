import { createApp } from "vue";
import App from "./App.vue";
import { TodoStoreKey } from "@/keys";
import { createTodoStore } from "@/stores/todoStore";

createApp(App)
  .provide(TodoStoreKey, createTodoStore())
  .mount("#app");
