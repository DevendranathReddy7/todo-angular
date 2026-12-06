import { Routes } from '@angular/router';
import { AddTodo } from './add-todo/add-todo';
import { TodoList } from './todo-list/todo-list';
import { EditTodo } from './edit-todo/edit-todo';

export const routes: Routes = [
  { path: '', component: TodoList },
  { path: 'add-todo', component: AddTodo },
  { path: 'edit-todo/:id', component: EditTodo },
];
