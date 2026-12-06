import { Component, inject } from '@angular/core';
import { TodoService } from '../todo.service';
import { Router } from '@angular/router';
import { Search } from '../search/search';

@Component({
  selector: 'app-todo-list',
  imports: [Search],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoList {
  private todoService = inject(TodoService);
  private router = inject(Router);
  todos = this.todoService.todos;

  onEdit(id: number) {
    this.router.navigate([`edit-todo/${id}`]);
  }

  onDelete(id: number) {
    this.todoService.deleteTodo(id);
  }
}
