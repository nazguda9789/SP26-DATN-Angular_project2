import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { RouterOutlet } from '@angular/router';
import { Product } from '../product/product';
import { Footer } from '../footer/footer';
import { NgForOf } from '@angular/common';
import { ProductService } from '../../services/product.service';
@Component({
  selector: 'app-main-page',
  imports: [Navbar, RouterOutlet, Product, Footer, NgForOf],
  templateUrl: './main-page.html',
  styleUrl: './main-page.css',
})
export class MainPage {
  recommendedProducts: any[] = [];
  bestSellers: any[] = [];

  constructor(private productService: ProductService) {
    const allProducts = this.productService.getAllProducts();
    this.recommendedProducts = allProducts.slice(0, 5);
    this.bestSellers = allProducts.slice(5, 10);
  }
}
