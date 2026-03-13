import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product',
  imports: [CommonModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  @Input() productTitle: string = '';
  @Input() productPrice: string = '';
  @Input() productPriceLabel: string = '';
  @Input() productImage: string = '';

  isDetailsOpen = false;
  showConfirmation = false;
  private cartService = inject(CartService);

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
    this.cartService.addToCart(this.productTitle, this.productPrice);
    this.showConfirmation = false;
  }

  cancelAddToCart() {
    this.showConfirmation = false;
  }
}
