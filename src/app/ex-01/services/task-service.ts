import { computed, Injectable, signal } from '@angular/core';
import { CounterTask, Task, TaskDTO } from '../interfaces/task.interface';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private selectedCategory$ignal = signal<string>("Todas")
  private selectedTask$ignal = signal<Task | null>(null)
  private tasks$ignals = signal<Task[]>([
    {
      id: 1,
      title: "Estudiar Angular",
      category: "Estudio",
      priority: "Alta",
      dueDate: new Date("2026-09-03"),
      description: "Hay que estudiar Angular.",
      completed: false
    },
    {
      id: 2,
      title: "Lavar los platos",
      category: "Personal",
      priority: "Bajo",
      dueDate: new Date("2026-09-03"),
      completed: false
    },
    {
      id: 3,
      title: "Aplicar conceptos de Angular",
      category: "Trabajo",
      priority: "Alta",
      dueDate: new Date("2026-09-03"),
      description: "Hay que saber aplicar conceptos en Angular.",
      completed: false
    },
  ])

  readonly tasks = this.tasks$ignals.asReadonly()
  readonly selectedCategory = this.selectedCategory$ignal.asReadonly()
  readonly selectedTask = this.selectedTask$ignal.asReadonly()

  readonly filteredTasks = computed(() =>{
    const category = this.selectedCategory$ignal()
    const allTasks = this.tasks$ignals()

    return (category === "Todas") ? allTasks 
      : allTasks.filter((task) => task.category === category)
  })

  //? Estos son mis contadores
  // readonly counterAllTask = computed(() => this.tasks$ignals().length)

  readonly counterUncompletedTask = computed(() => this.tasks$ignals()
    .filter((task) => !task.completed).length)

  readonly counterTaskByCategory = computed<CounterTask>(() =>{
    const allTasks = this.tasks$ignals()

    return {
      Trabajo: allTasks.filter((task) => task.category === "Trabajo" && !task.completed).length,
      Estudio: allTasks.filter((task) => task.category === "Estudio" && !task.completed).length,
      Personal: allTasks.filter((task) => task.category === "Personal" && !task.completed).length,
      Urgente: allTasks.filter((task) => task.category === "Urgente" && !task.completed).length,
      Todas: allTasks.length,
    }
  })

  setCategory = (category: string): void =>{
    this.selectedCategory$ignal.set(category)
    this.selectedTask$ignal.set(null)
  }

  setSelectedTask = (task: Task | null): void =>{
    this.selectedTask$ignal.set(task)
  }

  addtask = (task: TaskDTO): void =>{
    const newTask: Task = {
      id: this.tasks$ignals().length + 1,
      title: task.title,
      category: task.category || 'Personal',
      priority: task.priority || "Regular",
      description: task.description,
      dueDate: task.dueDate,
      completed: false
    }

    this.tasks$ignals.update((task) => [... task, newTask])
  }

  toggleTask = (id: number): void =>{
    this.tasks$ignals.update((task) =>
      task.map((t) => (t.id === id) ? {... t, completed: !t.completed}: t))

    const currentSelected = this.selectedTask$ignal()

    if(currentSelected?.id !== id) return

    const updatedTaskSelected = this.tasks$ignals().find((task) => task.id === id)
    this.selectedTask$ignal.set(updatedTaskSelected || null)
  }

  deleteTask = (id: number): void =>{
    this.tasks$ignals.update((tasks) => tasks.filter((task) => task.id !== id))

    if(this.selectedTask$ignal()){
      this.selectedTask$ignal.set(null)
    }
  }

  updateTask = (updatedTask: Task) =>{
    this.tasks$ignals.update((tasks) =>
      tasks.map((task) => (task.id === updatedTask.id) ? updatedTask : task))

    if(this.selectedTask$ignal()){
      this.selectedTask$ignal.set(updatedTask)
    }
  }
}
