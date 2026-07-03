import { Component, inject, signal } from '@angular/core';
import { TaskService } from '../../services/task-service';
import { Task } from '../../interfaces/task.interface';

@Component({
  selector: 'app-manager-list-task-page',
  imports: [],
  templateUrl: './manager-list-task-page.html',
})
export class ManagerListTaskPage {
  private taskService = inject(TaskService)

  selectedCategory = this.taskService.selectedCategory()
  selectedTask = this.taskService.selectedTask()
  counterByCategory = this.taskService.counterTaskByCategory()
  counterUncompleted = this.taskService.counterUncompletedTask()

  onCategorySelected = (category: string): void =>{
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
  }
}
