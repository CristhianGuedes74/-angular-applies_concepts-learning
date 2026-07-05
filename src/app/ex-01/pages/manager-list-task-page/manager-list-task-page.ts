import { Component, inject, signal } from '@angular/core';
import { TaskService } from '../../services/task-service';
import { Task } from '../../interfaces/task.interface';
import { CategorySelectorComponent } from "../../components/category-selector-component/category-selector-component";
import { TaskListComponent } from "../../components/task-list-component/task-list-component";
import { TaskDetailComponent } from "../../components/task-detail-component/task-detail-component";

@Component({
  imports: [CategorySelectorComponent, TaskListComponent, TaskDetailComponent],
  templateUrl: './manager-list-task-page.html',
  styles: [`
    :host { display: block; height: 100vh; width: 100vw }
    main {
      display: grid;
      grid-template-columns: 200px 1fr 320px;
      grid-template-rows: auto 1fr;
      gap: 16px;
      padding: 16px;
      height: 100%;
      background: #f9fafb;
      box-sizing: border-box;
    }
    .page-header {
      grid-column: 1 / -1;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 16px;
      border-bottom: 1px solid #e5e7eb;
    }
    h1 { font-size: 20px; font-weight: 700; margin: 0; color: #111827; }
    .counters { display: flex; gap: 20px; font-size: 13px; color: #6b7280; }
    .counters strong { color: #111827; }
    app-category-selector-component { grid-column: 1; grid-row: 2; }
    app-task-list-component { grid-column: 2; grid-row: 2; min-height: 0; overflow: hidden; }
    app-task-detail-component { grid-column: 3; grid-row: 2; }
  `],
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
