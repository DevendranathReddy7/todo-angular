import { Component, inject, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { TodoService, Todo } from '../todo.service';

@Component({
  selector: 'app-add-todo',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './add-todo.html',
  styleUrl: './add-todo.css',
})
export class AddTodo implements OnInit {
  @Input() initialTodo?: Todo;

  private todoService = inject(TodoService);
  private activeRoute = inject(ActivatedRoute);
  private router = inject(Router);
  submitted = false;

  todoForm = new FormGroup({
    title: new FormControl(this.initialTodo?.title, Validators.required),
    description: new FormControl(''),
    dueDate: new FormControl('', Validators.required),
    priority: new FormControl('medium', Validators.required),
    category: new FormControl('work', Validators.required),
    status: new FormControl('new', Validators.required),
  });

  ngOnInit(): void {
    if (this.initialTodo) {
      this.todoForm.patchValue({
        title: this.initialTodo.title,
        description: this.initialTodo.description,
        dueDate: this.initialTodo.dueDate,
        priority: this.initialTodo.priority,
        category: this.initialTodo.category,
        status: this.initialTodo.status,
      });
    }
  }

  onSubmit() {
    this.submitted = true;
    if (this.todoForm.invalid) {
      this.todoForm.markAllAsTouched();
      return;
    }

    if (!this.initialTodo) {
      this.todoService.addTodo({
        ...(this.todoForm.value as Todo),
      });
    } else {
      const id = Number(this.activeRoute.snapshot.params['id']);
      this.todoService.editTodo(id, {
        ...this.initialTodo,
        ...(this.todoForm.value as Partial<Todo>),
      });
    }

    this.todoForm.reset();
    this.router.navigate(['/']);
  }
}
