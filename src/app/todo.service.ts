import { Injectable, computed, signal } from '@angular/core';

export interface Todo {
  title: string;
  description: string;
  dueDate: string;
  priority: string;
  category: string;
  status: string;
}

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private todosSignal = signal<Todo[]>([]);
  private searchTermSignal = signal<string>('');

  // Automatically recalculates whenever todosSignal or searchTermSignal changes
  todos = computed(() => {
    const term = this.searchTermSignal().trim().toLocaleLowerCase();
    const allTodos = this.todosSignal();

    if (!term) {
      return allTodos;
    }

    return allTodos.filter(
      (td: Todo) =>
        td.title.toLocaleLowerCase().includes(term) ||
        td.category.toLocaleLowerCase().includes(term) ||
        td.status.toLocaleLowerCase().includes(term) ||
        td.description.toLocaleLowerCase().includes(term) ||
        td.priority.toLocaleLowerCase().includes(term),
    );
  });

  addTodo(newTodo: Todo) {
    this.todosSignal.update((currentTodos) => [...currentTodos, newTodo]);
  }

  deleteTodo(id: number) {
    this.todosSignal.update((currentTodos) => currentTodos.filter((td, ind) => ind !== id));
  }

  editTodo(id: number, newTodo: Todo) {
    this.todosSignal.update((currentTodos) =>
      currentTodos.map((td, i) => (i === id ? { ...newTodo } : td)),
    );
  }

  onSearchFilter(term: string) {
    this.searchTermSignal.set(term);
  }
}
