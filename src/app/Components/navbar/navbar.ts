import { Component, inject, Input } from '@angular/core';
import { RouterLink } from "@angular/router";
import { CommonModule } from '@angular/common';
import { Login } from '../login/login';
import { User, users } from '../../users-interface';
import { RouterModule, Routes, Router } from '@angular/router';
@Component({
  selector: 'app-navbar',
  imports: [RouterLink, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  users = users;
  private router = inject(Router);

  get LoggedInUser() {
    return (users.find(user => user.loggedIn === true))
  };

  logoutUser() {
    const user = users.find(user => user.loggedIn === true);
    if (user) {
      user.loggedIn = false;
    }

    localStorage.removeItem('email');
    localStorage.removeItem('password');
    localStorage.removeItem('loginState');
    localStorage.removeItem('currentEmail')

    this.router.navigate(['/login']);

    alert('Đã đăng xuất thành công!');
  }

  ngOnInit() {
    const savedEmail = localStorage.getItem('currentEmail');
    if (savedEmail){
      const user = users.find(u => u.email === savedEmail);
      if (user) {
      user.loggedIn = true;
    }
    }
  }
}
