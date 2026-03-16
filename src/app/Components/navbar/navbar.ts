import { Component, inject, Input, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from "@angular/router";
import { CommonModule } from '@angular/common';
import { Login } from '../login/login';
import { User, users } from '../../users-interface';
import { RouterModule, Routes, Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit, OnDestroy {
  users = users;
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private cartService = inject(CartService);
  private destroy$ = new Subject<void>();

  searchQuery: string = '';
  cartCount: number = 0;
  cartItems: any[] = [];
  showCartDropdown = false;

  get LoggedInUser() {
    return (users.find(user => user.loggedIn === true))
  };

  constructor() {}

  ngOnInit() {
    const savedEmail = localStorage.getItem('currentEmail');
    if (savedEmail){
      const user = users.find(u => u.email === savedEmail);
      if (user) {
      user.loggedIn = true;
    }
    }

    // Subscribe to query params to update searchQuery when route changes
    this.route.queryParams
      .pipe(takeUntil(this.destroy$))
      .subscribe(params => {
        const query = params['q'];
        if (query) {
          this.searchQuery = query;
        }
      });

    this.cartService.cartCountReadOnly
      .pipe(takeUntil(this.destroy$))
      .subscribe(count => {
        this.cartCount = count;
      });

    this.cartService.cartItemsReadOnly
      .pipe(takeUntil(this.destroy$))
      .subscribe(items => {
        this.cartItems = items;
      });
  }

  toggleCartDropdown() {
    this.showCartDropdown = !this.showCartDropdown;
  }

  closeCartDropdown() {
    this.showCartDropdown = false;
  }

  removeFromCart(productId: number) {
    this.cartService.removeFromCart(productId);
  }

  increaseQuantity(productId: number) {
    this.cartService.increaseQuantity(productId);
  }

  decreaseQuantity(productId: number) {
    this.cartService.decreaseQuantity(productId);
  }

  clearCart() {
    // Clear all items from cart
    this.cartItems.forEach(item => {
      this.cartService.removeFromCart(item.id);
    });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  logoutUser() {
    const user = users.find(user => user.loggedIn === true);
    if (user) {
      user.loggedIn = false;
    }

    localStorage.removeItem('email');
    localStorage.removeItem('password');
    localStorage.removeItem('loginState');
    localStorage.removeItem('currentEmail')

    this.router.navigate(['/home']);

    alert('Đã đăng xuất thành công!');
  }

  onSearch() {
    if (this.searchQuery.trim()) {
      // Navigate to search results page with query parameter
      this.router.navigate(['/search'], { queryParams: { q: this.searchQuery } });
      // Keep the search query in the input field
    } else {
      // Navigate to home if search query is empty
      this.router.navigate(['/home']);
    }
  }

  onSearchKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      this.onSearch();
    }
  }
}
