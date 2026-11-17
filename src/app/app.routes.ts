import { Routes } from '@angular/router';
import { RoutesPaths } from './interfaces/routes.interface';
import { Test } from './pages/test/test';

export const routes: Routes = [
  {
    path: RoutesPaths.TEST,
    component: Test,
    title: 'Test de altas capacidades (AACC) | PsicoValGodoy',
  },
  {
    path: '',
    loadChildren: () => import('./pages/pages.routes'),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
