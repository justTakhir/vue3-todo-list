import type { TagType } from "@/stores/tags";


export type TodoListItemType = {
  id: string;
  title: string;
  content: string;
  tags?: TagType[];
}