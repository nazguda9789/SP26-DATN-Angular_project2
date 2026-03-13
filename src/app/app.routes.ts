import { Routes } from '@angular/router';
import { Login } from './Components/login/login';
import { MainPage } from './Components/main-page/main-page';
import { Search } from './Components/search/search';

export const routes: Routes = [
  { path: 'login', component: Login},
  { path: 'home', component: MainPage},
  { path: 'search', component: Search},
  { path: '', redirectTo: '/home', pathMatch: 'full' }
];
