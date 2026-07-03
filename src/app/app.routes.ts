import { Routes } from '@angular/router';
import { ManagerListTaskPage } from './ex-01/pages/manager-list-task-page/manager-list-task-page';

export const routes: Routes = [
  {
    path: "",
    redirectTo: "task",
    pathMatch: 'full'
  },
  {
    path: "task",
    component: ManagerListTaskPage,
    title: "Getor de Tareas",
  },
  {
    path: "task/new",
    loadComponent: () => import("./ex-01/pages/task-form-page/task-form-page").then((com) => com.TaskFormPage)
  },
  {
    path: "task/:id",
    loadComponent: () => import("./ex-01/components/task-detail-component/task-detail-component").then((com) => com.TaskDetailComponent)
  }
];
