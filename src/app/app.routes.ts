import { Routes } from '@angular/router';
import { Home } from './features/home/home';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Importadora Manrique | Belleza, cuidado personal y accesorios',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
