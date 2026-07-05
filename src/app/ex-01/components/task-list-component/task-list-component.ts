import { Component, inject } from '@angular/core';
import { TaskService } from '../../services/task-service';
import { Task } from '../../interfaces/task.interface';
import { DatePipe, JsonPipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-task-list-component',
  imports: [DatePipe, JsonPipe],
  templateUrl: './task-list-component.html',
})
export class TaskListComponent {
  private router = inject(Router)
  private taskService = inject(TaskService)

  tasks = this.taskService.filteredTasks
  selectedTask = this.taskService.selectedTask

  onToggleTask = (id: number): void =>{
    this.taskService.toggleTask(id)
  }

  onSelectTask = (task: Task): void =>{
    this.taskService.setSelectedTask(task)
  }

  handlerNavegateToForm = (): void =>{
    this.router.navigate(["/task/new"])
  }
}
