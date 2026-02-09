import { Component, inject, ChangeDetectorRef, SimpleChanges, OnInit } from '@angular/core';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  TouchedChangeEvent,
  Validators,
} from '@angular/forms';
import { CommonModule, NgIf } from '@angular/common';
import { User, users } from '../users-interface';
import { RouterModule, Routes, Router } from '@angular/router';
import { Navbar } from '../navbar/navbar';
import { EventEmitter } from 'stream';
import { Output, Input } from '@angular/core';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, Navbar, RouterOutlet, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  users = users;
  private router = inject(Router);

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    remember: new FormControl(false),
  });

  constructor() {}

  submitLoginForm() {
    if (this.loginForm.invalid) {
      alert('Vui lòng nhập đủ email và mật khẩu');
      this.loginForm.markAllAsTouched();
      return;
    }
    const loginData = this.loginForm.value;

    const userFound = users.find(
      (user) => user.email === loginData.email && user.password === loginData.password,
    );

    if (userFound) {
      userFound.loggedIn = true;

      if (loginData.remember) {
        localStorage.setItem('email', String(loginData.email));
        localStorage.setItem('password', String(loginData.password));
        localStorage.setItem('loginState', String(userFound.loggedIn));
      } else {
        localStorage.removeItem('email');
        localStorage.removeItem('password');
        localStorage.removeItem('loginState');
      }

      // Luôn luôn lưu trạng thái đăng nhập để khi F5 không bị mất
      localStorage.setItem('currentEmail', String(userFound.email));

      alert('Login successfully!');

      this.router.navigate(['/home']);

      const getEmailSaved = localStorage.getItem('email');
      const getPasswordSaved = localStorage.getItem('password');
      const getLoginStateSaved = localStorage.getItem('loginState');

      console.log('Saved email: ', getEmailSaved);
      console.log('Saved password: ', getPasswordSaved);
      console.log('Login state: ', getLoginStateSaved);

    } else {
      alert('Email hoặc password không đúng');
    }
  }

  ngOnInit() {
    
  }
}
