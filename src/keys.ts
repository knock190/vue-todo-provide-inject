import type { InjectionKey } from "vue";
import type { TodoStore } from "./stores/todoStore";

export const TodoStoreKey: InjectionKey<TodoStore> = Symbol("TodoStore");
