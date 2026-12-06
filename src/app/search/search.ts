import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../todo.service';

@Component({
  selector: 'app-search',
  imports: [FormsModule],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
  searchTerm: string = '';
  private todoService = inject(TodoService);

  onSearch() {
    const cleanSearch = this.searchTerm.trim();
    if (cleanSearch !== '' && cleanSearch !== undefined) {
      this.todoService.onSearchFilter(cleanSearch);
    }
  }
}
