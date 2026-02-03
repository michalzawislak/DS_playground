import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
      },
      {
        path: 'components/button',
        loadComponent: () => import('./pages/button-page/button-page.component').then(m => m.ButtonPageComponent)
      },
      {
        path: 'components/field',
        loadComponent: () => import('./pages/field-page/field-page.component').then(m => m.FieldPageComponent)
      },
      {
        path: 'components/table',
        loadComponent: () => import('./pages/table-page/table-page.component').then(m => m.TablePageComponent)
      }
    ]
  }
];
