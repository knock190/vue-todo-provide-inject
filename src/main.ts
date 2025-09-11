import { createApp } from "vue";
import App from "./App.vue";
import { router } from "./router";
import { TodoStoreKey } from "./keys";
import { createTodoStore } from "./stores/todoStore";

createApp(App)
  .provide(TodoStoreKey, createTodoStore())
  .use(router)
  .mount("#app");
