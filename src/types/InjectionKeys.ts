import type { InjectionKey } from "vue";
import type { TodoListItemType } from "./TodoListItemType";

export const TodoListKey = Symbol() as InjectionKey<TodoListItemType[]>;