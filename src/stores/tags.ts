import { createEvent, createStore } from "effector";

export type TagType = {
  title: string;
  color: string;
}

const $tags = createStore<TagType[]>([]);


export const tagAdded = createEvent<TagType>();

$tags.on(tagAdded, (tags, newTag) => [...tags, newTag]);