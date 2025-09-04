import { TodoGenerator } from "@/services/TodosGenerator";
import type { TodoListItemType } from "@/types/TodoListItemType";
import { combine, createEvent, createStore, sample } from "effector";

const $todoSearchText = createStore<string>("");

const $todos = createStore<TodoListItemType[]>(TodoGenerator.generateTodos(10));
const $filteredTodos = combine($todos, $todoSearchText, (todos, searchText) =>
  todos
    .filter(todo => 
      todo.title.toLowerCase().includes(searchText.toLowerCase())
    )
    // .filter()
)

const todoAdded = createEvent<TodoListItemType>();
const todosChanged = createEvent<TodoListItemType[]>();
const searchTextChanged = createEvent<string>();

$todoSearchText.on(searchTextChanged, (_, text) => text);

$todos.on(todoAdded, (todos, newTodo) => [...todos, newTodo]);
$todos.on(todosChanged, (generatedTodos) => [...generatedTodos]);
// $filteredTodos.on(searchTextChanged, (searchText) => $todos.map())

// sample({
//   clock: searchTextChanged,
//   source: 
// })

// sample({
//   clock: searchTextChanged,
//   source: { todos: $todos, searchText: $todoSearchText },
//   filter: ({todos, searchText}) =>
//     todos.filter(todo =>
//       todo.title.toLowerCase().includes(searchText.toLowerCase())
//   ),
//   target: $filteredTodos
// });

// sample({clock: todo})

export { $todos, $filteredTodos, $todoSearchText, todoAdded, todosChanged, searchTextChanged };