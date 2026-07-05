import { Component, inject } from '@angular/core';
import { DatePipe, NgClass } from '@angular/common';
import { TaskV2Service } from '../../services/task-v2-service';

@Component({
  selector: 'app-task-detail-component',
  imports: [NgClass, DatePipe],
  templateUrl: './task-detail-v2-component.html',
  styles: [`
    :host { display: block; height: 100%; }
    .task-detail {
      height: 100%;
      display: flex;
      flex-direction: column;
      padding: 16px;
      background: #fff;
      border-radius: 8px;
      border: 1px solid #e5e7eb;
    }
    header {
      padding-bottom: 12px;
      border-bottom: 1px solid #f3f4f6;
      margin-bottom: 12px;
    }
    .title-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
      margin-bottom: 6px;
    }
    h3 { font-size: 15px; font-weight: 600; margin: 0; color: #111827; }
    h3.completed { text-decoration: line-through; color: #9ca3af; }
    .badge {
      font-size: 11px;
      padding: 3px 8px;
      background: #dbeafe;
      color: #1e40af;
      border-radius: 12px;
      font-weight: 500;
      white-space: nowrap;
    }
    .due-date { font-size: 12px; color: #6b7280; }
    .body { flex: 1; }
    .body p { 
      font-size: 13px; 
      color: #4b5563; 
      line-height: 1.6; 
      margin: 0;
    }
    footer { padding-top: 12px; border-top: 1px solid #f3f4f6; }
    .priority-badge {
      font-size: 12px;
      font-weight: 500;
      padding: 4px 10px;
      border-radius: 6px;
    }
    .priority-badge.alta { background: #fef2f2; color: #dc2626; }
    .priority-badge.regular { background: #fef3c7; color: #92400e; }
    .priority-badge.bajo { background: #f0fdf4; color: #16a34a; }
    .empty {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #9ca3af;
      font-size: 13px;
    }
  `],
})
export class TaskDetailV2Component {
  private taskService = inject(TaskV2Service)
  selectedTask = this.taskService.selectedTask
}
