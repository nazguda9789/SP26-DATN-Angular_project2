import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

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

  toggleDetails() {
    this.isDetailsOpen = !this.isDetailsOpen;
  }

  closeDetails() {
    this.isDetailsOpen = false;
  }
}
