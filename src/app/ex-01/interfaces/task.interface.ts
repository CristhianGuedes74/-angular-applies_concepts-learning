export interface Task{
  id: number,
  title: string
  category: Category
  priority: Priority
  dueDate?: Date
  description?: string
  completed: boolean
}

export interface CounterTask {
  Trabajo: number
  Estudio: number
  Personal: number
  Urgente: number
  General: number
}

export interface TaskDTO{
  title: string
  category?: Category
  priority?: Priority
  dueDate?: Date | null
  description?: string
}

export type Category = "Trabajo" | "Estudio" | "Personal" | "Urgente" | "General"
export type Priority = "Alta" | "Regular" | "Bajo"
