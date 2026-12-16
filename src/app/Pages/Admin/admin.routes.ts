import { Routes } from '@angular/router';
import { AdminLayout } from './admin-layout/admin-layout';
import { Dashboard } from './dashboard/dashboard';
import { ManageCourses } from './manage-courses/manage-courses';

export const adminRoutes: Routes = [
  {
    //admin//
    path: '',
    component: AdminLayout,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        component: Dashboard
      },
      {
        path: 'manage-courses',
        component: ManageCourses
      }, 
   
    ]
  }
];