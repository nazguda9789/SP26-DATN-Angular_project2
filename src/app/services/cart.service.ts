import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface CartItem {
  id: number;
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
  public cartCountReadOnly = this.cartCount.asObservable();

  private cartItems = new BehaviorSubject<CartItem[]>([]);
  public cartItemsReadOnly = this.cartItems.asObservable();

  constructor() {
    this.loadFromStorage();
  }

  addToCart(productId: number, productTitle: string, productPrice: string): void {
    const existing = this.cart.find(item => item.id === productId);

    if (existing) {
      existing.quantity++;
    } else {
      this.cart.push({
        id: productId,
        title: productTitle,
        price: productPrice,
        quantity: 1
      });
    }
    this.updateCount();
  }

  removeFromCart(productId: number): void {
    this.cart = this.cart.filter(item => item.id !== productId);
    this.updateCount();
  }

  increaseQuantity(productId: number): void {
    const item = this.cart.find(item => item.id === productId);
    if (item) {
      item.quantity++;
      this.updateCount();
    }
  }

  decreaseQuantity(productId: number): void {
    const item = this.cart.find(item => item.id === productId);
    if (item && item.quantity > 1) {
      item.quantity--;
      this.updateCount();
    } else if (item && item.quantity === 1) {
      this.removeFromCart(productId);
    }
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
