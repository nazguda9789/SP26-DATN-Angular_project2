import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { Product as ProductInterface } from '../../services/product.service';
import { Navbar } from '../navbar/navbar';
import { Footer } from '../footer/footer';
import { Product } from '../product/product';

@Component({
  selector: 'app-search',
  imports: [CommonModule, Navbar, Footer, Product],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search implements OnInit {

  searchResults: ProductInterface[] = [];
  searchQuery: string = '';
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.searchQuery = params['q'] || '';
      if (this.searchQuery.trim()) {
        this.searchResults = this.productService.searchProducts(this.searchQuery);
      } else {
        // Redirect to home if search query is empty
        this.router.navigate(['/home']);
      }
    });
  }
}
