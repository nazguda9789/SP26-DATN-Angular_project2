import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Login } from './Components/login/login';
import { ReactiveFormsModule } from '@angular/forms';
import { User } from './users-interface';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink,ReactiveFormsModule],
  template: `
    <main>
      <header class="brand-name">
        <a [routerLink]="['/']">
        </a>
      </header>
      <section class="content">
        <router-outlet></router-outlet>
      </section>
    </main>
  `,
  styleUrl: './app.css'
})
export class App {
  title = 'Login';

}
