import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { EmpresaPage } from './features/empresa/empresa';
import { ProductosPage } from './features/productos/productos';
import { TemporadaPage } from './features/temporada/temporada';
import { ContactoPage } from './features/contacto/contacto';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Importadora Manrique | Belleza, cuidado personal y accesorios',
  },
  {
    path: 'empresa',
    component: EmpresaPage,
    title: 'Empresa | Importadora Manrique',
  },
  {
    path: 'productos',
    component: ProductosPage,
    title: 'Productos | Importadora Manrique',
  },
  {
    path: 'temporada',
    component: TemporadaPage,
    title: 'Temporada | Importadora Manrique',
  },
  {
    path: 'contacto',
    component: ContactoPage,
    title: 'Contacto | Importadora Manrique',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
