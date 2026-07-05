import { computed, effect, Injectable, signal } from '@angular/core';
import { CounterTask, Task, TaskDTO } from '../interfaces/task.interface';
import { isArrayLike } from 'rxjs/internal/util/isArrayLike';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  constructor(){
    effect(() =>{
      localStorage.setItem("tasks", JSON.stringify(this.tasks$ignals()))
    })
  }

  private loadTasks = (): Task[] =>{
    const saved = localStorage.getItem("tasks")
    if(!saved){
      return [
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
      ]
    }
    try {
      return JSON.parse(saved) as Task[]
    } catch (error) {
      console.error("Error en cargar las Tareas.");
      return []
    }
  }

  private selectedCategory$ignal = signal<string>("General")
  private selectedTask$ignal = signal<Task | null>(null)
  private tasks$ignals = signal<Task[]>(this.loadTasks())

  readonly tasks = this.tasks$ignals.asReadonly()
  readonly selectedCategory = this.selectedCategory$ignal.asReadonly()
  readonly selectedTask = this.selectedTask$ignal.asReadonly()

  readonly filteredTasks = computed(() =>{
    const category = this.selectedCategory$ignal()
    const allTasks = this.tasks$ignals()

    return (category === "General") ? allTasks 
      : allTasks.filter((task) => task.category === category)
  })

  //? Estos son mis contadores
  // readonly counterAllTask = computed(() => this.tasks$ignals().length)

  readonly counterUncompletedTask = computed(() => this.tasks$ignals()
    .filter((task) => !task.completed).length)

  readonly counterTaskByCategory = computed<CounterTask>(() =>{
    const allTasks = this.tasks$ignals

    return {
      Trabajo: allTasks().filter((task) => task.category === "Trabajo" && !task.completed).length,
      Estudio: allTasks().filter((task) => task.category === "Estudio" && !task.completed).length,
      Personal: allTasks().filter((task) => task.category === "Personal" && !task.completed).length,
      Urgente: allTasks().filter((task) => task.category === "Urgente" && !task.completed).length,
      General: allTasks().filter((task) => !task.completed).length,
    }
  })

  setCategory = (category: string): void =>{
    this.selectedCategory$ignal.set(category)
    this.selectedTask$ignal.set(null)
  }
  
  setSelectedTask = (task: Task | null): void =>{
    this.selectedTask$ignal.set(task)
    console.log(this.selectedTask());
  }

  addtask = (task: TaskDTO): void =>{
    const newTask: Task = {
      id: this.tasks$ignals().length + 1,
      title: task.title,
      category: task.category || 'General',
      priority: task.priority || "Regular",
      description: task.description || "",
      dueDate: task.dueDate! || null,
      completed: false
    }

    this.tasks$ignals.update((task) => [... task, newTask])
  }

  toggleTask = (id: number): void =>{
    this.tasks$ignals.update((tasks) =>
      tasks.map((task) => (task.id === id) ? {... task, completed: !task.completed}: task))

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

  onLocalStorage = effect(()=>{
    const isLocal = localStorage.getItem("tasks")

    if(!isLocal){
      const tasks = this.tasks$ignals
      localStorage.setItem("tasks", JSON.stringify(tasks()))
      return
    }

    const tasksArray: Task[] = JSON.parse(isLocal)

    if(!isArrayLike(tasksArray)) return

    this.tasks$ignals.set(tasksArray)
  })
}
