import { Component, inject } from '@angular/core';
import { TaskV2Service } from '../../services/task-v2-service';
import { DatePipe, JsonPipe } from '@angular/common';
import { Router } from '@angular/router';
import { TaskV2 } from '../../interfaces/task-v2.interface';

@Component({
  selector: 'app-task-list-component',
  imports: [DatePipe, JsonPipe],
  templateUrl: './task-list-v2-component.html',
  styles: [`
    :host { display: block; height: 100%; }
    .task-list {
      height: 100%;
      display: flex;
      flex-direction: column;
      padding: 12px;
      background: #fff;
      border-radius: 8px;
      border: 1px solid #e5e7eb;
    }
    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
      padding-bottom: 12px;
      border-bottom: 1px solid #f3f4f6;
    }
    h2 { font-size: 15px; font-weight: 600; margin: 0; color: #111827; }
    header button {
      padding: 6px 12px;
      background: #2563eb;
      color: #fff;
      border: none;
      border-radius: 6px;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
    }
    header button:hover { background: #1d4ed8; }
    article {
      flex: 1;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .task-card {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px;
      background: #fafafa;
      border: 1px solid transparent;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .task-card:hover { background: #f3f4f6; border-color: #e5e7eb; }
    .task-card.completed .task-title { text-decoration: line-through; color: #9ca3af; }
    input[type="checkbox"] { width: 16px; height: 16px; cursor: pointer; flex-shrink: 0; }
    .task-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
    .task-title { font-size: 14px; font-weight: 500; color: #111827; }
    .task-meta { display: flex; gap: 6px; }
    .badge {
      font-size: 11px;
      padding: 2px 6px;
      border-radius: 4px;
      font-weight: 500;
    }
    .badge.priority { background: #fef3c7; color: #92400e; }
    .badge.category { background: #dbeafe; color: #1e40af; }
    .task-date { font-size: 12px; color: #6b7280; flex-shrink: 0; }
    .empty-state {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      color: #9ca3af;
    }
    .empty-state p { margin: 0; font-size: 14px; }
    .empty-state span { font-size: 12px; }
  `],
})
export class TaskListV2Component {
  private router = inject(Router)
  private taskService = inject(TaskV2Service)

  tasks = this.taskService.filteredTasks
  selectedTask = this.taskService.selectedTask

  onToggleTask = (id: number): void =>{
    this.taskService.toggleTask(id)
  }

  onSelectTask = (task: TaskV2): void =>{
    this.taskService.setSelectedTask(task)
  }

  handlerNavegateToForm = (): void =>{
    this.router.navigate(["/task/new"])
  }
}
