import { Component, inject } from '@angular/core';
import { AddTodo } from '../add-todo/add-todo';
import { ActivatedRoute } from '@angular/router';
import { Todo, TodoService } from '../todo.service';

@Component({
  selector: 'app-edit-todo',
  imports: [AddTodo],
  templateUrl: './edit-todo.html',
  styleUrl: './edit-todo.css',
})
export class EditTodo {
  private activeRoute = inject(ActivatedRoute);
  private todoService = inject(TodoService);
  currentTodo: Todo | undefined;

  constructor() {
    const id = Number(this.activeRoute.snapshot.params['id']);
    this.currentTodo = this.todoService.todos()[id];
  }
}
