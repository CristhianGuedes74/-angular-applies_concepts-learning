import { Routes } from '@angular/router';
import { ManagerListV2TaskPage } from './ex-02/pages/manager-list-task-page/manager-list-task-v2-page';

export const routes: Routes = [
  {
    path: "",
    redirectTo: "task",
    pathMatch: 'full'
  },
  {
    path: "task",
    component: ManagerListV2TaskPage,
    title: "Getor de Tareas V2",
  },
  {
    path: "task/new",
    loadComponent: () => import("./ex-02/pages/task-form-page/task-form-v2-page")
      .then((com) => com.TaskFormV2Page)
  },
  {
    path: "task/:id",
    loadComponent: () => import("./ex-02/components/task-detail-component/task-detail-v2-component")
      .then((com) => com.TaskDetailV2Component)
  }
];
