import { Component, inject } from '@angular/core';
import { TaskService } from '../../services/task-service';

@Component({
  selector: 'app-category-selector-component',
  imports: [],
  templateUrl: './category-selector-component.html',
})
export class CategorySelectorComponent {
  private taskService = inject(TaskService)

  selectedCategory = this.taskService.selectedCategory()
  
}
