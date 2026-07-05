import { Component, inject } from '@angular/core';
import { TaskService } from '../../services/task-service';
import { DatePipe, NgClass } from '@angular/common';

@Component({
  selector: 'app-task-detail-component',
  imports: [NgClass, DatePipe],
  templateUrl: './task-detail-component.html',
})
export class TaskDetailComponent {
  private taskService = inject(TaskService)
  selectedTask = this.taskService.selectedTask
}
