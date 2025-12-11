import { Routes } from '@angular/router';
import { MainLayoutComponent } from '../../shared/components/layout/main-layout/main-layout.component';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./components/home/home.component').then(m => m.DashboardHomeComponent),
        title: 'Dashboard',
      },
      // Add more dashboard routes here
      // { path: 'profile', loadComponent: () => ... },
      // { path: 'settings', loadComponent: () => ... },
    ],
  },
];
