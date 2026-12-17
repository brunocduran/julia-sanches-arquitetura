import { Routes } from '@angular/router';
import { Home } from './home/home';
import { ProjectPage } from './project/project';

export const routes: Routes = [
  { path: '', component: Home, title: 'Júlia Sanches · Arquitetura e Interiores' },
  { path: 'projeto/:slug', component: ProjectPage },
  { path: '**', redirectTo: '' },
];
