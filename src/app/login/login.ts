import { Component , inject, ChangeDetectorRef, SimpleChanges, OnInit } from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, TouchedChangeEvent, Validators } from '@angular/forms';
import { CommonModule, NgIf } from '@angular/common';
import { User, users } from '../users-interface';
import { RouterModule, Routes , Router} from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, NgIf ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  users = users;

  private router = inject(Router);

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('',[Validators.required, Validators.minLength(6)]),
    remember: new FormControl(false),
  });

  constructor(){
  }

  submitLoginForm() {
    if(this.loginForm.invalid){
      alert('Vui lòng nhập đủ email và mật khẩu');
      this.loginForm.markAllAsTouched();
      return;
    }
    const loginData = this.loginForm.value;

    const userFound = users.find(user =>
      user.email === loginData.email &&
      user.password === loginData.password
    );

    if(userFound){
      if(loginData.remember){
        localStorage.setItem('email', String(loginData.email));
        localStorage.setItem('password', String(loginData.password));
      } else {
        localStorage.removeItem('email');
        localStorage.removeItem('password');
      }
      alert('Login successfully!');
      this.router.navigate(['/home'])
    } else {
      alert('Email hoặc password không đúng');
    }
  }


  ngOnInit() {
    let getEmailSaved = localStorage.getItem('email');
    let getPasswordSaved = localStorage.getItem('password');
    console.log('Saved email: ', getEmailSaved);
    console.log('Saved password', getPasswordSaved);
  }
}

