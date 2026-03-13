import { Injectable } from '@angular/core';

export interface Product {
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
    { title: 'Nike Kobe 4 Protro Girl Dad', price: '$143', label: 'Lowest Ask', image: 'path-to-kobe-shoes.jpg' },
    { title: 'Nike Kobe 2 Prototype', price: '$200', label: 'Lowest Ask', image: 'path-to-kobe-shoes.jpg' },
    { title: 'Air Jordan 1 Retro', price: '$180', label: 'Lowest Ask', image: 'path-to-jordan.jpg' },
    { title: 'Air Jordan 11 Bred', price: '$220', label: 'Lowest Ask', image: 'path-to-jordan11.jpg' },
    { title: 'Nike Air Force 1', price: '$120', label: 'Lowest Ask', image: 'path-to-af1.jpg' },
    { title: 'Best Seller Product 1', price: '$150', label: 'Price', image: 'path-to-product-1.jpg' },
    { title: 'Best Seller Product 2', price: '$180', label: 'Price', image: 'path-to-product-2.jpg' },
    { title: 'Best Seller Product 3', price: '$220', label: 'Price', image: 'path-to-product-3.jpg' },
    { title: 'Best Seller Product 4', price: '$190', label: 'Price', image: 'path-to-product-4.jpg' },
    { title: 'Best Seller Product 5', price: '$210', label: 'Price', image: 'path-to-product-5.jpg' }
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
      product.price.toLowerCase().includes(lowerQuery)
    );
  }
}
