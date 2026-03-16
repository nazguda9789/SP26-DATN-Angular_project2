import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  title: string;
  price: string;
  label: string;
  image: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private allProducts: Product[] = [
    { id: 1, title: 'Nike Kobe 4 Protro Girl Dad', price: '$143', label: 'Lowest Ask', image: 'assets/img2.jpg' },
    { id: 2, title: 'Nike Kobe 2 Prototype', price: '$200', label: 'Lowest Ask', image: 'assets/img1.jpg' },
    { id: 3, title: 'Air Jordan 1 Retro', price: '$180', label: 'Lowest Ask', image: 'assets/img2.jpg' },
    { id: 4, title: 'Air Jordan 11 Bred', price: '$220', label: 'Lowest Ask', image: 'assets/img1.jpg' },
    { id: 5, title: 'Nike Air Force 1', price: '$120', label: 'Lowest Ask', image: 'assets/img2.jpg' },
    { id: 6, title: 'Best Seller Product 1', price: '$150', label: 'Price', image: 'assets/img1.jpg' },
    { id: 7, title: 'Best Seller Product 2', price: '$180', label: 'Price', image: 'assets/img2.jpg' },
    { id: 8, title: 'Best Seller Product 3', price: '$220', label: 'Price', image: 'assets/img1.jpg' },
    { id: 9, title: 'Best Seller Product 4', price: '$190', label: 'Price', image: 'assets/img2.jpg' },
    { id: 10, title: 'Best Seller Product 5', price: '$210', label: 'Price', image: 'assets/img1.jpg' }
  ];

  constructor() { }

  getAllProducts(): Product[] {
    return this.allProducts;
  }

  searchProducts(query: string): Product[] {
    if (!query.trim()) {
      return [];
    }
    const lowerQuery = query.toLowerCase();
    return this.allProducts.filter(product =>
      product.title.toLowerCase().includes(lowerQuery) ||
      product.price.toLowerCase().includes(lowerQuery) ||
      product.id.toString().includes(lowerQuery)
    );
  }
}
