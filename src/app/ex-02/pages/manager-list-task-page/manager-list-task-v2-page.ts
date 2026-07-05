import { Component, inject } from '@angular/core';
import { TaskV2Service } from '../../services/task-v2-service';
import { TaskV2 } from '../../interfaces/task-v2.interface';
import { CategorySelectorV2Component } from "../../components/category-selector-component/category-selector-v2-component";
import { TaskListV2Component } from "../../components/task-list-component/task-list-v2-component";
import { TaskDetailV2Component } from "../../components/task-detail-component/task-detail-v2-component";

@Component({
  imports: [CategorySelectorV2Component, TaskListV2Component, TaskDetailV2Component],
  templateUrl: './manager-list-task-v2-page.html',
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
export class ManagerListV2TaskPage {
  private taskService = inject(TaskV2Service)

  counterByCategory = this.taskService.counterTaskByCategory
  counterUncompleted = this.taskService.counterUncompletedTask

  tasks = this.taskService.filteredTasks
  selectedCategory = this.taskService.selectedCategory
  selectedTask = this.taskService.selectedTask
  // newTask = signal<TaskDTOv2 | null>(null)

  onCategorySelected = (category: string): void =>{
    this.taskService.setCategory(category)
  }

  /* onAddTask = (): void =>{
    this.taskService.addtask(this.newTask())
  } */

  onTaskSelected = (task: TaskV2): void =>{
    this.taskService.setSelectedTask(task)
  }

  onRemoveTask = (id: number): void =>{
    this.taskService.deleteTask(id)
  }

  onToggleTask = (id: number): void =>{
    this.taskService.toggleTask(id)
  }

  onUpdateTask = (task: TaskV2): void =>{
    this.taskService.updateTask(task)
  }
}
