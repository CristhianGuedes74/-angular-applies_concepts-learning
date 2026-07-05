import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Category, Priority, TaskDTO } from '../../interfaces/task.interface';
import { TaskService } from '../../services/task-service';
import { Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  templateUrl: './task-form-page.html',
})
export class TaskFormPage {
  private router = inject(Router)
  private taskService = inject(TaskService)
  private fb = inject(FormBuilder)

  taskForm = this.fb.group({
    title: ["", [Validators.minLength(3), Validators.maxLength(55), Validators.required]],
    category: ["General", Validators.required],
    priority: ["Regular", Validators.required],
    dueDate: null,
    description: ["", Validators.maxLength(300)],
  })

  priorities: Priority[] = ["Regular", 'Alta', "Bajo"]
  categories: Category[] = ['General', 'Personal', 'Estudio', 'Trabajo', 'Urgente']

  onSubmit = (): void =>{
    if(this.taskForm.invalid) return

    const form = this.taskForm.value

    const newTask: TaskDTO = {
      title: form.title!,
      category: form.category as Category,
      dueDate: form.dueDate || undefined,
      priority: form.priority as Priority,
      description: form.description || undefined,
    }

    this.taskService.addtask(newTask)
    this.taskForm.reset({
      category: "General",
      priority: "Regular"
    })
    this.router.navigate(["/task"])
  }

    handlerBackNavegate = (): void =>{
    this.router.navigate(["/task"])
  }
}
