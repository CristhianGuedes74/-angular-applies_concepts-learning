export interface TaskV2{
  id: number,
  title: string
  category: CategoryV2
  priority: PriorityV2
  dueDate?: Date
  description?: string
  completed: boolean
}

export interface CounterTaskV2 {
  Trabajo: number
  Estudio: number
  Personal: number
  Urgente: number
  General: number
}

export interface TaskDTOv2{
  title: string
  category?: CategoryV2
  priority?: PriorityV2
  dueDate?: Date | null
  description?: string
}

export type CategoryV2 = "Trabajo" | "Estudio" | "Personal" | "Urgente" | "General"
export type PriorityV2 = "Alta" | "Regular" | "Bajo"
