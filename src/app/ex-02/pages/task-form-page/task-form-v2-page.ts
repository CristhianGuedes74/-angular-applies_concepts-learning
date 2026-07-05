import { Component, inject, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoryV2, PriorityV2, TaskDTOv2 } from '../../interfaces/task-v2.interface';
import { Router } from '@angular/router';
import { TaskV2Service } from '../../services/task-v2-service';

@Component({
  imports: [ReactiveFormsModule],
  templateUrl: './task-form-v2-page.html',
  styles: [`
    :host { display: block; min-height: 100vh; width: 100vw }
    .form-page {
      min-height: 100vh;
      background: #f3f4f6;
      padding: 32px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    header { width: 100%; max-width: 520px; margin-bottom: 16px; }
    .back-btn {
      padding: 8px 16px;
      background: #fff;
      border: 1px solid #d1d5db;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
      color: #374151;
      transition: all 0.15s ease;
    }
    .back-btn:hover { background: #f9fafb; }
    .task-form {
      width: 100%;
      max-width: 520px;
      background: #fff;
      border-radius: 12px;
      padding: 32px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06);
    }
    .form-header { margin-bottom: 24px; }
    .form-header h2 { font-size: 20px; font-weight: 600; margin: 0 0 6px 0; color: #111827; }
    .form-header p { font-size: 14px; color: #6b7280; margin: 0; }
    .form-body { display: flex; flex-direction: column; gap: 16px; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .form-group { display: flex; flex-direction: column; gap: 6px; }
    label { font-size: 13px; font-weight: 500; color: #374151; }
    input, select, textarea {
      padding: 10px 12px;
      border: 1px solid #d1d5db;
      border-radius: 6px;
      font-size: 14px;
      transition: all 0.15s ease;
    }
    input:focus, select:focus, textarea:focus {
      outline: none;
      border-color: #2563eb;
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
    }
    textarea { resize: vertical; min-height: 100px; }
    .task-form > button {
      width: 100%;
      margin-top: 24px;
      padding: 12px;
      background: #2563eb;
      color: #fff;
      border: none;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .task-form > button:hover { background: #1d4ed8; }
  `],
})
export class TaskFormV2Page {
  private router = inject(Router)
  private taskService = inject(TaskV2Service)
  private fb = inject(FormBuilder)
  
  task = output<TaskDTOv2 | null>()
  
  taskForm = this.fb.group({
    title: ["", [Validators.minLength(3), Validators.maxLength(55), Validators.required]],
    category: ["General", Validators.required],
    priority: ["Regular", Validators.required],
    dueDate: null,
    description: ["", Validators.maxLength(300)],
  })

  priorities: PriorityV2[] = ["Regular", 'Alta', "Bajo"]
  categories: CategoryV2[] = ['General', 'Personal', 'Estudio', 'Trabajo', 'Urgente']

  onSubmit = (): void =>{
    if(this.taskForm.invalid) return

    const form = this.taskForm.value

    const newTask: TaskDTOv2 = {
      title: form.title!,
      category: form.category as CategoryV2,
      dueDate: form.dueDate || undefined,
      priority: form.priority as PriorityV2,
      description: form.description || undefined,
    }

    // this.task.emit(newTask)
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
