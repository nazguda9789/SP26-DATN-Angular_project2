import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { RouterOutlet } from '@angular/router';
import { Product } from '../product/product';
import { Footer } from '../footer/footer';
import { NgForOf } from '@angular/common';
@Component({
  selector: 'app-main-page',
  imports: [Navbar, RouterOutlet, Product, Footer, NgForOf],
  templateUrl: './main-page.html',
  styleUrl: './main-page.css',
})
export class MainPage {
   recommendedProducts = [
    { title: 'Nike Kobe 4 Protro Girl Dad', price: '$143', label: 'Lowest Ask', image: 'path-to-kobe-shoes.jpg' },
    { title: 'Nike Kobe 2 Prototype', price: '$200', label: 'Lowest Ask', image: 'path-to-kobe-shoes.jpg' },
    { title: 'Nike Kobe 2 Prototype', price: '$200', label: 'Lowest Ask', image: 'path-to-kobe-shoes.jpg' },
    { title: 'Nike Kobe 2 Prototype', price: '$200', label: 'Lowest Ask', image: 'path-to-kobe-shoes.jpg' },
    { title: 'Nike Kobe 2 Prototype', price: '$200', label: 'Lowest Ask', image: 'path-to-kobe-shoes.jpg' }
  ];

  bestSellers = [
    { title: 'Best Seller Product 1', price: '$150', label: 'Price', image: 'path-to-product-1.jpg' },
    { title: 'Best Seller Product 2', price: '$180', label: 'Price', image: 'path-to-product-2.jpg' },
    { title: 'Best Seller Product 3', price: '$220', label: 'Price', image: 'path-to-product-3.jpg' },
    { title: 'Best Seller Product 4', price: '$190', label: 'Price', image: 'path-to-product-4.jpg' },
    { title: 'Best Seller Product 5', price: '$210', label: 'Price', image: 'path-to-product-5.jpg' }
  ];
}
