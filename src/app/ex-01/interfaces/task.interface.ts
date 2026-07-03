export interface Task{
  id: number,
  title: string
  category: "Trabajo" | "Estudio" | "Personal" | "Urgente" | "Todas"
  priority: "Alta" | "Regular" | "Bajo"
  dueDate?: Date
  description?: string
  completed: boolean
}

export interface CounterTask {
  Trabajo: number
  Estudio: number
  Personal: number
  Urgente: number
  Todas: number
}

export interface TaskDTO{
  title: string
  category: "Trabajo" | "Estudio" | "Personal" | "Urgente" | "Todas"
  priority: "Alta" | "Regular" | "Bajo"
  dueDate?: Date
  description?: string
}

// export type Category = "Trabajo" | "Estudio" | "Personal" | "Urgente" | "Todas"
