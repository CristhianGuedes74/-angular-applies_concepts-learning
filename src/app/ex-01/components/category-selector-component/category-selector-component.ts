import { Component, inject } from '@angular/core';
import { TaskService } from '../../services/task-service';
import { NgClass } from '@angular/common';
import { Category } from '../../interfaces/task.interface';

@Component({
  selector: 'app-category-selector-component',
  imports: [NgClass],
  templateUrl: './category-selector-component.html'
})
export class CategorySelectorComponent {
  private taskService = inject(TaskService)

  selectedCategory = this.taskService.selectedCategory
  counterTaskByCategory = this.taskService.counterTaskByCategory
  
  categories: Category[] = ['General', 'Estudio' , 'Personal', 'Trabajo', 'Urgente']

  onSelectCategory = (category: string): void =>{
    this.taskService.setCategory(category)
  }
}
