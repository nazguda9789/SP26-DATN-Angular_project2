import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface CartItem {
  title: string;
  price: string;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cart: CartItem[] = [];
  private cartCount = new BehaviorSubject<number>(0);
  public cartCount$ = this.cartCount.asObservable();

  private cartItems = new BehaviorSubject<CartItem[]>([]);
  public cartItems$ = this.cartItems.asObservable();

  constructor() {
    this.loadFromStorage();
  }

  addToCart(productTitle: string, productPrice: string): void {
    const existing = this.cart.find(item => item.title === productTitle);

    if (existing) {
      existing.quantity++;
    } else {
      this.cart.push({
        title: productTitle,
        price: productPrice,
        quantity: 1
      });
    }
    this.updateCount();
  }

  removeFromCart(productTitle: string): void {
    this.cart = this.cart.filter(item => item.title !== productTitle);
    this.updateCount();
  }

  private updateCount(): void {
    const total = this.cart.reduce((sum, item) => sum + item.quantity, 0);
    this.cartCount.next(total);
    this.cartItems.next([...this.cart]);
    localStorage.setItem('cart', JSON.stringify(this.cart));
  }

  private loadFromStorage(): void {
    const saved = localStorage.getItem('cart');
    if (saved) {
      this.cart = JSON.parse(saved);
      this.updateCount();
    }
  }

  getCartItems(): CartItem[] {
    return this.cart;
  }

  getCount(): number {
    return this.cart.reduce((sum, item) => sum + item.quantity, 0);
  }
}
