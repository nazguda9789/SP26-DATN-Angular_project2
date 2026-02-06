import { Routes } from '@angular/router';
import { Login } from './login/login';
import { MainPage } from './main-page/main-page';

export const routes: Routes = [
  { path: 'login', component: Login},
  { path: 'home', component: MainPage},
  { path: '', redirectTo: '/login', pathMatch: 'full' }
];
