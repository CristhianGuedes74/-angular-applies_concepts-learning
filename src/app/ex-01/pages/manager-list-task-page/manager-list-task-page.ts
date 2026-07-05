import { Component, inject, signal } from '@angular/core';
import { TaskService } from '../../services/task-service';
import { Task } from '../../interfaces/task.interface';
import { CategorySelectorComponent } from "../../components/category-selector-component/category-selector-component";
import { TaskListComponent } from "../../components/task-list-component/task-list-component";
import { TaskDetailComponent } from "../../components/task-detail-component/task-detail-component";

@Component({
  imports: [CategorySelectorComponent, TaskListComponent, TaskDetailComponent],
  templateUrl: './manager-list-task-page.html',
})
export class ManagerListTaskPage {
  private taskService = inject(TaskService)

  // selectedCategory = this.taskService.selectedCategory()
  // selectedTask = this.taskService.selectedTask()
  counterByCategory = this.taskService.counterTaskByCategory
  counterUncompleted = this.taskService.counterUncompletedTask

  /* onCategorySelected = (category: string): void =>{
    this.taskService.setCategory(category)
  }

  onTaskSelected = (task: Task): void =>{
    this.taskService.setSelectedTask(task)
  }

  onRemoveTask = (id: number): void =>{
    this.taskService.deleteTask(id)
  }

  onToggleTask = (id: number): void =>{
    this.taskService.toggleTask(id)
  }

  onUpdateTask = (task: Task): void =>{
    this.taskService.updateTask(task)
  } */
}
