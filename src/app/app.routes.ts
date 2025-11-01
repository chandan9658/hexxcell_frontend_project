import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/charts',
    pathMatch: 'full'
  },
  {
    path: 'charts',
    loadComponent: () => import('./pages/charts/charts.component').then(m => m.ChartsComponent)
  },
  {
    path: 'generate',
    loadComponent: () => import('./pages/generate/generate.component').then(m => m.GenerateComponent)
  }
];