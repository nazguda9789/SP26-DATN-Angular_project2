import { Component, Input, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-product',
  imports: [CommonModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit, OnDestroy {
  @Input() productId: number = 0;
  @Input() productTitle: string = '';
  @Input() productPrice: string = '';
  @Input() productPriceLabel: string = '';
  @Input() productImage: string = '';

  isDetailsOpen = false;
  showConfirmation = false;
  quantity: number = 0;
  private cartService = inject(CartService);
  private cartSubscription?: Subscription;

  ngOnInit() {
    this.cartSubscription = this.cartService.cartItemsReadOnly.subscribe(items => {
      const cartItem = items.find(item => item.id === this.productId);
      this.quantity = cartItem ? cartItem.quantity : 0;
    });
  }

  ngOnDestroy() {
    this.cartSubscription?.unsubscribe();
  }

  toggleDetails() {
    this.isDetailsOpen = !this.isDetailsOpen;
  }

  closeDetails() {
    this.isDetailsOpen = false;
  }

  addToCart(event?: Event) {
    if (event) {
      event.stopPropagation();
    }
    this.showConfirmation = true;
  }

  confirmAddToCart() {
    this.cartService.addToCart(this.productId, this.productTitle, this.productPrice);
    this.showConfirmation = false;
  }

  cancelAddToCart() {
    this.showConfirmation = false;
  }

  increaseQuantity(event?: Event) {
    if (event) {
      event.stopPropagation();
    }
    this.cartService.increaseQuantity(this.productId);
  }

  decreaseQuantity(event?: Event) {
    if (event) {
      event.stopPropagation();
    }
    this.cartService.decreaseQuantity(this.productId);
  }
}
